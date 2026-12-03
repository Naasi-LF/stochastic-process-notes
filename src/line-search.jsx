import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const lineSearch = {
  topics: [
    {
      id: 'line-search-problem',
      title: '下降方向与一维步长问题',
      body: <>
        <p>在当前点 {m('x_k')} 选定下降方向 {m('d_k')}（满足 {m(t`g_k^\mathsf{T}d_k<0`)}）之后，“沿着这个方向到底该迈多大一步？”就转化成了关于步长 {m(t`\alpha>0`)} 的一元函数极小化问题：记 {m(t`\phi(\alpha)=f(x_k+\alpha d_k)`)}，由链式法则有 {m(t`\phi'(0)=g_k^\mathsf{T}d_k<0`)}，保证在 {m(t`\alpha=0`)} 右侧一开始函数值必定下降：</p>
        {d(t`x_{k+1}=x_k+\alpha_k d_k,\qquad \alpha_k>0`)}
        <p>选步长分两派：<strong>精确线搜索</strong>力求找出整条射线上的最低点 {m(t`\alpha_k=\arg\min_{\alpha\ge0}\phi(\alpha)`)}（若在正半轴内部取到极小，必有 {m(t`\phi'(\alpha_k)=\nabla f(x_{k+1})^\mathsf{T}d_k=0`)}，即新点梯度与本次搜索方向正交）；但在多维优化中，每走一步都把一维极小点算到极致代价太高，因此实战普遍采用<strong>非精确线搜索</strong>——只需算寥寥几次函数值（或导数），挑出一个“下降得够实在、步子又没迈太碎”的步长就立刻迈入下一步。</p>
      </>,
    },
    {
      id: 'bracketing',
      title: '进退法确定搜索区间',
      body: <>
        <p>做一维精确搜索（如黄金分割法）之前，得先圈出一个包含极小点的单峰区间 {m('[a,b]')}。<strong>进退法（成功–失败法）</strong>专门用来找三个有序点 {m(t`a<c<b`)}，使函数值呈现<strong>“两头高、中间低”</strong>（{m(t`\phi(c)\le\min(\phi(a),\phi(b))`)}），从而把谷底锁在 {m('[a,b]')} 内：</p>
        <ol className="method-steps">
          <li>从初始试探点出发，按给定步幅往前迈一步并比较函数值大小。</li>
          <li><strong>降则加倍前进，升则调头或缩步</strong>：若函数值下降了，说明谷底还在前方，将步幅翻倍继续同向跨步，直到某次不再下降；若第一步就升高了，说明跨过了头或方向反了——起点在内部时调头反向试探，起点就在左边界 {m(t`\alpha=0`)} 时先把正向步幅缩短重试。</li>
          <li>一旦首次出现“前一步下降、这一步不降（回升）”，取最后相邻的三个试探点从小到大排成 {m(t`a<c<b`)}，即得两头高中间低的搜索区间 {m('[a,b]')}。</li>
        </ol>
      </>,
    },
    {
      id: 'golden-section',
      title: '黄金分割法',
      body: <>
        <p>在单峰区间 {m('[a,b]')} 上不求导数、只靠比较函数值逐步缩减区间，最经典的就是<strong>黄金分割法（{m('0.618')} 法）</strong>。记黄金分割常数 {m(t`\tau=(\sqrt5-1)/2\approx0.618`)}，在区间内对称地插入一左一右两个试探点（分别距左端点 {m('0.382')} 倍和 {m('0.618')} 倍区间长）：</p>
        {d(t`\begin{aligned}
          p&=a+(1-\tau)(b-a)\\
          q&=a+\tau(b-a)
        \end{aligned}`)}
        <p>按“去高留低”删掉一段：若 {m(t`\phi(p)\le\phi(q)`)}，极小点必在 {m('q')} 左侧，保留 {m('[a,q]')}；否则保留 {m('[p,b]')}。黄金分割比例精妙之处在于：<strong>每次新区间长度固定缩为原来的 {m('0.618')} 倍，而且留下的那个旧内点在下一轮新区间里正好自动处在黄金分割位置上</strong>，因此每轮迭代只需新算<strong>一个点</strong>的函数值，不断重复直到区间宽度小于给定容差。</p>
      </>,
    },
    {
      id: 'quadratic-interpolation',
      title: '二次插值法',
      body: <>
        <p>黄金分割法只看大小关系，缩减比率固定；若 {m(t`\phi`)} 光滑，直接利用手里三个试探点的函数值拟合一条<strong>开口向上的二次抛物线</strong>，拿抛物线顶点当作下一个试探点，靠近谷底的速度会快得多，这就是<strong>二次插值法（抛物线法）</strong>。特别当三点等距取为 {m(t`s_1-h,\,s_1,\,s_1+h`)}，对应函数值为 {m(t`\phi_0,\phi_1,\phi_2`)} 时，抛物线顶点有现成公式：</p>
        {d(t`s_{\mathrm q}=s_1+\frac{h(\phi_0-\phi_2)}{2(\phi_0-2\phi_1+\phi_2)}`)}
        <p>若三点不等距，写出三点拉格朗日二次插值多项式再令导数为 {m('0')} 即可。算出顶点 {m(t`s_{\mathrm q}`)} 的真实函数值后，从四个点里重新留下“两头高中间低”的三个点继续下一轮（当拟合抛物线开口不向上或顶点跑出区间外时，退回做一步黄金分割或二分收缩来保底）。</p>
      </>,
    },
    {
      id: 'armijo',
      title: 'Armijo 充分下降与回溯',
      body: <>
        <p>非精确线搜索如果只要求 {m(t`\phi(\alpha)<\phi(0)`)}，函数值可能每次只降一点点高阶小量，导致算法半路停滞。<strong>Armijo 充分下降条件</strong>规定：实际下降量至少要达到一阶切线预测下降量 {m(t`-\alpha\phi'(0)`)} 的 {m('c_1')} 倍（{m(t`c_1\in(0,1)`)}，几何上就是在起点处把负斜率切线往上抬平一点作为可接受上界）：</p>
        {d(t`\phi(\alpha)\le\phi(0)+c_1\alpha\phi'(0)`)}
        <p>只要 {m(t`\phi'(0)<0`)}，所有足够小的正步长都会满足上式；为了既满足充分下降、又不至于选出过碎的步长，实战标配<strong>Armijo 回溯法（Backtracking）</strong>：先从较大的初始步长 {m(t`\alpha_0`)}（牛顿法里固定取 {m(t`\alpha_0=1`)}）试起，如果不达标就把步长乘上缩减比例 {m(t`\beta\in(0,1)`)}（如每次折半 {m(t`\beta=1/2`)}），<strong>一旦遇到第一个满足上式的 {m(t`\alpha=\alpha_0\beta^m`)} 就立刻停手接受</strong>，不用再算导数，简单高效。</p>
      </>,
    },
    {
      id: 'wolfe',
      title: 'Wolfe 条件与强 Wolfe 条件',
      body: <>
        <p>如果不靠回溯机制，怎样直接在准则里把“过小的步长”拦在门外？取 {m(t`0<c_1<c_2<1`)}，<strong>Wolfe 条件</strong>在 Armijo 充分下降（第一式，排除过大步长）的基础上，补上一条<strong>曲率条件</strong>（第二式）：要求新点处的斜率 {m(t`\phi'(\alpha)`)} 已经比出发时的陡峭负斜率 {m(t`\phi'(0)`)} 缓和了不少——如果斜率还是很陡的负数，说明还在半山腰急坡上，步子迈小了，继续往前走还能降更多：</p>
        {d(t`\begin{aligned}
          \phi(\alpha)&\le\phi(0)+c_1\alpha\phi'(0)\\
          \phi'(\alpha)&\ge c_2\phi'(0)
        \end{aligned}`)}
        <p>普通曲率条件允许 {m(t`\phi'(\alpha)`)} 变成很大的正数（冲过了谷底爬到对面陡坡上）；<strong>强 Wolfe 条件</strong>给导数加上绝对值，强迫步长只能落在谷底附近斜率平缓的区域内（在拟牛顿法中尤为关键）：</p>
        {d(t`|\phi'(\alpha)|\le c_2|\phi'(0)|`)}
      </>,
    },
    {
      id: 'line-search-convergence',
      title: '线搜索的收敛条件',
      body: <>
        <p>步长准则定好后，算法能不能全局收敛还要看<strong>搜索方向会不会渐渐跟负梯度垂直</strong>（一旦贴着等高线走，步长选得再好也降不下去）。记方向 {m('d_k')} 与负梯度 {m('-g_k')} 夹角的余弦为 {m(t`\cos\theta_k=-g_k^\mathsf{T}d_k/(\|g_k\|\|d_k\|)`)}。当目标函数有下界且梯度 Lipschitz 连续时，若每步采用 Wolfe 条件（或精确线搜索），就能推出著名的 <strong>Zoutendijk 不等式</strong>：</p>
        {d(t`\sum_{k\ge0}\|g_k\|^2\cos^2\theta_k<\infty`)}
        <p>无穷级数收敛意味着通项必趋于零，即 {m(t`\|g_k\|^2\cos^2\theta_k\to0`)}！因此只要算法选取的方向始终与负梯度保持一个远离 {m('90^\\circ')} 的一致锐角（存在正数 {m(t`\eta>0`)} 使 {m(t`\cos\theta_k\ge\eta`)}），就立刻证出 <strong>{m(t`\|g_k\|\to0`)}</strong>。</p>
        <p>若改用固定正初值 {m(t`\alpha_0`)} 的 Armijo 回溯法，除了夹角余弦有正下界外，只要再保证方向模长 {m(t`\|d_k\|`)} 与梯度模长 {m(t`\|g_k\|`)} 成上下同阶比例（不人为把 {m('d_k')} 缩成零或拉到无穷大），同样能保证 {m(t`\|g_k\|\to0`)}。最后注意两层逻辑边界：仅靠“目标有下界 + 步步下降”只能说明函数值序列 {m('f(x_k)')} 收敛，推不出梯度趋零；而 {m(t`\|g_k\|\to0`)} 也只代表逼近驻点，要升级为全局极小点还需目标函数具备凸性。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'golden-iteration',
      title: '黄金分割的第一次缩区间',
      question: <p>对 {m(t`\phi(s)=s^2-\sin s`)}，在 {m('[0,1]')} 上做一次黄金分割。保留哪一段？</p>,
      solution: <p>取 {m(t`p\approx0.382`)}、{m(t`q\approx0.618`)}，算得 {m(t`\phi(p)\approx-0.22685`)}、{m(t`\phi(q)\approx-0.19747`)}。因此保留 {m(t`[0,\,0.618\ldots]`)}。</p>,
    },
    {
      id: 'interpolation-step',
      title: '三点拟合求试探步长',
      question: <p>对 {m(t`\phi(s)=s^2-\sin s`)}，取 {m('s=0,0.5,1')} 的值拟合二次函数。求这一步的插值顶点。</p>,
      solution: <>
        <p>三点值约为 0、−0.22943、0.15853，间隔 {m('h=0.5')}。代入等距顶点公式得</p>
        {d(t`s_{\mathrm q}\approx0.43581`)}
        <p>顶点落在原区间内，可在该点求函数值并更新夹定区间。</p>
      </>,
    },
    {
      id: 'armijo-rosenbrock',
      title: '在给定下降方向上回溯',
      question: <>
        {d(t`f(x)=100(x_1^2-x_2)^2+(x_1-1)^2`)}
        <p>取 {m(t`x_k=(-1,1)^\mathsf{T}`)}、{m(t`d_k=(1,-2)^\mathsf{T}`)}。用 Armijo 回溯，{m(t`\alpha_0=1`)}，{m(t`\beta=1/2`)}，{m('c_1=0.2')}。求接受的步长与新点。</p>
      </>,
      solution: <>
        <p>原值为 4，斜率 {m(t`g_k^\mathsf{T}d_k=-4`)}，接受上界为 {m(t`4-0.8\alpha`)}。</p>
        <p>{m(t`\alpha=1`)}、{m(t`\alpha=1/2`)} 时目标值分别为 101 和 8.5，均失败。{m(t`\alpha=1/4`)} 时目标值为 3.453125，小于上界 3.8，所以接受 {m(t`\alpha_k=1/4`)}。</p>
        {d(t`x_{k+1}=(-0.75,\,0.5)^\mathsf{T}`)}
      </>,
    },
    {
      id: 'wolfe-interval',
      title: '解出 Wolfe 步长区间',
      question: <p>设 {m(t`\phi(\alpha)=(\alpha-2)^2`)}，{m('c_1=0.1')}、{m('c_2=0.5')}。分别求满足普通和强 Wolfe 条件的正步长。</p>,
      solution: <>
        <p>Armijo 化为 {m(t`(\alpha-2)^2\le4-0.4\alpha`)}，给出 {m(t`0<\alpha\le3.6`)}。普通曲率条件给出 {m(t`2\alpha-4\ge-2`)}，强曲率条件给出 {m(t`|2\alpha-4|\le2`)}。</p>
        <p>故普通 Wolfe 的区间为 {m('[1,3.6]')}，强 Wolfe 的区间为 {m('[1,3]')}。</p>
      </>,
    },
  ],
};
