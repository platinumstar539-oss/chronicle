export const instrumentFields = ["name","object","bearer","appearance","history","concept","ability","secondary","range","activation"] as const;
export const masterFields = ["limit","domain","experience","wear","evolutions"] as const;
export const techniqueFields = ["name", "role", "activation", "range", "test", "effect", "limit", "resist", "evolution"] as const;
export const roles = {
  "pt-BR": ["Impacto", "Proteção", "Mobilidade", "Controle", "Suporte", "Percepção", "Transformação", "Especial"],
  en: ["Impact", "Protection", "Mobility", "Control", "Support", "Perception", "Transformation", "Special"],
};
export const fieldLabels = {
  "pt-BR": { bearer: "Portador (atual ou antigo)", appearance: "Aparência", concept: "Conceito", ability: "Habilidade principal", secondary: "Aplicações secundárias", domain: "Domínio atual (mestre)", experience: "Experiência (mestre)", wear: "Desgaste (mestre)", evolutions: "Evoluções (mestre)", name: "Nome", object: "Objeto original", history: "História e significado", manifestation: "Manifestação", role: "Função", limit: "Limitação",
    activation: "Ativação", range: "Alcance ou área", test: "Teste", effect: "Efeito principal", resist: "Como resistir ou interromper", evolution: "Evolução" },
  en: { bearer: "Bearer", appearance: "Appearance", concept: "Concept", ability: "Main ability", secondary: "Secondary uses", domain: "Mastery (GM)", experience: "Experience (GM)", wear: "Wear (GM)", evolutions: "Evolutions (GM)", name: "Name", object: "Original object", history: "History and meaning", manifestation: "Manifestation", role: "Role", limit: "Limitation",
    activation: "Activation", range: "Range or area", test: "Test", effect: "Main effect", resist: "How to resist or interrupt", evolution: "Evolution" },
};
