// node build.js → docs/ (na hosting) a Moje-skola.html (jeden soubor na počítač)
const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
let h=r('index.src.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+r('style.css')+'</style>').replace(/<script src="([\w.]+)"><\/script>/g,(_,f)=>'<script>'+r(f)+'</script>');
fs.mkdirSync(__dirname+'/docs',{recursive:true});fs.writeFileSync(__dirname+'/docs/index.html',h);
for(const f of['manifest.webmanifest','sw.js','icon-192.png','icon-512.png'])if(fs.existsSync(__dirname+'/'+f))fs.copyFileSync(__dirname+'/'+f,__dirname+'/docs/'+f);
fs.writeFileSync(__dirname+'/Moje-skola.html',h.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g,''));
