import { useState, useMemo, useEffect, useRef } from 'react';
import { useConteudo } from '../context/ConteudoContext';
import { resolverIconePath } from '../utils/icones';

interface SubtopicoItem {
  id: string;
  titulo: string;
  p?: string;
  passos?: string[];
  img?: string;
  imgAlt?: string;
}

interface TopicoItem {
  id: string;
  icone?: string;
  titulo: string;
  subtopicos?: SubtopicoItem[];
}

interface TutConfig {
  titulo?: string;
  intro?: string;
}

const TUT_CONFIG_PADRAO: Required<TutConfig> = {
  titulo: 'Guia e Tutoriais do Aluno',
  intro: 'Clique nos tutoriais para visualizar o passo a passo de cada procedimento acadêmico.',
};

const TUT_TOPICOS_PADRAO: TopicoItem[] = [
  {
    id: 'sigaa',
    icone: '📂',
    titulo: 'SIGAA - Sistema Integrado de Gestão de Atividades Acadêmicas',
    subtopicos: [
      {
        id: 'trancar',
        titulo: 'Como trancar uma disciplina ou curso?',
        p: 'Para realizar o trancamento, o aluno deve seguir o caminho demonstrado abaixo diretamente no sistema acadêmico:',
        passos: [
          'Acesse o SIGAA com seu login e senha institucional.',
          'Navegue até a aba **Ensino > Matrícula On-Line**.',
          'Selecione a opção **Trancamento de Matrícula em Componente Curricular** (para disciplinas) ou a opção equivalente para o curso.',
          'Confira os dados, confirme a solicitação e guarde o comprovante.',
        ],
        img: 'https://portal.ufrrj.br/wp-content/uploads/2019/03/Trancamento-de-Matr%C3%ADcula-1-1.png',
        imgAlt: 'Exemplo da tela de trancamento de matrícula',
      },
      {
        id: 'historico',
        titulo: 'Como emitir o histórico escolar ou declaração de matrícula?',
        p: '',
        passos: [
          'No menu inicial do discente, acesse a aba **Ensino**.',
          'Clique em **Emitir Declaração de Vínculo** ou **Emitir Histórico**.',
          'O documento em PDF será gerado com código de autenticação digital.',
        ],
        img: '',
        imgAlt: '',
      },
    ],
  },
  {
    id: 'carteirinha',
    icone: '📂',
    titulo: 'Carteirinha Estudantil e Acesso ao Campus',
    subtopicos: [
      {
        id: 'identidade',
        titulo: 'Como solicitar a identidade estudantil física/digital?',
        p: 'O calouro deve comparecer ao setor de atendimento acadêmico ou solicitar via requerimento online anexando documento oficial com foto e comprovante de matrícula ativo.',
        passos: [],
        img: '',
        imgAlt: '',
      },
    ],
  },
];

/* =====================================================================
   UTILITÁRIOS DE BUSCA E FORMATAÇÃO
   ===================================================================== */
const norm = (s: string) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const palavras = (s: string) => s.split(/[^a-z0-9+]+/).filter(Boolean);
const combina = (texto: string, busca: string) => {
  const alvo = palavras(texto);
  return palavras(busca).every((termo) => alvo.some((p) => p.startsWith(termo)));
};

function renderTextoNegrito(texto: string) {
  const partes = texto.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return partes.map((parte, i) => {
    if (parte.startsWith('**') && parte.endsWith('**')) {
      return <strong key={i}>{parte.slice(2, -2)}</strong>;
    }
    if (parte.startsWith('`') && parte.endsWith('`')) {
      return <code key={i}>{parte.slice(1, -1)}</code>;
    }
    return <span key={i}>{parte}</span>;
  });
}

/* =====================================================================
   PÁGINA PRINCIPAL
   ===================================================================== */
