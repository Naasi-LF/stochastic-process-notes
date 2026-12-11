import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const quasiNewton = {
  topics: [
    {
      id: 'secant',
      title: '5.1 拟牛顿条件',
      body: <>
        <Key>拟牛顿法用一个矩阵 {m(t`B_k`)} 代替 Hesse 阵 {m(t`G_k`)}（或用 {m(t`H_k`)} 代替 {m(t`G_k^{-1}`)}），每步只用梯度的变化做一次低秩修正。核心要求只有一条：<strong>拟牛顿方程</strong> {m(t`B_{k+1}s_k=y_k`)}。</Key>
        <p><b>牛顿法的缺点</b>：{m(t`G_k`)} 不正定时方向不一定下降；{m(t`G_k`)} 奇异时无法继续；修正牛顿法的参数 {m(t`\mu_k`)} 难以选取；每步要计算二阶导数，大规模问题计算量惊人。</p>
        <p>拟牛顿法在牛顿法的步 2 中用近似矩阵 {m(t`B_k`)} 代替 {m(t`G_k`)}，要求：</p>
        <ol className="method-steps">
          <li>某种意义下 {m(t`B_k\approx G_k`)}，使方向近似于牛顿方向，保证较快的收敛速度；</li>
          <li>对所有 {m('k')}，{m(t`B_k`)} 对称正定，保证方向是下降方向；</li>
          <li>更新规则简单，通常用秩 1 或秩 2 矩阵修正。</li>
        </ol>
        <p><b>推导</b>：{m('f')} 在 {m(t`x_{k+1}`)} 处的二次模型求导得 {m(t`g(x)\approx g_{k+1}+G_{k+1}(x-x_{k+1})`)}。令 {m(t`x=x_k`)}，记</p>
        {d(t`s_k=x_{k+1}-x_k\ (\text{位移}),\qquad y_k=g_{k+1}-g_k\ (\text{梯度差})`)}
        <p>则 {m(t`G_{k+1}s_k\approx y_k`)}（二次函数时精确成立）。要求近似矩阵满足</p>
        {d(t`B_{k+1}s_k=y_k\qquad(5.1)\qquad\qquad H_{k+1}y_k=s_k\qquad(5.2)`)}
        <p>这就是<strong>拟牛顿方程</strong>（拟牛顿条件），{m(t`H_{k+1}=B_{k+1}^{-1}`)} 近似 Hesse 阵的逆。搜索方向由 {m(t`d_k=-H_kg_k`)} 或 {m(t`B_kd_k=-g_k`)} 确定。修正规则</p>
        {d(t`B_{k+1}=B_k+E_k,\qquad H_{k+1}=H_k+D_k\qquad(5.3)`)}
        <p>其中 {m(t`E_k,D_k`)} 是秩 1 或秩 2 矩阵。</p>
        <p><b>一维直观</b>：{m(t`n=1`)} 时 {m(t`B_{k+1}=\dfrac{g_{k+1}-g_k}{x_{k+1}-x_k}`)}，就是用差商近似二阶导数（割线法）。</p>
      </>,
    },
    {
      id: 'sr1',
      title: '5.1 对称秩 1（SR1）校正',
      body: <>
        <Key>SR1 是满足拟牛顿方程的唯一对称秩 1 修正：{m(t`B_{k+1}=B_k+\dfrac{rr^T}{r^Ts_k}`)}，{m(t`r=y_k-B_ks_k`)}。公式简单，但分母可能为 0，也不能保证正定。</Key>
        <p>取 {m(t`E_k=\alpha u_ku_k^T`)}，代入 (5.1)：{m(t`\alpha(u_k^Ts_k)u_k=y_k-B_ks_k`)}，所以 {m(t`u_k`)} 平行于 {m(t`y_k-B_ks_k`)}。令 {m(t`u_k=\beta(y_k-B_ks_k)`)}，若 {m(t`(y_k-B_ks_k)^Ts_k\ne0`)}，取 {m(t`\alpha\beta^2(y_k-B_ks_k)^Ts_k=1`)}，得</p>
        {d(t`B_{k+1}=B_k+\frac{(y_k-B_ks_k)(y_k-B_ks_k)^T}{(y_k-B_ks_k)^Ts_k}\qquad(5.5)`)}
        <p>对 {m(t`H_k`)} 同理（{m(t`s\leftrightarrow y`)}、{m(t`B\leftrightarrow H`)} 对调）：</p>
        {d(t`H_{k+1}=H_k+\frac{(s_k-H_ky_k)(s_k-H_ky_k)^T}{(s_k-H_ky_k)^Ty_k}\qquad(5.6)`)}
        <p><strong>算法 5.1（对称秩 1 算法）</strong>：步 0 取 {m(t`x_0`)}、{m(t`H_0`)}（通常为 {m(t`I_n`)}），{m('k:=0')}；步 1 若 {m(t`\|g_k\|\le\varepsilon`)} 停止；步 2 {m(t`d_k=-H_kg_k`)}；步 3 线搜索求 {m(t`\alpha_k`)}；步 4 {m(t`x_{k+1}=x_k+\alpha_kd_k`)}，由 (5.6) 求 {m(t`H_{k+1}`)}；步 5 {m('k:=k+1')}，转步 1。</p>
        <Note>SR1 不满足拟牛顿法的第 2 个要求：即使 {m(t`H_k`)} 正定、{m(t`y_k^Ts_k>0`)}，分母 {m(t`(s_k-H_ky_k)^Ty_k`)} 也可能为负或为 0，{m(t`H_{k+1}`)} 可能不正定，{m(t`d_k`)} 可能不是下降方向（见例题）。课件程序 5.1 没有对此做任何保护。实用中，分母的绝对值太小时就跳过这次修正（令 {m(t`H_{k+1}=H_k`)}）。</Note>
        <p>课件例 5.1 用 Armijo 型 SR1 程序求 Rosenbrock 函数，不同初始点需 19～142 次迭代。</p>
      </>,
    },
    {
      id: 'bfgs',
      title: '5.2 BFGS 校正',
      body: <>
        <Key>BFGS 是最流行也最有效的拟牛顿校正：减去 {m(t`B_k`)} 在 {m(t`s_k`)} 方向上的旧信息，加上 {m(t`y_k`)} 给出的新曲率信息。只要 {m(t`y_k^Ts_k>0`)}，{m(t`B_{k+1}`)} 就保持正定。</Key>
        <p>取秩 2 修正 {m(t`E_k=\alpha u_ku_k^T+\beta v_kv_k^T`)}，令 {m(t`u_k=\gamma B_ks_k`)}，{m(t`v_k=\theta y_k`)}，代入 (5.1)：</p>
        {d(t`[\alpha\gamma^2(s_k^TB_ks_k)+1]B_ks_k+[\beta\theta^2(y_k^Ts_k)-1]y_k=0`)}
        <p>令两个方括号都为 0：{m(t`\alpha\gamma^2=-\dfrac1{s_k^TB_ks_k}`)}，{m(t`\beta\theta^2=\dfrac1{y_k^Ts_k}`)}，得</p>
        {d(t`B_{k+1}=B_k-\frac{B_ks_ks_k^TB_k}{s_k^TB_ks_k}+\frac{y_ky_k^T}{y_k^Ts_k}\qquad(5.8)`)}
        <p>验证拟牛顿方程：{m(t`B_{k+1}s_k=B_ks_k-B_ks_k+y_k=y_k`)}。</p>
        <p><strong>引理 5.1</strong>：{m(t`B_k`)} 对称正定，则 BFGS 校正的 {m(t`B_{k+1}`)} 对称正定 ⇔ {m(t`y_k^Ts_k>0`)}。</p>
        <p><b>证明</b>：必要性：{m(t`y_k^Ts_k=s_k^TB_{k+1}s_k>0`)}。充分性：对任意 {m(t`d\ne0`)}，</p>
        {d(t`d^TB_{k+1}d=d^TB_kd-\frac{(d^TB_ks_k)^2}{s_k^TB_ks_k}+\frac{(d^Ty_k)^2}{y_k^Ts_k}\qquad(5.9)`)}
        <p>由 Cauchy–Schwarz（对 {m(t`B_k^{1/2}d`)} 和 {m(t`B_k^{1/2}s_k`)}），{m(t`(d^TB_ks_k)^2\le(d^TB_kd)(s_k^TB_ks_k)`)}，所以前两项之和 {m(t`\ge0`)}。</p>
        <ul className="method-steps">
          <li>不等式严格时前两项之和 {m(t`>0`)}，第三项 {m(t`\ge0`)}，总和 {m(t`>0`)}；</li>
          <li>等号成立时 {m(t`d=\tau s_k`)}（{m(t`\tau\ne0`)}），前两项抵消，{m(t`d^TB_{k+1}d=\tau^2y_k^Ts_k>0`)}。</li>
        </ul>
        <p><strong>引理 5.2</strong>：采用精确线搜索或 Wolfe 准则时，{m(t`y_k^Ts_k>0`)}。</p>
        <ul className="method-steps">
          <li>精确线搜索：{m(t`g_{k+1}^Td_k=0`)}，{m(t`y_k^Ts_k=\alpha_k(g_{k+1}-g_k)^Td_k=-\alpha_kg_k^Td_k>0`)}；</li>
          <li>Wolfe：由 (2.11) {m(t`g_{k+1}^Td_k\ge\sigma g_k^Td_k`)}，{m(t`y_k^Ts_k\ge-\alpha_k(1-\sigma)g_k^Td_k>0`)}。</li>
        </ul>
        <p>Armijo 准则一般不能保证 {m(t`y_k^Ts_k>0`)}，所以采用 Armijo 时要加一个保护：</p>
        {d(t`B_{k+1}=\begin{cases}B_k,&y_k^Ts_k\le0\\[2pt]B_k-\dfrac{B_ks_ks_k^TB_k}{s_k^TB_ks_k}+\dfrac{y_ky_k^T}{y_k^Ts_k},&y_k^Ts_k>0\end{cases}\qquad(5.11)`)}
        <p><strong>算法 5.2（BFGS 算法）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定 {m(t`\delta\in(0,1)`)}，{m(t`\sigma\in(0,0.5)`)}，{m(t`x_0`)}，{m(t`\varepsilon`)}，对称正定 {m(t`B_0`)}（通常取 {m(t`G(x_0)`)} 或 {m(t`I_n`)}），{m('k:=0')}；</li>
          <li>步 1：若 {m(t`\|g_k\|\le\varepsilon`)}，停止；</li>
          <li>步 2：解 {m(t`B_kd=-g_k`)} 得 {m(t`d_k`)}；</li>
          <li>步 3：Armijo 搜索：{m(t`m_k`)} 是满足 {m(t`f(x_k+\delta^md_k)\le f(x_k)+\sigma\delta^mg_k^Td_k`)} 的最小非负整数，{m(t`\alpha_k=\delta^{m_k}`)}，{m(t`x_{k+1}=x_k+\alpha_kd_k`)}；</li>
          <li>步 4：由 (5.11) 确定 {m(t`B_{k+1}`)}；</li>
          <li>步 5：{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p>课件例 5.2：BFGS 求 Rosenbrock 函数需 15～66 次迭代，比 SR1 更有效。</p>
      </>,
    },
    {
      id: 'dfp',
      title: '5.3 DFP 校正',
      body: <>
        <Key>DFP 是第一个拟牛顿校正（1959），它直接修正 {m(t`H_k`)}（Hesse 阵逆的近似）。DFP 的 {m('H')} 公式和 BFGS 的 {m('B')} 公式形式完全一样，只是把 {m(t`s\leftrightarrow y`)}、{m(t`B\leftrightarrow H`)} 对调——两者互为“对偶”。</Key>
        {d(t`H_{k+1}=H_k-\frac{H_ky_ky_k^TH_k}{y_k^TH_ky_k}+\frac{s_ks_k^T}{s_k^Ty_k}\qquad(5.14)`)}
        <p>验证拟牛顿方程：{m(t`H_{k+1}y_k=H_ky_k-H_ky_k+s_k=s_k`)}。</p>
        <p><strong>引理 5.3</strong>：{m(t`H_k`)} 对称正定，则 DFP 校正的 {m(t`H_{k+1}`)} 对称正定 ⇔ {m(t`s_k^Ty_k>0`)}（证明与引理 5.1 相同）。</p>
        <p>精确线搜索或 Wolfe 准则能保证 {m(t`s_k^Ty_k>0`)}；用 Armijo 时同样加保护：{m(t`s_k^Ty_k\le0`)} 时 {m(t`H_{k+1}=H_k`)}（5.15）。</p>
        <p><strong>算法 5.3（DFP 算法）</strong>：与 BFGS 相同，只是步 2 改为直接计算 {m(t`d_k=-H_kg_k`)}（不用解方程组），步 4 用 (5.15) 修正 {m(t`H_{k+1}`)}，初始 {m(t`H_0`)} 取 {m(t`G(x_0)^{-1}`)} 或 {m(t`I_n`)}。</p>
        <p><b>BFGS 与 DFP 的关系</b>：对 BFGS 的 {m(t`B_{k+1}`)} 求逆（Sherman–Morrison 公式），可得 BFGS 的 {m('H')} 形式</p>
        {d(t`H_{k+1}^{\mathrm{BFGS}}=\Big(I-\frac{s_ky_k^T}{y_k^Ts_k}\Big)H_k\Big(I-\frac{y_ks_k^T}{y_k^Ts_k}\Big)+\frac{s_ks_k^T}{y_k^Ts_k}`)}
        <p>它和 DFP 的 {m(t`H_{k+1}`)} 一般<strong>不相等</strong>（见例题）。实践中 BFGS 的数值稳定性更好。课件例 5.3：DFP 求 Rosenbrock 函数需 19～77 次迭代，“计算效率似乎不如 BFGS”。从 {m(t`(1,10)^T`)} 出发只需 1 次，因为程序取 {m(t`H_0=G(x_0)^{-1}`)}，第一步就是牛顿步（参见第 3 章例 3.2）。</p>
      </>,
    },
    {
      id: 'broyden',
      title: '5.4 Broyden 族',
      body: <>
        <Key>BFGS 和 DFP 的凸组合构成一族校正公式，都满足拟牛顿方程。对二次函数 + 精确线搜索，Broyden 族中任何一个都产生共轭方向，至多 {m('n')} 步终止，且 {m(t`H_n=G^{-1}`)}。</Key>
        <p><b>{m('B')} 形式</b>：</p>
        {d(t`B_{k+1}^\theta=\theta_kB_{k+1}^{\mathrm{DFP}}+(1-\theta_k)B_{k+1}^{\mathrm{BFGS}}=B_k-\frac{B_ks_ks_k^TB_k}{s_k^TB_ks_k}+\frac{y_ky_k^T}{s_k^Ty_k}+\theta_ku_ku_k^T`)}
        {d(t`u_k=\sqrt{s_k^TB_ks_k}\Big(\frac{y_k}{y_k^Ts_k}-\frac{B_ks_k}{s_k^TB_ks_k}\Big)`)}
        <p><b>{m('H')} 形式</b>：</p>
        {d(t`H_{k+1}^\phi=\phi_kH_{k+1}^{\mathrm{BFGS}}+(1-\phi_k)H_{k+1}^{\mathrm{DFP}}=H_k-\frac{H_ky_ky_k^TH_k}{y_k^TH_ky_k}+\frac{s_ks_k^T}{s_k^Ty_k}+\phi_kv_kv_k^T`)}
        {d(t`v_k=\sqrt{y_k^TH_ky_k}\Big(\frac{s_k}{y_k^Ts_k}-\frac{H_ky_k}{y_k^TH_ky_k}\Big)`)}
        <Note>两种形式中参数的含义正好相反：{m(t`\theta_k=0`)} 是 BFGS、{m(t`\theta_k=1`)} 是 DFP；而 {m(t`\phi_k=0`)} 是 DFP、{m(t`\phi_k=1`)} 是 BFGS。两者的关系是 {m(t`\theta_k=\dfrac{1-\phi_k}{1-\phi_k(1-\mu_k)}`)}，{m(t`\mu_k=\dfrac{(s_k^TB_ks_k)(y_k^TH_ky_k)}{(s_k^Ty_k)^2}`)}。</Note>
        <p>因为 {m(t`u_k^Ts_k=0`)}、{m(t`v_k^Ty_k=0`)}，附加项不影响拟牛顿方程，所以对任意参数都满足 (5.1)、(5.2)。</p>
        <p><strong>定理 5.1</strong>：用 Broyden 族求解正定二次函数 {m(t`\frac12x^TGx+b^Tx+c`)}，{m(t`H_0`)} 正定，迭代点互异，则</p>
        <ol className="method-steps">
          <li>当 {m(t`y_k^Ts_k>0`)} 且 {m(t`\phi_k\ge0`)}（或 {m(t`\theta_k\ge0`)}）时保持正定性；</li>
          <li>精确线搜索下，方向 {m(t`d_0,\ldots,d_k`)}（{m(t`k\le n-1`)}）满足 (a) {m(t`d_i^TGd_j=0`)}（{m(t`i<j`)}），(b) {m(t`H_k^\phi y_i=s_i`)}（{m(t`i\le k-1`)}）。</li>
        </ol>
        <p>(b) 说明新的 {m('H')} 不仅满足最新的拟牛顿方程，还“记住”了之前所有的 {m(t`H y_i=s_i`)}（遗传性）。证明用归纳法：利用 {m(t`y_i=Gs_i`)}、{m(t`s_i=\alpha_id_i`)} 和归纳假设，修正项作用在 {m(t`y_i`)} 上都为 0；共轭性由 {m(t`d_i^TGd_{l+1}=-d_i^Tg_{l+1}=0`)}（精确线搜索 + 定理 4.1 的推理）得到。</p>
        <p><strong>推论 5.1</strong>：(1) Broyden 族至多迭代 {m('n')} 次到达极小点；(2) 若 {m(t`x_k\ne x^*`)}（{m(t`k\le n-1`)}），则 {m(t`H_n=G^{-1}`)}。理由：{m(t`H_nG[s_0,\ldots,s_{n-1}]=[s_0,\ldots,s_{n-1}]`)}，而 {m(t`s_i`)} 线性无关。</p>
        <p><strong>算法 5.4（Broyden 族算法）</strong>：与 DFP 算法相同，只是步 4 用 {m(t`H_{k+1}^\phi`)}（{m(t`\phi\in[0,1]`)}）修正，{m(t`s_k^Ty_k\le0`)} 时 {m(t`H_{k+1}=H_k`)}。课件程序取 {m(t`\phi=0.5`)}，并在 {m(t`s_k^Ty_k<0.2\,y_k^TH_ky_k`)} 时把 {m(t`s_k`)} 换成 {m(t`\theta s_k+(1-\theta)H_ky_k`)}（Powell 阻尼技巧，保证修正后仍正定）。</p>
        <Note>课件表 5.4（Broyden 族）的全部数据与表 5.3（DFP）逐项相同，很可能是复制错误，不能据此比较两种算法的效率。</Note>
      </>,
    },
    {
      id: 'convergence',
      title: '5.5 拟牛顿法的收敛性',
      body: <>
        <Key>BFGS + Armijo 对一致凸函数全局收敛；拟牛顿法超线性收敛的充要条件（Dennis–Moré 条件）是：{m(t`B_k`)} 在搜索方向上逐渐与真正的 Hesse 阵一致，不要求 {m(t`B_k\to G(x^*)`)}。</Key>
        <p><strong>假设 5.1</strong>：(1) {m('f')} 二阶连续可微；(2) 水平集 {m(t`\mathcal L(x_0)`)} 凸，{m('f')} 在其上一致凸：{m(t`m\|d\|^2\le d^TG(x)d\le M\|d\|^2`)}；(3) {m('G')} 在 {m(t`x^*`)} 的邻域内 Lipschitz 连续。</p>
        <p><strong>定理 5.2（全局收敛）</strong>：{m(t`\{B_k\}`)} 由 BFGS 公式产生，{m(t`\alpha_k`)} 满足 Armijo 准则，{m('f')} 满足假设 5.1(1)(2)，则 {m(t`\{x_k\}`)} 全局收敛到 {m('f')} 的极小点。</p>
        <p><b>证明思路</b>：要证夹角条件 {m(t`\cos\theta_k\ge\delta>0`)}（至少对一个子列），再用定理 2.2。</p>
        <ol className="method-steps">
          <li>一致凸给出 {m(t`a_k=\dfrac{y_k^Ts_k}{\|s_k\|^2}\ge m`)} 和 {m(t`b_k=\dfrac{\|y_k\|^2}{y_k^Ts_k}\le\dfrac{M^2}{m}`)}（{m(t`y_k=\int_0^1G(x_k+\tau s_k)s_k\,d\tau`)}）。注意此时 {m(t`y_k^Ts_k>0`)} 自动成立。</li>
          <li>对 BFGS 公式求迹和行列式（记 {m(t`c_k=\frac{s_k^TB_ks_k}{\|s_k\|^2}`)}）：
            {d(t`\operatorname{tr}(B_{k+1})=\operatorname{tr}(B_k)-\frac{c_k}{\cos^2\theta_k}+b_k,\qquad \det(B_{k+1})=\det(B_k)\frac{a_k}{c_k}`)}
          </li>
          <li>考察 {m(t`\varphi(B)=\operatorname{tr}(B)-\ln\det(B)=\sum_i(\lambda_i-\ln\lambda_i)>0`)}，利用 {m(t`1-t+\ln t\le0`)} 得
            {d(t`0<\varphi(B_{k+1})\le\varphi(B_0)+\sigma(k+1)+\sum_{i=0}^k\ln\cos^2\theta_i`)}
          </li>
          <li>若 {m(t`\cos\theta_k\to0`)}，则 {m(t`\ln\cos^2\theta_k\to-\infty`)}，右边趋于 {m(t`-\infty`)}，矛盾。所以存在子列 {m(t`\cos\theta_k\ge\delta`)}，在该子列上 {m(t`g_k\to0`)}；严格凸函数的驻点唯一，整个序列收敛到全局极小点。</li>
        </ol>
        <p><strong>定理 5.3（超线性收敛的充要条件）</strong>：{m('f')} 满足假设 5.1，{m(t`B_k`)} 非奇异，迭代 {m(t`x_{k+1}=x_k-B_k^{-1}g_k`)} 收敛于驻点 {m(t`x^*`)}，则超线性收敛 ⇔</p>
        {d(t`\lim_{k\to\infty}\frac{\|[B_k-G(x^*)]d_k\|}{\|d_k\|}=0\qquad(5.45)`)}
        <p><b>证明思路</b>：记牛顿步 {m(t`d_k^N=-G_k^{-1}g_k`)}，(5.45) 等价于 {m(t`\|d_k-d_k^N\|=o(\|d_k\|)`)}（拟牛顿步与牛顿步只差高阶小量）；再由牛顿法的二阶收敛 {m(t`\|x_k+d_k^N-x^*\|\le C\|x_k-x^*\|^2`)}，得 {m(t`\|x_{k+1}-x^*\|=o(\|x_k-x^*\|)`)}。</p>
        <p><strong>定理 5.4</strong>：{m('f')} 满足假设 5.1，BFGS 迭代序列收敛于 {m(t`x^*`)}，且 {m(t`\sum_{k=1}^\infty\|x_k-x^*\|<\infty`)}，则 {m(t`\{x_k\}`)} 局部超线性收敛。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'bfgs-update',
      title: '练习 · 手算一次 BFGS 和 DFP 校正',
      question: <p>{m(t`B_0=H_0=I`)}，{m(t`s_0=(1,0)^T`)}，{m(t`y_0=(2,1)^T`)}。(1) 用 BFGS 公式求 {m(t`B_1`)}，验证拟牛顿方程和正定性；(2) 用 DFP 公式求 {m(t`H_1`)}；(3) {m(t`H_1`)} 是 {m(t`B_1^{-1}`)} 吗？</p>,
      solution: <>
        <p>{m(t`y_0^Ts_0=2>0`)}，{m(t`B_0s_0=s_0`)}，{m(t`s_0^TB_0s_0=1`)}。</p>
        {d(t`B_1=I-\begin{pmatrix}1&0\\0&0\end{pmatrix}+\frac12\begin{pmatrix}4&2\\2&1\end{pmatrix}=\begin{pmatrix}2&1\\1&1.5\end{pmatrix}`)}
        <p>{m(t`B_1s_0=(2,1)^T=y_0`)} ✓；顺序主子式 {m('2>0')}，{m(t`\det B_1=3-1=2>0`)}，正定 ✓（与引理 5.1 一致）。</p>
        <p>{m(t`H_0y_0=y_0`)}，{m(t`y_0^TH_0y_0=5`)}：</p>
        {d(t`H_1=I-\frac15\begin{pmatrix}4&2\\2&1\end{pmatrix}+\frac12\begin{pmatrix}1&0\\0&0\end{pmatrix}=\begin{pmatrix}0.7&-0.4\\-0.4&0.8\end{pmatrix}`)}
        <p>{m(t`H_1y_0=(1.4-0.4,\ -0.8+0.8)^T=(1,0)^T=s_0`)} ✓。</p>
        {d(t`B_1^{-1}=\frac12\begin{pmatrix}1.5&-1\\-1&2\end{pmatrix}=\begin{pmatrix}0.75&-0.5\\-0.5&1\end{pmatrix}\ne H_1`)}
        <p>两者都满足拟牛顿方程，但不是同一个矩阵：DFP 与 BFGS 是不同的校正（{m(t`B_1^{-1}`)} 就是 BFGS 的 {m('H')} 形式）。</p>
      </>,
    },
    {
      id: 'sr1-failure',
      title: '练习 · SR1 的两种失效',
      question: <p>{m(t`B_0=I`)}，{m(t`s_0=(1,0)^T`)}。分别对 (1) {m(t`y_0=(1,1)^T`)}；(2) {m(t`y_0=(\frac12,1)^T`)} 计算 SR1 校正，并与 BFGS 比较。</p>,
      solution: <>
        <p><b>(1)</b> {m(t`r=y_0-B_0s_0=(0,1)^T`)}，{m(t`r^Ts_0=0`)}：分母为 0，SR1 公式<strong>无定义</strong>。而 {m(t`y_0^Ts_0=1>0`)}，BFGS 可以正常校正：{m(t`B_1=\begin{pmatrix}1&1\\1&2\end{pmatrix}`)}，正定。</p>
        <p><b>(2)</b> {m(t`r=(-\frac12,1)^T`)}，{m(t`r^Ts_0=-\frac12`)}：</p>
        {d(t`B_1=I+\frac{rr^T}{-1/2}=I-2\begin{pmatrix}\frac14&-\frac12\\-\frac12&1\end{pmatrix}=\begin{pmatrix}\frac12&1\\1&-1\end{pmatrix}`)}
        <p>{m(t`\det B_1=-\frac12-1<0`)}，<strong>不正定</strong>，尽管 {m(t`y_0^Ts_0=\frac12>0`)}。用它求出的方向可能不是下降方向。BFGS 在同样的数据下保证正定（引理 5.1），这是 BFGS 比 SR1 更可靠的原因之一。</p>
      </>,
    },
    {
      id: 'quadratic-termination',
      title: '练习 · BFGS 在二次函数上两步终止',
      question: <>
        {d(t`f(x)=\frac32x_1^2+\frac12x_2^2-x_1x_2-2x_1,\qquad G=\begin{pmatrix}3&-1\\-1&1\end{pmatrix}`)}
        <p>从 {m(t`x_0=(0,0)^T`)}、{m(t`H_0=I`)} 出发，用 BFGS（{m('H')} 形式）加精确线搜索迭代两步。验证 {m(t`x_2=x^*`)}、{m(t`H_2=G^{-1}`)}，并与第 4 章共轭梯度法的结果比较。</p>
      </>,
      solution: <>
        <p><b>第 1 步</b>：{m(t`H_0=I`)}，方向就是负梯度：{m(t`d_0=(2,0)^T`)}，{m(t`\alpha_0=\frac13`)}，{m(t`x_1=(\frac23,0)^T`)}，{m(t`g_1=(0,-\frac23)^T`)}。</p>
        {d(t`s_0=\Big(\frac23,0\Big)^T,\quad y_0=g_1-g_0=\Big(2,-\frac23\Big)^T=Gs_0,\quad y_0^Ts_0=\frac43`)}
        {d(t`H_1=\Big(I-\frac{s_0y_0^T}{y_0^Ts_0}\Big)\Big(I-\frac{y_0s_0^T}{y_0^Ts_0}\Big)+\frac{s_0s_0^T}{y_0^Ts_0}=\begin{pmatrix}\frac49&\frac13\\\frac13&1\end{pmatrix}`)}
        <p><b>第 2 步</b>：</p>
        {d(t`d_1=-H_1g_1=\Big(\frac29,\ \frac23\Big)^T,\quad \alpha_1=\frac32,\quad x_2=(1,1)^T,\quad g_2=0`)}
        <p>{m(t`x_2=x^*`)}，{m('n=2')} 步终止 ✓。再做一次校正（{m(t`s_1=(\frac13,1)^T`)}，{m(t`y_1=(0,\frac23)^T`)}）：</p>
        {d(t`H_2=\begin{pmatrix}\frac12&\frac12\\\frac12&\frac32\end{pmatrix}=G^{-1}\ \checkmark`)}
        <p>{m(t`d_1=(\frac29,\frac23)^T`)} 与共轭梯度法的方向<strong>完全相同</strong>：{m(t`H_0=I`)} 且精确线搜索时，拟牛顿法在二次函数上产生的就是共轭梯度方向（推论 5.1 的“拟牛顿法是一种共轭方向法”）。用 DFP 算第 2 步方向是 {m(t`(\frac15,\frac35)^T`)}，与 BFGS 方向平行，同样两步到达 {m(t`(1,1)^T`)}，最终也得到 {m(t`H_2=G^{-1}`)}。</p>
      </>,
    },
    {
      id: 'secant-1d',
      title: '练习 · 一维情形的拟牛顿法',
      question: <p>对一元函数 {m(t`f(x)=x^4-x^2`)}，已知 {m(t`x_0=1`)}、{m(t`x_1=0.9`)}。用拟牛顿方程求 {m(t`B_1`)}，与真正的二阶导数 {m(t`f''(x_1)`)} 比较，并写出下一步（步长取 1）。</p>,
      solution: <>
        <p>{m(t`g(x)=4x^3-2x`)}：{m(t`g_0=2`)}，{m(t`g_1=4\times0.729-1.8=1.116`)}。一维时拟牛顿方程 {m(t`B_1s_0=y_0`)} 唯一确定 {m(t`B_1`)}：</p>
        {d(t`B_1=\frac{g_1-g_0}{x_1-x_0}=\frac{1.116-2}{-0.1}=8.84,\qquad f''(0.9)=12\times0.81-2=7.72`)}
        <p>差商近似二阶导数（割线法）。下一步：</p>
        {d(t`x_2=x_1-\frac{g_1}{B_1}=0.9-\frac{1.116}{8.84}\approx0.7738`)}
        <p>极小点 {m(t`x^*=1/\sqrt2\approx0.7071`)}（{m(t`g=0`)} 且 {m(t`f''=4>0`)}）。{m('n>1')} 时拟牛顿方程有 {m('n')} 个方程、{m(t`n(n+1)/2`)} 个未知数，解不唯一，SR1、BFGS、DFP 就是不同的选法。</p>
      </>,
    },
  ],
};
