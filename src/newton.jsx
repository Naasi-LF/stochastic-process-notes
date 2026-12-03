import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const newton = {
  topics: [
    {
      id: 'steepest-descent',
      title: '最速下降方向与步长',
      body: <>
        <p>在所有单位长度的方向 {m(t`\|d\|_2=1`)} 里，由柯西不等式可知一阶方向导数 {m(t`g_k^\mathsf{T}d`)} 在 {m(t`d=-g_k/\|g_k\|_2`)} 处最小——也就是说，函数在当前点沿<strong>负梯度方向</strong>下降得最快。实际迭代时不必除以模长，直接取 {m('d_k=-g_k')}，把模长缩放并入步长 {m(t`\alpha_k`)} 里即可，这就是<strong>最速下降法（梯度下降法）</strong>：</p>
        {d(t`x_{k+1}=x_k-\alpha_k g_k`)}
        <p>步长 {m(t`\alpha_k`)} 可由精确线搜索、Wolfe 条件或 Armijo 回溯确定。如果每步采用<strong>精确线搜索</strong>并取到正步长极小点，由 {m(t`\phi'(\alpha_k)=-g_{k+1}^\mathsf{T}g_k=0`)} 立知：<strong>最速下降法相邻两步的梯度必然互相正交（垂直）</strong>。</p>
        <p>当目标函数有下界且梯度 {m('L')}-Lipschitz 连续时，由于 {m(t`\cos\theta_k\equiv1`)}，配合 Wolfe 或 Armijo 回溯天然全局收敛（{m(t`\|g_k\|\to0`)}）；甚至不做线搜索，直接取<strong>固定常数步长 {m('0<\\alpha<2/L')}</strong>，代入下降引理也能证出每步稳定下降并使 {m(t`\|g_k\|\to0`)}。</p>
      </>,
    },
    {
      id: 'quadratic-steepest-descent',
      title: '正定二次问题的收敛速度',
      body: <>
        <p>既然每一步都挑了局部下降最快的方向，为什么最速下降法到后期往往很慢？在正定二次目标 {m(t`f(x)=\tfrac12 x^\mathsf{T}H x+c^\mathsf{T}x`)}（{m(t`H\succ0`)}）上看得最清楚：此时梯度为 {m('g_k=Hx_k+c')}，沿 {m('-g_k')} 方向是一元二次函数，求导为零直接解出精确线搜索步长：</p>
        {d(t`\alpha_k=\frac{g_k^\mathsf{T}g_k}{g_k^\mathsf{T}H g_k}`)}
        <p>定义能量范数 {m(t`\|v\|_H=\sqrt{v^\mathsf{T}Hv}`)}，并记 {m('H')} 的最大与最小特征值之比为<strong>条件数 {m(t`\kappa=\lambda_{\max}(H)/\lambda_{\min}(H)\ge1`)}</strong>，精确线搜索的最速下降满足线性收敛误差界：</p>
        {d(t`\|x_{k+1}-x^\ast\|_H
          \le\frac{\kappa-1}{\kappa+1}\|x_k-x^\ast\|_H`)}
        <p>症结就在条件数 {m(t`\kappa`)} 上：{m(t`\kappa=1`)} 时等高线是正圆，负梯度直指圆心，一步到位；一旦 <strong>{m(t`\kappa`)} 很大（病态问题，等高线是被拉得很扁的狭长椭球峡谷）</strong>，收敛因子 {m(t`(\kappa-1)/(\kappa+1)`)} 就极度接近 {m('1')}，再加上精确线搜索强迫相邻两步互相垂直，迭代点会在狭长峡谷两侧来回反弹，走出密密麻麻的<strong>之字形（锯齿）路径</strong>，越往后越慢。</p>
      </>,
    },
    {
      id: 'newton-model',
      title: '二次模型与基本牛顿法',
      body: <>
        <p>最速下降法慢在“只看一阶梯度，无视等高线的扁平曲率”；<strong>牛顿法</strong>则在当前点 {m('x_k')} 处同时利用梯度 {m('g_k')} 和 Hessian 矩阵 {m('H_k')}，用二阶泰勒展开构造一个贴合局部地形的二次模型 {m('m_k(d)')}，然后直接一步跳向这个二次模型的驻点！令 {m(t`\nabla m_k(d)=g_k+H_kd=0`)}，就得到<strong>基本牛顿法（纯牛顿法）</strong>：</p>
        {d(t`\begin{gathered}
          m_k(d)=f(x_k)+g_k^\mathsf{T}d+\tfrac12d^\mathsf{T}H_kd\\
          H_kd_k=-g_k,\qquad x_{k+1}=x_k+d_k
        \end{gathered}`)}
        <p>实际计算时<strong>通过解线性方程组 {m('H_kd_k=-g_k')} 求牛顿方向 {m('d_k')}，而不是显式求逆矩阵 {m(t`H_k^{-1}`)}</strong>。如果原目标本身就是正定二次函数，二次模型与原函数完全重合，基本牛顿法<strong>一步直达唯一极小点</strong>。</p>
        <p>但纯牛顿法对曲率很挑剔：只有当 <strong>{m(t`H_k\succ0`)}（正定）</strong>且 {m(t`g_k\ne0`)} 时，才有 {m(t`g_k^\mathsf{T}d_k=-d_k^\mathsf{T}H_kd_k<0`)}，保证解出来的 {m('d_k')} 确实是下降方向；若 {m('H_k')} 不定，牛顿方向可能会往函数值增大的方向跑（甚至吸向极大点或鞍点）；若 {m('H_k')} 奇异不可逆，线性方程组还可能无解或解不唯一。</p>
      </>,
    },
    {
      id: 'local-convergence',
      title: '基本牛顿法的局部收敛',
      body: <>
        <p>当起点已经落在非退化极小点 {m(t`x^\ast`)}（满足 {m(t`g(x^\ast)=0`)} 且 <strong>{m(t`H(x^\ast)\succ0`)}</strong>）的足够小邻域内时，基本牛顿法（固定满步 {m(t`\alpha_k=1`)}）速度极快：只要 {m('H(x)')} 在 {m(t`x^\ast`)} 附近连续，它至少<strong>局部超线性收敛</strong>；若 {m('H(x)')} 在邻域内还满足 Lipschitz 连续，则达到<strong>局部二次收敛</strong>：</p>
        {d(t`\|x_{k+1}-x^\ast\|\le C\|x_k-x^\ast\|^2`)}
        <p>二次收敛意味着后期每走一步有效精度位数翻倍。但做题和实战都要牢记它的局限性：① <strong>它是纯局部结论</strong>——初值离解较远时二次近似失真严重，直接走满步 {m('1')} 常常导致目标函数值反而暴涨甚至发散；② <strong>强依赖解处 {m(t`H(x^\ast)`)} 非奇异</strong>——一旦解处 Hessian 奇异（例如 {m('f(x)=x^4')} 在极小点 {m('0')} 处二阶导为 {m('0')}），二次收敛就会失效，退化为线性收敛。</p>
      </>,
    },
    {
      id: 'damped-newton',
      title: '阻尼牛顿法与全局收敛',
      body: <>
        <p>为了克服纯牛顿法在远处容易走飞的毛病，<strong>阻尼牛顿法</strong>保留牛顿方向 {m('H_kd_k=-g_k')}，但引入步长因子改为 {m(t`x_{k+1}=x_k+\alpha_kd_k`)}：当 {m('d_k')} 是下降方向时，<strong>固定从满步 {m(t`\alpha_0=1`)} 开始做 Armijo 回溯线搜索</strong>，直到函数值满足充分下降为止。</p>
        <p>若 Hessian 矩阵在所考察的区域上一致正定且有上界，即存在常数 {m('0<m\\le M')} 使 {m(t`mI\preceq H_k\preceq MI`)}，则牛顿方向与负梯度的夹角余弦有统一正下界 {m(t`\cos\theta_k\ge m/M>0`)}，且方向长度与梯度长度同阶；再配上目标有下界与梯度 Lipschitz 连续，就能保证从任意初值出发<strong>全局收敛（{m(t`\|g_k\|\to0`)}；全局强凸时直接收敛到唯一极小点）</strong>。</p>
        <p>为什么回溯初值一定要试 {m(t`\alpha_0=1`)} 且要求 Armijo 参数取 <strong>{m('c_1<1/2')}</strong>？因为一旦迭代点进入非退化极小点邻域，二阶泰勒展开显示满步 {m(t`\alpha=1`)} 会让函数值下降约 {m(t`\tfrac12|g_k^\mathsf{T}d_k|`)}，天然跨过 {m('c_1<1/2')} 的门槛被一次通过——这样阻尼牛顿法在前期靠缩步稳步靠近，<strong>后期自动恢复满步，完整继承纯牛顿法的二次收敛速度</strong>！</p>
      </>,
    },
    {
      id: 'modified-newton',
      title: '修正牛顿法',
      body: <>
        <p>阻尼牛顿法管住了步长，但要是在非凸或退化区域碰上 <strong>{m('H_k')} 非正定（不定或奇异）</strong>，牛顿方向本身就可能指错方向甚至解不出来。<strong>修正牛顿法</strong>有两种处理思路：简单做法是检查解出的方向是否满足充分下降角条件，不满足就临时退回负梯度方向；更主流的做法是<strong>先给 {m('H_k')} 加上正对角移位 {m(t`\mu_k I`)}，把矩阵修正成正定的 {m('B_k')} 再解线性方程组</strong>：</p>
        {d(t`\begin{gathered}
          B_kd_k=-g_k\\
          B_k=H_k+\mu_k I,\qquad B_k\succ0
        \end{gathered}`)}
        <p>对一般不定 Hessian，可按最小特征值或试探 Cholesky 分解能否成功来选取 {m(t`\mu_k`)}，但注意光保证每一步 {m(t`B_k\succ0`)} 还不够，必须控制修正阵 {m('B_k')} 的特征值既有统一正下界又有统一上界（条件数有界），配合线搜索才能保证全局 {m(t`\|g_k\|\to0`)}。</p>
        <p>针对<strong>处处半正定（凸函数，但 {m('H_k')} 可能奇异）</strong>的情形，课堂讲义专门给出自适应正则化方案：取移位量 {m(t`\mu_k=\|g_k\|^{1+\tau}`)}（{m(t`0\le\tau\le1`)}）配合 Armijo 回溯。它的好处是一举两得：远离驻点时 {m(t`\|g_k\|>0`)} 把奇异矩阵托成正定，在目标有下界且 {m('H(x)')} Lipschitz 连续时保证任何聚点都是全局极小点；靠近极小点集 {m(t`X^\ast`)} 时 {m(t`\mu_k`)} 随梯度高阶趋于零，只要满足局部梯度误差界 {m(t`\|g(x)\|\ge c\,\operatorname{dist}(x,X^\ast)`)}，后期依然能接受满步，使到解集的距离二次收敛。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'exact-steepest-step',
      title: '正定二次型上的最速下降一步',
      question: <p>对 {m(t`f(x)=\tfrac12(x_1^2+4x_2^2)`)}，从 {m(t`x_0=(1,1)^\mathsf{T}`)} 出发，求精确线搜索的最速下降步长和新点。</p>,
      solution: <>
        <p>{m(t`g_0=(1,4)^\mathsf{T}`)}，Hessian 是对角阵 {m(t`H=\operatorname{diag}(1,4)`)}。</p>
        {d(t`\begin{gathered}
          \alpha_0=\frac{1+16}{1+64}=\frac{17}{65}\\
          x_1=(48/65,\,-3/65)^\mathsf{T}
        \end{gathered}`)}
        <p>新梯度 {m(t`g_1=(48/65,-12/65)^\mathsf{T}`)} 与 {m('g_0')} 正交。</p>
      </>,
    },
    {
      id: 'damped-rosenbrock',
      title: '满步增大目标时的阻尼牛顿法',
      question: <>
        {d(t`f(x)=100(x_1^2-x_2)^2+(x_1-1)^2`)}
        <p>从 {m(t`x_0=(0,0)^\mathsf{T}`)} 出发，求牛顿方向。若取 {m('c_1=1/4')}、{m(t`\beta=1/2`)}，从满步 1 起回溯，第一步取多大？</p>
      </>,
      solution: <>
        <p>{m(t`g_0=(-2,0)^\mathsf{T}`)}、{m(t`H_0=\operatorname{diag}(2,200)`)}，解得方向 {m(t`d_0=(1,0)^\mathsf{T}`)}。满步到达 {m('(1,0)')} 时，目标值从 1 增到 100。</p>
        <p>Armijo 上界为 {m(t`1-\alpha/2`)}。分别试 {m(t`\alpha=1,1/2,1/4`)} 均失败。取 {m(t`\alpha=1/8`)} 时，目标值约为 0.79004，小于上界 0.9375，因此接受。</p>
      </>,
    },
    {
      id: 'hessian-shift',
      title: '将负曲率修正成下降方向',
      question: <p>设 {m('f(x)=x^4-x^2')}，在 {m('x=1/4')} 比较原牛顿方向与加入移位量 {m(t`\mu=2`)} 后的方向。</p>,
      solution: <>
        <p>此处 {m("g=f'(x)=-7/16")}，{m("H=f''(x)=-5/4")}。原方向为 {m('d=-7/20')}，与梯度同号，所以一阶方向导数为正。</p>
        <p>移位后 {m('B=H+2=3/4')}，解得 {m('d=7/12')}，与梯度异号，是下降方向。下一步仍可在线搜索中决定。</p>
      </>,
    },
    {
      id: 'singular-quartic',
      title: 'Hessian 奇异时的牛顿收敛',
      question: <p>对 {m('f(x)=x^4')}，在 {m(t`x_0\ne0`)} 时写出满步牛顿迭代，判断收敛阶。</p>,
      solution: <>
        {d(t`x_{k+1}=x_k-\frac{4x_k^3}{12x_k^2}=\frac23x_k`)}
        <p>极小点为 0，误差每步乘以 {m('2/3')}，所以只有线性收敛。{m("f''(0)=0")}，二次收敛的非退化条件在此不成立。</p>
      </>,
    },
  ],
};
