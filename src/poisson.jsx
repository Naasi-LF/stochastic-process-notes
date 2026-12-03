import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const poisson = {
  topics: [
    {
      id: 'poisson-definition',
      title: '计数过程与齐次泊松过程',
      body: <>
        <p><strong>计数过程</strong> {m('N(t)')} 表示从 {m('0')} 到时刻 {m('t')} 为止某个随机事件累计发生的次数（例如到站乘客数、来电次数）：它取非负整数值，且随时间单调不减，差值 {m('N(t)-N(s)')} 就是时间段 {m(t`(s,t]`)} 内事件发生的次数。</p>
        <p>齐次泊松过程有两种等价定义。<strong>第一种（分布定义）</strong>：从 {m('N(0)=0')} 出发，具有独立增量（互不重叠时间段内发生的次数相互独立），且任意长度为 {m('t')} 的区间 {m(t`(s,s+t]`)} 内事件发生的次数都服从参数为 {m(t`\lambda t`)} 的泊松分布（与起点 {m('s')} 无关，因此也是平稳增量过程）：</p>
        {d(t`\begin{gathered}
          N(s+t)-N(s)\sim\operatorname{Pois}(\lambda t)\\
          P(N(s+t)-N(s)=k)=e^{-\lambda t}\frac{(\lambda t)^k}{k!}
        \end{gathered}`)}
        <p><strong>第二种（微分定义 / 稀有性定义）</strong>：同样要求 {m('N(0)=0')} 且具有平稳独立增量，但把泊松分布条件换成“极短时间 {m('h')} 内的局部规律”——记 {m(t`\Delta_h N=N(t+h)-N(t)`)}，在很短的 {m('h')} 内，发生 {m('1')} 次的概率与时长成正比，同时挤进 {m('2')} 次及以上的概率可以忽略不计（高阶无穷小 {m('o(h)')}）：</p>
        {d(t`\begin{aligned}
          P(\Delta_h N=1)&=\lambda h+o(h)\\
          P(\Delta_h N\ge2)&=o(h)\\
          P(\Delta_h N=0)&=1-\lambda h+o(h)
        \end{aligned}`)}
        <p>为什么由第二种定义能推出泊松分布？记 {m(t`p_k(t)=P(N(t)=k)`)}，把 {m(t`(0,t+h]`)} 拆成前一段 {m(t`(0,t]`)} 和最后一小段 {m(t`(t,t+h]`)}：要在 {m('t+h')} 时刻恰好累计 {m('k')} 次，要么前一段已经发生 {m('k')} 次且最后 {m('h')} 内发生 {m('0')} 次，要么前一段发生 {m('k-1')} 次且最后 {m('h')} 内发生 {m('1')} 次。移项令 {m(t`h\to0`)} 就得到下面的微分方程组，结合初值 {m('p_0(0)=1')}、{m('p_k(0)=0')}（{m(t`k\ge1`)}）逐个解出来就是泊松分布：</p>
        {d(t`\begin{aligned}
          p'_0(t)&=-\lambda p_0(t)\\
          p'_k(t)&=\lambda p_{k-1}(t)-\lambda p_k(t),\quad k\ge1
        \end{aligned}`)}
      </>,
    },
    {
      id: 'count-moments',
      title: '区间计数与数字特征',
      body: <>
        <p>参数 {m(t`\lambda>0`)} 称为泊松过程的<strong>强度（或到达率）</strong>，物理意义就是<strong>单位时间内事件平均发生的次数</strong>，因为 {m('E[N(t)]=\lambda t')}。算两个时刻 {m('s,t')} 的协方差时，假设 {m(t`0\le s\le t`)}，把 {m('N(t)')} 拆成 {m('N(s)+[N(t)-N(s)]')}：新增部分与 {m('N(s)')} 独立，协方差就等于公共时间段 {m(t`(0,\min(s,t)]`)} 上计数的方差，再把 {m('m_N(s)m_N(t)')} 加回去就得到自相关函数：</p>
        {d(t`\begin{gathered}
          E[N(t)]=\operatorname{Var}(N(t))=\lambda t\\
          C_N(s,t)=\lambda\min(s,t)\\
          R_N(s,t)=\lambda^2 st+\lambda\min(s,t)
        \end{gathered}`)}
        <p>遇到求多个时刻计数的联合概率时，记住核心技巧：<strong>一定要先改写成互不重叠时间段上的增量</strong>（例如把“{m('N(1)=2')} 且 {m('N(3)=5')}”改写成“{m('N(1)=2')} 且 {m('N(3)-N(1)=3')}”），然后直接把各段的泊松概率相乘即可。</p>
      </>,
    },
    {
      id: 'waiting-times',
      title: '到达间隔与第 n 次到达时间',
      body: <>
        <p>记 {m('W_n')} 为第 {m('n')} 次事件发生的时刻（规定 {m('W_0=0')}），两次相邻事件之间的时间间隔记为 {m(t`T_n=W_n-W_{n-1}`)}。要让第一次到达晚于 {m('t')}（即 {m('T_1>t')}），等价于在 {m(t`(0,t]`)} 内一次都没发生（{m('N(t)=0')}）：</p>
        {d(t`P(T_1>t)=P(N(t)=0)=e^{-\lambda t}`)}
        <p>这说明 {m('T_1')} 服从指数分布 {m(t`\operatorname{Exp}(\lambda)`)}；再结合平稳独立增量可知，所有相邻到达间隔 {m(t`T_1,T_2,\ldots`)} <strong>相互独立且同服从参数为 {m(t`\lambda`)} 的指数分布</strong>（平均间隔为 {m(t`1/\lambda`)}）。而且由于无记忆性，从任意固定时刻开始往后等下一次事件发生，等待时间同样服从 {m(t`\operatorname{Exp}(\lambda)`)}。</p>
        <p>第 {m('n')} 次事件发生的时刻 {m(t`W_n=T_1+\cdots+T_n`)} 是 {m('n')} 个独立同分布的 {m(t`\operatorname{Exp}(\lambda)`)} 变量之和，因此服从形状参数为 {m('n')}、率参数为 {m(t`\lambda`)} 的 <strong>Gamma 分布 {m(t`\Gamma(n,\lambda)`)}</strong>（也叫 Erlang 分布）：</p>
        {d(t`\begin{gathered}
          f_{W_n}(t)=\frac{\lambda^n t^{n-1}e^{-\lambda t}}{(n-1)!},\quad t>0\\
          E[W_n]=\frac n\lambda,\qquad
          \operatorname{Var}(W_n)=\frac n{\lambda^2}
        \end{gathered}`)}
        <p>时刻与计数之间有一组非常关键的等价转换：<strong>“第 {m('n')} 次事件在时刻 {m('t')} 之前（含 {m('t')}）已经发生”完全等价于“到时刻 {m('t')} 为止至少发生了 {m('n')} 次”</strong>，做题时常靠它把连续时间概率转成离散泊松求和：</p>
        {d(t`\begin{aligned}
          P(W_n\le t)&=P(N(t)\ge n)\\
          &=1-e^{-\lambda t}\sum_{j=0}^{n-1}\frac{(\lambda t)^j}{j!}
        \end{aligned}`)}
      </>,
    },
    {
      id: 'conditioned-arrivals',
      title: '给定总次数的条件分布',
      body: <>
        <p>如果已经知道在 {m(t`(0,t]`)} 这段时间内<strong>总共恰好发生了 {m('n')} 次事件</strong>（即给定 {m('N(t)=n')}），那么这 {m('n')} 次事件具体发生在哪些时刻？结论非常漂亮：在 {m('N(t)=n')} 的条件下，{m('n')} 个到达时刻 {m(t`(W_1,\ldots,W_n)`)} 的联合分布，<strong>等同于在 {m('(0,t)')} 上独立均匀撒下 {m('n')} 个点再从小到大排好序</strong>的分布（在 {m(t`0<w_1<\cdots<w_n<t`)} 上的联合密度为 {m('n!/t^n')}）。</p>
        <p>既然等价于 {m('n')} 个独立的 {m('U(0,t)')} 均匀随机点，那么每个点落入子区间 {m(t`(a,b]\subset(0,t]`)} 的概率就是区间长度占比 {m('(b-a)/t')}。因此，在已知 {m('N(t)=n')} 的条件下，子区间 {m(t`(a,b]`)} 内的发生次数 {m('K=N(b)-N(a)')} 直接服从<strong>二项分布</strong>（如果把 {m(t`(0,t]`)} 切成多段，各段次数就服从多项分布）：</p>
        {d(t`\begin{gathered}
          K\mid N(t)=n\sim\operatorname{Bin}\!\left(n,\frac{b-a}{t}\right)\\
          W_k/t\mid N(t)=n
          \sim\operatorname{Beta}(k,n-k+1)
        \end{gathered}`)}
        <p>注意两个易错点：第一，一旦给定了总次数 {m('N(t)=n')}，条件分布里<strong>参数 {m(t`\lambda`)} 会彻底约掉</strong>，只和区间长度比例有关；第二，只有当 {m('n=1')} 时，唯一那次到达时刻 {m('W_1')} 才服从 {m('U(0,t)')} 均匀分布，当 {m(t`n\ge2`)} 时 {m('W_1')} 是 {m('n')} 个均匀点里的最小值，偏向左端，并不服从均匀分布。</p>
      </>,
    },
    {
      id: 'superposition-thinning',
      title: '叠加与分流',
      body: <>
        <p><strong>合流（叠加）</strong>：把几个相互独立的齐次泊松过程合在一起看（比如两个路口的车流汇入主干道），合成后的总计数过程仍然是齐次泊松过程，总强度等于各分流强度之和 {m(t`\lambda=\sum_j\lambda_j`)}。而且在总流中任看一次到达，它来自第 {m('i')} 个分流的概率就是强度占比 {m(t`\lambda_i/\sum_j\lambda_j`)}，各次到达来自哪个分流彼此独立——比较“哪个过程先到达”的题目用这个结论最省事。</p>
        <p><strong>分流（稀疏化）</strong>：反过来，对强度为 {m(t`\lambda`)} 的齐次泊松过程，每次事件发生时都独立地以概率 {m('p')} 归为甲类、以概率 {m('1-p')} 归为乙类（比如进店顾客以概率 {m('p')} 买东西、{m('1-p')} 不买），那么甲类计数过程与乙类计数过程不仅各自都是齐次泊松过程（强度分别为 {m(t`p\lambda`)} 和 {m(t`(1-p)\lambda`)}），而且<strong>这两个子过程之间竟然是相互独立的</strong>。</p>
      </>,
    },
    {
      id: 'nonhomogeneous',
      title: '非齐次泊松过程',
      body: <>
        <p>现实中客流或来电率往往有早晚高峰，到达率随时间变化。将常数强度换成非负可积的<strong>强度函数 {m(t`\lambda(t)`)}</strong>，保留 {m('N(0)=0')} 和独立增量，并在极短时间 {m('h')} 内满足 {m(t`P(N(t+h)-N(t)=1)=\lambda(t)h+o(h)`)}、{m(t`P(N(t+h)-N(t)\ge2)=o(h)`)}，就得到<strong>非齐次泊松过程</strong>（注意它不再具有平稳增量）。</p>
        <p>做题只需记住一个替换法则：定义<strong>均值函数（累计强度）</strong> {m(t`\Lambda(t)=\int_0^t\lambda(u)\,du`)}，把齐次泊松公式里的 {m(t`\lambda t`)} 或 {m(t`\lambda(t-s)`)} 全部替换成对应区间上的强度积分 {m(t`\Lambda(t)-\Lambda(s)=\int_s^t\lambda(u)\,du`)} 即可：</p>
        {d(t`\begin{gathered}
          N(t)-N(s)\sim\operatorname{Pois}(\Lambda(t)-\Lambda(s))\\
          E[N(t)]=\operatorname{Var}(N(t))=\Lambda(t)\\
          C_N(s,t)=\Lambda(\min(s,t))
        \end{gathered}`)}
        <p>同理，从时刻 {m('s')} 起往后等待超过 {m('t')} 仍无事件发生的概率，就是区间 {m(t`(s,s+t]`)} 内计数为 {m('0')} 的概率：</p>
        {d(t`\begin{aligned}
          &P(N(s+t)-N(s)=0)\\
          &\qquad=e^{-[\Lambda(s+t)-\Lambda(s)]}
        \end{aligned}`)}
        <p>如果在非齐次泊松过程中已知 {m('N(t)=n')}（设 {m(t`\Lambda(t)>0`)}），求前一段 {m('N(s)')}（{m('0<s<t')}）的条件分布，它依然服从二项分布，只是单次落入前段的概率从“时长占比”换成了“累计强度占比” {m(t`\Lambda(s)/\Lambda(t)`)}。</p>
      </>,
    },
    {
      id: 'compound',
      title: '复合泊松过程',
      body: <>
        <p>普通泊松过程每次事件发生时计数只加 {m('1')}；如果每次事件发生时都带来一个随机大小的收益或冲击 {m('Y_i')}（例如每位到店顾客的消费金额、每次理赔的赔付额），到时刻 {m('t')} 为止的累计总量 {m(t`S(t)=\sum_{i=1}^{N(t)}Y_i`)} 就称为<strong>复合泊松过程</strong>，其中 {m('N(t)')} 是强度为 {m(t`\lambda`)} 的齐次泊松过程，{m(t`Y_1,Y_2,\ldots`)} 独立同分布且与 {m('N(t)')} 独立。</p>
        <p>复合泊松过程依然具有<strong>平稳独立增量</strong>。直接套用第一章“随机和”的结论（这里项数 {m(t`N(t)\sim\operatorname{Pois}(\lambda t)`)} 的均值与方差都是 {m(t`\lambda t`)}，概率母函数为 {m(t`G_{N(t)}(z)=e^{\lambda t(z-1)}`)}），立刻得到它的特征函数、均值与方差（二阶矩存在时）：</p>
        {d(t`\begin{gathered}
          \varphi_{S(t)}(u)=\exp\{\lambda t[\varphi_Y(u)-1]\}\\
          E[S(t)]=\lambda t E[Y]\\
          \operatorname{Var}(S(t))=\lambda t E[Y^2]
        \end{gathered}`)}
        <p>背公式时重点盯住方差：<strong>{m(t`\operatorname{Var}(S(t))=\lambda t\,E[Y^2]`)} 里面乘的是二阶原点矩 {m(t`E[Y^2]=(\operatorname{Var}(Y)+(EY)^2)`)}，而不是 {m(t`\operatorname{Var}(Y)`)}！</strong>原因正是前面随机和方差公式里 {m(t`\sigma_Y^2(\lambda t)+\mu_Y^2(\lambda t)=\lambda t(\sigma_Y^2+\mu_Y^2)=\lambda t E[Y^2]`)}。又因为它是从 {m('0')} 出发的独立增量过程，自协方差直接就是 {m(t`C_S(s,t)=\lambda\min(s,t)E[Y^2]`)}。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'race-between-processes',
      title: '两股到达流谁先发生',
      question: <p>两独立齐次泊松过程的强度为 {m(t`\lambda_1,\lambda_2`)}。求过程 1 的第 {m('k')} 次到达早于过程 2 第一次到达的概率。</p>,
      solution: <>
        <p>在总到达流中，每次到达来自过程 1 的概率为 {m(t`\lambda_1/(\lambda_1+\lambda_2)`)}，各次来源独立。所求事件等价于前 {m('k')} 次都来自过程 1。</p>
        {d(t`P(W_k^{(1)}<W_1^{(2)})=\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k`)}
      </>,
    },
    {
      id: 'conditioned-interval',
      title: '已知终点计数求中间计数',
      question: <p>设 {m('0<s<t')}，已知 {m('N(t)=n')}，求 {m('N(s)=k')} 的条件概率，以及第 {m('k')} 次到达在 {m('s')} 之前的条件概率（第二问取 {m(t`1\le k\le n`)}）。</p>,
      solution: <>
        <p>令 {m('r=s/t')}。独立增量使联合事件的概率等于前段 {m('k')} 次与后段 {m('n-k')} 次的概率乘积。除以总计数的概率，化简为</p>
        {d(t`\begin{aligned}
          &P(N(s)=k\mid N(t)=n)\\
          &\qquad=\binom nk r^k(1-r)^{n-k}
        \end{aligned}`)}
        <p>{m(t`W_k\le s`)} 等价于 {m(t`N(s)\ge k`)}，因此第二问为 {m(t`\sum_{j=k}^{n}\binom nj r^j(1-r)^{n-j}`)}。</p>
      </>,
    },
    {
      id: 'periodic-rate',
      title: '随时间变化的到达强度',
      question: <p>设非齐次泊松过程的强度为 {m(t`\lambda(t)=\tfrac12(1+\cos\omega t)`)}，其中 {m(t`\omega\ne0`)}。求时刻 {m('t')} 的累计计数均值和方差。</p>,
      solution: <>
        <p>累计计数服从泊松分布，均值和方差都等于累计强度。</p>
        {d(t`\Lambda(t)=\frac12\left(t+\frac{\sin(\omega t)}{\omega}\right)`)}
      </>,
    },
    {
      id: 'compound-sales',
      title: '随机客流下的营业额',
      question: <p>顾客以每小时 5 人的强度按泊松过程到达。每人的消费独立地取 20 元或 50 元，各以概率 {m('1/2')} 发生，且与客流独立。求两小时营业额的均值和方差。</p>,
      solution: <>
        <p>两小时累计强度为 10。单次消费的均值为 35 元，二阶原点矩为 {m(t`(20^2+50^2)/2=1450`)}。</p>
        {d(t`\begin{gathered}
          E[S(2)]=350\\
          \operatorname{Var}(S(2))=14500
        \end{gathered}`)}
      </>,
    },
  ],
};
