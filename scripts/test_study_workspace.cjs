const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");
const html=read("docs/materiali/index.html"),catalog=JSON.parse(read("docs/materiali/catalogo.json"));
for(const item of catalog)assert.ok(html.includes('data-catalog-id="'+item.id+'"'),item.id);
assert.equal((html.match(/data-catalog-id="/g)||[]).length,catalog.length);
const handlers={},form={hidden:true,addEventListener:(k,f)=>handlers[k]=f};
const q={value:""},topic={value:"",options:[{value:""},{value:"funzioni"},{value:"analisi"}]},kind={value:"",options:[{value:""},{value:"esercizi"},{value:"svolti"},{value:"formulari"}]};
const rows=[{dataset:{kind:"esercizi",topics:"algebra funzioni"},textContent:"Parabola e proprietà"},{dataset:{kind:"svolti",topics:"funzioni"},textContent:"Parabola"}];
const count={},empty={};
const base="https://example.test/matematica-01/materiali/index.html";
const links=[{dataset:{topicLink:"analisi"},href:base+"?argomento=analisi#risorse"},{dataset:{kindLink:"svolti"},href:base+"?tipo=svolti#risorse"},{dataset:{topicLink:""},href:base+"#risorse"}].map(l=>Object.assign(l,{setAttribute(){},removeAttribute(){}}));
const nodes={"#ws-filters":form,"#ws-query":q,"#ws-topic":topic,"#ws-kind":kind,"#ws-count":count,"#ws-empty":empty};
vm.runInNewContext(read("docs/workspace-filter.js"),{document:{querySelector:s=>nodes[s],querySelectorAll:s=>s==="[data-kind][data-topics]"?rows:links},URL,URLSearchParams,location:{href:base,search:"?argomento=funzioni&tipo=esercizi&q=proprieta"}});
assert.equal(form.hidden,false);assert.equal(rows[0].hidden,false);assert.equal(rows[1].hidden,true);
assert.equal(new URL(links[0].href).searchParams.get("tipo"),"esercizi");
assert.equal(new URL(links[1].href).searchParams.get("argomento"),"funzioni");
assert.equal(new URL(links[1].href).searchParams.get("q"),"proprieta");
assert.equal(new URL(links[2].href).searchParams.get("argomento"),null);
assert.equal(new URL(links[2].href).searchParams.get("tipo"),"esercizi");
assert.equal(new URL(links[2].href).searchParams.get("q"),"proprieta");
kind.value="formulari";handlers.change();assert.equal(empty.hidden,false);
handlers.reset({preventDefault(){}});assert.ok(rows.every(r=>!r.hidden));assert.equal(count.textContent,"2 risorse");
topic.value="analisi";handlers.change();assert.ok(rows.every(r=>r.hidden));
console.log("OK workspace: catalog alignment, combined filters, query presets, reset and empty states.");

// Iconography must not replace accessible text or break the sidebar selector.
for(const page of [html,read("docs/index.html")]){
  assert.match(page,/class="ws-index" aria-label="Indice degli argomenti"/);
  assert.equal((page.match(/class="ws-topic-icon"/g)||[]).length,6);
  for(const [kind,icon] of Object.entries({esercizi:"pencil",svolti:"check",formulari:"formula",metodi:"route",lezioni:"book"})){
    assert.ok(page.includes('data-kind-link="'+kind+'"><svg class="ws-icon" data-icon="'+icon+'" aria-hidden="true"'),kind);
  }
  assert.ok(!page.includes('class="workspace-index"'));
}
assert.match(read("docs/style.css"),/\.ws-index\{/);
console.log("OK workspace: consistent icons, accessible labels and sidebar selector.");
