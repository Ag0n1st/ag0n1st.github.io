const root=document.querySelector<HTMLElement>("[data-factory-page]");
if(root){
  for(const list of root.querySelectorAll<HTMLElement>("[data-factory-list]")){
    const choices=[...list.querySelectorAll<HTMLButtonElement>("[data-region-choice]")];
    const grid=list.querySelector<HTMLElement>("[data-factory-grid]")!;
    const cards=[...grid.querySelectorAll<HTMLElement>("[data-factory-video]")];
    const sort=list.querySelector<HTMLSelectElement>("[data-factory-sort]")!;
    const outpost=list.querySelector<HTMLSelectElement>("[data-factory-outpost]");
    const level=list.querySelector<HTMLSelectElement>("[data-factory-level]");
    const more=list.querySelector<HTMLButtonElement>("[data-factory-more]")!;
    const empty=list.querySelector<HTMLElement>("[data-factory-empty]")!;
    let region="wuling",expanded=false;
    const render=()=>{
      if(outpost){
        for(const option of outpost.options)option.hidden=option.value!=="all"&&region!=="all"&&option.dataset.outpostRegion!==region;
        if(outpost.selectedOptions[0]?.hidden)outpost.value="all";
      }
      const matching=cards.filter(card=>(region==="all"||card.dataset.region===region)&&(!outpost||outpost.value==="all"||card.dataset.outpost===outpost.value)&&(!level||level.value==="all"||card.dataset.level===level.value))
        .sort((a,b)=>(Number(b.dataset.order)-Number(a.dataset.order))*(sort.value==="oldest"?-1:1));
      const visible=new Set(expanded?matching:matching.slice(0,3));
      for(const card of cards)card.hidden=!visible.has(card);
      for(const card of matching)grid.append(card);
      for(const button of choices)button.setAttribute("aria-pressed",String(button.dataset.regionChoice===region));
      more.hidden=matching.length<=3;
      more.textContent=expanded?more.dataset.lessLabel!:more.dataset.moreLabel!;
      more.setAttribute("aria-expanded",String(expanded));
      empty.hidden=matching.length!==0;
    };
    for(const choice of choices)choice.addEventListener("click",()=>{region=choice.dataset.regionChoice!;expanded=false;if(outpost)outpost.value="all";if(level)level.value="all";render();});
    for(const control of [sort,outpost,level])control?.addEventListener("change",()=>{expanded=false;render();});
    more.addEventListener("click",()=>{expanded=!expanded;render();});
    render();
  }
  for(const list of root.querySelectorAll<HTMLElement>("[data-blueprint-list]")){
    const region=list.querySelector<HTMLSelectElement>("[data-blueprint-region]")!;
    const server=list.querySelector<HTMLSelectElement>("[data-blueprint-server]")!;
    const cards=[...list.querySelectorAll<HTMLElement>("[data-blueprint-card]")];
    const empty=list.querySelector<HTMLElement>("[data-blueprint-empty]")!;
    const render=()=>{for(const card of cards)card.hidden=!(region.value==="all"||card.dataset.region===region.value)||!(server.value==="all"||card.dataset.server===server.value);empty.hidden=cards.some(card=>!card.hidden);};
    region.addEventListener("change",render);server.addEventListener("change",render);render();
  }
  root.addEventListener("click",async event=>{
    const copy=(event.target as Element).closest<HTMLButtonElement>("[data-copy-blueprint]");
    if(copy){
      const status=copy.parentElement?.querySelector<HTMLElement>("[data-copy-status]");
      try{await navigator.clipboard.writeText(copy.dataset.copyBlueprint!);if(status)status.textContent=copy.dataset.copied!;}
      catch{if(status)status.textContent=copy.dataset.copyFailed!;}
      return;
    }
    const button=(event.target as Element).closest<HTMLButtonElement>("[data-load-video]");
    if(!button)return;
    const id=button.dataset.loadVideo;
    if(!id||!/^[-_A-Za-z0-9]{11}$/.test(id))return;
    const iframe=document.createElement("iframe");
    iframe.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1";
    iframe.title=button.getAttribute("aria-label")||"YouTube";
    iframe.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen=true;
    iframe.referrerPolicy="strict-origin-when-cross-origin";
    button.replaceWith(iframe);
    iframe.focus();
  });
}
