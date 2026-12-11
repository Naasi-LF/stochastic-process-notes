import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const optimizationBasics = {
  topics: [
    {
      id: 'model',
      title: '1.1 最优化问题的数学模型',
      body: <>
        <Key>最优化问题就是在可行集 {m('K')} 上求函数 {m('f')} 的极小值。本课程主要研究非线性规划：可行集由等式约束 {m(t`h_i(x)=0`)} 和不等式约束 {m(t`g_i(x)\ge0`)} 给出，没有约束时叫无约束优化。</Key>
        {d(t`\min f(x),\qquad \text{s.t. } x\in K`)}
        <p>{m('K')} 称为<strong>可行集</strong>（可行域），{m('f')} 是定义在 {m('K')} 上的实值函数，{m('x')} 称为<strong>决策变量</strong>，s.t. 是 subject to（受限于）的缩写。按可行集的性质分类：</p>
        <ul className="method-steps">
          <li>线性规划和非线性规划 —— 可行集是有限维空间中的一个子集；</li>
          <li>组合优化或网络规划 —— 可行集中的元素是有限的；</li>
          <li>动态规划 —— 可行集是一个依赖时间的决策序列；</li>
          <li>最优控制 —— 可行集是无穷维空间中的一个连续子集。</li>
        </ul>
        <p><b>非线性规划</b>的一般形式：</p>
        {d(t`\begin{aligned}
          \min\ & f(x)\\
          \text{s.t. }& h_i(x)=0,\quad i=1,\ldots,l\\
          & g_i(x)\ge0,\quad i=1,\ldots,m
        \end{aligned}`)}
        <p>其中 {m(t`f,h_i,g_i`)} 都是 {m(t`\mathbb R^n`)} 上连续可微的实值函数，且至少有一个是非线性的。记 {m(t`E=\{i:h_i(x)=0\}`)}，{m(t`I=\{i:g_i(x)\ge0\}`)}。</p>
        <ul className="method-steps">
          <li>{m(t`E\cup I=\varnothing`)}：<strong>无约束优化问题</strong>，否则为约束优化问题；</li>
          <li>{m(t`E\ne\varnothing`)} 且 {m(t`I=\varnothing`)}：等式约束优化问题；{m(t`I\ne\varnothing`)} 且 {m(t`E=\varnothing`)}：不等式约束优化问题。</li>
        </ul>
        <p>{m('f')} 称为<strong>目标函数</strong>，{m(t`h_i,g_j`)} 称为<strong>约束函数</strong>。目标函数为二次函数、约束都是线性函数时称为<strong>二次规划</strong>；目标和约束都是线性函数时称为<strong>线性规划</strong>。</p>
      </>,
    },
    {
      id: 'norms',
      title: '1.2 向量和矩阵范数',
      body: <>
        <Key>范数是“长度”的推广，用来衡量迭代点离极小点有多远。在 {m(t`\mathbb R^n`)} 中所有范数都等价，所以“按某个范数收敛”和“按分量收敛”是一回事。</Key>
        <p><b>向量范数</b>：{m(t`\|x\|`)} 是非负数，满足</p>
        <ol className="method-steps">
          <li>{m(t`\|x\|\ge0`)}，{m(t`\|x\|=0\iff x=0`)}；</li>
          <li>{m(t`\|\lambda x\|=|\lambda|\,\|x\|`)}，{m(t`\lambda\in\mathbb R`)}；</li>
          <li>{m(t`\|x+y\|\le\|x\|+\|y\|`)}。</li>
        </ol>
        <p>{m('p')}-范数 {m(t`\|x\|_p=\big(\sum_{i=1}^n|x_i|^p\big)^{1/p}`)}，常用的有</p>
        {d(t`\|x\|_1=\sum_{i=1}^n|x_i|,\qquad \|x\|_2=\Big(\sum_{i=1}^n|x_i|^2\Big)^{1/2},\qquad \|x\|_\infty=\max_{1\le i\le n}|x_i|`)}
        <p><b>矩阵范数</b>：除了上面三条，还要满足乘法性质 (4) {m(t`\|AB\|\le\|A\|\,\|B\|`)}。</p>
        <ul className="method-steps">
          <li><b>相容</b>：若 (5) {m(t`\|Ax\|\le\|A\|_\mu\|x\|`)} 对一切 {m('x')} 成立，称矩阵范数 {m(t`\|\cdot\|_\mu`)} 与向量范数 {m(t`\|\cdot\|`)} 相容。</li>
          <li><b>算子范数</b>：{m(t`\|A\|_\mu=\max_{x\ne0}\dfrac{\|Ax\|}{\|x\|}=\max_{\|x\|=1}\|Ax\|`)}，称为由向量范数诱导的（从属于该向量范数的）矩阵范数，通常用同一个符号 {m(t`\|\cdot\|`)}。</li>
        </ul>
        <dl className="distribution-list">
          <div><dt>行和范数 {m(t`\|A\|_\infty`)}</dt><dd><p>{m(t`\max_{1\le i\le n}\sum_{j=1}^n|a_{ij}|`)}（每行绝对值之和的最大值）</p></dd></div>
          <div><dt>列和范数 {m(t`\|A\|_1`)}</dt><dd><p>{m(t`\max_{1\le j\le n}\sum_{i=1}^n|a_{ij}|`)}（每列绝对值之和的最大值）</p></dd></div>
          <div><dt>谱范数 {m(t`\|A\|_2`)}</dt><dd><p>{m(t`\max\{\sqrt\lambda:\lambda\in\lambda(A^TA)\}`)}（{m(t`A^TA`)} 最大特征值的平方根）</p></dd></div>
          <div><dt>F-范数 {m(t`\|A\|_F`)}</dt><dd><p>{m(t`\Big(\sum_{i,j}a_{ij}^2\Big)^{1/2}=\sqrt{\operatorname{tr}(A^TA)}`)}</p></dd></div>
        </dl>
        <p>记忆：{m(t`\|\cdot\|_1`)} 对应“列”（1 像一根竖线），{m(t`\|\cdot\|_\infty`)} 对应“行”（∞ 横躺着）。</p>
        <p><strong>定理 1.1（范数等价）</strong>：(1) {m(t`\mathbb R^n`)} 上任意两个向量范数 {m(t`\|\cdot\|,\|\cdot\|'`)}，存在正数 {m(t`c_1,c_2`)} 使 {m(t`c_1\|x\|\le\|x\|'\le c_2\|x\|`)}；(2) 矩阵范数同理。</p>
        <p><strong>定理 1.2</strong>：{m(t`\lim x^{(k)}=x\iff\lim\|x^{(k)}-x\|=0`)}；{m(t`\lim A^{(k)}=A\iff\lim\|A^{(k)}-A\|=0`)}。其中 {m(t`\lim x^{(k)}=x`)} 原意是每个分量都收敛。</p>
      </>,
    },
    {
      id: 'derivatives',
      title: '1.3 梯度、Hesse 阵与泰勒展开',
      body: <>
        <Key>梯度 {m(t`\nabla f`)} 是一阶导数（列向量），Hesse 阵 {m(t`\nabla^2f`)} 是二阶导数（对称矩阵）。后面所有算法都建立在泰勒展开 {m(t`f(x+h)\approx f(x)+\nabla f(x)^Th+\frac12h^T\nabla^2f(x)h`)} 上。</Key>
        <p><strong>定义 1.1</strong>：</p>
        {d(t`\nabla f(x)=\Big(\frac{\partial f}{\partial x_1},\ldots,\frac{\partial f}{\partial x_n}\Big)^T,\qquad
        \nabla^2f(x)=\begin{pmatrix}\dfrac{\partial^2f}{\partial x_1^2}&\cdots&\dfrac{\partial^2f}{\partial x_1\partial x_n}\\\vdots&&\vdots\\\dfrac{\partial^2f}{\partial x_n\partial x_1}&\cdots&\dfrac{\partial^2f}{\partial x_n^2}\end{pmatrix}`)}
        <p>分别称为 {m('f')} 在 {m('x')} 处的<strong>梯度</strong>和 <strong>Hesse 矩阵</strong>。梯度各分量连续称 {m('f')} 一阶连续可微；Hesse 阵各分量连续称二阶连续可微。二阶连续可微时混合偏导可交换次序，所以 Hesse 阵是<strong>对称矩阵</strong>。后面统一记</p>
        {d(t`g(x)=\nabla f(x),\quad g_k=\nabla f(x_k),\quad G(x)=\nabla^2f(x),\quad G_k=\nabla^2f(x_k)`)}
        <p><b>例 1.1（二次函数）</b>：{m(t`f(x)=c^Tx+\frac12x^THx`)}，{m('H')} 对称，则 {m(t`\nabla f(x)=c+Hx`)}，{m(t`\nabla^2f(x)=H`)}。这是最常用的结论。</p>
        <p><b>例 1.2（泰勒展开）</b>：{m('f')} 连续可微时</p>
        {d(t`\begin{aligned}
          f(x+h)&=f(x)+\int_0^1\nabla f(x+\tau h)^Th\,d\tau\\
          &=f(x)+\nabla f(x+\xi h)^Th,\quad\xi\in(0,1)\\
          &=f(x)+\nabla f(x)^Th+o(\|h\|)
        \end{aligned}`)}
        <p>二阶连续可微时</p>
        {d(t`\begin{aligned}
          f(x+h)&=f(x)+\nabla f(x)^Th+\int_0^1(1-\tau)h^T\nabla^2f(x+\tau h)h\,d\tau\\
          &=f(x)+\nabla f(x)^Th+\tfrac12h^T\nabla^2f(x+\xi h)h,\quad\xi\in(0,1)\\
          &=f(x)+\nabla f(x)^Th+\tfrac12h^T\nabla^2f(x)h+o(\|h\|^2)
        \end{aligned}`)}
        {d(t`\nabla f(x+h)=\nabla f(x)+\int_0^1\nabla^2f(x+\tau h)h\,d\tau=\nabla f(x)+\nabla^2f(x)h+o(\|h\|)`)}
        <Note>梯度的展开不能写成 {m(t`\nabla f(x)+\nabla^2f(x+\xi h)h`)}（只有一个 {m(t`\xi`)}）。中值定理对向量值函数不成立，每个分量的 {m(t`\xi`)} 一般不同，所以只能用积分形式或 {m(t`o(\|h\|)`)} 形式。</Note>
      </>,
    },
    {
      id: 'vector-functions',
      title: '1.3 向量值函数、Jacobi 矩阵与 Lipschitz 连续',
      body: <>
        <Key>向量值函数 {m(t`F:\mathbb R^n\to\mathbb R^m`)} 的导数是 {m(t`m\times n`)} 的 Jacobi 矩阵。梯度 {m(t`\nabla f`)} 本身就是向量值函数，它的 Jacobi 矩阵就是 Hesse 阵——这是分析牛顿法的关键。</Key>
        <p>设 {m(t`F=(F_1,\ldots,F_m)^T`)}，每个 {m(t`F_i`)} 可微，则 {m('F')} 在 {m('x')} 的导数是 Jacobi 矩阵</p>
        {d(t`F'(x)=J_F(x)=\begin{pmatrix}\dfrac{\partial F_1}{\partial x_1}&\cdots&\dfrac{\partial F_1}{\partial x_n}\\\vdots&&\vdots\\\dfrac{\partial F_m}{\partial x_1}&\cdots&\dfrac{\partial F_m}{\partial x_n}\end{pmatrix},\qquad \nabla F(x)=J_F(x)^T=(\nabla F_1,\ldots,\nabla F_m)`)}
        <p>后者称为梯度矩阵。连续可微时 {m(t`F(x+h)=F(x)+\int_0^1\nabla F(x+\tau h)^Th\,d\tau`)}。</p>
        <p><strong>定义 1.2（Lipschitz 连续）</strong>：若存在常数 {m('L>0')}，使对任意 {m('y')}</p>
        {d(t`\|F(x)-F(y)\|\le L\|x-y\|`)}
        <p>称 {m('F')} 在 {m('x')} 处 Lipschitz 连续，{m('L')} 称为 Lipschitz 常数；对任意 {m('x,y')} 都成立时称 {m('F')} 在 {m(t`\mathbb R^n`)} 内 Lipschitz 连续。</p>
        <p><strong>定理 1.3（向量值函数的“中值定理”）</strong>：{m('F')} 连续可微，则</p>
        {d(t`\begin{gathered}
          \|F(x)-F(y)\|\le\sup_{0\le t\le1}\|F'(y+t(x-y))\|\,\|x-y\|\\
          \|F(y)-F(z)-F'(x)(y-z)\|\le\sup_{0\le t\le1}\|F'(z+t(y-z))-F'(x)\|\,\|y-z\|
        \end{gathered}`)}
        <p><strong>推论 1.1</strong>：若 Jacobi 矩阵 Lipschitz 连续，{m(t`\|F'(u)-F'(v)\|\le L\|u-v\|`)}，则</p>
        {d(t`\|F(x+h)-F(x)-F'(x)h\|\le\frac12L\|h\|^2`)}
        <p>即线性近似的误差是 {m(t`\|h\|`)} 的二次量。用于 {m(t`F=\nabla f`)} 时，正是牛顿法二阶收敛的来源。</p>
      </>,
    },
    {
      id: 'convex-sets',
      title: '1.4 凸集、凸包与锥',
      body: <>
        <Key>凸集：集合中任意两点的连线段仍在集合内。凸集在交、和、数乘下保持凸性；超平面、半空间、射线都是凸集。</Key>
        <p><strong>定义 1.3</strong>：若对任意 {m(t`x,y\in D`)} 及 {m(t`\lambda\in[0,1]`)}，都有 {m(t`\lambda x+(1-\lambda)y\in D`)}，称 {m('D')} 为<strong>凸集</strong>。</p>
        <p><strong>引理 1.1</strong>：{m(t`D,D_1,D_2`)} 是凸集，{m(t`\alpha`)} 是实数，则 {m(t`\alpha D`)}、交集 {m(t`D_1\cap D_2`)}、和集 {m(t`D_1+D_2=\{x+y:x\in D_1,y\in D_2\}`)} 都是凸集。（并集一般不是凸集。）</p>
        <p><b>例</b>：</p>
        <ul className="method-steps">
          <li>例 1.3：{m('l')} 个点的凸组合全体 {m(t`\big\{\sum\alpha_ix_i:\alpha_i\ge0,\sum\alpha_i=1\big\}`)} 是凸集；</li>
          <li>例 1.4：超平面 {m(t`H=\{x:c^Tx=\alpha\}`)}（{m(t`c\ne0`)} 是法向量）及四个半空间 {m(t`\{c^Tx\ge\alpha\}`)}、{m(t`\{c^Tx\le\alpha\}`)}、{m(t`\{c^Tx>\alpha\}`)}、{m(t`\{c^Tx<\alpha\}`)} 都是凸集；</li>
          <li>例 1.5：射线 {m(t`r(x^0;d)=\{x^0+\alpha d:\alpha\ge0\}`)} 是凸集。</li>
        </ul>
        <p><strong>定义 1.4（凸包）</strong>：{m(t`\operatorname{conv}(D)=\bigcap_{C\supseteq D,\ C\text{ 凸}}C`)}，即包含 {m('D')} 的最小凸集。</p>
        <p><strong>定义 1.5（锥）</strong>：若对任意 {m(t`x\in C`)} 和 {m(t`\lambda>0`)} 有 {m(t`\lambda x\in C`)}，称 {m('C')} 为<strong>锥</strong>；既是锥又是凸集称为<strong>凸锥</strong>；含 0 的锥称为<strong>尖锥</strong>。</p>
        <ul className="method-steps">
          <li>例 1.6：多面锥 {m(t`\{x:Ax\ge0\}`)} 是尖凸锥；</li>
          <li>例 1.7：非负锥 {m(t`\mathbb R^n_+=\{x:x_i\ge0\}`)} 是尖凸锥；正锥 {m(t`\mathbb R^n_{++}=\{x:x_i>0\}`)} 是凸锥（不含 0）。</li>
        </ul>
      </>,
    },
    {
      id: 'convex-functions',
      title: '1.4 凸函数及其判别',
      body: <>
        <Key>判断凸性最实用的是二阶条件：Hesse 阵处处半正定 ⇔ 凸。一阶条件 {m(t`f(x)\ge f(x^*)+\nabla f(x^*)^T(x-x^*)`)} 的几何意义是：函数图像总在任一点的切平面上方。</Key>
        <p><strong>定义 1.6</strong>：设 {m('D')} 为凸集，{m(t`f:D\to\mathbb R`)}。对任意 {m(t`x,y\in D`)}、{m(t`\lambda\in[0,1]`)}：</p>
        <ol className="method-steps">
          <li><b>凸函数</b>：{m(t`f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y)`)}；</li>
          <li><b>严格凸</b>：{m(t`x\ne y`)}、{m(t`\lambda\in(0,1)`)} 时上式严格成立；</li>
          <li><b>一致凸</b>：存在 {m(t`\gamma>0`)}，{m(t`f(\lambda x+(1-\lambda)y)+\frac12\lambda(1-\lambda)\gamma\|x-y\|^2\le\lambda f(x)+(1-\lambda)f(y)`)}。</li>
        </ol>
        <p>一致凸 ⇒ 严格凸 ⇒ 凸。例如 {m(t`x^4`)} 严格凸但不一致凸（在 0 附近“太平”）。</p>
        <Note>课件严格凸的定义写的是 {m(t`\lambda\in[0,1]`)}，但 {m(t`\lambda=0`)} 或 {m('1')} 时两边相等，不可能严格成立，应为 {m(t`\lambda\in(0,1)`)}。</Note>
        <p><strong>命题 1.1</strong>：{m(t`f,f_1,f_2`)} 是凸函数，{m(t`c_1,c_2\ge0`)}，则 {m(t`c_1f_1+c_2f_2`)} 是凸函数；水平集 {m(t`\mathcal L(f,\alpha)=\{x\in D:f(x)\le\alpha\}`)} 是凸集。</p>
        <p><strong>定理 1.4（一阶判别）</strong>：{m('f')} 在凸集 {m('D')} 上一阶连续可微，对任意 {m(t`x^*,x\in D`)}：</p>
        <ol className="method-steps">
          <li>凸 ⇔ {m(t`f(x)\ge f(x^*)+\nabla f(x^*)^T(x-x^*)`)}；</li>
          <li>严格凸 ⇔ {m(t`x\ne x^*`)} 时上式严格成立；</li>
          <li>一致凸 ⇔ 存在 {m('c>0')}，{m(t`f(x)\ge f(x^*)+\nabla f(x^*)^T(x-x^*)+c\|x-x^*\|^2`)}。</li>
        </ol>
        <p><strong>定义 1.7</strong>：对一切 {m('h')}，{m(t`h^T\nabla^2f(x)h\ge0`)} 称 {m(t`\nabla^2f`)} 在 {m('x')} 处<strong>半正定</strong>；对一切 {m(t`h\ne0`)} 严格大于 0 称<strong>正定</strong>；存在 {m('c>0')} 使对一切 {m('h')} 和 {m(t`x\in D`)} 有 {m(t`h^T\nabla^2f(x)h\ge c\|h\|^2`)}，称在 {m('D')} 上<strong>一致正定</strong>。</p>
        <p><strong>定理 1.5（二阶判别）</strong>：{m('f')} 在凸集 {m('D')} 上二阶连续可微，则</p>
        <ol className="method-steps">
          <li>{m('f')} 凸 ⇔ {m(t`\nabla^2f(x)`)} 对一切 {m(t`x\in D`)} 半正定；</li>
          <li>{m(t`\nabla^2f(x)`)} 对一切 {m('x')} 正定 ⇒ {m('f')} 严格凸（<strong>只是充分条件</strong>）；</li>
          <li>{m('f')} 一致凸 ⇔ {m(t`\nabla^2f`)} 在 {m('D')} 上一致正定。</li>
        </ol>
        <p>(2) 不是必要条件：{m(t`f(x)=x^4`)} 严格凸，但 {m(t`f''(0)=0`)}。</p>
        <p><b>判断矩阵正定</b>：对称矩阵正定 ⇔ 各阶顺序主子式都大于 0 ⇔ 所有特征值大于 0；半正定 ⇔ 所有特征值 {m(t`\ge0`)}（顺序主子式非负<strong>不够</strong>，要所有主子式非负）。</p>
      </>,
    },
    {
      id: 'optimality',
      title: '1.5 无约束问题的最优性条件',
      body: <>
        <Key>局部极小点必须是驻点（{m(t`g=0`)}）且 Hesse 阵半正定；驻点 + Hesse 阵正定就一定是严格局部极小点。对凸函数，驻点 = 局部极小点 = 全局极小点。</Key>
        <p><strong>定义 1.8</strong>：对一切 {m('x')} 有 {m(t`f(x^*)\le f(x)`)}，称 {m(t`x^*`)} 为<strong>全局极小点</strong>（{m(t`x\ne x^*`)} 时严格成立则为严格全局极小点）。</p>
        <p><strong>定义 1.9</strong>：对邻域 {m(t`N(x^*,\delta)=\{x:\|x-x^*\|<\delta\}`)} 内一切 {m('x')} 有 {m(t`f(x^*)\le f(x)`)}，称 {m(t`x^*`)} 为<strong>局部极小点</strong>。</p>
        <p>全局极小点一定是局部极小点，反之不然。求全局极小点很困难，本课程的方法都是求局部极小点。</p>
        <p><strong>定理 1.6（一阶必要条件）</strong>：{m('f')} 一阶连续可微，{m(t`x^*`)} 是局部极小点，则 {m(t`g(x^*)=0`)}。</p>
        <p><b>证明</b>：取 {m(t`x=x^*-\alpha g(x^*)`)}，{m(t`\alpha>0`)}。由泰勒展开</p>
        {d(t`0\le f(x)-f(x^*)=-\alpha\|g(x^*)\|^2+o(\alpha)\ \Rightarrow\ \|g(x^*)\|^2\le\frac{o(\alpha)}{\alpha}\xrightarrow{\alpha\to0}0`)}
        <p><strong>定理 1.7（二阶必要条件）</strong>：{m('f')} 二阶连续可微，{m(t`x^*`)} 是局部极小点，则 {m(t`g(x^*)=0`)} 且 {m(t`G(x^*)`)} 半正定。</p>
        <p><b>证明</b>：取 {m(t`x=x^*+\alpha d`)}，因 {m(t`g(x^*)=0`)}，{m(t`0\le f(x)-f(x^*)=\frac12\alpha^2d^TG(x^*)d+o(\alpha^2)`)}。两边除以 {m(t`\frac12\alpha^2`)} 再令 {m(t`\alpha\to0`)}，得 {m(t`d^TG(x^*)d\ge0`)}。</p>
        <p><strong>定理 1.8（二阶充分条件）</strong>：{m('f')} 二阶连续可微，{m(t`g(x^*)=0`)} 且 {m(t`G(x^*)`)} 正定，则 {m(t`x^*`)} 是<strong>严格</strong>局部极小点。</p>
        <p><b>证明</b>：{m(t`f(x^*+\alpha d)=f(x^*)+\frac12\alpha^2d^TG(x^*+\theta\alpha d)d`)}，{m(t`\theta\in(0,1)`)}。由 {m('G')} 连续，{m(t`G(x^*)`)} 正定时在 {m(t`x^*`)} 的某邻域内 {m('G')} 都正定，所以 {m(t`f(x^*+\alpha d)>f(x^*)`)}。</p>
        <p><strong>定理 1.9</strong>：{m('f')} 是 {m(t`\mathbb R^n`)} 上一阶连续可微的凸函数，则 {m(t`x^*`)} 是全局极小点 ⇔ {m(t`g(x^*)=0`)}。充分性由定理 1.4(1)：{m(t`f(x)\ge f(x^*)+g(x^*)^T(x-x^*)=f(x^*)`)}。</p>
        <p><b>必要条件与充分条件之间的缺口</b>：{m(t`g=0`)}、{m('G')} 半正定但不正定时，定理 1.7、1.8 都无法下结论（见例题 {m(t`x^4`)} 与 {m(t`x^3`)}）。</p>
      </>,
    },
    {
      id: 'framework',
      title: '1.6 无约束优化的算法框架与下降方向',
      body: <>
        <Key>迭代法的每一步都是“选方向 {m(t`d_k`)}、选步长 {m(t`\alpha_k`)}、走一步 {m(t`x_{k+1}=x_k+\alpha_kd_k`)}”。方向要选<strong>下降方向</strong>，判别方法是 {m(t`g_k^Td_k<0`)}（与负梯度成锐角）。</Key>
        <p><strong>算法 1.1（无约束问题的一般算法框架）</strong>：</p>
        <ol className="method-steps">
          <li>步 0：给定初始参数及初始点 {m(t`x_0`)}，置 {m('k:=0')}；</li>
          <li>步 1：若 {m(t`x_k`)} 满足某种终止准则，停止，{m(t`x_k`)} 作为近似极小点；</li>
          <li>步 2：通过求解 {m(t`x_k`)} 处的某个子问题确定下降方向 {m(t`d_k`)}；</li>
          <li>步 3：通过某种搜索方式确定步长因子 {m(t`\alpha_k`)}，使 {m(t`f(x_k+\alpha_kd_k)<f(x_k)`)}；</li>
          <li>步 4：令 {m(t`x_{k+1}:=x_k+\alpha_kd_k`)}，{m('k:=k+1')}，转步 1。</li>
        </ol>
        <p>{m(t`s_k=\alpha_kd_k`)} 称为第 {m('k')} 次迭代的<strong>位移</strong>。不同的方向和步长组合产生不同的算法（第 2 章讲步长，第 3 章讲方向）。</p>
        <p><strong>定义 1.10</strong>：若存在 {m(t`\bar\alpha>0`)}，使对任意 {m(t`\alpha\in(0,\bar\alpha]`)} 有 {m(t`f(x_k+\alpha d_k)<f(x_k)`)}，称 {m(t`d_k`)} 为 {m(t`x_k`)} 处的<strong>下降方向</strong>。</p>
        <p><strong>引理 1.2</strong>：{m('f')} 一阶连续可微，若 {m(t`\nabla f(x_k)^Td_k<0`)}，则 {m(t`d_k`)} 是下降方向。理由：{m(t`f(x_k+\alpha d_k)=f(x_k)+\alpha\nabla f(x_k)^Td_k+o(\alpha)`)}，{m(t`\alpha`)} 充分小时右边第二项占主导且为负。</p>
        <Note>课件把引理 1.2 写成“充要条件”，并用反证法证明必要性，但必要性那一步只能推出 {m(t`\nabla f(x_k)^Td_k\le0`)}（取极限会丢掉严格不等号）。反例：{m(t`f(x)=x_1^2-x_2^2`)}，{m(t`x_k=0`)}，{m(t`d_k=(0,1)^T`)}，此时 {m(t`\nabla f^Td_k=0`)}，但 {m(t`f(\alpha d_k)=-\alpha^2<0`)}，{m(t`d_k`)} 是下降方向。所以 {m(t`g_k^Td_k<0`)} 只是<strong>充分条件</strong>。</Note>
      </>,
    },
    {
      id: 'convergence',
      title: '1.6 收敛性、收敛速度与终止准则',
      body: <>
        <Key>收敛速度看误差每步缩小多少：线性收敛是“每步乘一个小于 1 的常数”，二阶收敛是“误差平方”，即有效数字每步翻倍。</Key>
        <p><strong>定义 1.11</strong>：只有初始点 {m(t`x_0`)} 充分接近 {m(t`x^*`)} 时 {m(t`\{x_k\}`)} 才收敛，称算法具有<strong>局部收敛性</strong>；对任意初始点都收敛，称算法具有<strong>全局收敛性</strong>。</p>
        <p><strong>定义 1.12</strong>：设 {m(t`x_k\to x^*`)}，且</p>
        {d(t`\lim_{k\to\infty}\frac{\|x_{k+1}-x^*\|}{\|x_k-x^*\|^p}=\theta`)}
        <dl className="distribution-list">
          <div><dt>线性收敛</dt><dd><p>{m('p=1')}，{m(t`0<\theta<1`)}</p></dd></div>
          <div><dt>超线性收敛</dt><dd><p>{m('p=1')}，{m(t`\theta=0`)}</p></dd></div>
          <div><dt>二阶（平方）收敛</dt><dd><p>{m('p=2')}，{m(t`0<\theta<\infty`)}</p></dd></div>
          <div><dt>{m('p')} 阶收敛</dt><dd><p>{m(t`p>1`)}，{m(t`0<\theta<\infty`)}</p></dd></div>
        </dl>
        <p>例如误差序列 {m(t`10^{-1},10^{-2},10^{-3},\ldots`)} 是线性收敛（{m(t`\theta=0.1`)}）；{m(t`10^{-1},10^{-2},10^{-4},10^{-8},\ldots`)} 是二阶收敛。</p>
        <p><b>常用终止准则</b>（{m(t`\varepsilon`)} 为充分小的正数）：</p>
        <ol className="method-steps">
          <li>位移充分小：{m(t`\|x_{k+1}-x_k\|<\varepsilon`)} 或 {m(t`\dfrac{\|x_{k+1}-x_k\|}{\|x_k\|}<\varepsilon`)}；</li>
          <li>目标函数下降充分小：{m(t`|f(x_{k+1})-f(x_k)|<\varepsilon`)} 或 {m(t`\dfrac{|f(x_{k+1})-f(x_k)|}{|f(x_k)|}<\varepsilon`)}；</li>
          <li>梯度充分小：{m(t`\|\nabla f(x_k)\|<\varepsilon`)}（后面各章程序都用这一条）。</li>
        </ol>
      </>,
    },
  ],
  exercises: [
    {
      id: 'matrix-norms',
      title: '练习 · 计算矩阵范数',
      question: <>{d(t`A=\begin{pmatrix}1&2\\0&-2\end{pmatrix}`)}<p>求 {m(t`\|A\|_1`)}、{m(t`\|A\|_\infty`)}、{m(t`\|A\|_F`)} 和 {m(t`\|A\|_2`)}。</p></>,
      solution: <>
        <p>列绝对值和为 {m('1,\\ 4')}，行绝对值和为 {m('3,\\ 2')}：{m(t`\|A\|_1=4`)}，{m(t`\|A\|_\infty=3`)}。元素平方和 {m('1+4+0+4=9')}，{m(t`\|A\|_F=3`)}。</p>
        {d(t`A^TA=\begin{pmatrix}1&2\\2&8\end{pmatrix},\quad \lambda^2-9\lambda+4=0,\quad \lambda_{\max}=\frac{9+\sqrt{65}}2\approx8.531`)}
        <p>{m(t`\|A\|_2=\sqrt{8.531}\approx2.921`)}。可以验证 {m(t`\|A\|_2\le\|A\|_F`)}，这对任何矩阵都成立。</p>
      </>,
    },
    {
      id: 'positive-quadratic',
      title: '练习 · 二次函数的梯度、Hesse 阵与极小点',
      question: <p>对 {m(t`f(x)=x_1^2+x_1x_2+2x_2^2-2x_1-4x_2`)}，写成 {m(t`c^Tx+\frac12x^THx`)} 的形式，求梯度、Hesse 阵并判断全局极小点。</p>,
      solution: <>
        {d(t`H=\begin{pmatrix}2&1\\1&4\end{pmatrix},\quad c=\begin{pmatrix}-2\\-4\end{pmatrix},\quad g(x)=c+Hx=\begin{pmatrix}2x_1+x_2-2\\x_1+4x_2-4\end{pmatrix}`)}
        <p>顺序主子式 {m('2>0')}，{m(t`\det H=7>0`)}，{m('H')} 正定，{m('f')} 严格凸（定理 1.5）。由定理 1.9，驻点就是全局极小点：</p>
        {d(t`g(x)=0\ \Rightarrow\ x^*=-H^{-1}c=\Big(\frac47,\ \frac67\Big)^T`)}
        <p>注意 {m(t`x_1x_2`)} 项在 {m('H')} 中贡献两个非对角元 1（不是 1/2）：{m(t`\frac12(x_1,x_2)H(x_1,x_2)^T`)} 的交叉项是 {m(t`\frac12\cdot2\cdot1\cdot x_1x_2`)}。</p>
      </>,
    },
    {
      id: 'degenerate-stationary-point',
      title: '练习 · 二阶条件无法判定的驻点',
      question: <p>比较 {m('f(x)=x^4')} 与 {m('h(x)=x^3')} 在原点是否为极小点，并说明定理 1.7、1.8 为什么不能直接判断。</p>,
      solution: <>
        <p>两者在原点都有一阶导数 0、二阶导数 0：满足二阶必要条件（{m(t`0\ge0`)}），但不满足二阶充分条件（{m('0')} 不正定），两个定理都给不出结论。</p>
        <p>直接看定义：{m(t`x^4>0`)} 对一切 {m(t`x\ne0`)}，原点是严格全局极小点；{m(t`x^3`)} 在原点两侧变号，原点不是极小点。</p>
      </>,
    },
    {
      id: 'descent-direction',
      title: '练习 · 判断下降方向',
      question: <>
        {d(t`f(x)=100(x_1^2-x_2)^2+(x_1-1)^2`)}
        <p>在 {m(t`x_k=(-1,1)^T`)} 处，{m(t`d_1=(1,-2)^T`)}、{m(t`d_2=(0,1)^T`)}、{m(t`d_3=(-1,0)^T`)} 中哪些是下降方向？</p>
      </>,
      solution: <>
        {d(t`g(x)=\begin{pmatrix}400x_1(x_1^2-x_2)+2(x_1-1)\\-200(x_1^2-x_2)\end{pmatrix},\qquad g_k=\begin{pmatrix}-4\\0\end{pmatrix}`)}
        <p>{m(t`g_k^Td_1=-4<0`)}，{m(t`d_1`)} 是下降方向；{m(t`g_k^Td_3=4>0`)}，{m(t`d_3`)} 是上升方向。</p>
        <p>{m(t`g_k^Td_2=0`)}，引理 1.2 无法判断，要直接计算：{m(t`f(x_k+\alpha d_2)=100(1-1-\alpha)^2+4=4+100\alpha^2>4`)}，所以 {m(t`d_2`)} 不是下降方向。这个例子和“注意”里的反例对照：{m(t`g_k^Td_k=0`)} 时方向可能下降也可能不下降。</p>
      </>,
    },
  ],
};
