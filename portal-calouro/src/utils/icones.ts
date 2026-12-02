export interface IconeOpcao {
  v: string;
  l: string;
  path: string;
  aliases?: string[];
}

export const ICONES_VETOR: IconeOpcao[] = [
  {
    v: '🔬',
    l: '🔬 Laboratório / Pesquisa',
    path: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9',
    aliases: ['pesquisa', '🧪'],
  },
  {
    v: '👨‍🏫',
    l: '👨‍🏫 Monitoria / Ensino',
    path: 'M3 4h18v12H3zM12 16v5M8 21h8M7 9h10M7 12h6',
    aliases: ['ensino', '👩‍🏫', '🧑‍🏫'],
  },
  {
    v: '🚀',
    l: '🚀 Extensão / Projetos',
    path: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    aliases: ['extensao', '🌍', '🌐'],
  },
  {
    v: '💼',
    l: '💼 Estágio / Mercado',
    path: 'M3 8h18v12H3zM9 8V4h6v4M3 13h18',
    aliases: ['mercado'],
  },
  {
    v: '🛠️',
    l: '🛠️ Ferramentas / Utilitários',
    path: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
    aliases: ['ferramentas', '🛠', '🔧', '⚙️', '⚙'],
  },
  {
    v: '📌',
    l: '📌 Fixado / Geral',
    path: 'M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z',
    aliases: ['alfinete', '📍'],
  },
  {
    v: '💻',
    l: '💻 Código / Programação',
    path: 'M8 8l-4 4 4 4M16 8l4 4-4 4M14 4l-4 16',
    aliases: ['codigo', '🖥️', '⌨️'],
  },
  {
    v: '🤖',
    l: '🤖 IA / Robótica / Automação',
    path: 'M12 8V4H8M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8zM2 14h2M20 14h2M9 13v2M15 13v2',
    aliases: ['ia', 'bot'],
  },
  {
    v: '🏆',
    l: '🏆 Competições / Prêmios',
    path: 'M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z',
    aliases: ['trofeu', '🥇'],
  },
  {
    v: '📚',
    l: '📚 Estudos / Biblioteca',
    path: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zm0 15A2.5 2.5 0 0 0 6.5 21H20v-3',
    aliases: ['livro', '📖', '📘'],
  },
  {
    v: '📂',
    l: '📂 Documentos / Tutoriais',
    path: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    aliases: ['pasta', '📁'],
  },
  {
    v: '💡',
    l: '💡 Inovação / Ideias / Dicas',
    path: 'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
    aliases: ['ideia'],
  },
  {
    v: '👥',
    l: '👥 Grupos / Comunidade / Ligas',
    path: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    aliases: ['grupos', '🤝'],
  },
  {
    v: '📅',
    l: '📅 Eventos / Calendário',
    path: 'M3 8h18M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
    aliases: ['eventos', '🗓️'],
  },
  {
    v: '🎓',
    l: '🎓 Graduação / Acadêmico',
    path: 'M2 10l10-5 10 5-10 5zM6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 10v6',
    aliases: ['formatura'],
  },
  {
    v: '⭐',
    l: '⭐ Destaque / Bolsas',
    path: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
    aliases: ['estrela', '🌟'],
  },
  {
    v: '🔗',
    l: '🔗 Links / Sistemas / Portais',
    path: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
    aliases: ['link'],
  },
  {
    v: '📢',
    l: '📢 Avisos / Editais / Notícias',
    path: 'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13',
    aliases: ['avisos', '📣'],
  },
  {
    v: '🧭',
    l: '🧭 Guia / Orientação / Mapas',
    path: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z',
    aliases: ['guia', '🗺️'],
  },
  {
    v: '❤️',
    l: '❤️ Assistência / Apoio / Saúde',
    path: 'M12 21s-7-4.5-9.2-8.5C1.2 9.5 2.8 5.5 6.5 5.1c2.1-.2 4 .9 5.5 2.7 1.5-1.8 3.4-2.9 5.5-2.7 3.7.4 5.3 4.4 3.7 7.4C19 16.5 12 21 12 21z',
    aliases: ['saude', 'assistencia', '❤'],
  },
];

// Opções prontas para o <select> do Painel Admin (salva o próprio emoji no banco)
export const ICONES_OPCOES = ICONES_VETOR.map(({ v, l }) => ({ v, l }));

const encontrarIcone = (valor?: string) => {
  const limpo = String(valor || '').trim();
  if (!limpo) return undefined;
  return ICONES_VETOR.find((ic) => ic.v === limpo || ic.aliases?.includes(limpo));
};

// Retorna o path SVG para desenhar o vetor nas páginas
export const resolverIconePath = (icone?: string, categoria?: string): string => {
  const limpo = String(icone || '').trim();
  if (limpo.startsWith('M')) return limpo;
  const achado = encontrarIcone(limpo) || encontrarIcone(categoria);
  return achado ? achado.path : ICONES_VETOR.find((i) => i.v === '📌')!.path;
};