import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, join } from 'node:path';
const root = resolve('dist');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
createServer(async (req,res) => {
 try {
  const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file = resolve(root, '.'+pathname);
  if (file !== root && !file.startsWith(root+'/')) throw new Error('Not found');
  if ((await stat(file)).isDirectory()) {
   if (!pathname.endsWith('/')) {res.writeHead(301,{Location:pathname+'/'});res.end();return;}
   file = join(file,'index.html');
  }
  const data = await readFile(file);
  res.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream'});res.end(data);
 } catch {res.writeHead(404);res.end('Not found');}
}).listen(Number(process.env.PORT || 3000),'127.0.0.1',()=>console.log('Preview at http://127.0.0.1:'+(process.env.PORT || 3000)));
