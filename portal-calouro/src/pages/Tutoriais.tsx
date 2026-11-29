import { useMemo } from 'react';
import { useConteudo } from '../context/ConteudoContext';

interface TutorialItem {
  id: string;
  ativo?: boolean;
  categoria?: string;
  titulo: string;
  conteudo?: string;
  img?: string;
}

const TUTORIAIS_PADRAO: TutorialItem[] = [
  {
    id: 'tut-sigaa',
    ativo: true,
    categoria: 'Sistemas',
    titulo: 'Como emitir o Atestado de Matrícula no SIGAA',
    conteudo: '1. Acesse o SIGAA com suas credenciais.\n2. Vá em Ensino → Emitir Atestado de Matrícula.\n3. Salve o PDF com o código de verificação digital.',
    img: ''
  },
  {
    id: 'tut-gcc',
    ativo: true,
    categoria: 'Programação',
    titulo: 'Como compilar e rodar código C no VS Code',
    conteudo: '1. Instale o compilador GCC (MinGW).\n2. Salve o arquivo como programa.c.\n3. No terminal, execute: gcc programa.c -o programa && .\\programa.exe',
    img: ''
  }
];

function Tutoriais() {
  const { conteudo } = useConteudo();
  const tutoriaisRaw = (conteudo as { tutoriais?: TutorialItem[] } | undefined)?.tutoriais;

  const grupos = useMemo(() => {
    const lista = Array.isArray(tutoriaisRaw) ? tutoriaisRaw : TUTORIAIS_PADRAO;
    const ativos = lista.filter((t: TutorialItem) => t.ativo !== false);

    const mapa = new Map<string, TutorialItem[]>();
    for (const item of ativos) {
      const cat = (item.categoria || 'Geral').trim() || 'Geral';
      if (!mapa.has(cat)) mapa.set(cat, []);
      mapa.get(cat)!.push(item);
    }
    return [...mapa.entries()];
  }, [tutoriaisRaw]);

  return (
    <div className="content-container">
      <h2>Guia e Tutoriais do Aluno</h2>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
        Clique nos tópicos para visualizar o passo a passo de cada procedimento acadêmico.
      </p>

      {grupos.length === 0 ? (
        <p style={{ color: '#666' }}>Nenhum tutorial publicado no momento.</p>
      ) : (
        grupos.map(([categoria, itens], idx) => (
          <details className="main-topic" key={categoria} open={idx === 0}>
            <summary>📂 {categoria}</summary>
            <div className="tutorial-body">
              {itens.map((tut) => (
                <details className="sub-topic" key={tut.id}>
                  <summary>{tut.titulo}</summary>
                  {tut.conteudo && (
                    <div style={{ whiteSpace: 'pre-line', marginTop: '8px' }}>
                      {tut.conteudo}
                    </div>
                  )}
                  {tut.img && (
                    <img
                      src={tut.img}
                      alt={tut.titulo}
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