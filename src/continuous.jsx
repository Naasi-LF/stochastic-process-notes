import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

function BirthDeathDiagram() {
  const nodes = [
    { x: 40, label: '0' },
    { x: 130, label: '1' },
    { x: 220, label: '2' },
    { x: 420, label: 'n−1' },
    { x: 520, label: 'n' },
  ];
  const links = [
    { a: 40, b: 130, up: ['λ', '0'], down: ['μ', '1'] },
    { a: 130, b: 220, up: ['λ', '1'], down: ['μ', '2'] },
    { a: 420, b: 520, up: ['λ', 'n−1'], down: ['μ', 'n'] },
  ];
  const tails = [
    { a: 220, up: ['λ', '2'], down: ['μ', '3'], right: true },
    { a: 420, up: ['λ', 'n−2'], down: ['μ', 'n−1'], right: false },
    { a: 520, up: ['λ', 'n'], down: ['μ', 'n+1'], right: true },
  ];
  const label = ([s, sub], x, y) => (
    <text x={x} y={y} fontSize="15" textAnchor="middle" fill="var(--ink)" fontStyle="italic">{s}<tspan fontSize="10.5" dy="4">{sub}</tspan></text>
  );
  return (
    <figure className="note-figure">
      <svg role="img" aria-labelledby="bd-title bd-desc" viewBox="0 0 600 130">
        <title id="bd-title">生灭过程的状态转移图</title>
        <desc id="bd-desc">状态 0, 1, 2, …, n 排成一行。状态 n 以出生率 λn 跳到 n+1，以死亡率 μn 跳到 n−1。</desc>
        <defs>
          <marker id="bd-tip" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </marker>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#bd-tip)">
          {links.map(({ a, b }) => <g key={a}>
            <path d={`M${a + 14} 54 Q${(a + b) / 2} 28 ${b - 14} 54`} />
            <path d={`M${b - 14} 76 Q${(a + b) / 2} 102 ${a + 14} 76`} />
          </g>)}
          {tails.map(({ a, right }) => right
            ? <g key={'t' + a}><path d={`M${a + 14} 54 Q${a + 38} 32 ${a + 58} 42`} /><path d={`M${a + 58} 88 Q${a + 38} 98 ${a + 14} 76`} /></g>
            : <g key={'t' + a}><path d={`M${a - 58} 42 Q${a - 38} 32 ${a - 14} 54`} /><path d={`M${a - 14} 76 Q${a - 38} 98 ${a - 58} 88`} /></g>)}
        </g>
        {links.map(({ a, b, up, down }) => <g key={'l' + a}>{label(up, (a + b) / 2, 26)}{label(down, (a + b) / 2, 120)}</g>)}
        {tails.map(({ a, up, down, right }) => <g key={'tl' + a}>{label(up, right ? a + 44 : a - 44, 24)}{label(down, right ? a + 44 : a - 44, 120)}</g>)}
        <g fill="var(--paper)" stroke="currentColor" strokeWidth="1.25">
          {nodes.map(({ x }) => <circle key={x} cx={x} cy="65" r="16" />)}
        </g>
        {nodes.map(({ x, label: l }) => <text key={'n' + x} x={x} y="70" fontSize={l.length > 1 ? 12 : 15} textAnchor="middle" fill="var(--ink)">{l}</text>)}
        <text x="320" y="70" fontSize="16" textAnchor="middle" fill="var(--ink)">· · ·</text>
        <text x="590" y="70" fontSize="16" textAnchor="end" fill="var(--ink)">· · ·</text>
      </svg>
      <figcaption>向右的箭头是“出生”（{m(t`n\to n+1`)}，速率 {m(t`\lambda_n`)}），向左的箭头是“死亡”（{m(t`n\to n-1`)}，速率 {m(t`\mu_n`)}）。只能跳到相邻状态。</figcaption>
    </figure>
  );
}

