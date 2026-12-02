import { useState } from 'react';

const formatarNota = (valor: number) =>
  Number(valor.toFixed(2)).toString().replace('.', ',');

type SituacaoTipo = 'ok' | 'warn' | 'bad';
type IconeCalcTipo = 'calculadora' | 'calendario' | 'ok' | 'warn' | 'bad';

interface ResultadoCalculo {
  situacao: string;
  mensagem: string;
  tipo: SituacaoTipo;
}

const CALC_ICONES: Record<IconeCalcTipo, string> = {
  calculadora: 'M6 3h12v18H6zM9 7h6M9 12h1m4 0h1M9 16h1m4 0h1',
  calendario: 'M3 8h18M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  ok: 'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3',
  warn: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
  bad: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM15 9l-6 6M9 9l6 6',
};

function IcoCalc({ tipo, tamanho = 20 }: { tipo: IconeCalcTipo; tamanho?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={tamanho}
      height={tamanho}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <path d={CALC_ICONES[tipo]} />
    </svg>
  );
}

function Calculadora() {
  // --- Estado: Calculadora de Notas ---
  const [ab1, setAb1] = useState('');
  const [ab2, setAb2] = useState('');
  const [reav, setReav] = useState('');
  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);

  // --- Estado: Simulador de Faltas ---
  const [ch, setCh] = useState(72);
  const [faltas, setFaltas] = useState(0);

  const calcularMedia = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    let nota1 = parseFloat(ab1) || 0;
    let nota2 = parseFloat(ab2) || 0;
    const notaReav = parseFloat(reav);

    if (!isNaN(notaReav)) {
      if (nota1 < nota2 && notaReav > nota1) {
        nota1 = notaReav;
      } else if (notaReav > nota2) {
        nota2 = notaReav;
      }
    }

    const media = (nota1 + nota2) / 2;

    if (media >= 7) {
      setResultado({
        situacao: 'Aprovado por Média!',
        mensagem: `A sua média foi ${formatarNota(media)}.`,
        tipo: 'ok',
      });
    } else if (media < 5) {
      setResultado({
        situacao: 'Reprovado',
        mensagem: `A sua média foi ${formatarNota(media)}. Tente novamente no próximo semestre.`,
        tipo: 'bad',
      });
    } else {
      const notaFinalNecessaria = (55 - media * 6) / 4;
      setResultado({
        situacao: 'Em Prova Final',
        mensagem: `Média: ${formatarNota(media)}. Precisa tirar no mínimo ${formatarNota(Math.max(notaFinalNecessaria, 0))} na prova final para ser aprovado.`,
        tipo: 'warn',
      });
    }
  };

  // --- Lógica: Simulador de Faltas (Regra UFAL) ---
  const maxFaltas = Math.floor(ch * 0.25);
  const faltasMaxSlider = maxFaltas + 8;
  const pctFaltas = Math.min(100, (faltas / maxFaltas) * 100);

  const diasSeguros = Math.floor(maxFaltas / 2);
  const faltasSeguras = diasSeguros * 2;
  const diasReprova = diasSeguros + 1;
  const faltasReprova = diasReprova * 2;

  let faltasCls: SituacaoTipo = 'ok';
  let faltasBg = 'Tranquilo';
  let faltasTxt = `Você ainda pode faltar ${maxFaltas - faltas} aula(s).`;
  let barCor = '#2e7d32';

  if (faltas > maxFaltas) {
    faltasCls = 'bad';
    faltasBg = 'Reprovação por Falta (RF)';
    faltasTxt =
      'Você passou do limite de faltas permitidas (25%). Estourando o limite, você é reprovado por falta mesmo com nota alta nas avaliações.';
    barCor = '#c62828';
  } else if (faltas >= maxFaltas - 2) {
    faltasCls = 'warn';
    faltasBg = 'Atenção: no limite';
    faltasTxt = `Você ainda pode faltar ${maxFaltas - faltas} aula(s). Guarde o resto para imprevistos.`;
    barCor = '#e0a82e';
  }

  return (
    <div className="page-calculadora">
      <style>{`
        .page-calculadora,
        .page-calculadora button,
        .page-calculadora input,
        .page-calculadora select {
          font-family: 'Montserrat', Arial, sans-serif !important;
        }
        .page-calculadora {
          --blue: #0056b3;
          --blue-dark: #004085;
          --blue-deep: #003a7d;
          --ink: #1d2b44;
          --mu: #5a6578;
          --ln: #d9dfea;
          --amber: #e0a82e;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        /* Banner / Topo */
        .page-calculadora .page-hero {
          color: #fff;
          padding: 56px 0 44px;
          background:
            radial-gradient(rgba(255, 255, 255, 0.10) 1.2px, transparent 1.4px) 0 0 / 28px 28px,
            linear-gradient(115deg, var(--blue-deep) 0%, var(--blue) 55%, #1a76d2 100%);
        }
        .page-calculadora .page-hero .wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
        }
        .page-calculadora .page-hero h1 {
          margin: 0 0 10px;
          font-size: clamp(2rem, 6vw, 3.2rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.05;
          color: #fff;
        }
        .page-calculadora .page-hero p {
          margin: 0;
          max-width: 62ch;
          font-size: 1.05rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.94);
        }

        /* Corpo Principal */
        .page-calculadora .calc-main {
          flex: 1;
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          padding: 40px 20px 60px;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .page-calculadora .calc-section {
          padding: 0;
        }

        /* Cabeçalho da seção */
        .page-calculadora .sec-header {
          display: flex;
          gap: 18px;
          align-items: center;
          margin-bottom: 24px;
        }
        .page-calculadora .sec-header .ico {
          display: grid;
          place-items: center;
          flex: none;
          width: 52px;
          height: 68px;
          clip-path: polygon(0 14%, 100% 0, 100% 86%, 0 100%);
          background: var(--blue);
          color: #fff;
        }
        .page-calculadora .sec-header h2 {
          margin: 0 0 6px;
          font-size: clamp(1.4rem, 3.4vw, 1.9rem);
          color: var(--blue-dark);
          text-transform: none;
          letter-spacing: -0.01em;
          font-weight: 800;
        }
        .page-calculadora .sec-header p {
          margin: 0;
          color: var(--mu);
          font-size: 15px;
          line-height: 1.5;
        }

        /* Card principal */
        .page-calculadora .calc-card {
          background: #fff;
          border: 1px solid var(--ln);
          border-radius: 18px;
          padding: 28px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
          max-width: 760px;
        }

        /* Tags de resumo das regras */
        .page-calculadora .calc-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 22px;
        }
        .page-calculadora .calc-tag {
          font-size: 11.5px;
          font-weight: 600;
          border: 1px solid var(--ln);
          border-radius: 12px;
          padding: 4px 12px;
          color: var(--mu);
          background: #fafbfd;
          text-transform: uppercase;
        }

        /* Aviso interno (Pegadinha dos Pares) */
        .page-calculadora .calc-alert {
          background: #fff7e0;
          border: 1px solid #f0d58a;
          border-left: 5px solid var(--amber);
          border-radius: 12px;
          padding: 14px 16px;
          margin-bottom: 14px;
          font-size: 14px;
          line-height: 1.55;
          color: #5b4a12;
        }
        .page-calculadora .calc-alert b {
          color: #3f3208;
        }
        .page-calculadora .calc-note {
          margin: 0 0 20px;
          font-size: 14px;
          line-height: 1.55;
          color: var(--mu);
        }

        /* Inputs e Select */
        .page-calculadora .calc-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 22px;
        }
        .page-calculadora .calc-grid--2 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: end;
        }
        .page-calculadora .calc-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .page-calculadora .calc-field label {
          font-size: 13px;
          font-weight: 700;
          color: var(--blue-dark);
        }
        .page-calculadora .calc-field input[type="number"],
        .page-calculadora .calc-field select {
          width: 100%;
          min-height: 48px;
          padding: 10px 14px;
          border: 1.5px solid var(--ln);
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          color: var(--ink);
          background: #fafbfd;
          outline: none;
          transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;
        }
        .page-calculadora .calc-field input[type="number"]:focus,
        .page-calculadora .calc-field select:focus {
          border-color: var(--blue);
          background: #fff;
          box-shadow: 0 0 0 3px rgba(0, 86, 179, 0.12);
        }

        /* Slider e barra de progresso de faltas */
        .page-calculadora .calc-range-wrap {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .page-calculadora .calc-range {
          width: 100%;
          accent-color: var(--blue);
          height: 36px;
          cursor: pointer;
        }
        .page-calculadora .calc-bar {
          height: 14px;
          border-radius: 999px;
          background: #e3eaf5;
          overflow: hidden;
          margin: 4px 0 20px;
        }
        .page-calculadora .calc-bar i {
          display: block;
          height: 100%;
          border-radius: 999px;
          transition: width 0.3s ease, background-color 0.3s ease;
        }

        /* Botão */
        .page-calculadora .calc-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }
        .page-calculadora .btn-calc {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
          padding: 0 28px;
          background: var(--blue);
          color: #fff;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          border: none;
          transition: transform 0.15s, box-shadow 0.15s, background 0.15s;
        }
        .page-calculadora .btn-calc:hover {
          background: var(--blue-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.2);
        }

        /* Resultado */
        .page-calculadora .calc-result {
          margin-top: 24px;
          padding: 18px 20px;
          border-radius: 14px;
          border: 1px solid var(--ln);
          border-left: 5px solid var(--blue);
          background: #eef4fb;
          transition: all 0.2s ease;
        }
        .page-calculadora .calc-result--flush {
          margin-top: 0;
        }
        .page-calculadora .calc-result.ok {
          background: #e3f3e7;
          border-color: #b7e0bb;
          border-left-color: #2e7d32;
        }
        .page-calculadora .calc-result.warn {
          background: #fff7e0;
          border-color: #f0d58a;
          border-left-color: var(--amber);
        }
        .page-calculadora .calc-result.bad {
          background: #fdeaea;
          border-color: #f2b8b8;
          border-left-color: #c62828;
        }
        .page-calculadora .calc-result__title {
          margin: 0 0 6px;
          font-size: 17px;
          font-weight: 800;
          color: var(--blue-dark);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .page-calculadora .calc-result.ok .calc-result__title { color: #2e7d32; }
        .page-calculadora .calc-result.warn .calc-result__title { color: #8a5a00; }
        .page-calculadora .calc-result.bad .calc-result__title { color: #c62828; }

        .page-calculadora .calc-result__msg {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: var(--ink);
          font-weight: 500;
        }

        /* Responsivo */
        @media (max-width: 760px) {
          .page-calculadora .calc-grid,
          .page-calculadora .calc-grid--2 {
            grid-template-columns: 1fr;
          }
          .page-calculadora .calc-card {
            padding: 20px;
          }
          .page-calculadora .btn-calc {
            width: 100%;
          }
        }
        @media (max-width: 600px) {
          .page-calculadora .page-hero {
            padding: 40px 0 32px;
          }
          .page-calculadora .sec-header {
            gap: 14px;
          }
          .page-calculadora .sec-header .ico {
            width: 40px;
            height: 52px;
          }
          .page-calculadora .sec-header .ico svg {
            width: 20px;
            height: 20px;
          }
        }
      `}</style>

      <div className="page-hero">
        <div className="wrap">
          <h1>Calculadoras Acadêmicas</h1>
          <p>
            Simule as suas notas da AB1, AB2 e Reavaliação e acompanhe o limite de faltas de acordo
            com as regras da UFAL.
          </p>
        </div>
      </div>

      <main className="calc-main">
        {/* ================= CALCULADORA DE NOTAS ================= */}
        <section className="calc-section">
          <div className="sec-header">
            <div className="ico" aria-hidden="true">
              <IcoCalc tipo="calculadora" tamanho={26} />
            </div>
            <div>
              <h2>Simule as suas Notas</h2>
              <p>Preencha as suas notas da AB1 e AB2 para saber a sua situação final.</p>
            </div>
          </div>

          <form className="calc-card" onSubmit={calcularMedia}>
            <div className="calc-tags">
              <span className="calc-tag">≥ 7,0 · Aprovado direto</span>
              <span className="calc-tag">5,0 a 6,9 · Prova Final (média 5,5)</span>
              <span className="calc-tag">&lt; 5,0 · Reprovado</span>
            </div>

            <div className="calc-grid">
              <div className="calc-field">
                <label htmlFor="calc-ab1">Nota AB1</label>
                <input
                  id="calc-ab1"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={ab1}
                  onChange={(e) => setAb1(e.target.value)}
                  placeholder="Ex: 6.5"
                />
              </div>

              <div className="calc-field">
                <label htmlFor="calc-ab2">Nota AB2</label>
                <input
                  id="calc-ab2"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={ab2}
                  onChange={(e) => setAb2(e.target.value)}
                  placeholder="Ex: 5.0"
                />
              </div>

              <div className="calc-field">
                <label htmlFor="calc-reav">Reavaliação (Opcional)</label>
                <input
                  id="calc-reav"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={reav}
                  onChange={(e) => setReav(e.target.value)}
                  placeholder="Ex: 7.0"
                />
              </div>
            </div>

            <div className="calc-actions">
              <button className="btn-calc" type="submit">
                Calcular Média
              </button>
            </div>

            {resultado && (
              <div className={`calc-result ${resultado.tipo}`} role="status">
                <p className="calc-result__title">
                  <IcoCalc tipo={resultado.tipo} tamanho={20} />
                  <span>Situação: {resultado.situacao}</span>
                </p>
                <p className="calc-result__msg">{resultado.mensagem}</p>
              </div>
            )}
          </form>
        </section>

        {/* ================= SIMULADOR DE FALTAS ================= */}
        <section className="calc-section">
          <div className="sec-header">
            <div className="ico" aria-hidden="true">
              <IcoCalc tipo="calendario" tamanho={26} />
            </div>
            <div>
              <h2>Simulador de Faltas (Aulas)</h2>
              <p>Descubra quantas aulas você ainda pode faltar sem reprovar por falta (RF).</p>
            </div>
          </div>

          <div className="calc-card">
            <div className="calc-tags">
              <span className="calc-tag">75% de presença mínima</span>
              <span className="calc-tag">Limite: {maxFaltas} faltas em {ch}h</span>
              <span className="calc-tag">RF perde direito à Reavaliação</span>
            </div>

            <div className="calc-alert">
              <b>Atenção:</b> Na UFAL, é exigida 75% de presença. O limite
              exato de faltas permitidas em uma matéria de {ch}h é {maxFaltas}. Mas como você
              normalmente assiste a <b>duas aulas seguidas no mesmo dia</b>, as suas faltas vêm em
              pares. Faltar {diasSeguros} dias = {faltasSeguras} faltas (seguro). Faltar{' '}
              {diasReprova} dias = {faltasReprova} faltas (<b>Reprovação direta</b>).
            </div>

            <p className="calc-note">
              Lembre-se: em turmas intensivas de férias, você pode ter mais de duas aulas num mesmo
              dia. Cada aula contabilizada pelo professor possui 50 minutos.
            </p>

            <div className="calc-grid calc-grid--2">
              <div className="calc-field">
                <label htmlFor="calc-ch">Carga horária da disciplina (no SIGAA)</label>
                <select
                  id="calc-ch"
                  value={ch}
                  onChange={(e) => {
                    setCh(Number(e.target.value));
                    setFaltas(0);
                  }}
                >
                  <option value="30">30 horas/aulas</option>
                  <option value="36">36 horas/aulas</option>
                  <option value="60">60 horas/aulas</option>
                  <option value="72">72 horas/aulas</option>
                  <option value="144">144 horas/aulas</option>
                  <option value="288">288 horas/aulas</option>
                </select>
              </div>

              <div className="calc-field calc-range-wrap">
                <label htmlFor="calc-faltas">
                  Quantidade de faltas registradas: <b>{faltas}</b>
                </label>
                <input
                  id="calc-faltas"
                  className="calc-range"
                  type="range"
                  min="0"
                  max={faltasMaxSlider}
                  step="1"
                  value={faltas}
                  onChange={(e) => setFaltas(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="calc-bar" aria-hidden="true">
              <i style={{ width: `${pctFaltas}%`, backgroundColor: barCor }} />
            </div>

            <div className={`calc-result calc-result--flush ${faltasCls}`} role="status">
              <p className="calc-result__title">
                <IcoCalc tipo={faltasCls} tamanho={20} />
                <span>{faltasBg}</span>
              </p>
              <p className="calc-result__msg">
                Em uma disciplina de {ch} aulas, o limite é de {maxFaltas} faltas. {faltasTxt}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Calculadora;