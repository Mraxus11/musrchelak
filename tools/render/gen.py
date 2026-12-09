import re
s=open(''+__import__('os').path.join(__import__('os').path.dirname(__file__),'../../design/Main.dc.html')+'').read()
m=re.search(r'data-dc-script[^>]*>(.*?)class Component',s,re.S).group(1)
html='''<!doctype html><html><body style="margin:0;background:#0B0C0A"><canvas id="c" style="width:800px;height:800px;display:block"></canvas><script>'''+m+'''
var v=mcMakeView(document.getElementById('c'));
function shot(o){v.yaw=o.yaw;v.lidA=0;v.xr=0;v.sceneA=o.scene?1:0;for(var i=0;i<80;i++)mcFrame(v,{open:o.open,xray:o.xray,scene:o.scene,size:[1,1],col:mcRgb(o.col||'#A39B8E'),t:0});}
window.shot=shot;window.ready=!!v;
</script></body></html>'''
open(__import__('os').path.join(__import__('os').path.dirname(__file__),'test.html'),'w').write(html)
