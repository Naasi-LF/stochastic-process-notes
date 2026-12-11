import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const lineSearch = {
  topics: [
    {
      id: 'line-search-problem',
      title: '线搜索问题：精确与非精确',
      body: <>
        <Key>方向 {m(t`d_k`)} 定好以后，选步长就是一个一元函数 {m(t`\phi(\alpha)=f(x_k+\alpha d_k)`)} 的极小化问题。精确线搜索求它的极小点，非精确线搜索只要求“下降得足够多”。</Key>
        <p>第 1 章算法框架的步 3：确定步长因子 {m(t`\alpha_k`)}，使 {m(t`f(x_k+\alpha_kd_k)<f(x_k)`)}。令</p>
        {d(t`\phi(\alpha)=f(x_k+\alpha d_k)`)}
        <p>则要求等价于 {m(t`\phi(\alpha_k)<\phi(0)`)}。这就是<strong>线搜索</strong>（一维搜索）。</p>
        <ul className="method-steps">
          <li><b>精确线搜索</b>：{m(t`\alpha_k`)} 使 {m(t`f`)} 沿 {m(t`d_k`)} 达到极小，{m(t`\phi(\alpha_k)=\min_{\alpha>0}\phi(\alpha)`)}。</li>
          <li><b>非精确线搜索</b>：只要下降量 {m(t`\Delta f_k=f(x_k)-f(x_k+\alpha_kd_k)>0`)} 是可以接受的。</li>
        </ul>
        <p><b>精确线搜索的重要性质</b>：{m(t`\alpha_k`)} 是 {m(t`\phi`)} 的极小点，所以 {m(t`\phi'(\alpha_k)=0`)}，由链式法则 {m(t`\phi'(\alpha)=\nabla f(x_k+\alpha d_k)^Td_k`)}：</p>
        {d(t`\nabla f(x_k+\alpha_kd_k)^Td_k=0,\qquad\text{即}\quad g_{k+1}^Td_k=0`)}
        <p>新点的梯度与旧的搜索方向正交。这条性质在最速下降法、共轭梯度法的分析中反复用到。</p>
        <p><b>二次函数的精确步长</b>：{m(t`f(x)=c^Tx+\frac12x^THx`)}，{m('H')} 正定时 {m(t`\phi(\alpha)`)} 是 {m(t`\alpha`)} 的二次函数，令 {m(t`\phi'(\alpha)=(g_k+\alpha Hd_k)^Td_k=0`)} 得</p>
        {d(t`\alpha_k=-\frac{g_k^Td_k}{d_k^THd_k}`)}
      </>,
    },
    {
      id: 'bracketing',
      title: '搜索区间与进退法',
      body: <>
        <Key>精确线搜索分两步：先用进退法找一个“高—低—高”的区间（极小点一定在里面），再用 0.618 法或插值法把区间缩小。</Key>
        <p><strong>定义 2.1</strong>：设 {m(t`\phi(\alpha^*)=\min_{\alpha\ge0}\phi(\alpha)`)}。若 {m(t`[a,b]\subset[0,+\infty)`)} 使 {m(t`\alpha^*\in(a,b)`)}，称 {m('[a,b]')} 为<strong>搜索区间</strong>。若进一步 {m(t`\phi`)} 在 {m(t`[a,\alpha^*]`)} 上严格递减、在 {m(t`[\alpha^*,b]`)} 上严格递增，称 {m('[a,b]')} 为<strong>单峰区间</strong>，{m(t`\phi`)} 为 {m('[a,b]')} 上的<strong>单峰函数</strong>。</p>
        <p><strong>算法 2.1（进退法）</strong>：从一点出发按一定步长试探，直到函数值呈现“高—低—高”。</p>
        <ol className="method-steps">
          <li>步 1：选 {m(t`\alpha_0\ge0`)}，{m(t`h_0>0`)}，计算 {m(t`\phi_0=\phi(\alpha_0)`)}，{m('k:=0')}；</li>
          <li>步 2：令 {m(t`\alpha_{k+1}=\alpha_k+h_k`)}，计算 {m(t`\phi_{k+1}`)}。若 {m(t`\phi_{k+1}<\phi_k`)} 转步 3，否则转步 4；</li>
          <li>步 3（加大步长）：{m(t`h_{k+1}:=2h_k`)}，{m(t`\alpha:=\alpha_k`)}，{m(t`\alpha_k:=\alpha_{k+1}`)}，{m(t`\phi_k:=\phi_{k+1}`)}，{m('k:=k+1')}，转步 2；</li>
          <li>步 4（反向或输出）：若 {m('k=0')}（第一步就上升了），令 {m(t`h_1:=-h_0`)}，{m(t`\alpha:=\alpha_1`)}，{m(t`\alpha_1:=\alpha_0`)}，{m(t`\phi_1:=\phi_0`)}，{m('k:=1')}，转步 2 反向搜索；否则停止，输出 {m(t`a=\min\{\alpha,\alpha_{k+1}\}`)}，{m(t`b=\max\{\alpha,\alpha_{k+1}\}`)}。</li>
        </ol>
        <p>这里 {m(t`\alpha`)} 记的是“上一个点”。停止时三个点 {m(t`\alpha,\alpha_k,\alpha_{k+1}`)} 的函数值是高—低—高，{m(t`[a,b]`)} 就是近似的单峰区间。</p>
      </>,
    },
    {
      id: 'golden-section',
      title: '2.1 黄金分割法（0.618 法）',
      body: <>
        <Key>在区间里对称地放两个试探点，比较函数值后扔掉一段。比例取 {m(t`t=0.618`)} 恰好让留下的那个试探点可以在下一轮<strong>重复使用</strong>，所以每次迭代只需计算一次函数值。</Key>
        <p>设 {m(t`\phi`)} 是 {m(t`[a_0,b_0]`)} 上的单峰函数，第 {m('i')} 次迭代的区间为 {m(t`[a_i,b_i]`)}，取两个试探点 {m(t`p_i<q_i`)}：</p>
        <ol className="method-steps">
          <li>若 {m(t`\phi(p_i)\le\phi(q_i)`)}，极小点不在 {m(t`(q_i,b_i]`)}，令 {m(t`a_{i+1}:=a_i`)}，{m(t`b_{i+1}:=q_i`)}；</li>
          <li>若 {m(t`\phi(p_i)>\phi(q_i)`)}，极小点不在 {m(t`[a_i,p_i)`)}，令 {m(t`a_{i+1}:=p_i`)}，{m(t`b_{i+1}:=b_i`)}。</li>
        </ol>
        <p><b>推导比例</b>：要求 (a) 两个试探点对称：{m(t`b_i-p_i=q_i-a_i`)}；(b) 每次缩短率相同：{m(t`b_{i+1}-a_{i+1}=t(b_i-a_i)`)}。于是</p>
        {d(t`p_i=a_i+(1-t)(b_i-a_i),\qquad q_i=a_i+t(b_i-a_i)`)}
        <p>情形 (1) 下新区间为 {m(t`[a_i,q_i]`)}，新的右试探点</p>
        {d(t`q_{i+1}=a_i+t(q_i-a_i)=a_i+t^2(b_i-a_i)`)}
        <p>若令 {m(t`t^2=1-t`)}，则 {m(t`q_{i+1}=a_i+(1-t)(b_i-a_i)=p_i`)}，旧的 {m(t`p_i`)} 直接成为新的 {m(t`q_{i+1}`)}，不用重新计算。解得</p>
        {d(t`t=\frac{\sqrt5-1}{2}\approx0.618`)}
        <p><strong>算法 2.2（0.618 法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`[a_0,b_0]`)} 和 {m(t`\varepsilon>0`)}，{m(t`p_0=a_0+0.382(b_0-a_0)`)}，{m(t`q_0=a_0+0.618(b_0-a_0)`)}，计算 {m(t`\phi(p_0),\phi(q_0)`)}，{m('i:=0')}；</li>
          <li>步 1：若 {m(t`\phi(p_i)\le\phi(q_i)`)} 转步 2，否则转步 3；</li>
          <li>步 2（保留左段）：若 {m(t`|q_i-a_i|\le\varepsilon`)}，停止，输出 {m(t`p_i`)}。否则 {m(t`a_{i+1}:=a_i`)}，{m(t`b_{i+1}:=q_i`)}，{m(t`q_{i+1}:=p_i`)}，{m(t`\phi(q_{i+1}):=\phi(p_i)`)}，{m(t`p_{i+1}:=a_{i+1}+0.382(b_{i+1}-a_{i+1})`)}，计算 {m(t`\phi(p_{i+1})`)}，{m('i:=i+1')}，转步 1；</li>
          <li>步 3（保留右段）：若 {m(t`|b_i-p_i|\le\varepsilon`)}，停止，输出 {m(t`q_i`)}。否则 {m(t`a_{i+1}:=p_i`)}，{m(t`b_{i+1}:=b_i`)}，{m(t`p_{i+1}:=q_i`)}，{m(t`\phi(p_{i+1}):=\phi(q_i)`)}，{m(t`q_{i+1}:=a_{i+1}+0.618(b_{i+1}-a_{i+1})`)}，计算 {m(t`\phi(q_{i+1})`)}，{m('i:=i+1')}，转步 1。</li>
        </ol>
        <p>每次区间缩短为原来的 0.618 倍，所以 0.618 法只是<strong>线性收敛</strong>的，效率不高；但每次只需计算一次函数值、不需要导数，适用范围广。</p>
      </>,
    },
    {
      id: 'quadratic-interpolation',
      title: '2.1 二次插值法',
      body: <>
        <Key>用过三个点的抛物线近似 {m(t`\phi`)}，把抛物线的顶点作为新的试探点，然后丢掉一个旧点、重复。三点满足“高—低—高”时抛物线开口向上，顶点就是它的极小点。</Key>
        <p>设三点 {m(t`s_0,\ s_1=s_0+h,\ s_2=s_0+2h`)}（{m('h>0')}）的函数值满足 {m(t`\phi_1<\phi_0`)}，{m(t`\phi_1<\phi_2`)}。Lagrange 插值多项式</p>
        {d(t`q(s)=\frac{(s-s_1)(s-s_2)}{2h^2}\phi_0-\frac{(s-s_0)(s-s_2)}{h^2}\phi_1+\frac{(s-s_0)(s-s_1)}{2h^2}\phi_2`)}
        <p>令 {m(t`q'(s)=0`)}，代入等距条件化简得顶点</p>
        {d(t`\bar s=s_0+\bar h,\qquad \bar h=\frac{(4\phi_1-3\phi_0-\phi_2)h}{2(2\phi_1-\phi_0-\phi_2)}`)}
        <p>又 {m(t`q''(s)=\dfrac{\phi_0-2\phi_1+\phi_2}{h^2}>0`)}（由“高—低—高”），所以 {m('q')} 是凸二次函数，{m(t`\bar s`)} 是它的全局极小点。</p>
        <p><b>迭代</b>：{m(t`\bar s`)} 比 {m(t`s_0`)} 更接近 {m(t`s^*`)}，用 {m(t`\bar s,\bar h`)} 替换 {m(t`s_0,h`)} 重复计算。目标函数的导数只在推导中隐式使用，程序中不需要导数。</p>
        <p><strong>算法 2.3（二次插值法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：由进退法得 {m(t`s_0<s_1<s_2`)}，{m(t`\phi_1<\phi_0`)}，{m(t`\phi_1<\phi_2`)}，给定 {m(t`\varepsilon>0`)}；</li>
          <li>步 1：若 {m(t`|s_2-s_0|<\varepsilon`)}，停止，输出 {m(t`s^*\approx s_1`)}；</li>
          <li>步 2：计算插值点 {m(t`\bar s`)} 和 {m(t`\bar\phi=\phi(\bar s)`)}。若 {m(t`\phi_1\le\bar\phi`)} 转步 4，否则转步 3；</li>
          <li>步 3（{m(t`\bar s`)} 更好，它成为新的中间点）：若 {m(t`s_1>\bar s`)}，则 {m(t`s_2:=s_1`)}，{m(t`s_1:=\bar s`)}，{m(t`\phi_2:=\phi_1`)}，{m(t`\phi_1:=\bar\phi`)}；否则 {m(t`s_0:=s_1`)}，{m(t`s_1:=\bar s`)}，{m(t`\phi_0:=\phi_1`)}，{m(t`\phi_1:=\bar\phi`)}。转步 1；</li>
          <li>步 4（{m(t`s_1`)} 仍是最好的，{m(t`\bar s`)} 成为新的端点）：若 {m(t`s_1<\bar s`)}，则 {m(t`s_2:=\bar s`)}，{m(t`\phi_2:=\bar\phi`)}；否则 {m(t`s_0:=\bar s`)}，{m(t`\phi_0:=\bar\phi`)}。转步 1。</li>
        </ol>
        <p>无论哪种情形，新的三点仍满足“高—低—高”，且区间变短。</p>
      </>,
    },
    {
      id: 'wolfe',
      title: '2.2 非精确线搜索：Wolfe 准则',
      body: <>
        <Key>Wolfe 准则两个条件：第一个保证“下降得足够多”（步长不能太大），第二个保证“斜率已经变平缓了”（步长不能太小）。</Key>
        <p>给定 {m(t`\rho\in(0,0.5)`)}，{m(t`\sigma\in(\rho,1)`)}，求 {m(t`\alpha_k`)} 使下面两式同时成立：</p>
        {d(t`\begin{aligned}
          f(x_k+\alpha_kd_k)&\le f(x_k)+\rho\alpha_kg_k^Td_k &\quad&(2.10)\\
          \nabla f(x_k+\alpha_kd_k)^Td_k&\ge\sigma g_k^Td_k &&(2.11)
        \end{aligned}`)}
        <p>用 {m(t`\phi`)} 的语言：{m(t`g_k^Td_k=\phi'(0)<0`)}。(2.10) 说 {m(t`\phi(\alpha)`)} 要落在过 {m(t`(0,\phi(0))`)}、斜率为 {m(t`\rho\phi'(0)`)} 的直线下方；(2.11) 说新点的斜率 {m(t`\phi'(\alpha)\ge\sigma\phi'(0)`)}，即不再像起点那样陡。</p>
        <p><b>强 Wolfe 准则</b>：把 (2.11) 换成更强的</p>
        {d(t`|\nabla f(x_k+\alpha_kd_k)^Td_k|\le-\sigma g_k^Td_k\qquad(2.12)`)}
        <p>它还限制了斜率不能太大的正数。{m(t`\sigma`)} 越小，{m(t`\phi'(\alpha_k)`)} 越接近 0，就越接近精确线搜索（精确线搜索正是 {m(t`\phi'(\alpha_k)=0`)}）。</p>
        <p><strong>定理 2.1</strong>：设 {m('f')} 有下界且 {m(t`g_k^Td_k<0`)}，{m(t`\rho\in(0,0.5)`)}，{m(t`\sigma\in(\rho,1)`)}，则存在区间 {m('[a,b]')}，{m('0<a<b')}，使每个 {m(t`\alpha\in[a,b]`)} 都满足 (2.10) 和 (2.12)。即满足 Wolfe 准则的步长一定存在（有限终止性）。</p>
      </>,
    },
    {
      id: 'armijo',
      title: '2.2 非精确线搜索：Armijo 准则',
      body: <>
        <Key>Armijo 准则就是“从步长 1 开始，不满足充分下降条件就乘 {m(t`\beta`)} 缩小，直到满足为止”（回溯法）。它只检查 Wolfe 的第一个条件，步长不会太小是靠“从大往小试”保证的。</Key>
        <p>给定 {m(t`\beta\in(0,1)`)}，{m(t`\sigma\in(0,0.5)`)}，令 {m(t`\alpha_k=\beta^{m_k}`)}，其中 {m(t`m_k`)} 是满足下式的<strong>最小非负整数</strong> {m('m')}：</p>
        {d(t`f(x_k+\beta^md_k)\le f(x_k)+\sigma\beta^mg_k^Td_k\qquad(2.13)`)}
        <p>若 {m('f')} 连续可微且 {m(t`g_k^Td_k<0`)}，则对充分大的 {m('m')}，(2.13) 一定成立（因为 {m(t`f(x_k+\alpha d_k)=f(x_k)+\alpha g_k^Td_k+o(\alpha)`)}，而 {m(t`\sigma<1`)}），所以 Armijo 准则有限终止。</p>
        <Note>课件这里写的是“存在正数 {m(t`\sigma`)}，使得对于充分大的正整数 {m('m')}，(2.13) 式成立”。实际上 {m(t`\sigma`)} 是事先给定的，结论对<strong>任意</strong> {m(t`\sigma\in(0,1)`)} 都成立，不需要“存在某个 {m(t`\sigma`)}”。</Note>
        <p><strong>算法 2.4（Armijo 准则）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`\beta\in(0,1)`)}，{m(t`\sigma\in(0,0.5)`)}，令 {m('m:=0')}；</li>
          <li>步 1：若 {m(t`f(x_k+\beta^md_k)\le f(x_k)+\sigma\beta^mg_k^Td_k`)}，置 {m(t`m_k:=m`)}，{m(t`x_{k+1}:=x_k+\beta^{m_k}d_k`)}，停止；否则转步 2；</li>
          <li>步 2：令 {m('m:=m+1')}，转步 1。</li>
        </ol>
        <p>课件的 Matlab 程序取 {m(t`\beta=0.5`)}，{m(t`\sigma=0.2`)}，最多试 20 次。</p>
      </>,
    },
    {
      id: 'convergence',
      title: '2.3 线搜索法的收敛性',
      body: <>
        <Key>只要搜索方向与负梯度的夹角始终<strong>严格小于 90°</strong>（不能越来越接近垂直），配上精确线搜索、Wolfe 或 Armijo 中任何一种步长规则，算法都全局收敛到驻点。</Key>
        <p><strong>算法 2.5（线搜索法框架）</strong>：步 1 若 {m(t`\|g_k\|\le\varepsilon`)} 停止；步 2 确定下降方向 {m(t`d_k`)}，{m(t`g_k^Td_k<0`)}；步 3 用精确线搜索（0.618 法、二次插值法）或非精确线搜索（Wolfe、Armijo）求 {m(t`\alpha_k`)}；步 4 {m(t`x_{k+1}=x_k+\alpha_kd_k`)}，转步 1。</p>
        <p><b>方向条件</b>：{m(t`d_k`)} 与 {m(t`-g_k`)} 的夹角 {m(t`\theta_k`)} 满足</p>
        {d(t`0\le\theta_k\le\frac\pi2-\mu,\quad\mu\in\Big(0,\frac\pi2\Big),\qquad \cos\theta_k=\frac{-g_k^Td_k}{\|g_k\|\|d_k\|}\ge\sin\mu>0\qquad(2.15)`)}
        <p><strong>定理 2.2</strong>：{m('f')} 有下界，{m(t`\nabla f`)} 在水平集 {m(t`L(x_0)=\{x:f(x)\le f(x_0)\}`)} 上存在且一致连续，{m(t`d_k`)} 满足 (2.15)，则</p>
        <ol className="method-steps">
          <li>用 Wolfe 准则求步长时，{m(t`\|g_k\|\to0`)}；</li>
          <li>用 Armijo 准则求步长时，{m(t`\{x_k\}`)} 的任何聚点 {m(t`x^*`)} 都满足 {m(t`\nabla f(x^*)=0`)}。</li>
        </ol>
        <p><b>(1) 的证明思路</b>（反证，设 {m(t`\|g_k\|\ge\varepsilon>0`)}）：</p>
        <ol className="method-steps">
          <li>由 (2.10)，{m(t`f(x_k)`)} 单调下降且有下界，所以 {m(t`f(x_k)-f(x_{k+1})\to0`)}。记 {m(t`s_k=\alpha_kd_k`)}，由 (2.10)、(2.15)：
            {d(t`0\le\|g_k\|\|s_k\|\sin\mu\le-g_k^Ts_k\le\frac1\rho\big(f(x_k)-f(x_{k+1})\big)\to0`)}
            因 {m(t`\|g_k\|\ge\varepsilon`)}，得 {m(t`\|s_k\|\to0`)}。</li>
          <li>由一致连续，{m(t`\nabla f(x_{k+1})^Ts_k=g_k^Ts_k+o(\|s_k\|)`)}，而 {m(t`|g_k^Ts_k|\ge\varepsilon\sin\mu\|s_k\|`)}，所以 {m(t`\dfrac{\nabla f(x_{k+1})^Ts_k}{g_k^Ts_k}\to1`)}。</li>
          <li>但 (2.11) 给出这个比值 {m(t`\le\sigma<1`)}（两边除以负数 {m(t`g_k^Ts_k`)} 变号），矛盾。</li>
        </ol>
        <p><b>(2) 的证明思路</b>（反证，设聚点处 {m(t`\nabla f(x^*)\ne0`)}）：同样得 {m(t`g_k^Ts_k\to0`)}、{m(t`\|s_k\|\to0`)}，所以 {m(t`m_k\to\infty`)}。由 {m(t`m_k`)} 的最小性，步长 {m(t`s_k/\beta`)} 不满足 (2.13)：{m(t`f(x_k+s_k/\beta)-f(x_k)>\sigma g_k^Ts_k/\beta`)}。令 {m(t`p_k=s_k/\|s_k\|`)}，取收敛子列 {m(t`p_k\to p^*`)} 并取极限，得 {m(t`\nabla f(x^*)^Tp^*\ge\sigma\nabla f(x^*)^Tp^*`)}，即 {m(t`\nabla f(x^*)^Tp^*\ge0`)}；另一方面由 (2.15)，{m(t`-\nabla f(x^*)^Tp^*\ge\|\nabla f(x^*)\|\sin\mu>0`)}，矛盾。</p>
        <p><strong>定理 2.3</strong>：同样条件下，若步长由精确线搜索得到，则 {m(t`g_k=0`)}（有限步终止）或 {m(t`g_k\to0`)}。</p>
        <p><b>证明思路</b>：反证设 {m(t`\|g_k\|\ge\varepsilon`)}，则 {m(t`\dfrac{-g_k^Td_k}{\|d_k\|}\ge\varepsilon\sin\mu=\varepsilon_0`)}。由一致连续，存在 {m(t`\bar\alpha>0`)}，沿 {m(t`d_k`)} 走长度 {m(t`\bar\alpha`)} 时梯度变化不超过 {m(t`\frac12\varepsilon_0`)}，于是 {m(t`f\big(x_k+\frac{\bar\alpha}{\|d_k\|}d_k\big)\le f(x_k)-\frac12\bar\alpha\varepsilon_0`)}。精确线搜索得到的 {m(t`f(x_{k+1})`)} 只会更小，每步至少下降固定量 {m(t`\frac12\bar\alpha\varepsilon_0`)}，与 {m(t`f(x_k)-f(x_{k+1})\to0`)} 矛盾。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'golden-iteration',
      title: '例 2.1 · 0.618 法的第一次缩区间',
      question: <p>用 0.618 法求 {m(t`\phi(s)=s^2-\sin s`)} 在 {m('[0,1]')} 上的极小点。写出第一次迭代，保留哪一段？下一个需要计算函数值的点是哪个？</p>,
      solution: <>
        <p>{m(t`p_0=0.382`)}，{m(t`q_0=0.618`)}：</p>
        {d(t`\phi(p_0)=0.1459-0.3727\approx-0.2268,\qquad \phi(q_0)=0.3819-0.5794\approx-0.1975`)}
        <p>{m(t`\phi(p_0)\le\phi(q_0)`)}，保留左段 {m(t`[a_1,b_1]=[0,\,0.618]`)}。旧的 {m(t`p_0`)} 直接成为 {m(t`q_1=0.382`)}，只需新算</p>
        {d(t`p_1=0+0.382\times0.618\approx0.236`)}
        <p>课件用程序取 {m(t`\delta=10^{-4},\varepsilon=10^{-5}`)} 迭代 21 次，得近似极小点 {m(t`s\approx0.450183`)}。精确值满足 {m(t`\phi'(s)=2s-\cos s=0`)}，{m(t`s^*\approx0.450184`)}，{m(t`\phi(s^*)\approx-0.2325`)}。</p>
      </>,
    },
    {
      id: 'interpolation-step',
      title: '例 2.2 · 二次插值法的一步',
      question: <p>对 {m(t`\phi(s)=s^2-\sin s`)}，取 {m(t`s_0=0,\ s_1=0.5,\ s_2=1`)}，求二次插值的顶点 {m(t`\bar s`)}，并说明下一组三点怎么取。</p>,
      solution: <>
        <p>{m(t`\phi_0=0`)}，{m(t`\phi_1=0.25-0.4794=-0.2294`)}，{m(t`\phi_2=1-0.8415=0.1585`)}，满足高—低—高。{m(t`h=0.5`)}：</p>
        {d(t`\bar h=\frac{(4\phi_1-3\phi_0-\phi_2)h}{2(2\phi_1-\phi_0-\phi_2)}=\frac{(-0.9177-0.1585)\times0.5}{2\times(-0.4589-0.1585)}=\frac{-0.5381}{-1.2348}\approx0.4358`)}
        <p>{m(t`\bar s\approx0.4358`)}，{m(t`\bar\phi\approx0.1899-0.4222=-0.2323<\phi_1`)}。按算法 2.3 步 3：{m(t`s_1=0.5>\bar s`)}，所以新三点为 {m(t`(0,\ 0.4358,\ 0.5)`)}。</p>
        <p>只一步就已经很接近 {m(t`s^*\approx0.4502`)}。课件程序取 {m(t`\varepsilon=10^{-6}`)} 只迭代 4 次就得到 0.450184，比 0.618 法的 21 次快得多。</p>
      </>,
    },
    {
      id: 'armijo-rosenbrock',
      title: '例 2.3 · Armijo 准则求步长',
      question: <>
        {d(t`\min f(x)=100(x_1^2-x_2)^2+(x_1-1)^2`)}
        <p>当前点 {m(t`x_k=(-1,1)^T`)}，下降方向 {m(t`d_k=(1,-2)^T`)}，{m(t`\beta=0.5`)}，{m(t`\sigma=0.2`)}。用 Armijo 准则求步长因子。</p>
      </>,
      solution: <>
        <p>{m(t`f(x_k)=0+4=4`)}，{m(t`g_k=(400\cdot(-1)\cdot0+2\cdot(-2),\ 0)^T=(-4,0)^T`)}，{m(t`g_k^Td_k=-4`)}。接受条件：{m(t`f(x_k+\beta^md_k)\le4-0.8\beta^m`)}。</p>
        <ul className="method-steps">
          <li>{m('m=0')}：{m(t`x=(0,-1)`)}，{m(t`f=100+1=101>3.2`)}，不接受；</li>
          <li>{m('m=1')}：{m(t`x=(-0.5,0)`)}，{m(t`f=6.25+2.25=8.5>3.6`)}，不接受；</li>
          <li>{m('m=2')}：{m(t`x=(-0.75,0.5)`)}，{m(t`f=100\times0.0625^2+1.75^2=3.4531\le3.8`)}，接受。</li>
        </ul>
        {d(t`m_k=2,\quad\alpha_k=0.25,\quad x_{k+1}=(-0.75,\ 0.5)^T,\quad f(x_{k+1})=3.4531`)}
      </>,
    },
    {
      id: 'wolfe-interval',
      title: '练习 · Wolfe 步长区间',
      question: <p>设 {m(t`\phi(\alpha)=(\alpha-2)^2`)}（即 {m(t`f(x_k+\alpha d_k)`)}），{m(t`\rho=0.1`)}，{m(t`\sigma=0.5`)}。分别求满足 Wolfe 准则和强 Wolfe 准则的步长范围，并与精确线搜索比较。</p>,
      solution: <>
        <p>{m(t`\phi(0)=4`)}，{m(t`\phi'(0)=g_k^Td_k=-4`)}，{m(t`\phi'(\alpha)=2\alpha-4`)}。</p>
        <ul className="method-steps">
          <li>(2.10)：{m(t`(\alpha-2)^2\le4-0.4\alpha\iff\alpha(\alpha-3.6)\le0\iff0<\alpha\le3.6`)}；</li>
          <li>(2.11)：{m(t`2\alpha-4\ge-2\iff\alpha\ge1`)}；</li>
          <li>(2.12)：{m(t`|2\alpha-4|\le2\iff1\le\alpha\le3`)}。</li>
        </ul>
        <p>Wolfe 准则：{m(t`\alpha\in[1,3.6]`)}；强 Wolfe 准则：{m(t`\alpha\in[1,3]`)}。精确线搜索 {m(t`\alpha^*=2`)} 在两个区间内。{m(t`\sigma`)} 越小，强 Wolfe 区间 {m(t`[2-2\sigma,2+2\sigma]`)} 越窄，越接近精确线搜索。</p>
      </>,
    },
  ],
};