function Tutoriais() {
  const { conteudo } = useConteudo();
  const dados = conteudo as { tut_config?: TutConfig; tut_topicos?: TopicoItem[] } | undefined;

  const config = {
    titulo: dados?.tut_config?.titulo || TUT_CONFIG_PADRAO.titulo,
    intro: dados?.tut_config?.intro || TUT_CONFIG_PADRAO.intro,
  };

  const topicos = useMemo(() => {
    const lista = Array.isArray(dados?.tut_topicos) && dados.tut_topicos.length > 0
      ? dados.tut_topicos
      : TUT_TOPICOS_PADRAO;
    return lista.filter((t) => Array.isArray(t.subtopicos) && t.subtopicos.length > 0);
  }, [dados?.tut_topicos]);

  const [busca, setBusca] = useState('');
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set());

  // Estados da barra lateral móvel
  const [scrolled, setScrolled] = useState(false);
  const [btnShrunk, setBtnShrunk] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [btnPosY, setBtnPosY] = useState(100);
  const [isDragging, setIsDragging] = useState(false);
  const dragInfo = useRef({ startX: 0, startY: 0, initY: 0, moved: false });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setBtnShrunk(false);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let timer: number;
    if (scrolled && !menuAberto && !isDragging) {
      setBtnShrunk(false);
      timer = window.setTimeout(() => {
        setBtnShrunk(true);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [scrolled, menuAberto, isDragging]);

  useEffect(() => {
    if (!menuAberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fecharMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuAberto]);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragInfo.current = {
      startX: e.clientX,
      startY: e.clientY,
      initY: btnPosY,
      moved: false,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const dy = e.clientY - dragInfo.current.startY;
    const dx = e.clientX - dragInfo.current.startX;

    if (Math.abs(dy) > 5 || Math.abs(dx) > 5) {
      dragInfo.current.moved = true;
      setBtnShrunk(true);
    }

    if (dragInfo.current.moved) {
      setBtnPosY(Math.max(10, Math.min(window.innerHeight - 60, dragInfo.current.initY + dy)));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onClickBotaoLateral = (e: React.MouseEvent) => {
    if (dragInfo.current.moved) {
      e.preventDefault();
      return;
    }
    setMenuAberto(true);
  };

  const fecharMenu = () => {
    setMenuAberto(false);
    setBtnShrunk(true);
  };

  const topicosFiltrados = useMemo(() => {
    const q = norm(busca).trim();
    if (!q) return topicos;

    const resultado: TopicoItem[] = [];
    topicos.forEach((topico) => {
      const subs = topico.subtopicos || [];
      const subsFiltrados = subs.filter((sub) => {
        const texto = norm(`${sub.titulo} ${sub.p || ''} ${(sub.passos || []).join(' ')}`);
        return combina(texto, q);
      });

      if (combina(norm(topico.titulo), q) || subsFiltrados.length > 0) {
        resultado.push({
          ...topico,
          subtopicos: subsFiltrados.length > 0 ? subsFiltrados : subs,
        });
      }
    });

    return resultado;
  }, [topicos, busca]);

  // Ao buscar, abre automaticamente os tutoriais encontrados
  useEffect(() => {
    if (!busca.trim()) return;
    const chaves = new Set<string>();
    topicosFiltrados.forEach((topico) => {
      (topico.subtopicos || []).forEach((sub) => {
        chaves.add(`${topico.id}:${sub.id}`);
      });
    });
    setAbertos(chaves);
  }, [busca, topicosFiltrados]);

  const toggleSub = (chave: string) => {
    setAbertos((prev) => {
      const next = new Set(prev);
      if (next.has(chave)) next.delete(chave);
      else next.add(chave);
      return next;
    });
  };

  const clicaLinkMenu = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    fecharMenu();
    const elemento = document.getElementById(`tut-${id}`);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalTutoriais = topicosFiltrados.reduce(
    (soma, topico) => soma + (topico.subtopicos?.length || 0),
    0
  );

  return (
    <div className="page-tutoriais">
      <style>{`
        .page-tutoriais,
        .page-tutoriais button,
        .page-tutoriais input {
          font-family: 'Montserrat', Arial, sans-serif !important;
        }
        .page-tutoriais {
          --blue: #0056b3;
          --blue-dark: #004085;
          --blue-deep: #003a7d;
          --ink: #0f1f38;
          --mu: #4d5c76;
          --ln: #dbe5f3;
          --amber: #e0a82e;
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #f5f8fd;
          color: var(--ink);
        }

        /* Banner / Topo (mesmo padrão de Oportunidades) */
        .page-tutoriais .page-hero {
          color: #fff;
          padding: 56px 0 44px;
          background:
            radial-gradient(rgba(255, 255, 255, 0.10) 1.2px, transparent 1.4px) 0 0 / 28px 28px,
            linear-gradient(115deg, var(--blue-deep) 0%, var(--blue) 55%, #1a76d2 100%);
        }
        .page-tutoriais .page-hero .wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .page-tutoriais .page-hero h1 {
          margin: 0 0 10px;
          font-size: clamp(2rem, 6vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.05;
          color: #fff;
        }
        .page-tutoriais .page-hero p {
          margin: 0 0 24px;
          max-width: 62ch;
          font-size: 1.05rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.94);
        }

        /* Barra de pesquisa */
        .page-tutoriais .search {
          position: relative;
          max-width: 520px;
        }
        .page-tutoriais .search input {
          width: 100%;
          min-height: 50px;
          padding: 0 44px 0 18px;
          border-radius: 999px;
          border: 2px solid transparent;
          font-size: 15px;
          font-weight: 500;
          color: var(--ink);
          background: #fff;
          outline: none;
          transition: border-color 0.2s;
        }
        .page-tutoriais .search input:focus {
          border-color: var(--amber);
        }
        .page-tutoriais .search input::-webkit-search-cancel-button {
          -webkit-appearance: none;
          appearance: none;
        }
        .page-tutoriais .search button {
          position: absolute;
          right: 6px;
          top: 6px;
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 50%;
          background: #eaf2fc;
          color: var(--blue);
          font-size: 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Corpo principal */
        .page-tutoriais .tut-main {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px 80px;
        }

        /* Barra de status */
        .page-tutoriais .tut-status {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-height: 76px;
          padding-top: 16px;
        }
        .page-tutoriais .tut-status p {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
          color: var(--mu);
        }
        .page-tutoriais .tut-status button {
          min-height: 44px;
          padding: 0 18px;
          border: 1px solid #b9cbe6;
          border-radius: 999px;
          background: #fff;
          color: var(--blue);
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }
        .page-tutoriais .tut-status button:hover {
          border-color: var(--blue);
          background: #eef5fd;
        }

        /* Seção de cada tópico */
        .page-tutoriais .tut-secao {
          padding: 24px 0 32px;
          scroll-margin-top: 84px;
        }
        .page-tutoriais .tut-cabecalho {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 20px;
        }
        .page-tutoriais .tut-icone {
          display: grid;
          place-items: center;
          flex: none;
          width: 52px;
          height: 68px;
          clip-path: polygon(0 14%, 100% 0, 100% 86%, 0 100%);
          background: var(--blue);
          color: #fff;
        }
        .page-tutoriais .tut-icone svg {
          width: 26px;
          height: 26px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .page-tutoriais .tut-cabecalho h2 {
          margin: 0 0 4px;
          font-family: 'Fraunces', Georgia, serif;
          font-size: clamp(1.4rem, 3.2vw, 1.9rem);
          font-weight: 600;
          line-height: 1.18;
          color: #00264f;
        }
        .page-tutoriais .tut-cabecalho small {
          display: block;
          font-size: 13.5px;
          font-weight: 600;
          color: var(--mu);
        }

        /* Cards / sanfonas de cada tutorial */
        .page-tutoriais .tut-lista {
          display: grid;
          gap: 12px;
        }
        .page-tutoriais details.tut-card {
          background: #fff;
          border: 1px solid var(--ln);
          border-left: 4px solid var(--blue);
          border-radius: 14px;
          margin: 0;
          box-shadow: 0 2px 6px rgba(0, 25, 60, 0.04);
          overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .page-tutoriais details.tut-card[open] {
          border-color: var(--blue);
          box-shadow: 0 6px 18px -6px rgba(0, 64, 133, 0.14);
        }
        .page-tutoriais details.tut-card > summary {
          list-style: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 18px 20px;
          background: #fff;
          color: var(--blue-dark);
          font-size: 15.5px;
          font-weight: 700;
          line-height: 1.4;
          transition: background-color 0.15s;
        }
        .page-tutoriais details.tut-card > summary::-webkit-details-marker {
          display: none;
        }
        .page-tutoriais details.tut-card > summary:hover {
          background: #f5f9ff;
        }
        .page-tutoriais details.tut-card > summary::after {
          content: "";
          width: 9px;
          height: 9px;
          border-right: 2.2px solid var(--blue);
          border-bottom: 2.2px solid var(--blue);
          transform: rotate(45deg);
          transition: transform 0.2s ease;
          flex-shrink: 0;
          margin-right: 4px;
        }
        .page-tutoriais details.tut-card[open] > summary::after {
          transform: rotate(225deg);
        }

        /* Conteúdo interno do tutorial */
        .page-tutoriais .tut-corpo {
          padding: 4px 22px 22px;
          border-top: 1px solid #edf2fa;
          background: #fff;
        }
        .page-tutoriais .tut-corpo p {
          margin: 14px 0 0;
          font-size: 15px;
          line-height: 1.65;
          color: var(--mu);
          white-space: pre-line;
        }
        .page-tutoriais .tut-corpo strong {
          color: var(--ink);
        }
        .page-tutoriais .tut-corpo code {
          font-family: Consolas, 'Courier New', monospace;
          background: #eef2f8;
          border-radius: 6px;
          padding: 2px 6px;
          font-size: 13.5px;
          color: var(--ink);
        }

        /* Passo a passo numerado */
        .page-tutoriais .tut-passos {
          list-style: none;
          counter-reset: passo;
          margin: 16px 0 0;
          padding: 0;
          display: grid;
          gap: 10px;
        }
        .page-tutoriais .tut-passos li {
          counter-increment: passo;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 10px;
          background: #f8fafd;
          border: 1px solid #e6eef8;
          font-size: 14.5px;
          line-height: 1.6;
          color: var(--ink);
        }
        .page-tutoriais .tut-passos li::before {
          content: counter(passo);
          flex: none;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: var(--blue);
          color: #fff;
          font-size: 12.5px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
        }

        .page-tutoriais .tut-img {
          display: block;
          max-width: 100%;
          height: auto;
          margin-top: 16px;
          border-radius: 12px;
          border: 1px solid var(--ln);
          box-shadow: 0 2px 8px rgba(0, 25, 60, 0.06);
        }

        /* Estado vazio */
        .page-tutoriais .tut-vazio {
          padding: 48px 24px;
          border: 1px dashed #b9cbe6;
          border-radius: 16px;
          background: #fff;
          text-align: center;
        }
        .page-tutoriais .tut-vazio h2 {
          margin: 0 0 8px;
          font-family: 'Fraunces', Georgia, serif;
          font-size: 1.5rem;
          color: #00264f;
        }
        .page-tutoriais .tut-vazio p {
          margin: 0;
          color: var(--mu);
        }

        .page-tutoriais .tut-main :focus-visible {
          outline: 3px solid var(--blue);
          outline-offset: 2px;
        }

        @media (max-width: 600px) {
          .page-tutoriais .page-hero {
            padding: 40px 0 32px;
          }
          .page-tutoriais .tut-main {
            padding: 0 16px 80px;
          }
          .page-tutoriais .tut-cabecalho {
            gap: 14px;
          }
          .page-tutoriais .tut-icone {
            width: 40px;
            height: 52px;
          }
          .page-tutoriais .tut-icone svg {
            width: 20px;
            height: 20px;
          }
          .page-tutoriais details.tut-card > summary {
            padding: 15px 16px;
            font-size: 14.5px;
          }
          .page-tutoriais .tut-corpo {
            padding: 4px 16px 18px;
          }
        }
      `}</style>

      {/* ================= MENU LATERAL MÓVEL ================= */}
      <div className={`oport-overlay ${menuAberto ? 'open' : ''}`} onClick={fecharMenu} />

      <aside className={`oport-sidebar ${menuAberto ? 'open' : ''}`} aria-label="Tópicos de Tutoriais">
        <div className="sidebar-header">
          <h3>Tópicos de Tutoriais</h3>
          <button type="button" onClick={fecharMenu} aria-label="Fechar menu">
            ✕
          </button>
        </div>
        <nav className="sidebar-nav">
          {topicosFiltrados.length > 0 ? (
            topicosFiltrados.map((topico) => (
              <a
                key={topico.id}
                href={`#tut-${topico.id}`}
                onClick={(e) => clicaLinkMenu(e, topico.id)}
              >
                <span className="ico" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={resolverIconePath(topico.icone, '📂')} />
                  </svg>
                </span>
                {topico.titulo}
              </a>
            ))
          ) : (
            <p style={{ padding: '20px', color: '#5a6578', fontSize: '14px', textAlign: 'center' }}>
              Nenhum tópico encontrado com a busca atual.
            </p>
          )}
        </nav>
      </aside>

      {/* ================= BOTÃO FLUTUANTE DINÂMICO E VERTICAL ================= */}
      <button
        type="button"
        className={`btn-menu-lateral ${!scrolled ? 'is-hidden' : ''} ${btnShrunk ? 'is-shrunk' : ''} ${isDragging ? 'is-dragging' : ''}`}
        style={{ top: `${btnPosY}px` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClick={onClickBotaoLateral}
        aria-label="Abrir Menu de Tópicos"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
        <span className="btn-text">Navegar</span>
      </button>

      {/* ================= BANNER ================= */}
      <div className="page-hero">
        <div className="wrap">
          <h1>{config.titulo}</h1>
          <p>{config.intro}</p>

          <div className="search">
            <input
              type="search"
              placeholder="Buscar: trancar, histórico, SIGAA, carteirinha..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            {busca && (
              <button type="button" onClick={() => setBusca('')} aria-label="Limpar busca">
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ================= CONTEÚDO ================= */}
      <main className="tut-main">
        <div className="tut-status">
          <p role="status">
            {totalTutoriais === 1
              ? '1 tutorial encontrado'
              : `${totalTutoriais} tutoriais encontrados`}
          </p>
          {busca.trim() !== '' && (
            <button type="button" onClick={() => setBusca('')}>
              Limpar busca
            </button>
          )}
        </div>

        {topicosFiltrados.length === 0 ? (
          <div className="tut-vazio">
            <h2>Nenhum tutorial encontrado</h2>
            <p>
              {busca.trim()
                ? 'Tente outra palavra-chave, como "SIGAA", "matrícula" ou "histórico", ou limpe a busca.'
                : 'Nenhum tutorial publicado no momento.'}
            </p>
          </div>
        ) : (
          topicosFiltrados.map((topico) => {
            const subs = topico.subtopicos || [];
            return (
              <section
                id={`tut-${topico.id}`}
                key={topico.id}
                className="tut-secao"
                aria-labelledby={`tut-titulo-${topico.id}`}
              >
                <div className="tut-cabecalho">
                  <span className="tut-icone" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d={resolverIconePath(topico.icone, '📂')} />
                    </svg>
                  </span>
                  <div>
                    <h2 id={`tut-titulo-${topico.id}`}>{topico.titulo}</h2>
                    <small>
                      {subs.length === 1 ? '1 tutorial' : `${subs.length} tutoriais`}
                    </small>
                  </div>
                </div>

                <div className="tut-lista">
                  {subs.map((tut) => {
                    const chave = `${topico.id}:${tut.id}`;
                    const aberto = abertos.has(chave);

                    return (
                      <details className="tut-card" key={tut.id} open={aberto}>
                        <summary
                          onClick={(e) => {
                            e.preventDefault();
                            toggleSub(chave);
                          }}
                        >
                          <span>{tut.titulo}</span>
                        </summary>
                        <div className="tut-corpo">
                          {tut.p && <p>{renderTextoNegrito(tut.p)}</p>}

                          {Array.isArray(tut.passos) && tut.passos.length > 0 && (
                            <ol className="tut-passos">
                              {tut.passos.map((passo, pIdx) => (
                                <li key={pIdx}>
                                  <span>{renderTextoNegrito(passo)}</span>
                                </li>
                              ))}
                            </ol>
                          )}

                          {tut.img && (
                            <img
                              src={tut.img}
                              alt={tut.imgAlt || tut.titulo}
                              className="tut-img"
                              loading="lazy"
                            />
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}
      </main>
    </div>
  );
}

export default Tutoriais;