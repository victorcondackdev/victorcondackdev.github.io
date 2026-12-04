import { useState } from 'react'
import { APPS, GH, HOW, LINES, PAGES, SHOWCASE, STACK, WORK } from './data.js'

const FILTERS = [
  ['all', 'Todas as estações'],
  ['hub', 'O que roda no pix-in-a-box'],
  ['net', 'Com port em .NET'],
]

function Station({ s, color, dim }) {
  return (
    <li className={`station ${s.hub ? 'hub' : ''} ${dim ? 'dim' : ''}`} style={{ '--c': color }}>
      <a className="repo" href={`${GH}/${s.repo}`}>{s.repo}</a>
      <p>{s.text}</p>
      {(s.net || s.site) && (
        <p className="extra">
          {s.net && s.net.map((r) => <a key={r} href={`${GH}/${r}`}>{r}</a>)}
          {s.site && <a className="live" href={`${PAGES}/${s.site}/`}>ver funcionando</a>}
        </p>
      )}
    </li>
  )
}

function Map() {
  const [filter, setFilter] = useState('all')
  const dim = (s) => (filter === 'hub' && !s.hub) || (filter === 'net' && !s.net)
  const total = LINES.reduce((a, l) => a + l.stations.length + l.stations.reduce((b, s) => b + (s.net ? s.net.length : 0), 0), 0) + 1
  return (
    <div className="map">
      <div className="map-bar">
        <p>{total} repositórios públicos em cinco linhas</p>
        <div className="filters" role="group" aria-label="Destacar estações">
          {FILTERS.map(([id, label]) => (
            <button key={id} className={filter === id ? 'on' : ''} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
      </div>

      <a className={`central ${filter === 'net' ? 'dim' : ''}`} href={`${GH}/pix-in-a-box`}>
        <span className="central-name">pix-in-a-box</span>
        <span className="central-text">Estação central: um PSP Pix em um comando, montado com as bibliotecas das linhas 1 a 4.</span>
        <span className="central-ticks" aria-hidden="true">{LINES.slice(0, 4).map((l) => <i key={l.id} style={{ background: l.color }} />)}</span>
      </a>

      <div className="lines">
        {LINES.map((l) => (
          <section key={l.id} className="line" style={{ '--c': l.color }} aria-label={`Linha ${l.n}: ${l.name}`}>
            <h3><span className="roundel">{l.n}</span>{l.name}</h3>
            <ol>
              {l.stations.map((s) => <Station key={s.repo} s={s} color={l.color} dim={dim(s)} />)}
            </ol>
          </section>
        ))}
      </div>
      <p className="legend"><i className="ring" />estação com anel: usada pelo pix-in-a-box. A linha 5 ainda não se liga à central: o simulador fala JSON, não ISO 20022.</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <header className="top">
        <a className="brand" href="#inicio">Victor Condack</a>
        <nav aria-label="Seções">
          <a href="#mapa">Projetos</a>
          <a href="#ver">Ver funcionando</a>
          <a href="#trabalho">Trabalho</a>
          <a href="#stack">Stack</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="wrap">
            <h1>Construo o que fica entre o banco e o dinheiro chegar.</h1>
            <p className="lede">
              Sou Victor Condack, engenheiro de backend em Go e C#/.NET, no Rio de Janeiro. Trabalho com sistemas de
              pagamento e core bancário: Pix, TED, mensageria ISO 20022 e a infraestrutura que mantém tudo de pé.
            </p>
            <p className="links">
              <a className="btn" href={GH}>GitHub</a>
              <a className="btn ghost" href="https://www.linkedin.com/in/victor-condack/">LinkedIn</a>
            </p>
          </div>
        </section>

        <section id="mapa" className="map-section">
          <div className="wrap wide">
            <h2>O código aberto, como um mapa de linhas</h2>
            <p className="section-lede">
              Cada estação é um repositório com testes e CI próprios. As linhas se encontram em um projeto que roda
              tudo junto.
            </p>
            <Map />
          </div>
        </section>

        <section id="ver">
          <div className="wrap">
            <h2>Três projetos para ver funcionando no navegador</h2>
            <div className="showcase">
              {SHOWCASE.map((s) => (
                <a key={s.site} href={`${PAGES}/${s.site}/`} style={{ '--c': s.color }}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span>{s.site.replace('-landing', '')}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="trabalho" className="alt">
          <div className="wrap two">
            <div>
              <h2>Trabalho em produção</h2>
              <p className="section-lede">A maior parte desse código está em repositórios privados. O que é público está no mapa acima.</p>
            </div>
            <dl className="work">
              {WORK.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="como">
          <div className="wrap two">
            <h2>Como os projetos são feitos</h2>
            <dl className="work">
              {HOW.map(([t, d]) => (
                <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section id="stack" className="alt">
          <div className="wrap two">
            <div>
              <h2>Stack</h2>
              <table>
                <tbody>
                  {STACK.map(([a, t]) => <tr key={a}><th scope="row">{a}</th><td>{t}</td></tr>)}
                </tbody>
              </table>
            </div>
            <div>
              <h2>Apps publicados</h2>
              <ul className="apps">
                {APPS.map(([n, u]) => <li key={n}><a href={u}>{n}</a><span>Google Play</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="contato" className="contact">
          <div className="wrap">
            <h2>Vamos conversar sobre pagamentos</h2>
            <p className="section-lede">O caminho mais rápido é o LinkedIn. O código está todo no GitHub.</p>
            <p className="links">
              <a className="btn" href="https://www.linkedin.com/in/victor-condack/">Abrir o LinkedIn</a>
              <a className="btn ghost" href={GH}>Abrir o GitHub</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>Victor Condack, Rio de Janeiro. Página feita em React, sem biblioteca de componentes. <a href={`${GH}/victorcondackdev.github.io`}>Código desta página</a>.</p>
        </div>
      </footer>
    </>
  )
}
