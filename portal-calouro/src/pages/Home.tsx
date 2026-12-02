import { useEffect } from 'react';
import { useConteudo } from '../context/ConteudoContext';

const ATALHOS = [
  {
    pagina: 'disciplinas',
    titulo: 'Disciplinas',
    descricao: 'Veja o fluxo do seu curso e planeje a matrícula.',
    icone: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zm0 15A2.5 2.5 0 0 0 6.5 21H20v-3',
  },
  {
    pagina: 'tutoriais',
    titulo: 'Tutoriais',
    descricao: 'Siga o passo a passo das tarefas do dia a dia.',
    icone: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-2 5.5 6 3.5-6 3.5z',
  },
  {
    pagina: 'oportunidades',
    titulo: 'Oportunidades',
    descricao: 'Conheça formas de participar além das aulas.',
    icone: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z',
  },
  {
    pagina: 'calculadora',
    titulo: 'Calculadora',
    descricao: 'Faça as contas das suas notas e faltas.',
    icone: 'M6 3h12v18H6zM9 7h6M9 12h1m4 0h1M9 16h1m4 0h1',
  },
];

const NOTICIAS_PADRAO = [
  {
    id: 'padrao-1',
    titulo: 'Bem-vindo ao semestre!',
    descricao: 'Mensagem de boas-vindas e informações iniciais para os calouros.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcQEada5uJkQhYaFCpTQsNUVAW2FOGIJ15x8-prG0c42noVd4SGh7mPQkF&s=10',
    link: 'https://site-oficial-do-ic.br',
    ativo: true,
  },
  {
    id: 'padrao-2',
    titulo: 'Calendário Acadêmico',
    descricao: 'Confira as datas importantes e os prazos do ano letivo de 2026.',
    img: 'https://noticias.ufal.br/estudante/noticias/2025/10/ufal-aprova-calendario-academico-2026-com-inicio-em-23-de-fevereiro/@@images/image-400-9e740ca6b4901d3daf2be2c98cb3ca65.jpeg',
    link: 'https://site-oficial-do-ic.br',
    ativo: true,
  },
];

