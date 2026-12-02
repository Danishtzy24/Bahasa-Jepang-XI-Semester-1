"""Build one offline HTML from Vite output. Run npm run build first."""
from pathlib import Path
import base64,json,mimetypes,re
root=Path(__file__).resolve().parent.parent
dist=root/'dist'
def data(path):
    mime=mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
    return f'data:{mime};base64,'+base64.b64encode(path.read_bytes()).decode()
html=(dist/'index.html').read_text()
assets={}
for folder in ['assets','docs']:
    for f in (dist/folder).glob('*'):
        if f.suffix not in ['.js','.css','.woff2']:
            assets['./'+folder+'/'+f.name]=data(f)
css='\n'.join(f.read_text() for f in (dist/'assets').glob('*.css'))
def replace_url(m):
    url=m.group(1).strip('"\'')
    f=(dist/'assets'/url).resolve()
    return 'url("'+data(f)+'")' if f.is_file() else m.group(0)
css=re.sub(r'url\(([^)]+)\)',replace_url,css)
js='\n'.join(f.read_text() for f in (dist/'assets').glob('*.js'))
js=js.replace('</script','<\\/script')
html=re.sub(r'<script type="module"[^>]+></script>','',html)
html=re.sub(r'<link rel="stylesheet"[^>]+>','',html)
html=html.replace('href="./assets/favicon.svg"','href="'+data(dist/'assets/favicon.svg')+'"')
html=html.replace('</head>','<style>'+css+'</style></head>')
html=html.replace('</body>','<script>window.__INLINE_ASSETS__='+json.dumps(assets,ensure_ascii=False)+'</script><script type="module">'+js+'</script></body>')
output=root/'Nihongo-XI.html'
output.write_text(html)
print('Standalone:',output.name,round(output.stat().st_size/1024/1024,2),'MB')
