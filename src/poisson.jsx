import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;


function Timeline() {
  const ticks = [
    { x: 40, label: '0' },
    { x: 150, label: 'W', sub: '1' },
    { x: 250, label: 'W', sub: '2' },
    { x: 330, label: 'W', sub: '3' },
    { x: 470, label: 'W', sub: 'n−1' },
    { x: 580, label: 'W', sub: 'n' },
  ];
  const gaps = [
    { a: 40, b: 150, label: 'T', sub: '1' },
    { a: 150, b: 250, label: 'T', sub: '2' },
    { a: 250, b: 330, label: 'T', sub: '3' },
    { a: 470, b: 580, label: 'T', sub: 'n' },
  ];
  return (
    <figure className="note-figure">
      <svg role="img" aria-labelledby="tl-title tl-desc" viewBox="0 0 640 110">
        <title id="tl-title">到达时刻与到达间隔</title>
        <desc id="tl-desc">时间轴上依次标出第 1、2、3、n−1、n 次事件发生的时刻 W，相邻两次之间的间隔记为 T。</desc>
        <defs>
          <marker id="tl-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </marker>
        </defs>
        <line x1="30" y1="70" x2="625" y2="70" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#tl-tip)" />
        <text x="628" y="92" fontSize="16" fontStyle="italic" fill="currentColor" textAnchor="end">t</text>
        {ticks.map(({ x, label, sub }) => (
          <g key={x}>
            <line x1={x} y1="62" x2={x} y2="78" stroke="currentColor" strokeWidth="1.3" />
            {x > 40 && <circle cx={x} cy="70" r="3.6" fill="currentColor" />}
            <text x={x} y="98" fontSize="15" textAnchor="middle" fill="var(--ink)" fontStyle="italic">{label}{sub && <tspan fontSize="11" dy="4">{sub}</tspan>}</text>
          </g>
        ))}
        <text x="400" y="74" fontSize="16" textAnchor="middle" fill="var(--ink)">· · ·</text>
        {gaps.map(({ a, b, label, sub }) => (
          <g key={a}>
            <path d={`M${a + 4} 50 Q${a + 4} 40 ${a + 14} 40 L${b - 14} 40 Q${b - 4} 40 ${b - 4} 50`} fill="none" stroke="currentColor" strokeWidth="1" />
            <text x={(a + b) / 2} y="30" fontSize="15" textAnchor="middle" fill="var(--ink)" fontStyle="italic">{label}<tspan fontSize="11" dy="4">{sub}</tspan></text>
          </g>
        ))}
      </svg>
      <figcaption>{m('W_n')}：第 {m('n')} 次事件发生的时刻（到达时间 / 等待时间）；{m('T_n=W_n-W_{n-1}')}：第 {m('n-1')} 次到第 {m('n')} 次之间隔了多久。</figcaption>
    </figure>
  );
}