export const continuous = {
  topics: [
    {
      id: 'definition',
      title: '5.1 定义与转移概率',
      body: <>
        <Key>和离散的马尔可夫链一样“只看现在”，区别是时间连续：不再说“走 {m('n')} 步”，而说“经过时间 {m('t')}”，转移概率变成 {m('t')} 的函数 {m(t`p_{ij}(t)`)}。</Key>
        <p><strong>定义 5.1</strong>：随机过程 {m(t`\{X(t),t\ge0\}`)}，状态空间 {m(t`I=\{0,1,2,\ldots\}`)}。若对任意 {m(t`0\le t_1<t_2<\cdots<t_{n+1}`)} 及非负整数 {m(t`i_1,\ldots,i_{n+1}`)}，有</p>
        {d(t`P\{X(t_{n+1})=i_{n+1}\mid X(t_1)=i_1,\ldots,X(t_n)=i_n\}=P\{X(t_{n+1})=i_{n+1}\mid X(t_n)=i_n\}`)}
        <p>则称 {m(t`\{X(t)\}`)} 为<strong>连续时间马尔可夫链</strong>。</p>
        <p><b>转移概率</b>：在 {m('s')} 时刻处于 {m('i')}，经过时间 {m('t')} 后到 {m('j')} 的概率 {m(t`p_{ij}(s,t)=P\{X(s+t)=j\mid X(s)=i\}`)}。</p>
        <p><strong>定义 5.2</strong>：若 {m(t`p_{ij}(s,t)=p_{ij}(t)`)}，即与起始时刻 {m('s')} 无关、只与时间间隔 {m('t')} 有关，称为<strong>齐次</strong>的。转移概率矩阵记为 {m(t`P(t)=(p_{ij}(t))`)}，{m(t`i,j\in I,\ t\ge0`)}。下面都只讨论齐次的情形。</p>
      </>,
    },
    {
      id: 'holding-time',
      title: '5.1 在一个状态停留的时间服从指数分布',
      body: <>
        <Key>链在状态 {m('i')} 待多久才跳走，这段时间 {m(t`\tau_i`)} 没有记忆，所以一定服从指数分布。连续时间马尔可夫链的样子就是：在 {m('i')} 停留一段指数时间 → 跳到别的状态 → 再停留一段指数时间 → …</Key>
        <p>设 {m(t`\tau_i`)} 为过程在转移之前停留在状态 {m('i')} 的时间，则对 {m(t`s,t\ge0`)}：</p>
        <ol className="method-steps">
          <li>{m(t`P\{\tau_i>s+t\mid\tau_i>s\}=P\{\tau_i>t\}`)}（无记忆性）；</li>
          <li>{m(t`\tau_i`)} 服从指数分布。</li>
        </ol>
        <p><b>(1) 的证明</b>：{m(t`\{\tau_i>s\}`)} 就是“{m('[0,s]')} 内一直在 {m('i')}”。于是</p>
        {d(t`\begin{aligned}
          P\{\tau_i>s+t\mid\tau_i>s\}&=P\{X(v)=i,\ s<v\le s+t\mid X(u)=i,\ 0\le u\le s\}\\
          &=P\{X(v)=i,\ s<v\le s+t\mid X(s)=i\}\qquad(\text{马尔可夫性})\\
          &=P\{X(u)=i,\ 0<u\le t\mid X(0)=i\}=P\{\tau_i>t\}\qquad(\text{齐次性})
        \end{aligned}`)}
        <p><b>(2) 的证明</b>：记生存函数 {m(t`G(x)=P\{\tau_i>x\}`)}。由 (1) 和 {m(t`\{\tau_i>s+t\}\subset\{\tau_i>s\}`)}，得 {m(t`G(s+t)=G(s)G(t)`)}。满足这个函数方程的（单调、右连续）函数只能是 {m(t`G(x)=e^{-\lambda x}`)}，所以</p>
        {d(t`F_{\tau_i}(x)=1-e^{-\lambda_ix},\quad x\ge0`)}
        <p>两种极端情况：</p>
        <ul className="method-steps">
          <li>{m(t`\lambda_i=\infty`)}：{m(t`P\{\tau_i>x\}=0`)}，一进入就立刻离开，称 {m('i')} 为<strong>瞬时状态</strong>；</li>
          <li>{m(t`\lambda_i=0`)}：{m(t`P\{\tau_i>x\}=1`)}，进入后永远不离开，称 {m('i')} 为<strong>吸收状态</strong>。</li>
        </ul>
      </>,
    },
    {
      id: 'transition-properties',
      title: '5.1 转移概率的性质与 C-K 方程',
      body: <>
        <Key>离散链的结论几乎原样搬过来：行和为 1，C-K 方程从 {m(t`P^{(m+n)}=P^{(m)}P^{(n)}`)} 变成 {m(t`P(t+s)=P(t)P(s)`)}。</Key>
        <p><strong>定理 5.1</strong>：齐次马尔可夫过程的转移概率满足</p>
        {d(t`\text{(1) }p_{ij}(t)\ge0;\qquad\text{(2) }\sum_{j\in I}p_{ij}(t)=1;\qquad\text{(3) }p_{ij}(t+s)=\sum_{k\in I}p_{ik}(t)\,p_{kj}(s)`)}
        <p>(3) 是连续时间的<strong>C-K 方程</strong>。证明与离散时完全一样：按 {m('t')} 时刻所在状态 {m('k')} 用全概率公式，再用马尔可夫性删去 {m('X(0)=i')}：</p>
        {d(t`p_{ij}(t+s)=\sum_{k}P\{X(t+s)=j\mid X(t)=k\}\,P\{X(t)=k\mid X(0)=i\}=\sum_k p_{ik}(t)\,p_{kj}(s)`)}
        <p>另外一般假定转移概率满足<strong>正则性条件</strong>（时间间隔趋于 0 时，“来不及跳”）：</p>
        {d(t`\lim_{t\to0}p_{ij}(t)=\begin{cases}1,&i=j\\0,&i\ne j\end{cases}`)}
        <p><b>离散与连续对照</b>：</p>
        <dl className="distribution-list">
          <div><dt>初始条件</dt><dd><p>离散：{m(t`p_{ij}^{(0)}=\delta_{ij}`)}；连续：{m(t`\lim_{t\to0}p_{ij}(t)=\delta_{ij}`)}（正则性）</p></dd></div>
          <div><dt>概率性质</dt><dd><p>离散：{m(t`p_{ij}^{(n)}\ge0,\ \sum_jp_{ij}^{(n)}=1`)}；连续：{m(t`p_{ij}(t)\ge0,\ \sum_jp_{ij}(t)=1`)}</p></dd></div>
          <div><dt>C-K 方程</dt><dd><p>离散：{m(t`p_{ij}^{(n)}=\sum_kp_{ik}^{(l)}p_{kj}^{(n-l)}`)}；连续：{m(t`p_{ij}(t+s)=\sum_kp_{ik}(t)p_{kj}(s)`)}</p></dd></div>
        </dl>
      </>,
    },
    {
      id: 'absolute-distribution',
      title: '5.1 初始分布与绝对分布',
      body: <>
        <Key>某时刻 {m('t')} 处在 {m('j')} 的（无条件）概率 = 对所有起点 {m('i')} 加权求和：{m(t`p_j(t)=\sum_ip_i\,p_{ij}(t)`)}，矩阵形式 {m(t`\boldsymbol p(t)=\boldsymbol p(0)P(t)`)}。</Key>
        <p><strong>定义 5.3</strong>：对任意 {m(t`t\ge0`)}，称</p>
        <ul className="method-steps">
          <li>{m(t`p_j=p_j(0)=P\{X(0)=j\}`)} 为<strong>初始概率</strong>，{m(t`\{p_j,j\in I\}`)} 为<strong>初始分布</strong>；</li>
          <li>{m(t`p_j(t)=P\{X(t)=j\}`)} 为<strong>绝对概率</strong>，{m(t`\{p_j(t),j\in I\}_{t\ge0}`)} 为<strong>绝对分布</strong>。</li>
        </ul>
        <p><strong>定理 5.2</strong>：齐次马尔可夫过程的绝对概率及有限维分布满足</p>
        {d(t`\begin{gathered}
          \text{(1) }p_j(t)\ge0;\qquad\text{(2) }\sum_{j\in I}p_j(t)=1;\\
          \text{(3) }p_j(t)=\sum_{i\in I}p_i\,p_{ij}(t);\qquad\text{(4) }p_j(t+\tau)=\sum_{i\in I}p_i(t)\,p_{ij}(\tau);\\
          \text{(5) }P\{X(t_1)=i_1,\ldots,X(t_n)=i_n\}=\sum_{i\in I}p_i\,p_{ii_1}(t_1)\,p_{i_1i_2}(t_2-t_1)\cdots p_{i_{n-1}i_n}(t_n-t_{n-1})
        \end{gathered}`)}
        <p>(5) 说明：初始分布加上转移概率 {m(t`P(t)`)} 就决定了整个过程的所有有限维分布。</p>
      </>,
    },
    {
      id: 'rates',
      title: '5.2 转移速率与 Q 矩阵',
      body: <>
        <Key>{m(t`P(t)`)} 不好直接求，但在极短时间 {m('h')} 内它近似线性：{m(t`p_{ij}(h)\approx q_{ij}h`)}。这些“速率” {m(t`q_{ij}`)} 排成的矩阵 {m('Q')} 才是题目真正给出的东西。</Key>
        <p><strong>引理 5.1</strong>：在正则性条件下，{m(t`p_{ij}(t)`)} 是 {m('t')} 的一致连续函数。</p>
        <p><strong>定理 5.3</strong>：下列极限存在：</p>
        {d(t`\text{(1) }\lim_{t\to0}\frac{1-p_{ii}(t)}{t}=q_i\le\infty;\qquad\text{(2) }\lim_{t\to0}\frac{p_{ij}(t)}{t}=q_{ij}<\infty,\quad j\ne i`)}
        <p>{m(t`q_{ij}`)} 称为从状态 {m('i')} 到 {m('j')} 的<strong>转移速率</strong>（跳跃强度）：{m(t`p_{ij}(h)=q_{ij}h+o(h)`)}。{m(t`q_i`)} 是<strong>离开 {m('i')} 的总速率</strong>，也就是上一节停留时间 {m(t`\tau_i\sim\text{Exp}(q_i)`)} 的参数。</p>
        <p><strong>推论</strong>：对有限状态的齐次马尔可夫过程，{m(t`q_i=\sum_{j\ne i}q_{ij}<\infty`)}。证明：由 {m(t`\sum_jp_{ij}(t)=1`)} 得 {m(t`1-p_{ii}(t)=\sum_{j\ne i}p_{ij}(t)`)}，两边除以 {m('t')} 再令 {m(t`t\to0`)}（有限项求和可交换极限）。即<strong>离开的总速率 = 去各处的速率之和</strong>。</p>
        <p>把速率排成<strong>转移速率矩阵</strong>（Q 矩阵），对角线放 {m(t`-q_i`)}：</p>
        {d(t`Q=\begin{pmatrix}-q_0&q_{01}&\cdots&q_{0n}\\q_{10}&-q_1&\cdots&q_{1n}\\\vdots&\vdots&\ddots&\vdots\\q_{n0}&q_{n1}&\cdots&-q_n\end{pmatrix}`)}
        <ul className="method-steps">
          <li>非对角元 {m(t`\ge0`)}；对角元为负或 0；<strong>每行元素之和为 0</strong>。</li>
          <li>矩阵形式就是 {m(t`Q=P'(0)=\lim_{h\to0}\frac{P(h)-I}{h}`)}。</li>
          <li><b>由题意写 Q 的办法</b>：若在状态 {m('i')} 停留时间为 {m(t`\text{Exp}(\nu)`)}，离开后以概率 {m(t`r_{ij}`)} 去 {m('j')}，则 {m(t`q_{ij}=\nu\,r_{ij}`)}，对角元 {m(t`-\nu`)}（见例题“鸟的觅食路线”）。</li>
        </ul>
        <Note>课件在定理 5.3 里把离开速率这个<em>正数</em>记作 {m(t`q_{ii}`)}（所以向后、向前方程里出现 {m(t`-q_{ii}p_{ij}(t)`)}，Q 矩阵对角写成 {m(t`-q_{00}`)}），但后面的例题又直接写 {m(t`q_{00}=-3`)}（负数）。两种写法混用很容易出符号错误。本页统一为：{m(t`q_i>0`)} 是离开速率，<strong>Q 矩阵的对角元是 {m(t`-q_i`)}</strong>。看到课件公式里的 {m(t`q_{ii}`)} 时，把它理解成 {m(t`q_i`)}。</Note>
      </>,
    },
    {
      id: 'kolmogorov',
      title: '5.2 柯尔莫哥洛夫向后、向前方程',
      body: <>
        <Key>{m(t`P(t)`)} 满足一个矩阵微分方程：{m(t`P'(t)=QP(t)`)}（向后）或 {m(t`P'(t)=P(t)Q`)}（向前），初值 {m(t`P(0)=I`)}。两者的解都是 {m(t`P(t)=e^{Qt}`)}。</Key>
        <p><strong>定理 5.4（向后方程）</strong>：假设 {m(t`q_i=\sum_{k\ne i}q_{ik}`)}，则对一切 {m('i,j')} 及 {m(t`t\ge0`)}，</p>
        {d(t`p_{ij}'(t)=\sum_{k\ne i}q_{ik}\,p_{kj}(t)-q_i\,p_{ij}(t)`)}
        <p><b>证明</b>（有限状态）：把 {m(t`[0,t+h]`)} 拆成<strong>最开始的 {m('h')}</strong> 和后面的 {m('t')}，用 C-K 方程：</p>
        {d(t`\begin{aligned}
          p_{ij}(t+h)&=\sum_k p_{ik}(h)\,p_{kj}(t)=\sum_{k\ne i}p_{ik}(h)p_{kj}(t)+p_{ii}(h)p_{ij}(t)\\
          p_{ij}(t+h)-p_{ij}(t)&=\sum_{k\ne i}p_{ik}(h)p_{kj}(t)-[1-p_{ii}(h)]\,p_{ij}(t)
        \end{aligned}`)}
        <p>两边除以 {m('h')}，令 {m(t`h\to0`)}，用定理 5.3 的 {m(t`p_{ik}(h)/h\to q_{ik}`)}、{m(t`[1-p_{ii}(h)]/h\to q_i`)} 即得。</p>
        <p><strong>定理 5.5（向前方程）</strong>：在适当的正则条件下，</p>
        {d(t`p_{ij}'(t)=\sum_{k\ne j}p_{ik}(t)\,q_{kj}-p_{ij}(t)\,q_j`)}
        <p>这次是把 {m(t`[0,t+h]`)} 拆成前面的 {m('t')} 和<strong>最后的 {m('h')}</strong>：{m(t`p_{ij}(t+h)=\sum_kp_{ik}(t)p_{kj}(h)`)}，同样推导。</p>
        <p><b>矩阵形式</b>（初始条件 {m(t`p_{ii}(0)=1,\ p_{ij}(0)=0`)}，即 {m(t`P(0)=I`)}）：</p>
        {d(t`\text{向后：}P'(t)=Q\,P(t)\qquad\text{向前：}P'(t)=P(t)\,Q\qquad\Longrightarrow\qquad P(t)=e^{Qt}=\sum_{n=0}^\infty\frac{(Qt)^n}{n!}`)}
        <p>{m(t`e^{Qt}`)} 是<strong>矩阵指数</strong>，不是对每个元素分别取指数。</p>
        <p><b>向后与向前的区别</b>：</p>
        <ul className="method-steps">
          <li><b>向后方程</b> {m(t`P'=QP`)}：分析“<em>刚出发</em>的一小段时间里从 {m('i')} 跳去哪”，对起点做文章，{m('Q')} 乘在左边。</li>
          <li><b>向前方程</b> {m(t`P'=PQ`)}：分析“<em>最后</em>一小段时间里怎么进入 {m('j')}”，对终点做文章，{m('Q')} 乘在右边。求某时刻的分布（定理 5.6）用的就是它。</li>
          <li>两者的解相同。</li>
        </ul>
        <Note>课件说向前方程“计算的是转移速率矩阵 {m('Q(t)')} 对于初始状态的时间演化”。这里 {m('Q')} 是常数矩阵，不随时间变化；两个方程求的都是转移概率 {m(t`P(t)`)}，区别只在于“拆最开始的一小段”还是“拆最后的一小段”。</Note>
      </>,
    },
    {
      id: 'spectral',
      title: '5.2 用谱分解求 P(t) = e^{Qt}',
      body: <>
        <Key>{m(t`P(t)`)} 一定能写成 {m(t`U_0+U_1e^{\lambda_1t}+U_2e^{\lambda_2t}+\cdots`)}，其中 {m(t`\lambda_i`)} 是 {m('Q')} 的特征值。{m(t`U_0`)} 的每一行都是平稳分布，其余的 {m(t`U_i`)} 用 {m(t`P(0)=I`)} 和 {m(t`P'(0)=Q`)} 两个条件解出来，不用求特征向量。</Key>
        <p><b>前提</b>：{m('Q')} 可对角化（特征值互不相同，考试中绝大多数是这种）：{m(t`Q=V\Lambda V^{-1}`)}，{m(t`\Lambda=\operatorname{diag}(\lambda_0,\ldots,\lambda_{k-1})`)}，{m('V')} 的每一列是右特征向量。于是</p>
        {d(t`e^{Qt}=Ve^{\Lambda t}V^{-1}=V\Big(\sum_ie^{\lambda_it}E_i\Big)V^{-1}=\sum_ie^{\lambda_it}\,U_i,\qquad e^{\Lambda t}=\operatorname{diag}(e^{\lambda_0t},\ldots,e^{\lambda_{k-1}t})`)}
        <p>{m(t`U_i`)} 叫<strong>谱投影矩阵</strong>。</p>
        <ul className="method-steps">
          <li>Q 的行和为 0，所以<strong>一定有特征值 {m(t`\lambda_0=0`)}</strong>，对应项 {m(t`U_0e^{0\cdot t}=U_0`)} 是 {m(t`t\to\infty`)} 时的极限矩阵，<strong>每一行都是平稳分布 {m(t`\pi`)}</strong>（{m(t`\pi Q=0,\ \sum\pi_j=1`)}）。</li>
          <li>其他特征值实部为负，对应项随时间衰减。</li>
        </ul>
        <p><b>做题步骤（三状态为例）</b>：</p>
        <ol className="method-steps">
          <li>解 {m(t`\det(Q-\lambda I)=0`)} 得 {m(t`\lambda_0=0,\lambda_1,\lambda_2`)}，写出 {m(t`P(t)=U_0+U_1e^{\lambda_1t}+U_2e^{\lambda_2t}`)}；</li>
          <li>解 {m(t`\pi Q=0,\ \sum\pi_j=1`)}，{m(t`U_0`)} 的每一行都是 {m(t`\pi`)}；</li>
          <li>用两个条件解 {m(t`U_1,U_2`)}：
            {d(t`t=0:\ P(0)=I=U_0+U_1+U_2;\qquad\text{求导：}\ P'(0)=Q=\lambda_1U_1+\lambda_2U_2`)}
          </li>
        </ol>
        <p>只问从某个状态出发时，只需要算这几个矩阵的那一行。</p>
      </>,
    },
    {
      id: 'absolute-equation',
      title: '5.2 绝对概率满足的方程',
      body: <>
        <Key>某时刻的分布 {m(t`\boldsymbol p(t)`)} 也满足向前方程：{m(t`\boldsymbol p'(t)=\boldsymbol p(t)Q`)}。</Key>
        <p><strong>定理 5.6</strong>：齐次马尔可夫过程在 {m('t')} 时刻处于状态 {m(t`j`)} 的绝对概率 {m(t`p_j(t)`)} 满足</p>
        {d(t`p_j'(t)=\sum_{k\ne j}p_k(t)\,q_{kj}-p_j(t)\,q_j`)}
        <p><b>证明</b>：由定理 5.2，{m(t`p_j(t)=\sum_ip_i\,p_{ij}(t)`)}，求导得 {m(t`p_j'(t)=\sum_ip_i\,p_{ij}'(t)`)}。把向前方程代入，交换求和次序：</p>
        {d(t`\begin{aligned}
          p_j'(t)&=\sum_ip_i\Big[\sum_{k\ne j}p_{ik}(t)q_{kj}-p_{ij}(t)q_j\Big]\\
          &=\sum_{k\ne j}\Big[\sum_ip_ip_{ik}(t)\Big]q_{kj}-\Big[\sum_ip_ip_{ij}(t)\Big]q_j=\sum_{k\ne j}p_k(t)q_{kj}-p_j(t)q_j
        \end{aligned}`)}
        <p><b>理解</b>：{m(t`p_j`)} 的变化率 = 单位时间流入 {m('j')} 的概率 − 单位时间流出 {m('j')} 的概率。</p>
      </>,
    },
    {
      id: 'stationary',
      title: '5.2 互通、不可约与平稳分布',
      body: <>
        <Key>平稳分布满足 {m(t`\pi Q=0`)}（离散时是 {m(t`\pi P=\pi`)}），即每个状态“流入 = 流出”：{m(t`\pi_jq_j=\sum_{k\ne j}\pi_kq_{kj}`)}。</Key>
        <p><strong>定义 5.4</strong>：若存在 {m(t`t_1,t_2`)} 使 {m(t`p_{ij}(t_1)>0,\ p_{ji}(t_2)>0`)}，称 {m('i')} 与 {m('j')} <strong>互通</strong>。所有状态都互通的链称为<strong>不可约</strong>的。常返性等概念与离散马尔可夫链类似。</p>
        <p><strong>定理 5.7</strong>：设连续时间马尔可夫链不可约，则</p>
        <ol className="method-steps">
          <li>若它是正常返的，则 {m(t`\lim_{t\to\infty}p_{ij}(t)`)} 存在且等于 {m(t`\pi_j>0`)}，{m(t`\pi_j`)} 是下列方程组的唯一非负解：
            {d(t`\pi_jq_j=\sum_{k\ne j}\pi_kq_{kj},\quad j\in I;\qquad\sum_{j\in I}\pi_j=1\qquad(\text{矩阵形式 }\pi Q=0)`)}
            称 {m(t`\{\pi_j\}`)} 为平稳分布，并且 {m(t`\lim_{t\to\infty}p_j(t)=\pi_j`)}（与初始分布无关）。
          </li>
          <li>若它是零常返或非常返的，则 {m(t`\lim_{t\to\infty}p_{ij}(t)=\lim_{t\to\infty}p_j(t)=0`)}。</li>
        </ol>
        <p><b>理解</b>：左边 {m(t`\pi_jq_j`)} 是长期来看单位时间离开 {m('j')} 的概率流，右边是从其他状态流入 {m('j')} 的概率流，两者相等。和离散不同，连续时间链<strong>没有周期问题</strong>，正常返就有极限。</p>
      </>,
    },
    {
      id: 'birth-death',
      title: '5.3 生灭过程',
      body: <>
        <Key>生灭过程是每次只能 +1（出生）或 −1（死亡）的连续时间马尔可夫链。平稳分布用“相邻两个状态之间流量相等”一路递推：{m(t`\lambda_{n-1}\pi_{n-1}=\mu_n\pi_n`)}。</Key>
        <p><b>定义</b>：系统状态集 {m(t`S=\{0,1,2,\ldots\}`)}（或 {m(t`\{0,1,\ldots,k\}`)}），{m('N(t)')} 为 {m('t')} 时刻的状态。在 {m('N(t)=n')} 的条件下，若齐次过程满足：</p>
        <ol className="method-steps">
          <li>{m(t`P_{n,n+1}(\Delta t)=\lambda_n\Delta t+o(\Delta t)`)}（生长 1 个）；</li>
          <li>{m(t`P_{n,n-1}(\Delta t)=\mu_n\Delta t+o(\Delta t)`)}（灭亡 1 个）；</li>
          <li>转移到 {m(t`\{n-1,n,n+1\}`)} 以外状态的概率为 {m(t`o(\Delta t)`)}，</li>
        </ol>
        <p>则称 {m(t`\{N(t)\}`)} 为<strong>生灭过程</strong>，{m(t`\lambda_n`)} 为<strong>出生率</strong>，{m(t`\mu_n`)} 为<strong>死亡率</strong>。</p>
        <p><b>性质</b>：在无穷小的 {m(t`\Delta t`)} 内，系统或生长 1 个，或灭亡 1 个，或不变（概率 {m(t`1-\lambda_n\Delta t-\mu_n\Delta t`)}）；生长、灭亡的概率只与 {m(t`\Delta t`)} 和当前状态 {m('n')} 有关，与 {m('t')} 及以前的状态无关——这就是马尔可夫性。对应的 Q 矩阵是三对角的：{m(t`q_{n,n+1}=\lambda_n,\ q_{n,n-1}=\mu_n,\ q_{nn}=-(\lambda_n+\mu_n)`)}。</p>
        <BirthDeathDiagram />
        <p><b>稳态平衡条件</b>：对任意状态，<strong>流入该状态的平均速率 = 流出该状态的平均速率</strong>（就是定理 5.7 的 {m(t`\pi Q=0`)}）：</p>
        {d(t`\begin{aligned}
          \text{状态 }0:&\quad \mu_1\pi_1=\lambda_0\pi_0\\
          \text{状态 }1:&\quad \lambda_0\pi_0+\mu_2\pi_2=(\lambda_1+\mu_1)\pi_1\\
          \text{状态 }n:&\quad \lambda_{n-1}\pi_{n-1}+\mu_{n+1}\pi_{n+1}=(\lambda_n+\mu_n)\pi_n
        \end{aligned}`)}
        <p>从状态 0 的方程开始逐个代入，可化简为相邻两态之间的平衡 {m(t`\lambda_{n-1}\pi_{n-1}=\mu_n\pi_n`)}，所以</p>
        {d(t`\pi_n=C_n\pi_0,\qquad C_n=\frac{\lambda_{n-1}\lambda_{n-2}\cdots\lambda_0}{\mu_n\mu_{n-1}\cdots\mu_1},\quad n=1,2,\ldots`)}
        <p>再由 {m(t`\sum_{j=0}^\infty\pi_j=1`)} 得</p>
        {d(t`\pi_0=\frac{1}{1+\sum_{n=1}^\infty C_n}`)}
        <p>这要求 {m(t`\sum_{n\ge1}C_n<\infty`)}；级数发散时不存在平稳分布。生灭过程是下一章排队论的基础。</p>
        <Note>课件在归一化条件里写的是 {m(t`\sum_{j=1}^\infty\pi_j=1`)}，求和应从 {m('j=0')} 开始，否则与后面的 {m(t`\pi_0=1/(1+\sum C_n)`)} 对不上。</Note>
      </>,
    },
  ],
  exercises: [
    {
      id: 'poisson-is-markov',
      title: '例 5.1 · 泊松过程是齐次马尔可夫链',
      question: <p>证明泊松过程 {m(t`\{X(t),t\ge0\}`)} 是连续时间齐次马尔可夫链。</p>,
      solution: <>
        <p><b>马尔可夫性</b>：泊松过程是独立增量过程且 {m('X(0)=0')}。对 {m(t`0<t_1<\cdots<t_n<t_{n+1}`)}，把条件改写成增量：</p>
        {d(t`\begin{aligned}
          &P\{X(t_{n+1})=i_{n+1}\mid X(t_1)=i_1,\ldots,X(t_n)=i_n\}\\
          &=P\{X(t_{n+1})-X(t_n)=i_{n+1}-i_n\mid X(t_1)-X(0)=i_1,\ldots,X(t_n)-X(t_{n-1})=i_n-i_{n-1}\}\\
          &=P\{X(t_{n+1})-X(t_n)=i_{n+1}-i_n\}\qquad(\text{独立增量})
        \end{aligned}`)}
        <p>另一方面 {m(t`P\{X(t_{n+1})=i_{n+1}\mid X(t_n)=i_n\}=P\{X(t_{n+1})-X(t_n)=i_{n+1}-i_n\mid X(t_n)-X(0)=i_n\}`)}，同理也等于上式。两者相等，马尔可夫性成立。</p>
        <p><b>齐次性</b>：</p>
        {d(t`p_{ij}(s,t)=P\{X(s+t)-X(s)=j-i\}=\begin{cases}e^{-\lambda t}\dfrac{(\lambda t)^{j-i}}{(j-i)!},&j\ge i\\[4pt]0,&j<i\end{cases}`)}
        <p>（{m('j<i')} 时概率为 0，因为增量只取非负整数。）结果与 {m('s')} 无关，所以是齐次的。</p>
      </>,
    },
    {
      id: 'poisson-q-matrix',
      title: '泊松过程的 Q 矩阵',
      question: <p>参数为 {m(t`\lambda`)} 的泊松过程 {m(t`\{N(t),t\ge0\}`)}，相邻两个事件的时间间隔服从 {m(t`\text{Exp}(\lambda)`)}。如何用马尔可夫链描述？写出 Q 矩阵。</p>,
      solution: <>
        <p>状态是已发生的事件数。每个状态停留 {m(t`\text{Exp}(\lambda)`)} 的时间后只能跳到下一个状态：{m(t`0\xrightarrow{\lambda}1\xrightarrow{\lambda}2\xrightarrow{\lambda}3\to\cdots`)}。</p>
        {d(t`Q=\begin{pmatrix}-\lambda&\lambda&&&\\&-\lambda&\lambda&&\\&&-\lambda&\lambda&\\&&&\ddots&\ddots\end{pmatrix}`)}
        <p>它是 {m(t`\lambda_n\equiv\lambda,\ \mu_n\equiv0`)} 的纯生过程。</p>
      </>,
    },
    {
      id: 'two-state',
      title: '例 5.2 · 两状态链的转移概率与平稳分布',
      diagram: 'continuous',
      question: <>
        <p>两个状态的连续时间马尔可夫链，状态转移概率满足</p>
        {d(t`p_{01}(h)=\lambda h+o(h),\qquad p_{10}(h)=\mu h+o(h)`)}
        <p>求转移概率 {m(t`P(t)`)}，并讨论平稳分布。</p>
      </>,
      solution: <>
        <p><b>1. 写 Q</b>：两个状态时 {m(t`p_{00}(h)+p_{01}(h)=1`)}，所以 {m(t`q_0=\lim\frac{1-p_{00}(h)}h=\lim\frac{p_{01}(h)}h=\lambda`)}，同理 {m(t`q_1=\mu`)}：</p>
        {d(t`Q=\begin{pmatrix}-\lambda&\lambda\\\mu&-\mu\end{pmatrix}`)}
        <p><b>2. 求 {m(t`Q^n`)}</b>（关键技巧：{m(t`Q^2`)} 是 {m('Q')} 的倍数）：</p>
        {d(t`Q^2=\begin{pmatrix}\lambda^2+\lambda\mu&-\lambda^2-\lambda\mu\\-\lambda\mu-\mu^2&\lambda\mu+\mu^2\end{pmatrix}=-(\lambda+\mu)Q\quad\Rightarrow\quad Q^n=[-(\lambda+\mu)]^{n-1}Q`)}
        <p><b>3. 求 {m(t`e^{Qt}`)}</b>（把 {m('n=0')} 项单独拿出来）：</p>
        {d(t`P(t)=I+\sum_{n\ge1}\frac{[-(\lambda+\mu)]^{n-1}t^n}{n!}Q=I-\frac{1}{\lambda+\mu}\Big(\sum_{n\ge1}\frac{[-(\lambda+\mu)t]^n}{n!}\Big)Q=I+\frac{1-e^{-(\lambda+\mu)t}}{\lambda+\mu}\,Q`)}
        {d(t`\begin{aligned}
          p_{00}(t)&=\frac{\mu}{\lambda+\mu}+\frac{\lambda}{\lambda+\mu}e^{-(\lambda+\mu)t},&
          p_{01}(t)&=\frac{\lambda}{\lambda+\mu}-\frac{\lambda}{\lambda+\mu}e^{-(\lambda+\mu)t}\\
          p_{10}(t)&=\frac{\mu}{\lambda+\mu}-\frac{\mu}{\lambda+\mu}e^{-(\lambda+\mu)t},&
          p_{11}(t)&=\frac{\lambda}{\lambda+\mu}+\frac{\mu}{\lambda+\mu}e^{-(\lambda+\mu)t}
        \end{aligned}`)}
        <p><b>4. 平稳分布</b>：令 {m(t`t\to\infty`)}，指数项消失，极限与起点无关：</p>
        {d(t`\pi_0=\lim_{t\to\infty}p_{00}(t)=\lim_{t\to\infty}p_{10}(t)=\frac{\mu}{\lambda+\mu},\qquad\pi_1=\lim_{t\to\infty}p_{01}(t)=\lim_{t\to\infty}p_{11}(t)=\frac{\lambda}{\lambda+\mu}`)}
        <p>用定理 5.7 直接求更快：{m(t`\pi_0q_0=\pi_1q_{10}`)} 即 {m(t`\lambda\pi_0=\mu\pi_1`)}，加上 {m(t`\pi_0+\pi_1=1`)}，结果相同。</p>
        <p>若初始分布取平稳分布 {m(t`p_0=\frac{\mu}{\lambda+\mu},\ p_1=\frac{\lambda}{\lambda+\mu}`)}，代入 {m(t`p_j(t)=\sum_ip_ip_{ij}(t)`)}，指数项正好抵消：{m(t`p_0(t)=\frac{\mu}{\lambda+\mu}`)}，{m(t`p_1(t)=\frac{\lambda}{\lambda+\mu}`)}，分布始终不变——这正是“平稳”的含义。</p>
      </>,
    },
    {
      id: 'machine-repair',
      title: '机器维修问题',
      question: <p>某机器的正常工作时间服从指数分布，平均正常工作时间为 {m(t`\frac12`)}；损坏后的修复时间也服从指数分布，平均修复时间为 {m(t`\frac13`)}。若机器在 {m('t=0')} 时正常工作，求 {m('t=10')} 时机器正常工作的概率。</p>,
      solution: <>
        <p>状态 0 = 正常，1 = 故障，所求为 {m(t`p_{00}(10)`)}。若 {m(t`T\sim\text{Exp}(\alpha)`)}，则 {m(t`E[T]=1/\alpha`)}，所以：</p>
        <ul className="method-steps">
          <li>平均正常工作 {m(t`\frac12`)} ⇒ 正常→故障的速率为 2；</li>
          <li>平均修复 {m(t`\frac13`)} ⇒ 故障→正常的速率为 3。</li>
        </ul>
        {d(t`Q=\begin{pmatrix}-2&2\\3&-3\end{pmatrix}`)}
        <p>这就是例 5.2 取 {m(t`\lambda=2`)}（0→1）、{m(t`\mu=3`)}（1→0），{m(t`\lambda+\mu=5`)}：</p>
        {d(t`p_{00}(10)=\frac{\mu}{\lambda+\mu}+\frac{\lambda}{\lambda+\mu}e^{-(\lambda+\mu)\cdot10}=\frac35+\frac25e^{-50}\approx0.6`)}
        <Note>课件这道题里把 0→1 的速率记作 {m(t`\mu`)}、1→0 的记作 {m(t`\lambda`)}，和例 5.2 正好相反，所以它写成 {m(t`\frac{\lambda}{\lambda+\mu}+\frac{\mu}{\lambda+\mu}e^{-(\lambda+\mu)t}`)}。套公式时只要记住：{m(t`p_{00}(\infty)=\dfrac{(1\to0\text{ 的速率})}{\text{两个速率之和}}`)}。</Note>
      </>,
    },
    {
      id: 'bird',
      title: '鸟的觅食路线：写 Q 矩阵',
      question: <p>鸟从巢 N 以速率 1 飞往草地 M，以速率 2 飞往湖泊 L。在草地觅食的时间服从 {m(t`\text{Exp}(4)`)}，结束后以 {m(t`\frac34`)} 的概率回巢、{m(t`\frac14`)} 的概率飞往湖泊。在湖边觅食的时间服从 {m(t`\text{Exp}(8)`)}，结束后以 {m(t`\frac34`)} 的概率回巢、{m(t`\frac14`)} 的概率飞往草地。用马尔可夫链刻画（写出 Q 矩阵）。</p>,
      solution: <>
        <p>状态：0 巢穴 N，1 草地 M，2 湖泊 L。</p>
        <ul className="method-steps">
          <li><b>巢穴 0</b>：{m(t`q_{01}=1,\ q_{02}=2`)}，离开总速率 {m('3')}，对角元 {m('-3')}。</li>
          <li><b>草地 1</b>：停留 {m(t`\text{Exp}(4)`)}，离开总速率 4，按去向概率拆开：{m(t`q_{10}=4\cdot\frac34=3`)}，{m(t`q_{12}=4\cdot\frac14=1`)}，对角元 {m('-4')}。</li>
          <li><b>湖泊 2</b>：离开总速率 8：{m(t`q_{20}=8\cdot\frac34=6`)}，{m(t`q_{21}=8\cdot\frac14=2`)}，对角元 {m('-8')}。</li>
        </ul>
        {d(t`Q=\begin{pmatrix}q_{00}&q_{01}&q_{02}\\q_{10}&q_{11}&q_{12}\\q_{20}&q_{21}&q_{22}\end{pmatrix}=\begin{pmatrix}-3&1&2\\3&-4&1\\6&2&-8\end{pmatrix}`)}
        <p>检查：每行和为 0。</p>
      </>,
    },
    {
      id: 'three-state-machine',
      title: '三状态机器：1 小时后的状态分布',
      question: <>
        <p>某机器有三种状态：正常运行（1）、轻微故障（2）、严重故障（3），状态变化符合连续时间马尔可夫链，转移速率矩阵为</p>
        {d(t`Q=\begin{pmatrix}-0.1&0.08&0.02\\0.1&-0.2&0.1\\0&0.1&-0.1\end{pmatrix}`)}
        <p>假设机器在 {m('t=0')} 时处于状态 1，求 1 小时后机器处于各状态的概率 {m(t`p_{11}(1),p_{12}(1),p_{13}(1)`)}。</p>
      </>,
      solution: <>
        <p>{m(t`P(t)=e^{Qt}`)}，用谱分解。</p>
        <p><b>步骤 1：特征值</b>。展开 {m(t`\det(Q-\lambda I)`)}：</p>
        {d(t`\det(Q-\lambda I)=-\lambda\,(\lambda^2+0.4\lambda+0.032)=0`)}
        <p>（{m(t`0.4`)} 是 {m(t`-\operatorname{tr}Q`)}；{m(t`0.032`)} 是三个 2 阶主子式之和 {m(t`0.012+0.010+0.010`)}。）</p>
        {d(t`\lambda_0=0,\qquad\lambda_{1,2}=-0.2\pm\sqrt{0.008}\approx-0.1106,\ -0.2894`)}
        <p>所以 {m(t`P(t)=A+Be^{\lambda_1t}+Ce^{\lambda_2t}`)}。</p>
        <p><b>步骤 2：平稳分布</b>（{m('A')} 的每一行）。解 {m(t`\pi Q=0,\ \sum\pi_j=1`)}：</p>
        {d(t`\begin{cases}-0.1\pi_1+0.1\pi_2=0\\0.08\pi_1-0.2\pi_2+0.1\pi_3=0\\0.02\pi_1+0.1\pi_2-0.1\pi_3=0\\\pi_1+\pi_2+\pi_3=1\end{cases}\Rightarrow\ \pi_1=\pi_2=\frac1{3.2}=0.3125,\ \ \pi_3=0.375`)}
        <p><b>步骤 3：用初值解 {m('B,C')}</b>。由 {m(t`B+C=I-A`)}，{m(t`\lambda_1B+\lambda_2C=Q`)} 得</p>
        {d(t`C=\frac{Q-\lambda_1(I-A)}{\lambda_2-\lambda_1},\qquad B=(I-A)-C`)}
        <p>只需第 1 行：{m(t`(I-A)`)} 第 1 行为 {m(t`(0.6875,-0.3125,-0.375)`)}，{m('Q')} 第 1 行为 {m(t`(-0.1,0.08,0.02)`)}，算得</p>
        {d(t`B_{1\cdot}\approx(0.5534,\ -0.0584,\ -0.4950),\qquad C_{1\cdot}\approx(0.1341,\ -0.2541,\ 0.1200)`)}
        <p><b>代入 {m('t=1')}</b>（{m(t`e^{\lambda_1}\approx0.8953`)}，{m(t`e^{\lambda_2}\approx0.7487`)}）：</p>
        {d(t`\begin{aligned}
          p_{11}(1)&=0.3125+0.5534\times0.8953+0.1341\times0.7487\approx0.9084\\
          p_{12}(1)&=0.3125-0.0584\times0.8953-0.2541\times0.7487\approx0.0700\\
          p_{13}(1)&=0.375-0.4950\times0.8953+0.1200\times0.7487\approx0.0217
        \end{aligned}`)}
        <p>检查：{m(t`0.9084+0.0700+0.0217\approx1`)}。</p>
        <Note>课件把特征方程写成 {m(t`\lambda(\lambda+0.08)(\lambda+0.32)=0`)}，展开后一次项系数是 {m(t`0.0256`)}，而正确值是 {m(t`0.032`)}，所以特征值 {m(t`-0.08,-0.32`)} 是错的，后面的 {m('B,C')} 和最终答案 {m(t`(0.9102,0.0692,0.0206)`)} 也随之有误。正确答案约为 {m(t`(0.9084,0.0700,0.0217)`)}（已用矩阵指数直接验算）。平稳分布 {m(t`(0.3125,0.3125,0.375)`)} 是对的。</Note>
      </>,
    },
  ],
};
