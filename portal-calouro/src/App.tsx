import { useEffect, useState } from 'react';
import Oportunidades from './pages/Oportunidades';
import Home from './pages/Home';
import Tutoriais from './pages/Tutoriais';
import Disciplinas from './pages/Disciplinas';
import Calculadora from './pages/Calculadora';
import Calouro from './pages/Calouro';
import Chatbot from './pages/Chatbot';
import AreaAdmin from './admin/AreaAdmin';
import { ConteudoProvider, useConteudo } from './context/ConteudoContext';

const MENU = [
  { pagina: 'inicio', rotulo: 'Início' },
  { pagina: 'oportunidades', rotulo: 'Oportunidades' },
  { pagina: 'tutoriais', rotulo: 'Tutoriais' },
  { pagina: 'disciplinas', rotulo: 'Disciplinas' },
  { pagina: 'calculadora', rotulo: 'Calculadora' },
];

const naAreaAdmin = () => window.location.hash.startsWith('#/admin');

function ConteudoApp() {
  const [paginaAtiva, setPaginaAtiva] = useState('inicio');
  const [emAdmin, setEmAdmin] = useState(naAreaAdmin);
  const [menuAberto, setMenuAberto] = useState(false);
  const { recarregar } = useConteudo();

  useEffect(() => {
    const aoMudarHash = () => {
      const agoraAdmin = naAreaAdmin();
      setEmAdmin(agoraAdmin);
      if (!agoraAdmin) recarregar();
    };
    window.addEventListener('hashchange', aoMudarHash);
    return () => window.removeEventListener('hashchange', aoMudarHash);
  }, [recarregar]);

  useEffect(() => {
    setMenuAberto(false);
    window.scrollTo(0, 0);
  }, [paginaAtiva]);

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuAberto(false);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, []);

  const navegar = (pagina: string) => {
    setPaginaAtiva(pagina);
    setMenuAberto(false);
  };

  const voltarParaGic = () => {
    window.location.hash = '';
    setEmAdmin(false);
    setPaginaAtiva('inicio');
    recarregar();
    window.scrollTo(0, 0);
  };

  const renderizarPagina = () => {
    switch (paginaAtiva) {
      case 'inicio': return <Home setPaginaAtiva={setPaginaAtiva} />;
      case 'calouro': return <Calouro setPaginaAtiva={setPaginaAtiva} />;
      case 'oportunidades': return <Oportunidades />;
      case 'tutoriais': return <Tutoriais />;
      case 'disciplinas': return <Disciplinas />;
      case 'calculadora': return <Calculadora />;
      case 'chatbot': return <Chatbot setPaginaAtiva={setPaginaAtiva} />;
      default: return <Home setPaginaAtiva={setPaginaAtiva} />;
    }
  };

  if (emAdmin) {
    return <AreaAdmin onVoltarSite={voltarParaGic} />;
  }

  return (
    <>
      <header className="topo">
        <div className="topo__linha">
          <a
            href="#"
            className="topo__logo"
            onClick={(e) => {
              e.preventDefault();
              navegar('inicio');
            }}
          >
            <img src="/logo.png" alt="Logo GIC, ir para o início" />
          </a>

          <button
            type="button"
            className="topo__botao"
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={menuAberto ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
            Menu
          </button>

          <nav
            id="menu-principal"
            className={menuAberto ? 'topo__menu aberto' : 'topo__menu'}
            aria-label="Principal"
          >
            {MENU.map((item) => (
              <a
                key={item.pagina}
                href="#"
                aria-current={paginaAtiva === item.pagina ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navegar(item.pagina);
                }}
              >
                {item.rotulo}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="main-content">
        {renderizarPagina()}
      </div>

      {paginaAtiva !== 'chatbot' && (
        <footer className="rodape">
          <div className="rodape__grade">
            <div className="rodape__col">
              <h4>Equipe de Desenvolvimento</h4>
              <ul>
                <li>
                  <a href="https://github.com/joaojordaosilva" target="_blank" rel="noreferrer">
                    <strong>João:</strong> Front-end
                  </a>
                </li>
                <li>
                  <a href="https://github.com/Jos1valdo/Jos1valdo.git" target="_blank" rel="noreferrer">
                    <strong>Josivaldo:</strong> Back-end
                  </a>
                </li>
                <li>
                  <a href="https://github.com/jjjadn" target="_blank" rel="noreferrer">
                    <strong>Dárcio:</strong> Banco de dados
                  </a>
                </li>
              </ul>
            </div>
            <div className="rodape__col">
              <h4>Suporte e Links Úteis</h4>
              <ul>
                <li>
                  Email: <a href="mailto:secretaria@ic.ufal.br">secretaria@ic.ufal.br</a>
                </li>
                <li>Coordenação: (82) 3214-1401</li>
                <li>
                  <a
                    href="https://ic.ufal.br/pt-br"
                    className="rodape__destaque"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Portal Institucional Oficial
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="rodape__base">
            <p>
              &copy; 2026 Instituto de Computação - Guia do Ingressante em Computação ·{' '}
              <a href="#/admin">Área administrativa</a>
            </p>
          </div>
        </footer>
      )}

      {paginaAtiva !== 'chatbot' && (
        <a
          href="#"
          className="chat-flutuante"
          aria-label="Abrir o chatbot"
          onClick={(e) => {
            e.preventDefault();
            navegar('chatbot');
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h16v11H10l-5 4v-4H4z" />
          </svg>
          <span>Chatbot</span>
        </a>
      )}
    </>
  );
}

function App() {
  return (
    <ConteudoProvider>
      <ConteudoApp />
    </ConteudoProvider>
  );
}

export default App;