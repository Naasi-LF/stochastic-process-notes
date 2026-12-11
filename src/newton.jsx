import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const newton = {
  topics: [
    {
      id: 'steepest-descent',
      title: '3.1 最速下降法',
      body: <>
        <Key>负梯度方向是函数<strong>局部</strong>下降最快的方向，所以最速下降法取 {m(t`d_k=-g_k`)}。它简单、全局收敛，但用精确线搜索时相邻两步方向互相垂直，路径呈锯齿形，收敛很慢。</Key>
        <p>设 {m('f')} 在 {m(t`x_k`)} 附近连续可微，由泰勒展开 {m(t`f(x_k+\alpha d_k)=f(x_k)+\alpha g_k^Td_k+o(\alpha)`)}，沿方向 {m(t`d_k`)} 的变化率为</p>
        {d(t`\lim_{\alpha\to0}\frac{f(x_k+\alpha d_k)-f(x_k)}{\alpha}=g_k^Td_k=\|g_k\|\|d_k\|\cos\bar\theta_k`)}
        <p>{m(t`\bar\theta_k`)} 是 {m(t`g_k`)} 与 {m(t`d_k`)} 的夹角。方向长度固定时，{m(t`\cos\bar\theta_k=-1`)}（{m(t`\bar\theta_k=\pi`)}）变化率最小，即</p>
        {d(t`d_k=-\nabla f(x_k)\qquad(3.2)`)}
        <p>这就是“最速下降方向”名字的由来（也叫梯度法）。</p>
        <p><strong>算法 3.1（最速下降法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：选初始点 {m(t`x_0`)}，容许误差 {m(t`0\le\varepsilon\ll1`)}，{m('k:=0')}；</li>
          <li>步 1：计算 {m(t`g_k=\nabla f(x_k)`)}。若 {m(t`\|g_k\|\le\varepsilon`)}，停止，输出 {m(t`x_k`)}；</li>
          <li>步 2：取方向 {m(t`d_k=-g_k`)}；</li>
          <li>步 3：由线搜索确定步长 {m(t`\alpha_k`)}（精确或非精确均可）；</li>
          <li>步 4：{m(t`x_{k+1}:=x_k+\alpha_kd_k`)}，{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p><b>锯齿现象</b>：用精确线搜索时 {m(t`g_{k+1}^Td_k=0`)}（第 2 章），而 {m(t`d_k=-g_k`)}，所以</p>
        {d(t`\nabla f(x_{k+1})^T\nabla f(x_k)=0`)}
        <p>相邻两次的搜索方向正交，迭代点走“之”字形路线，收敛速度很慢（至多线性收敛）。</p>
        <p><b>全局收敛性</b>：{m(t`\cos\theta_k=\dfrac{-g_k^T(-g_k)}{\|g_k\|\|g_k\|}=1`)}，{m(t`\theta_k=0`)}，方向条件 (2.15) 必然满足，由定理 2.2、2.3 直接得到：</p>
        <p><strong>定理 3.1</strong>：{m('f')} 连续可微、有下界，梯度 {m(t`\nabla f`)} Lipschitz 连续，{m(t`\{x_k\}`)} 由最速下降法产生，步长由精确线搜索、Wolfe 准则或 Armijo 准则产生，则 {m(t`\lim_{k\to\infty}\|\nabla f(x_k)\|=0`)}。</p>
        <Note>课件定理 3.1 的条件里没写“{m('f')} 有下界”，但它引用的定理 2.2、2.3 都需要这个条件（否则如 {m(t`f(x)=-x`)}，梯度恒为 {m('-1')}，永远不会趋于 0）。</Note>
      </>,
    },
    {
      id: 'steepest-rate',
      title: '3.1 最速下降法的收敛速度',
      body: <>
        <Key>对正定二次函数，最速下降法每步误差至多缩为 {m(t`\frac{\kappa-1}{\kappa+1}`)} 倍，{m(t`\kappa`)} 是 Hesse 阵的条件数。等值线越扁（{m(t`\kappa`)} 越大），收敛越慢。</Key>
        <p><strong>定理 3.2</strong>：{m('H')} 对称正定，{m(t`\lambda_1,\lambda_n`)} 分别是最大、最小特征值，{m(t`\kappa=\lambda_1/\lambda_n`)}。用精确线搜索的最速下降法求解 {m(t`\min f(x)=c^Tx+\frac12x^THx`)}，则</p>
        {d(t`\|x_{k+1}-x^*\|_H\le\Big(\frac{\kappa-1}{\kappa+1}\Big)\|x_k-x^*\|_H,\qquad \|x\|_H=\sqrt{x^THx}`)}
        <p>其中 {m(t`x^*`)} 是唯一解。这里精确步长有显式公式 {m(t`\alpha_k=\dfrac{g_k^Tg_k}{g_k^THg_k}`)}（第 2 章公式取 {m(t`d_k=-g_k`)}）。</p>
        <ul className="method-steps">
          <li>{m(t`\kappa\to1`)}（等值线接近圆）：收敛很快，{m(t`\kappa=1`)} 时一步到达；</li>
          <li>{m(t`\kappa`)} 很大（{m('H')} 近似病态，等值线很扁）：比值接近 1，收敛非常慢。</li>
        </ul>
        <p>课件例 3.1 用 Armijo 型最速下降法（{m(t`\rho=0.5,\sigma=0.4`)}）求 Rosenbrock 函数 {m(t`100(x_1^2-x_2)^2+(x_1-1)^2`)} 的极小点 {m(t`(1,1)^T`)}，终止准则 {m(t`\|g_k\|\le10^{-5}`)}，不同初始点需要 611～1551 次迭代（如从 {m(t`(0,0)^T`)} 出发需 1159 次）。Rosenbrock 函数在极小点处的 Hesse 阵条件数约为 2500，正是最速下降法最怕的情形。</p>
      </>,
    },
    {
      id: 'newton',
      title: '3.2 牛顿法',
      body: <>
        <Key>牛顿法在 {m(t`x_k`)} 处用二次函数（泰勒展开前三项）近似 {m('f')}，直接跳到这个二次模型的极小点。方向 {m(t`d_k=-G_k^{-1}g_k`)}，靠近极小点时二阶收敛。</Key>
        <p>设 Hesse 阵 {m(t`G(x)=\nabla^2f(x)`)} 连续，截取泰勒展开前三项：</p>
        {d(t`q_k(x)=f_k+g_k^T(x-x_k)+\frac12(x-x_k)^TG_k(x-x_k)`)}
        <p>令 {m(t`\nabla q_k(x)=g_k+G_k(x-x_k)=0`)}，若 {m(t`G_k`)} 非奇异，得牛顿迭代公式</p>
        {d(t`x_{k+1}=x_k-G_k^{-1}g_k\qquad(3.4)`)}
        <p>实际计算不求逆，而是解线性方程组 {m(t`G_kd=-g_k`)} 得 {m(t`d_k`)}，再令 {m(t`x_{k+1}=x_k+d_k`)}。</p>
        <p><strong>算法 3.2（基本牛顿法）</strong>：步 1 若 {m(t`\|g_k\|\le\varepsilon`)} 停止；步 2 计算 {m(t`G_k`)}，解 {m(t`G_kd=-g_k`)} 得 {m(t`d_k`)}；步 3 {m(t`x_{k+1}=x_k+d_k`)}，转步 1。</p>
        <p><b>特点</b>：对正定二次函数，二次模型就是 {m('f')} 本身，牛顿法<strong>一步</strong>到达极小点 {m(t`x^*=-H^{-1}c`)}。</p>
        <p><strong>定理 3.3（局部二阶收敛）</strong>：{m('f')} 二阶连续可微，局部极小点 {m(t`x^*`)} 处 {m(t`G(x^*)`)} 正定，{m('G')} 在 {m(t`x^*`)} 的邻域内 Lipschitz 连续。若 {m(t`x_0`)} 充分靠近 {m(t`x^*`)}，则牛顿迭代对一切 {m('k')} 有定义，{m(t`x_k\to x^*`)}，且至少二阶收敛。</p>
        <p><b>证明思路</b>：</p>
        <ol className="method-steps">
          <li>{m(t`G(x^*)`)} 正定，所以在 {m(t`x^*`)} 附近 {m(t`\|G(x)^{-1}\|\le M`)}，且可取邻域使 {m(t`\|G(x)-G(x^*)\|\le\frac1{4M}`)}。</li>
          <li>利用 {m(t`g(x^*)=0`)} 和 {m(t`g(x_k)=\int_0^1G(x^*+\tau(x_k-x^*))(x_k-x^*)\,d\tau`)}：
            {d(t`\|x_{k+1}-x^*\|=\|G_k^{-1}[G_k(x_k-x^*)-g(x_k)]\|\le M\int_0^1\|G(x^*+\tau(x_k-x^*))-G_k\|\,d\tau\,\|x_k-x^*\|`)}
          </li>
          <li>积分中的差不超过 {m(t`\frac1{4M}+\frac1{4M}`)}，得 {m(t`\|x_{k+1}-x^*\|\le\frac12\|x_k-x^*\|`)}：迭代点留在邻域内且收敛。</li>
          <li>若 {m('G')} Lipschitz 连续（常数 {m('L')}），积分中的差不超过 {m(t`L(\tau+1)\|x_k-x^*\|`)}，得 {m(t`\|x_{k+1}-x^*\|\le\frac32LM\|x_k-x^*\|^2`)}，二阶收敛。</li>
        </ol>
        <p><b>缺点</b>：初始点必须足够靠近极小点，否则可能不收敛；{m(t`G_k`)} 不正定时 {m(t`d_k`)} 可能不是下降方向；{m(t`G_k`)} 奇异时算法无法进行。下面的阻尼牛顿法和修正牛顿法分别解决这些问题。</p>
      </>,
    },
    {
      id: 'damped-newton',
      title: '3.2 阻尼牛顿法',
      body: <>
        <Key>阻尼牛顿法 = 牛顿方向 + Armijo 线搜索。离极小点远时步长自动缩小保证下降（全局收敛）；靠近极小点时步长 1 会被接受，恢复牛顿法的二阶收敛。</Key>
        <p><strong>算法 3.3（阻尼牛顿法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`0\le\varepsilon\ll1`)}，{m(t`\delta\in(0,1)`)}，{m(t`\sigma\in(0,0.5)`)}，初始点 {m(t`x_0`)}，{m('k:=0')}；</li>
          <li>步 1：若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：计算 {m(t`G_k`)}，解 {m(t`G_kd=-g_k`)} 得 {m(t`d_k`)}；</li>
          <li>步 3：{m(t`m_k`)} 是满足 {m(t`f(x_k+\delta^md_k)\le f(x_k)+\sigma\delta^mg_k^Td_k`)} 的最小非负整数 {m('m')}；</li>
          <li>步 4：{m(t`\alpha_k=\delta^{m_k}`)}，{m(t`x_{k+1}=x_k+\alpha_kd_k`)}，{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p><strong>定理 3.4（全局收敛）</strong>：{m('f')} 二次连续可微，存在 {m(t`\gamma>0`)} 使</p>
        {d(t`d^T\nabla^2f(x)d\ge\gamma\|d\|^2,\quad\forall d\in\mathbb R^n,\ x\in L(x_0)\qquad(3.8)`)}
        <p>则阻尼牛顿法产生的无穷点列收敛于 {m('f')} 在水平集 {m(t`L(x_0)`)} 中的唯一全局极小点。</p>
        <p><b>证明思路</b>：(3.8) 说明 {m('f')} 在 {m(t`L(x_0)`)} 上一致凸，{m(t`L(x_0)`)} 是有界闭凸集，有唯一极小点。由 {m(t`G_kd_k=-g_k`)}：</p>
        {d(t`\cos\theta_k=\frac{-g_k^Td_k}{\|g_k\|\|d_k\|}=\frac{d_k^TG_kd_k}{\|g_k\|\|d_k\|}\ge\frac{\gamma\|d_k\|}{\|g_k\|}\ge\frac\gamma\beta>0`)}
        <p>（{m(t`\|g_k\|\le\beta\|d_k\|`)}，因为 {m('G')} 在有界集上有界）。夹角条件满足，由定理 2.2 得 {m(t`g_k\to0`)}，再由凸性得结论。</p>
        <p><strong>引理 3.1</strong>：{m(t`x_k\to x^*`)}，{m(t`g(x^*)=0`)}，{m(t`G(x^*)`)} 正定，若 {m(t`\lim\dfrac{\|G(x_k)d_k+g_k\|}{\|d_k\|}=0`)}，则 (1) {m('k')} 充分大时 {m(t`\alpha_k\equiv1`)}；(2) {m(t`\{x_k\}`)} 超线性收敛。</p>
        <p><strong>定理 3.5</strong>：在定理 3.4 的条件下，{m(t`\{x_k\}`)} 超线性收敛于全局极小点；若 {m(t`G(x)`)} 在 {m(t`x^*`)} 处 Lipschitz 连续，则至少二阶收敛。理由：牛顿方向满足 {m(t`G_kd_k+g_k=0`)}，引理 3.1 的条件自然成立，{m('k')} 充分大后步长为 1，阻尼牛顿法变回基本牛顿法，再用定理 3.3。</p>
        <p>课件例 3.2 用阻尼牛顿法（{m(t`\delta=0.55,\sigma=0.4`)}）求 Rosenbrock 函数，从不同初始点只需 1～73 次迭代，从 {m(t`(0,0)^T`)} 出发 13 次，比最速下降法的 1159 次快得多。</p>
      </>,
    },
    {
      id: 'modified-newton',
      title: '3.3 修正牛顿法',
      body: <>
        <Key>{m(t`G_k`)} 不正定时，牛顿方向可能不是下降方向。两种补救：(1) 牛顿方向不行就改用负梯度方向；(2) 给 {m(t`G_k`)} 加上 {m(t`\mu_kI`)}，把它“抬”成正定矩阵。</Key>
        <p><strong>算法 3.4（牛顿—最速下降混合算法）</strong>：</p>
        <ol className="method-steps">
          <li>步 1：若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：解 {m(t`G_kd+g_k=0`)}（3.10）。若有解 {m(t`d_k`)} 且满足 {m(t`g_k^Td_k<0`)}，转步 3；否则令 {m(t`d_k=-g_k`)}，转步 3；</li>
          <li>步 3：由线搜索确定 {m(t`\alpha_k`)}；</li>
          <li>步 4：{m(t`x_{k+1}=x_k+\alpha_kd_k`)}，转步 1。</li>
        </ol>
        <Note>课件算法 3.4 步 2 写的是“若 (4.10) 有解”，应为方程 (3.10)。</Note>
        <p><strong>定理 3.6</strong>：水平集 {m(t`L(x_0)`)} 有界，{m('f')} 在包含 {m(t`L(x_0)`)} 的有界闭凸集上二次连续可微，{m(t`\{x_k\}`)} 由算法 3.4 产生（精确线搜索、Wolfe 或 Armijo），且有极限点 {m(t`x^*`)} 使 {m(t`G(x^*)`)} 正定，则 {m(t`\liminf\|g_k\|=0`)}，且 {m(t`\{x_k\}`)} 超线性收敛于 {m(t`x^*`)}；若 {m('G')} 在 {m(t`x^*`)} 处 Lipschitz 连续，则至少二阶收敛。</p>
        <p><strong>算法 3.5（修正牛顿法，引入阻尼因子 {m(t`\mu_k`)}）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`\delta\in(0,1)`)}，{m(t`\tau\in[0,1]`)}，{m(t`\sigma\in(0,0.5)`)}，{m(t`\varepsilon`)}，初始点 {m(t`x_0`)}，{m('k:=0')}；</li>
          <li>步 1：计算 {m(t`g_k`)}，{m(t`\mu_k=\|g_k\|^{1+\tau}`)}。若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：计算 {m(t`G_k`)}，解 {m(t`(G_k+\mu_kI)d=-g_k`)}（3.11）得 {m(t`d_k`)}；</li>
          <li>步 3：Armijo 搜索：{m(t`m_k`)} 是满足 {m(t`f(x_k+\delta^md_k)\le f(x_k)+\sigma\delta^mg_k^Td_k`)} 的最小非负整数，{m(t`\alpha_k=\delta^{m_k}`)}，{m(t`x_{k+1}=x_k+\alpha_kd_k`)}；</li>
          <li>步 4：{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p>{m(t`\mu_k=\|g_k\|^{1+\tau}`)} 在靠近极小点时趋于 0，修正量自动消失，恢复牛顿法的快速收敛。</p>
        <p><strong>定理 3.7</strong>：{m('f')} 有下界、二次连续可微，{m(t`G(x)`)} <strong>半正定</strong>且 Lipschitz 连续，则算法 3.5 产生的序列的任何极限点都是问题的解。</p>
        <Note>算法 3.5 中的 {m(t`\mu_k=\|g_k\|^{1+\tau}`)} 只在 {m(t`G_k`)} 半正定时保证 {m(t`G_k+\mu_kI`)} 正定（定理 3.7 正是假设了 {m('G')} 半正定，即 {m('f')} 是凸函数）。若 {m(t`G_k`)} 有较大的负特征值，{m(t`\mu_k`)} 可能不够大，方向仍不下降（见例题）。课件说它“克服了牛顿法要求 Hesse 阵正定的缺陷”，对非凸函数并不成立。</Note>
        <p>课件例 3.3 用修正牛顿法求 Rosenbrock 函数，迭代次数与阻尼牛顿法相近或略多（从 {m(t`(0,0)^T`)} 出发 16 次），因为 {m(t`G_k+\mu_kI`)} 只是 Hesse 阵的近似。</p>
      </>,
    },
    {
      id: 'singular',
      title: '3.3 奇异解与局部误差界',
      body: <>
        <Key>极小点处 Hesse 阵奇异时，牛顿法可能只有线性收敛。“局部误差界”条件给出了此时修正牛顿法仍然二阶收敛的保证。</Key>
        <p><strong>定义 3.1</strong>：若极小点 {m(t`x^*`)} 处 Hesse 阵 {m(t`G(x^*)`)} 奇异，称 {m(t`x^*`)} 为<strong>奇异解</strong>。此时解可能不唯一，记解集 {m(t`X=\{x^*:f(x^*)=\min f(x)\}`)}。</p>
        <p><strong>定义 3.2</strong>：设 {m(t`x^*\in X`)}，{m(t`\theta:\mathbb R^n\to\mathbb R_+`)}。若存在邻域 {m(t`U(x^*)`)} 及常数 {m(t`\gamma>0`)} 使</p>
        {d(t`\theta(x)\ge\gamma\,\operatorname{dist}(x,X),\quad x\in U(x^*)`)}
        <p>称 {m(t`\theta`)} 在 {m(t`U(x^*)`)} 内对解集 {m('X')} 提供了一个<strong>局部误差界</strong>。直观地说：{m(t`\theta(x)`)} 小，{m('x')} 就一定离解集近。</p>
        <p><strong>定理 3.8</strong>：设定理 3.7 的条件成立，算法 3.5 产生的序列有子列 {m(t`\{x_k:k\in K\}`)} 收敛于 {m(t`x^*\in X`)}，且 {m(t`\|g(x)\|`)} 在 {m(t`x^*`)} 的某邻域内对 {m('X')} 提供局部误差界，则 {m(t`k\in K`)} 充分大时 {m(t`\alpha_k\equiv1`)}，且子列二阶收敛：存在 {m(t`\beta>0`)} 使</p>
        {d(t`\operatorname{dist}(x_{k+1},X)\le\beta\,\operatorname{dist}(x_k,X)^2`)}
      </>,
    },
  ],
  exercises: [
    {
      id: 'exact-steepest-step',
      title: '练习 · 正定二次函数上的最速下降一步',
      question: <p>对 {m(t`f(x)=\frac12(x_1^2+4x_2^2)`)}，从 {m(t`x_0=(1,1)^T`)} 出发，用精确线搜索做一步最速下降。验证锯齿性质和定理 3.2 的收敛速度估计。</p>,
      solution: <>
        <p>{m(t`H=\operatorname{diag}(1,4)`)}，{m(t`g_0=Hx_0=(1,4)^T`)}，{m(t`d_0=-g_0`)}。</p>
        {d(t`\alpha_0=\frac{g_0^Tg_0}{g_0^THg_0}=\frac{1+16}{1+64}=\frac{17}{65},\qquad x_1=x_0-\alpha_0g_0=\Big(\frac{48}{65},\ -\frac{3}{65}\Big)^T`)}
        <p><b>锯齿</b>：{m(t`g_1=Hx_1=\big(\frac{48}{65},-\frac{12}{65}\big)^T`)}，{m(t`g_1^Tg_0=\frac{48-48}{65}=0`)}，相邻梯度正交。</p>
        <p><b>收敛速度</b>：{m(t`x^*=0`)}，{m(t`\kappa=4`)}，定理 3.2 的界为 {m(t`\frac{4-1}{4+1}=0.6`)}。实际比值：</p>
        {d(t`\frac{\|x_1\|_H}{\|x_0\|_H}=\sqrt{\frac{(48^2+4\times3^2)/65^2}{1+4}}=\sqrt{\frac{2340/4225}{5}}\approx0.333\le0.6`)}
      </>,
    },
    {
      id: 'newton-one-step',
      title: '例 3.2 · 牛顿法从 (1, 10) 一步到达',
      question: <>
        {d(t`f(x)=100(x_1^2-x_2)^2+(x_1-1)^2`)}
        <p>写出梯度和 Hesse 阵，从 {m(t`x_0=(1,10)^T`)} 出发求牛顿方向，并解释课件表 3.2 中这个初始点只需 1 次迭代的原因。</p>
      </>,
      solution: <>
        {d(t`g(x)=\begin{pmatrix}400x_1(x_1^2-x_2)+2(x_1-1)\\-200(x_1^2-x_2)\end{pmatrix},\qquad G(x)=\begin{pmatrix}1200x_1^2-400x_2+2&-400x_1\\-400x_1&200\end{pmatrix}`)}
        <p>在 {m(t`x_0=(1,10)^T`)}：{m(t`g_0=(-3600,\ 1800)^T`)}，{m(t`G_0=\begin{pmatrix}-2798&-400\\-400&200\end{pmatrix}`)}（不正定！）。解 {m(t`G_0d=-g_0`)}：</p>
        {d(t`\begin{cases}-2798d_1-400d_2=3600\\-400d_1+200d_2=-1800\end{cases}\ \Rightarrow\ d_0=(0,\ -9)^T`)}
        <p>{m(t`g_0^Td_0=-16200<0`)}，是下降方向；满步 {m(t`x_1=x_0+d_0=(1,1)^T`)} 恰好是极小点，{m(t`f(x_1)=0`)}。</p>
        <p>原因：{m(t`x_1=1`)} 时，{m('f')} 沿 {m(t`x_2`)} 方向是二次函数 {m(t`100(1-x_2)^2`)}，牛顿法对二次函数一步到位。这也说明 {m(t`G_k`)} 不正定时牛顿方向<strong>有可能</strong>仍是下降方向，只是没有保证。</p>
      </>,
    },
    {
      id: 'damped-rosenbrock',
      title: '练习 · 阻尼牛顿法的第一步',
      question: <p>对同一个 Rosenbrock 函数，从 {m(t`x_0=(0,0)^T`)} 出发，用阻尼牛顿法（课件程序参数 {m(t`\delta=0.55`)}，{m(t`\sigma=0.4`)}）求第一步的步长和新点。</p>,
      solution: <>
        <p>{m(t`f(x_0)=1`)}，{m(t`g_0=(-2,0)^T`)}，{m(t`G_0=\operatorname{diag}(2,200)`)}，解得牛顿方向 {m(t`d_0=(1,0)^T`)}，{m(t`g_0^Td_0=-2`)}。</p>
        <p>沿该方向 {m(t`f(\alpha,0)=100\alpha^4+(1-\alpha)^2`)}，接受条件 {m(t`f\le1-0.8\alpha`)}：</p>
        <ul className="method-steps">
          <li>{m('m=0')}，{m(t`\alpha=1`)}：{m(t`f=100>0.2`)}，满步反而大大增加目标值；</li>
          <li>{m('m=1')}，{m(t`\alpha=0.55`)}：{m(t`f\approx9.353>0.56`)}；</li>
          <li>{m('m=2')}，{m(t`\alpha=0.3025`)}：{m(t`f\approx1.324>0.758`)}；</li>
          <li>{m('m=3')}，{m(t`\alpha=0.1664`)}：{m(t`f\approx0.7716\le0.8669`)}，接受。</li>
        </ul>
        {d(t`\alpha_0=0.55^3\approx0.1664,\qquad x_1\approx(0.1664,\ 0)^T,\qquad f(x_1)\approx0.7716`)}
        <p>基本牛顿法会直接走到 {m(t`(1,0)`)}，{m('f=100')}；阻尼因子保证了每步下降。</p>
      </>,
    },
    {
      id: 'hessian-shift',
      title: '练习 · Hesse 阵不正定时的修正',
      question: <p>设 {m(t`f(x)=x^4-x^2`)}，在 {m(t`x_k=\frac14`)} 处比较：(1) 牛顿方向；(2) 算法 3.5 取 {m(t`\tau=0`)} 的方向；(3) 算法 3.4 的方向；(4) 取 {m(t`\mu=2`)} 的修正方向。</p>,
      solution: <>
        <p>{m(t`g_k=4x^3-2x=\frac1{16}-\frac12=-\frac7{16}`)}，{m(t`G_k=12x^2-2=\frac34-2=-\frac54<0`)}。</p>
        <ol className="method-steps">
          <li>牛顿方向 {m(t`d=-g_k/G_k=-\frac7{20}`)}，{m(t`g_kd=\frac{49}{320}>0`)}：<strong>上升</strong>方向（牛顿法在找附近的极大点 {m('x=0')}）。</li>
          <li>{m(t`\mu_k=|g_k|=\frac7{16}`)}，{m(t`G_k+\mu_k=-\frac{13}{16}<0`)}，{m(t`d=-\frac7{13}`)}，仍是上升方向——修正量不够大。</li>
          <li>算法 3.4：牛顿方向不满足 {m(t`g_k^Td_k<0`)}，改用 {m(t`d_k=-g_k=\frac7{16}`)}，是下降方向。</li>
          <li>{m(t`G_k+2=\frac34>0`)}，{m(t`d=\frac{7/16}{3/4}=\frac7{12}`)}，是下降方向。</li>
        </ol>
        <p>{m(t`\mu`)} 必须大于 {m(t`G_k`)} 最小特征值的绝对值，修正后的矩阵才正定。这正是“注意”中所说算法 3.5 对非凸函数的局限。</p>
      </>,
    },
    {
      id: 'singular-quartic',
      title: '练习 · 奇异解处牛顿法只线性收敛',
      question: <p>对 {m(t`f(x)=x^4`)}，从 {m(t`x_0\ne0`)} 出发写出基本牛顿迭代，判断收敛阶。</p>,
      solution: <>
        {d(t`x_{k+1}=x_k-\frac{f'(x_k)}{f''(x_k)}=x_k-\frac{4x_k^3}{12x_k^2}=\frac23x_k`)}
        <p>极小点 {m(t`x^*=0`)}，{m(t`\dfrac{|x_{k+1}-x^*|}{|x_k-x^*|}=\dfrac23`)}，只是线性收敛。原因：{m(t`f''(0)=0`)}，{m(t`x^*`)} 是奇异解（定义 3.1），定理 3.3 要求的 {m(t`G(x^*)`)} 正定不成立。</p>
      </>,
    },
  ],
};
