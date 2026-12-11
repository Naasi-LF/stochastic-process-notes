import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

function MM1Diagram() {
  const xs = [40, 130, 220, 330, 430];
  const names = ['0', '1', '2', 'n−1', 'n'];
  const pairs = [[40, 130], [130, 220], [330, 430]];
  return (
    <figure className="note-figure">
      <svg role="img" aria-labelledby="mm1-title mm1-desc" viewBox="0 0 520 130">
        <title id="mm1-title">M/M/1 的状态转移图</title>
        <desc id="mm1-desc">状态 0, 1, 2, …, n 排成一行。每个状态以到达率 λ 跳到下一个状态，以服务率 μ 跳回上一个状态。</desc>
        <defs>
          <marker id="mm1-tip" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </marker>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#mm1-tip)">
          {pairs.map(([a, b]) => <g key={a}>
            <path d={`M${a + 14} 54 Q${(a + b) / 2} 28 ${b - 14} 54`} />
            <path d={`M${b - 14} 76 Q${(a + b) / 2} 102 ${a + 14} 76`} />
          </g>)}
          <path d="M234 54 Q258 32 278 42" />
          <path d="M278 88 Q258 98 234 76" />
          <path d="M444 54 Q468 32 488 42" />
          <path d="M488 88 Q468 98 444 76" />
        </g>
        {pairs.map(([a, b]) => <g key={'l' + a} fontSize="15" textAnchor="middle" fill="var(--ink)" fontStyle="italic">
          <text x={(a + b) / 2} y={26}>λ</text>
          <text x={(a + b) / 2} y={120}>μ</text>
        </g>)}
        <text x="285" y="70" fontSize="16" textAnchor="middle" fill="var(--ink)">⋯</text>
        <text x="500" y="70" fontSize="16" textAnchor="middle" fill="var(--ink)">⋯</text>
        {xs.map((x, i) => <g key={x}>
          <circle cx={x} cy="65" r="14" fill="var(--paper)" stroke="currentColor" strokeWidth="1.2" />
          <text x={x} y="70" fontSize={names[i].length > 1 ? 11 : 14} textAnchor="middle" fill="var(--ink)">{names[i]}</text>
        </g>)}
      </svg>
      <figcaption>状态 = 系统中的顾客数。来一个顾客（速率 λ）向右一格，服务完一个（速率 μ）向左一格。</figcaption>
    </figure>
  );
}

