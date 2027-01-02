type Action = { href: string; label: string; detail: string };
const universeVisuals: Record<string,{label:string;image:string;subtitle:string}> = {
 "fire-force":{label:"FIRE FORCE",image:"https://images.justwatch.com/poster/199473472/s718",subtitle:"Pirocinese · Companhias especiais · Adolla"},
 avatar:{label:"AVATAR: A LENDA DE AANG",image:"https://upload.wikimedia.org/wikipedia/en/8/86/Avatar_The_Last_Airbender_title.jpg",subtitle:"Quatro nações · Dobra elemental · Equilíbrio"},

 bleach:{label:"BLEACH",image:"https://cdn.myanimelist.net/images/anime/3/40451l.jpg",subtitle:"Soul Society · Shinigami · Quincy · Hollows"},
 "hunter-x-hunter":{label:"HUNTER × HUNTER",image:"https://cdn.myanimelist.net/images/anime/1337/99013l.jpg",subtitle:"Hunters · Nen · Jornadas e descobertas"},
 "solo-leveling":{label:"SOLO LEVELING",image:"https://cdn.myanimelist.net/images/anime/1926/140799l.jpg",subtitle:"Caçadores · Portais · Dungeons · O Sistema"},
 gachiakuta:{label:"GACHIAKUTA",image:"https://gachiakuta-anime.com/assets/img/top/main/kv.jpg",subtitle:"Cleaners · Jinki · A esfera e o Abismo"},
 free:{label:"SISTEMA LIVRE",image:"",subtitle:"Uma campanha original do Chronicle"},
};
export function CampaignHeader({name,universe,campaignId,actions=[],children}:{name:string;universe:string;campaignId?:string;actions?:Action[];children?:React.ReactNode}) {
 const visual=universeVisuals[universe]??universeVisuals.free;
 return <div className="mb-8 space-y-5">
  <section className="overflow-hidden border-2 border-ink bg-[#17181a] shadow-[8px_8px_0_rgb(var(--accent))]">
   <div className="grid md:grid-cols-[190px_1fr]">
    <div className="relative min-h-[190px] bg-black">
     {visual.image?<img src={visual.image} alt={visual.label+" — imagem promocional do anime"} className="absolute inset-0 h-full w-full object-cover"/>:<div className="flex h-full min-h-[190px] items-center justify-center font-display text-5xl text-accent">CH</div>}
     <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent md:bg-gradient-to-r"/>
    </div>
    <div className="flex min-w-0 flex-col justify-center p-5 md:p-7">
     <p className="text-xs font-semibold tracking-[.28em] text-accent">CHRONICLE MULTIVERSE · {visual.label}</p>
     <h1 className="mt-3 !m-0 !block !transform-none !bg-transparent !p-0 !text-4xl !text-ink !shadow-none sm:!text-5xl">{name}</h1>
     <p className="mt-2 text-sm text-muted">{visual.subtitle}</p>
     <p className="mt-4 text-xs uppercase tracking-widest text-muted">Área da campanha</p>
    </div>
   </div>
  </section>
  {actions.length>0&&<nav aria-label="Ações da campanha" className="grid gap-3 sm:grid-cols-2">
   {actions.map(action=><a key={action.href} href={action.href} className="group flex min-h-20 items-center justify-between gap-4 border border-muted bg-[#17181a] px-4 py-3 transition hover:border-accent hover:shadow-[4px_4px_0_rgb(var(--accent))]">
    <span><b className="block font-display text-xl uppercase">{action.label}</b><small className="mt-1 block text-sm text-muted">{action.detail}</small></span>
    <span aria-hidden="true" className="text-2xl text-accent transition group-hover:translate-x-1">→</span>
   </a>)}
  </nav>}
  {children&&<section className="border border-muted bg-[#17181a] p-4 shadow-[5px_5px_0_rgb(var(--accent))]"><p className="mb-3 text-xs font-semibold uppercase tracking-[.2em] text-accent">Participantes</p>{children}</section>}
 </div>;
}
