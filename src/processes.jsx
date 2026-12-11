import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const processes = {
  topics: [
    {
      id: 'definition',
      title: '2.1 随机过程的一般概念',
      body: <>
        <Key>随机过程就是“一族随时间变化的随机变量” {m(t`X(t,e)`)}：固定时间 {m('t')}，它是一个随机变量；固定试验结果 {m('e')}，它是一条普通的函数曲线（样本轨道）。</Key>
        <p><strong>定义 2.1</strong>：设 {m(t`(\Omega,\mathcal F,P)`)} 为概率空间，{m('T')} 是参数集。若对任意 {m(t`t\in T`)}，有随机变量 {m(t`X(t,e)`)} 与之对应，则称随机变量族 {m(t`\{X(t,e),t\in T\}`)} 是该概率空间上的<strong>随机过程</strong>，简记为 {m(t`\{X(t),t\in T\}`)} 或 {m(t`\{X_t,t\in T\}`)}。{m('X(t)')} 所有可能取值的集合称为<strong>状态空间</strong>（相空间），记为 {m('I')}。</p>
        <p>从数学上看，{m(t`X(t,e)`)} 是定义在 {m(t`T\times\Omega`)} 上的二元函数：</p>
        <ul className="method-steps">
          <li>固定 {m('t')}：{m(t`X(t,e)`)} 是一个<strong>随机变量</strong>；</li>
          <li>固定 {m('e')}：{m(t`X(t,e)`)} 是 {m('T')} 上的普通函数，称为一个<strong>样本函数</strong>或<strong>样本轨道</strong>。</li>
        </ul>
        <p><b>从随机变量到随机过程</b>：一维随机变量 {m(t`e\mapsto X(e)`)}；{m('n')} 维随机变量 {m(t`e\mapsto(X_1(e),\ldots,X_n(e))`)}；随机序列 {m(t`e\mapsto(X_1(e),X_2(e),\ldots)`)}；随机过程 {m(t`e\mapsto(X(t,e),t\in T)`)}——分量从有限个变成了可列个、再变成连续统那么多个。</p>
        <p><b>例子</b>：</p>
        <ul className="method-steps">
          <li>电话交换台在 {m('[0,t]')} 内接到的呼叫次数 {m('X(t)')}，{m(t`t\in[0,\infty)`)}；</li>
          <li>某地区第 {m('t')} 天的最高气温 {m('X(t)')}，{m(t`t=0,1,\ldots`)}；</li>
          <li>某固定点在时刻 {m('t')} 的海面相对平均海平面的高度；</li>
          <li>{m(t`X(t)=a\cos(\omega t+\Theta)`)}，{m(t`a,\omega`)} 为常数，{m(t`\Theta`)} 是随机变量（随机相位正弦波）。</li>
        </ul>
        <p><b>分类</b>：</p>
        <ul className="method-steps">
          <li>按参数集 {m('T')} 和状态空间 {m('I')}：① 都离散；② {m('T')} 连续、{m('I')} 离散；③ {m('T')} 离散、{m('I')} 连续；④ 都连续。参数集可列的随机过程也称<strong>随机（时间）序列</strong>。</li>
          <li>按概率特性：独立增量过程、马尔可夫过程、平稳随机过程等（见 2.4）。</li>
        </ul>
      </>,
    },
    {
      id: 'finite-dimensional',
      title: '2.2 有限维分布与 Kolmogorov 定理',
      body: <>
        <Key>随机过程有无穷多个随机变量，没法写“整体分布”。替代办法是：任取有限个时刻，写出这几个随机变量的联合分布。所有这些有限维分布合在一起，就刻画了整个过程。</Key>
        <p>随机过程 {m(t`\{X(t),t\in T\}`)} 的<strong>有限维分布函数族</strong>：</p>
        {d(t`\mathscr F=\{F_{t_1,\ldots,t_n}(x_1,\ldots,x_n):\ t_1,\ldots,t_n\in T,\ n\ge1\}`)}
        <p>其中 {m(t`F_{t_1,\ldots,t_n}`)} 是 {m('n')} 维随机向量 {m(t`(X(t_1),\ldots,X(t_n))`)} 的联合分布函数。它有两条性质：</p>
        <ol className="method-steps">
          <li><b>对称性</b>：把时刻和变量同时换个顺序，分布函数不变：{m(t`F_{t_1,\ldots,t_n}(x_1,\ldots,x_n)=F_{t_{i_1},\ldots,t_{i_n}}(x_{i_1},\ldots,x_{i_n})`)}。</li>
          <li><b>相容性</b>：低维分布可由高维分布得到——多出来的变量取 {m(t`+\infty`)}：{m(t`F_{t_1,\ldots,t_m}(x_1,\ldots,x_m)=F_{t_1,\ldots,t_m,\ldots,t_n}(x_1,\ldots,x_m,\infty,\ldots,\infty)`)}（{m('m<n')}）。</li>
        </ol>
        <p><strong>Kolmogorov 存在定理</strong>：给定参数集 {m('T')} 及满足对称性、相容性的有限维分布函数族 {m(t`\mathscr F`)}，则必存在概率空间及其上的随机过程，它的有限维分布函数族恰好是 {m(t`\mathscr F`)}。</p>
        <p>同样可以用<strong>有限维特征函数族</strong>描述：</p>
        {d(t`g_{t_1,\ldots,t_n}(\theta_1,\ldots,\theta_n)=E\Big[\exp\Big\{i\sum_{k=1}^n\theta_kX(t_k)\Big\}\Big]`)}
      </>,
    },
    {
      id: 'moments',
      title: '2.2 数字特征：均值、方差、协方差、相关函数',
      body: <>
        <Key>最重要的两个数字特征是均值函数 {m(t`m_X(t)`)} 和相关函数 {m(t`R_X(s,t)=E[X(s)X(t)]`)}。其他的都能由它们算出：{m(t`B_X=R_X-m_Xm_X`)}，方差是 {m('B_X(t,t)')}。</Key>
        <p><strong>定义 2.3</strong>：设 {m(t`\{X(t),t\in T\}`)} 是随机过程。</p>
        <dl className="distribution-list">
          <div><dt>均值函数</dt><dd><p>{m(t`m_X(t)=E[X(t)]`)}</p></dd></div>
          <div><dt>方差函数</dt><dd><p>{m(t`D_X(t)=E[(X(t)-m_X(t))^2]`)}</p></dd></div>
          <div><dt>协方差函数</dt><dd><p>{m(t`B_X(s,t)=E[(X(s)-m_X(s))(X(t)-m_X(t))]`)}</p></dd></div>
          <div><dt>（自）相关函数</dt><dd><p>{m(t`R_X(s,t)=E[X(s)X(t)]`)}</p></dd></div>
        </dl>
        <p>若对一切 {m('t')}，{m(t`E[X^2(t)]`)} 存在，称该过程为<strong>二阶矩过程</strong>。</p>
        <p><b>它们之间的关系</b>（把协方差里的乘积展开，再逐项求期望）：</p>
        {d(t`\begin{gathered}
          B_X(s,t)=R_X(s,t)-m_X(s)m_X(t)\\
          E[X^2(t)]=R_X(t,t),\qquad D_X(t)=\sigma_X^2(t)=B_X(t,t)=R_X(t,t)-m_X^2(t)
        \end{gathered}`)}
        <p><b>常用计算技巧</b>：</p>
        <ul className="method-steps">
          <li>均值为 0 的过程，{m(t`B_X=R_X`)}，直接算 {m(t`E[X(s)X(t)]`)} 即可。</li>
          <li>{m(t`X(t)`)} 是几个随机变量的线性组合时，把 {m(t`X(s)X(t)`)} 展开，独立且均值为 0 的交叉项期望为 0。</li>
          <li>正态随机变量的线性组合仍是正态的，只要求出均值和协方差就得到全部分布（见例题“{m(t`Y+Zt`)}”）。</li>
        </ul>
      </>,
    },
    {
      id: 'cross',
      title: '2.2 两个过程：互协方差与互相关',
      body: <>
        <Key>两个过程放在一起，就把“同一个过程在两个时刻”换成“过程 X 在时刻 s、过程 Y 在时刻 t”，定义和关系式完全照搬。</Key>
        <p><strong>定义 2.4</strong>：设 {m(t`\{X(t)\}`)}、{m(t`\{Y(t)\}`)} 是两个二阶矩过程，定义</p>
        {d(t`\begin{gathered}
          \text{互协方差函数：}B_{XY}(s,t)=E[(X(s)-m_X(s))(Y(t)-m_Y(t))]\\
          \text{互相关函数：}R_{XY}(s,t)=E[X(s)Y(t)]\\
          B_{XY}(s,t)=R_{XY}(s,t)-m_X(s)m_Y(t)
        \end{gathered}`)}
        <p>典型用法是“信号 + 噪声”：{m(t`W(t)=X(t)+Y(t)`)} 的相关函数展开后有四项，包括两个互相关项（见例题）。若 {m('X')} 与 {m('Y')} 不相关且其中一个均值为 0，互相关项为 0，{m(t`R_W=R_X+R_Y`)}。</p>
      </>,
    },
    {
      id: 'complex',
      title: '2.3 复随机过程',
      body: <>
        <Key>复随机过程 {m(t`Z_t=X_t+iY_t`)} 的定义和实过程一样，唯一的变化是：<strong>乘积中第二个因子要取共轭</strong>，这样 {m(t`R_Z(t,t)=E|Z_t|^2`)} 才是非负实数。</Key>
        <p><strong>定义 2.5</strong>：设 {m(t`\{X_t\}`)}、{m(t`\{Y_t\}`)} 是两个实值随机过程，令 {m(t`Z_t=X_t+iY_t`)}，称 {m(t`\{Z_t,t\in T\}`)} 为<strong>复随机过程</strong>。</p>
        {d(t`\begin{gathered}
          m_Z(t)=EZ_t=m_X(t)+i\,m_Y(t)\\
          D_Z(t)=E\big[|Z_t-m_Z(t)|^2\big]=E\big[(Z_t-m_Z(t))\overline{(Z_t-m_Z(t))}\big]\\
          R_Z(s,t)=E\big[Z_s\overline{Z_t}\big],\qquad
          B_Z(s,t)=E\big[(Z_s-m_Z(s))\overline{(Z_t-m_Z(t))}\big]\\
          B_Z(s,t)=R_Z(s,t)-m_Z(s)\overline{m_Z(t)}
        \end{gathered}`)}
        <p>两个复过程的互相关函数 {m(t`R_{XY}(s,t)=E[X_s\overline{Y_t}]`)}，互协方差 {m(t`B_{XY}(s,t)=R_{XY}(s,t)-m_X(s)\overline{m_Y(t)}`)}。</p>
        <p><b>复过程协方差函数的性质</b>：</p>
        <ol className="method-steps">
          <li><b>共轭对称性</b>：{m(t`B(s,t)=\overline{B(t,s)}`)}（实过程时就是 {m(t`B(s,t)=B(t,s)`)}）；</li>
          <li><b>非负定性</b>：对任意 {m(t`t_i\in T`)}、复数 {m(t`a_i`)}、{m(t`n\ge1`)}，{m(t`\sum_{i,j=1}^nB(t_i,t_j)\,a_i\overline{a_j}\ge0`)}。</li>
        </ol>
        <p>非负定性的理由：左边等于 {m(t`E\big|\sum_ia_i(Z_{t_i}-m_Z(t_i))\big|^2\ge0`)}。</p>
      </>,
    },
    {
      id: 'increments',
      title: '2.4 正交增量过程与独立增量过程',
      body: <>
        <Key>独立增量：不重叠时间段上的增量相互独立。正交增量：只要求这些增量“不相关”（乘积期望为 0）。独立增量 + 均值 0 ⇒ 正交增量，这类过程的协方差都是 {m(t`\sigma^2(\min(s,t))`)}。</Key>
        <p><strong>定义 2.6</strong>：设 {m(t`EX(t)=0`)}，{m(t`EX^2(t)<\infty`)}。若对任意 {m(t`t_1<t_2\le t_3<t_4`)}，有</p>
        {d(t`E\big[(X(t_2)-X(t_1))(X(t_4)-X(t_3))\big]=0`)}
        <p>则称 {m(t`\{X(t)\}`)} 为<strong>正交增量过程</strong>。</p>
        <p><strong>定理</strong>：设 {m('T=[a,b]')}，规定 {m('X(a)=0')}。若 {m(t`\{X_t\}`)} 是正交增量过程，则</p>
        {d(t`B_X(s,t)=R_X(s,t)=\sigma_X^2(\min(s,t))`)}
        <p><b>证明</b>（{m('a<s<t<b')}）：均值为 0，所以 {m(t`B_X=R_X`)}。把 {m('X(t)')} 拆成 {m(t`[X(t)-X(s)]+[X(s)-X(a)]`)}：</p>
        {d(t`\begin{aligned}
          R_X(s,t)&=E\big[(X(s)-X(a))(X(t)-X(s))\big]+E\big[(X(s)-X(a))^2\big]\\
          &=0+\sigma_X^2(s)\qquad(\text{区间 }(a,s]\text{ 与 }(s,t]\text{ 不重叠，增量正交})
        \end{aligned}`)}
        <p>同理 {m('t<s')} 时为 {m(t`\sigma_X^2(t)`)}，合起来就是 {m(t`\sigma_X^2(\min(s,t))`)}。</p>
        <p><strong>定义 2.7</strong>：若对任意 {m(t`t_1<t_2<\cdots<t_n`)}，增量 {m(t`X(t_2)-X(t_1),\ldots,X(t_n)-X(t_{n-1})`)} 相互独立，称 {m(t`\{X(t)\}`)} 为<strong>独立增量过程</strong>（可加过程）。</p>
        <p><strong>定理</strong>：独立增量过程若 {m('EX(t)=0')}、{m(t`EX^2(t)<\infty`)}，则是正交增量过程。理由：{m(t`E[(X(t_2)-X(t_1))(X(t_4)-X(t_3))]=E[X(t_2)-X(t_1)]\cdot E[X(t_4)-X(t_3)]=0\cdot0`)}。</p>
        <p><strong>定义 2.8</strong>：独立增量过程中，若任意 {m('s<t')}，{m('X(t)-X(s)')} 的分布只依赖于 {m('t-s')}，称为<strong>平稳独立增量过程</strong>。维纳过程和泊松过程都是平稳独立增量过程。</p>
      </>,
    },
    {
      id: 'markov',
      title: '2.4 马尔可夫过程',
      body: <>
        <Key>已知“现在”，“将来”与“过去”无关。第 4、5 章的马尔可夫链就是它的特例。</Key>
        <p><strong>定义 2.9</strong>：设 {m(t`\{X(t),t\in T\}`)} 为随机过程。若对任意正整数 {m('n')} 及 {m(t`t_1<t_2<\cdots<t_n`)}，{m(t`P\{X(t_1)=x_1,\ldots,X(t_{n-1})=x_{n-1}\}>0`)}，且条件分布</p>
        {d(t`P\{X(t_n)\le x_n\mid X(t_1)=x_1,\ldots,X(t_{n-1})=x_{n-1}\}=P\{X(t_n)\le x_n\mid X(t_{n-1})=x_{n-1}\}`)}
        <p>则称 {m(t`\{X(t)\}`)} 为<strong>马尔可夫过程</strong>。把 {m(t`t_1,\ldots,t_{n-2}`)} 看作过去，{m(t`t_{n-1}`)} 看作现在，{m(t`t_n`)} 看作将来：已知现在的状态时，将来与过去无关。</p>
      </>,
    },
    {
      id: 'stationary',
      title: '2.4 严平稳过程与宽平稳过程',
      body: <>
        <Key>严平稳：整个有限维分布不随时间平移而变。宽平稳：只要求均值是常数、相关函数只依赖于时间差 {m('t-s')}。两者一般互不包含，但正态过程时等价。</Key>
        <p><strong>定义 2.12（严平稳 / 狭义平稳）</strong>：对任意常数 {m(t`\tau`)}、正整数 {m('n')} 及 {m(t`t_1,\ldots,t_n`)}（{m(t`t_i+\tau\in T`)}），{m(t`(X(t_1),\ldots,X(t_n))`)} 与 {m(t`(X(t_1+\tau),\ldots,X(t_n+\tau))`)} 有相同的联合分布。</p>
        <p><strong>定义 2.13（宽平稳 / 广义平稳，简称平稳过程）</strong>：</p>
        <ol className="method-steps">
          <li>{m(t`\{X(t)\}`)} 是二阶矩过程；</li>
          <li>对任意 {m('t')}，{m(t`m_X(t)=EX(t)=`)} 常数；</li>
          <li>对任意 {m('s,t')}，{m(t`R_X(s,t)=E[X(s)X(t)]=R_X(t-s)`)}，只依赖于时间差。</li>
        </ol>
        <p>若 {m('T')} 为离散集，称为<strong>平稳序列</strong>。</p>
        <p><b>两种平稳的关系</b>：</p>
        <ul className="method-steps">
          <li>严平稳 + 二阶矩存在 ⇒ 宽平稳；</li>
          <li>宽平稳 + 正态过程 ⇒ 严平稳（正态分布由均值和协方差完全决定）；</li>
          <li>一般情况下互不蕴含：严平稳过程可能没有二阶矩；宽平稳只约束了前两阶矩，更高阶的分布可能随时间变化。</li>
        </ul>
        <Note>课件这几页的页眉写的是“6.1 平稳随机过程的概念”，是从后面“平稳过程”一章借过来的内容，定义编号仍按第 2 章（2.12、2.13）。</Note>
      </>,
    },
    {
      id: 'gaussian-wiener',
      title: '2.4 正态过程与维纳过程',
      body: <>
        <Key>维纳过程（布朗运动）是从 0 出发、增量独立、增量服从 {m(t`N(0,\sigma^2|t-s|)`)} 的过程。最重要的公式：{m(t`R_W(s,t)=\sigma^2\min(s,t)`)}。</Key>
        <p><strong>定义 2.10</strong>：若对任意 {m('n')} 和 {m(t`t_1<\cdots<t_n`)}，{m(t`(X(t_1),\ldots,X(t_n))`)} 都是 {m('n')} 维正态随机向量，称 {m(t`\{X(t)\}`)} 为<strong>正态过程</strong>（高斯过程）。它的全部有限维分布由均值函数和协方差函数决定。</p>
        <p><strong>定义 2.11</strong>：随机过程 {m(t`\{W(t)\}`)} 若满足</p>
        <ol className="method-steps">
          <li>{m('W(0)=0')}；</li>
          <li>{m('W(t)')} 是平稳独立增量过程；</li>
          <li>对任意 {m('s,t')}，增量 {m(t`W(t)-W(s)\sim N(0,\sigma^2|t-s|)`)}，{m(t`\sigma^2>0`)}，</li>
        </ol>
        <p>则称为<strong>维纳过程</strong>或<strong>布朗运动</strong>。</p>
        <p><strong>定理</strong>：设 {m(t`\{W(t)\}`)} 是参数为 {m(t`\sigma^2`)} 的维纳过程，则</p>
        <ol className="method-steps">
          <li>{m(t`W(t)\sim N(0,\sigma^2|t|)`)}；</li>
          <li>对任意 {m(t`a<s,t`)}：{m(t`E[(W(s)-W(a))(W(t)-W(a))]=\sigma^2\min(s-a,t-a)`)}；取 {m('a=0')} 得 {m(t`R_W(s,t)=\sigma^2\min(s,t)`)}（{m(t`s,t\ge0`)}）。</li>
        </ol>
        <p><b>(2) 的证明</b>（设 {m(t`s\le t`)}）：把 {m(t`W(t)-W(a)`)} 拆成 {m(t`[W(t)-W(s)]+[W(s)-W(a)]`)}：</p>
        {d(t`\begin{aligned}
          &E[(W(s)-W(a))(W(t)-W(a))]\\
          &=E[W(s)-W(a)]\,E[W(t)-W(s)]+E[(W(s)-W(a))^2]\qquad(\text{独立增量})\\
          &=0+D[W(s)-W(a)]=\sigma^2(s-a)
        \end{aligned}`)}
        <p>{m('t<s')} 时同理为 {m(t`\sigma^2(t-a)`)}。维纳过程均值为 0、二阶矩有限，所以它<strong>也是正交增量过程</strong>，还是<strong>马尔可夫过程</strong>和<strong>正态过程</strong>。</p>
        <Note>课件把维纳过程定义在 {m(t`(-\infty,+\infty)`)} 上，而 {m(t`R_W(s,t)=\sigma^2\min(s,t)`)} 只对 {m(t`s,t\ge0`)} 成立（比如 {m(t`s=t<0`)} 时左边是方差 {m(t`\sigma^2|t|>0`)}，右边是负数）。时间取负值时要用一般公式 (2) 自己算。</Note>
      </>,
    },
  ],
  exercises: [
    {
      id: 'harmonic',
      title: '例 · Y cos θt + Z sin θt 的均值与协方差',
      question: <p>设 {m(t`X(t)=Y\cos(\theta t)+Z\sin(\theta t)`)}，{m('t>0')}，{m('Y,Z')} 相互独立，{m('EY=EZ=0')}，{m(t`DY=DZ=\sigma^2`)}。求 {m(t`\{X(t)\}`)} 的均值函数和协方差函数。</p>,
      solution: <>
        {d(t`m_X(t)=\cos(\theta t)EY+\sin(\theta t)EZ=0`)}
        <p>均值为 0，所以 {m(t`B_X(s,t)=E[X(s)X(t)]`)}。展开后交叉项含 {m(t`E(YZ)=EY\cdot EZ=0`)}，{m(t`E(Y^2)=DY=\sigma^2`)}：</p>
        {d(t`\begin{aligned}
          B_X(s,t)&=\cos(\theta s)\cos(\theta t)E(Y^2)+\sin(\theta s)\sin(\theta t)E(Z^2)\\
          &=\sigma^2[\cos(\theta s)\cos(\theta t)+\sin(\theta s)\sin(\theta t)]=\sigma^2\cos[\theta(s-t)]
        \end{aligned}`)}
        <p>均值是常数、相关函数只依赖于 {m('s-t')}，所以这是一个宽平稳过程。</p>
      </>,
    },
    {
      id: 'gaussian-line',
      title: '例 · X(t) = Y + Zt 的一维、二维密度',
      question: <p>设 {m(t`X(t)=Y+Zt`)}，{m('t>0')}，{m('Y,Z')} 独立同分布于 {m('N(0,1)')}。求 {m(t`\{X(t)\}`)} 的一维、二维概率密度族。</p>,
      solution: <>
        <p>{m('Y,Z')} 是独立正态变量，其线性组合 {m('X(t)')}（以及任意几个 {m('X(t_i)')} 的联合）仍是正态的，只需求均值和协方差：</p>
        {d(t`\begin{gathered}
          m_X(t)=EY+tEZ=0,\qquad D_X(t)=DY+t^2DZ=1+t^2\\
          B_X(s,t)=E[(Y+Zs)(Y+Zt)]=E[Y^2]+(s+t)E[YZ]+st\,E[Z^2]=1+st
        \end{gathered}`)}
        <p><b>一维密度</b>：{m(t`X(t)\sim N(0,1+t^2)`)}，</p>
        {d(t`f_t(x)=\frac{1}{\sqrt{2\pi(1+t^2)}}\exp\Big\{-\frac{x^2}{2(1+t^2)}\Big\},\quad t>0`)}
        <p><b>二维密度</b>：相关系数 {m(t`\rho=\dfrac{B_X(s,t)}{\sqrt{D_X(s)D_X(t)}}=\dfrac{1+st}{\sqrt{(1+s^2)(1+t^2)}}`)}，</p>
        {d(t`f_{s,t}(x_1,x_2)=\frac{1}{2\pi\sqrt{(1+s^2)(1+t^2)(1-\rho^2)}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{x_1^2}{1+s^2}-\frac{2\rho x_1x_2}{\sqrt{(1+s^2)(1+t^2)}}+\frac{x_2^2}{1+t^2}\Big]\Big\}`)}
      </>,
    },
    {
      id: 'signal-noise',
      title: '例 · 信号加噪声',
      question: <p>设 {m('X(t)')} 为信号过程，{m('Y(t)')} 为噪声过程，{m(t`W(t)=X(t)+Y(t)`)}。求 {m('W(t)')} 的均值函数和相关函数。</p>,
      solution: <>
        {d(t`m_W(t)=EX(t)+EY(t)=m_X(t)+m_Y(t)`)}
        {d(t`\begin{aligned}
          R_W(s,t)&=E[(X(s)+Y(s))(X(t)+Y(t))]\\
          &=E[X(s)X(t)]+E[X(s)Y(t)]+E[Y(s)X(t)]+E[Y(s)Y(t)]\\
          &=R_X(s,t)+R_{XY}(s,t)+R_{YX}(s,t)+R_Y(s,t)
        \end{aligned}`)}
        <p>注意 {m(t`R_{XY}(s,t)`)} 与 {m(t`R_{YX}(s,t)`)} 一般不相等，两项都要保留。</p>
      </>,
    },
    {
      id: 'complex-harmonics',
      title: '例 · 复谐波过程的相关函数',
      question: <p>设复随机过程 {m(t`Z_t=\sum_{k=1}^nX_ke^{i\omega_kt}`)}，{m(t`t\ge0`)}，其中 {m(t`X_k\sim N(0,\sigma_k^2)`)} 相互独立，{m(t`\omega_1,\ldots,\omega_n`)} 为参数。求均值函数 {m('m(t)')} 和相关函数 {m('R(s,t)')}。</p>,
      solution: <>
        {d(t`m(t)=E\Big[\sum_{k=1}^nX_ke^{i\omega_kt}\Big]=\sum_{k=1}^ne^{i\omega_kt}EX_k=0`)}
        <p>相关函数第二个因子取共轭（{m(t`X_k`)} 是实数，{m(t`\overline{e^{i\omega_lt}}=e^{-i\omega_lt}`)}）：</p>
        {d(t`\begin{aligned}
          R(s,t)&=E\big[Z_s\overline{Z_t}\big]=\sum_{k,l=1}^nE[X_kX_l]\,e^{i(\omega_ks-\omega_lt)}\\
          &=\sum_{k=1}^nE[X_k^2]\,e^{i\omega_k(s-t)}=\sum_{k=1}^n\sigma_k^2\,e^{i\omega_k(s-t)}
        \end{aligned}`)}
        <p>{m(t`k\ne l`)} 时 {m(t`E[X_kX_l]=EX_k\,EX_l=0`)}。结果只依赖于 {m('s-t')}，这是一个平稳过程。</p>
      </>,
    },
    {
      id: 'white-noise',
      title: '例 2.13 · 互不相关序列（白噪声）的平稳性',
      question: <p>设 {m(t`\{X_n,n=0,1,2,\ldots\}`)} 是实的互不相关随机变量序列，{m(t`E[X_n]=0`)}，{m(t`D[X_n]=\sigma^2`)}。讨论其平稳性。</p>,
      solution: <>
        <p>均值 {m(t`E[X_n]=0`)} 为常数；相关函数</p>
        {d(t`R_X(n,n+\tau)=E[X_nX_{n+\tau}]=\begin{cases}\sigma^2,&\tau=0\\0,&\tau\ne0\end{cases}`)}
        <p>只依赖于时间差 {m(t`\tau`)}，与 {m('n')} 无关，且二阶矩有限，所以 {m(t`\{X_n\}`)} 是（宽）平稳随机序列。这种序列常称为<strong>白噪声</strong>。</p>
      </>,
    },
  ],
};
