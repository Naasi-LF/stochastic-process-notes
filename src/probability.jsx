import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const probability = {
  topics: [
    {
      id: 'probability-space',
      title: '1.1 样本空间、σ-代数与概率空间',
      body: <>
        <Key>概率空间 {m(t`(\Omega,\mathcal F,P)`)} 是三件套：{m(t`\Omega`)} 是所有可能结果，{m(t`\mathcal F`)} 是“允许谈论概率的事件”的集合，{m('P')} 给每个事件一个 0 到 1 之间的数。σ-代数的三条规则保证对事件做补、可列并、可列交之后仍然是事件。</Key>
        <p><b>基本概念</b>：随机试验的结果可重复、可预见（知道有哪些可能）、不确定（不知道哪个发生）。所有可能结果的集合叫<strong>样本空间</strong> {m(t`\Omega`)}，其中的元素叫<strong>样本点</strong> {m('e')}；只含一个样本点的事件叫<strong>基本事件</strong>；{m(t`\Omega`)} 的子集叫<strong>事件</strong>。{m(t`\Omega`)} 本身是必然事件，{m(t`\varnothing`)} 是不可能事件。</p>
        <p>例：观察某站候车人数，{m(t`\Omega=\{0,1,2,\ldots\}`)}。{m(t`A=\{\text{至少 10 人}\}=\{10,11,\ldots\}`)} 是随机事件；{m(t`\{\text{至少 0 人}\}=\Omega`)} 是必然事件；{m(t`\{\text{有 1.5 人}\}=\varnothing`)} 是不可能事件。</p>
        <p><strong>定义 1.1（σ-代数 / 事件域）</strong>：{m(t`\Omega`)} 的某些子集组成的集合族 {m(t`\mathcal F`)} 若满足</p>
        <ol className="method-steps">
          <li>{m(t`\Omega\in\mathcal F`)}；</li>
          <li>若 {m(t`A\in\mathcal F`)}，则 {m(t`\Omega\setminus A\in\mathcal F`)}（对立事件）；</li>
          <li>若 {m(t`A_i\in\mathcal F`)}，{m(t`i=1,2,\ldots`)}，则 {m(t`\bigcup_{i=1}^\infty A_i\in\mathcal F`)}（可列并），</li>
        </ol>
        <p>则称 {m(t`\mathcal F`)} 为 <strong>σ-代数</strong>，{m(t`(\Omega,\mathcal F)`)} 为<strong>可测空间</strong>。由这三条可推出：{m(t`\varnothing\in\mathcal F`)}；{m(t`A,B\in\mathcal F\Rightarrow A\setminus B\in\mathcal F`)}；有限并、有限交、可列交都还在 {m(t`\mathcal F`)} 中。</p>
        <p><b>怎样快速写出一个 σ-代数</b>：把 {m(t`\Omega`)} 分成几块互不相交的“原子”，所有原子的并组合（含空集）就是一个 σ-代数。原子有 {m('k')} 块，σ-代数就有 {m(t`2^k`)} 个元素。</p>
        <ul className="method-steps">
          <li>掷骰子：原子 {m(t`\{e_1,e_2,e_3\},\{e_4,e_5,e_6\}`)}，得 {m(t`\{\varnothing,\{e_1,e_2,e_3\},\{e_4,e_5,e_6\},\Omega\}`)}；最小的是 {m(t`\{\varnothing,\Omega\}`)}，最大的是 {m(t`\Omega`)} 的全部子集。</li>
          <li>掷两次硬币，{m(t`\Omega=\{\text{正正, 正反, 反正, 反反}\}`)}：原子 {m(t`\{\text{正正}\},\{\text{正反}\},\{\text{反正, 反反}\}`)} 生成 8 个元素的 σ-代数；四个单点作原子则生成全部 16 个子集。</li>
        </ul>
        <p><strong>定义 1.2（概率空间）</strong>：设 {m(t`(\Omega,\mathcal F)`)} 为可测空间，映射 {m(t`P:\mathcal F\to\mathbb R`)} 满足</p>
        <ol className="method-steps">
          <li>对任意 {m(t`A\in\mathcal F`)}，{m(t`0\le P(A)\le1`)}；</li>
          <li>{m(t`P(\Omega)=1`)}；</li>
          <li>（可列可加性）若 {m(t`A_i`)} 两两不相容，则 {m(t`P\big(\bigcup_{i=1}^\infty A_i\big)=\sum_{i=1}^\infty P(A_i)`)}，</li>
        </ol>
        <p>则称 {m('P')} 为概率，{m(t`(\Omega,\mathcal F,P)`)} 为<strong>概率空间</strong>。由此可推出：</p>
        <ul className="method-steps">
          <li>{m(t`P(\varnothing)=0`)}；</li>
          <li>若 {m(t`A\subset B`)}，则 {m(t`P(B\setminus A)=P(B)-P(A)`)}；</li>
          <li><b>连续性</b>：{m(t`A_1\subset A_2\subset\cdots`)} 时 {m(t`\lim P(A_n)=P\big(\bigcup_nA_n\big)`)}；{m(t`A_1\supset A_2\supset\cdots`)} 时 {m(t`\lim P(A_n)=P\big(\bigcap_nA_n\big)`)}。</li>
        </ul>
      </>,
    },
    {
      id: 'conditional-independence',
      title: '1.1 乘法公式、全概率公式与独立性',
      body: <>
        <Key>全概率公式就是“按第一步的情况分类讨论”：把样本空间切成完备事件族 {m(t`A_1,A_2,\ldots`)}，在每一块里算条件概率，再按每块的概率加权求和。</Key>
        {d(t`\begin{gathered}
          \text{乘法公式：}P(AB)=P(B\mid A)P(A)\\
          \text{全概率公式：}P(B)=\sum_iP(BA_i)=\sum_iP(B\mid A_i)P(A_i)
        \end{gathered}`)}
        <p>其中 {m(t`A_1,A_2,\ldots`)} 是<strong>完备事件族</strong>：两两不相容，并起来是 {m(t`\Omega`)}。</p>
        <p><b>独立事件族</b>：设 {m(t`\mathcal F_1\subset\mathcal F`)}，若对其中任意有限个事件 {m(t`A_1,\ldots,A_n`)}（{m(t`n\ge2`)}）都有</p>
        {d(t`P\Big(\bigcap_{i=1}^nA_i\Big)=\prod_{i=1}^nP(A_i)`)}
        <p>则称 {m(t`\mathcal F_1`)} 中的事件相互独立。两个事件：{m('P(AB)=P(A)P(B)')}。三个事件 {m('A,B,C')} 相互独立要四个等式<strong>同时</strong>成立：</p>
        {d(t`P(AB)=P(A)P(B),\quad P(AC)=P(A)P(C),\quad P(BC)=P(B)P(C),\quad P(ABC)=P(A)P(B)P(C)`)}
        <Note>只满足前三个（两两独立）不能推出相互独立，第四个必须单独验证。</Note>
      </>,
    },
    {
      id: 'random-variable',
      title: '1.2 随机变量与分布函数',
      body: <>
        <Key>随机变量就是把每个试验结果 {m('e')} 映成一个实数的函数，要求 {m(t`\{X\le x\}`)} 都是事件（这样才有概率可言）。分布函数 {m(t`F(x)=P\{X\le x\}`)} 由三条性质完全刻画。</Key>
        <p><strong>定义 1.4</strong>：设 {m(t`(\Omega,\mathcal F,P)`)} 为概率空间，函数 {m(t`X:\Omega\to\mathbb R`)} 若对任意实数 {m('x')} 满足 {m(t`\{e:X(e)\le x\}\in\mathcal F`)}，则称 {m('X')} 是 {m(t`\mathcal F`)} 上的<strong>随机变量</strong>。称</p>
        {d(t`F(x)=P\{e:X(e)\le x\},\quad x\in\mathbb R`)}
        <p>为 {m('X')} 的<strong>分布函数</strong>。</p>
        <p><b>分布函数的性质</b>（这三条完全刻画了分布函数）：</p>
        <ol className="method-steps">
          <li>单调不减：{m(t`x_1<x_2\Rightarrow F(x_1)\le F(x_2)`)}；</li>
          <li>{m(t`F(-\infty)=\lim_{x\to-\infty}F(x)=0`)}，{m(t`F(+\infty)=\lim_{x\to+\infty}F(x)=1`)}；</li>
          <li>右连续：{m(t`F(x+0)=F(x)`)}。</li>
        </ol>
        <p><b>离散型</b>：用分布律 {m(t`P(X=x_k)=p_k`)} 描述，{m(t`F(x)=\sum_{x_k\le x}p_k`)}，图像是右连续的阶梯函数。</p>
        <p><b>连续型</b>：用概率密度 {m('f(x)')} 描述，{m(t`F(x)=\int_{-\infty}^xf(t)\,dt`)}。</p>
      </>,
    },
    {
      id: 'discrete-distributions',
      title: '1.2 常见离散型分布',
      body: <>
        <Key>二项分布数“{m('n')} 次中成功几次”，几何分布数“第几次第一次成功”，负二项分布数“第几次第 {m('k')} 次成功”，泊松分布是稀有事件计数（泊松过程的基础）。</Key>
        <dl className="distribution-list">
          <div><dt>0-1 分布</dt><dd><p>{m(t`P(X=1)=p,\ P(X=0)=q`)}，{m('p+q=1')}</p><p>期望 {m('p')}，方差 {m('pq')}</p></dd></div>
          <div><dt>二项分布 {m('B(n,p)')}</dt><dd><p>{m(t`P(X=k)=C_n^kp^kq^{n-k}`)}，{m(t`k=0,1,\ldots,n`)}</p><p>期望 {m('np')}，方差 {m('npq')}</p></dd></div>
          <div><dt>泊松分布 {m(t`P(\lambda)`)}</dt><dd><p>{m(t`P(X=k)=\dfrac{\lambda^k}{k!}e^{-\lambda}`)}，{m(t`k=0,1,\ldots`)}</p><p>期望 {m(t`\lambda`)}，方差 {m(t`\lambda`)}</p></dd></div>
          <div><dt>几何分布</dt><dd><p>{m(t`P(X=k)=pq^{k-1}`)}，{m(t`k=1,2,\ldots`)}</p><p>期望 {m('1/p')}，方差 {m('q/p^2')}</p></dd></div>
          <div><dt>负二项分布</dt><dd><p>{m(t`P(X=j)=C_{j-1}^{k-1}p^kq^{j-k}`)}，{m(t`j=k,k+1,\ldots`)}</p><p>期望 {m('k/p')}，方差 {m('kq/p^2')}</p></dd></div>
          <div><dt>离散均匀分布</dt><dd><p>{m(t`P\big(X=a+i\tfrac{b-a}{n}\big)=\dfrac1{n+1}`)}，{m(t`i=0,1,\ldots,n`)}</p><p>期望 {m(t`\frac{a+b}2`)}，方差 {m(t`\frac{(n+2)(b-a)^2}{12n}`)}</p></dd></div>
        </dl>
        <Note>课件的表格中有两处笔误：几何分布写成了 {m(t`k=0,1,\ldots`)}，但 {m(t`pq^{k-1}`)} 在 {m('k=0')} 时没有意义，期望 {m('1/p')} 也对应 {m(t`k\ge1`)}；负二项分布的指数写成了 {m(t`q^{n-k}`)}，应为 {m(t`q^{j-k}`)}（前 {m('j-1')} 次中恰有 {m('k-1')} 次成功、第 {m('j')} 次成功，失败共 {m('j-k')} 次）。</Note>
      </>,
    },
    {
      id: 'continuous-distributions',
      title: '1.2 常见连续型分布',
      body: <>
        <Key>随机过程里最常用的是指数分布（等待时间、无记忆性）和正态分布（维纳过程、正态过程）。伽玛分布是若干个独立指数变量之和（泊松过程的到达时刻）。</Key>
        <p>下表中 {m('u(x)')} 是单位阶跃函数（{m('x>0')} 时为 1，否则为 0）。</p>
        <dl className="distribution-list">
          <div><dt>均匀分布 {m('U(a,b)')}</dt><dd><p>{m(t`f(x)=\dfrac1{b-a}`)}，{m('a<x<b')}</p><p>期望 {m(t`\frac{a+b}2`)}，方差 {m(t`\frac{(b-a)^2}{12}`)}</p></dd></div>
          <div><dt>正态分布 {m(t`N(a,\sigma^2)`)}</dt><dd><p>{m(t`f(x)=\dfrac1{\sqrt{2\pi}\sigma}e^{-(x-a)^2/(2\sigma^2)}`)}</p><p>期望 {m('a')}，方差 {m(t`\sigma^2`)}</p></dd></div>
          <div><dt>指数分布</dt><dd><p>{m(t`f(x)=\lambda e^{-\lambda x}u(x)`)}，{m(t`\lambda>0`)}</p><p>期望 {m(t`1/\lambda`)}，方差 {m(t`1/\lambda^2`)}</p></dd></div>
          <div><dt>瑞利分布</dt><dd><p>{m(t`f(x)=\dfrac{x}{\sigma^2}\exp\Big(-\dfrac{x^2}{2\sigma^2}\Big)u(x)`)}</p><p>期望 {m(t`\sqrt{\pi/2}\,\sigma`)}，方差 {m(t`(2-\pi/2)\sigma^2`)}</p></dd></div>
          <div><dt>Γ 分布</dt><dd><p>{m(t`f(x)=\dfrac{x^{\alpha-1}}{\beta^\alpha\Gamma(\alpha)}\exp\Big(-\dfrac x\beta\Big)u(x)`)}，{m(t`\alpha,\beta>0`)}</p><p>期望 {m(t`\alpha\beta`)}，方差 {m(t`\alpha\beta^2`)}</p></dd></div>
          <div><dt>{m(t`\chi^2`)} 分布</dt><dd><p>{m(t`f(x)=\dfrac{x^{N/2-1}}{2^{N/2}\Gamma(N/2)}\exp\Big(-\dfrac x2\Big)u(x)`)}</p><p>期望 {m('N')}，方差 {m('2N')}</p></dd></div>
          <div><dt>β 分布</dt><dd><p>{m(t`f(x)=\dfrac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}x^{\alpha-1}(1-x)^{\beta-1}`)}，{m('0<x<1')}</p><p>期望 {m(t`\frac{\alpha}{\alpha+\beta}`)}，方差 {m(t`\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}`)}</p></dd></div>
        </dl>
        <p>{m(t`\chi^2(N)`)} 就是 {m(t`\alpha=N/2,\ \beta=2`)} 的 Γ 分布；指数分布就是 {m(t`\alpha=1,\ \beta=1/\lambda`)} 的 Γ 分布。</p>
      </>,
    },
    {
      id: 'random-vectors',
      title: '1.2 n 维随机变量：联合分布与边缘分布',
      body: <>
        <Key>联合分布描述几个随机变量“一起”怎么取值。边缘分布就是把不关心的变量“积掉/加掉”：分布函数里让它取 {m(t`+\infty`)}，分布律里对它求和，密度里对它积分。</Key>
        <p><strong>定义 1.5</strong>：{m(t`X=(X_1,\ldots,X_n)`)} 是 {m(t`\Omega`)} 上取值于 {m(t`\mathbb R^n`)} 的向量函数，若对任意 {m(t`(x_1,\ldots,x_n)\in\mathbb R^n`)}，{m(t`\{X_1\le x_1,\ldots,X_n\le x_n\}\in\mathcal F`)}，则称 {m('X')} 为 <strong>{m('n')} 维随机变量</strong>，</p>
        {d(t`F(x_1,\ldots,x_n)=P\{X_1\le x_1,\ldots,X_n\le x_n\}`)}
        <p>为其<strong>联合分布函数</strong>。它的性质：</p>
        <ol className="method-steps">
          <li>对每个变元单调不减；</li>
          <li>对每个变元右连续；</li>
          <li>落入任意长方体的概率非负。{m('n=2')} 时：{m(t`F(b_1,b_2)-F(a_1,b_2)-F(b_1,a_2)+F(a_1,a_2)\ge0`)}（这正是 {m(t`P\{a_1<X_1\le b_1,a_2<X_2\le b_2\}`)}）；一般地，把 {m(t`F(b_1,\ldots,b_n)`)} 中若干个 {m(t`b_i`)} 换成 {m(t`a_i`)}，换了几个，前面就乘 {m(t`(-1)^{\text{个数}}`)}，全部加起来 {m(t`\ge0`)}；</li>
          <li>任一 {m(t`x_i\to-\infty`)} 时 {m(t`F\to0`)}；全部 {m(t`x_i\to+\infty`)} 时 {m(t`F\to1`)}。</li>
        </ol>
        <p>第 3 条不能由前两条推出，这是多维与一维的不同之处。</p>
        <p><b>离散型</b>：联合分布律 {m(t`P(X_1=x_1,\ldots,X_n=x_n)=p_{x_1\cdots x_n}`)}，{m(t`F(y_1,\ldots,y_n)=\sum_{x_i\le y_i}p_{x_1\cdots x_n}`)}。二维时常写成表格 {m(t`p_{ij}=P\{X=x_i,Y=y_j\}`)}。</p>
        <p><b>连续型</b>：联合概率密度 {m(t`f(x_1,\ldots,x_n)\ge0`)}，{m(t`F(y_1,\ldots,y_n)=\int_{-\infty}^{y_1}\!\!\cdots\int_{-\infty}^{y_n}f\,dx_1\cdots dx_n`)}。</p>
        <p><b>边缘分布</b>（以二维为例）：</p>
        {d(t`\begin{gathered}
          F_X(x)=F(x,+\infty),\qquad F_Y(y)=F(+\infty,y)\\
          p_{i\cdot}=P\{X=x_i\}=\sum_jp_{ij},\qquad p_{\cdot j}=P\{Y=y_j\}=\sum_ip_{ij}\\
          f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,dy,\qquad f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,dx
        \end{gathered}`)}
      </>,
    },
    {
      id: 'independence',
      title: '1.2 随机变量的独立性',
      body: <>
        <Key>独立 ⇔ 联合 = 边缘之积。离散型看每个格子 {m(t`p_{ij}=p_{i\cdot}p_{\cdot j}`)}，<strong>有一个格子不成立就不独立</strong>；连续型看 {m(t`f(x,y)=f_X(x)f_Y(y)`)}。</Key>
        <p><strong>定义 1.6</strong>：设 {m(t`\{X_t,t\in T\}`)} 是一族随机变量，若对任意 {m(t`n\ge2`)}、{m(t`t_1,\ldots,t_n\in T`)} 及 {m(t`x_1,\ldots,x_n\in\mathbb R`)}，</p>
        {d(t`P(X_{t_1}\le x_1,\ldots,X_{t_n}\le x_n)=\prod_{i=1}^nP(X_{t_i}\le x_i)`)}
        <p>则称 {m(t`\{X_t,t\in T\}`)} 是<strong>独立</strong>的。等价形式：</p>
        <ul className="method-steps">
          <li>离散型：{m(t`P(X_{t_1}=x_1,\ldots,X_{t_n}=x_n)=\prod_iP(X_{t_i}=x_i)`)} 对一切可能值成立；二维即 {m(t`p_{ij}=p_{i\cdot}\,p_{\cdot j}`)}。</li>
          <li>连续型：{m(t`f_{t_1,\ldots,t_n}(x_1,\ldots,x_n)=\prod_if_{t_i}(x_i)`)}。</li>
          <li>若 {m('X,Y')} 独立，则 {m('h(X)')} 与 {m('g(Y)')} 也独立。</li>
        </ul>
        <p><b>快速判断法</b>：若联合密度可以写成 {m(t`f(x,y)=g(x)h(y)`)}，且取正值的区域是<strong>矩形</strong> {m(t`a<x<b,\ c<y<d`)}（端点可为无穷），则 {m('X,Y')} 独立。</p>
        <Note>“矩形区域”这个条件不能省。例如 {m(t`f(x,y)=8xy`)}，{m('0<x<y<1')}：形式上是 {m('g(x)h(y)')}，但区域是三角形，{m('X')} 的取值会限制 {m('Y')}，所以不独立。</Note>
      </>,
    },
    {
      id: 'moments',
      title: '1.3 数学期望、方差、协方差与相关系数',
      body: <>
        <Key>期望是加权平均；方差衡量偏离均值的程度；协方差和相关系数衡量两个变量的<strong>线性</strong>相关程度。最常用的两个计算式：{m(t`DX=EX^2-(EX)^2`)}，{m(t`B_{XY}=E(XY)-EX\,EY`)}。</Key>
        <p><strong>定义 1.7</strong>：若 {m(t`\int|x|\,dF(x)<\infty`)}，称 {m(t`EX=\int_{-\infty}^{+\infty}x\,dF(x)`)} 为 {m('X')} 的<strong>数学期望</strong>。离散型 {m(t`EX=\sum_kx_kp_k`)}；连续型 {m(t`EX=\int xf(x)\,dx`)}。</p>
        <p><b>随机变量函数的期望</b>：{m(t`Eg(X)=\int g(x)\,dF(x)`)}，离散型 {m(t`\sum_kg(x_k)p_k`)}，连续型 {m(t`\int g(x)f(x)\,dx`)}——不必先求 {m('g(X)')} 的分布。多维同理：{m(t`Eg(X_1,\ldots,X_n)=\int g\,dF(x_1,\ldots,x_n)`)}。</p>
        <dl className="distribution-list">
          <div><dt>方差（定义 1.8）</dt><dd><p>{m(t`DX=E[(X-EX)^2]=EX^2-(EX)^2`)}</p></dd></div>
          <div><dt>协方差（定义 1.9）</dt><dd><p>{m(t`B_{XY}=E[(X-EX)(Y-EY)]=E(XY)-EX\,EY`)}</p></dd></div>
          <div><dt>相关系数</dt><dd><p>{m(t`\rho_{XY}=\dfrac{B_{XY}}{\sqrt{DX}\sqrt{DY}}`)}，{m(t`\rho_{XY}=0`)} 称 {m('X,Y')} <strong>不相关</strong></p></dd></div>
        </dl>
        <p><b>性质</b>：</p>
        <ol className="method-steps">
          <li>{m(t`E(aX+bY)=aEX+bEY`)}（总成立，后面经常用）；</li>
          <li>若 {m('X,Y')} 独立，则 {m(t`E(XY)=EX\cdot EY`)}；</li>
          <li>若 {m('X,Y')} 独立，则 {m(t`D(aX+bY)=a^2DX+b^2DY`)}（一般地多一项 {m(t`2ab\,B_{XY}`)}，所以只要不相关就够了）；</li>
          <li>Schwarz 不等式：{m(t`(E|XY|)^2\le EX^2\cdot EY^2`)}，由此可得 {m(t`|\rho_{XY}|\le1`)}。</li>
        </ol>
        <Note>独立 ⇒ 不相关，反之不成立：不相关只说明没有线性关系。唯一的例外是联合正态的情形，此时两者等价（见 1.5）。</Note>
      </>,
    },
    {
      id: 'characteristic-function',
      title: '1.4 特征函数',
      body: <>
        <Key>特征函数 {m(t`g(t)=Ee^{itX}`)} 对任何随机变量都存在，并且唯一确定分布。它最大的用处有两个：求导得各阶矩；<strong>独立和的特征函数 = 特征函数之积</strong>。</Key>
        <p><strong>定义 1.10</strong>：设 {m('X')} 的分布函数为 {m('F(x)')}，称</p>
        {d(t`g(t)=Ee^{itX}=\int_{-\infty}^{+\infty}e^{itx}\,dF(x),\quad -\infty<t<+\infty`)}
        <p>为 {m('X')} 的<strong>特征函数</strong>。离散型 {m(t`g(t)=\sum_ke^{itx_k}p_k`)}；连续型 {m(t`g(t)=\int e^{itx}f(x)\,dx`)}。</p>
        <p><b>性质</b>：</p>
        <ol className="method-steps">
          <li>{m(t`g(0)=1`)}，{m(t`|g(t)|\le1`)}，{m(t`g(-t)=\overline{g(t)}`)}；</li>
          <li>{m('g(t)')} 在 {m(t`(-\infty,+\infty)`)} 上一致连续；</li>
          <li>若 {m(t`EX^n`)} 存在，则 {m(t`g^{(k)}(0)=i^kEX^k`)}（{m(t`k\le n`)}）。特别地 {m(t`EX=\dfrac{g'(0)}{i}`)}，{m(t`EX^2=-g''(0)`)}，{m(t`DX=-g''(0)-\Big(\dfrac{g'(0)}{i}\Big)^2`)}；</li>
          <li>{m('g(t)')} 是非负定函数；</li>
          <li>若 {m(t`X_1,\ldots,X_n`)} 相互独立，则 {m(t`X_1+\cdots+X_n`)} 的特征函数为 {m(t`g_1(t)g_2(t)\cdots g_n(t)`)}；</li>
          <li>（惟一性）分布函数由特征函数唯一确定。</li>
        </ol>
        <p><b>反演公式</b>：若 {m('X')} 为连续型且 {m(t`g(u)`)} 绝对可积，则</p>
        {d(t`f(x)=\frac1{2\pi}\int_{-\infty}^{+\infty}e^{-iux}g(u)\,du`)}
        <p>即特征函数与密度是一对（差一个符号的）傅里叶变换。</p>
        <p><b>常用变换</b>：{m(t`Y=aX+b`)} 时，{m(t`g_Y(t)=e^{itb}g_X(at)`)}（见例题）。</p>
        <p><strong>定义 1.11</strong>：{m('n')} 维随机变量的特征函数 {m(t`g(t_1,\ldots,t_n)=E\exp\big\{i\sum_{k=1}^nt_kX_k\big\}`)}。</p>
      </>,
    },
    {
      id: 'generating-functions',
      title: '1.4 矩母函数与（概率）母函数',
      body: <>
        <Key>母函数 {m(t`P(s)=Es^X`)} 只用于取非负整数值的随机变量，它把分布律“打包”成一个幂级数：系数就是概率，{m(t`s=1`)} 处求导就是矩。</Key>
        <p><strong>定义 1.12（矩母函数）</strong>：{m(t`m(t)=Ee^{tX}=\int e^{tx}\,dF(x)`)}。有 {m(t`m^{(k)}(0)=EX^k`)}，且 {m(t`m(it)=g(t)`)}。注意矩母函数不一定存在（例如柯西分布）。</p>
        <p><b>母函数</b>：设 {m('X')} 取非负整数值，{m(t`P\{X=k\}=p_k`)}，称</p>
        {d(t`P(s)=E(s^X)=\sum_{k=0}^\infty p_ks^k`)}
        <p>为 {m('X')} 的<strong>母函数</strong>。性质：</p>
        <ol className="method-steps">
          <li>分布律由母函数唯一确定：{m(t`p_k=\dfrac{P^{(k)}(0)}{k!}`)}。理由：对 {m(t`P(s)=\sum p_ks^k`)} 逐项求 {m('k')} 阶导，次数低于 {m('k')} 的项消失，次数高于 {m('k')} 的项在 {m('s=0')} 处为 0，只剩 {m(t`k!\,p_k`)}。</li>
          <li>{m(t`EX=P'(1)`)}，{m(t`DX=P''(1)+P'(1)-[P'(1)]^2`)}。理由：{m(t`P'(1)=\sum kp_k=EX`)}，{m(t`P''(1)=\sum k(k-1)p_k=EX^2-EX`)}，再代入 {m(t`DX=EX^2-(EX)^2`)}。</li>
          <li>独立随机变量之和的母函数等于母函数之积。</li>
          <li><b>随机和</b>：{m(t`X_1,X_2,\ldots`)} 独立同分布、取非负整数值，{m('N')} 取非负整数值且与 {m(t`X_k`)} 独立，{m(t`Y=\sum_{k=1}^NX_k`)}，则 {m('Y')} 的母函数为 {m(t`H(s)=G(P(s))`)}，{m(t`EY=EN\cdot EX_1`)}，其中 {m('G,P')} 分别是 {m(t`N,X_1`)} 的母函数。</li>
        </ol>
        <p><b>性质 3 的证明（卷积）</b>：{m('X,Y')} 独立，分布律 {m(t`p_k,q_k`)}，则 {m('Z=X+Y')} 的分布律 {m(t`c_r=\sum_{k=0}^rp_kq_{r-k}`)}，于是</p>
        {d(t`P_X(s)P_Y(s)=\sum_{k,l\ge0}p_kq_ls^{k+l}=\sum_{r=0}^\infty\Big(\sum_{k=0}^rp_kq_{r-k}\Big)s^r=\sum_rc_rs^r=P_Z(s)`)}
        <p><b>性质 4 的证明</b>：按 {m('N')} 的取值用全概率公式，{m('N=l')} 时 {m('Y')} 是 {m('l')} 个独立变量之和，母函数为 {m(t`[P(s)]^l`)}：</p>
        {d(t`H(s)=\sum_{l=0}^\infty P\{N=l\}\,E\big[s^{X_1+\cdots+X_l}\big]=\sum_{l=0}^\infty P\{N=l\}[P(s)]^l=G(P(s))`)}
        <p>求导并用 {m('P(1)=1')}：{m(t`EY=H'(1)=G'(P(1))P'(1)=G'(1)P'(1)=EN\cdot EX_1`)}。</p>
      </>,
    },
    {
      id: 'transform-table',
      title: '1.4 常见分布的特征函数与母函数速查',
      body: <>
        <Key>记住几个基本的就够了，其余可由“线性变换”和“独立和 = 乘积”推出。例如二项分布 = {m('n')} 个独立 0-1 分布之和，所以特征函数是 {m(t`(q+pe^{it})^n`)}。</Key>
        <dl className="distribution-list">
          <div><dt>0-1 分布</dt><dd><p>特征函数 {m(t`q+pe^{it}`)}</p><p>母函数 {m('q+ps')}</p></dd></div>
          <div><dt>二项分布</dt><dd><p>特征函数 {m(t`(q+pe^{it})^n`)}</p><p>母函数 {m('(q+ps)^n')}</p></dd></div>
          <div><dt>泊松分布</dt><dd><p>特征函数 {m(t`e^{\lambda(e^{it}-1)}`)}</p><p>母函数 {m(t`e^{\lambda(s-1)}`)}</p></dd></div>
          <div><dt>几何分布</dt><dd><p>特征函数 {m(t`\dfrac{pe^{it}}{1-qe^{it}}`)}</p><p>母函数 {m(t`\dfrac{ps}{1-qs}`)}</p></dd></div>
          <div><dt>均匀分布</dt><dd><p>特征函数 {m(t`\dfrac{e^{ibt}-e^{iat}}{i(b-a)t}`)}</p><p>矩母函数 {m(t`\dfrac{e^{bt}-e^{at}}{(b-a)t}`)}</p></dd></div>
          <div><dt>正态 {m(t`N(\mu,\sigma^2)`)}</dt><dd><p>特征函数 {m(t`e^{i\mu t-\frac12\sigma^2t^2}`)}</p><p>矩母函数 {m(t`e^{\mu t+\frac12\sigma^2t^2}`)}</p></dd></div>
          <div><dt>指数分布</dt><dd><p>特征函数 {m(t`\dfrac{\lambda}{\lambda-it}`)}</p><p>矩母函数 {m(t`\dfrac{\lambda}{\lambda-t}`)}（{m(t`t<\lambda`)}）</p></dd></div>
        </dl>
      </>,
    },
    {
      id: 'multivariate-normal',
      title: '1.5 n 维正态分布',
      body: <>
        <Key>{m('n')} 维正态分布由均值向量 {m(t`\mu`)} 和协方差矩阵 {m(t`\Sigma`)} 完全决定。三条要记住：对正态向量，<strong>不相关 ⇔ 独立</strong>；任意线性组合都是一维正态；线性变换后仍是正态。</Key>
        <p>若 {m(t`X=(X_1,\ldots,X_n)`)} 的联合密度为</p>
        {d(t`f(x)=\frac1{(2\pi)^{n/2}|\Sigma|^{1/2}}\exp\Big\{-\frac12(x-\mu)\Sigma^{-1}(x-\mu)^T\Big\}`)}
        <p>其中 {m(t`\mu=(\mu_1,\ldots,\mu_n)`)} 是均值向量，{m(t`\Sigma=(\sigma_{ij})_{n\times n}`)} 是对称正定的协方差矩阵，则称 {m(t`X\sim N(\mu,\Sigma)`)}。特征函数为</p>
        {d(t`g(t_1,\ldots,t_n)=\exp\Big\{i\mu t^T-\frac12t\Sigma t^T\Big\},\quad t=(t_1,\ldots,t_n)`)}
        <p><b>二维正态</b>：{m(t`X_1\sim N(\mu_1,\sigma_1^2)`)}，{m(t`X_2\sim N(\mu_2,\sigma_2^2)`)}，相关系数 {m(t`\rho`)}，</p>
        {d(t`\Sigma=\begin{pmatrix}\sigma_1^2&\rho\sigma_1\sigma_2\\\rho\sigma_1\sigma_2&\sigma_2^2\end{pmatrix},\qquad |\Sigma|=(1-\rho^2)\sigma_1^2\sigma_2^2`)}
        {d(t`f(x_1,x_2)=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\exp\Big\{-\frac{1}{2(1-\rho^2)}\Big[\frac{(x_1-\mu_1)^2}{\sigma_1^2}-2\rho\frac{(x_1-\mu_1)(x_2-\mu_2)}{\sigma_1\sigma_2}+\frac{(x_2-\mu_2)^2}{\sigma_2^2}\Big]\Big\}`)}
        <p>{m(t`\rho=0`)} 时，方括号里的交叉项消失，密度分解成两个一维正态密度之积，所以 {m(t`X_1,X_2`)} 独立。一般地：</p>
        <ol className="method-steps">
          <li>若 {m(t`(X_1,\ldots,X_n)`)} 服从 {m('n')} 维正态分布，则“相互独立”与“两两不相关”等价；</li>
          <li>每个分量 {m(t`X_i`)} 都是正态变量；反之，若各 {m(t`X_i`)} 都是正态<strong>且相互独立</strong>，则 {m(t`(X_1,\ldots,X_n)`)} 是 {m('n')} 维正态；</li>
          <li>{m(t`(X_1,\ldots,X_n)`)} 服从 {m('n')} 维正态 ⇔ 任意不全为零的 {m(t`l_1,\ldots,l_n`)}，{m(t`l_1X_1+\cdots+l_nX_n`)} 服从一维正态；</li>
          <li>（线性变换不变性）{m(t`X\sim N(\mu,\Sigma)`)}，{m(t`Y=XA+b`)}，若 {m(t`A^T\Sigma A`)} 正定，则 {m(t`Y\sim N(\mu A+b,\ A^T\Sigma A)`)}。一维特例：{m(t`Y=aX+b\sim N(a\mu+b,a^2\sigma^2)`)}。</li>
        </ol>
        <Note>第 2 条的“相互独立”不能省：每个分量都是正态，联合分布不一定是正态。这也是为什么“不相关 ⇔ 独立”必须先有“联合正态”这个前提。</Note>
      </>,
    },
    {
      id: 'conditional-expectation',
      title: '1.6 条件期望',
      body: <>
        <Key>条件期望 {m(t`E(X\mid Y=y)`)} 是“已知 {m('Y=y')} 时 {m('X')} 的平均值”，它是 {m('y')} 的函数；把 {m('y')} 换成 {m('Y')} 就得到随机变量 {m(t`E(X\mid Y)`)}。全期望公式 {m(t`EX=E[E(X\mid Y)]`)} 就是期望版的全概率公式。</Key>
        <p>设 {m('X,Y')} 是离散型随机变量，对一切使 {m(t`P\{Y=y\}>0`)} 的 {m('y')}，定义</p>
        {d(t`\begin{gathered}
          \text{条件概率：}P\{X=x\mid Y=y\}=\frac{P\{X=x,Y=y\}}{P\{Y=y\}}\\
          \text{条件分布：}F(x\mid y)=P\{X\le x\mid Y=y\}\\
          \text{条件期望：}E(X\mid Y=y)=\sum_xx\,P\{X=x\mid Y=y\}
        \end{gathered}`)}
        <p>连续型时用条件密度 {m(t`f(x\mid y)=\dfrac{f(x,y)}{f_Y(y)}`)}，{m(t`E(X\mid Y=y)=\int xf(x\mid y)\,dx`)}。</p>
        <p><b>全期望公式</b>：若 {m('X,Y')} 的期望存在，则</p>
        {d(t`EX=E[E(X\mid Y)]=\int E(X\mid Y=y)\,dF_Y(y)`)}
        <p>{m('Y')} 离散时为 {m(t`\sum_yE(X\mid Y=y)P\{Y=y\}`)}；{m('Y')} 连续时为 {m(t`\int E(X\mid Y=y)f_Y(y)\,dy`)}。</p>
        <p><b>证明</b>（离散型）：</p>
        {d(t`\begin{aligned}
          \sum_yE(X\mid Y=y)P\{Y=y\}&=\sum_y\sum_xx\,P\{X=x\mid Y=y\}P\{Y=y\}\\
          &=\sum_y\sum_xx\,P\{X=x,Y=y\}=\sum_xx\sum_yP\{X=x,Y=y\}\\
          &=\sum_xx\,P\{X=x\}=EX
        \end{aligned}`)}
        <p>上一节“随机和的母函数”的证明，用的就是同样的“先对 {m('N')} 取条件，再平均”的思路。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'two-draws',
      title: '课堂练习 · 不放回取球',
      question: <p>袋中有 2 个红球、3 个白球，从中不放回地接连取出两个球。求第二次取出红球的概率。</p>,
      solution: <>
        <p>设 {m(t`A_1`)} 为第一次取红球，{m(t`A_2`)} 为第一次取白球（完备事件族），{m('B')} 为第二次取红球。按第一次的结果分类：</p>
        {d(t`P(B)=P(B\mid A_1)P(A_1)+P(B\mid A_2)P(A_2)=\frac14\cdot\frac25+\frac24\cdot\frac35=\frac{2}{20}+\frac{6}{20}=\frac25`)}
        <p>结果和第一次取红球的概率一样：不放回抽取时，每一次取到红球的概率都相同（抽签原理）。</p>
      </>,
    },
    {
      id: 'coin-cdf',
      title: '例 · 两枚硬币正面数的分布函数',
      question: <p>投掷两枚硬币，{m(t`\Omega=\{\text{正正, 正反, 反正, 反反}\}`)}，{m(t`\mathcal F`)} 取全部子集，每个样本点概率 {m(t`\frac14`)}。令 {m('X')} 为正面个数。验证 {m('X')} 是随机变量并求其分布函数。</p>,
      solution: <>
        <p>按 {m('x')} 的范围写出事件 {m(t`\{e:X(e)\le x\}`)}：</p>
        <ul className="method-steps">
          <li>{m('x<0')}：{m(t`\varnothing`)}；</li>
          <li>{m(t`0\le x<1`)}：{m(t`\{\text{反反}\}`)}；</li>
          <li>{m(t`1\le x<2`)}：{m(t`\{\text{正反, 反正, 反反}\}`)}；</li>
          <li>{m(t`x\ge2`)}：{m(t`\Omega`)}。</li>
        </ul>
        <p>它们都属于 {m(t`\mathcal F`)}，所以 {m('X')} 是随机变量。取概率得</p>
        {d(t`F(x)=\begin{cases}0,&x<0\\[2pt]\dfrac14,&0\le x<1\\[4pt]\dfrac34,&1\le x<2\\[4pt]1,&x\ge2\end{cases}`)}
        <p>这是右连续的阶梯函数，跳跃点 0、1、2 处的跳跃高度 {m(t`\frac14,\frac12,\frac14`)} 就是分布律。</p>
      </>,
    },
    {
      id: 'discrete-independence',
      title: '例 2、例 3 · 由分布律判断独立性',
      question: <>
        <p>判断下列两个二维离散随机变量的 {m('X,Y')} 是否独立：</p>
        {d(t`\text{例 2：}\ \def\arraystretch{1.4}\begin{array}{c|cc|c}Y\backslash X&0&1&P(Y=j)\\\hline1&1/6&2/6&1/2\\2&1/6&2/6&1/2\\\hline P(X=i)&1/3&2/3&\end{array}`)}
        {d(t`\text{例 3：}\ \def\arraystretch{1.4}\begin{array}{c|cc|c}Y\backslash X&0&1&P(Y=j)\\\hline1&1/6&2/6&1/2\\2&2/6&1/6&1/2\\\hline P(X=i)&1/2&1/2&\end{array}`)}
      </>,
      solution: <>
        <p><b>例 2</b>：逐格检查 {m(t`p_{ij}=p_{i\cdot}p_{\cdot j}`)}：</p>
        {d(t`\tfrac13\cdot\tfrac12=\tfrac16,\qquad \tfrac23\cdot\tfrac12=\tfrac26`)}
        <p>四个格子全部成立，所以 {m('X,Y')} 相互独立。（看出两行完全相同，就知道 {m('Y')} 的取值不影响 {m('X')} 的分布。）</p>
        <p><b>例 3</b>：{m(t`P(X=0,Y=1)=\frac16`)}，而 {m(t`P(X=0)P(Y=1)=\frac12\cdot\frac12=\frac14\ne\frac16`)}。只要一个格子不成立就不独立，所以 {m('X,Y')} 不独立。</p>
      </>,
    },
    {
      id: 'density-independence',
      title: '例 1 · 由联合密度判断独立性',
      question: <p>{m('(X,Y)')} 的概率密度为 {m(t`f(x,y)=6e^{-(2x+3y)}`)}（{m('x>0,y>0')}），其他为 0。判断 {m('X,Y')} 是否独立。</p>,
      solution: <>
        <p>求边缘密度（{m('x>0')}、{m('y>0')} 时）：</p>
        {d(t`f_X(x)=\int_0^\infty6e^{-2x-3y}\,dy=2e^{-2x},\qquad f_Y(y)=\int_0^\infty6e^{-2x-3y}\,dx=3e^{-3y}`)}
        <p>于是 {m(t`f(x,y)=f_X(x)f_Y(y)`)} 处处成立，{m('X,Y')} 独立，分别服从参数 2 和 3 的指数分布。</p>
        <p>也可以直接用快速判断法：{m(t`6e^{-(2x+3y)}=2e^{-2x}\cdot3e^{-3y}`)} 可分离，区域 {m('x>0,y>0')} 是（无界）矩形。</p>
      </>,
    },
    {
      id: 'binomial-cf',
      title: '例 · 二项分布的特征函数与矩',
      question: <p>设 {m(t`X\sim B(n,p)`)}，求 {m('X')} 的特征函数 {m('g(t)')}，并由此求 {m(t`EX`)}、{m(t`EX^2`)}、{m('DX')}。</p>,
      solution: <>
        {d(t`g(t)=\sum_{k=0}^ne^{itk}C_n^kp^kq^{n-k}=\sum_{k=0}^nC_n^k(pe^{it})^kq^{n-k}=(pe^{it}+q)^n`)}
        <p>用性质 {m(t`g^{(k)}(0)=i^kEX^k`)}：</p>
        {d(t`\begin{aligned}
          g'(t)&=n(pe^{it}+q)^{n-1}\cdot ipe^{it}\ \Rightarrow\ EX=\frac{g'(0)}{i}=np\\
          g''(t)&=n(n-1)(pe^{it}+q)^{n-2}(ipe^{it})^2+n(pe^{it}+q)^{n-1}\cdot i^2pe^{it}\\
          EX^2&=-g''(0)=n(n-1)p^2+np=npq+n^2p^2\\
          DX&=EX^2-(EX)^2=npq
        \end{aligned}`)}
      </>,
    },
    {
      id: 'linear-cf',
      title: '例 · 线性变换的特征函数',
      question: <p>设 {m('X')} 的特征函数为 {m(t`g_X(t)`)}，{m('Y=aX+b')}（{m('a,b')} 为实数）。证明 {m(t`g_Y(t)=e^{itb}g_X(at)`)}。</p>,
      solution: <>
        {d(t`g_Y(t)=Ee^{it(aX+b)}=E\big[e^{i(at)X}\cdot e^{itb}\big]=e^{itb}\,Ee^{i(at)X}=e^{itb}g_X(at)`)}
        <p>{m(t`e^{itb}`)} 是常数，可以提到期望外面。应用：由 {m(t`N(0,1)`)} 的特征函数 {m(t`e^{-t^2/2}`)}，{m(t`Y=\sigma X+\mu\sim N(\mu,\sigma^2)`)} 的特征函数是 {m(t`e^{i\mu t}e^{-\sigma^2t^2/2}`)}。</p>
      </>,
    },
    {
      id: 'normal-cf',
      title: '例 · 标准正态分布的特征函数',
      question: <p>设 {m(t`X\sim N(0,1)`)}，求 {m('X')} 的特征函数。</p>,
      solution: <>
        {d(t`g(t)=\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}e^{itx}e^{-x^2/2}\,dx`)}
        <ol className="method-steps">
          <li><b>积分号下求导</b>：{m(t`g'(t)=\dfrac{1}{\sqrt{2\pi}}\int ix\,e^{itx}e^{-x^2/2}\,dx`)}。</li>
          <li><b>分部积分</b>：注意 {m(t`xe^{-x^2/2}\,dx=-d(e^{-x^2/2})`)}，边界项为 0，
            {d(t`g'(t)=\frac{-i}{\sqrt{2\pi}}\int e^{itx}\,d(e^{-x^2/2})=\frac{i}{\sqrt{2\pi}}\int e^{-x^2/2}\cdot it\,e^{itx}\,dx=-t\,g(t)`)}
          </li>
          <li><b>解微分方程</b>：{m(t`\dfrac{dg}{g}=-t\,dt`)}，{m(t`\ln g(t)=-\dfrac12t^2+C`)}；由 {m('g(0)=1')} 得 {m('C=0')}。</li>
        </ol>
        {d(t`g(t)=e^{-t^2/2}`)}
      </>,
    },
    {
      id: 'random-sum',
      title: '例 · 顾客数随机时的购买人数',
      question: <p>某商店一天到达的顾客总数 {m('N')} 服从均值 {m(t`\lambda`)} 的泊松分布。{m(t`X_i=1`)} 表示第 {m('i')} 个顾客购买了商品，{m(t`X_i=0`)} 表示没有购买，{m(t`P(X_i=1)=p`)}，{m(t`P(X_i=0)=q=1-p`)}。{m(t`X_1,X_2,\ldots`)} 相互独立且与 {m('N')} 独立。用 {m('Y')} 表示购买商品的顾客数，求 {m('Y')} 的分布及 {m('EY')}。</p>,
      solution: <>
        <p>{m(t`Y=\sum_{i=1}^NX_i`)} 是随机和，用 {m(t`H(s)=G(P(s))`)}。两个母函数：</p>
        {d(t`G(s)=Es^N=e^{\lambda(s-1)}\ (\text{泊松}),\qquad P(s)=Es^{X_1}=q+ps\ (\text{0-1 分布})`)}
        {d(t`H(s)=G(P(s))=e^{\lambda(q+ps-1)}=e^{\lambda p(s-1)}`)}
        <p>这正是参数 {m(t`\lambda p`)} 的泊松分布的母函数，由母函数的惟一性，</p>
        {d(t`Y\sim P(\lambda p),\qquad P\{Y=k\}=\frac{(\lambda p)^k}{k!}e^{-\lambda p},\qquad EY=EN\cdot EX_1=\lambda p`)}
        <p>这就是泊松过程“分流”（被记录的事件）结论的来源：泊松个数里每个独立地以概率 {m('p')} 保留，保留下来的个数仍是泊松的。</p>
      </>,
    },
  ],
};
