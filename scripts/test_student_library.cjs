const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const root=path.join(__dirname,"../docs");
const home=fs.readFileSync(path.join(root,"index.html"),"utf8");
const lib=fs.readFileSync(path.join(root,"materiali/index.html"),"utf8");
for(const id of ["esercizi","formulari","strategie","lezioni"]){assert.ok(home.includes("materiali/index.html#"+id));assert.ok(lib.includes('id="'+id+'"'));}
assert.ok(home.includes('id="hero-motion"'));assert.ok(home.includes('src="hero-motion.js"'));assert.ok(!home.includes(">Pausa animazioni</button>"));
function el(props={}){return Object.assign({hidden:false,handlers:{},addEventListener(k,f){this.handlers[k]=f}},props);}
const a=el({textContent:"Parabola",dataset:{keywords:"funzioni grafici"}}),b=el({textContent:"Equazioni",dataset:{keywords:"algebra"}});
const g1=el({querySelectorAll:()=>[a,b]}),g2=el({querySelectorAll:()=>[]});
const form=el({hidden:true}),query=el({value:"",focus(){}}),count=el(),none=el();
const document={querySelector:id=>({"#library-filter":form,"#library-query":query,"#library-count":count,"#library-no-results":none})[id],querySelectorAll:()=>[g1,g2]};
vm.runInNewContext(fs.readFileSync(path.join(root,"student-library.js"),"utf8"),{document});
assert.equal(form.hidden,false);assert.equal(count.textContent,"2 risorse trovate");assert.equal(g2.hidden,false);
query.value="PARABOLA";query.handlers.input();assert.equal(a.hidden,false);assert.equal(b.hidden,true);assert.equal(g2.hidden,true);assert.equal(count.textContent,"1 risorsa trovata");
query.value="inesistente";query.handlers.input();assert.equal(none.hidden,false);assert.equal(g1.hidden,true);
form.handlers.reset({preventDefault(){}});assert.equal(a.hidden,false);assert.equal(b.hidden,false);assert.equal(g2.hidden,false);assert.equal(none.hidden,true);
console.log("OK student-first: sezioni, hero, ricerca, nessun risultato e ripristino.");
