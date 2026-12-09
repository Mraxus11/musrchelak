// Tiny runtime: renders the <template> with {{ }} holes, <sc-for>, <sc-if>, onClick, and patches the live DOM in place.
(function () {
  var RE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function get(scope, path) {
    if (path === 'true') return true; if (path === 'false') return false;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function interp(str, scope) {
    var whole = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    if (whole) return get(scope, whole[1]);
    return str.replace(RE, function (_, p) { var v = get(scope, p); return v == null ? '' : String(v); });
  }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(node.data.indexOf('{{') < 0 ? node.data : interp(node.data, scope) + '')); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase();
    if (tag === 'sc-for') {
      var list = interp(node.getAttribute('list'), scope) || [], as = node.getAttribute('as') || 'item';
      list.forEach(function (item, idx) { var sc = Object.create(scope); sc[as] = item; sc.index = idx; node.childNodes.forEach(function (c) { build(c, sc, out); }); });
      return;
    }
    if (tag === 'sc-if') { if (interp(node.getAttribute('value'), scope)) node.childNodes.forEach(function (c) { build(c, scope, out); }); return; }
    var el = document.createElementNS(node.namespaceURI, node.tagName.toLowerCase() === node.tagName ? node.tagName : tag);
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], n = a.name;
      if (n === 'ref' || n.indexOf('hint-') === 0) continue;
      if (n === 'onclick') { el._click = interp(a.value, scope); continue; }
      var val = a.value.indexOf('{{') < 0 ? a.value : interp(a.value, scope);
      if (val === false || val == null) continue;
      el.setAttribute(n, String(val));
    }
    var kids = (node instanceof HTMLTemplateElement) ? node.content : node;
    kids.childNodes.forEach(function (c) { build(c, scope, el); });
    out.appendChild(el);
  }
  var KEEP = { open: 1, width: 1, height: 1 };
  function morph(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.parentNode.replaceChild(b, a); return; }
    if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
    if (a.nodeType !== 1) return;
    for (var i = 0; i < b.attributes.length; i++) { var at = b.attributes[i]; if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value); }
    for (var j = a.attributes.length - 1; j >= 0; j--) { var n = a.attributes[j].name; if (!b.hasAttribute(n) && !KEEP[n]) a.removeAttribute(n); }
    a.onclick = b._click || null;
    patchKids(a, b);
  }
  function patchKids(a, b) {
    var ak = Array.prototype.slice.call(a.childNodes), bk = Array.prototype.slice.call(b.childNodes);
    for (var i = 0; i < bk.length; i++) { if (i < ak.length) morph(ak[i], bk[i]); else { a.appendChild(bk[i]); hook(bk[i]); } }
    for (var j = ak.length - 1; j >= bk.length; j--) a.removeChild(ak[j]);
  }
  function hook(el) { if (el.nodeType !== 1) return; el.onclick = el._click || null; el.querySelectorAll('*').forEach(function (c) { c.onclick = c._click || null; }); }

  function start() {
    var tpl = document.getElementById('tpl').content, app = document.getElementById('app');
    var comp = new Component(MC_PROPS); comp.props = MC_PROPS;
    var queued = false;
    function paint() {
      queued = false;
      var wrap = document.createElement('div'), scope = comp.renderVals();
      tpl.childNodes.forEach(function (c) { build(c, scope, wrap); });
      if (!app.firstChild) { while (wrap.firstChild) app.appendChild(wrap.firstChild); hook(app); }
      else patchKids(app, wrap);
    }
    comp._render = function () { if (!queued) { queued = true; Promise.resolve().then(paint); } };
    paint();
    document.documentElement.lang = comp.state.lang || 'uz';
    var origSet = comp.setState; comp.setState = function (p) { origSet.call(comp, p); if (p.lang) document.documentElement.lang = p.lang; };
    if (comp.componentDidMount) comp.componentDidMount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
