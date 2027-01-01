import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root=path.resolve("build");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".txt":"text/plain"};
http.createServer((req,res)=>{
  if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405);return res.end();}
  let file;
  try{
    const url=new URL(req.url,"http://127.0.0.1");
    const decoded=decodeURIComponent(url.pathname);
    file=path.resolve(root,"."+decoded);
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(400);return res.end();}
    if(!fs.existsSync(file)||!fs.statSync(file).isFile()){
      if(path.extname(decoded)){res.writeHead(404);return res.end();}
      file=path.join(root,"index.html");
    }
    res.writeHead(200,{"Content-Type":mime[path.extname(file)]??"application/octet-stream","Cache-Control":"no-store"});
    if(req.method==="HEAD")return res.end();
    fs.createReadStream(file).pipe(res);
  }catch{res.writeHead(400);res.end();}
}).listen(4173,"127.0.0.1",()=>console.log("Portfolio test server ready"));
