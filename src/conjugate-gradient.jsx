import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const conjugateGradient = {
  topics: [
    {
      id: 'conjugate-directions',
      title: '4.1 共轭方向与共轭方向法',
      body: <>
        <Key>共轭是正交的推广：{m(t`d_i^TGd_j=0`)}。沿 {m('n')} 个互相共轭的方向依次做精确线搜索，正定二次函数<strong>至多 {m('n')} 步</strong>就到达极小点（二次终止性）。共轭梯度法介于最速下降法和牛顿法之间：只用梯度，却比最速下降法快得多。</Key>
        <p><strong>定义 4.1</strong>：设 {m('G')} 是 {m('n')} 阶对称正定矩阵，若向量组 {m(t`d_1,\ldots,d_m`)}（{m(t`m\le n`)}）满足</p>
        {d(t`d_i^TGd_j=0,\quad i\ne j`)}
        <p>则称 {m(t`d_1,\ldots,d_m`)} 是 <strong>{m('G')} 共轭</strong>的。{m('G=I')} 时就是正交。对称正定矩阵 {m('G')} 的共轭向量组必线性无关。</p>
        <p>考虑正定二次函数</p>
        {d(t`\min f(x)=\frac12x^TGx+b^Tx+c\qquad(4.1)`)}
        <p>其梯度和 Hesse 阵为 {m(t`g(x)=Gx+b`)}，{m(t`\nabla^2f=G`)}，唯一极小点 {m(t`x^*=-G^{-1}b`)}。一个常用关系：</p>
        {d(t`g_{k+1}-g_k=G(x_{k+1}-x_k)=\alpha_kGd_k`)}
        <p><strong>算法 4.1（共轭方向法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`\varepsilon`)} 和 {m(t`x_0`)}，计算 {m(t`g_0`)}，选 {m(t`d_0`)} 使 {m(t`d_0^Tg_0<0`)}，{m('k:=0')}；</li>
          <li>步 1：若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：用精确线搜索确定 {m(t`\alpha_k`)}；</li>
          <li>步 3：{m(t`x_{k+1}=x_k+\alpha_kd_k`)}，计算 {m(t`g_{k+1}`)}；</li>
          <li>步 4：选取 {m(t`d_{k+1}`)} 满足下降性和共轭性：{m(t`d_{k+1}^Tg_{k+1}<0`)}，{m(t`d_{k+1}^TGd_i=0`)}（{m(t`i=0,\ldots,k`)}）；</li>
          <li>步 5：{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p><strong>定理 4.1</strong>：每一步的 {m(t`x_{k+1}`)} 都是 {m('f')} 在线性流形 {m(t`S_k=\{x_0+\sum_{i=0}^k\alpha_id_i:\alpha_i\in\mathbb R\}`)} 中的极小点。特别地，{m(t`x_n=x^*`)}。</p>
        <p><b>证明思路</b>：只需证 {m(t`g_{k+1}^Td_i=0`)}（{m(t`i=0,\ldots,k`)}），即新梯度与已走过的所有方向正交（于是 {m(t`x_{k+1}`)} 是 {m(t`S_k`)} 上二次函数的驻点，也就是极小点）。</p>
        <ul className="method-steps">
          <li>{m('i=k')}：精确线搜索直接给出 {m(t`g_{k+1}^Td_k=0`)}；</li>
          <li>{m(t`i<k`)}：{m(t`g_{k+1}^Td_i=g_{i+1}^Td_i+\sum_{j=i+1}^k(g_{j+1}-g_j)^Td_i=0+\sum_{j=i+1}^k\alpha_jd_j^TGd_i=0`)}（第一项由精确线搜索，和式由共轭性）。</li>
        </ul>
        <p>{m('n')} 个共轭方向线性无关，{m(t`S_{n-1}=\mathbb R^n`)}，所以 {m(t`x_n`)} 是全空间的极小点。</p>
      </>,
    },
    {
      id: 'cg-derivation',
      title: '4.2 共轭梯度法：方向的构造',
      body: <>
        <Key>共轭梯度法用“当前负梯度 + 上一个方向的倍数”来构造新方向：{m(t`d_k=-g_k+\beta_{k-1}d_{k-1}`)}。神奇之处在于：只要和上一个方向共轭，就自动和<strong>之前所有</strong>方向共轭，所以每步只需存一个旧方向。</Key>
        <p>取 {m(t`d_0=-g_0`)}，精确线搜索得 {m(t`x_1`)}，{m(t`g_1^Td_0=0`)}。令 {m(t`d_1=-g_1+\beta_0d_0`)}，由 {m(t`d_1^TGd_0=0`)} 得 {m(t`\beta_0=\dfrac{g_1^TGd_0}{d_0^TGd_0}`)}。</p>
        <p>一般地，设 {m(t`d_0,\ldots,d_{k-1}`)} 已两两共轭，并且（归纳假设）</p>
        {d(t`d_{k-1}^TGd_i=0\ (i\le k-2),\qquad d_i^Tg_i=-g_i^Tg_i\ (i\le k-1),\qquad g_k^Tg_i=0,\ g_k^Td_i=0\ (i\le k-1)\qquad(4.10)`)}
        <p>令 {m(t`d_k=-g_k+\beta_{k-1}d_{k-1}+\sum_{i=0}^{k-2}\beta_k^{(i)}d_i`)}，用 {m(t`d_i^TG`)} 左乘并要求共轭，得</p>
        {d(t`\beta_k^{(i)}=\frac{g_k^TGd_i}{d_i^TGd_i}=\frac{g_k^T(g_{i+1}-g_i)}{d_i^T(g_{i+1}-g_i)}=0,\quad i=0,\ldots,k-2`)}
        <p>（分子用了 {m(t`\alpha_iGd_i=g_{i+1}-g_i`)} 和梯度两两正交）。所以只剩一项：</p>
        {d(t`d_k=-g_k+\beta_{k-1}d_{k-1},\qquad \beta_{k-1}=\frac{g_k^TGd_{k-1}}{d_{k-1}^TGd_{k-1}}\qquad(4.15),(4.16)`)}
        <p><strong>定理 4.2</strong>：对正定二次函数 (4.1)，按 (4.4)、(4.15)、(4.16) 取方向并用精确线搜索，至多 {m('n')} 步求得极小点，且对 {m(t`1\le k\le n`)}：</p>
        {d(t`d_k^TGd_i=0\ (i<k),\qquad d_i^Tg_i=-g_i^Tg_i\ (i\le k),\qquad g_{k+1}^Tg_i=0,\ g_{k+1}^Td_i=0\ (i\le k)`)}
        <p>即：方向两两共轭，梯度两两正交，新梯度与旧方向正交。</p>
        <p><b>去掉 {m('G')}</b>（为了推广到非二次函数）：由 {m(t`\alpha_{k-1}Gd_{k-1}=g_k-g_{k-1}`)}，</p>
        {d(t`\begin{aligned}
          \alpha_{k-1}g_k^TGd_{k-1}&=g_k^T(g_k-g_{k-1})=g_k^Tg_k\\
          \alpha_{k-1}d_{k-1}^TGd_{k-1}&=(-g_{k-1}+\beta_{k-2}d_{k-2})^T(g_k-g_{k-1})=g_{k-1}^Tg_{k-1}
        \end{aligned}`)}
        {d(t`\beta_{k-1}=\frac{g_k^Tg_k}{g_{k-1}^Tg_{k-1}}=\frac{\|g_k\|^2}{\|g_{k-1}\|^2}\qquad(4.17)`)}
      </>,
    },
    {
      id: 'cg-algorithm',
      title: '4.2 共轭梯度法：算法与 β 的各种公式',
      body: <>
        <Key>对二次函数，各种 {m(t`\beta`)} 公式结果完全相同（因为梯度两两正交、精确线搜索）；用于一般函数时它们就不同了，各有优劣。最常考的是 FR 和 PRP。</Key>
        <p><strong>算法 4.2（FR 共轭梯度法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`\varepsilon`)} 和 {m(t`x_0`)}，计算 {m(t`g_0`)}，{m('k:=0')}；</li>
          <li>步 1：若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：{m(t`d_k=\begin{cases}-g_k,&k=0\\-g_k+\beta_{k-1}d_{k-1},&k\ge1\end{cases}`)}，{m(t`\beta_{k-1}`)} 由 (4.17) 确定；</li>
          <li>步 3：用精确线搜索确定 {m(t`\alpha_k`)}；</li>
          <li>步 4：{m(t`x_{k+1}=x_k+\alpha_kd_k`)}，计算 {m(t`g_{k+1}`)}；</li>
          <li>步 5：{m('k:=k+1')}，转步 1。</li>
        </ol>
        <dl className="distribution-list">
          <div><dt>FR（Fletcher–Reeves）</dt><dd><p>{m(t`\beta_k=\dfrac{g_{k+1}^Tg_{k+1}}{g_k^Tg_k}`)}</p></dd></div>
          <div><dt>PRP（Polak–Ribière–Polyak）</dt><dd><p>{m(t`\beta_k=\dfrac{g_{k+1}^T(g_{k+1}-g_k)}{g_k^Tg_k}`)}</p></dd></div>
          <div><dt>HS（Hestenes–Stiefel）</dt><dd><p>{m(t`\beta_k=\dfrac{g_{k+1}^T(g_{k+1}-g_k)}{d_k^T(g_{k+1}-g_k)}`)}</p></dd></div>
          <div><dt>DY（Dai–Yuan）</dt><dd><p>{m(t`\beta_k=\dfrac{g_{k+1}^Tg_{k+1}}{d_k^T(g_{k+1}-g_k)}`)}</p></dd></div>
          <div><dt>Dixon（共轭下降）</dt><dd><p>{m(t`\beta_k=\dfrac{g_{k+1}^Tg_{k+1}}{-d_k^Tg_k}`)}</p></dd></div>
        </dl>
        <p>二次函数 + 精确线搜索时：{m(t`g_{k+1}^Tg_k=0`)} 使 PRP、HS 的分子化为 {m(t`\|g_{k+1}\|^2`)}；{m(t`d_k^Tg_{k+1}=0`)}、{m(t`d_k^Tg_k=-\|g_k\|^2`)} 使 HS、DY、Dixon 的分母化为 {m(t`\|g_k\|^2`)}。五个公式全部等于 FR。</p>
        <p><b>再开始</b>：对非二次函数，{m('n')} 步之后方向不再共轭，所以实际使用时每 {m('n')} 或 {m('n+1')} 步重新取负梯度方向（再开始共轭梯度法）；大规模问题每 {m(t`m\ll n`)} 步再开始一次。若某步方向不是下降方向，也插入负梯度方向。课件程序 4.1 就是基于 Armijo 搜索、每 {m('n+1')} 步再开始的 FR 方法。</p>
      </>,
    },
    {
      id: 'cg-convergence',
      title: '4.2 共轭梯度法的收敛性',
      body: <>
        <Key>精确线搜索下，FR 方向自动是下降方向：{m(t`g_k^Td_k=-\|g_k\|^2`)}。用 Wolfe 搜索时，只要方向与负梯度的夹角有界（不趋于 90°），就有 {m(t`g_k\to0`)}。</Key>
        <p><strong>定理 4.3</strong>：{m('f')} 一阶连续可微，水平集 {m(t`\mathcal L(x_0)`)} 有界，则采用精确线搜索的算法 4.2 或有限步终止，或 {m(t`\lim g(x_k)=0`)}。</p>
        <p><b>证明要点</b>：</p>
        <ol className="method-steps">
          <li>下降性：{m(t`g_k^Td_k=-\|g_k\|^2+\beta_{k-1}g_k^Td_{k-1}=-\|g_k\|^2<0`)}（精确线搜索使 {m(t`g_k^Td_{k-1}=0`)}）。所以 {m(t`f(x_k)`)} 单调下降，{m(t`\{x_k\}\subset\mathcal L(x_0)`)} 有界，存在聚点。</li>
          <li>取子列 {m(t`x_k\to x^*`)}、{m(t`x_{k+1}\to\bar x^*`)}，由 {m(t`f(x_k)`)} 单调有界得 {m(t`f(\bar x^*)=f(x^*)`)}。</li>
          <li>若 {m(t`g(x^*)\ne0`)}，则沿某个下降方向可使 {m('f')} 比 {m(t`f(x^*)`)} 更小，再由精确线搜索 {m(t`f(x_{k+1})\le f(x_k+\alpha d_k)`)} 取极限得矛盾。</li>
        </ol>
        <Note>课件对第 3 步的论证不完整：它用到 {m(t`f(x^*+\alpha d^*)<f(x^*)`)}，但 {m(t`d^*`)} 没有定义，需要 {m(t`d_k`)} 沿子列收敛到某个在 {m(t`x^*`)} 处下降的方向，而 FR 方向 {m(t`d_k=-g_k+\beta_{k-1}d_{k-1}`)} 不一定收敛（{m(t`\|d_k\|`)} 可能无界）。文献中对 FR + 精确线搜索严格证明的通常是较弱的结论 {m(t`\liminf_{k\to\infty}\|g_k\|=0`)}。考试按课件结论写即可，但要知道这一步有缺口。</Note>
        <p><strong>定理 4.4</strong>：设算法 4.2 用 Wolfe 准则 (2.10)–(2.11) 求步长，{m('f')} 一阶连续可微、有下界，梯度 Lipschitz 连续（常数 {m('L')}），方向满足夹角条件 {m(t`0\le\theta_k\le\frac\pi2-\mu`)}，则算法有限步终止或 {m(t`\lim g(x_k)=0`)}。</p>
        <p><b>证明</b>：由 Lipschitz 条件和 Wolfe 第二个条件：</p>
        {d(t`\alpha_kL\|d_k\|^2\ge d_k^T[g(x_k+\alpha_kd_k)-g_k]\ge-(1-\sigma)d_k^Tg_k=(1-\sigma)\|d_k\|\|g_k\|\cos\theta_k`)}
        <p>所以步长不会太小：{m(t`\alpha_k\|d_k\|\ge\frac{1-\sigma}{L}\|g_k\|\cos\theta_k`)}。代入 Wolfe 第一个条件：</p>
        {d(t`f(x_k)-f(x_{k+1})\ge\rho\alpha_k\|d_k\|\|g_k\|\cos\theta_k\ge\frac{\rho(1-\sigma)}{L}\|g_k\|^2\cos^2\theta_k\ge\frac{\rho(1-\sigma)}{L}\|g_k\|^2\sin^2\mu`)}
        <p>{m('f')} 有下界，把上式对 {m('k')} 求和得 {m(t`\sum_k\|g_k\|^2<\infty`)}，故 {m(t`\|g_k\|\to0`)}。</p>
        <p>课件例 4.1 用 FR 程序（Armijo 搜索，{m(t`\rho=0.6,\sigma=0.4`)}，每 {m('n+1')} 步再开始，终止准则 {m(t`\|g_k\|\le10^{-4}`)}）求 Rosenbrock 函数，不同初始点需 44～122 次迭代，介于最速下降法（上千次）和牛顿法（十几次）之间。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'cg-quadratic',
      title: '练习 · 共轭梯度法两步求出二次函数的极小点',
      question: <>
        {d(t`f(x)=\frac32x_1^2+\frac12x_2^2-x_1x_2-2x_1`)}
        <p>写成 (4.1) 的形式，从 {m(t`x_0=(0,0)^T`)} 出发用 FR 共轭梯度法（精确线搜索）求极小点。验证 {m(t`d_1^TGd_0=0`)} 和 {m(t`g_1^Tg_0=0`)}。</p>
      </>,
      solution: <>
        {d(t`G=\begin{pmatrix}3&-1\\-1&1\end{pmatrix},\quad b=\begin{pmatrix}-2\\0\end{pmatrix},\quad g(x)=Gx+b`)}
        <p><b>第 1 步</b>：{m(t`g_0=(-2,0)^T`)}，{m(t`d_0=(2,0)^T`)}。二次函数的精确步长 {m(t`\alpha=-\dfrac{g^Td}{d^TGd}`)}：</p>
        {d(t`\alpha_0=\frac{4}{12}=\frac13,\quad x_1=\Big(\frac23,0\Big)^T,\quad g_1=Gx_1+b=\Big(0,-\frac23\Big)^T`)}
        <p><b>第 2 步</b>：</p>
        {d(t`\beta_0=\frac{\|g_1\|^2}{\|g_0\|^2}=\frac{4/9}{4}=\frac19,\qquad d_1=-g_1+\beta_0d_0=\Big(\frac29,\ \frac23\Big)^T`)}
        {d(t`Gd_1=\Big(0,\ \frac49\Big)^T,\quad \alpha_1=\frac{-g_1^Td_1}{d_1^TGd_1}=\frac{4/9}{8/27}=\frac32,\quad x_2=x_1+\alpha_1d_1=(1,\ 1)^T`)}
        <p>{m(t`g_2=(3-1-2,\ -1+1)^T=0`)}，{m(t`x_2=x^*`)}，正好 {m('n=2')} 步，体现了二次终止性。</p>
        <p><b>验证</b>：{m(t`d_1^TGd_0=(Gd_1)^Td_0=(0,\frac49)\cdot(2,0)=0`)}；{m(t`g_1^Tg_0=0`)}；{m(t`g_1^Td_0=0`)}（精确线搜索）。</p>
      </>,
    },
    {
      id: 'cg-formulas',
      title: '练习 · 比较 FR 与 PRP 的 β',
      question: <p>对上题第 2 步，分别用 PRP、HS、DY 公式计算 {m(t`\beta_0`)}，说明为什么和 FR 相同。若用于非二次函数且线搜索不精确，哪一项不再为 0？</p>,
      solution: <>
        <p>{m(t`g_1-g_0=(2,-\frac23)^T`)}，{m(t`g_1^T(g_1-g_0)=0+\frac49=\frac49`)}，{m(t`d_0^T(g_1-g_0)=4`)}。</p>
        {d(t`\beta^{\mathrm{PRP}}=\frac{4/9}{4}=\frac19,\qquad \beta^{\mathrm{HS}}=\frac{4/9}{4}=\frac19,\qquad \beta^{\mathrm{DY}}=\frac{\|g_1\|^2}{d_0^T(g_1-g_0)}=\frac{4/9}{4}=\frac19`)}
        <p>都等于 FR 的 {m(t`\frac19`)}，因为 {m(t`g_1^Tg_0=0`)}（梯度正交）且 {m(t`d_0^Tg_1=0`)}（精确线搜索）。</p>
        <p>非二次函数或非精确线搜索时，{m(t`g_{k+1}^Tg_k\ne0`)}，PRP 比 FR 多减去一项 {m(t`g_{k+1}^Tg_k/\|g_k\|^2`)}：当前进很小（{m(t`g_{k+1}\approx g_k`)}）时 {m(t`\beta^{\mathrm{PRP}}\approx0`)}，方向自动接近负梯度，相当于自动再开始。这是 PRP 在实际计算中通常比 FR 好的原因。</p>
      </>,
    },
    {
      id: 'cg-descent',
      title: '练习 · 精确线搜索下 FR 方向必为下降方向',
      question: <p>证明：采用精确线搜索时，共轭梯度法的每个方向 {m(t`d_k`)} 都满足 {m(t`g_k^Td_k=-\|g_k\|^2`)}，从而是下降方向。若线搜索不精确，结论还成立吗？</p>,
      solution: <>
        {d(t`g_k^Td_k=g_k^T(-g_k+\beta_{k-1}d_{k-1})=-\|g_k\|^2+\beta_{k-1}\,g_k^Td_{k-1}`)}
        <p>精确线搜索使 {m(t`g_k^Td_{k-1}=0`)}，所以 {m(t`g_k^Td_k=-\|g_k\|^2<0`)}（{m(t`g_k\ne0`)} 时），由引理 1.2 是下降方向。</p>
        <p>不精确时 {m(t`g_k^Td_{k-1}\ne0`)}，若 {m(t`\beta_{k-1}g_k^Td_{k-1}>\|g_k\|^2`)}，{m(t`d_k`)} 就不是下降方向。这就是程序 4.1 中加入“若 {m(t`g_k^Td_k\ge0`)} 则令 {m(t`d_k=-g_k`)}”这一判断的原因。</p>
      </>,
    },
  ],
};
