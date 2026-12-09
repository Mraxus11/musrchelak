"""design/Main.dc.html (Claude Design manbasi) dan oddiy index.html sayt yasaydi.
Ishga tushirish: python3 build.py
"""
import re, json, pathlib
root = pathlib.Path(__file__).parent
s = (root / 'design/Main.dc.html').read_text()
helmet = re.search(r'<helmet>(.*?)</helmet>', s, re.S).group(1)
body = re.search(r'</helmet>(.*?)</x-dc>', s, re.S).group(1)
m = re.search(r"<script type=\"text/x-dc\" data-dc-script data-props='([^']*)'>(.*?)</script>", s, re.S)
props = {k: v['default'] for k, v in json.loads(m.group(1)).items() if not k.startswith('$')}
code = m.group(2)
prelude = (root / 'src/prelude.js').read_text()
runtime = (root / 'src/runtime.js').read_text()
out = f'''<!doctype html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Musr Chelak — sensorli chiqindi qutisi</title>
<meta name="description" content="Musr Chelak: qo‘l tegizmasdan ochiladigan sensorli chiqindi qutisi. Titan korpus, filtr va iliq LED chiziq.">
<meta name="theme-color" content="#0B0C0A">
{helmet.strip()}
</head>
<body>
<div id="app"></div>
<template id="tpl">{body}</template>
<script>
{prelude}
{code}
var MC_PROPS = {json.dumps(props)};
{runtime}
</script>
</body>
</html>
'''
(root / 'index.html').write_text(out)
print('index.html', len(out), 'bayt')
