export type CanonAbilityStatus = "demonstrada" | "confirmada_sem_demonstração" | "não_confirmada";
export type CanonAbility = { name:string; description:string; status:CanonAbilityStatus; chronology:string; source:string };
export const BLEACH_CANON_ABILITIES:Record<string,CanonAbility[]> = {
 "rukia-kuchiki":[
  {name:"Sode no Shirayuki — Shikai",description:"Zanpakutō que reduz a temperatura do corpo e do que toca; suas danças incluem Tsukishiro, Hakuren e Shirafune.",status:"demonstrada",chronology:"Arco da Guerra Sangrenta; Bankai só no trecho final",source:"Mangá, Guerra Sangrenta dos Mil Anos"},
  {name:"Hakka no Togame — Bankai",description:"Libera frio extremo em grande área; exige controle cuidadoso da temperatura e recuperação gradual.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — invasão da Soul Society",source:"Mangá, Guerra Sangrenta dos Mil Anos"},
  {name:"Kidō",description:"Conhecimento de Hadō e Bakudō; repertório exato varia conforme a cena.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá e anime"}
 ],
 "renji-abarai":[
  {name:"Zabimaru — Shikai",description:"Lâmina segmentada extensível para ataques de alcance variável.",status:"demonstrada",chronology:"Arco da Soul Society em diante",source:"Mangá, Soul Society"},
  {name:"Hihiō Zabimaru",description:"Primeira forma de Bankai, com corpo segmentado e ataques de esmagamento e contenção.",status:"demonstrada",chronology:"Soul Society / Arrancar",source:"Mangá, Soul Society e Arrancar"},
  {name:"Sōō Zabimaru",description:"Verdadeiro Bankai, com forma dividida entre Hihiō e Orochiō; inclui Zaga Teppō.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta dos Mil Anos"},
  {name:"Zaga Teppō",description:"Ataque concentrado de energia associado ao verdadeiro Bankai.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta dos Mil Anos"}
 ],
 "uryu-ishida":[
  {name:"Heilig Bogen / Heilig Pfeil",description:"Arco e projéteis formados com Reishi; alta precisão à distância.",status:"demonstrada",chronology:"Arcos iniciais e Guerra Sangrenta",source:"Mangá, arcos Quincy"},
  {name:"Hirenkyaku",description:"Movimentação rápida sobre plataformas de Reishi.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, arcos Quincy"},
  {name:"Blut Vene e Blut Arterie",description:"Técnicas Quincy de circulação de Reishi para defesa e ataque.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Letzt Stil",description:"Técnica Quincy extrema usada no passado, com perda temporária dos poderes após o uso.",status:"demonstrada",chronology:"Arco da Soul Society — flashback/treinamento",source:"Mangá, Soul Society"},
  {name:"Schrift A — The Antithesis",description:"Inverte acontecimentos entre dois alvos escolhidos, conforme as condições da habilidade.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — parte final",source:"Mangá, Guerra Sangrenta"}
 ],
 "orihime-inoue":[
  {name:"Shun Shun Rikka",description:"Seis espíritos que executam as manifestações defensivas, restauradoras e ofensivas de Orihime.",status:"demonstrada",chronology:"Despertar no arco inicial; evolui até a Guerra Sangrenta",source:"Mangá, início da série"},
  {name:"Santen Kesshun",description:"Barreira defensiva que rejeita o que ocorre dentro da área delimitada.",status:"demonstrada",chronology:"Arco inicial em diante",source:"Mangá, início da série"},
  {name:"Sōten Kisshun",description:"Rejeita um acontecimento e restaura o estado anterior do alvo.",status:"demonstrada",chronology:"Arco inicial em diante",source:"Mangá, início da série"},
  {name:"Koten Zanshun",description:"Manifestação ofensiva do Shun Shun Rikka.",status:"demonstrada",chronology:"Arco inicial em diante",source:"Mangá, início da série"},
  {name:"Shiten Kōshun",description:"Técnica defensiva que responde ao ataque recebido com uma contraofensiva.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"}
 ],
 "yasutora-sado":[
  {name:"Brazo Derecha de Gigante",description:"Fullbring que manifesta um braço direito blindado, com grande capacidade defensiva e descarga de energia.",status:"demonstrada",chronology:"Arco de Hueco Mundo",source:"Mangá, Hueco Mundo"},
  {name:"El Directo",description:"Golpe concentrado executado com o braço direito aprimorado.",status:"demonstrada",chronology:"Após treinamento com Urahara e Renji",source:"Mangá, Hueco Mundo"},
  {name:"Brazo Izquierda del Diablo",description:"Manifestação ofensiva do braço esquerdo, voltada a ataques de grande impacto.",status:"demonstrada",chronology:"Arco de Hueco Mundo",source:"Mangá, Hueco Mundo"},
  {name:"La Muerte",description:"Golpe concentrado do Brazo Izquierda del Diablo.",status:"demonstrada",chronology:"Arco de Hueco Mundo",source:"Mangá, Hueco Mundo"},
  {name:"Fullbring",description:"Natureza espiritual do poder de Chad, ligada ao objeto e à alma das coisas.",status:"demonstrada",chronology:"Arco do Agente Perdido",source:"Mangá, Agente Perdido"}
 ],
 "kisuke-urahara":[
  {name:"Benihime — Nake",description:"Libera uma descarga de energia espiritual cortante.",status:"demonstrada",chronology:"Desde o arco inicial",source:"Mangá, início da série"},
  {name:"Benihime — Chikasumi no Tate",description:"Barreira de energia em forma de névoa carmesim.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Benihime — técnicas de energia",description:"Disparos, redes e explosões de energia carmesim, adaptados à situação.",status:"demonstrada",chronology:"Arco Arrancar e Guerra Sangrenta",source:"Mangá, Arrancar / Guerra Sangrenta"},
  {name:"Kidō avançado",description:"Domínio de Hadō, Bakudō e feitiços de alto nível, inclusive sem encantamento em algumas ocasiões.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"},
  {name:"Kannonbiraki Benihime Aratame — Bankai",description:"Reestrutura aquilo que toca, podendo abrir, reparar ou modificar estruturas e corpos.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"}
 ],
 "yoruichi-shihoin":[
  {name:"Shunpo",description:"Especialista de velocidade excepcional em deslocamento espiritual.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"},
  {name:"Hakuda",description:"Combate corporal de elite, inclusive contra oponentes armados.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"},
  {name:"Shunkō",description:"Combina Hakuda e Kidō, envolvendo o corpo com energia espiritual.",status:"demonstrada",chronology:"Arco Soul Society em diante",source:"Mangá, Soul Society"},
  {name:"Shunkō: Raijin Senkei",description:"Manifestação avançada de Shunkō com energia elétrica concentrada.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Shunkō: Raiju Senkei",description:"Forma avançada e instável de Shunkō, com manifestação elétrica bestial.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — confronto final",source:"Mangá, Guerra Sangrenta"}
 ],
 "byakuya-kuchiki":[
  {name:"Senbonzakura — Shikai",description:"A lâmina se fragmenta em inúmeras lâminas pequenas controladas pelo movimento.",status:"demonstrada",chronology:"Arco da Soul Society em diante",source:"Mangá, Soul Society"},
  {name:"Senbonzakura Kageyoshi — Bankai",description:"Cria grandes conjuntos de lâminas que podem ser controlados em ataques e defesas.",status:"demonstrada",chronology:"Arco da Soul Society em diante",source:"Mangá, Soul Society"},
  {name:"Senkei",description:"Configura as lâminas em um espaço de combate concentrado ao redor de Byakuya.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Gōkei",description:"Concentra as lâminas em um ataque envolvente.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Shūkei: Hakuteiken",description:"Concentra as lâminas em uma forma de poder para um ataque decisivo.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Kidō e Hohō",description:"Uso tático de feitiços e deslocamento de alta velocidade.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"}
 ],
 "toshiro-hitsugaya":[
  {name:"Hyōrinmaru — Shikai",description:"Manipula gelo e água atmosférica para criar ataques e estruturas congelantes.",status:"demonstrada",chronology:"Desde o arco Soul Society",source:"Mangá, Soul Society"},
  {name:"Daiguren Hyōrinmaru — Bankai",description:"Forma adulta de combate com asas e estruturas de gelo; seu poder cresce conforme as flores de gelo se completam.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Hyōten Hyakkasō",description:"Técnica de congelamento em larga escala associada ao Bankai.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Congelamento de funções",description:"Na maturação completa, pode congelar funções e propriedades do que alcança.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — forma adulta",source:"Mangá, Guerra Sangrenta"}
 ],
 "kenpachi-zaraki":[
  {name:"Combate de espada e força espiritual",description:"Força física e resistência excepcionais; adapta-se durante confrontos extremos.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"},
  {name:"Nozarashi — Shikai",description:"Libera uma lâmina de grande poder de corte e destruição.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Bankai",description:"Transformação que eleva brutalmente sua capacidade física e ofensiva, mas é difícil de controlar.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — parte final",source:"Mangá, Guerra Sangrenta"},
  {name:"Kendō",description:"Técnica de combate com espada ensinada por Yachiru Unohana; usada para concentrar poder em golpes.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"}
 ],
 "sosuke-aizen":[
  {name:"Kyōka Suigetsu — Kanzen Saimin",description:"Hipnose completa que manipula os sentidos de quem presenciou sua liberação.",status:"demonstrada",chronology:"Revelada no arco Soul Society; usada até a Guerra Sangrenta",source:"Mangá, Soul Society"},
  {name:"Kidō de alto nível",description:"Domínio de Hadō e Bakudō, incluindo feitiços de alto nível.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"},
  {name:"Hōgyoku — evolução e regeneração",description:"Fusão com o Hōgyoku que aumenta poder, resistência e capacidade de adaptação.",status:"demonstrada",chronology:"Arco da Cidade Falsa de Karakura",source:"Mangá, Arrancar"},
  {name:"Pressão espiritual esmagadora",description:"Reiryoku de escala extraordinária, capaz de afetar o ambiente e oponentes.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"}
 ],
 "yhwach":[
  {name:"The Almighty",description:"Percebe inúmeros futuros possíveis e pode alterar o futuro que se concretiza.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos — parte final",source:"Mangá, Guerra Sangrenta"},
  {name:"Sankt Altar",description:"Técnica Quincy que absorve poder espiritual do alvo.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Auswählen",description:"Redistribui poder Quincy ao retirar energia de determinados indivíduos.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Blut",description:"Técnica Quincy de reforço ofensivo e defensivo por circulação de Reishi.",status:"demonstrada",chronology:"Guerra Sangrenta dos Mil Anos",source:"Mangá, Guerra Sangrenta"},
  {name:"Absorção do Rei das Almas",description:"Absorve o poder do Rei das Almas e amplia sua autoridade espiritual.",status:"demonstrada",chronology:"Clímax da Guerra Sangrenta",source:"Mangá, Guerra Sangrenta"}
 ],
 "shinji-hirako":[
  {name:"Sakanade — Shikai",description:"Inverte a percepção direcional do oponente que sente seu aroma.",status:"demonstrada",chronology:"Arco Arrancar em diante",source:"Mangá, Arrancar"},
  {name:"Sakasama Yokoshima Happō Fusagari — Bankai",description:"Inverte a percepção de aliados e inimigos sobre quem é adversário, sendo perigoso em batalhas com grupos.",status:"demonstrada",chronology:"Romance oficial CFYOW; não demonstrado no mangá principal",source:"Bleach: Can't Fear Your Own World"},
  {name:"Máscara Vizard e Cero",description:"Hollowficação temporária e uso de energia Hollow.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Kidō",description:"Uso de feitiços espirituais como Shinigami experiente.",status:"demonstrada",chronology:"Ao longo da série",source:"Mangá, vários arcos"}
 ],
 "grimmjow-jaegerjaquez":[
  {name:"Cero e Bala",description:"Disparos de energia Hollow, com diferença de potência e velocidade.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Sonído e Hierro",description:"Movimentação rápida Arrancar e pele espiritual resistente.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Gran Rey Cero",description:"Variação de Cero de alto nível usada por Espada.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Pantera — Resurrección",description:"Liberação que amplia velocidade, força e características felinas.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Desgarrón",description:"Projéteis em forma de garras de energia disparados na Resurrección.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"}
 ],
 "ulquiorra-cifer":[
  {name:"Cero e Cero Oscuras",description:"Disparo de energia Hollow e sua variação de alto poder usada por Espada.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Sonído, Hierro e Pesquisa",description:"Movimentação, defesa e percepção espiritual características de Arrancar.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Regeneração instantânea",description:"Regenera membros e partes externas, mas não consegue restaurar órgãos internos.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Murciélago — Resurrección",description:"Liberação que amplia poder, velocidade e capacidades de combate.",status:"demonstrada",chronology:"Arco Arrancar",source:"Mangá, Arrancar"},
  {name:"Segunda Etapa",description:"Segunda liberação exclusiva mostrada, com aumento extremo de poder.",status:"demonstrada",chronology:"Arco Arrancar — confronto final com Ichigo",source:"Mangá, Arrancar"},
  {name:"Lanza del Relámpago",description:"Lança de energia espiritual de grande poder destrutivo.",status:"demonstrada",chronology:"Arco Arrancar — Segunda Etapa",source:"Mangá, Arrancar"}
 ]
};
