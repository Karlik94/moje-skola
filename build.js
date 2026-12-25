// node build.js → docs/ (web) a Moje-skola.html (jeden soubor). Číslo verze je v version.txt.
const fs=require('fs'),D=__dirname+'/',r=f=>fs.readFileSync(D+f,'utf8'),V=r('version.txt').trim();
const h=r('index.src.html').replace('@BUILD@',V).replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+r('style.css')+'</style>').replace(/<script src="([\w.]+)"><\/script>/g,(_,f)=>'<script>'+r(f)+'</script>');
fs.mkdirSync(D+'docs/fonts',{recursive:true});fs.writeFileSync(D+'docs/index.html',h);
const fonts=fs.readdirSync(D+'fonts');
fs.writeFileSync(D+'docs/sw.js',r('sw.js').replace('@BUILD@',V).replace("'@FONTS@'",fonts.map(f=>`'fonts/${f}'`).join(',')));
for(const f of['manifest.webmanifest','fonts.css','icon-192.png','icon-512.png','icon-mask.png',...fonts.map(f=>'fonts/'+f)])fs.copyFileSync(D+f,D+'docs/'+f);
// v jednom souboru jsou písma přímo uvnitř
const css=r('fonts.css').replace(/url\((fonts\/[^)]+)\)/g,(_,f)=>`url(data:font/woff2;base64,${fs.readFileSync(D+f).toString('base64')})`);
fs.writeFileSync(D+'Moje-skola.html',h.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g,'').replace('<link rel="stylesheet" href="fonts.css">',()=>'<style>'+css+'</style>'));
