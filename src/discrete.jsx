import { Math } from './Math.jsx';
import { Key, Note } from './note-parts.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const discrete = {
  topics: [
    {
      id: 'markov-property',
      title: '5.1 马尔可夫性与转移矩阵',
      body: <>
        <Key>马尔可夫链“只看现在、不看过去”：已知此刻在哪个状态，下一步去哪的概率就确定了，和之前是怎么走过来的无关。整条链的规律全写在转移矩阵 {m('P')} 里。</Key>
        <p>有一类随机过程具有“无后效性”：要确定将来的状态，知道它此刻的情况就够了，不需要知道以往。这类过程称为马尔可夫过程。本章讲两种最简单的：</p>
        <ul className="method-steps">
          <li>时间、状态都是离散的：<strong>马尔可夫链</strong>（本页）；</li>
          <li>时间连续、状态离散：<strong>连续时间马尔可夫链</strong>（下一页）。</li>
        </ul>
        <p><strong>定义 5.1.1</strong>：随机过程 {m(t`\{X_n,n=0,1,2,\ldots\}`)} 只取有限或可列个值（一般用非负整数 {m(t`\{0,1,2,\ldots\}`)} 表示），称为马尔可夫链，如果对任意 {m(t`n\ge0`)} 及任意状态 {m(t`i,j,i_0,\ldots,i_{n-1}`)}，有</p>
        {d(t`P\{X_{n+1}=j\mid X_0=i_0,\ldots,X_{n-1}=i_{n-1},X_n=i\}=P\{X_{n+1}=j\mid X_n=i\}`)}
        <p>{m('X_n=i')} 表示过程在时刻 {m('n')} 处于状态 {m('i')}，所有可能状态的集合称为<strong>状态空间</strong>，记为 {m('S')}。上式就是<strong>马尔可夫性</strong>：左边条件里那一长串“过去”可以全部删掉，只留“现在”。</p>
        <p><strong>定义 5.1.2–5.1.3</strong>：条件概率 {m(t`p_{ij}=P\{X_{n+1}=j\mid X_n=i\}`)} 称为<strong>一步转移概率</strong>，表示现在在 {m('i')}、下一步到 {m('j')} 的概率。一般它和 {m('i,j')} 以及时刻 {m('n')} 都有关；若与 {m('n')} 无关，称为<strong>时齐（齐次）马尔可夫链</strong>。本章只讨论时齐链，并简称马尔可夫链。</p>
        <p>状态有限时叫有限链，否则叫无限链。无论哪种，都把 {m('p_{ij}')} 排成<strong>一步转移概率矩阵</strong>（简称转移矩阵）：</p>
        {d(t`P=(p_{ij})=\begin{pmatrix}p_{00}&p_{01}&p_{02}&\cdots\\p_{10}&p_{11}&p_{12}&\cdots\\p_{20}&p_{21}&p_{22}&\cdots\\\vdots&\vdots&\vdots&\ddots\end{pmatrix}`)}
        <p><b>怎么读</b>：<strong>第 {m('i')} 行 = 现在在 {m('i')}，第 {m('j')} 列 = 下一步到 {m('j')}</strong>。因为概率非负，且过程下一步必须到某个状态，所以</p>
        {d(t`\text{(1) }p_{ij}\ge0,\quad i,j\in S;\qquad \text{(2) }\sum_{j\in S}p_{ij}=1,\quad\forall i\in S`)}
        <p><strong>定义 5.1.4</strong>：满足这两条的矩阵称为<strong>随机矩阵</strong>——每一行元素之和都为 1。写完矩阵先逐行检查一遍行和，能查出大部分建模错误。</p>
      </>,
    },
    {
      id: 'model-examples',
      title: '5.1 常见的马尔可夫链模型',
      body: <>
        <Key>建模三步：① 状态是什么；② 从每个状态出发，下一步能到哪些状态、概率各多少；③ 按行填进矩阵。</Key>
        <dl className="distribution-list">
          <div><dt>疾病死亡模型<br />（例 5.1.1）</dt><dd><p>两个健康状态 {m('S_1')}（健康）、{m('S_2')}（患病），两个死亡状态 {m('S_3,S_4')}（不同死因）。个体可以从 {m('S_1,S_2')} 进入 {m('S_3,S_4')}，但死了不能再变：后两行是 {m('(0,0,1,0)')}、{m('(0,0,0,1)')}。</p></dd></div>
          <div><dt>赌徒破产<br />（例 5.1.2）</dt><dd><p>状态 {m(t`0\sim n`)} 是赌徒手里的钱，每局以概率 {m('p')} 赢 1、以 {m('q=1-p')} 输 1；钱为 0 或 {m('n')} 时停止。中间行：{m(t`p_{i,i-1}=q,\ p_{i,i+1}=p`)}；两端 {m(t`p_{00}=p_{nn}=1`)}，称为<strong>两端带吸收壁的随机游动</strong>。</p></dd></div>
          <div><dt>反射壁<br />（例 5.1.3）</dt><dd><p>在上例中，输光时获得资助 1 元继续赌，就像小球到达 0 点立刻反弹回 1：第一行变为 {m(t`p_{01}=1`)}，称为<strong>一侧带反射壁</strong>的随机游动。两侧都可以设反射壁。</p></dd></div>
          <div><dt>自由随机游动<br />（例 5.1.4）</dt><dd><p>状态为 {m(t`0,\pm1,\pm2,\ldots`)}，没有边界，每步 {m('+1')} 的概率 {m('p')}，{m('-1')} 的概率 {m('q')}。矩阵是两边无限延伸的带状矩阵。</p></dd></div>
          <div><dt>图上随机游动<br />（例 5.1.5）</dt><dd><p>蚂蚁在图上爬，每次等可能地爬到相邻结点之一：{m(t`p_{ij}=1/\deg(i)`)}（{m('j')} 与 {m('i')} 相邻），否则为 0。</p></dd></div>
          <div><dt>Wright–Fisher 遗传模型<br />（例 5.1.6）</dt><dd><p>总体有 {m('2N')} 个基因，{m('X_n')} 为第 {m('n')} 代中 A 型基因的个数。下一代相当于做 {m('2N')} 次伯努利试验，每次出 A 的概率为 {m(t`i/2N`)}：</p>{d(t`p_{ij}=\binom{2N}{j}\Big(\frac{i}{2N}\Big)^j\Big(1-\frac{i}{2N}\Big)^{2N-j}`)}</dd></div>
          <div><dt>M/G/1 排队<br />（例 5.1.7）</dt><dd><p>顾客按强度 {m(t`\lambda`)} 的泊松过程到达，1 名服务员，服务时间分布为 {m('G')}（不一定是指数分布）。见下方“嵌入马尔可夫链”。</p></dd></div>
          <div><dt>(s, S) 订货<br />（例 5.1.8）</dt><dd><p>每天早上检查存货 {m('x')}：若 {m(t`x\ge s`)} 不订货，若 {m('x<s')} 补到 {m('S')}。每天需求 {m('Y_n')} 独立同分布，{m(t`P\{Y_n=j\}=a_j`)}。令 {m('X_n')} 为第 {m('n')} 天结束时的存货，则 {m(t`p_{ij}=a_{i-j}`)}（{m(t`i\ge s`)}），{m(t`p_{ij}=a_{S-j}`)}（{m('i<s')}）。</p></dd></div>
          <div><dt>保险公司盈余<br />（例 5.1.9）</dt><dd><p>{m(t`S_n=S_{n-1}(1+\gamma)+X_n`)}，{m(t`\gamma`)} 为固定利率，{m('X_n')} 独立同分布于 {m('F(x)')}。下一时刻只依赖于当前盈余，所以是马尔可夫链。</p></dd></div>
        </dl>
        <p><b>嵌入马尔可夫链（例 5.1.7）</b>：设 {m('X(t)')} 为时刻 {m('t')} 系统中的人数。它<em>不</em>具备马尔可夫性：服务时间不是指数分布、没有无记忆性，正在接受服务的顾客已经服务了多久会影响他何时离开。解决办法是<strong>只在特殊时刻观察</strong>：令 {m('X_n')} 为第 {m('n')} 位顾客走后剩下的人数，{m('Y_n')} 为第 {m('n+1')} 位顾客接受服务期间到来的人数，则</p>
        {d(t`X_{n+1}=\begin{cases}X_n-1+Y_n,&X_n>0\\Y_n,&X_n=0\end{cases}`)}
        <p>{m('Y_n')} 计的是互不重叠的服务时段内泊松流的到达数，所以相互独立且同分布：</p>
        {d(t`P\{Y_n=j\}=\int_0^\infty e^{-\lambda x}\frac{(\lambda x)^j}{j!}\,dG(x),\quad j=0,1,2,\ldots`)}
        <p>因此 {m(t`\{X_n\}`)} 是马尔可夫链，转移概率为 {m(t`p_{0j}=P\{Y=j\}`)}，{m(t`p_{ij}=P\{Y=j-i+1\}`)}（{m(t`j\ge i-1,\ i\ge1`)}），其余为 0。</p>
        <Note>例 5.1.9 的状态（盈余）是连续取值的，课件写的 {m(t`p_{xy}=F[y-(1+\gamma)x]`)} 其实是转移<em>分布函数</em> {m(t`P\{S_n\le y\mid S_{n-1}=x\}`)}，不是“从 {m('x')} 跳到 {m('y')} 的概率”。</Note>
      </>,
    },
    {
      id: 'chapman-kolmogorov',
      title: '5.1 n 步转移概率与 C-K 方程',
      body: <>
        <Key>{m('n')} 步转移矩阵就是一步转移矩阵的 {m('n')} 次方：{m(t`P^{(n)}=P^n`)}。原理是“走 {m('m+n')} 步 = 先走 {m('m')} 步到某个中间状态 {m('k')}，再走 {m('n')} 步”。</Key>
        <p><strong>定义 5.1.5</strong>：称 {m(t`p_{ij}^{(n)}=P\{X_{m+n}=j\mid X_m=i\}`)}（{m(t`n\ge1`)}）为 {m('n')} 步转移概率，{m(t`P^{(n)}=(p_{ij}^{(n)})`)} 为 {m('n')} 步转移矩阵。它表示从 {m('i')} 出发经过 {m('n')} 步到达 {m('j')} 的概率，<strong>中间经过哪些状态不限</strong>。约定</p>
        {d(t`p_{ij}^{(1)}=p_{ij},\qquad p_{ij}^{(0)}=\begin{cases}1,&i=j\\0,&i\ne j\end{cases}`)}
        <p><strong>定理 5.1.1（C-K 方程，切普曼–柯尔莫哥洛夫方程）</strong>：对一切 {m(t`n,m\ge0`)}、{m(t`i,j\in S`)}，</p>
        {d(t`\text{(1)}\ \ p_{ij}^{(m+n)}=\sum_{k\in S}p_{ik}^{(m)}p_{kj}^{(n)}\qquad\text{(2)}\ \ P^{(n)}=P\cdot P^{(n-1)}=\cdots=P^n`)}
        <p><b>证明</b>（全概率公式 + 马尔可夫性）：按第 {m('m')} 步处在哪个状态 {m('k')} 分类：</p>
        {d(t`\begin{aligned}
          p_{ij}^{(m+n)}&=\sum_{k\in S}P\{X_{m+n}=j\mid X_m=k,X_0=i\}\,P\{X_m=k\mid X_0=i\}\\
          &=\sum_{k\in S}p_{kj}^{(n)}\,p_{ik}^{(m)}\qquad(\text{马尔可夫性：已知 }X_m=k\text{，}X_0\text{ 可删去})
        \end{aligned}`)}
        <p>(2) 是 (1) 的矩阵写法，反复用矩阵乘法即可。</p>
        <p><b>两个做题技巧</b>：</p>
        <ul className="method-steps">
          <li>只要某一个 {m(t`p_{ij}^{(n)}`)} 时，不必把整个 {m('P^n')} 算出来：{m(t`p_{ij}^{(n)}=(P^{n-1}\text{ 的第 }i\text{ 行})\times(P\text{ 的第 }j\text{ 列})`)}（例 5.1.12 用 * 号省略无关元素就是这个意思）。</li>
          <li>如果初始时刻的分布是行向量 {m(t`\mu=(P\{X_0=i\})_{i\in S}`)}，则第 {m('n')} 步的分布是 {m(t`\mu P^n`)}，即 {m(t`P\{X_n=j\}=\sum_i\mu_i\,p_{ij}^{(n)}`)}（例 5.1.13）。</li>
        </ul>
      </>,
    },
    {
      id: 'communication',
      title: '5.2 可达、互通与类',
      body: <>
        <Key>在转移图上，能顺着箭头从 {m('i')} 走到 {m('j')} 就是“可达”；走得过去又走得回来就是“互通”。互通的状态归为一类。</Key>
        <p><strong>定义 5.2.1</strong>：若存在 {m(t`n\ge0`)} 使 {m(t`p_{ij}^{(n)}>0`)}，称状态 {m('i')} <strong>可达</strong>状态 {m('j')}，记 {m(t`i\to j`)}。若同时 {m(t`j\to i`)}，称 {m('i')} 与 {m('j')} <strong>互通</strong>，记 {m(t`i\leftrightarrow j`)}。</p>
        <p><strong>定理 5.2.1</strong>：互通是等价关系，即满足自返性 {m(t`i\leftrightarrow i`)}、对称性、传递性（{m(t`i\leftrightarrow j,\ j\leftrightarrow k\Rightarrow i\leftrightarrow k`)}）。</p>
        <p><b>传递性的证明</b>：由 {m(t`i\to j,\ j\to k`)}，存在 {m(t`m,n`)} 使 {m(t`p_{ij}^{(m)}>0,\ p_{jk}^{(n)}>0`)}。由 C-K 方程，{m(t`p_{ik}^{(m+n)}=\sum_l p_{il}^{(m)}p_{lk}^{(n)}\ge p_{ij}^{(m)}p_{jk}^{(n)}>0`)}，所以 {m(t`i\to k`)}；同理 {m(t`k\to i`)}。</p>
        <p>于是可以<strong>把互相互通的状态归为一类</strong>：同一类中的状态都互通，任何一个状态不能同时属于两个不同的类。</p>
        <p><strong>定义 5.2.2</strong>：若马尔可夫链只有一个类（任意两个状态都互通），称它是<strong>不可约的</strong>；否则称为可约的。</p>
        <p><b>例 5.2.1</b>（疾病死亡模型）：由转移矩阵看出 {m(t`S_1\leftrightarrow S_2`)}，但 {m(t`S_3,S_4`)} 走不回 {m(t`S_1,S_2`)}，彼此也不可达，所以分为三类 {m(t`\{S_1,S_2\},\{S_3\},\{S_4\}`)}。同理，赌徒破产问题中 {m('0<i,j<n')} 的状态都互通，状态分为三类 {m(t`\{0\},\{1,\ldots,n-1\},\{n\}`)}。</p>
      </>,
    },
    {
      id: 'period',
      title: '5.2 周期',
      body: <>
        <Key>周期 = 从 {m('i')} 出发能回到 {m('i')} 的所有步数的最大公约数。只要有一个自环（{m(t`p_{ii}>0`)}），1 步就能回来，周期就是 1。</Key>
        <p><strong>定义 5.2.3</strong>：若集合 {m(t`\{n\ge1:p_{ii}^{(n)}>0\}`)} 非空，称其最大公约数 {m('d=d(i)')} 为状态 {m('i')} 的<strong>周期</strong>。{m('d>1')} 称 {m('i')} 是周期的，{m('d=1')} 称为<strong>非周期的</strong>。若集合为空，规定周期为无穷大。</p>
        <Note>周期为 {m('d')} <em>不</em>表示 {m('d')} 的每个倍数步都能回来。例如能返回的步数是 {m(t`\{3,9,18,21,\ldots\}`)} 时 {m('d=3')}，但 {m(t`p_{ii}^{(6)}=p_{ii}^{(12)}=p_{ii}^{(15)}=0`)}。可以证明：{m('n')} 充分大以后一定有 {m(t`p_{ii}^{(nd)}>0`)}。</Note>
        <p><b>例 5.2.2</b>：从状态 1 出发有两个回路：{m(t`1\to2\to3\to4\to1`)}（4 步，概率 1/3），{m(t`1\to5\to6\to7\to8\to9\to1`)}（6 步，概率 2/3）。能返回的步长为 {m(t`T=\{4,6,8,10,\ldots\}`)}，最大公约数为 2。虽然 2 步回不到状态 1，状态 1 的周期仍是 2。</p>
        <p><strong>定理 5.2.2</strong>：若 {m('i,j')} 同属一类，则 {m('d(i)=d(j)')}（周期是“类性质”）。</p>
        <p><b>证明思路</b>：设 {m(t`p_{ij}^{(m)}>0,\ p_{ji}^{(n)}>0`)}，则 {m(t`p_{ii}^{(m+n)}>0`)}；对任何使 {m(t`p_{jj}^{(s)}>0`)} 的 {m('s')}，又有 {m(t`p_{ii}^{(n+s+m)}\ge p_{ij}^{(m)}p_{jj}^{(s)}p_{ji}^{(n)}>0`)}。所以 {m('d(i)')} 同时整除 {m('n+m')} 和 {m('n+m+s')}，从而整除 {m('s')}，于是 {m('d(i)')} 整除 {m('d(j)')}。反过来同理，故相等。</p>
      </>,
    },
    {
      id: 'recurrence',
      title: '5.2 首达概率、常返与非常返',
      body: <>
        <Key>{m('f_{ii}')} 是“从 {m('i')} 出发迟早回到 {m('i')}”的概率：等于 1 叫常返（一定回来），小于 1 叫非常返（有可能一去不返）。常返的再看平均多少步回来：有限叫正常返，无穷叫零常返。</Key>
        <p><strong>定义 5.2.4</strong>：以 {m(t`f_{ij}^{(n)}`)} 记从 {m('i')} 出发经 {m('n')} 步<strong>首次</strong>到达 {m('j')} 的概率：</p>
        {d(t`f_{ij}^{(n)}=P\{X_n=j,\ X_k\ne j,\ k=1,\ldots,n-1\mid X_0=i\},\quad n\ge1;\qquad f_{ij}^{(0)}=\delta_{ij}`)}
        <p>令 {m(t`f_{ij}=\sum_{n=1}^\infty f_{ij}^{(n)}`)}。若 {m(t`f_{jj}=1`)}，称 {m('j')} 为<strong>常返状态</strong>；若 {m(t`f_{jj}<1`)}，称为<strong>非常返状态</strong>（瞬过状态）。</p>
        <p><b>{m('f_{ij}')} 的含义</b>：“第 {m('n')} 步首次到达”这些事件对不同的 {m('n')} 互不相交，并起来就是“总有某个 {m('n')} 能到达”，所以 {m('f_{ij}')} 就是<strong>从 {m('i')} 出发在有限步内能到达 {m('j')} 的概率</strong>。因此 {m('i')} 常返时，过程以概率 1 重新回到 {m('i')}；非常返时，以概率 {m(t`1-f_{ii}>0`)} 再也不回来。</p>
        <p>对常返状态 {m('i')}，定义<strong>平均返回时间</strong>（由 {m('i')} 出发再回到 {m('i')} 的平均步数）：</p>
        {d(t`\mu_i=\sum_{n=1}^\infty n\,f_{ii}^{(n)}`)}
        <p><strong>定义 5.2.5</strong>：常返状态 {m('i')} 若 {m(t`\mu_i<+\infty`)} 称为<strong>正常返</strong>，若 {m(t`\mu_i=+\infty`)} 称为<strong>零常返</strong>。正常返且非周期的状态称为<strong>遍历状态</strong>。若 {m('i')} 是遍历状态且 {m(t`f_{ii}^{(1)}=1`)}（一步就回到自己），称为<strong>吸收状态</strong>，此时 {m(t`\mu_i=1`)}。</p>
        <p><b>状态分类总表</b>：</p>
        <ul className="method-steps">
          <li><b>非常返态</b>：{m(t`f_{ii}<1`)}</li>
          <li><b>常返态</b>：{m(t`f_{ii}=1`)}
            <ul>
              <li><b>零常返</b>：{m(t`\mu_i=+\infty`)}</li>
              <li><b>正常返</b>：{m(t`\mu_i<+\infty`)}，再按周期分：有周期（{m('d>1')}）；非周期（{m('d=1')}）＝ <b>遍历态</b></li>
            </ul>
          </li>
        </ul>
      </>,
    },
    {
      id: 'recurrence-criteria',
      title: '5.2 常返性的判别',
      body: <>
        <Key>{m(t`\sum_n p_{ii}^{(n)}`)} 是从 {m('i')} 出发回到 {m('i')} 的平均次数：常返 ⇔ 回来无穷多次 ⇔ 级数发散。而且常返、非常返、正常返、零常返都是“类性质”，一个类里的状态整体相同。</Key>
        <p><strong>定理 5.2.3</strong>：状态 {m('i')} 常返当且仅当 {m(t`\sum_{n=0}^\infty p_{ii}^{(n)}=\infty`)}；{m('i')} 非常返时 {m(t`\sum_{n=0}^\infty p_{ii}^{(n)}=\dfrac{1}{1-f_{ii}}`)}。</p>
        <p>证明要用下面的引理，它把“{m('n')} 步到达”和“首次到达”联系起来。</p>
        <p><strong>引理 5.2.1（首达分解）</strong>：对任意 {m('i,j')} 及 {m(t`1\le n<\infty`)}，</p>
        {d(t`p_{ij}^{(n)}=\sum_{l=1}^{n}f_{ij}^{(l)}\,p_{jj}^{(n-l)}`)}
        <p><b>理解</b>：第 {m('n')} 步在 {m('j')}，必定在某个第 {m(t`l\ (1\le l\le n)`)} 步<em>第一次</em>到达 {m('j')}，然后用剩下 {m('n-l')} 步从 {m('j')} 回到 {m('j')}（中途可以离开再回来）。按 {m('l')} 分类相加，各情形不重不漏。课件用归纳法 + C-K 方程证明，关键一步是 {m(t`f_{ij}^{(l+1)}=\sum_{k\ne j}p_{ik}f_{kj}^{(l)}`)}（第一步先去一个不是 {m('j')} 的状态 {m('k')}）。</p>
        <p><b>定理 5.2.3 的证明</b>：在引理中取 {m('j=i')} 并对 {m('n')} 求和，交换求和次序：</p>
        {d(t`\sum_{n=0}^\infty p_{ii}^{(n)}=1+\sum_{n=1}^\infty\sum_{l=1}^{n}f_{ii}^{(l)}p_{ii}^{(n-l)}=1+\Big(\sum_{l=1}^\infty f_{ii}^{(l)}\Big)\Big(\sum_{m=0}^\infty p_{ii}^{(m)}\Big)`)}
        <p>记 {m(t`U=\sum p_{ii}^{(n)}`)}，即 {m(t`U=1+f_{ii}U`)}。若 {m('U<\\infty')} 就解得 {m(t`U=1/(1-f_{ii})`)}，这要求 {m(t`f_{ii}<1`)}；若 {m(t`f_{ii}=1`)}，等式 {m(t`U=1+U`)} 只能是 {m(t`U=\infty`)}。所以</p>
        {d(t`\sum_n p_{ii}^{(n)}<\infty\iff f_{ii}<1;\qquad \sum_n p_{ii}^{(n)}=\infty\iff f_{ii}=1`)}
        <p><strong>引理 5.2.2</strong>：若 {m(t`i\leftrightarrow j`)} 且 {m('i')} 常返，则 {m(t`f_{ji}=1`)}。（否则从 {m('j')} 出发有正概率永远回不到 {m('i')}，而 {m('i')} 又能走到 {m('j')}，那么从 {m('i')} 出发就有正概率回不来，与 {m('i')} 常返矛盾。）</p>
        <p><strong>定理 5.2.4</strong>：常返性是类性质。</p>
        <p><b>证明</b>：设 {m(t`p_{ij}^{(n)}>0,\ p_{ji}^{(m)}>0`)}。由 C-K 方程 {m(t`p_{ii}^{(n+m+l)}\ge p_{ij}^{(n)}p_{jj}^{(l)}p_{ji}^{(m)}`)}，对 {m('l')} 求和得</p>
        {d(t`\sum_{l}p_{ii}^{(n+m+l)}\ge p_{ij}^{(n)}p_{ji}^{(m)}\sum_l p_{jj}^{(l)},\qquad \sum_{l}p_{jj}^{(n+m+l)}\ge p_{ji}^{(m)}p_{ij}^{(n)}\sum_l p_{ii}^{(l)}`)}
        <p>两个级数互相控制，同为无穷或同为有限，所以 {m('i,j')} 同为常返或同为非常返。“同为正常返或零常返”的证明在下一节（用 {m(t`p_{ii}^{(n)}\to0`)} ⇔ 零常返）。</p>
      </>,
    },
    {
      id: 'limit-theorems',
      title: '5.3 极限定理',
      body: <>
        <Key>走很多步之后，{m(t`p_{ij}^{(n)}`)} 的去向只有两种：目标 {m('j')} 是非常返或零常返 → 趋于 0；{m('j')} 是正常返 → 趋于“平均返回时间的倒数” {m(t`1/\mu_j`)}（周期链要按周期看）。</Key>
        <p><b>先看例 5.3.1</b>：{m(t`P=\begin{pmatrix}1-p&p\\q&1-q\end{pmatrix}`)}，{m('0<p,q<1')}。把 {m('P')} 对角化：{m('P')} 的特征值为 {m('1')} 和 {m('1-p-q')}，</p>
        {d(t`P=QDQ^{-1},\quad Q=\begin{pmatrix}1&-p\\1&q\end{pmatrix},\quad D=\begin{pmatrix}1&0\\0&1-p-q\end{pmatrix},\quad Q^{-1}=\frac1{p+q}\begin{pmatrix}q&p\\-1&1\end{pmatrix}`)}
        {d(t`P^n=QD^nQ^{-1}=\frac1{p+q}\begin{pmatrix}q+p(1-p-q)^n&p-p(1-p-q)^n\\q-q(1-p-q)^n&p+q(1-p-q)^n\end{pmatrix}`)}
        <p>因为 {m(t`|1-p-q|<1`)}，{m(t`\displaystyle\lim_{n\to\infty}P^n=\begin{pmatrix}\frac{q}{p+q}&\frac{p}{p+q}\\\frac{q}{p+q}&\frac{p}{p+q}\end{pmatrix}`)}：两行相同，说明极限与起点无关。</p>
        <p><strong>定理 5.3.1</strong>（基本极限定理，不证）：若状态 {m('i')} 是周期为 {m('d')} 的常返状态，则</p>
        {d(t`\lim_{n\to\infty}p_{ii}^{(nd)}=\frac{d}{\mu_i}\qquad(\mu_i=\infty\text{ 时 }d/\mu_i=0)`)}
        <p>{m('i')} 非常返时，因 {m(t`\sum p_{ii}^{(n)}<\infty`)}，级数的通项必趋于 0：{m(t`p_{ii}^{(n)}\to0`)}。</p>
        <p><strong>推论 5.3.1</strong>：设 {m('i')} 常返，则 {m('i')} 零常返 {m(t`\iff\lim_{n\to\infty}p_{ii}^{(n)}=0`)}。由此可补证定理 5.2.4 的后半部分：若 {m(t`i\leftrightarrow j`)} 且 {m('i')} 零常返，由 {m(t`p_{ii}^{(n+m+l)}\ge p_{ij}^{(n)}p_{jj}^{(m)}p_{ji}^{(l)}`)} 令 {m(t`m\to\infty`)}，左边趋于 0，迫使 {m(t`p_{jj}^{(m)}\to0`)}，即 {m('j')} 也零常返。</p>
        <p><strong>定理 5.3.2</strong>：(1) 若 {m('j')} 非常返或零常返，则对任意 {m('i')}，{m(t`\lim_{n\to\infty}p_{ij}^{(n)}=0`)}。(2) 若 {m('j')} 正常返且<strong>非周期</strong>，则</p>
        {d(t`\lim_{n\to\infty}p_{ij}^{(n)}=\frac{f_{ij}}{\mu_j},\qquad\text{特别地 }i\leftrightarrow j\text{ 时 }f_{ij}=1,\ \ \lim_{n\to\infty}p_{ij}^{(n)}=\frac1{\mu_j}`)}
        <p><b>证明思路</b>：用首达分解 {m(t`p_{ij}^{(n)}=\sum_{l=1}^n f_{ij}^{(l)}p_{jj}^{(n-l)}`)}，把和式拆成前 {m('N')} 项和后面的尾巴；先令 {m(t`n\to\infty`)}（前 {m('N')} 项中每个 {m(t`p_{jj}^{(n-l)}`)} 趋于其极限），再令 {m(t`N\to\infty`)}（尾巴 {m(t`\sum_{l>N}f_{ij}^{(l)}\to0`)}）。</p>
        <Note>课件把 (2) 写成“{m('j')} 正常返、周期为 {m('d')}，则对 {m(t`i\to j`)} 有 {m(t`\lim p_{ij}^{(nd)}=d/\mu_j`)}”，这只在 {m(t`i\leftrightarrow j`)}（{m(t`f_{ij}=1`)}）且起点与 {m('j')} 处于同一“周期相位”时才成立。一般情形要乘 {m('f_{ij}')}，而证明中用到 {m(t`p_{jj}^{(n)}\to1/\mu_j`)} 本身就需要非周期。上面写的是正确版本。同理推论 5.3.2 的正确结论是：{m('j')} 正常返时 {m(t`\displaystyle\lim_{n\to\infty}\frac1n\sum_{k=1}^n p_{ij}^{(k)}=\frac{f_{ij}}{\mu_j}`)}（不论周期），{m('j')} 非常返或零常返时为 0。</Note>
        <p><strong>推论 5.3.3</strong>：有限状态的马尔可夫链不可能全是非常返状态，也不可能有零常返状态。所以<strong>不可约的有限马尔可夫链一定是正常返的</strong>。</p>
        <p><b>理由</b>：每一行 {m(t`\sum_{j=1}^N p_{ij}^{(n)}=1`)}；若所有状态都非常返（或 {m('i')} 所在闭类都零常返），则有限个 {m(t`p_{ij}^{(n)}\to0`)}，和趋于 0，与和恒为 1 矛盾。</p>
        <p><strong>推论 5.3.4</strong>：若马尔可夫链有一个零常返状态，则必有无限个零常返状态（零常返只可能出现在无限链中）。</p>
      </>,
    },
    {
      id: 'stationary',
      title: '5.3 平稳分布与极限分布',
      body: <>
        <Key>平稳分布 {m(t`\pi`)} 是“走一步后分布不变”的分布，解 {m(t`\pi=\pi P,\ \sum\pi_j=1`)} 即得。对不可约、非周期、正常返（遍历）的链，它就是走很久以后的极限分布，而且 {m(t`\pi_j=1/\mu_j`)}。</Key>
        <p><strong>定义 5.3.1</strong>：概率分布 {m(t`\{p_j,j\in S\}`)} 称为<strong>平稳分布</strong>，若</p>
        {d(t`p_j=\sum_{i\in S}p_i\,p_{ij},\quad j\in S\qquad(\text{矩阵形式 }\pi=\pi P)`)}
        <p><b>为什么叫“平稳”</b>：若初始分布 {m(t`P\{X_0=j\}=p_j`)} 是平稳分布，则</p>
        {d(t`P\{X_1=j\}=\sum_{i}P\{X_1=j\mid X_0=i\}P\{X_0=i\}=\sum_i p_{ij}p_i=p_j`)}
        <p>{m('X_1')} 与 {m('X_0')} 同分布；依次递推，所有 {m('X_n')} 都同分布。</p>
        <p><strong>定义 5.3.2</strong>：若所有状态互通，且都是周期为 1 的正常返状态，称马尔可夫链是<strong>遍历的</strong>。对遍历链，极限 {m(t`\lim_{n\to\infty}p_{ij}^{(n)}=\pi_j`)} 称为<strong>极限分布</strong>；由定理 5.3.2，{m(t`\pi_j=1/\mu_j`)}。</p>
        <p><strong>定理 5.3.3</strong>：对不可约非周期的马尔可夫链，</p>
        <ol className="method-steps">
          <li>若它是遍历的，则 {m(t`\pi_j=\lim_{n\to\infty}p_{ij}^{(n)}>0`)} 是平稳分布，并且是<strong>唯一</strong>的平稳分布；</li>
          <li>若状态都是非常返的或全为零常返的，则平稳分布不存在。</li>
        </ol>
        <p><b>证明要点</b>：</p>
        <ul className="method-steps">
          <li><b>{m(t`\pi`)} 是概率分布</b>：由 {m(t`\sum_j p_{ij}^{(n)}=1`)}，取极限（极限与求和可交换）得 {m(t`\sum_j\pi_j=1`)}。</li>
          <li><b>{m(t`\pi`)} 平稳</b>：C-K 方程 {m(t`p_{ij}^{(n+1)}=\sum_k p_{ik}^{(n)}p_{kj}`)} 两边令 {m(t`n\to\infty`)}，得 {m(t`\pi_j=\sum_k\pi_kp_{kj}`)}。</li>
          <li><b>唯一</b>：若 {m(t`\tilde\pi`)} 也平稳，则 {m(t`\tilde\pi_j=\sum_k\tilde\pi_kp_{kj}^{(n)}`)} 对一切 {m('n')} 成立；令 {m(t`n\to\infty`)}，{m(t`\tilde\pi_j=\sum_k\tilde\pi_k\pi_j=\pi_j`)}。</li>
          <li><b>(2)</b>：若有平稳分布，同样 {m(t`\pi_j=\sum_i\pi_ip_{ij}^{(n)}`)}，但 {m(t`p_{ij}^{(n)}\to0`)}，推出 {m(t`\pi_j=0`)} 对所有 {m('j')} 成立，与 {m(t`\sum\pi_j=1`)} 矛盾。</li>
        </ul>
        <p><b>做题流程</b>（有限遍历链）：</p>
        <ol className="method-steps">
          <li>检查不可约（转移图上任意两点互通）和非周期（例如有一个自环）；有限 + 不可约 ⇒ 正常返（推论 5.3.3）。</li>
          <li>解线性方程组 {m(t`\pi=\pi P,\ \sum_j\pi_j=1`)}（{m(t`\pi=\pi P`)} 中有一个方程是多余的，用归一化条件替换它）。</li>
          <li>极限分布就是 {m(t`\pi`)}；平均返回时间 {m(t`\mu_j=1/\pi_j`)}。</li>
        </ol>
      </>,
    },
  ],
  exercises: [
    {
      id: 'gambler-four-rounds',
      title: '例 5.1.10 · 赌徒 4 局内输光',
      question: <p>在例 5.1.2 中取 {m('n=3')}，{m(t`p=q=\tfrac12`)}。赌徒从 2 元开始赌博，求他经过 4 次赌博之后输光的概率。</p>,
      solution: <>
        <p>所求为 {m(t`p_{20}^{(4)}=P\{X_4=0\mid X_0=2\}`)}。状态 {m(t`0,1,2,3`)}，0 和 3 是吸收态：</p>
        {d(t`P=\begin{pmatrix}1&0&0&0\\\frac12&0&\frac12&0\\0&\frac12&0&\frac12\\0&0&0&1\end{pmatrix},\qquad
          P^{(4)}=P^4=\begin{pmatrix}1&0&0&0\\\frac58&\frac1{16}&0&\frac5{16}\\\frac5{16}&0&\frac1{16}&\frac58\\0&0&0&1\end{pmatrix}`)}
        <p>{m(t`p_{20}^{(4)}=\frac5{16}`)}（第 3 行第 1 列）。</p>
        <p><b>路径验证</b>：2→1→0（第 2 局输光，概率 {m(t`\frac14`)}），2→1→2→1→0（第 4 局输光，概率 {m(t`\frac1{16}`)}），输光后停在 0，合计 {m(t`\frac14+\frac1{16}=\frac5{16}`)}。</p>
      </>,
    },
    {
      id: 'two-game-finish',
      title: '例 5.1.11 · 比赛两局内结束',
      question: <p>甲乙进行比赛，每局甲胜的概率为 {m('p')}，乙胜为 {m('q')}，和局为 {m('r')}，{m('p+q+r=1')}。每局胜者记 +1 分、负者记 −1 分、和局不记分，有一人得 2 分时比赛结束。以 {m('X_n')} 表示比赛至第 {m('n')} 局时甲的得分，求在甲得 1 分的情况下，不超过两局可结束比赛的概率。</p>,
      solution: <>
        <p>状态空间 {m(t`\{-2,-1,0,1,2\}`)}，{m('\\pm2')} 表示比赛已结束（吸收）。中间状态：输一局 −1（概率 {m('q')}），和局不变（{m('r')}），赢一局 +1（{m('p')}），不能跳两格：</p>
        {d(t`P=\begin{pmatrix}1&0&0&0&0\\q&r&p&0&0\\0&q&r&p&0\\0&0&q&r&p\\0&0&0&0&1\end{pmatrix}\quad(\text{行、列顺序 }-2,-1,0,1,2)`)}
        <p>两局内结束 = 两步后在 2 或 −2。从 1 出发两步到不了 −2，所以</p>
        {d(t`p_{1,2}^{(2)}+p_{1,-2}^{(2)}=(p\cdot1+r\cdot p)+0=p+pr`)}
        <p>即“第一局就赢”或“先和一局再赢”。</p>
      </>,
    },
    {
      id: 'three-steps-back',
      title: '例 5.1.12 · 三步后仍在 0',
      question: <p>质点在 {m(t`\{-2,-1,0,1,2\}`)} 上随机游动：到达 −2 后以概率 1 停留；到达 2 后以概率 1 向左移动一点；在其他点分别以 {m(t`\frac13`)} 的概率向左、向右移动一点或停留。已知质点处于 0，求三步后仍处于 0 的概率。</p>,
      solution: <>
        {d(t`P=\begin{pmatrix}1&0&0&0&0\\\frac13&\frac13&\frac13&0&0\\0&\frac13&\frac13&\frac13&0\\0&0&\frac13&\frac13&\frac13\\0&0&0&1&0\end{pmatrix}`)}
        <p>只需 {m('P^{(2)}')} 中状态 0 那一行，和 {m('P')} 中状态 0 那一列：</p>
        {d(t`P^{(2)}\text{ 的 0 行}=\Big(\tfrac19,\tfrac29,\tfrac39,\tfrac29,\tfrac19\Big),\qquad P\text{ 的 0 列}=\Big(0,\tfrac13,\tfrac13,\tfrac13,0\Big)^{\!\top}`)}
        {d(t`p_{00}^{(3)}=\tfrac29\cdot\tfrac13+\tfrac39\cdot\tfrac13+\tfrac29\cdot\tfrac13=\tfrac7{27}`)}
      </>,
    },
    {
      id: 'beer-ads',
      title: '例 5.1.13 · 广告后的市场份额',
      question: <p>市场上只有 A、B、C、D 四种啤酒，每两个月顾客的平均转换率如下矩阵（行 = 原来买的，列 = 两个月后买的）。目前四种啤酒的顾客分布为 {m(t`(25\%,30\%,35\%,10\%)`)}，求半年后啤酒 A 的市场份额。</p>,
      solution: <>
        {d(t`P=\begin{pmatrix}0.95&0.02&0.02&0.01\\0.30&0.60&0.06&0.04\\0.20&0.10&0.70&0.00\\0.20&0.20&0.10&0.50\end{pmatrix},\qquad \mu=(0.25,0.30,0.35,0.10)`)}
        <p>每两个月转移一次，半年是 3 步，需要 {m('P^3')} 的第一列（各品牌 3 步后转到 A 的概率）：</p>
        {d(t`P^3\text{ 的第一列}=(0.8894,\ 0.6018,\ 0.4834,\ 0.5009)^{\top}`)}
        {d(t`v=\mu\cdot(P^3\text{ 第一列})=0.25\times0.8894+0.3\times0.6018+0.35\times0.4834+0.1\times0.5009\approx0.622`)}
        <p>A 的市场份额由 25% 增至约 62%，新的广告方式很有效。</p>
        <Note>课件题干里 C 行写成 {m('0.02,0.01,0.07,0.00')}（行和只有 0.1），应以解答中的 {m('0.20,0.10,0.70,0.00')} 为准。另外课件最后算出 0.624，按它自己的 {m('P^3')} 实际得 0.6222，约 62.2%。</Note>
      </>,
    },
    {
      id: 'classify-four',
      title: '例 5.2.3 · 四个状态的分类',
      question: <>
        <p>状态空间 {m(t`S=\{1,2,3,4\}`)}，试将状态进行分类：</p>
        {d(t`P=\begin{pmatrix}\frac12&\frac12&0&0\\1&0&0&0\\0&\frac13&\frac23&0\\\frac12&0&\frac12&0\end{pmatrix}`)}
      </>,
      solution: <>
        <ul className="method-steps">
          <li><b>状态 4</b>：没有任何状态能到 4（第 4 列全 0），所以 {m(t`f_{44}^{(n)}=0`)}，{m(t`f_{44}=0<1`)}，非常返。</li>
          <li><b>状态 3</b>：只能靠自环回来，{m(t`f_{33}^{(1)}=\frac23`)}，一旦离开去 2 就再也回不来，{m(t`f_{33}=\frac23<1`)}，非常返。</li>
          <li><b>状态 1</b>：{m(t`f_{11}^{(1)}=\frac12`)}（自环），{m(t`f_{11}^{(2)}=\frac12`)}（1→2→1），{m(t`f_{11}=1`)}，常返；{m(t`\mu_1=1\cdot\frac12+2\cdot\frac12=\frac32<\infty`)}。</li>
          <li><b>状态 2</b>：2→1，在 1 停留若干步再回 2：{m(t`f_{22}^{(n)}=\frac1{2^{n-1}}\ (n\ge2)`)}，{m(t`f_{22}=\frac12+\frac14+\cdots=1`)}；{m(t`\mu_2=\sum_{n\ge2}n\cdot\frac1{2^{n-1}}=3<\infty`)}。</li>
        </ul>
        <p>1、2 正常返，且周期为 1（1 有自环），都是<strong>遍历态</strong>；3、4 是非常返态。</p>
      </>,
    },
    {
      id: 'infinite-chain',
      title: '例 5.2.4 · 无限状态链的遍历性',
      question: <p>状态空间 {m(t`S=\{0,1,2,\ldots\}`)}，转移概率 {m(t`p_{00}=\frac12`)}，{m(t`p_{i,i+1}=\frac12`)}，{m(t`p_{i0}=\frac12`)}（{m(t`i\in S`)}）。判断各状态的类型。</p>,
      solution: <>
        <p>从 0 出发首次回到 0：第 1 步直接回（{m(t`\frac12`)}），或先向右走 {m('n-1')} 步再一步跳回 0：</p>
        {d(t`f_{00}^{(n)}=\frac1{2^n},\qquad f_{00}=\sum_{n\ge1}\frac1{2^n}=1,\qquad \mu_0=\sum_{n\ge1}\frac{n}{2^n}=2<\infty`)}
        <p>所以 0 正常返；又有自环，非周期，0 是遍历态。其他状态 {m('i>0')} 都与 0 互通，由类性质也都是遍历的。</p>
      </>,
    },
    {
      id: 'five-state-limit',
      title: '例 5.3.3 · 五状态链的常返与平均返回时间',
      question: <>
        <p>状态空间 {m(t`S=\{1,2,3,4,5\}`)}，确定常返状态、瞬过状态，并对常返状态求平均返回时间 {m(t`\mu_i`)}：</p>
        {d(t`P=\begin{pmatrix}1&0&0&0&0\\0&1&0&0&0\\\frac12&0&0&\frac12&0\\0&0&\frac12&0&\frac12\\0&\frac12&0&\frac12&0\end{pmatrix}`)}
      </>,
      solution: <>
        <p>画转移图：1、2 有概率为 1 的自环；3→1、3→4、4→3、4→5、5→4、5→2，各 {m(t`\frac12`)}。</p>
        <ul className="method-steps">
          <li>1、2 是吸收状态，正常返，周期 1，{m(t`\mu_1=\mu_2=1`)}。</li>
          <li>3、4、5 互通，但会以正概率被 1 或 2 吸收后再也回不来，是非常返（瞬过）状态；它们之间往返需偶数步，周期为 2。</li>
        </ul>
        {d(t`P^n\xrightarrow{n\to\infty}\begin{pmatrix}1&0&0&0&0\\0&1&0&0&0\\ *&*&0&0&0\\ *&*&0&0&0\\ *&*&0&0&0\end{pmatrix}`)}
        <p>后三列趋于 0，正对应 3、4、5 非常返。链分为三类 {m(t`\{1\},\{2\},\{3,4,5\}`)}。</p>
      </>,
    },
    {
      id: 'uniform-limit',
      title: '例 5.3.4 · 极限分布为均匀分布',
      question: <>
        <p>求下列马尔可夫链的平稳分布及 {m(t`\lim_{n\to\infty}p_{ij}^{(n)}`)}：</p>
        {d(t`P=\begin{pmatrix}0.5&0.5&0\\0.5&0&0.5\\0&0.5&0.5\end{pmatrix}`)}
      </>,
      solution: <>
        <p>链有限、不可约、有自环（非周期），是遍历链。平稳分布满足</p>
        {d(t`\begin{cases}\pi_1=0.5\pi_1+0.5\pi_2\\\pi_2=0.5\pi_1+0.5\pi_3\\\pi_3=0.5\pi_2+0.5\pi_3\end{cases}\quad\Rightarrow\quad\pi=\Big(\tfrac13,\tfrac13,\tfrac13\Big)`)}
        <p>所以 {m(t`\lim_{n\to\infty}p_{ij}^{(n)}=\frac13`)}：不论从哪个状态出发，很久以后处于 1、2、3 的概率都是 {m(t`\frac13`)}。</p>
      </>,
    },
    {
      id: 'bus-stations',
      title: '例 5.3.5 · 六个车站的长期比例',
      question: <p>6 个车站之间的公路连接为：1–2、1–6、2–3、2–6、3–4、4–5、4–6、5–6。汽车每天从所在站等可能地开往任一相邻车站，在夜晚留宿。求很长时间后各站留宿汽车的比例。</p>,
      solution: <>
        <p>以 {m('X_n')} 记第 {m('n')} 天汽车留宿的车站，这是图上的随机游动，{m(t`p_{ij}=1/(\text{站 }i\text{ 的邻站数})`)}：</p>
        {d(t`P=\begin{pmatrix}0&\frac12&0&0&0&\frac12\\\frac13&0&\frac13&0&0&\frac13\\0&\frac12&0&\frac12&0&0\\0&0&\frac13&0&\frac13&\frac13\\0&0&0&\frac12&0&\frac12\\\frac14&\frac14&0&\frac14&\frac14&0\end{pmatrix}`)}
        <p>解 {m(t`\pi P=\pi,\ \sum\pi_i=1`)} 得</p>
        {d(t`\pi=\Big(\tfrac18,\tfrac3{16},\tfrac18,\tfrac3{16},\tfrac18,\tfrac14\Big)`)}
        <p><b>快速验证</b>：图上随机游动的平稳分布与每个站的邻站数成正比。各站邻站数为 2、3、2、3、2、4，共 16，正好是 {m(t`\pi`)}。各站可按这个比例设置服务规模。</p>
      </>,
    },
    {
      id: 'black-ball',
      title: '例 5.3.6 · 黑球在哪个袋子',
      question: <p>甲袋中有 {m('k')} 个白球和 1 个黑球，乙袋中有 {m('k+1')} 个白球。每次从两袋中各任取一球，交换后放入对方袋中。证明经过 {m('n')} 次交换后黑球仍在甲袋中的概率 {m('p_n')} 满足 {m(t`\lim_{n\to\infty}p_n=\frac12`)}。</p>,
      solution: <>
        <p>以 {m('X_n')} 表示第 {m('n')} 次交换后甲袋中的黑球数，状态 {m(t`S=\{0,1\}`)}（0：黑球在乙袋，1：黑球在甲袋）。黑球所在的袋子有 {m('k+1')} 个球，黑球被取出（从而换袋）的概率是 {m(t`\frac1{k+1}`)}：</p>
        {d(t`P=\begin{pmatrix}\frac{k}{k+1}&\frac1{k+1}\\\frac1{k+1}&\frac{k}{k+1}\end{pmatrix}`)}
        <p>平稳分布满足 {m(t`\pi_0=\frac{k}{k+1}\pi_0+\frac1{k+1}\pi_1`)}，即 {m(t`\pi_0=\pi_1`)}，加上 {m(t`\pi_0+\pi_1=1`)} 得 {m(t`\pi=(\frac12,\frac12)`)}。链有限、不可约、有自环，是遍历链，故</p>
        {d(t`\lim_{n\to\infty}p_n=\lim_{n\to\infty}P\{X_n=1\}=\pi_1=\frac12`)}
      </>,
    },
    {
      id: 'sales-forecast',
      title: '例 5.3.7 · 商品畅销还是滞销',
      question: <>
        <p>某商品在国外连续 24 个季度的销售情况（1 = 畅销，2 = 滞销）：</p>
        <p>1, 1, 2, 1, 2, 2, 1, 1, 1, 2, 1, 2, 1, 1, 2, 2, 1, 1, 2, 1, 2, 1, 1, 1</p>
        <p>设销售情况满足时齐性与马尔可夫性。(1) 确定一步转移矩阵；(2) 如果现在畅销，预测之后第四个季度的销售状况；(3) 如果影响销售的因素不变，预测长期的销售状况。</p>
      </>,
      solution: <>
        <p><b>(1)</b> 数相邻两季度的转移次数（共 23 次）：1→1 有 7 次，1→2 有 7 次，2→1 有 7 次，2→2 有 2 次。用频率估计概率：</p>
        {d(t`p_{11}=p_{12}=\tfrac7{14}=\tfrac12,\quad p_{21}=\tfrac79,\ p_{22}=\tfrac29,\qquad P=\begin{pmatrix}\frac12&\frac12\\\frac79&\frac29\end{pmatrix}`)}
        <p><b>(2)</b></p>
        {d(t`P^{(4)}=P^4\approx\begin{pmatrix}0.611&0.389\\0.605&0.395\end{pmatrix},\qquad p_{11}^{(4)}=0.611>p_{12}^{(4)}=0.389`)}
        <p>现在畅销，第四个季度将以概率约 0.611 畅销。</p>
        <p><b>(3)</b> 解平稳方程：</p>
        {d(t`\begin{cases}\pi_1=\frac12\pi_1+\frac79\pi_2\\\pi_2=\frac12\pi_1+\frac29\pi_2\\\pi_1+\pi_2=1\end{cases}\quad\Rightarrow\quad\pi=\Big(\tfrac{14}{23},\tfrac9{23}\Big)`)}
        <p>长期下去，该商品将以 {m(t`\frac{14}{23}\approx0.609`)} 的概率畅销。注意 (2) 的 {m('P^4')} 两行已经很接近 {m(t`\pi`)}。</p>
      </>,
    },
  ],
};