function Home({ setPaginaAtiva }: { setPaginaAtiva: (pagina: string) => void }) {
  const { conteudo } = useConteudo();

  useEffect(() => {
    const W = 1440, H = 560, MOBILE = 900;
    const viewport = document.getElementById('viewport');
    const stage = document.getElementById('stage');

    function fit() {
      if (!viewport || !stage) return;
      const vw = document.documentElement.clientWidth;
      if (vw <= MOBILE) {
        stage.style.transform = '';
        stage.style.marginLeft = '';
        viewport.style.height = '';
        return;
      }
      const scale = Math.min(1, vw / W);
      stage.style.transform = `scale(${scale})`;
      stage.style.marginLeft = vw > W ? `${(vw - W) / 2}px` : '0';
      viewport.style.height = `${H * scale}px`;
    }

    window.addEventListener('resize', fit);
    fit();

    return () => window.removeEventListener('resize', fit);
  }, []);

  const hero = conteudo.home_hero ?? {};
  const marcaHero = hero.marca || 'GIC';
  const tituloHero = hero.titulo || 'Guia do Ingressante em Computação';
  const textoHero =
    hero.texto ||
    'Encontre aqui todos os guias, mapas e dicas essenciais para se orientar no instituto e na universidade. Tudo o que você precisa saber no seu primeiro período reunido em um só lugar.';
  const botaoLabel = hero.botaoLabel || 'Sou calouro';
  const botaoDestino = hero.botaoDestino || 'calouro';
  const painelCodigo: string[] =
    Array.isArray(hero.painelCodigo) && hero.painelCodigo.length > 0
      ? hero.painelCodigo
      : ['curso1 = "CC";', 'curso2 = "EC";', 'curso3 = "IA";'];

  const noticiasBanco = Array.isArray(conteudo.home_noticias)
    ? conteudo.home_noticias.filter((n) => n.ativo !== false)
    : [];
  const noticias = noticiasBanco.length > 0 ? noticiasBanco : NOTICIAS_PADRAO;

  return (
    <>
      <div className="viewport" id="viewport">
        <div className="stage" id="stage">
          <div className="content">
            <div className="brand">
              <svg width="52" height="38" viewBox="0 0 100 74" aria-hidden="true">
                <polygon points="50,6 96,24 50,42 4,24" fill="#ffffff" stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" />
                <path d="M20 36 L50 47.5 L80 36 L80 56 Q50 74 20 56 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
                <rect x="85" y="26" width="3.5" height="22" fill="#ffffff" />
                <path d="M83 48 L90.5 48 L92 60 L81.5 60 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <div className="brand__divider"></div>
              <div className="brand__name">{marcaHero}</div>
            </div>
            <h1 className="title">{tituloHero}</h1>
            <p className="text">{textoHero}</p>
            <div className="actions">
              <a
                className="btn"
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPaginaAtiva(botaoDestino);
                }}
              >
                {botaoLabel}
              </a>
            </div>
          </div>
          <div className="panels" aria-hidden="true">
            <div className="panel panel--code">
              <div className="kw">class Aluno {'{'}</div>
              <div className="attr">
                {painelCodigo.map((linha, idx) => (
                  <span key={idx}>
                    {linha}
                    <br />
                  </span>
                ))}
              </div>
              <div className="fn">bemVindo();</div>
              <div className="kw">{'}'}</div>
            </div>
            <div className="panel panel--cap">
              <svg width="132" height="98" viewBox="0 0 100 74">
                <polygon points="50,6 96,24 50,42 4,24" fill="#0056b3" stroke="#0056b3" strokeWidth="5" strokeLinejoin="round" />
                <path d="M20 36 L50 47.5 L80 36 L80 56 Q50 74 20 56 Z" fill="#0056b3" stroke="#0056b3" strokeWidth="3" strokeLinejoin="round" />
                <rect x="85" y="26" width="3.5" height="22" fill="#0056b3" />
                <path d="M83 48 L90.5 48 L92 60 L81.5 60 Z" fill="#0056b3" stroke="#0056b3" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="panel panel--binary">
              <div>0110 1001 0011</div>
              <div className="hl">1010 0111 0100</div>
              <div>0011 1100 1010</div>
              <div>1001 0101 1110</div>
              <div className="hl">0110 0011 1001</div>
              <div>1100 1010 0101</div>
            </div>
          </div>
        </div>
      </div>

      <div className="inicio">
        <section className="inicio-bloco" aria-labelledby="inicio-atalhos">
          <h2 id="inicio-atalhos" className="inicio-titulo">Por onde você quer ir?</h2>
          <ul className="inicio-atalhos">
            {ATALHOS.map((item) => (
              <li key={item.pagina}>
                <button type="button" className="atalho" onClick={() => setPaginaAtiva(item.pagina)}>
                  <span className="atalho__icone">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.icone} /></svg>
                  </span>
                  <strong>{item.titulo}</strong>
                  <span className="atalho__texto">{item.descricao}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="inicio-bloco" aria-labelledby="inicio-avisos">
          <h2 id="inicio-avisos" className="inicio-titulo">Notícias e avisos</h2>
          <ul className="inicio-avisos">
            {noticias.map((n) => (
              <li key={n.id || n.titulo}>
                <a
                  className="aviso"
                  href={n.link || '#'}
                  target={n.link && n.link !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  onClick={(e) => {
                    if (!n.link || n.link === '#') e.preventDefault();
                  }}
                >
                  {n.img && <img src={n.img} alt={n.titulo} loading="lazy" />}
                  <span className="aviso__corpo">
                    <strong>{n.titulo}</strong>
                    <span>{n.descricao}</span>
                    {n.link && n.link !== '#' && (
                      <span className="inicio-oculto"> (abre em nova aba)</span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="inicio-bloco" aria-labelledby="inicio-ajuda">
          <div className="inicio-ajuda">
            <div>
              <h2 id="inicio-ajuda">Ficou com alguma dúvida?</h2>
              <p>Pergunte ao chatbot do portal.</p>
            </div>
            <button type="button" onClick={() => setPaginaAtiva('chatbot')}>Abrir o chatbot</button>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;