export const queueing = {
  topics: [
    {
      id: 'queue-model',
      title: '排队系统的组成与 Kendall 记号',
      body: <>
        <Key>排队论（随机服务系统理论）研究“顾客来、排队、接受服务、离开”的过程。一个模型由三件事决定：顾客怎么来、怎么排、怎么被服务。Kendall 记号 {m('X/Y/Z')} 就是把这三件事各用一个字母写下来。</Key>
        <p><b>三个基本组成部分</b>：</p>
        <ol className="method-steps">
          <li><b>输入过程</b>：顾客按怎样的规律到达；</li>
          <li><b>排队规则</b>：顾客按怎样的规则排队等待服务；</li>
          <li><b>服务机构</b>：服务台的设置和数量、服务方式、服务时间的分布等。</li>
        </ol>
        <p><b>Kendall 记号 {m('X/Y/Z')}</b>（1953 年提出）：</p>
        <ul className="method-steps">
          <li>{m('X')}：相继顾客到达间隔时间的分布；</li>
          <li>{m('Y')}：服务时间的分布；</li>
          <li>{m('Z')}：并列的服务台个数。</li>
        </ul>
        <p>分布的符号：{m('M')} —— 负指数分布（马尔可夫性，Markov）；{m('D')} —— 确定型（定长）；{m(t`E_k`)} —— {m('k')} 阶爱尔朗分布；{m('GI')} —— 一般相互独立的到达间隔分布；{m('G')} —— 一般服务时间分布。</p>
        <p><b>扩充记号 {m('X/Y/Z/A/B/C')}</b>：{m('A')} 为系统容量限制 {m('N')}，{m('B')} 为顾客源数目 {m('m')}，{m('C')} 为服务规则（如先到先服务 FCFS、后到先服务 LCFS）。约定 {m(t`X/Y/Z/\infty/\infty/\text{FCFS}`)} 时后三项省略，如 M/M/1 即 {m(t`M/M/1/\infty/\infty/\text{FCFS}`)}。</p>
        <p><b>为什么“泊松到达”和“负指数间隔”是同一回事</b>：泊松事件流中相继两次事件的间隔服从指数分布（第 3 章到达间隔 {m(t`T_n`)}）。泊松流满足：{m(t`\Delta t`)} 内来一个顾客的概率为 {m(t`\lambda\Delta t+o(\Delta t)`)}，没有顾客的概率为 {m(t`1-\lambda\Delta t+o(\Delta t)`)}，来两个及以上的概率为 {m(t`o(\Delta t)`)}。</p>
        <Note>课件把这三条写成“概率为 {m(t`\lambda\Delta t`)}”“{m(t`1-\lambda\Delta t`)}”“不可能多于一个”，并说“直接将 {m(t`\Delta t`)} 视为无穷小量”。严格说每条都差一个高阶无穷小 {m(t`o(\Delta t)`)}，“多于一个”也不是不可能，只是概率为 {m(t`o(\Delta t)`)}（即泊松过程定义二）。</Note>
      </>,
    },
    {
      id: 'measures',
      title: '数量指标',
      body: <>
        <Key>四个核心指标：两个“人数”（{m(t`L_s`)} 队长、{m(t`L_q`)} 排队长）和两个“时间”（{m(t`W_s`)} 逗留时间、{m(t`W_q`)} 等待时间）。下标 s 表示整个系统（system），q 表示队列（queue）。</Key>
        <dl className="distribution-list">
          <div><dt>平均队长 {m(t`L_s`)}</dt><dd><p>系统中顾客数的平均值（排队的 + 正在被服务的）</p></dd></div>
          <div><dt>平均排队长 {m(t`L_q`)}</dt><dd><p>系统中排队等待服务的顾客数的平均值</p></dd></div>
          <div><dt>平均逗留时间 {m(t`W_s`)}</dt><dd><p>一个顾客在系统中停留时间的平均值（等待时间 + 服务时间）</p></dd></div>
          <div><dt>平均等待时间 {m(t`W_q`)}</dt><dd><p>一个顾客在系统中排队等待时间的平均值</p></dd></div>
          <div><dt>稳态概率 {m(t`p_n`)}</dt><dd><p>稳定时系统中恰有 {m('n')} 位顾客的概率</p></dd></div>
          <div><dt>平均到达率 {m(t`\lambda`)}</dt><dd><p>单位时间内到达顾客的平均数</p></dd></div>
          <div><dt>平均服务率 {m(t`\mu`)}</dt><dd><p>单位时间内被（一个服务台）服务完的顾客平均数，平均服务时间为 {m(t`1/\mu`)}</p></dd></div>
          <div><dt>服务强度 {m(t`\rho`)}</dt><dd><p>{m(t`\rho=\lambda/\mu`)}</p></dd></div>
        </dl>
        <p>其他指标：<b>忙期</b>（服务台连续繁忙的时间长度）与<b>闲期</b>；服务设备利用率；顾客损失率（有容量限制时）。</p>
      </>,
    },
    {
      id: 'mm1-distribution',
      title: 'M/M/1：生灭过程与队长分布',
      body: <>
        <Key>M/M/1 的顾客数 {m('N(t)')} 是一个生灭过程：出生率恒为 {m(t`\lambda`)}，死亡率恒为 {m(t`\mu`)}。代入第 5 章生灭过程的平稳分布公式，得到几何分布 {m(t`p_n=(1-\rho)\rho^n`)}。</Key>
        <p><b>标准 M/M/1 模型</b>：</p>
        <ul className="method-steps">
          <li>输入：顾客源无限，单个到达且相互独立，到达数服从参数 {m(t`\lambda`)} 的泊松分布；</li>
          <li>排队规则：单一队列，队长无限，先到先服务；</li>
          <li>服务：单服务台，各顾客服务时间相互独立，服从参数 {m(t`\mu`)} 的负指数分布。</li>
        </ul>
        <p>{m(t`\{N(t),t\ge0\}`)}（{m('t')} 时刻系统中的顾客数）具有马尔可夫性，是生灭过程，{m(t`\lambda_n=\lambda`)}，{m(t`\mu_n=\mu`)}：</p>
        <MM1Diagram />
        {d(t`Q=\begin{pmatrix}-\lambda&\lambda&&&\\\mu&-(\lambda+\mu)&\lambda&&\\&\mu&-(\lambda+\mu)&\lambda&\\&&\ddots&\ddots&\ddots\end{pmatrix}`)}
        <p><b>平稳分布</b>：记 {m(t`p_n=P(N=n)`)}，{m(t`\rho=\lambda/\mu`)}。生灭过程公式中 {m(t`C_n=\dfrac{\lambda^n}{\mu^n}=\rho^n`)}，所以 {m(t`p_n=\rho^np_0`)}，而</p>
        {d(t`p_0=\frac{1}{1+\sum_{n=1}^\infty\rho^n}=\Big(\sum_{n=0}^\infty\rho^n\Big)^{-1}=1-\rho\qquad(\rho<1)`)}
        {d(t`p_n=(1-\rho)\rho^n,\quad n=0,1,2,\ldots`)}
        <p>只有当 {m(t`\rho<1`)}（到达率小于服务率）时级数收敛，系统才能达到统计平衡；否则队伍会越排越长。{m(t`p_0=1-\rho`)} 是服务台空闲的概率，{m(t`1-p_0=\rho`)} 是服务台忙的概率（设备利用率）。</p>
      </>,
    },
    {
      id: 'mm1-measures',
      title: 'M/M/1：四个数量指标',
      body: <>
        <Key>先由几何分布求出 {m(t`L_s=\dfrac{\lambda}{\mu-\lambda}`)}，其余三个都可以用 Little 公式和“逗留 = 等待 + 服务”推出。</Key>
        <p><b>平均队长</b>：</p>
        {d(t`\begin{aligned}
          L_s&=\sum_{n=0}^\infty np_n=\sum_{n=1}^\infty n(1-\rho)\rho^n\\
          &=(\rho+2\rho^2+3\rho^3+\cdots)-(\rho^2+2\rho^3+3\rho^4+\cdots)\\
          &=\rho+\rho^2+\rho^3+\cdots=\frac{\rho}{1-\rho}=\frac{\lambda}{\mu-\lambda}
        \end{aligned}`)}
        <p><b>平均排队长</b>：有 {m('n\\ge1')} 个顾客时，排队的是 {m('n-1')} 个：</p>
        {d(t`L_q=\sum_{n=1}^\infty(n-1)p_n=L_s-(1-p_0)=L_s-\rho=\frac{\lambda^2}{\mu(\mu-\lambda)}`)}
        <p><b>平均逗留时间</b>：可以证明顾客的逗留时间 {m('T')} 服从参数 {m(t`\mu-\lambda`)} 的负指数分布：</p>
        {d(t`P\{T>t\}=e^{-(\mu-\lambda)t},\ t\ge0,\qquad W_s=E(T)=\frac1{\mu-\lambda}`)}
        <p>理由：新顾客到达时看到 {m('n')} 个人的概率就是 {m(t`p_n`)}，他要等这 {m('n')} 人加上自己共 {m('n+1')} 段独立的 Exp({m(t`\mu`)}) 服务时间；{m('n+1')} 服从参数 {m(t`1-\rho`)} 的几何分布，几何个独立指数变量之和仍是指数变量，参数为 {m(t`\mu(1-\rho)=\mu-\lambda`)}。</p>
        <p><b>平均等待时间</b>：逗留时间 = 等待时间 {m(t`T_q`)} + 服务时间 {m('V')}，{m(t`W_s=E(T_q)+E(V)=W_q+\dfrac1\mu`)}，所以</p>
        {d(t`W_q=W_s-\frac1\mu=\frac{\lambda}{\mu(\mu-\lambda)}`)}
        <p><b>结果汇总</b>：</p>
        <dl className="distribution-list">
          <div><dt>平均队长</dt><dd><p>{m(t`L_s=\dfrac{\lambda}{\mu-\lambda}=\dfrac{\rho}{1-\rho}`)}</p></dd></div>
          <div><dt>平均排队长</dt><dd><p>{m(t`L_q=\dfrac{\lambda^2}{\mu(\mu-\lambda)}=\dfrac{\rho\lambda}{\mu-\lambda}`)}</p></dd></div>
          <div><dt>平均逗留时间</dt><dd><p>{m(t`W_s=\dfrac{1}{\mu-\lambda}`)}</p></dd></div>
          <div><dt>平均等待时间</dt><dd><p>{m(t`W_q=\dfrac{\lambda}{\mu(\mu-\lambda)}=\dfrac{\rho}{\mu-\lambda}`)}</p></dd></div>
        </dl>
      </>,
    },
    {
      id: 'little',
      title: 'Little 公式',
      body: <>
        <Key>平均人数 = 到达率 × 平均停留时间。想象每个顾客在系统里每待一分钟就“交一分钱”：按时间统计，系统平均每分钟收 {m(t`L_s`)} 分钱；按顾客统计，每分钟来 {m(t`\lambda`)} 人、每人平均交 {m(t`W_s`)} 分钱。两种算法算的是同一笔钱。</Key>
        {d(t`\begin{gathered}
          L_s=\lambda W_s,\qquad L_q=\lambda W_q\\
          L_s=L_q+\frac\lambda\mu,\qquad W_s=W_q+\frac1\mu
        \end{gathered}`)}
        <p>第一行是 Little 公式本身（分别用于整个系统和排队部分）；第二行来自“逗留 = 等待 + 服务”，第一个式子由第二个乘 {m(t`\lambda`)} 得到，{m(t`\lambda/\mu`)} 是正在接受服务的平均人数。</p>
        <p><b>用法</b>：四个指标中只要求出一个（通常是 {m(t`L_s`)} 或 {m(t`L_q`)}），其余三个直接写出。M/M/1 中可以验证：{m(t`\lambda W_s=\dfrac{\lambda}{\mu-\lambda}=L_s`)}。</p>
        <p>Little 公式不依赖于到达和服务的具体分布，对多服务台系统 M/M/s 也成立。</p>
      </>,
    },
    {
      id: 'busy-period',
      title: 'M/M/1：忙期与闲期',
      body: <>
        <Key>忙期 B 和闲期 I 交替出现，长期看总时长之比为 {m(t`\rho:(1-\rho)`)}，次数相同，所以平均长度之比也是 {m(t`\rho:(1-\rho)`)}。闲期就是“等下一个顾客来”，平均 {m(t`1/\lambda`)}。</Key>
        <p>在平衡状态下，忙期 {m('B')} 和闲期 {m('I')} 一般都是随机变量，求它们的分布比较麻烦，这里只求平均值 {m(t`\bar B`)}、{m(t`\bar I`)}。</p>
        <ol className="method-steps">
          <li>服务台忙、闲的概率分别为 {m(t`\rho`)} 和 {m(t`1-\rho`)}，所以一段很长的时间内，忙期总长与闲期总长之比为 {m(t`\rho:(1-\rho)`)}。</li>
          <li>忙期和闲期交替出现，充分长的时间里出现的次数相同，所以 {m(t`\dfrac{\bar B}{\bar I}=\dfrac{\rho}{1-\rho}`)}。</li>
          <li>由负指数分布的无记忆性和到达与服务的独立性，从系统空闲时刻起到下一个顾客到达（即闲期）的时间仍服从参数 {m(t`\lambda`)} 的负指数分布，{m(t`\bar I=1/\lambda`)}。</li>
        </ol>
        {d(t`\bar B=\frac{\rho}{1-\rho}\cdot\frac1\lambda=\frac{1}{\mu-\lambda}`)}
        <p>平均忙期恰好等于平均逗留时间 {m(t`W_s`)}。</p>
      </>,
    },
    {
      id: 'mms',
      title: '多服务台模型 M/M/s',
      body: <>
        <Key>{m('s')} 个服务台时，系统中有 {m('n')} 人：{m(t`n<s`)} 时只有 {m('n')} 个台在忙，总服务率 {m(t`n\mu`)}；{m(t`n\ge s`)} 时全部 {m('s')} 个台都在忙，总服务率封顶为 {m(t`s\mu`)}。其余照搬生灭过程公式。</Key>
        <p><b>模型</b>：顾客单个到达，到达间隔服从参数 {m(t`\lambda`)} 的负指数分布；{m('s')} 个服务台，各台服务时间相互独立，服从参数 {m(t`\mu`)} 的负指数分布。顾客到达时若有空闲服务台则马上接受服务，否则排成一个队列等待，容量无限。</p>
        {d(t`\lambda_n=\lambda\ (n=0,1,2,\ldots),\qquad \mu_n=\begin{cases}n\mu,&n=1,2,\ldots,s\\s\mu,&n=s,s+1,\ldots\end{cases}`)}
        <p>记 {m(t`\rho=\dfrac\lambda\mu`)}，<strong>服务强度</strong> {m(t`\rho_s=\dfrac{\rho}{s}=\dfrac{\lambda}{s\mu}`)}。当 {m(t`\rho_s<1`)} 时：</p>
        {d(t`C_n=\begin{cases}\dfrac{(\lambda/\mu)^n}{n!},&n=1,2,\ldots,s\\[8pt]\dfrac{(\lambda/\mu)^s}{s!}\Big(\dfrac{\lambda}{s\mu}\Big)^{n-s}=\dfrac{(\lambda/\mu)^n}{s!\,s^{n-s}},&n\ge s\end{cases}`)}
        {d(t`p_n=\begin{cases}\dfrac{\rho^n}{n!}p_0,&n=1,2,\ldots,s\\[8pt]\dfrac{\rho^n}{s!\,s^{n-s}}p_0,&n\ge s\end{cases}
        \qquad
        p_0=\Big[\sum_{n=0}^{s-1}\frac{\rho^n}{n!}+\frac{\rho^s}{s!(1-\rho_s)}\Big]^{-1}`)}
        <p>{m(t`p_0`)} 中的第二项来自 {m(t`n\ge s`)} 部分的几何级数：{m(t`\sum_{n\ge s}\dfrac{\rho^s}{s!}\rho_s^{n-s}=\dfrac{\rho^s}{s!(1-\rho_s)}`)}。</p>
        <p><b>Erlang 等待公式</b>：{m(t`n\ge s`)} 时所有服务台都忙，再来的顾客必须等待，</p>
        {d(t`c(s,\rho)=\sum_{n=s}^\infty p_n=\frac{\rho^s}{s!(1-\rho_s)}p_0`)}
        <p>它给出了<strong>顾客到达系统时需要等待的概率</strong>。</p>
      </>,
    },
    {
      id: 'mms-measures',
      title: 'M/M/s：数量指标',
      body: <>
        <Key>先求 {m(t`L_q`)}，再用“平均在忙的服务台数 = {m(t`\rho`)}”得到 {m(t`L_s=L_q+\rho`)}，最后用 Little 公式求两个时间。</Key>
        <p><b>平均排队长</b>：有 {m('n>s')} 人时排队的是 {m('n-s')} 人。令 {m('k=n-s')}：</p>
        {d(t`\begin{aligned}
          L_q&=\sum_{n=s+1}^\infty(n-s)p_n=\frac{p_0\rho^s}{s!}\sum_{k=0}^\infty k\rho_s^k
          =\frac{p_0\rho^s}{s!}\,\rho_s\frac{d}{d\rho_s}\Big(\sum_{k=0}^\infty\rho_s^k\Big)\\
          &=\frac{p_0\rho^s}{s!}\cdot\frac{\rho_s}{(1-\rho_s)^2}=\frac{p_0\rho^s\rho_s}{s!(1-\rho_s)^2}=\frac{c(s,\rho)\,\rho_s}{1-\rho_s}
        \end{aligned}`)}
        <Note>课件在求导那一步漏写了因子 {m(t`\rho_s`)}：{m(t`\sum k\rho_s^k=\rho_s\dfrac{d}{d\rho_s}\sum\rho_s^k`)}，而不是 {m(t`\dfrac{d}{d\rho_s}\sum\rho_s^k`)}。最终结果 {m(t`\dfrac{p_0\rho^s\rho_s}{s!(1-\rho_s)^2}`)} 是对的。</Note>
        <p><b>正在接受服务的平均人数</b>（= 平均在忙的服务台数）{m(t`\bar s`)}：</p>
        {d(t`\begin{aligned}
          \bar s&=\sum_{n=0}^{s-1}np_n+s\sum_{n=s}^\infty p_n=\sum_{n=0}^{s-1}\frac{n\rho^n}{n!}p_0+s\,\frac{\rho^s}{s!(1-\rho_s)}p_0\\
          &=p_0\rho\Big[\sum_{n=1}^{s-1}\frac{\rho^{n-1}}{(n-1)!}+\frac{\rho^{s-1}}{(s-1)!(1-\rho_s)}\Big]=\rho
        \end{aligned}`)}
        <p>方括号恰好等于 {m(t`1/p_0`)}（化简时用 {m(t`\rho_s=\rho/s`)}）。直观理解：每秒来 {m(t`\lambda`)} 人，每人占用一个服务台 {m(t`1/\mu`)} 时间，由 Little 公式，平均在忙的台数为 {m(t`\lambda\cdot\frac1\mu=\rho`)}——与服务台个数 {m('s')} 无关。</p>
        {d(t`L_s=L_q+\rho,\qquad W_s=\frac{L_s}{\lambda},\qquad W_q=\frac{L_q}{\lambda}=W_s-\frac1\mu`)}
        <p>取 {m('s=1')} 时，以上公式全部退化为 M/M/1 的结果。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'ticket-office',
      title: '例 · 三个窗口的售票处（M/M/3）',
      question: <>
        <p>售票处有 3 个窗口，顾客的到达为泊松流，平均到达率 {m(t`\lambda=0.9`)} 人/min；售票时间服从负指数分布，平均服务率 {m(t`\mu=0.4`)} 人/min。顾客到达后排成一个队列，依次向空闲的窗口购票（{m(t`M/M/3/\infty`)} 系统）。求：</p>
        <ol className="method-steps">
          <li>整个售票处空闲的概率；</li>
          <li>平均排队长与平均队长；</li>
          <li>平均等待时间与平均逗留时间；</li>
          <li>顾客到达时必须排队等待的概率。</li>
        </ol>
      </>,
      solution: <>
        <p>基本指标：{m(t`s=3`)}，{m(t`\rho=\dfrac{\lambda}{\mu}=2.25`)}，{m(t`\rho_s=\dfrac{2.25}{3}=0.75<1`)}，系统能达到平衡。</p>
        <p><b>(1)</b> 空闲即系统中 0 人：</p>
        {d(t`p_0=\Big[\frac{2.25^0}{0!}+\frac{2.25^1}{1!}+\frac{2.25^2}{2!}+\frac{2.25^3}{3!(1-0.75)}\Big]^{-1}=\big[1+2.25+2.53125+7.59375\big]^{-1}=\frac1{13.375}\approx0.0748`)}
        <p><b>(2)</b></p>
        {d(t`L_q=\frac{p_0\rho^s\rho_s}{s!(1-\rho_s)^2}=\frac{0.0748\times2.25^3\times0.75}{6\times0.25^2}\approx1.70\ (\text{人}),\qquad L_s=L_q+\rho=1.70+2.25=3.95\ (\text{人})`)}
        <p><b>(3)</b> 由 Little 公式：</p>
        {d(t`W_q=\frac{L_q}{\lambda}=\frac{1.70}{0.9}\approx1.89\ (\text{min}),\qquad W_s=\frac{L_s}{\lambda}=\frac{3.95}{0.9}\approx4.39\ (\text{min})`)}
        <p>验证：{m(t`W_s-W_q=2.50=1/\mu`)}，正好是平均售票时间。</p>
        <p><b>(4)</b> Erlang 等待公式：</p>
        {d(t`c(3,2.25)=\frac{2.25^3}{3!(1-0.75)}\times0.0748=7.59375\times0.0748\approx0.57`)}
        <p>即约 57% 的顾客到达时三个窗口都在忙，需要排队。</p>
      </>,
    },
    {
      id: 'one-counter',
      title: '练习 · 单服务台的四个指标（M/M/1）',
      question: <p>顾客按泊松流以每小时 2 人到达，一个服务台每小时平均服务 3 人，服务时间服从负指数分布。求 {m(t`L_s,L_q,W_s,W_q`)}，以及平均忙期、平均闲期和逗留时间超过 1 小时的概率。</p>,
      solution: <>
        <p>{m(t`\lambda=2`)}，{m(t`\mu=3`)}，{m(t`\rho=2/3<1`)}。</p>
        {d(t`\begin{gathered}
          L_s=\frac{\lambda}{\mu-\lambda}=2,\qquad L_q=L_s-\rho=\frac43\\
          W_s=\frac1{\mu-\lambda}=1\ (\text{h}),\qquad W_q=W_s-\frac1\mu=\frac23\ (\text{h})
        \end{gathered}`)}
        <p>用 Little 公式核对：{m(t`\lambda W_s=2=L_s`)}，{m(t`\lambda W_q=\frac43=L_q`)}。</p>
        <p>平均闲期 {m(t`\bar I=1/\lambda=1/2`)} 小时，平均忙期 {m(t`\bar B=1/(\mu-\lambda)=1`)} 小时（等于 {m(t`W_s`)}）。逗留时间 {m(t`T\sim\text{Exp}(\mu-\lambda)=\text{Exp}(1)`)}，{m(t`P\{T>1\}=e^{-1}\approx0.368`)}。</p>
      </>,
    },
    {
      id: 'two-counters',
      title: '练习 · 两个服务台的等待概率（M/M/2）',
      question: <p>M/M/2 系统中 {m(t`\lambda=3`)}、{m(t`\mu=2`)}（人/小时）。求 {m(t`p_0`)}、到达后必须等待的概率，以及 {m(t`L_q,L_s,W_q,W_s`)}。</p>,
      solution: <>
        <p>{m(t`s=2`)}，{m(t`\rho=\lambda/\mu=1.5`)}，{m(t`\rho_s=0.75<1`)}。</p>
        {d(t`p_0=\Big[1+1.5+\frac{1.5^2}{2!(1-0.75)}\Big]^{-1}=[1+1.5+4.5]^{-1}=\frac17`)}
        {d(t`c(2,1.5)=\frac{1.5^2}{2!(1-0.75)}p_0=\frac{4.5}{7}=\frac9{14}\approx0.643`)}
        {d(t`L_q=\frac{c\,\rho_s}{1-\rho_s}=\frac9{14}\times3=\frac{27}{14},\qquad L_s=L_q+\rho=\frac{27}{14}+\frac32=\frac{24}7`)}
        {d(t`W_q=\frac{L_q}{\lambda}=\frac9{14}\ (\text{h}),\qquad W_s=\frac{L_s}{\lambda}=\frac87\ (\text{h})`)}
        <p>核对：{m(t`W_s-W_q=\frac{16-9}{14}=\frac12=\frac1\mu`)}。</p>
      </>,
    },
  ],
};
