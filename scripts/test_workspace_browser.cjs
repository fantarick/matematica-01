// Browser smoke test of the built Pages artifact. Requires Chrome (installed on hosted Ubuntu).
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),http=require("node:http"),os=require("node:os"),{spawn}=require("node:child_process");
const root=path.resolve(process.argv[2]||"_site");
const harness=`<!doctype html><meta charset="utf-8"><title>Workspace smoke</title><body data-result="pending"><pre id="report"></pre><script>
(async()=>{
 const report=document.querySelector("#report"),results=[];
 function check(ok,label){if(!ok)throw new Error(label);results.push(label);}
 async function frame(url,width){
   const f=document.createElement("iframe"); f.style.cssText="display:block;border:0;width:"+width+"px;height:900px";
   await new Promise((resolve,reject)=>{f.onload=resolve;f.onerror=reject;f.src=url;document.body.append(f)});
   return f;
 }
 try{
   for(const width of [320,390,768,1440]){
     for(const prefix of ["","docs/"]){
       for(const page of ["index.html","materiali/index.html?argomento=funzioni&tipo=svolti#workspace"]){
         const f=await frame("/matematica-01/"+prefix+page,width),w=f.contentWindow,d=f.contentDocument;
         const name=prefix+page+" @"+width;
         check(w.innerWidth===width,name+": viewport");
         check(d.documentElement.scrollWidth<=d.documentElement.clientWidth+2,name+": no horizontal overflow");
         check(d.querySelectorAll("main").length===1 && d.querySelectorAll("h1").length===1,name+": structure");
         const nav=d.querySelector(".ws-index");
         check(!!nav && nav.querySelectorAll(".ws-topic-icon").length===6,name+": topic icons");
         check(w.getComputedStyle(nav).position===(width>760?"sticky":"static"),name+": responsive sidebar");
         if(page.startsWith("materiali/")){
           const form=d.querySelector("#ws-filters"),q=d.querySelector("#ws-query");
           check(!form.hidden && d.querySelector("#ws-kind").value==="svolti",name+": filter preset");
           check(d.querySelectorAll("[data-kind][data-topics]:not([hidden])").length===2,name+": matching solutions");
           const link=d.querySelector('[data-topic-link="algebra"]');
           check(new URL(link.href).searchParams.get("tipo")==="svolti",name+": preserved resource type");
           q.value="nonexistent-zz";q.dispatchEvent(new w.Event("input",{bubbles:true}));
           check(!d.querySelector("#ws-empty").hidden,name+": empty result");
           form.reset();check(d.querySelectorAll("[data-kind][data-topics]:not([hidden])").length===5,name+": reset");
           q.focus();check(d.activeElement===q,name+": focusable search");
         }else{
           check(d.querySelector("#hero-digit").textContent.match(/^[01πℯ∂∞Σ∫√∀]$/u),name+": hero signature");
           check(d.querySelector(".hero .button").getAttribute("href")==="materiali/index.html",name+": hero route");
         }
         f.remove();
       }
     }
   }
   document.body.dataset.result="pass";report.textContent=results.join("\\n");
 }catch(e){document.body.dataset.result="fail";report.textContent=results.join("\\n")+"\\nERROR "+e.message;}
})();
</script></body>`;
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".svg":"image/svg+xml",".pdf":"application/pdf"};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,"http://127.0.0.1");
 if(u.pathname==="/smoke"){res.setHeader("Content-Type","text/html; charset=utf-8");return res.end(harness);}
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
