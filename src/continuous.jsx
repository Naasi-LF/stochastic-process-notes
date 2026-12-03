import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const continuous = {
  topics: [
    {
      id: 'semigroup',
      title: '马尔可夫性与齐次转移',
      body: <>
        <p>连续时间马尔可夫链的时间取 {m(t`t\ge0`)}，状态空间依然是有限或可数的离散集合（比如系统里的顾客人数、故障机器台数）。一旦给定当前时刻 {m('s')} 的状态，将来时刻 {m('s+t')} 的条件分布就与 {m('s')} 之前的历史轨迹无关；若转移概率还与起点 {m('s')} 无关、只取决于时间跨度 {m('t')}，就称为<strong>时齐连续时间马尔可夫链</strong>：</p>
        {d(t`\begin{gathered}
          p_{ij}(t)=\Pr(X_{s+t}=j\mid X_s=i)\\
          p_{ij}(t)\ge0,\qquad \sum_j p_{ij}(t)=1
        \end{gathered}`)}
        <p>把所有 {m('p_{ij}(t)')} 排成转移矩阵 {m('P(t)')}。与离散链完全类似，把时长 {m('s+t')} 在时刻 {m('s')} 处切开，按中间状态全概率求和就得到连续时间的 <strong>C–K 方程</strong>（半群性质 {m('P(s+t)=P(s)P(t)')}，注意已不再是整数次幂，而是矩阵函数相乘）。通常默认链满足标准（连续）条件：当 {m(t`h\downarrow0`)} 时 {m(t`P(h)\to I`)}，即在极短时间内几乎来不及离开原状态：</p>
        {d(t`P(s+t)=P(s)P(t),\qquad P(0)=I`)}
      </>,
    },
    {
      id: 'distributions',
      title: '初始分布、时刻分布与路径概率',
      body: <>
        <p>设 {m('t=0')} 时的初始分布为行向量 {m(t`\alpha`)}，时刻 {m('t')} 处于各状态的无条件概率分布为行向量 {m(t`\rho(t)`)}，则只需把初始分布左乘在转移矩阵 {m('P(t)')} 前面；从任意中间时刻 {m('s')} 往后推 {m('t')} 也一样：</p>
        {d(t`\begin{gathered}
          \rho(t)=\alpha P(t),\qquad
          \rho_j(t)=\sum_i\alpha_i p_{ij}(t)\\
          \rho(s+t)=\rho(s)P(t)
        \end{gathered}`)}
        <p>算有限个时刻 {m(t`0\le t_0<t_1<\cdots<t_k`)} 依次落在指定状态上的联合概率时，先取首个时刻处于 {m('i_0')} 的概率 {m(t`\rho_{i_0}(t_0)`)}，再按相邻两次观测之间的时间差依次连乘转移概率：</p>
        {d(t`\begin{aligned}
          &\Pr(X_{t_0}=i_0,\ldots,X_{t_k}=i_k)\\
          &\qquad=\rho_{i_0}(t_0)
          \prod_{r=1}^{k}p_{i_{r-1}i_r}(t_r-t_{r-1})
        \end{aligned}`)}
      </>,
    },
    {
      id: 'holding-times',
      title: '停留时间与无记忆性',
      body: <>
        <p>连续时间马氏链的样本轨道是怎么走的？直观图景是<strong>“在某个状态待一段时间，然后突然跳到另一个状态”</strong>。记刚进入状态 {m('i')} 后在原地持续停留的时间为 {m(t`\tau_i`)}。因为过程具有时齐马尔可夫性，如果已经在状态 {m('i')} 待了 {m('s')} 这么久还没走，接下来还要再待多久的概率分布必须跟刚进来时一模一样（即具有无记忆性）；而在正实数上具有无记忆性的连续分布只有<strong>指数分布</strong>！因此，正常状态 {m('i')} 的停留时间必服从参数为 {m('q_i')} 的指数分布（平均停留时长为 {m('1/q_i')}）：</p>
        {d(t`\begin{gathered}
          \Pr(\tau_i>s+t\mid\tau_i>s)=\Pr(\tau_i>t)\\
          \Pr(\tau_i>t)=e^{-q_it},\quad \mathbb E[\tau_i]=1/q_i
        \end{gathered}`)}
        <p>这里 {m('q_i')} 称为状态 {m('i')} 的<strong>总离开速率</strong>：若 {m('q_i=0')}，进去后永远不离开，就是<strong>吸收态</strong>；若 {m('q_i=\infty')}，进去瞬间就跳走，称为瞬时态（课上不讨论，默认所有 {m('q_i<\infty')}，且在有限时间内不会发生无穷多次跳跃，即“不爆炸”）。</p>
      </>,
    },
    {
      id: 'generator',
      title: '生成矩阵与嵌入跳链',
      body: <>
        <p>离散链靠“一步转移矩阵 {m('P')}”驱动，而连续时间没有“最小的一步”，靠的是转移矩阵在 {m('t=0')} 处的导数——<strong>转移速率矩阵（生成矩阵 / {m('Q')} 矩阵）</strong>。它的规则必须记牢：<strong>非对角元 {m('q_{ij}\ge0')}（{m(t`i\ne j`)}）表示从 {m('i')} 跳往 {m('j')} 的瞬时速率；对角元 {m('q_{ii}=-q_i\le0')} 取非正值，使得 {m('Q')} 的每一行元素之和恒等于 {m('0')}</strong>：</p>
        {d(t`\begin{gathered}
          Q=\lim_{h\downarrow0}\frac{P(h)-I}{h}\\
          q_{ii}=-q_i,\qquad q_i=\sum_{j\ne i}q_{ij}
        \end{gathered}`)}
        <p>写成极短时间 {m('h')} 内的直观形式就是：在很短的 {m('h')} 内，从 {m('i')} 跳到另一个状态 {m('j')} 的概率近似为 {m('q_{ij}h')}，留在 {m('i')} 不动的概率近似为 {m('1-q_ih')}：</p>
        {d(t`\begin{aligned}
          p_{ij}(h)&=q_{ij}h+o(h) \quad(i\ne j)\\
          p_{ii}(h)&=1-q_i h+o(h)
        \end{aligned}`)}
        <p>如果忽略在每个状态待了多久、只按顺序记录每次跳跃落脚的状态，得到的离散时间马氏链就叫<strong>嵌入跳链</strong>：当状态 {m('i')}（{m('q_i>0')}）停留期满准备跳走时，它跳向状态 {m(t`j\ne i`)} 的概率正好按速率占比分配，等于 {m(t`q_{ij}/q_i`)}，并且“往哪儿跳”与“刚才在 {m('i')} 待了多久”相互独立。</p>
      </>,
    },
    {
      id: 'equations',
      title: '向前、向后方程与瞬态分布',
      body: <>
        <p>已知生成矩阵 {m('Q')}，怎么反解任意时刻的转移矩阵 {m('P(t)')}？对 {m('P(t+h)=P(h)P(t)=P(t)P(h)')} 两边求导：把极短时间 {m('h')} 切在<strong>最开头</strong>（按刚出发那一瞬间跳去了哪儿分解），得到<strong>柯尔莫哥洛夫向后方程</strong> {m("P'(t)=QP(t)")}；把 {m('h')} 切在<strong>最末尾</strong>（按到达终点前最后一瞬间从哪儿跳过来分解），得到<strong>向前方程</strong> {m("P'(t)=P(t)Q")}（有限状态链两者恒成立，可数状态链在正则不爆炸条件下也成立）：</p>
        {d(t`\begin{aligned}
          P'(t)&=QP(t)\\
          P'(t)&=P(t)Q
        \end{aligned}`)}
        <p>有限状态时，结合初值 {m('P(0)=I')}，解就是<strong>矩阵指数</strong> {m(t`P(t)=e^{tQ}`)}。给向前方程左乘初始分布 {m(t`\alpha`)}，立刻得到时刻分布 {m(t`\rho(t)`)} 的演化方程：</p>
        {d(t`\begin{gathered}
          P(t)=e^{tQ}=\sum_{n\ge0}\frac{(tQ)^n}{n!}\\
          \rho'(t)=\rho(t)Q
        \end{gathered}`)}
        <p>把 {m(t`\rho'(t)=\rho(t)Q`)} 的第 {m('j')} 列展开写，物理意义一目了然——<strong>状态 {m('j')} 的概率变化率 = 其他状态跳进 {m('j')} 的总流入率 − 从 {m('j')} 跳出去的总流出率</strong>：</p>
        {d(t`\rho_j'(t)=\sum_{k\ne j}\rho_k(t)q_{kj}-\rho_j(t)q_j`)}
      </>,
    },
    {
      id: 'classification',
      title: '互通与常返性',
      body: <>
        <p>连续时间链没有“周期”的烦恼！因为只要 {m('i')} 能到达 {m('j')}，在连续时间下对<strong>任意</strong>正时刻 {m('t>0')} 都有 {m('p_{ij}(t)>0')}（指数停留时间可在任意时刻跳出，不会卡在固定步数的倍数上）。判断可达与互通时，直接按正速率 {m('q_{ij}>0')} 画有向图即可：全图强连通就是<strong>不可约链</strong>。</p>
        <p>对于不爆炸的链（{m('0<q_i<\infty')}），状态 {m('i')} 是常返还是暂留，与它的<strong>嵌入跳链</strong>完全一致（看离开后能否以概率 {m('1')} 再跳回来），等价的积分判据是 {m(t`\int_0^\infty p_{ii}(t)\,dt=\infty`)}（在状态 {m('i')} 累计停留的总期望时间无穷大）。注意“正常返”看的是连续时间下的<strong>平均返回时长</strong>是否有限（包含路途上各状态的停留时间，所以和嵌入跳链的步数正常返不完全等同）；有限不可约链同样自动是正常返的。</p>
      </>,
    },
    {
      id: 'balance',
      title: '稳态方程与极限分布',
      body: <>
        <p>如果分布行向量 {m(t`\pi`)} 满足对一切 {m(t`t\ge0`)} 都有 {m(t`\pi P(t)=\pi`)}，就称 {m(t`\pi`)} 为<strong>平稳分布（稳态分布）</strong>。对时间求导令变化率为 {m('0')}，离散链里的 {m(t`\pi P=\pi`)} 在连续时间链里就变成了<strong>稳态方程 {m(t`\pi Q=0`)}</strong>。展开第 {m('j')} 个方程，就是做题最顺手的<strong>全局流量平衡方程：流入状态 {m('j')} 的总速率 = 流出状态 {m('j')} 的总速率</strong>：</p>
        {d(t`\begin{gathered}
          \pi Q=0,\qquad\sum_j\pi_j=1,\qquad\pi_j\ge0\\
          \sum_{k\ne j}\pi_k q_{kj}=\pi_j q_j
        \end{gathered}`)}
        <p>因为连续时间链天然没有周期振荡，只要链<strong>不可约、不爆炸且正常返</strong>，平稳分布 {m(t`\pi`)} 就唯一存在，并且无论从哪个初态 {m('i')} 出发，当 {m(t`t\to\infty`)} 时都有<strong>极限分布等于平稳分布</strong>：{m(t`p_{ij}(t)\to\pi_j>0`)}（若链是暂留或零常返，则 {m(t`p_{ij}(t)\to0`)}）。</p>
      </>,
    },
    {
      id: 'birth-death',
      title: '生灭过程',
      body: <>
        <p><strong>生灭过程</strong>是状态取 {m(t`0,1,2,\ldots`)}（或有上界 {m('K')}）、每次跳跃<strong>只能加 {m('1')} 或减 {m('1')}</strong> 的连续时间马氏链，是后面整章排队论的底座。在状态 {m('n')} 时，往上跳到 {m('n+1')} 的速率叫<strong>出生率</strong> {m(t`\lambda_n=q_{n,n+1}`)}，往下退到 {m('n-1')} 的速率叫<strong>死亡率</strong> {m(t`\mu_n=q_{n,n-1}`)}，对角元就是 {m(t`q_{nn}=-(\lambda_n+\mu_n)`)}（左边界天然不能再减，故 {m(t`\mu_0=0`)}；若有容量上限 {m('K')}，则 {m(t`\lambda_K=0`)}）。</p>
        <p>对内部状态 {m('n')} 写稳态方程“流入 = 流出”，流入来自 {m('n-1')} 的出生和 {m('n+1')} 的死亡，流出是 {m('n')} 自身的出生与死亡：</p>
        {d(t`\begin{aligned}
          \pi_{n-1}\lambda_{n-1}+\pi_{n+1}\mu_{n+1}
          &=\pi_n(\lambda_n+\mu_n)
        \end{aligned}`)}
        <p>但实战中千万别傻傻去解三项递推！从左端点 {m('0')} 的平衡式 {m(t`\pi_0\lambda_0=\pi_1\mu_1`)} 开始往右逐层代入（或者直接在状态 {m('n')} 与 {m('n+1')} 之间切一刀看横截面流量），每对相邻状态都直接满足<strong>局部平衡（相邻流量相等）</strong>：{m(t`\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}`)}。由此可以把所有 {m(t`\pi_n`)} 都表示成 {m(t`\pi_0`)} 乘上一个连乘权重 {m('w_n')}，最后利用总和为 {m('1')} 归一化即可（无穷状态时，平稳分布存在当且仅当级数 {m(t`\sum_{k=0}^\infty w_k<\infty`)}）：</p>
        {d(t`\begin{gathered}
          \pi_n\lambda_n=\pi_{n+1}\mu_{n+1}\\
          w_0=1,\qquad w_n=\prod_{k=0}^{n-1}\frac{\lambda_k}{\mu_{k+1}}\\
          \pi_n=\frac{w_n}{\sum_{k=0}^{K}w_k}
        \end{gathered}`)}
        <p>常见特例：只有出生（{m(t`\mu_n\equiv0`)}）叫<strong>纯生过程</strong>，只有死亡（{m(t`\lambda_n\equiv0`)}）叫<strong>纯灭过程</strong>；若每个个体各自独立以速率 {m(t`\lambda`)} 繁殖、以速率 {m(t`\mu`)} 死亡，总速率与当前群体规模 {m('n')} 成正比，即 {m(t`\lambda_n=n\lambda,\ \mu_n=n\mu`)}，称为<strong>线性生灭过程</strong>（若还有外来个体按固定速率 {m(t`\theta`)} 迁入，出生率就写为 {m(t`n\lambda+\theta`)}）。</p>
      </>,
    },
    {
      id: 'birth-death-models',
      title: '生灭过程的典型速率',
      body: <>
        <p>在<strong>纯生过程</strong>中，因为状态只增不减、不会走回头路，从状态 {m('i')} 涨到 {m('j>i')} 所花的总时间 {m('T_j')}，刚好等于依次在状态 {m(t`i,i+1,\ldots,j-1`)} 上各自独立指数停留时间之和（速率依次为 {m(t`\lambda_i,\ldots,\lambda_{j-1}`)}），均值和方差直接逐段相加即可（当 {m(t`\lambda_n\equiv\lambda`)} 为常数时，纯生过程就是齐次泊松过程）：</p>
        {d(t`\begin{gathered}
          \mathbb E_i[T_j]=\sum_{n=i}^{j-1}\frac{1}{\lambda_n}\\
          \operatorname{Var}_i(T_j)=\sum_{n=i}^{j-1}\frac{1}{\lambda_n^2}
        \end{gathered}`)}
        <p>当出生率与当前个体数成正比 {m(t`\lambda_n=n\lambda`)} 时，称为<strong>线性纯生过程（Yule 尤尔过程）</strong>：若初始只有 {m('1')} 个个体，时刻 {m('t')} 的总数服从几何分布；若初始有 {m(t`i\ge1`)} 个个体，相当于 {m('i')} 支独立家族各自繁衍后相加，服从参数为 {m(t`(i,e^{-\lambda t})`)} 的<strong>负二项分布</strong>，期望呈指数增长。记 {m(t`u=e^{-\lambda t}`)}，对 {m(t`j\ge i\ge1`)} 有：</p>
        {d(t`\begin{gathered}
          p_{ij}(t)=\binom{j-1}{i-1}u^i(1-u)^{j-i}\\
          \mathbb E_i[X_t]=i e^{\lambda t}
        \end{gathered}`)}
        <p>把生灭过程放到服务系统里建模，关键是<strong>先想清楚状态 {m('n')} 时刻有几个个体在干活</strong>：① 外部顾客以固定速率 {m(t`\lambda`)} 到达、系统有 {m('s')} 个并行服务台（每台速率 {m(t`\mu`)}）时，出生率恒为 {m(t`\lambda`)}，而死亡率等于“当前实际忙碌的台数 {m(t`\min(n,s)`)}”乘以 {m(t`\mu`)}；② 若总共只有 {m('M')} 台机器、当前坏了 {m('n')} 台（剩 {m('M-n')} 台在运转，每台故障率 {m(t`\lambda`)}），由 {m('s')} 名工人并行抢修，则出生率（新坏一台的速率）为 {m(t`(M-n)\lambda`)}，死亡率（修好一台的速率）为 {m(t`\min(n,s)\mu`)}。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'two-state-balance',
      title: '两状态链的瞬态与稳态',
      diagram: 'continuous',
      question: <>
        <p>设连续时间马尔可夫链只有 0、1 两个状态，小时间内转移概率如下。求生成矩阵、任意时刻的转移矩阵和平稳分布。</p>
        {d(t`\begin{aligned}p_{01}(h)&=\lambda h+o(h)\\p_{10}(h)&=\mu h+o(h).\end{aligned}`)}
      </>,
      solution: <>
        <p>由一阶项得到 {m('Q')}。令 {m(t`s=\lambda+\mu>0`)}，有 {m('Q^2=-sQ')}，代入矩阵指数的幂级数。</p>
        {d(t`\begin{gathered}
          Q=\begin{pmatrix}-\lambda&\lambda\\\mu&-\mu\end{pmatrix}\\
          P(t)=I+c(t)Q\\
          c(t)=\frac{1-e^{-st}}{s}
        \end{gathered}`)}
        {d(t`P(t)=\begin{pmatrix}
          1-\lambda c(t)&\lambda c(t)\\
          \mu c(t)&1-\mu c(t)
        \end{pmatrix}.`)}
        <p>当 {m(t`t\to\infty`)}，两行都趋于 {m(t`\pi=(\mu/s,\lambda/s)`)}。若仅一个速率为零，稳态集中于吸收态。若两个速率均为零，则 {m('P(t)=I')}，任意初始分布均平稳。</p>
      </>,
    },
    {
      id: 'poisson-chain',
      title: '用独立增量验证马尔可夫性',
      question: <p>证明强度为 {m(t`\lambda>0`)} 的齐次泊松过程 {m(t`\{N(t),\,t\ge 0\}`)} 是连续时间齐次马尔可夫链。</p>,
      solution: <>
        <p>增量 {m('N(s+t)-N(s)')} 与时刻 {m('s')} 及以前的计数独立，且分布 {m(t`\operatorname{Pois}(\lambda t)`)} 只依赖时间间隔 {m('t')}。由当前计数 {m('i')} 到 {m('j')} 要新增 {m('j-i')} 次。</p>
        {d(t`p_{ij}(t)=
        \begin{cases}e^{-\lambda t}\dfrac{(\lambda t)^{j-i}}{(j-i)!},&j\ge i,\\[3pt]0,&j<i.\end{cases}`)}
      </>,
    },
    {
      id: 'finite-birth-death',
      title: '三状态生灭链',
      question: <p>状态空间为 {m(t`\{0,1,2\}`)}。只要未到上界，出生率均为 {m(t`\lambda>0`)}。只要未到下界，死亡率均为 {m(t`\mu>0`)}。写出生成矩阵并求稳态分布。</p>,
      solution: <>
        {d(t`Q=\begin{pmatrix}
        -\lambda&\lambda&0\\
        \mu&-(\lambda+\mu)&\lambda\\
        0&\mu&-\mu
        \end{pmatrix}.`)}
        <p>令 {m(t`r=\lambda/\mu`)}。相邻流量平衡给出 {m(t`\pi_1=r\pi_0`)}、{m(t`\pi_2=r^2\pi_0`)}，再用总和为 1 确定比例系数。</p>
        {d(t`\pi=\frac{(1,\,r,\,r^2)}{1+r+r^2}.`)}
      </>,
    },
  ],
};
