const animeCampaigns = [
  { id: "avatar", name: "AVATAR: A LENDA DE AANG", subtitle: "Quatro nações · Dobra elemental · Equilíbrio", image: "https://upload.wikimedia.org/wikipedia/en/8/86/Avatar_The_Last_Airbender_title.jpg", href: "/painel", tone: "border-sky-500" },
  { id: "avatar", name: "AVATAR: A LENDA DE AANG", subtitle: "Quatro nações · Dobra elemental · Equilíbrio", image: "https://upload.wikimedia.org/wikipedia/en/8/86/Avatar_The_Last_Airbender_title.jpg", href: "/painel", tone: "border-sky-500" },
  { id: "bleach", name: "BLEACH", subtitle: "Soul Society · Caminhos espirituais", image: "https://de7i3bh7bgh0d.cloudfront.net/2022/08/05/21/55/15/48fda26b-d424-46fd-829e-52e5be0012c5/BLE_ThousandYearBloodWar_DigitalPoster_1200_FINAL.jpg", href: "/bleach/personagens", tone: "border-red-600" },
  { id: "blue-lock", name: "BLUE LOCK", subtitle: "Projeto de futebol · Ego e evolução", image: "https://bluelock-anime-en.com/wp-content/themes/anime/assets/images/gallery03.jpg", href: "/painel", tone: "border-sky-500" },
  { id: "fire-force", name: "FIRE FORCE", subtitle: "Pirocinese · Companhias especiais · Adolla", image: "https://cdn.myanimelist.net/images/anime/1664/103275l.jpg", href: "/painel", tone: "border-orange-500" },
  { id: "gachiakuta", name: "GACHIAKUTA", subtitle: "Esfera · Solo · Instrumentos Vitais", image: "https://www.gachiakuta-anime.com/assets/img/gallery/gallery_kv_2.jpg", href: "/personagens", tone: "border-red-600" },
  { id: "hunter-x-hunter", name: "HUNTER × HUNTER", subtitle: "Nen · Associações · Exploração", image: "https://www.ntv.co.jp/english/pc/user_images/k3d60px4jdfpi78f5v10ttmr9nihfy.jpg", href: "/painel", tone: "border-emerald-500" },
] as const;

export function AnimeCampaignGrid() {
  return (
    <section className="mt-14">
      <div className="card !p-4 sm:!p-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[.28em] text-accent">CHRONICLE MULTIVERSE</p>
            <h2 className="mt-1 font-display text-4xl sm:text-5xl">Campanhas</h2>
          </div>
          <a href="/painel" className="border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-accent hover:text-black">Abrir painel →</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {animeCampaigns.map((anime) => (
            <a key={anime.id} href={anime.href} className={`group relative isolate min-h-52 overflow-hidden border-l-4 ${anime.tone} bg-black`}>
              <img src={anime.image} alt={`Arte oficial do anime ${anime.name}`} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-65 transition duration-500 group-hover:scale-105 group-hover:opacity-85" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-black/5" />
              <div className="flex min-h-52 flex-col justify-end p-5">
                <h3 className="font-display text-3xl tracking-wide text-white sm:text-4xl">{anime.name}</h3>
                <p className="mt-1 text-sm text-white/80">{anime.subtitle}</p>
                <span className="mt-4 inline-flex w-fit border border-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">Explorar universo ↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AnimeCampaignCover({ universe }: { universe: string | null }) {
  const anime = animeCampaigns.find((item) => item.id === universe) ?? animeCampaigns[2];
  return <img src={anime.image} alt={`Arte do anime ${anime.name}`} loading="lazy" className="h-24 w-20 shrink-0 border border-white/20 object-cover sm:h-28 sm:w-24" />;
}
