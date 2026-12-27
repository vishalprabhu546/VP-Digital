import fs from "fs"; import path from "path";
const root=process.cwd();
const manifest=JSON.parse(fs.readFileSync(path.join(root,"assets-src/manifest.json"),"utf8"));
for(const e of manifest){const dest=path.join(root,e.dest);fs.mkdirSync(path.dirname(dest),{recursive:true});
 const bufs=e.parts.map(p=>Buffer.from(fs.readFileSync(path.join(root,p),"utf8").trim(),"base64"));
 fs.writeFileSync(dest,Buffer.concat(bufs));}
for(const f of ["public/videos/1000207703 (1).mp4","public/videos/1000297377 (1).mp4","public/videos/lv_0_20260624140012.mp4","public/videos/README.txt","src/app/fonts/GeistMonoVF.woff","src/app/fonts/GeistVF.woff","src/components/About.tsx","src/components/Contact.tsx","src/components/CosmicBackground.tsx","src/components/DynamicNavbar.tsx","src/components/Overlay.tsx","src/components/ScrollyCanvas.tsx","src/components/Services.tsx","src/components/Videos.tsx"]) fs.rmSync(path.join(root,f),{force:true});
console.log("assets decoded",manifest.length);
