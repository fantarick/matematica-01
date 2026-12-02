// Browser smoke test of the built Pages artifact. Requires Chrome (installed on hosted Ubuntu).
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http"),os=require("node:os"),{spawn}=require("node:child_process");
const root=path.resolve(process.argv[2]||"_site");
const harness=`<!doctype html><meta charset="utf-8"><title>Workspace smoke</title><body data-result="pending"><pre id="report"></pre><script>
(async()=>{
 const report=document.querySelector("#report"),results=[];
 function check(ok,label){if(!ok)throw new Error(label);results.push(label);}
 async function frame(url,width,{height=900,sandbox}={}){
   const f=document.createElement("iframe");
   f.style.cssText="display:block;border:0;width:"+width+"px;height:"+height+"px";
   if(sandbox)f.setAttribute("sandbox",sandbox);
   await new Promise((resolve,reject)=>{f.onload=resolve;f.onerror=reject;f.src=url;document.body.append(f)});
   return f;
 }
 try{
   for(const width of [320,390,768,1024,1440,1920]){
     for(const prefix of ["","docs/"]){
       const pages=["","percorso.html","archivio.html","materiali/?argomento=funzioni&tipo=svolti#risorse","materiali/allenamento-01.html#soluzione-1","corpus/","corpus/competenze.html"];
       for(const page of pages){
         const f=await frame("/matematica-01/"+prefix+page,width),w=f.contentWindow,d=f.contentDocument;
         const name=(prefix+page||"/")+" @"+width;
         check(w.innerWidth===width,name+": viewport");
         check(d.documentElement.scrollWidth<=d.documentElement.clientWidth+2,name+": no horizontal overflow");
         check(d.querySelectorAll("main").length===1 && d.querySelectorAll("h1").length===1,name+": structure");
         for(const asset of d.querySelectorAll('link[rel="stylesheet"],script[src]')){
           const url=new w.URL(asset.href||asset.src);
           check(/^[0-9a-f]{16}$/.test(url.searchParams.get("v")||""),name+": versioned "+url.pathname);
           const timing=w.performance.getEntriesByName(url.href)[0];
           check(timing?.responseStatus===200||timing?.responseStatus===304,name+": asset loaded "+url.pathname+" ("+timing?.responseStatus+")");
         }
         if(page.startsWith("materiali/allenamento-01.html")){
           check(d.querySelector("#soluzione-1").closest("details").open,name+": deep link reveals solution");
           check(d.querySelector('a[href="index.html#indice-argomenti"]'),name+": return to topic index");
         }
         const nav=d.querySelector(".ws-index");
         if(page!==""&&!page.startsWith("materiali/?")){
           f.remove();
           continue;
         }
         check(nav?.querySelectorAll(".ws-topic-icon").length===6,name+": topic icons");
         check(w.getComputedStyle(d.querySelector(".ws-layout")).display==="grid",name+": workspace grid applied");
         check(w.getComputedStyle(nav).position===(width>760?"sticky":"static"),name+": responsive sidebar");
         const icons=[...d.querySelectorAll(".ws-icon")].filter(svg=>svg.getClientRects().length);
         check(icons.length>=12&&icons.every(svg=>{
           const {width,height}=svg.getBoundingClientRect();
           return width>=16&&width<=22&&Math.abs(width-height)<0.1;
         }),name+": visible icons stay compact and square");
         if(page.startsWith("materiali/")){
           const form=d.querySelector("#ws-filters"),q=d.querySelector("#ws-query");
           check(!form.hidden && d.querySelector("#ws-kind").value==="svolti",name+": filter preset");
           check(d.querySelectorAll("[data-kind][data-topics]:not([hidden])").length===2,name+": matching solutions");
           const link=d.querySelector('[data-topic-link="algebra"]');
           check(new URL(link.href).searchParams.get("tipo")==="svolti",name+": preserved resource type");
           check(new URL(link.href).hash==="#risorse",name+": presets land at filters");
           q.value="nonexistent-zz";q.dispatchEvent(new w.Event("input",{bubbles:true}));
           check(!d.querySelector("#ws-empty").hidden,name+": empty result");
           form.reset();check(d.querySelectorAll("[data-kind][data-topics]:not([hidden])").length===5,name+": reset");
           check(d.querySelector(".ws-all").getAttribute("aria-current")==="true",name+": all topics selected after reset");
           q.focus();check(d.activeElement===q,name+": focusable search");
         }else{
           check(d.querySelector("#hero-digit").textContent.match(/^[01πℯ∂∞Σ∫√∀]$/u),name+": hero signature");
           check(d.querySelector(".hero .button").getAttribute("href")==="materiali/index.html",name+": hero route");
         }
         f.remove();
       }
     }
   }
   const noJS=await frame("/matematica-01/docs/materiali/?tipo=svolti",390,{sandbox:"allow-same-origin"});
   const staticPage=noJS.contentDocument;
   check(staticPage.querySelector("#ws-filters").hidden,"without JS: interactive filters hidden");
   check(staticPage.querySelectorAll("[data-kind][data-topics]:not([hidden])").length===5,"without JS: all resources accessible");
   noJS.remove();
   const noStyle=await frame("/matematica-01/?smoke-no-style",390);
   check([...noStyle.contentDocument.querySelectorAll(".ws-icon")].every(svg=>svg.getBoundingClientRect().width===19),"without CSS: SVG intrinsic width");
   noStyle.remove();
   const short=await frame("/matematica-01/materiali/",1024,{height:420});
   const side=short.contentDocument.querySelector(".ws-index");
   check(side.clientHeight<side.scrollHeight&&side.getBoundingClientRect().height<=392,"short desktop: sidebar fits and scrolls");
   short.remove();
   document.body.dataset.result="pass";report.textContent=results.join("\\n");
 }catch(e){document.body.dataset.result="fail";report.textContent=results.join("\\n")+"\\nERROR "+e.message;}
})();
</script></body>`;
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".svg":"image/svg+xml",".pdf":"application/pdf"};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,"http://127.0.0.1");
 if(u.pathname==="/smoke"){res.setHeader("Content-Type","text/html; charset=utf-8");return res.end(harness);}
 res.setHeader("Cache-Control","no-store");
 if(u.searchParams.has("smoke-no-style"))res.setHeader("Content-Security-Policy","style-src 'none'");
 if(!u.pathname.startsWith("/matematica-01/")){res.writeHead(404);return res.end();}
 let p=path.resolve(root,decodeURIComponent(u.pathname.slice("/matematica-01/".length)));
 if(p!==root&&!p.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 try{if(fs.statSync(p).isDirectory())p=path.join(p,"index.html");res.setHeader("Content-Type",mime[path.extname(p)]||"application/octet-stream");res.end(fs.readFileSync(p));}catch(e){res.writeHead(404);res.end();}
});
const profile=fs.mkdtempSync(path.join(os.tmpdir(),"m01-chrome-"));
server.listen(0,"127.0.0.1",()=>{
 const chrome=process.env.CHROME_BIN||"google-chrome";
 const url="http://127.0.0.1:"+server.address().port+"/smoke";
 const cp=spawn(chrome,["--headless","--no-sandbox","--disable-gpu","--disable-dev-shm-usage","--disable-background-timer-throttling","--disable-renderer-backgrounding","--no-first-run","--user-data-dir="+profile,"--window-size=1600,1000","--virtual-time-budget=15000","--dump-dom",url]);
 let out="",err="";
 cp.stdout.on("data",b=>out+=b);cp.stderr.on("data",b=>err+=b);
 const timer=setTimeout(()=>cp.kill("SIGKILL"),60000);
 cp.on("error",e=>{console.error(e.message);process.exitCode=1;clearTimeout(timer);server.close();fs.rmSync(profile,{recursive:true,force:true});});
 cp.on("close",code=>{
   clearTimeout(timer);server.close();fs.rmSync(profile,{recursive:true,force:true});
   const report=out.match(/<pre id="report">([\s\S]*?)<\/pre>/)?.[1]||"No browser report";
   console.log(report);
   if(code!==0||!out.includes('<body data-result="pass">')){console.error(err.slice(-4000));process.exitCode=1;}
 });
});
