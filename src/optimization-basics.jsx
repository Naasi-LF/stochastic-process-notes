import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const optimizationBasics = {
  topics: [
    {
      id: 'optimization-problem',
      title: '目标函数、约束与极小点',
      body: <>
        <p>最优化问题就是在所有允许的方案构成的<strong>可行域</strong> {m('D')} 里，挑一个决策向量 {m('x')}，使<strong>目标函数</strong> {m('f(x)')} 的值尽可能小（若求最大化 {m(t`\max f(x)`)}，只需加个负号转成 {m(t`\min(-f(x))`)}）。可行域通常由等式约束 {m('h_i(x)=0')}、不等式约束 {m(t`g_j(x)\ge0`)} 或变量上下界共同围成；没有任何约束条件时称为<strong>无约束最优化</strong>，此时可行域就是整个空间 {m(t`D=\mathbb R^n`)}：</p>
        {d(t`\min_{x\in D} f(x)`)}
        <p>区分几组核心概念：若 {m(t`x^\ast\in D`)} 对<strong>所有</strong>可行点 {m(t`x\in D`)} 都满足 {m(t`f(x^\ast)\le f(x)`)}，称 {m(t`x^\ast`)} 为<strong>全局极小点</strong>；若只要求在 {m(t`x^\ast`)} 周围某个小邻域与 {m('D')} 的交集内成立，则称为<strong>局部极小点</strong>。若把除 {m(t`x^\ast`)} 自身以外的“{m(t`\le`)}”换成严格的“{m('<')}”，就分别称为<strong>严格全局 / 严格局部极小点</strong>。注意用词区别：{m(t`x^\ast`)} 是自变量向量，叫<strong>极小点（最优解）</strong>；代进去算出来的数值 {m(t`f(x^\ast)`)} 叫<strong>极小值（最优值）</strong>。</p>
      </>,
    },
    {
      id: 'norms',
      title: '向量范数与矩阵范数',
      body: <>
        <p><strong>向量范数</strong> {m(t`\|x\|`)} 用来度量向量的长度或两点间的距离，必须满足三条公理：正定性（非负，且仅零向量范数为 {m('0')}）、齐次性 {m(t`\|\alpha x\|=|\alpha|\|x\|`)} 和三角不等式 {m(t`\|x+y\|\le\|x\|+\|y\|`)}。最常用的 {m('1')} 范数、{m('2')} 范数与 {m(t`\infty`)} 范数，分别对应<strong>各分量绝对值之和、欧氏几何长度、绝对值最大的那个分量</strong>：</p>
        {d(t`\begin{gathered}
          \|x\|_p=\left(\sum_i |x_i|^p\right)^{1/p}\quad(p\ge1)\\
          \|x\|_\infty=\max_i|x_i|
        \end{gathered}`)}
        <p><strong>诱导矩阵范数（算子范数）</strong>衡量矩阵 {m('A')} 作用在单位向量上最多能把它拉长多少倍，天然满足相容不等式 {m(t`\|Ax\|\le\|A\|\|x\|`)} 和 {m(t`\|AB\|\le\|A\|\|B\|`)}：</p>
        {d(t`\|A\|_p=\sup_{\|x\|_p=1}\|Ax\|_p`)}
        <p>做题必背四个手算公式：<strong>矩阵 {m('1')} 范数 = 最大绝对列和</strong>（先每列绝对值相加，再取最大）；<strong>矩阵 {m(t`\infty`)} 范数 = 最大绝对行和</strong>（先每行绝对值相加，再取最大）；<strong>矩阵 {m('2')} 范数（谱范数）</strong>等于最大奇异值 {m(t`\sqrt{\lambda_{\max}(A^\mathsf{T}A)}`)}（实对称阵就是特征值绝对值的最大者）；<strong>Frobenius 范数 {m(t`\|A\|_F`)}</strong> 则是把矩阵所有元素平方求和再开根号。在有限维空间 {m(t`\mathbb R^n`)} 中任意两种范数都等价，因此用哪种范数判断点列收敛得到的结论完全相同。</p>
      </>,
    },
    {
      id: 'derivatives',
      title: '梯度、Jacobian 与 Hessian',
      body: <>
        <p>对标量函数 {m(t`f:\mathbb R^n\to\mathbb R`)}，把各分量的一阶偏导数竖着排成列向量，就是<strong>梯度</strong> {m(t`g(x)=\nabla f(x)`)}。梯度指向函数值增长最快的方向；沿任意向量 {m('d')} 迈出无穷小一步时，函数的一阶变化率就是内积 {m(t`g(x)^\mathsf{T}d`)}（当 {m('d')} 取单位向量 {m(t`\|d\|_2=1`)} 时，即为方向导数）。</p>
        <p>对向量值函数 {m(t`F:\mathbb R^n\to\mathbb R^m`)}，把每个分量 {m('F_i')} 的梯度转置成行向量、一行行叠成 {m(t`m\times n`)} 矩阵，就是 <strong>Jacobian（雅可比）矩阵</strong> {m('J_F(x)')}。标量函数 {m('f')} 的二阶偏导数排成的 {m(t`n\times n`)} 方阵称为 <strong>Hessian（海森）矩阵</strong> {m(t`H(x)=\nabla^2 f(x)`)}——它其实就是梯度向量 {m('g(x)')} 的 Jacobian；只要二阶偏导数连续，Hessian 矩阵必为对称阵：</p>
        {d(t`\begin{gathered}
          (J_F(x))_{ij}=\frac{\partial F_i}{\partial x_j}\\
          H_{ij}(x)=\frac{\partial^2 f}{\partial x_i\partial x_j}
        \end{gathered}`)}
        <p>一阶线性近似写为 {m(t`F(x+h)=F(x)+J_F(x)h+o(\|h\|)`)}。注意多元向量函数没有直接的拉格朗日中值点，做理论推导时通常沿着连接 {m('x')} 与 {m('x+h')} 的线段积分：{m(t`F(x+h)-F(x)=\int_0^1 J_F(x+th)h\,dt`)}。</p>
      </>,
    },
    {
      id: 'taylor-lipschitz',
      title: '泰勒展开与 Lipschitz 连续',
      body: <>
        <p>最优化算法大多靠当前点附近的泰勒展开来探路：一阶展开用切平面近似原函数，二阶展开再加上刻画地形凹凸弯曲程度的二次曲率项：</p>
        {d(t`\begin{aligned}
          f(x+h)
          &=f(x)+g(x)^\mathsf{T}h\\
          &\quad+\tfrac12h^\mathsf{T}H(x)h+o(\|h\|^2)
        \end{aligned}`)}
        <p>若区域内存在统一常数 {m('L>0')}，使得任意两点都有 {m(t`\|F(x)-F(y)\|\le L\|x-y\|`)}，称 {m('F')} 在该区域上 <strong>{m('L')}-Lipschitz 连续</strong>（直观意思是函数的变化快慢有封顶上界 {m('L')}；在凸集上，只要 {m('J_F(x)')} 的范数处处不超过 {m('L')}，沿线段积分就能推出 {m('L')}-Lipschitz 连续）。</p>
        <p>在收敛性证明里出镜率最高的是“<strong>梯度 {m('L')}-Lipschitz 连续</strong>”（即 {m(t`\|g(x)-g(y)\|\le L\|x-y\|`)}）：它意味着函数向上弯曲的曲率不超过 {m('L')}，从而能用一个开口向上的二次函数把原函数从上方稳稳包住，这就是证明梯度类算法下降量的核心工具——<strong>下降引理</strong>：</p>
        {d(t`f(x+h)\le f(x)+g(x)^\mathsf{T}h+\tfrac L2\|h\|^2`)}
      </>,
    },
    {
      id: 'convex-sets',
      title: '凸集、凸包与多面体',
      body: <>
        <p><strong>凸集</strong>的几何图像非常直观：在集合 {m('D')} 内任取两点 {m('x,y')}，<strong>连接它们的整条线段都完全落在 {m('D')} 里面</strong>（没有凹口也没有空洞），即对任意 {m(t`t\in[0,1]`)} 都有 {m('tx+(1-t)y\in D')}。任意多个凸集的交集仍然是凸集（但并集一般不再是凸集）。</p>
        <p>包含给定集合的最小凸集称为它的<strong>凸包</strong>，等价于取原集合中任意有限个点做非负且权重之和为 {m('1')} 的加权平均（凸组合）所构成的全集。常见的超平面 {m(t`\{x:a^\mathsf{T}x=b\}`)}、闭半空间 {m(t`\{x:a^\mathsf{T}x\le b\}`)} 都是凸集；由有限个线性等式和线性不等式共同围出的<strong>多面体</strong>（如线性规划的可行域）也一定是凸集。若集合对任意非负系数的线性组合封闭，则称为<strong>凸锥</strong>（例如非负象限 {m(t`x\ge0`)} 或 {m(t`\{x:Ax\ge0\}`)}）。</p>
      </>,
    },
    {
      id: 'convex-functions',
      title: '凸函数、严格凸与强凸',
      body: <>
        <p>定义在凸集上的函数 {m('f')}，如果图像上<strong>任意两点连成的弦都在函数图像上方（或重合）</strong>，就称为<strong>凸函数</strong>（像一只向上开口的碗）；只要两点不重合且 {m('0<t<1')} 时严格取“{m('<')}”，就称为<strong>严格凸函数</strong>。凸函数的非负线性组合仍是凸函数，它的任意次水平集 {m(t`\{x:f(x)\le c\}`)} 也必是凸集：</p>
        {d(t`\begin{aligned}
          &f(tx+(1-t)y)\\
          &\qquad\le t f(x)+(1-t)f(y)
        \end{aligned}`)}
        <p>当 {m('f')} 可微时，有一条极好用的<strong>一阶充要判据</strong>：<strong>凸函数的图像处处位于任意一点切平面的上方</strong>（所以一旦某点梯度为 {m('0')}，水平切平面就在最底下托住整个图像，该点立刻是全局极小点！）。如果切平面上方还能再垫起一个固定曲率的二次碗 {m(t`\tfrac m2\|y-x\|^2`)}（{m('m>0')}），即 {m(t`f(y)\ge f(x)+g(x)^\mathsf{T}(y-x)+\tfrac m2\|y-x\|^2`)}，则称为 <strong>{m('m')}-强凸（一致凸）函数</strong>：</p>
        {d(t`f(y)\ge f(x)+g(x)^\mathsf{T}(y-x)`)}
        <p>当 {m('f')} 在开凸集上二阶连续可微时，做题最常直接看 Hessian 矩阵的<strong>二阶判据</strong>：① <strong>{m('f')} 是凸函数 {m(t`\Longleftrightarrow`)} 处处有 {m(t`H(x)\succeq0`)}（半正定）</strong>；② 若处处有 {m(t`H(x)\succ0`)}（正定），则 {m('f')} 必<strong>严格凸</strong>（反之未必，如 {m('x^4')} 严格凸但在原点二阶导为 {m('0')}）；③ <strong>{m('f')} 是 {m('m')}-强凸函数 {m(t`\Longleftrightarrow`)} 处处有 {m(t`H(x)\succeq mI`)}</strong>（最小特征值处处不低于正数 {m('m')}）。</p>
      </>,
    },
    {
      id: 'optimality-conditions',
      title: '一阶与二阶最优性条件',
      body: <>
        <p>对<strong>无约束问题（或可行域内点）</strong>，判别局部极小点的三板斧与一元微积分完全对应：① <strong>一阶必要条件</strong>：若 {m(t`x^\ast`)} 是局部极小点，梯度必为零 {m(t`g(x^\ast)=0`)}（梯度为零的点统称<strong>驻点</strong>，可能是极小、极大或鞍点）；② <strong>二阶必要条件</strong>：二阶连续可微时，局部极小点还必须满足 {m(t`H(x^\ast)\succeq0`)}（否则沿负特征值对应的方向迈一小步，函数值就会降低）；③ <strong>二阶充分条件</strong>：若 {m(t`g(x^\ast)=0`)} 且 <strong>{m(t`H(x^\ast)\succ0`)}（严格正定）</strong>，则 {m(t`x^\ast`)} 一定是<strong>严格局部极小点</strong>！至于 {m(t`g(x^\ast)=0`)} 但 {m(t`H(x^\ast)`)} 只是半正定（含零特征值）的退化驻点，单靠二阶导数无法定性，必须看更高阶项或直接按定义分析。</p>
        <p>一旦换成<strong>凸优化问题</strong>（可微凸目标 {m('f')} + 凸可行域 {m('D')}），所有局部极小点自动升级为<strong>全局极小点</strong>，且一阶条件直接成为充要条件——点 {m(t`x^\ast\in D`)} 是全局极小点，当且仅当往可行域内任何其他点 {m('x')} 的方向走，一阶变化率都非负：</p>
        {d(t`g(x^\ast)^\mathsf{T}(x-x^\ast)\ge0,\qquad x\in D`)}
        <p>无约束时（{m(t`D=\mathbb R^n`)}）上式就退化为我们熟悉的 {m(t`g(x^\ast)=0`)}。若目标函数还严格凸，只要极小点存在就必定唯一（强凸则保证全局极小点存在且唯一）。</p>
      </>,
    },
    {
      id: 'convergence',
      title: '迭代、收敛速度与停止准则',
      body: <>
        <p>绝大多数非线性优化算法都采用<strong>线搜索下降迭代</strong>：在第 {m('k')} 步点 {m('x_k')} 处，先找一个<strong>下降方向</strong> {m('d_k')}，再选一个正<strong>步长</strong> {m(t`\alpha_k>0`)}，跨到新点 {m(t`x_{k+1}=x_k+\alpha_kd_k`)}。由一阶泰勒展开可知，只要方向满足 {m(t`g_k^\mathsf{T}d_k<0`)}（与负梯度夹角小于 {m('90^\\circ')}），步长取得足够小时就必定能使目标函数严格下降。</p>
        <p>注意区分文献里的两个词：<strong>局部收敛</strong>指“初值 {m('x_0')} 必须离真解足够近才能收敛”；<strong>全局收敛</strong>指“从任意初值出发都能收敛”（注意在一般非凸问题里，“全局收敛”只是保证序列不发散且 {m(t`\|g_k\|\to0`)} 收敛到某个驻点，并不保证找到全局极小点！）。记第 {m('k')} 步误差为 {m(t`e_k=\|x_k-x^\ast\|`)}：</p>
        <p>按误差缩小的快慢划分收敛阶：若 {m(t`e_{k+1}/e_k\to q\in(0,1)`)}（每步按固定比例打折），称为<strong>线性收敛</strong>；若比值 {m(t`e_{k+1}/e_k\to0`)}（打折越来越狠），称为<strong>超线性收敛</strong>；若 {m(t`e_{k+1}/e_k^2\to q>0`)}（每步有效数字位数翻倍），称为<strong>二次收敛</strong>；更一般地，{m(t`e_{k+1}/e_k^p\to q>0`)} 称为 <strong>{m('p')} 阶收敛</strong>。</p>
        <p>实际编程迭代时，常用<strong>梯度范数足够小</strong>作为主停机判据，并辅以相对步长、目标函数相对变化量及最大迭代次数兜底（注意不能光看步长很小就停，因为线搜索卡死停滞时步长虽小，梯度却远未接近零）：</p>
        {d(t`\begin{gathered}
          \|g(x_k)\|\le\varepsilon_g\\
          \frac{\|x_{k+1}-x_k\|}{\max(1,\|x_k\|)}
          \le\varepsilon_x\\
          \frac{|f(x_{k+1})-f(x_k)|}{\max(1,|f(x_k)|)}
          \le\varepsilon_f
        \end{gathered}`)}
      </>,
    },
  ],
  exercises: [
    {
      id: 'matrix-norms',
      title: '用行和、列和计算矩阵范数',
      question: <>{d(t`A=\begin{pmatrix}1&2\\0&-2\end{pmatrix}`)}<p>求 {m(t`\|A\|_1`)}、{m(t`\|A\|_\infty`)} 和 {m(t`\|A\|_F`)}。</p></>,
      solution: <p>两列的绝对和为 1、4，两行的绝对和为 3、2。故 {m(t`\|A\|_1=4`)}、{m(t`\|A\|_\infty=3`)}。元素平方和为 9，所以 {m(t`\|A\|_F=3`)}。</p>,
    },
    {
      id: 'positive-quadratic',
      title: '二次函数的唯一极小点',
      question: <p>对 {m(t`f(x,y)=x^2+xy+2y^2-2x-4y`)}，求梯度、Hessian 和全局极小点。</p>,
      solution: <>
        {d(t`\begin{gathered}
          g=\begin{pmatrix}2x+y-2\\x+4y-4\end{pmatrix}\\
          H=\begin{pmatrix}2&1\\1&4\end{pmatrix}\\
          g=0\ \Longrightarrow\ (x,y)=(4/7,6/7)
        \end{gathered}`)}
        <p>首个顺序主子式为 2，行列式为 7，故 Hessian 正定。目标严格凸，该驻点是唯一全局极小点。</p>
      </>,
    },
    {
      id: 'boundary-optimum',
      title: '约束边界上的极小点',
      question: <p>在区间 {m('[0,1]')} 上最小化 {m('f(x)=(x-2)^2')}。求全局极小点，并检验凸可行域上的一阶条件。</p>,
      solution: <p>区间内 {m(t`f'(x)=2(x-2)<0`)}，因此全局极小点为 1。对任意 {m(t`x\in[0,1]`)}，{m(t`f'(1)(x-1)=-2(x-1)\ge0`)}，满足一阶条件。</p>,
    },
    {
      id: 'degenerate-stationary-point',
      title: '二阶条件无法定性的驻点',
      question: <p>比较 {m('f(x)=x^4')} 和 {m('h(x)=x^3')} 在原点是否有极小值。</p>,
      solution: <p>两者在原点的一阶和二阶导数均为 0。{m('x^4')} 在所有非零点都大于 0，因此原点是严格全局极小点。{m('x^3')} 在原点两侧变号，原点只有驻点性质。</p>,
    },
  ],
};