export const poisson = {
  topics: [
    {
      id: 'counting-process',
      title: <>3.1 计数过程与两种增量</>,
      body: <>
        <Key>{m('N(t)')} 就是一个“计数器”：从 0 时刻开始，事件 A 每发生一次就加 1。{m('N(t)-N(s)')} 就是 {m('(s,t]')} 这段时间里发生了几次。</Key>
        <p><strong>定义 3.1（计数过程）</strong>：{m(t`\{N(t),t\ge0\}`)} 称为计数过程，如果 {m('N(t)')} 表示到时刻 {m('t')} 为止事件 A 发生的总次数，并且满足：</p>
        <ol className="method-steps">
          <li>{m(t`N(t)\ge0`)}；</li>
          <li>{m('N(t)')} 取整数；</li>
          <li>若 {m('s<t')}，则 {m(t`N(s)\le N(t)`)}（只增不减）；</li>
          <li>当 {m('s<t')} 时，{m('N(t)-N(s)')} 等于区间 {m('(s,t]')} 中事件 A 发生的次数。</li>
        </ol>
        <p>后面反复用到两个“增量”性质，先把它们分清楚：</p>
        <ul className="method-steps">
          <li><strong>独立增量</strong>：对 {m(t`t_1<t_2<\cdots<t_n`)}，各段次数 {m(t`N(t_2)-N(t_1),\ N(t_3)-N(t_2),\ \ldots,\ N(t_n)-N(t_{n-1})`)} 相互独立。<br />—— 说的是<em>不重叠的时间段互不影响</em>。</li>
          <li><strong>平稳增量</strong>：{m('(t,t+s]')} 内的次数 {m('N(t+s)-N(t)')} 的分布只与区间长度 {m('s')} 有关，与起点 {m('t')} 无关。<br />—— 说的是<em>只看时长，不看从几点开始</em>。</li>
        </ul>
        <p>两条都满足的过程称为<strong>独立平稳增量过程</strong>，泊松过程就是这样的计数过程。</p>
      </>,
    },
    {
      id: 'definition-one',
      title: <>3.1 泊松过程的定义一（定义 3.2）</>,
      body: <>
        <Key>任意一段长为 {m('t')} 的时间里，事件发生的次数都服从参数为 {m(t`\lambda t`)} 的泊松分布——这是最直接、做题最常用的定义。</Key>
        <p><strong>定义 3.2</strong>：计数过程 {m(t`\{X(t),t\ge0\}`)} 称为参数（强度）为 {m(t`\lambda>0`)} 的泊松过程，如果</p>
        <ol className="method-steps">
          <li>{m('X(0)=0')}；</li>
          <li>{m('X(t)')} 是独立增量过程；</li>
          <li>任一长度为 {m('t')} 的区间内事件发生的次数服从参数 {m(t`\lambda t`)} 的泊松分布，即对任意 {m(t`s,t\ge0`)}：</li>
        </ol>
        {d(t`P\{X(t+s)-X(s)=n\}=e^{-\lambda t}\frac{(\lambda t)^n}{n!},\quad n=0,1,2,\ldots`)}
        <p>复习一下泊松分布：{m(t`P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}`)}，均值和方差都等于参数。</p>
        <p>由定义可以直接读出三件事：</p>
        <ul className="method-steps">
          <li>条件 3 的概率只和区间长度 {m('t')} 有关、与起点 {m('s')} 无关，所以泊松过程<strong>自带平稳增量</strong>。</li>
          <li>{m(t`E[X(t)]=\lambda t`)}，所以 {m(t`\lambda=E[X(t)]/t`)}：<strong>{m(t`\lambda`)} 就是单位时间内事件的平均次数</strong>，称为强度或速率。</li>
          <li>典型例子：{m('(0,t]')} 内服务台接到的咨询电话数、到火车站售票处买票的旅客数。</li>
        </ul>
        <Note>课件说“条件 (3) 的检验很困难”，意思是：实际问题里很难直接验证“任意区间都服从泊松分布”。所以才有下面的定义二，它只要求检查“极短时间内”的规律，更容易从实际情况判断。</Note>
      </>,
    },
    {
      id: 'definition-two',
      title: <>3.1 泊松过程的定义二（定义 3.3）及等价性</>,
      body: <>
        <Key>在一个极短的时间 {m('h')} 内：发生 1 次的概率约为 {m(t`\lambda h`)}，发生 2 次及以上几乎不可能。只要这样，整体就一定是泊松分布。</Key>
        <p><strong>定义 3.3</strong>：计数过程 {m(t`\{X(t),t\ge0\}`)} 称为泊松过程，如果</p>
        <ol className="method-steps">
          <li>{m('X(0)=0')}；</li>
          <li>{m('X(t)')} 是平稳、独立增量过程；</li>
          <li>对很小的 {m('h')}，满足（{m(t`\lambda>0`)}）：</li>
        </ol>
        {d(t`\begin{aligned}
          P\{X(t+h)-X(t)=1\}&=\lambda h+o(h)\\
          P\{X(t+h)-X(t)\ge2\}&=o(h)
        \end{aligned}`)}
        <p>两式合起来推出 {m(t`P\{X(t+h)-X(t)=0\}=1-\lambda h+o(h)`)}。这里 {m('o(h)')} 指比 {m('h')} 更快趋于 0 的量（{m(t`o(h)/h\to0`)}）。条件 3 的含义是<strong>很小的时间间隔内最多只有一个事件发生</strong>。</p>

        <p><strong>定理：两种定义等价。</strong></p>
        <p><b>定义一 ⇒ 定义二</b>（只需验证条件 3）：由平稳性，{m('X(t+h)-X(t)')} 与 {m('X(h)')} 同分布，直接用泊松分布并对 {m(t`e^{-\lambda h}`)} 做泰勒展开：</p>
        {d(t`\begin{aligned}
          P\{X(h)=1\}&=\lambda h\,e^{-\lambda h}=\lambda h\,[1-\lambda h+o(h)]=\lambda h+o(h)\\
          P\{X(h)\ge2\}&=\sum_{n\ge2}e^{-\lambda h}\frac{(\lambda h)^n}{n!}=o(h)
        \end{aligned}`)}
        <p><b>定义二 ⇒ 定义一</b>（核心是列微分方程）：记 {m(t`P_n(t)=P\{X(t)=n\}`)}，把 {m('[0,t+h]')} 拆成 {m('[0,t]')} 和最后一小段 {m('(t,t+h]')}，两段独立。</p>
        <ol className="method-steps">
          <li><b>{m('n=0')}：</b>{m('t+h')} 时刻还是 0 次 ⇔ 前段 0 次且最后一小段 0 次：
            {d(t`P_0(t+h)=P_0(t)\,[1-\lambda h+o(h)]`)}
            移项除以 {m('h')}，令 {m(t`h\to0`)} 得 {m(t`P_0'(t)=-\lambda P_0(t)`)}。解得 {m(t`P_0(t)=Ce^{-\lambda t}`)}，由 {m('P_0(0)=1')} 得 {m(t`P_0(t)=e^{-\lambda t}`)}。
          </li>
          <li><b>{m(t`n\ge1`)}：</b>{m('t+h')} 时刻共 {m('n')} 次 ⇔ 前段 {m('n-j')} 次、最后一小段 {m('j')} 次（{m('j=0,1,\ldots,n')}）。{m(t`j\ge2`)} 的项合起来是 {m('o(h)')}，所以
            {d(t`\begin{aligned}
              P_n(t+h)&=P_n(t)P_0(h)+P_{n-1}(t)P_1(h)+o(h)\\
              &=(1-\lambda h)P_n(t)+\lambda h\,P_{n-1}(t)+o(h)
            \end{aligned}`)}
            同样令 {m(t`h\to0`)} 得递推方程 {m(t`P_n'(t)=-\lambda P_n(t)+\lambda P_{n-1}(t)`)}。
          </li>
          <li><b>化成好积分的形式：</b>两边乘 {m(t`e^{\lambda t}`)}，左边正好是乘积的导数：
            {d(t`\frac{d}{dt}\big[e^{\lambda t}P_n(t)\big]=\lambda e^{\lambda t}P_{n-1}(t)`)}
          </li>
          <li><b>{m('n=1')}：</b>右边 {m(t`=\lambda e^{\lambda t}e^{-\lambda t}=\lambda`)}，积分得 {m(t`P_1(t)=(\lambda t+C)e^{-\lambda t}`)}，由 {m('P_1(0)=0')} 得 {m(t`C=0`)}，{m(t`P_1(t)=\lambda te^{-\lambda t}`)}。</li>
          <li><b>数学归纳法：</b>设 {m(t`P_{n-1}(t)=e^{-\lambda t}\frac{(\lambda t)^{n-1}}{(n-1)!}`)}，代入右边得 {m(t`\lambda\frac{(\lambda t)^{n-1}}{(n-1)!}`)}，积分并用 {m('P_n(0)=0')} 得
            {d(t`P_n(t)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}`)}
          </li>
          <li><b>推广到任意区间：</b>由平稳增量，{m('X(t+s)-X(s)')} 与 {m('X(t)-X(0)')} 同分布，所以任何长为 {m('t')} 的区间都服从 {m(t`\text{Poisson}(\lambda t)`)}。</li>
        </ol>
      </>,
    },
    {
      id: 'moments',
      title: <>3.2 一、数字特征</>,
      body: <>
        <Key>均值 = 方差 = {m(t`\lambda\times`)}时长；协方差只取决于两个时刻“共同经历”的那一段 {m(t`\min(s,t)`)}。</Key>
        <p>设 {m(t`\{X(t),t\ge0\}`)} 是参数为 {m(t`\lambda`)} 的泊松过程，{m('s<t')}。课件用 {m(t`D[\cdot]`)} 表示方差、{m(t`B_X`)} 表示协方差函数、{m(t`R_X`)} 表示相关函数：</p>
        {d(t`\begin{gathered}
          E[X(t)-X(s)]=D[X(t)-X(s)]=\lambda(t-s)\\
          m_X(t)=E[X(t)]=\lambda t,\qquad \sigma_X^2(t)=D[X(t)]=\lambda t
        \end{gathered}`)}
        <p><b>相关函数怎么算（{m('s<t')}）</b>：技巧是把 {m('X(t)')} 拆成“到 {m('s')} 为止的部分 + 后面新增的部分”，后面那部分与 {m('X(s)')} 独立：</p>
        {d(t`\begin{aligned}
          R_X(s,t)&=E[X(s)X(t)]=E\big[X(s)\big(X(t)-X(s)+X(s)\big)\big]\\
          &=E[X(s)]\,E[X(t)-X(s)]+E[X(s)^2]\\
          &=\lambda s\cdot\lambda(t-s)+\big(\lambda s+(\lambda s)^2\big)\\
          &=\lambda s(\lambda t+1)
        \end{aligned}`)}
        <p>其中 {m(t`E[X(s)^2]=D[X(s)]+(E[X(s)])^2=\lambda s+(\lambda s)^2`)}。再减去均值乘积得协方差：</p>
        {d(t`\begin{gathered}
          B_X(s,t)=R_X(s,t)-m_X(s)m_X(t)=\lambda s(\lambda t+1)-\lambda s\cdot\lambda t=\lambda s\\[2pt]
          \text{一般地：}\quad B_X(s,t)=\lambda\min(s,t),\qquad R_X(s,t)=\lambda^2st+\lambda\min(s,t)
        \end{gathered}`)}
      </>,
    },
    {
      id: 'thinning',
      title: <>3.2 被记录的事件（分流）</>,
      body: <>
        <Key>从泊松流里每个事件独立地“以概率 {m('p')} 留下”，留下来的仍是泊松流，强度打折成 {m(t`\lambda p`)}。</Key>
        <p>事件 A 的发生构成强度为 {m(t`\lambda`)} 的泊松过程 {m(t`\{X(t)\}`)}。若每次事件发生时以概率 {m('p')} 被记录下来（与事件发生本身无关），以 {m('N(t)')} 表示到 {m('t')} 时刻被记录的总数，则 {m(t`\{N(t)\}`)} 是强度为 {m(t`\lambda p`)} 的泊松过程。</p>
        <p>课件给出的理由：</p>
        <ul className="method-steps">
          <li><b>独立增量</b>：事件发生与是否记录无关，{m('X(t)')} 独立增量，所以 {m('N(t)')} 也是。</li>
          <li><b>平稳增量</b>：{m('N(t+s)-N(s)')} 只依赖于 {m('X(t+s)-X(s)')} 和 {m('p')}，而前者只与 {m('t')} 有关，所以 {m('N(t)')} 也只与 {m('t')} 有关。</li>
        </ul>
        <p>分布上也可以直接验证：先按“总共发生了 {m('n')} 次”分情况（全概率公式），其中被记录 {m('k')} 次服从二项分布：</p>
        {d(t`P\{N(t)=k\}=\sum_{n\ge k}e^{-\lambda t}\frac{(\lambda t)^n}{n!}\binom nk p^k(1-p)^{n-k}=e^{-\lambda pt}\frac{(\lambda pt)^k}{k!}`)}
        <p>习题 3（商场顾客）第 (1) 问就是这个结论的应用。</p>
      </>,
    },
    {
      id: 'interarrival',
      title: <>3.2 二、到达间隔 T<sub>n</sub> 与指数分布</>,
      body: <>
        <Key>相邻两次事件之间的等待时间 {m('T_n')} 相互独立、都服从参数 {m(t`\lambda`)} 的指数分布，平均间隔 {m(t`1/\lambda`)}。</Key>
        <Timeline />
        <p><strong>定理 3.2</strong>：设 {m(t`\{X(t)\}`)} 是参数为 {m(t`\lambda`)} 的泊松过程，则间隔 {m(t`T_n\ (n=1,2,\ldots)`)} 相互独立，且都服从参数为 {m(t`\lambda`)}（均值为 {m(t`1/\lambda`)}）的指数分布：</p>
        {d(t`F_{T_n}(t)=\begin{cases}1-e^{-\lambda t},&t\ge0\\0,&t<0\end{cases}\qquad
          f_{T_n}(t)=\begin{cases}\lambda e^{-\lambda t},&t\ge0\\0,&t<0\end{cases}`)}
        <p><b>证明思路</b>：把“等得久”翻译成“这段时间里没有事件发生”。</p>
        <ol className="method-steps">
          <li><b>{m('n=1')}：</b>{m('\\{T_1>t\\}')} ⇔ {m('[0,t]')} 内没有事件 ⇔ {m('X(t)=0')}，所以 {m(t`P\{T_1>t\}=e^{-\lambda t}`)}，{m(t`F_{T_1}(t)=1-e^{-\lambda t}`)}。</li>
          <li><b>{m('n=2')}：</b>在 {m('T_1=s')} 的条件下，{m('\\{T_2>t\\}')} ⇔ {m('(s,s+t]')} 内没有事件。由独立增量，这与 {m('T_1=s')} 无关：
            {d(t`P\{T_2>t\mid T_1=s\}=P\{X(s+t)-X(s)=0\}=e^{-\lambda t}`)}
            结果不含 {m('s')}，说明 {m('T_2')} 与 {m('T_1')} 独立，且 {m(t`T_2\sim\text{Exp}(\lambda)`)}。</li>
          <li><b>任意 {m('n')}：</b>同理 {m(t`P\{T_n>t\mid T_1=s_1,\ldots,T_{n-1}=s_{n-1}\}=e^{-\lambda t}`)}。</li>
        </ol>
        <p><b>定理 3.2 的引申（泊松过程的又一个定义）</b>：反过来也成立——如果计数过程的到达间隔 {m(t`T_1,T_2,\ldots`)} 相互独立且同服从参数 {m(t`\lambda`)} 的指数分布，那么它就是参数为 {m(t`\lambda`)} 的泊松过程。这也给出了模拟泊松过程的方法：依次生成指数随机数作为间隔，累加起来就是一条样本路径。</p>

        <p><strong>指数分布 {m(t`\text{Exp}(\lambda)`)} 速查</strong>：</p>
        <dl className="distribution-list">
          <div><dt>密度</dt><dd><p>{m(t`f(x)=\lambda e^{-\lambda x},\ x\ge0`)}</p></dd></div>
          <div><dt>分布函数</dt><dd><p>{m(t`F(x)=1-e^{-\lambda x},\ x\ge0`)}（密度从 {m(t`-\infty`)} 积分到 {m('x')}）</p></dd></div>
          <div><dt>生存函数</dt><dd><p>{m(t`P(X>x)=1-F(x)=e^{-\lambda x}`)}（又叫可靠度，做题最常用）</p></dd></div>
          <div><dt>均值 / 方差</dt><dd><p>{m(t`E[X]=1/\lambda,\quad D[X]=1/\lambda^2`)}</p></dd></div>
          <div><dt>无记忆性</dt><dd><p>{m(t`P(X>s+t\mid X>s)=P(X>t)`)}：已经活过 {m('s')} 再活 {m('t')} 的概率，等于新的直接活过 {m('t')} 的概率。</p></dd></div>
        </dl>
        <p>无记忆性的证明：因为 {m(t`\{X>s+t\}\subset\{X>s\}`)}，分子的交集就是 {m(t`\{X>s+t\}`)}：</p>
        {d(t`P(X>s+t\mid X>s)=\frac{P(X>s+t)}{P(X>s)}=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}=e^{-\lambda t}=P(X>t)`)}
      </>,
    },
    {
      id: 'waiting-time',
      title: <>3.2 等待时间 W<sub>n</sub> 与伽玛分布</>,
      body: <>
        <Key>第 {m('n')} 次事件的时刻 {m(t`W_n=T_1+\cdots+T_n`)} 是 {m('n')} 个独立指数分布之和，服从伽玛分布 {m(t`\Gamma(n,\lambda)`)}。关键等价：{m(t`\{W_n\le t\}=\{X(t)\ge n\}`)}。</Key>
        <p><strong>定理 3.3</strong>：{m(t`W_n`)} 服从参数为 {m('n')} 与 {m(t`\lambda`)} 的 {m(t`\Gamma`)} 分布，密度为</p>
        {d(t`f_{W_n}(t)=\begin{cases}\lambda e^{-\lambda t}\dfrac{(\lambda t)^{n-1}}{(n-1)!},&t\ge0\\[4pt]0,&t<0\end{cases}`)}
        <p><b>证明</b>：“到时刻 {m('t')} 第 {m('n')} 次已经发生” 当且仅当 “到时刻 {m('t')} 至少发生了 {m('n')} 次”，所以</p>
        {d(t`F_{W_n}(t)=P\{W_n\le t\}=P\{X(t)\ge n\}=\sum_{j=n}^{\infty}e^{-\lambda t}\frac{(\lambda t)^j}{j!}`)}
        <p>对 {m('t')} 求导，每项用乘积法则得到两部分，相邻项正负抵消（课件称“前后交错项”），只剩第一项：</p>
        {d(t`\begin{aligned}
          f_{W_n}(t)&=-\sum_{j=n}^{\infty}\lambda e^{-\lambda t}\frac{(\lambda t)^j}{j!}+\sum_{j=n}^{\infty}\lambda e^{-\lambda t}\frac{(\lambda t)^{j-1}}{(j-1)!}\\
          &=\lambda e^{-\lambda t}\frac{(\lambda t)^{n-1}}{(n-1)!}
        \end{aligned}`)}
        <p>补充记忆：</p>
        <ul className="method-steps">
          <li>参数为 {m('n')}（正整数）与 {m(t`\lambda`)} 的 {m(t`\Gamma`)} 分布又称<strong>爱尔兰（Erlang）分布</strong>，就是 {m('n')} 个独立同指数分布变量之和的分布。</li>
          <li>{m(t`E[W_n]=n/\lambda,\quad D[W_n]=n/\lambda^2`)}（{m('n')} 个独立 {m(t`\text{Exp}(\lambda)`)} 的均值、方差相加）。</li>
          <li>特征函数：指数分布为 {m(t`\dfrac{\lambda}{\lambda-iu}`)}，独立和的特征函数相乘，所以 {m(t`\Gamma(n,\lambda)`)} 的特征函数为 {m(t`\left(\dfrac{\lambda}{\lambda-iu}\right)^{n}`)}。</li>
          <li>伽玛函数 {m(t`\Gamma(\alpha)=\int_0^\infty x^{\alpha-1}e^{-x}\,dx`)}，{m(t`\Gamma(\alpha+1)=\alpha\Gamma(\alpha)`)}，{m(t`\Gamma(n)=(n-1)!`)}。</li>
        </ul>
        <Note>课件用字母 {m('t')} 当矩母函数的自变量（写成 {m(t`\frac{\lambda}{\lambda-t}`)}），容易和时间 {m('t')} 混淆，这里改用 {m('u')}。</Note>
      </>,
    },
    {
      id: 'conditional-arrival',
      title: <>3.2 三、到达时间的条件分布</>,
      body: <>
        <Key>已知 {m('[0,t]')} 内恰好发生了 {m('n')} 次，这 {m('n')} 个时刻就像在 {m('(0,t)')} 上独立均匀地撒 {m('n')} 个点再排序——和 {m(t`\lambda`)} 无关。</Key>
        <p><b>先看 {m('n=1')}</b>：已知 {m('X(t)=1')}，求 {m('W_1')} 的条件分布。对 {m(t`0\le s<t`)}，“唯一的那次发生在 {m('s')} 之前”等价于“{m('[0,s]')} 内 1 次且 {m('(s,t]')} 内 0 次”，两段独立：</p>
        {d(t`\begin{aligned}
          P\{W_1\le s\mid X(t)=1\}&=\frac{P\{X(s)=1,\ X(t)-X(s)=0\}}{P\{X(t)=1\}}\\
          &=\frac{\lambda s\,e^{-\lambda s}\cdot e^{-\lambda(t-s)}}{\lambda t\,e^{-\lambda t}}=\frac{s}{t}
        \end{aligned}`)}
        <p>再补上 {m('s<0')} 时为 0、{m(t`s\ge t`)} 时为 1，得到</p>
        {d(t`F_{W_1\mid X(t)=1}(s)=\begin{cases}0,&s<0\\ s/t,&0\le s<t\\ 1,&s\ge t\end{cases}\qquad
          f_{W_1\mid X(t)=1}(s)=\begin{cases}1/t,&0<s<t\\0,&\text{其他}\end{cases}`)}
        <p>即 {m(t`W_1\mid X(t)=1\sim U(0,t)`)}：<strong>唯一的那次事件在 {m('[0,t]')} 内的哪个时刻发生是完全均匀的</strong>。</p>
        <p><strong>定理 3.4（一般 {m('n')}）</strong>：已知 {m('X(t)=n')}，到达时间 {m(t`W_1<W_2<\cdots<W_n`)} 的条件联合密度为</p>
        {d(t`f(t_1,t_2,\ldots,t_n)=\begin{cases}\dfrac{n!}{t^n},&0<t_1<t_2<\cdots<t_n<t\\[4pt]0,&\text{其他}\end{cases}`)}
        <p><b>理解</b>：{m('n')} 个独立 {m('U(0,t)')} 的联合密度是 {m(t`1/t^n`)}；排序后有 {m('n!')} 种原始顺序对应同一个结果，所以乘 {m('n!')}。证明思路：让每个 {m('W_i')} 落在小区间 {m(t`(t_i,t_i+h_i)`)} 里，其余间隙都没有事件，用独立增量把各段概率相乘，再除以 {m(t`P\{X(t)=n\}`)} 并令 {m(t`h_i\to0`)}。</p>
        <Note>只有 {m('n=1')} 时 {m('W_1')} 才是均匀分布；{m(t`n\ge2`)} 时 {m('W_1')} 是 {m('n')} 个均匀点中的最小值，偏向左端。常用推论（课件未单列）：已知 {m('X(t)=n')}，{m('0<s<t')}，则 {m(t`X(s)\mid X(t)=n\sim B(n,\,s/t)`)}。</Note>
      </>,
    },
    {
      id: 'nonhomogeneous',
      title: <>3.3 非齐次泊松过程</>,
      body: <>
        <Key>强度不再是常数 {m(t`\lambda`)}，而是随时间变化的 {m(t`\lambda(t)`)}。做题时把所有 {m(t`\lambda t`)} 换成 {m(t`m_X(t)=\int_0^t\lambda(s)\,ds`)}（“强度曲线下的面积”）即可。</Key>
        <p><strong>定义 3.4</strong>：计数过程 {m(t`\{X(t),t\ge0\}`)} 称为具有跳跃强度函数 {m(t`\lambda(t)`)} 的非齐次泊松过程，如果</p>
        <ol className="method-steps">
          <li>{m('X(0)=0')}；</li>
          <li>{m('X(t)')} 是独立增量过程；</li>
          <li>{m(t`P\{X(t+h)-X(t)=1\}=\lambda(t)h+o(h)`)}，{m(t`P\{X(t+h)-X(t)\ge2\}=o(h)`)}。</li>
        </ol>
        <p>和定义 3.3 对比：<strong>去掉了“平稳增量”</strong>，并把 {m(t`\lambda h`)} 换成了 {m(t`\lambda(t)h`)}。因为早晚高峰之类的强度随时间变化，同样长度的区间在不同时刻发生次数的分布不同，所以不具备平稳增量，用齐次泊松过程描述不合适。</p>
        <p>称 {m(t`m_X(t)=\int_0^t\lambda(s)\,ds`)} 为非齐次泊松过程的<strong>均值函数</strong>。</p>
        <p><b>等价定义</b>：{m('N(0)=0')}、独立增量，且对任意 {m(t`t,s\ge0`)}，{m('N(t+s)-N(t)')} 服从参数为 {m(t`m(t+s)-m(t)=\int_t^{t+s}\lambda(u)\,du`)} 的泊松分布。</p>
        <p><strong>定理 3.5</strong>（做题直接用）：</p>
        {d(t`\begin{gathered}
          P\{X(t+s)-X(t)=n\}=\frac{[m_X(t+s)-m_X(t)]^n}{n!}\exp\{-[m_X(t+s)-m_X(t)]\}\\[4pt]
          P\{X(t)=n\}=\frac{[m_X(t)]^n}{n!}\exp\{-m_X(t)\},\quad n\ge0
        \end{gathered}`)}
        <p>由于泊松分布期望等于方差：{m(t`E[X(t)]=D[X(t)]=m_X(t)`)}；某段 {m('[a,b]')} 的平均次数就是 {m(t`m_X(b)-m_X(a)=\int_a^b\lambda(s)\,ds`)}。</p>
      </>,
    },
    {
      id: 'compound',
      title: <>3.4 复合泊松过程</>,
      body: <>
        <Key>泊松过程数“来了几次”，复合泊松过程算“每次带来的量加起来一共多少”。均值 = 平均次数 × 平均每次的量；方差要用 {m(t`E[Y^2]`)}，不是 {m(t`D[Y]`)}。</Key>
        <p><strong>定义 3.5</strong>：设 {m(t`\{N(t),t\ge0\}`)} 是强度为 {m(t`\lambda`)} 的泊松过程，{m(t`\{Y_k\}`)} 是一列独立同分布随机变量，且与 {m(t`\{N(t)\}`)} 独立，令</p>
        {d(t`X(t)=\sum_{k=1}^{N(t)}Y_k,\quad t\ge0`)}
        <p>则称 {m(t`\{X(t)\}`)} 为复合泊松过程。</p>
        <p><b>例子</b>：</p>
        <ul className="method-steps">
          <li><b>商店营业额</b>：{m('N(t)')} 是 {m('[0,t]')} 内来店顾客数，{m('Y_k')} 是第 {m('k')} 个顾客的花费。</li>
          <li><b>保险赔付</b>：索赔次数服从泊松过程，每次赔付额 {m('Y_i')} 独立同分布且与索赔时刻无关，{m('X(t)')} 是 {m('[0,t]')} 内需赔付的总金额。</li>
          <li><b>成批到达</b>：顾客到达时刻 {m(t`S_1,S_2,\ldots`)} 构成泊松过程，每个时刻同时到达 {m('Y_n')} 人，{m('[0,t]')} 内到达总人数是复合泊松过程。</li>
        </ul>
        <p><b>复合泊松过程一定是计数过程吗？</b>不一定。{m('Y_k')} 可以是小数、负数，{m('X(t)')} 未必取整数、未必单调。</p>
        <Note>课件说“当 {m(t`Y_i=c`)}（常数）时可化为泊松过程”。更准确地说，此时 {m(t`X(t)=cN(t)`)}，是泊松过程的 {m('c')} 倍；只有 {m('c=1')} 时才恰好是泊松过程。</Note>
        <p><strong>定理 3.6</strong>：设 {m('X(t)')} 是复合泊松过程（{m(t`\lambda`)} 为 {m('N(t)')} 的强度），则</p>
        <ol className="method-steps">
          <li>{m(t`\{X(t)\}`)} 是独立增量过程；</li>
          <li>特征函数 {m(t`g_{X(t)}(u)=\exp\{\lambda t[g_Y(u)-1]\}`)}，其中 {m(t`g_Y(u)`)} 是 {m('Y_1')} 的特征函数；</li>
          <li>若 {m(t`E[Y_1^2]<\infty`)}，则 {m(t`E[X(t)]=\lambda t\,E[Y_1]`)}，{m(t`D[X(t)]=\lambda t\,E[Y_1^2]`)}。</li>
        </ol>
        <p><b>证明要点</b>：</p>
        <ul className="method-steps">
          <li><b>(1) 独立增量</b>：{m(t`X(t_k)-X(t_{k-1})=\sum_{i=N(t_{k-1})+1}^{N(t_k)}Y_i`)}，不重叠区间用到的是不同编号的 {m('Y_i')}，而 {m('Y_i')} 互相独立、{m('N(t)')} 又是独立增量，所以各段增量独立。</li>
          <li><b>(2) 特征函数</b>：先固定 {m('N(t)=n')}，再用全期望公式 {m(t`E[\,\cdot\,]=E\{E[\,\cdot\mid N(t)]\}`)}：
            {d(t`\begin{aligned}
              g_{X(t)}(u)&=\sum_{n=0}^\infty E\Big[e^{iu\sum_{k=1}^nY_k}\Big]P\{N(t)=n\}
              =\sum_{n=0}^\infty [g_Y(u)]^n e^{-\lambda t}\frac{(\lambda t)^n}{n!}\\
              &=e^{-\lambda t}e^{\lambda t\,g_Y(u)}=\exp\{\lambda t[g_Y(u)-1]\}
            \end{aligned}`)}
            （若 {m(t`Y\equiv1`)}，{m(t`g_Y(u)=e^{iu}`)}，就回到泊松过程的特征函数 {m(t`\exp\{\lambda t(e^{iu}-1)\}`)}。）
          </li>
          <li><b>(3) 均值方差</b>：利用特征函数性质 {m(t`g^{(k)}(0)=i^kE[X^k]`)}，对 (2) 求一、二阶导并令 {m('u=0')}：
            {d(t`E[X(t)]=\lambda tE[Y_1],\qquad E[X(t)^2]=\lambda tE[Y_1^2]+(\lambda t)^2(E[Y_1])^2`)}
            所以 {m(t`D[X(t)]=E[X(t)^2]-(E[X(t)])^2=\lambda t\,E[Y_1^2]`)}。
          </li>
        </ul>
        <Note>方差里是<strong>二阶原点矩</strong> {m(t`E[Y_1^2]=D[Y_1]+(E[Y_1])^2`)}，不是 {m(t`D[Y_1]`)}。直觉：总量的波动既来自“每次的量不一样”，也来自“次数本身是随机的”。</Note>
      </>,
    },
  ],
  exercises: [
    {
      id: 'ticket-office',
      title: <>例题 1 · 售票处的乘客</>,
      question: <p>某火车售票处从早上 8:00 开始连续售票，乘客以 10 人/小时的平均速率到达（泊松过程）。(1) 9:00–10:00 这 1 小时内最多有 5 名乘客来购票的概率？(2) 10:00–11:00 没有人来买票的概率？</p>,
      solution: <>
        <p>令 8:00 为 0 时刻，则 9:00、10:00、11:00 分别为 1、2、3 时刻，{m(t`\lambda=10`)}，每段时长 {m('t=1')}。</p>
        {d(t`P\{N(2)-N(1)\le5\}=\sum_{k=0}^{5}e^{-10}\frac{10^k}{k!}\approx0.0671`)}
        {d(t`P\{N(3)-N(2)=0\}=e^{-10}\frac{10^0}{0!}=e^{-10}\approx4.54\times10^{-5}`)}
        <p>关键：只看区间长度，不看从几点开始（平稳增量）。</p>
      </>,
    },
    {
      id: 'insurance-mean',
      title: <>习题 1 · 一年的平均赔偿额</>,
      question: <p>{m('(0,t]')} 内保险公司接到索赔的次数 {m('N(t)')} 可用泊松过程近似。每月平均接到索赔 4 次，每次赔付都是 {m('M')}。一年（12 个月）中平均要付出多少赔偿金？</p>,
      solution: <>
        <p>以“月”为时间单位，{m(t`\lambda=E[N(t)]/t=4`)}。由 {m(t`E[N(t)-N(s)]=\lambda(t-s)`)}：</p>
        {d(t`E[N(12)-N(0)]\cdot M=\lambda\cdot12\cdot M=4\times12\times M=48M`)}
      </>,
    },
    {
      id: 'single-server',
      title: <>习题 2 · 一名服务员，到中午离开几人</>,
      question: <p>从早上 8:00 开始有无穷多的人排队等候服务，只有一名服务员，每人的服务时间独立且服从均值 20 分钟的指数分布。到中午 12:00 平均有多少人已经离去？已有 9 个人接受完服务的概率是多少？</p>,
      solution: <>
        <p><b>为什么是泊松过程</b>：队伍无穷长，服务员永远不会空闲，所以相邻两次“离去”的间隔就是服务时间，独立同指数分布。由定理 3.2 的引申，离去人数构成泊松过程。</p>
        <p>以小时为单位：{m(t`E(T)=1/\lambda=1/3`)} 小时，所以 {m(t`\lambda=3`)}；8:00 到 12:00 为 {m('t=4')}。</p>
        {d(t`E[X(4)-X(0)]=\lambda t=12`)}
        {d(t`P\{X(4)-X(0)=9\}=e^{-12}\frac{12^9}{9!}\approx0.0874`)}
      </>,
    },
    {
      id: 'memoryless-device',
      title: <>例题 2 · 已工作 500 小时的设备</>,
      question: <p>某设备寿命服从指数分布，平均寿命 1000 小时，即 {m(t`E(X)=1/\lambda=1000`)}。已知设备已经正常工作了 500 小时，求它再坚持 1000 小时不坏的概率。</p>,
      solution: <>
        <p>因为 {m(t`P(X>x)=1-F(x)=e^{-\lambda x}`)}，由无记忆性：</p>
        {d(t`P(X>500+1000\mid X>500)=P(X>1000)=e^{-\lambda\cdot1000}=e^{-1}\approx0.368`)}
        <p>和一台全新设备撑过 1000 小时的概率相同——已经用了多久不影响剩余寿命。</p>
      </>,
    },
    {
      id: 'race-between-processes',
      title: <>例 3.6 · 两个泊松过程谁先到</>,
      question: <p>{m(t`\{X_1(t)\}`)} 和 {m(t`\{X_2(t)\}`)} 是两个相互独立的泊松过程，强度分别为 {m(t`\lambda_1,\lambda_2`)}。记 {m(t`W_k^{(1)}`)} 为过程 1 的第 {m('k')} 次到达时间，{m(t`W_1^{(2)}`)} 为过程 2 的第 1 次到达时间，求 {m(t`P\{W_k^{(1)}<W_1^{(2)}\}`)}。</p>,
      solution: <>
        <p>设 {m(t`W_k^{(1)}=x`)}，{m(t`W_1^{(2)}=y`)}。由定理 3.3 与定理 3.2：</p>
        {d(t`f_{W_k^{(1)}}(x)=\lambda_1e^{-\lambda_1x}\frac{(\lambda_1x)^{k-1}}{(k-1)!},\qquad f_{W_1^{(2)}}(y)=\lambda_2e^{-\lambda_2y}\quad(x,y\ge0)`)}
        <p>两过程独立，联合密度是乘积；所求概率是在区域 {m(t`D=\{y>x\}`)} 上积分，先对 {m('y')} 积分（{m(t`\int_x^\infty\lambda_2e^{-\lambda_2y}dy=e^{-\lambda_2x}`)}）：</p>
        {d(t`\begin{aligned}
          P\{W_k^{(1)}<W_1^{(2)}\}&=\int_0^\infty\lambda_1e^{-\lambda_1x}\frac{(\lambda_1x)^{k-1}}{(k-1)!}\,e^{-\lambda_2x}\,dx\\
          &=\frac{\lambda_1^k}{(k-1)!}\int_0^\infty x^{k-1}e^{-(\lambda_1+\lambda_2)x}dx
          =\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k
        \end{aligned}`)}
        <p>最后一步用了 {m(t`\int_0^\infty x^{k-1}e^{-ax}dx=\frac{(k-1)!}{a^k}`)}（伽玛函数）。</p>
        <p><b>直观理解</b>：把两个过程合在一起看，每次到达来自过程 1 的概率都是 {m(t`\frac{\lambda_1}{\lambda_1+\lambda_2}`)}，且各次独立；“过程 1 先到 {m('k')} 次”就是“前 {m('k')} 次全来自过程 1”。</p>
      </>,
    },
    {
      id: 'periodic-rate',
      title: <>例 3.8 · 周期变化的强度</>,
      question: <p>{m(t`\{X(t)\}`)} 是跳跃强度为 {m(t`\lambda(t)=\frac12(1+\cos\omega t)`)} 的非齐次泊松过程（{m(t`\omega\ne0`)}），求 {m('E[X(t)]')} 和 {m('D[X(t)]')}。</p>,
      solution: <>
        <p>泊松分布的期望等于方差，都等于均值函数：</p>
        {d(t`E[X(t)]=D[X(t)]=m_X(t)=\int_0^t\frac12(1+\cos\omega s)\,ds=\frac12\left(t+\frac1\omega\sin\omega t\right)`)}
      </>,
    },
    {
      id: 'bus-passengers',
      title: <>例 3.9 · 公交车站一天的客流</>,
      question: <p>某路公交车从早 5 时到晚 9 时发车。5 时乘客到达率为 200 人/小时；5–8 时线性增加，8 时达到 1400 人/小时；8–18 时保持不变；18–21 时线性下降，21 时为 200 人/小时。不重叠区间内乘客数相互独立。求 12–14 时来站乘车人数的数学期望，以及这段时间恰有 2000 人乘车的概率。</p>,
      solution: <>
        <p>令 5 时为 {m('t=0')}，21 时为 {m('t=16')}。按“线性”写出强度函数（5–8 时每小时增加 {m(t`(1400-200)/3=400`)}）：</p>
        {d(t`\lambda(t)=\begin{cases}200+400t,&0\le t\le3\\1400,&3<t\le13\\1400-400(t-13),&13<t\le16\end{cases}`)}
        <p>12–14 时对应 {m(t`t\in[7,9]`)}，在常数段里：</p>
        {d(t`E[X(9)-X(7)]=m_X(9)-m_X(7)=\int_7^9\lambda(s)\,ds=\int_7^9 1400\,ds=2800`)}
        {d(t`P\{X(9)-X(7)=2000\}=e^{-2800}\frac{2800^{2000}}{2000!}`)}
        <p>（这个概率极小，因为 2000 远低于均值 2800。）</p>
      </>,
    },
    {
      id: 'device-repair',
      title: <>例题 3 · 十年只修一次</>,
      question: <p>某设备使用期限为 10 年，前 5 年平均 2.5 年需要维修一次，后 5 年平均 2 年需维修一次。求它在使用期内只维修过一次的概率。</p>,
      solution: <>
        <p>“平均 2.5 年一次”即强度为每年 {m(t`1/2.5`)} 次。用非齐次泊松过程考虑：</p>
        {d(t`\lambda(t)=\begin{cases}\dfrac1{2.5},&0\le t\le5\\[4pt]\dfrac12,&5<t\le10\end{cases}\qquad
          m(10)=\int_0^5\frac1{2.5}dt+\int_5^{10}\frac12dt=2+2.5=4.5`)}
        {d(t`P\{N(10)-N(0)=1\}=e^{-4.5}\frac{4.5^1}{1!}=\frac92e^{-9/2}\approx0.0500`)}
      </>,
    },
    {
      id: 'server-failures',
      title: <>例题 4 · 服务器五年恰好坏三次</>,
      question: <p>某型号服务器使用期限为 5 年，故障率随时间变化：前 2 年平均每年 0.8 次故障，接下来 2 年平均每年 1.2 次，最后 1 年平均每年 1.5 次。求使用期内恰好发生 3 次故障的概率。</p>,
      solution: <>
        <ol className="method-steps">
          <li><b>强度函数</b>：{m(t`\lambda(t)=0.8\ (0\le t<2)`)}，{m(t`1.2\ (2\le t<4)`)}，{m(t`1.5\ (4\le t\le5)`)}。</li>
          <li><b>累积故障率</b>（逐段累加面积）：{m(t`m(2)=1.6`)}，{m(t`m(4)=1.6+1.2\times2=4`)}，{m(t`m(5)=4+1.5=5.5`)}。</li>
          <li><b>恰好 3 次</b>：</li>
        </ol>
        {d(t`P\{N(5)=3\}=\frac{[m(5)]^3}{3!}e^{-m(5)}=\frac{5.5^3}{3!}e^{-5.5}\approx0.1133`)}
      </>,
    },
    {
      id: 'mall-customers',
      title: <>习题 3 · 商场一天的顾客与消费</>,
      question: <p>顾客以每分钟 6 人的平均速率进入商场（泊松过程），顾客之间互不相关，与消费无关。(1) 每位顾客买东西的概率为 0.9，求一天营业 12 小时买东西的顾客数的均值；(2) 每位顾客消费额 {m(t`Z_i`)} 独立且服从 {m(t`N(100,16)`)}，求 12 小时总消费额的均值。</p>,
      solution: <>
        <p>{m(t`\lambda=6`)} 人/分钟，{m(t`t=12\times60=720`)} 分钟，所以总顾客数均值 {m(t`E[N]=\lambda t=4320`)}。</p>
        <p><b>(1)</b> 令 {m(t`Y_i\sim B(1,0.9)`)}（买 = 1，不买 = 0），买东西的人数 {m(t`M=\sum_{i=1}^{N(t)}Y_i`)} 是复合泊松过程：</p>
        {d(t`E[M]=\lambda t\,E[Y_i]=4320\times0.9=3888`)}
        <p>也可以用分流结论：买东西的顾客构成强度 {m(t`6\times0.9=5.4`)} 的泊松过程，{m(t`5.4\times720=3888`)}，结果一致。</p>
        <p><b>(2)</b> {m(t`E[Z_i]=100`)}，总消费 {m(t`S=\sum_{i=1}^{N(t)}Z_i`)}：</p>
        {d(t`E[S]=\lambda t\,E[Z_i]=4320\times100=432000`)}
      </>,
    },
  ],
};
