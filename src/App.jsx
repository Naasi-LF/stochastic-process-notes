import { chapterPages, stochasticChapters, queuePage, optimizationChapters } from './chapter-pages.js';
import { probability } from './probability.jsx';
import { processes } from './processes.jsx';
import { poisson } from './poisson.jsx';
import { discrete } from './discrete.jsx';
import { continuous } from './continuous.jsx';
import { queueing } from './queueing.jsx';
import { optimizationBasics } from './optimization-basics.jsx';
import { lineSearch } from './line-search.jsx';
import { newton } from './newton.jsx';
import { conjugateGradient } from './conjugate-gradient.jsx';
import { quasiNewton } from './quasi-newton.jsx';

const contents = { probability, processes, poisson, discrete, continuous, queueing, optimizationBasics, lineSearch, newton, conjugateGradient, quasiNewton };
const stochasticCatalog = [
  ...stochasticChapters,
  { name: '平稳随机过程' },
  { name: '谱分析' },
  { name: '时间序列' },
];

function Catalog({ current, isOptimization }) {
  const chapters = isOptimization ? optimizationChapters : stochasticCatalog;
  return (
    <nav className="catalog" aria-label="课程章节">
      <ol className="catalog-list" role="list">
        {chapters.map(({ name, key, file }, index) => {
          const row = <>
            <span className="chapter-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="chapter-label">{name}</span>
            {!file && <small>待补</small>}
          </>;
          return (
            <li key={name}>
              {file ? (
                <a className="catalog-row" href={'./' + file} aria-current={key === current ? 'page' : undefined}>{row}</a>
              ) : (
                <span className="catalog-row pending">{row}</span>
              )}
            </li>
          );
        })}
      </ol>
      {!isOptimization && <>
        <h3>专题</h3>
        <ul className="catalog-list supplement" role="list">
          <li className="catalog-row pending"><span>随机游动</span><small>待补</small></li>
          <li>
            <a className="catalog-row" href={'./' + queuePage.file} aria-current={current === queuePage.key ? 'page' : undefined}>{queuePage.name}</a>
          </li>
        </ul>
      </>}
    </nav>
  );
}

function TransitionDiagram({ isContinuous }) {
  return (
    <figure className="state-diagram">
      <svg role="img" aria-labelledby="diagram-title diagram-description" viewBox="0 0 350 138">
        <title id="diagram-title">两状态链的转移图</title>
        <desc id="diagram-description">
          {isContinuous
            ? '状态 0 到状态 1 的跳转速率为 λ，从 1 跳到 0 的速率为 μ。'
            : '状态 1 到状态 2 的概率为三分之一，从 2 到 1 的概率为二分之一。状态 1 和 2 的自环概率分别为三分之二和二分之一。'}
        </desc>
        <defs>
          <marker id="tip" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </marker>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="1.25" markerEnd="url(#tip)">
          <path d="M114 57C147 35 202 35 235 57" />
          <path d="M235 81C202 103 147 103 114 81" />
          {!isContinuous && <>
            <path d="M80 56C38 27 38 111 80 82" />
            <path d="M270 82C312 111 312 27 270 56" />
          </>}
        </g>
        <g fill="var(--paper)" stroke="currentColor" strokeWidth="1.25">
          <circle cx="96" cy="69" r="19" />
          <circle cx="254" cy="69" r="19" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontSize="19">
          <text x="96" y="75">{isContinuous ? '0' : '1'}</text>
          <text x="254" y="75">{isContinuous ? '1' : '2'}</text>
        </g>
        <g fill="currentColor" textAnchor="middle" fontSize="16" fontStyle="italic">
          <text x="175" y="30">{isContinuous ? 'λ' : '1/3'}</text>
          <text x="175" y="120">{isContinuous ? 'μ' : '1/2'}</text>
          {!isContinuous && <><text x="36" y="74">2/3</text><text x="314" y="74">1/2</text></>}
        </g>
      </svg>
    </figure>
  );
}

function Knowledge({ topics }) {
  return (
    <section className="reading-section" id="notes" aria-labelledby="notes-title">
      <h2 id="notes-title">知识点</h2>
      <div className="reading-body">
        {topics.map(({ id, title, body }) => (
          <section className="topic" id={id} key={id}>
            <h3>{title}</h3>
            {body}
          </section>
        ))}
      </div>
    </section>
  );
}

function Exercises({ exercises }) {
  return (
    <section className="reading-section" id="examples" aria-labelledby="examples-title">
      <h2 id="examples-title">例题</h2>
      <div className="reading-body">
        {exercises.map(({ id, title, question, solution, diagram }) => (
          <article className="exercise" id={id} key={id} aria-labelledby={id + '-title'}>
            <h3 id={id + '-title'}>{title}</h3>
            {question}
            {diagram && <TransitionDiagram isContinuous={diagram === 'continuous'} />}
            <details className="solution">
              <summary>解答</summary>
              <div className="solution-body">{solution}</div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

export function App({ chapter }) {
  const page = chapterPages.find(({ key }) => key === chapter);
  const isOptimization = optimizationChapters.includes(page);
  const sequence = isOptimization ? optimizationChapters : stochasticChapters;
  const index = sequence.indexOf(page);
  const { topics, exercises } = contents[chapter];
  const previous = sequence[index - 1];
  const next = index >= 0 ? sequence[index + 1] : undefined;
  return (
    <div className="site" id="top">
      <a className="skip-link" href="#chapter-title">跳到正文</a>
      <header className="masthead frame">
        <nav className="course-links" aria-label="课程切换">
          <a href={'./' + stochasticChapters[0].file} className="wordmark" aria-current={!isOptimization ? 'true' : undefined}>随机过程</a>
          <a href={'./' + optimizationChapters[0].file} className="wordmark" aria-current={isOptimization ? 'true' : undefined}>非线性最优化</a>
        </nav>
        <nav className="masthead-links" aria-label="本章导航">
          <a href="#notes">知识点</a>
          <a href="#examples">例题</a>
        </nav>
      </header>

      <div className="workspace frame">
        <aside className="sidebar" aria-label="课程目录">
          <div className="desktop-index">
            <h2>课程目录</h2>
            <Catalog current={chapter} isOptimization={isOptimization} />
          </div>
          <details className="mobile-index">
            <summary>课程目录</summary>
            <Catalog current={chapter} isOptimization={isOptimization} />
          </details>
        </aside>

        <main>
          <h1 className="chapter-title" id="chapter-title" tabIndex="-1">{page.name}</h1>
          <Knowledge topics={topics} />
          <Exercises exercises={exercises} />
          <nav className="chapter-footer" aria-label="章节切换">
            {previous && <a href={'./' + previous.file} rel="prev"><small>上一章</small>{previous.name}</a>}
            {next && <a href={'./' + next.file} rel="next"><small>下一章</small>{next.name}</a>}
            <a href="#top" className="back-to-top">返回页首</a>
          </nav>
        </main>
      </div>
    </div>
  );
}
