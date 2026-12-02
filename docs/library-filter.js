(() => {
  "use strict";
  const form=document.querySelector("#library-filters");
  if(!form)return;
  const query=document.querySelector("#library-query");
  const topic=document.querySelector("#library-topic");
  const level=document.querySelector("#library-level");
  const count=document.querySelector("#library-count");
  const empty=document.querySelector("#library-empty");
  const rows=Array.from(document.querySelectorAll("[data-resource]"));
  const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  const params=new URLSearchParams(location.search);
  const preset=params.get("argomento");
  if(Array.from(topic.options).some(o=>o.value===preset))topic.value=preset;
  function filter(){
    const tokens=normalize(query.value).split(/\s+/).filter(Boolean);
    let shown=0;
    for(const row of rows){
      const visible=(!topic.value||row.dataset.topics.split(" ").includes(topic.value))&&(!level.value||row.dataset.level===level.value)&&tokens.every(t=>normalize(row.textContent).includes(t));
      row.hidden=!visible;
      if(visible)shown++;
    }
    count.textContent=shown+" "+(shown===1?"materiale disponibile":"materiali disponibili");
    empty.hidden=shown!==0;
  }
  form.addEventListener("input",filter);
  form.addEventListener("change",filter);
  form.addEventListener("submit",e=>{e.preventDefault();filter();});
  form.addEventListener("reset",e=>{e.preventDefault();query.value="";topic.value="";level.value="";filter();});
  form.hidden=false;
  filter();
})();
