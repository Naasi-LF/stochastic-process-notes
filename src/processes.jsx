import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const processes = {
  topics: [
    {
      id: 'process-definition',
      title: '参数集、状态空间与样本轨道',
      body: <>
        <p>随机过程 {m(t`\{X(t),t\in T\}`)} 就是一族随参数变化的随机变量，用于描述随时间演化的随机现象。其中 {m('T')} 称为<strong>参数集</strong>（通常代表时间），过程在各个时刻所有可能取到的值合起来称为<strong>状态空间</strong> {m('S')}。</p>
        <p>把随机过程写全了其实是二元函数 {m(t`X(t,\omega)`)}，可以从两个角度看它：<strong>横着固定一次试验结果 {m(t`\omega`)}</strong>，随时间 {m('t')} 画出的一条确定曲线 {m(t`t\mapsto X(t,\omega)`)} 叫作一条<strong>样本轨道</strong>（或样本函数，比如某一只股票一天的走势图）；<strong>竖着固定某个时刻 {m('t')}</strong>，在所有试验结果上看 {m(t`\omega\mapsto X(t,\omega)`)}，它就是一个普通的随机变量。</p>
        <p>按时间 {m('T')}（离散 / 连续）和状态 {m('S')}（离散 / 连续）两两组合，随机过程可分为四类：比如随机序列（离散时间马氏链）时间和状态都离散；泊松计数过程时间连续、状态取整数；布朗运动时间和状态都连续。注意“时间连续”只表示在任意时刻都有取值，不代表样本轨道一定连续，轨道完全可以发生跳跃。</p>
      </>,
    },
    {
      id: 'finite-dimensional-laws',
      title: '有限维分布与存在定理',
      body: <>
        <p>随机过程有无穷多个时刻，怎么从概率上完整刻画它？办法是任选有限个时刻 {m(t`t_1,\ldots,t_n\in T`)}，考察这几个时刻组成的随机向量 {m(t`(X(t_1),\ldots,X(t_n))`)} 的联合分布；把所有有限时刻组合的联合分布合在一起，就称为过程的<strong>有限维分布族</strong>。注意一维分布 {m('F_t(x)')} 只能反映单个时刻的取值情况，必须靠多维联合分布才能刻画不同时刻之间的关联：</p>
        {d(t`\begin{gathered}
          F_{t_1,\ldots,t_n}(x_1,\ldots,x_n)\\
          =P(X(t_1)\le x_1,\ldots,X(t_n)\le x_n)
        \end{gathered}`)}
        <p>一组人为给定的有限维分布族要想自洽，必须满足两条直观条件：一是<strong>对称性</strong>，把时刻 {m('t_k')} 和对应的变量 {m('x_k')} 成对调换顺序，描述的是同一件事，分布函数值不变；二是<strong>相容性</strong>，从更多时刻的联合分布里把某几个时刻消掉（对分布函数而言，就是把不关心的那些分量的上界令为 {m(t`+\infty`)}），算出来的边缘分布必须与只看剩余时刻的分布一致。</p>
        <p>柯尔莫哥洛夫存在定理指出：只要一族有限维分布满足对称性与相容性，就一定存在某个随机过程以它为有限维分布族。实战中也常用下面的<strong>联合特征函数族</strong>来等价刻画有限维分布：</p>
        {d(t`\begin{gathered}
          \varphi_{t_1,\ldots,t_n}(u_1,\ldots,u_n)\\
          =E\!\left[\exp\!\left(i\sum_{k=1}^n u_k X(t_k)\right)\right]
        \end{gathered}`)}
      </>,
    },
    {
      id: 'second-order',
      title: '均值、方差、自相关与自协方差',
      body: <>
        <p>很多时候很难写出完整的有限维分布，工程与课堂上最常用一阶矩和二阶矩来抓主要特征。若每个时刻都有 {m(t`E[X(t)^2]<\infty`)}，称 {m('X(t)')} 为<strong>二阶矩过程</strong>。把每个时刻的期望连起来就是<strong>均值函数</strong> {m(t`m_X(t)=E[X(t)]`)}，表示过程的平均走势；任取两个时刻 {m('s,t')}，直接相乘取期望是<strong>自相关函数</strong> {m('R_X(s,t)')}，先各自减去均值再相乘取期望就是<strong>自协方差函数</strong> {m('C_X(s,t)')}：</p>
        {d(t`\begin{gathered}
          R_X(s,t)=E[X(s)X(t)]\\
          C_X(s,t)=R_X(s,t)-m_X(s)m_X(t)\\
          \operatorname{Var}(X(t))=C_X(t,t)
        \end{gathered}`)}
        <p>注意随机过程课里的“自相关函数”指的是<strong>未减去均值</strong>的乘积期望 {m('E[X(s)X(t)]')}，别和统计里的“相关系数”混为一谈；当两个时刻取相同时（{m('s=t')}），自协方差 {m('C_X(t,t)')} 就是方差 {m(t`\operatorname{Var}(X(t))`)}，自相关 {m('R_X(t,t)')} 就是二阶矩 {m(t`E[X(t)^2]`)}。实过程的 {m('R_X')} 和 {m('C_X')} 都是关于 {m('s,t')} 的对称函数，且在任意有限个时刻构成的协方差矩阵都是半正定的。</p>
      </>,
    },
    {
      id: 'cross-complex',
      title: '互相关、互协方差与复随机过程',
      body: <>
        <p>同时考察两个实过程 {m('X(t)')} 与 {m('Y(t)')} 时，它们在不同时刻之间的关联用<strong>互相关函数</strong> {m(t`R_{XY}(s,t)=E[X(s)Y(t)]`)} 和<strong>互协方差函数</strong> {m(t`C_{XY}(s,t)=R_{XY}(s,t)-m_X(s)m_Y(t)`)} 描述。注意下标与时刻要跟着一起换：{m(t`R_{XY}(s,t)=R_{YX}(t,s)`)}，互协方差也一样；若处处有 {m('C_{XY}(s,t)=0')}，称两过程互不相关。</p>
        <p>对于复值随机过程 {m('Z(t)=X(t)+iY(t)')}，均值照常取 {m(t`m_Z(t)=m_X(t)+i m_Y(t)`)}，但<strong>算相关函数和协方差函数时，第二个因子必须取复共轭</strong>（这样才能保证 {m('s=t')} 时算出来的方差 {m(t`C_Z(t,t)=E[|Z(t)-m_Z(t)|^2]`)} 是非负实数）。相应地，对调 {m('s,t')} 时要多带一个共轭号，即 {m(t`R_Z(s,t)=\overline{R_Z(t,s)}`)}、{m(t`C_Z(s,t)=\overline{C_Z(t,s)}`)}：</p>
        {d(t`\begin{gathered}
          R_{ZW}(s,t)=E[Z(s)\overline{W(t)}]\\
          C_{ZW}(s,t)=R_{ZW}(s,t)-m_Z(s)\overline{m_W(t)}\\
          \operatorname{Var}(Z(t))=E[|Z(t)-m_Z(t)|^2]
        \end{gathered}`)}
      </>,
    },
    {
      id: 'increments-markov',
      title: '独立增量、正交增量与马尔可夫性',
      body: <>
        <p>只要任意几段互不重叠的时间区间上的变化量 {m(t`X(t_k)-X(t_{k-1})`)} 相互独立，就称该过程具有<strong>独立增量</strong>；如果在此基础上，增量 {m('X(t)-X(s)')} 的概率分布只取决于时间跨度 {m('t-s')}，而与起点 {m('s')} 在哪儿无关，就叫<strong>平稳独立增量过程</strong>（泊松过程和维纳过程都是典型代表）。</p>
        <p>把“独立”放宽到二阶矩：对零均值的二阶矩过程，若互不重叠区间上增量的乘积期望为 {m('0')}，则称为<strong>正交增量</strong>（显然零均值的独立增量必是正交增量）。如果过程从初值 {m('X(a)=0')} 出发且具有独立增量（或零均值正交增量），算 {m('C_X(s,t)')} 时有一个固定套路：假设 {m(t`s\le t`)}，把 {m('X(t)')} 拆成 {m('X(s)+[X(t)-X(s)]')}，由于后一段增量与 {m('X(s)=X(s)-X(a)')} 不相关，交叉项直接消掉，只剩下公共时间段上的方差：</p>
        {d(t`C_X(s,t)=\operatorname{Var}(X(\min(s,t)))`)}
        <p><strong>马尔可夫性（无后效性）</strong>是指：一旦知道了现在的取值，将来的条件分布就只和“现在”有关，而与“过去是怎么走到现在的”无关。凡是初值固定的独立增量过程，天然具有马尔可夫性——因为 {m('X(t)=X(s)+[X(t)-X(s)]')}，已知现在的 {m('X(s)')} 后，未来的增量与过去完全独立；但反过来，一般的马尔可夫过程未必有独立增量。</p>
      </>,
    },
    {
      id: 'stationarity',
      title: '严平稳、宽平稳与白噪声',
      body: <>
        <p>“平稳”通俗讲就是统计规律不随时间推移而改变。<strong>严平稳（狭义平稳）</strong>要求最高：任取有限个时刻，把它们整体平移任意时长 {m('h')} 后，联合分布完全不变。<strong>宽平稳（广义平稳）</strong>只看前两阶矩，要求三条：① 二阶矩有限；② 均值函数是不随时间变的常数；③ 自相关函数（及自协方差）只依赖两个时刻的时间差 {m(t`\tau=t-s`)}：</p>
        {d(t`m_X(t)=m,\qquad R_X(s,t)=r_X(t-s)`)}
        <p>做题判断宽平稳时，就按这三步依次检验：先算 {m('E[X(t)]')} 看是不是常数，再算 {m('R_X(s,t)')} 看化简后是不是只含 {m('t-s')}（顺便看 {m('s=t')} 时二阶矩是否有限）。注意两者的关系：严平稳过程只要二阶矩存在，一定是宽平稳；但宽平稳一般推不出严平稳（高斯过程除外）。</p>
        <p>最简单的宽平稳序列是<strong>离散白噪声</strong>：各时刻均值为 {m('0')}、方差同为 {m(t`\sigma^2`)}，且不同时刻互不相关，其自相关函数只在时差为 {m('0')} 处非零，即 {m(t`r(k)=\sigma^2\mathbf 1_{\{k=0\}}`)}。若白噪声还是高斯过程（高斯白噪声），则不同时刻之间直接相互独立。</p>
      </>,
    },
    {
      id: 'gaussian-process',
      title: '高斯过程',
      body: <>
        <p>如果从过程里任选有限个时刻 {m(t`t_1,\ldots,t_n`)}，组成的随机向量 {m(t`(X(t_1),\ldots,X(t_n))`)} 都服从<strong>多元正态分布</strong>，就称 {m('X(t)')} 为<strong>高斯过程（正态过程）</strong>。注意：光验证每个单独时刻 {m('X(t)')} 服从一维正态是不够的，必须是任意有限个时刻合起来都服从联合正态。</p>
        <p>因为多元正态分布完全由均值向量和协方差矩阵决定，所以高斯过程的所有有限维分布完全由<strong>均值函数 {m('m_X(t)')} 和协方差函数 {m('C_X(s,t)')}</strong> 唯一确定。由此直接带来两条好用的推论：第一，对高斯过程而言，<strong>宽平稳与严平稳完全等价</strong>（因为均值常数、协方差只看时差，就已经锁死了平移不变的联合正态分布）；第二，高斯过程的正交增量与独立增量等价。</p>
      </>,
    },
    {
      id: 'wiener-process',
      title: '维纳过程（布朗运动）',
      body: <>
        <p><strong>维纳过程</strong> {m('W(t)')} 是刻画连续随机游动与噪声扩散的基本模型：它从 {m('W(0)=0')} 出发，样本轨道处处连续，具有独立增量，且在任意时间段 {m(t`0\le s<t`)} 上的增量服从均值为 {m('0')}、方差与时长成正比的正态分布（当 {m(t`\sigma^2=1`)} 时称为<strong>标准布朗运动</strong>）：</p>
        {d(t`\begin{gathered}
          W(t)-W(s)\sim N(0,\sigma^2(t-s))\\
          C_W(s,t)=\sigma^2\min(s,t)
        \end{gathered}`)}
        <p>令 {m('s=0')} 即知单时刻分布为 {m(t`W(t)\sim N(0,\sigma^2t)`)}；协方差公式 {m(t`\sigma^2\min(s,t)`)} 直接由前面“初值为 {m('0')} 的独立增量过程协方差等于较早时刻方差”秒出。维纳过程既是高斯过程，也是马尔可夫过程；注意它虽然具有<strong>平稳增量</strong>，但过程自身的方差 {m(t`\operatorname{Var}(W(t))=\sigma^2t`)} 随时间一直变大，因此<strong>维纳过程本身不是平稳过程</strong>。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'random-slope',
      title: '随机直线的有限维分布',
      question: <p>设 {m('X(t)=tV')}，{m('P(V=1)=0.6')}、{m('P(V=-1)=0.4')}。求 {m('X(1.5)')}、{m('X(2)')} 的分布函数以及它们的联合分布函数。</p>,
      solution: <>
        <p>两个时刻共用同一个 {m('V')}。当 {m('a>0')} 时，{m('X(a)')} 取值 {m('-a,a')}，概率分别为 0.4、0.6，因此</p>
        {d(t`F_a(x)=0.4\,\mathbf 1_{\{x\ge-a\}}
          +0.6\,\mathbf 1_{\{x\ge a\}}`)}
        <p>二元向量只取 {m('(-1.5,-2)')} 与 {m('(1.5,2)')}，故</p>
        {d(t`\begin{aligned}
          F_{1.5,2}(x,y)
          &=0.4\,\mathbf 1_{\{x\ge-1.5,\ y\ge-2\}}\\
          &\quad+0.6\,\mathbf 1_{\{x\ge1.5,\ y\ge2\}}.
        \end{aligned}`)}
      </>,
    },
    {
      id: 'harmonic-process',
      title: '正弦与余弦叠加过程',
      question: <p>设 {m(t`X(t)=Y\cos(\theta t)+Z\sin(\theta t)`)}，{m('Y,Z')} 独立、零均值且方差同为 {m(t`\sigma^2`)}。求均值和协方差，判断是否宽平稳。</p>,
      solution: <>
        <p>均值为 0，展开 {m('E[X(s)X(t)]')} 时混合项因独立和零均值消失。</p>
        {d(t`\begin{aligned}
          &C_X(s,t)\\
          &=\sigma^2\cos(\theta s)\cos(\theta t)\\
          &\quad+\sigma^2\sin(\theta s)\sin(\theta t)\\
          &=\sigma^2\cos(\theta(t-s))
        \end{aligned}`)}
        <p>均值为常数，协方差只依赖时差，所以宽平稳。</p>
      </>,
    },
    {
      id: 'gaussian-line',
      title: '正态线性组合过程',
      question: <p>设 {m('X(t)=Y+tZ')}，{m('Y,Z')} 是独立的标准正态变量。求一维分布，并在 {m(t`s\ne t`)} 时确定 {m('(X(s),X(t))')} 的联合分布。</p>,
      solution: <>
        <p>每个有限维向量都是 {m('(Y,Z)')} 的线性变换，故为高斯过程。边缘分布为 {m('X(t)\\sim N(0,1+t^2)')}。两时刻协方差为 {m('1+st')}，因此</p>
        {d(t`\begin{gathered}
          (X(s),X(t))^\mathsf{T}\sim N_2(0,\Sigma)\\
          \Sigma=\begin{pmatrix}
            1+s^2&1+st\\1+st&1+t^2
          \end{pmatrix}
        \end{gathered}`)}
        <p>{m(t`\det\Sigma=(s-t)^2>0`)}，代入二元正态密度即可。</p>
      </>,
    },
    {
      id: 'complex-harmonics',
      title: '复谐波过程的相关函数',
      question: <p>设 {m(t`Z(t)=\sum_{k=1}^n A_k e^{i\omega_k t}`)}，其中 {m('A_k')} 相互独立、均值为 0、方差为 {m(t`\sigma_k^2`)}。求均值和自相关。</p>,
      solution: <>
        <p>均值为 0。对第二个因子取共轭后，不同指标的项期望为 0，只剩同指标项。</p>
        {d(t`R_Z(s,t)=\sum_{k=1}^n\sigma_k^2e^{i\omega_k(s-t)}`)}
      </>,
    },
  ],
};
