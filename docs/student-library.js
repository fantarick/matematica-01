(() => {
  "use strict";
  const form=document.querySelector("#library-filter");
  if (!form) return;
  const query=document.querySelector("#library-query");
  const count=document.querySelector("#library-count");
  const none=document.querySelector("#library-no-results");
  const groups=[...document.querySelectorAll("[data-library-group]")];
  const normalize=s=>s.toLocaleLowerCase("it").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const cards=groups.flatMap(group=>[...group.querySelectorAll("[data-resource]")].map(card=>({group,card,index:normalize(card.textContent+" "+(card.dataset.keywords||""))})));
  function filter(){
    const terms=normalize(query.value).trim().split(/\s+/).filter(Boolean);
    let shown=0;
    for(const entry of cards){
      const visible=terms.every(term=>entry.index.includes(term));
      entry.card.hidden=!visible;
      if(visible)shown++;
    }
    for(const group of groups)group.hidden=terms.length>0&&!cards.some(entry=>entry.group===group&&!entry.card.hidden);
    none.hidden=shown!==0||terms.length===0;
    count.textContent=shown+" "+(shown===1?"risorsa trovata":"risorse trovate");
  }
  query.addEventListener("input",filter);
  form.addEventListener("submit",event=>event.preventDefault());
  form.addEventListener("reset",event=>{event.preventDefault();query.value="";filter();query.focus();});
  form.hidden=false;filter();
})();
