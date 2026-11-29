import { useMemo } from 'react';
import { useConteudo } from '../context/ConteudoContext';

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
  intro: 'Clique nos tópicos para visualizar o passo a passo de cada procedimento acadêmico.'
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
          'Confira os dados, confirme a solicitação e guarde o comprovante.'
        ],
        img: 'https://portal.ufrrj.br/wp-content/uploads/2019/03/Trancamento-de-Matr%C3%ADcula-1-1.png',
        imgAlt: 'Exemplo da tela de trancamento de matrícula'
      },
      {
        id: 'historico',
        titulo: 'Como emitir o histórico escolar ou declaração de matrícula?',
        p: '',
        passos: [
          'No menu inicial do discente, acesse a aba **Ensino**.',
          'Clique em **Emitir Declaração de Vínculo** ou **Emitir Histórico**.',
          'O documento em PDF será gerado com código de autenticação digital.'
        ],
        img: '',
        imgAlt: ''
      }
    ]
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
        imgAlt: ''
      }
    ]
  }
];

function renderTextoNegrito(texto: string) {
  const partes = texto.split(/(\*\*[^*]+\*\*)/g);
  return partes.map((parte, i) =>
    parte.startsWith('**') && parte.endsWith('**') ? (
      <strong key={i}>{parte.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{parte}</span>
    )
  );
}

function Tutoriais() {
  const { conteudo } = useConteudo();
  const dados = conteudo as { tut_config?: TutConfig; tut_topicos?: TopicoItem[] } | undefined;

  const config = {
    titulo: dados?.tut_config?.titulo || TUT_CONFIG_PADRAO.titulo,
    intro: dados?.tut_config?.intro || TUT_CONFIG_PADRAO.intro
  };

  const topicos = useMemo(() => {
    const lista = Array.isArray(dados?.tut_topicos) ? dados.tut_topicos : TUT_TOPICOS_PADRAO;
    return lista.filter((t) => Array.isArray(t.subtopicos) && t.subtopicos.length > 0);
  }, [dados?.tut_topicos]);

  return (
    <div className="content-container">
      <h2>{config.titulo}</h2>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
        {config.intro}
      </p>

      {topicos.length === 0 ? (
        <p style={{ color: '#666' }}>Nenhum tutorial publicado no momento.</p>
      ) : (
        topicos.map((topico, idx) => (
          <details className="main-topic" key={topico.id} open={idx === 0}>
            <summary>
              {topico.icone || '📂'} {topico.titulo}
            </summary>
            <div className="tutorial-body">
              {(topico.subtopicos || []).map((tut) => (
                <details className="sub-topic" key={tut.id}>
                  <summary>{tut.titulo}</summary>
                  {tut.p && (
                    <p style={{ whiteSpace: 'pre-line', marginTop: '8px' }}>
                      {renderTextoNegrito(tut.p)}
                    </p>
                  )}
                  {Array.isArray(tut.passos) && tut.passos.length > 0 && (
                    <ol style={{ marginTop: '8px', paddingLeft: '20px', lineHeight: 1.6 }}>
                      {tut.passos.map((passo, pIdx) => (
                        <li key={pIdx} style={{ marginBottom: '6px' }}>
                          {renderTextoNegrito(passo)}
                        </li>
                      ))}
                    </ol>
                  )}
                  {tut.img && (
                    <img
                      src={tut.img}
                      alt={tut.imgAlt || tut.titulo}
                      className="tutorial-img"
                    />
                  )}
                </details>
              ))}
            </div>
          </details>
        ))
      )}
    </div>
  );
}

export default Tutoriais;