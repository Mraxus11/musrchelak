// Minimal base class for the page component (state + setState that re-renders).
(function(){
  window.DCLogic = function DCLogic(props) { this.props = props || {}; this.state = {}; };
  DCLogic.prototype.setState = function (p) {
    var ch = false; for (var k in p) if (this.state[k] !== p[k]) { this.state[k] = p[k]; ch = true; }
    if (ch && this._render) this._render();
  };

})();
