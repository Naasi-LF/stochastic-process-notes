import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const probability = {
  topics: [
    {
      id: 'probability-space',
      title: '样本空间、事件与概率公理',
      body: <>
        <p>一次随机试验所有可能出现的基本结果合起来称为样本空间 {m(t`\Omega`)}。我们关心的某类结果就是随机事件，对应 {m(t`\Omega`)} 的可测子集。所有能赋概率的事件构成事件域 {m(t`\mathcal F`)}：它包含必然事件 {m(t`\Omega`)}，并且对“取对立事件（补集）”和“可列无穷个事件取并”封闭，因此对可列交也封闭。</p>
        <p>把样本空间、事件域与概率合在一起，就是概率空间 {m(t`(\Omega,\mathcal F,P)`)}。概率 {m('P')} 必须满足三条公理：非负性 {m(t`P(A)\ge0`)}、规范性 {m(t`P(\Omega)=1`)}，以及<strong>可列可加性</strong>——当一列事件 {m(t`A_1,A_2,\ldots`)} 两两互斥（不可能同时发生）时，它们并事件的概率等于各自概率之和：</p>
        {d(t`P\!\left(\bigcup_{i\ge1} A_i\right)=\sum_{i\ge1}P(A_i)`)}
        <p>由这三条公理可以推出常用性质：不可能事件的概率 {m(t`P(\varnothing)=0`)}，对立事件概率 {m(t`P(A^c)=1-P(A)`)}，以及任意两事件并的加法公式（相加后要扣掉重复算了一次的重叠部分）。此外，概率还具有连续性：若一列事件单调递增或单调递减，则极限事件的概率就等于各项概率的极限。</p>
        {d(t`\begin{aligned}
          P(A\cup B)&=P(A)+P(B)\\
          &\quad-P(A\cap B)
        \end{aligned}`)}
      </>,
    },
    {
      id: 'conditional-probability',
      title: '条件概率、全概率与独立性',
      body: <>
        <p>当 {m('P(A)>0')} 时，已知事件 {m('A')} 已经发生的前提下，{m('B')} 发生的<strong>条件概率</strong>定义为 {m(t`P(B\mid A)=P(A\cap B)/P(A)`)}——直观上就是把样本范围缩小到 {m('A')} 内部，看 {m(t`A\cap B`)} 在其中占多大比例。把分母移过去就得到乘法公式 {m(t`P(A\cap B)=P(A)P(B\mid A)`)}；求多个事件同时发生的概率时，可以按先后顺序一步步拆成条件概率连乘。</p>
        <p>如果事件组 {m(t`\{A_i\}`)} 两两互斥，且并起来刚好覆盖整个样本空间（即构成一个“划分”或完备事件组），算复杂事件 {m('B')} 的概率时可以分两步走：正向求结果用<strong>全概率公式</strong>，按不同原因 {m('A_i')} 分类计算再加总；反向追原因用<strong>贝叶斯公式</strong>，已知观测到了结果 {m('B')}，倒推它是由某个特定原因 {m('A_j')} 引起的概率：</p>
        {d(t`\begin{gathered}
          P(B)=\sum_i P(B\mid A_i)P(A_i)\\
          P(A_j\mid B)=\frac{P(B\mid A_j)P(A_j)}{P(B)}
        \end{gathered}`)}
        <p>若 {m(t`P(A\cap B)=P(A)P(B)`)}，说明 {m('A')} 发不发生不影响 {m('B')} 的概率，称两事件<strong>独立</strong>。对于三个及以上的事件，“相互独立”比“两两独立”严格得多：要求从中任选两个、三个乃至任意多个事件，它们同时发生的概率都等于各自概率的乘积；仅仅两两独立，一般推不出相互独立。</p>
      </>,
    },
    {
      id: 'random-variables',
      title: '随机变量、分布函数与变量变换',
      body: <>
        <p>随机变量 {m('X')} 是把每个试验结果映射成实数的函数。它的<strong>分布函数</strong>定义为 {m(t`F_X(x)=P(X\le x)`)}，表示 {m('X')} 落在 {m('x')} 及其左侧的累计概率。任何分布函数都单调不减、右连续，且在 {m(t`-\infty`)} 处趋于 {m('0')}、在 {m(t`+\infty`)} 处趋于 {m('1')}。利用分布函数可以求区间概率和单点概率（其中 {m('F_X(x-)')} 表示 {m('x')} 处的左极限）：</p>
        {d(t`\begin{gathered}
          P(a<X\le b)=F_X(b)-F_X(a)\\
          P(X=x)=F_X(x)-F_X(x-)
        \end{gathered}`)}
        <p><strong>离散型</strong>随机变量只取有限个或可列个值，用分布律 {m(t`p_k=P(X=x_k)`)} 描述，其分布函数呈阶梯状，每经过一个取值点 {m('x_k')} 就向上跳跃 {m('p_k')}。<strong>连续型</strong>随机变量由概率密度 {m('f_X(x)')} 描述，满足 {m(t`F_X(x)=\int_{-\infty}^{x}f_X(u)\,du`)}，其中 {m(t`f_X(x)\ge0`)} 且全实轴积分为 {m('1')}；由于单点积分面积为 {m('0')}，连续型变量取任意单个具体数值的概率都是 {m('0')}。</p>
        <p>已知 {m('X')} 的分布，求函数 {m('Y=g(X)')} 的分布时，最稳妥的通用做法是先算分布函数 {m(t`F_Y(y)=P(g(X)\le y)`)} 再求导。若 {m('X')} 是连续型，且 {m('g')} 在取值区间上严格单调可导（反函数 {m(t`g^{-1}`)} 可导），也可以直接套变量变换公式（注意导数外面一定要加绝对值）：</p>
        {d(t`f_Y(y)=f_X(g^{-1}(y))\,\lvert(g^{-1})'(y)\rvert`)}
      </>,
    },
    {
      id: 'joint-distributions',
      title: '联合分布、边缘分布与条件分布',
      body: <>
        <p>同时研究两个随机变量时，用<strong>联合分布函数</strong> {m(t`F_{X,Y}(x,y)=P(X\le x,Y\le y)`)} 刻画它们共同取值的规律。如果只想单独看其中一个变量（比如 {m('X')}），不管另一个变量取什么值（在联合分布函数里令 {m(t`y\to+\infty`)}），就得到<strong>边缘分布</strong>。具体算的时候遵循“求谁的边缘，就把另一个变量消掉”——离散型对另一个变量求和，连续型对另一个变量积分：</p>
        {d(t`\begin{gathered}
          p_X(x_i)=\sum_j p_{X,Y}(x_i,y_j)\\
          f_X(x)=\int_{\mathbb R}f_{X,Y}(x,y)\,dy
        \end{gathered}`)}
        <p>在已知 {m('Y=y')} 的前提下（要求该处的边缘概率或边缘密度大于 {m('0')}），{m('X')} 的<strong>条件分布</strong>就是“联合除以边缘”：离散型用联合概率除以边缘概率，连续型用联合密度除以边缘密度：</p>
        {d(t`f_{X\mid Y=y}(x)=\frac{f_{X,Y}(x,y)}{f_Y(y)}`)}
        <p>{m('X')} 与 {m('Y')} <strong>相互独立</strong>，当且仅当联合分布函数恒等于两个边缘分布函数的乘积 {m(t`F_{X,Y}(x,y)=F_X(x)F_Y(y)`)}。实际做题时，直接看联合分布律能不能拆成 {m(t`p_X(x_i)p_Y(y_j)`)}，或者联合密度能不能拆成关于 {m('x')} 与关于 {m('y')} 的两部分乘积（注意连续型的非零取值区域也必须是互不牵制的矩形区域）。</p>
      </>,
    },
    {
      id: 'discrete-distributions',
      title: '常见离散分布',
      body: <>
        <p>下面统一记单次成功概率为 {m('p')}，失败概率为 {m('q=1-p')}。注意几何分布与负二项分布在不同书里有两种记法，课上统一按“直到达标为止所做的<strong>总试验次数</strong>（包含最后成功那一次）”来计数。</p>
        <dl className="distribution-list">
          <div><dt>伯努利</dt><dd><p>单次成败试验（两点分布）：{m(t`P(X=k)=p^k q^{1-k}`)}，{m(t`k=0,1`)}。均值 {m('p')}，方差 {m('pq')}。</p></dd></div>
          <div><dt>二项</dt><dd><p>{m('n')} 次独立重复试验中成功的次数：{m(t`P(X=k)=\binom nk p^k q^{n-k}`)}，{m(t`0\le k\le n`)}。均值 {m('np')}，方差 {m('npq')}。</p></dd></div>
          <div><dt>泊松</dt><dd><p>常用于刻画单位时间内随机事件发生的次数：{m(t`P(X=k)=e^{-\lambda}\lambda^k/k!`)}，{m(t`k\ge0`)}。均值和方差都等于 {m(t`\lambda`)}。</p></dd></div>
          <div><dt>几何</dt><dd><p>重复试验直到<strong>首次成功</strong>所需的总次数：{m(t`P(X=k)=q^{k-1}p`)}，{m(t`k\ge1`)}。均值 {m('1/p')}，方差 {m('q/p^2')}。具有无记忆性（前面失败了多少次，不影响后续还要再试几次）。</p></dd></div>
          <div><dt>负二项</dt><dd><p>重复试验直到<strong>第 {m('r')} 次成功</strong>所需的总次数：{m(t`P(X=k)=\binom{k-1}{r-1}p^r q^{k-r}`)}，{m(t`k\ge r`)}。均值 {m('r/p')}，方差 {m('rq/p^2')}。</p></dd></div>
        </dl>
        <p>可加性与极限近似：相互独立且成功概率 {m('p')} 相同的二项变量相加，仍服从二项分布（试验次数相加）；相互独立的泊松变量相加，仍服从泊松分布（参数 {m(t`\lambda`)} 相加）。当二项分布的 {m(t`n\to\infty`)}、{m(t`p_n\to0`)} 且 {m(t`np_n\to\lambda`)} 时，极限就是泊松分布 {m(t`\operatorname{Pois}(\lambda)`)}。</p>
      </>,
    },
    {
      id: 'continuous-distributions',
      title: '常见连续分布',
      body: <>
        <p>下列概率密度在标明的区间之外均为 {m('0')}。注意 Gamma 分布这里采用“形状参数 {m('a')}、率参数 {m('b')}”的写法（即指数项为 {m(t`e^{-bx}`)}，有的书用尺度参数 {m(t`\theta=1/b`)}，背均值方差时注意区分）。</p>
        <dl className="distribution-list">
          <div><dt>均匀</dt><dd><p>在区间内等可能取值：{m(t`f(x)=1/(b-a)`)}，{m(t`a<x<b`)}。均值 {m('(a+b)/2')}，方差 {m('(b-a)^2/12')}。</p></dd></div>
          <div><dt>正态</dt><dd><p>记为 {m(t`X\sim N(\mu,\sigma^2)`)}，定义在整个实轴上，标准化后 {m(t`Z=(X-\mu)/\sigma\sim N(0,1)`)}。</p><p>{m(t`f(x)=\frac{1}{\sqrt{2\pi}\sigma}e^{-(x-\mu)^2/(2\sigma^2)}`)}</p></dd></div>
          <div><dt>指数</dt><dd><p>常表示独立随机事件的等待时间：{m(t`f(x)=\lambda e^{-\lambda x}`)}，{m('x>0')}。均值 {m(t`1/\lambda`)}，方差 {m(t`1/\lambda^2`)}。它是唯一具有<strong>无记忆性</strong>的连续分布。</p></dd></div>
          <div><dt>瑞利</dt><dd><p>两个独立同方差零均值正态变量的模长分布：{m(t`f(x)=\frac{x}{\sigma^2}e^{-x^2/(2\sigma^2)}`)}，{m('x>0')}。均值 {m(t`\sigma\sqrt{\pi/2}`)}，方差 {m(t`(2-\pi/2)\sigma^2`)}。</p></dd></div>
          <div><dt>Gamma</dt><dd><p>{m(t`f(x)=\frac{b^a}{\Gamma(a)}x^{a-1}e^{-bx}`)}，{m('x>0')}。均值 {m('a/b')}，方差 {m('a/b^2')}。</p></dd></div>
          <div><dt>卡方</dt><dd><p>{m('k')} 个独立标准正态变量的平方和，记为 {m(t`\chi_k^2`)}，其实就是 {m(t`\Gamma(k/2,1/2)`)} 的特例。均值 {m('k')}，方差 {m('2k')}。</p></dd></div>
          <div><dt>Beta</dt><dd><p>定义在 {m('(0,1)')} 上的比例分布：{m(t`f(x)=\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)}`)}，{m('0<x<1')}。均值 {m('a/(a+b)')}。</p><p>{m(t`\operatorname{Var}(X)=\frac{ab}{(a+b)^2(a+b+1)}`)}</p></dd></div>
        </dl>
        <p>其中 Beta 函数满足 {m(t`B(a,b)=\Gamma(a)\Gamma(b)/\Gamma(a+b)`)}。指数分布 {m(t`\operatorname{Exp}(\lambda)`)} 就是形状参数 {m('a=1')} 的 {m(t`\Gamma(1,\lambda)`)}；若干个相互独立且率参数同为 {m('b')} 的 Gamma 变量相加，仍服从率参数为 {m('b')} 的 Gamma 分布（形状参数相加），因此 {m('n')} 个独立同分布的 {m(t`\operatorname{Exp}(\lambda)`)} 之和就服从 {m(t`\Gamma(n,\lambda)`)}。</p>
      </>,
    },
    {
      id: 'moments',
      title: '期望、方差、协方差与相关系数',
      body: <>
        <p><strong>数学期望</strong>是以概率为权重的平均值。计算函数 {m('g(X)')} 的期望时，不用先求 {m('g(X)')} 的分布，直接用原分布加权即可：离散型算 {m(t`\sum_k g(x_k)p_k`)}，连续型算 {m(t`\int_{\mathbb R} g(x)f_X(x)\,dx`)}。期望具有<strong>线性性</strong>——无论 {m('X,Y')} 是否独立，总有 {m('E[aX+bY]=aEX+bEY')}。</p>
        <p><strong>方差</strong> {m(t`\operatorname{Var}(X)=E[(X-EX)^2]`)} 刻画单个变量围绕均值的离散程度；<strong>协方差</strong> {m(t`\operatorname{Cov}(X,Y)=E[(X-EX)(Y-EY)]`)} 刻画两个变量同增同减或一增一减的线性联动关系。做题时最常用的是把它们拆成矩来算：</p>
        {d(t`\begin{gathered}
          \operatorname{Var}(X)=E[X^2]-(EX)^2\\
          \operatorname{Cov}(X,Y)=E[XY]-EX\,EY
        \end{gathered}`)}
        <p>算线性组合的方差时，系数提出来要平方，且不能漏掉交叉的协方差项（只有两变量不相关时交叉项才消失）：</p>
        {d(t`\begin{aligned}
          &\operatorname{Var}(aX+bY)\\
          &=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)\\
          &\quad+2ab\operatorname{Cov}(X,Y)
        \end{aligned}`)}
        <p>当标准差非零时，把协方差除以两个标准差之积，就得到无量纲的<strong>相关系数</strong> {m(t`\rho_{XY}=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)`)}，其取值一定在 {m('[-1,1]')} 之间。如果两变量相互独立（且二阶矩存在），则必然有 {m(t`\operatorname{Cov}(X,Y)=0`)}（称为<strong>不相关</strong>）；但反过来不成立——协方差为 {m('0')} 只代表没有线性关系，一般推不出相互独立。</p>
      </>,
    },
    {
      id: 'multivariate-normal',
      title: '多元正态分布',
      body: <>
        <p>{m('d')} 维随机向量 {m(t`X\sim N_d(\mu,\Sigma)`)} 服从多元正态分布，等价于它的任意线性组合都服从一维正态分布（允许方差为 {m('0')} 的常数退化情形）。多元正态分布完全由<strong>均值向量</strong> {m(t`\mu`)} 和<strong>协方差矩阵</strong> {m(t`\Sigma`)} 唯一决定，对它做任意仿射变换，结果依然服从正态分布：</p>
        {d(t`AX+b\sim N(A\mu+b,\ A\Sigma A^\mathsf{T})`)}
        <p>多元正态的任意边缘分布仍是正态分布。它最重要的一条性质是：<strong>在联合正态的前提下，“不相关”与“相互独立”完全等价</strong>（协方差为 {m('0')} 就能直接推出独立；但注意，仅知道 {m('X')} 和 {m('Y')} 各自服从正态，拼在一起未必是联合正态）。当 {m(t`\Sigma`)} 正定时，记 {m(t`u=x-\mu`)}，联合密度写为：</p>
        {d(t`f_X(x)=\frac{e^{-u^\mathsf{T}\Sigma^{-1}u/2}}{(2\pi)^{d/2}\sqrt{\det\Sigma}}`)}
        <p>特别在二元正态中，已知 {m('Y=y')} 后，{m('X')} 的条件分布仍然是一维正态分布，其条件均值随 {m('y')} 线性调整，条件方差则缩小为原来的 {m(t`1-\rho^2`)} 倍：</p>
        {d(t`\begin{gathered}
          E[X\mid Y=y]=\mu_X+\rho\,\frac{\sigma_X}{\sigma_Y}(y-\mu_Y)\\
          \operatorname{Var}(X\mid Y=y)=\sigma_X^2(1-\rho^2)
        \end{gathered}`)}
      </>,
    },
    {
      id: 'conditional-expectation',
      title: '条件期望、全期望与全方差',
      body: <>
        <p>先固定 {m('Y=y')}，按 {m('X')} 的条件分布算出来的期望记作 {m(t`g(y)=E[X\mid Y=y]`)}，这是一个关于数值 {m('y')} 的普通函数；再把自变量换回随机变量 {m('Y')}，得到的 {m(t`E[X\mid Y]=g(Y)`)} 就是一个<strong>随 {m('Y')} 取值而变的随机变量</strong>。条件期望保持线性性，并且在“给定 {m('Y')}”的条件下，只依赖 {m('Y')} 的项可视作已知量直接提到外面，即 {m(t`E[h(Y)X\mid Y]=h(Y)E[X\mid Y]`)}。</p>
        <p>对条件期望再求一次期望，就得到非常实用的<strong>全期望公式</strong>——当直接求 {m('E[X]')} 不好算时，可以先固定一个辅助变量 {m('Y')} 分步算：</p>
        {d(t`E[X]=E\!\left[E[X\mid Y]\right]`)}
        <p>同理，分步求方差用<strong>全方差公式</strong>，直观含义是“总方差 = 各组内部方差的平均值 + 各组均值之间的方差”：</p>
        {d(t`\begin{aligned}
          \operatorname{Var}(X)
          &=E[\operatorname{Var}(X\mid Y)]\\
          &\quad+\operatorname{Var}(E[X\mid Y])
        \end{aligned}`)}
      </>,
    },
    {
      id: 'transform-functions',
      title: '特征函数、矩母函数与概率母函数',
      body: <>
        <p>这三个工具的共同作用，是把概率分布变换成普通函数，从而把繁琐的“分布卷积”变成简单的“函数相乘”：<strong>当多个随机变量相互独立时，它们和的特征函数（或母函数）就等于各自特征函数（或母函数）的乘积</strong>。</p>
        <p><strong>特征函数</strong> {m(t`\varphi_X(u)=E[e^{iuX}]`)}：由于 {m(t`|e^{iuX}|=1`)}，它对任何随机变量都恒存在，且能唯一确定分布。若 {m(t`E|X|^k<\infty`)}，在原点求导可得各阶原点矩 {m(t`\varphi_X^{(k)}(0)=i^k E[X^k]`)}；线性变换满足 {m(t`\varphi_{aX+b}(u)=e^{ibu}\varphi_X(au)`)}。</p>
        <p><strong>矩母函数</strong> {m(t`M_X(t)=E[e^{tX}]`)}：没有虚数单位 {m('i')}，求导算矩更直接，{m(t`M_X^{(k)}(0)=E[X^k]`)}；前提是它在 {m('t=0')} 的某个邻域内有限（此时也能唯一确定分布）。</p>
        <p><strong>概率母函数</strong> {m(t`G_X(z)=E[z^X]=\sum_{k\ge0}p_kz^k`)}：专门用于取非负整数值的离散变量。在 {m('0')} 处求导能还原概率 {m(t`p_k=G_X^{(k)}(0)/k!`)}，在 {m('1')} 处求导（左导数）可快速算出均值和方差：</p>
        {d(t`\begin{gathered}
          E[X]=G'_X(1)\\
          \operatorname{Var}(X)=G''_X(1)+G'_X(1)-G'_X(1)^2
        \end{gathered}`)}
      </>,
    },
    {
      id: 'convolution',
      title: '卷积与随机和',
      body: <>
        <p>求两个<strong>相互独立</strong>随机变量之和 {m('X+Y')} 的分布：思路是先假定 {m('Y=y')}，要让总和不超过（或等于）{m('a')}，就让 {m('X')} 去配 {m('a-y')}，再对所有可能的 {m('y')} 累加。离散型把所有满足 {m('x_i+y_j=a')} 的概率乘积加起来；连续型则用密度的<strong>卷积公式</strong>：</p>
        {d(t`\begin{gathered}
          F_{X+Y}(a)=\int_{\mathbb R}F_X(a-y)\,dF_Y(y)\\
          f_{X+Y}(a)=\int_{\mathbb R}f_X(a-y)f_Y(y)\,dy
        \end{gathered}`)}
        <p>后续章节经常遇到<strong>随机个独立同分布变量相加</strong>（随机和）：设 {m(t`S=\sum_{i=1}^{N}X_i`)}，其中每次的增量 {m('X_i')} 独立同分布（均值 {m(t`\mu`)}、方差 {m(t`\sigma^2`)}），而项数 {m('N')} 是一个取非负整数的随机变量，且与所有 {m('X_i')} 独立（{m('N=0')} 时记 {m('S=0')}）。先固定 {m('N')}，再用全期望和全方差公式，可推出以下核心公式（前两式要求二阶矩有限）：</p>
        {d(t`\begin{gathered}
          E[S]=\mu E[N]\\
          \operatorname{Var}(S)=\sigma^2 E[N]+\mu^2\operatorname{Var}(N)\\
          \varphi_S(u)=G_N(\varphi_X(u))
        \end{gathered}`)}
        <p>特别注意 {m(t`\operatorname{Var}(S)`)} 有两项：第一项来自单次 {m('X_i')} 自身的波动，第二项来自项数 {m('N')} 不固定带来的波动，做题时切忌只写第一项。若每个 {m('X_i')} 也取非负整数值，则母函数满足复合关系 {m(t`G_S(z)=G_N(G_X(z))`)}。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'two-draws',
      title: '不放回摸球',
      question: <p>袋中有 2 个红球、3 个白球，连续不放回地取两球。分别求第一次取红球和第一次取白球时，第二次取到红球的条件概率，再求第二次取到红球的无条件概率。</p>,
      solution: <>
        <p>第一次是红球时，余下 4 球有 1 红。第一次是白球时，余下 4 球有 2 红，故条件概率分别为 {m('1/4')} 和 {m('1/2')}。记 {m('B')} 为第二次取到红球。</p>
        {d(t`P(B)=\frac25\cdot\frac14+\frac35\cdot\frac12=\frac25`)}
      </>,
    },
    {
      id: 'density-independence',
      title: '由联合密度判断独立性',
      question: <p>{m('(X,Y)')} 在 {m(t`x,y>0`)} 上的联合密度为 {m(t`6e^{-2x-3y}`)}，其余处为 0。求边缘密度，判断两者是否独立。</p>,
      solution: <>
        <p>在各自的正半轴上积分，得到两个指数分布的密度。</p>
        {d(t`\begin{gathered}
          f_X(x)=\int_0^\infty6e^{-2x-3y}\,dy=2e^{-2x}\\
          f_Y(y)=\int_0^\infty6e^{-2x-3y}\,dx=3e^{-3y}
        \end{gathered}`)}
        <p>两边缘密度的乘积等于联合密度，故独立。</p>
      </>,
    },
    {
      id: 'binomial-characteristic',
      title: '二项分布的特征函数',
      question: <p>设 {m(t`X\sim\operatorname{Bin}(n,p)`)}。求特征函数、均值和方差。</p>,
      solution: <>
        <p>把 {m('X')} 写成 {m('n')} 个独立伯努利变量的和，记 {m('q=1-p')}。</p>
        {d(t`\varphi_X(u)=(q+pe^{iu})^n`)}
        <p>在 0 处求导，或累加每次试验的均值和方差，得到 {m('EX=np')}、{m(t`\operatorname{Var}(X)=npq`)}。</p>
      </>,
    },
    {
      id: 'random-customers',
      title: '顾客数随机时的购买人数',
      question: <p>一天来店的顾客数 {m(t`N\sim\operatorname{Pois}(\lambda)`)}。每位顾客独立地以概率 {m('p')} 购买，各顾客的购买情况与 {m('N')} 独立。求购买总人数 {m('Y')} 的分布。</p>,
      solution: <>
        <p>给定 {m('N=n')} 后，{m('Y')} 为二项变量。将单个顾客的母函数代入 {m('N')} 的母函数。</p>
        {d(t`G_Y(z)=G_N(1-p+pz)=e^{\lambda p(z-1)}`)}
        <p>因此 {m(t`Y\sim\operatorname{Pois}(\lambda p)`)}，均值为 {m(t`\lambda p`)}。</p>
      </>,
    },
  ],
};
