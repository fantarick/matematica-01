(() => {
  "use strict";
  const form=document.querySelector("#ws-filters");
  if(!form)return;
  const q=document.querySelector("#ws-query"),topic=document.querySelector("#ws-topic"),kind=document.querySelector("#ws-kind"),count=document.querySelector("#ws-count"),empty=document.querySelector("#ws-empty");
  const rows=Array.from(document.querySelectorAll("[data-kind][data-topics]"));
  const params=new URLSearchParams(location.search);
  const preset=(node,value)=>{if(Array.from(node.options).some(o=>o.value===value))node.value=value;};
  preset(topic,params.get("argomento"));preset(kind,params.get("tipo"));q.value=params.get("q")||"";
  const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
  function filter(){
    const tokens=norm(q.value).split(/\s+/).filter(Boolean);
    let shown=0;
    for(const row of rows){
      const visible=(!topic.value||row.dataset.topics.split(" ").includes(topic.value))&&(!kind.value||row.dataset.kind===kind.value)&&tokens.every(t=>norm(row.textContent).includes(t));
      row.hidden=!visible;if(visible)shown++;
    }
    count.textContent=shown+" "+(shown===1?"risorsa":"risorse");
    empty.hidden=shown!==0;
    for(const link of document.querySelectorAll("[data-topic-link],[data-kind-link]")){
      const active=link.dataset.topicLink===topic.value||link.dataset.kindLink===kind.value;
      if(active)link.setAttribute("aria-current","true");else link.removeAttribute("aria-current");
      // Preserve the other criteria when moving through the sidebar or resource tabs.
      const target=new URL(link.href,location.href);
      const nextTopic=link.dataset.topicLink ?? topic.value;
      const nextKind=link.dataset.kindLink ?? kind.value;
      for(const [key,value] of [["argomento",nextTopic],["tipo",nextKind],["q",q.value.trim()]]){
        if(value)target.searchParams.set(key,value);else target.searchParams.delete(key);
      }
      link.href=target.href;
    }
  }
  form.addEventListener("input",filter);form.addEventListener("change",filter);
  form.addEventListener("submit",e=>{e.preventDefault();filter();});
  form.addEventListener("reset",e=>{e.preventDefault();q.value=topic.value=kind.value="";filter();});
  form.hidden=false;filter();
})();
