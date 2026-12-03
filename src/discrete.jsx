import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const discrete = {
  topics: [
    {
      id: 'transition',
      title: '马尔可夫性与转移矩阵',
      body: <>
        <p>离散时间马尔可夫链的时间取步数 {m(t`n=0,1,2,\ldots`)}，状态空间有限或可数。核心特征是<strong>马尔可夫性（无后效性）</strong>：一旦知道了当前第 {m('n')} 步处在哪个状态，下一步跳到各状态的概率就只由<strong>现在这一步</strong>决定，与之前是怎么走过来的历史路径无关：</p>
        {d(t`\begin{aligned}
          &\Pr(X_{n+1}=j\mid X_0,\ldots,X_n)\\
          &\qquad=\Pr(X_{n+1}=j\mid X_n)
        \end{aligned}`)}
        <p>（顺便一提：一列相互独立的离散随机变量天然满足马尔可夫性；若还同分布，转移矩阵的每一行就都是同一个分布。）</p>
        <p>如果一步转移概率 {m(t`p_{ij}=\Pr(X_{n+1}=j\mid X_n=i)`)} 不随步数 {m('n')} 变化，就称为<strong>时齐马尔可夫链</strong>。把所有一步转移概率排成<strong>转移矩阵</strong> {m(t`P=(p_{ij})`)}：行号 {m('i')} 表示“出发状态”，列号 {m('j')} 表示“到达状态”，矩阵元素全非负，且<strong>每一行加起来都等于 {m('1')}</strong>。</p>
        <p>从状态 {m('i')} 出发，走 {m('n')} 步后落在状态 {m('j')} 的概率记为<strong>{m('n')} 步转移概率</strong> {m(t`p_{ij}^{(n)}=\Pr(X_n=j\mid X_0=i)`)}。把 {m('m+n')} 步的路程从第 {m('m')} 步断开，按第 {m('m')} 步经过哪个中间状态 {m('k')} 用全概率公式加总，就得到 <strong>C–K 方程（Chapman–Kolmogorov 方程）</strong>——写成矩阵乘法就是：{m('n')} 步转移矩阵正好是一步转移矩阵的 {m('n')} 次幂 {m('P^n')}：</p>
        {d(t`\begin{gathered}
          p_{ij}^{(m+n)}=\sum_k p_{ik}^{(m)}p_{kj}^{(n)}\\
          P^{(0)}=I,\qquad P^{(n)}=P^n
        \end{gathered}`)}
      </>,
    },
    {
      id: 'distributions',
      title: '初始分布、时刻分布与路径概率',
      body: <>
        <p>做题时注意区分“条件转移概率”和“某一步的无条件分布”：{m('P^n')} 的第 {m('i')} 行只是假定从 {m('X_0=i')} 出发时的去向分布；如果第 {m('0')} 步本身按初始分布行向量 {m(t`\alpha=(\alpha_i)`)} 随机起步，那么第 {m('n')} 步处于各状态的无条件概率行向量 {m(t`\alpha^{(n)}`)}，要把行向量 {m(t`\alpha`)} 乘在 {m('P^n')} 左边（即对所有可能的起点做全概率加权）：</p>
        {d(t`\begin{gathered}
          \alpha^{(n)}=\alpha P^n=\alpha^{(n-1)}P\quad(n\ge1)\\
          \alpha^{(n)}_j=\sum_i\alpha_i p_{ij}^{(n)}
        \end{gathered}`)}
        <p>求若干个时刻 {m(t`0\le n_0<\cdots<n_k`)} 依次落在指定状态上的联合概率时，顺着时间轴一段段乘起来即可：先取首个观测时刻 {m('n_0')} 处在 {m('i_0')} 的无条件概率，再连乘相邻两次观测之间的多步转移概率（相邻时刻差 {m('1')} 步时，乘的就是一步转移概率 {m('p_{ij}')}）：</p>
        {d(t`\begin{aligned}
          &\Pr(X_{n_0}=i_0,\ldots,X_{n_k}=i_k)\\
          &\qquad=\alpha^{(n_0)}_{i_0}
          \prod_{r=1}^{k}p_{i_{r-1}i_r}^{(n_r-n_{r-1})}
        \end{aligned}`)}
        <p>这也说明：<strong>初始分布 {m(t`\alpha`)} 加上一步转移矩阵 {m('P')}，就已经完全决定了整条时齐马尔可夫链的所有有限维分布</strong>。</p>
      </>,
    },
    {
      id: 'classification',
      title: '可达、互通与闭类',
      body: <>
        <p>把每个状态画成节点，只要一步概率 {m(t`p_{ij}>0`)} 就从 {m('i')} 向 {m('j')} 画一条有向箭头，就得到<strong>状态转移图</strong>。若存在步数 {m(t`n\ge0`)} 使 {m(t`p_{ij}^{(n)}>0`)}（图上能顺着箭头从 {m('i')} 走到 {m('j')}；约定 {m('n=0')} 时自己可达自己），称 {m('i')} <strong>可达</strong> {m('j')}，记作 {m(t`i\to j`)}。如果 {m('i')} 能走到 {m('j')}、{m('j')} 也能走回 {m('i')}，就称两状态<strong>互通</strong>（{m(t`i\leftrightarrow j`)}）。互通是一种等价关系，可以把全体状态划分成若干个互不相交的<strong>互通类</strong>。</p>
        <p>如果整条链只有一个互通类（任意两个状态都能互相走到），称为<strong>不可约链</strong>。若某个状态子集 {m('C')} 满足“只进不出”——没有从 {m('C')} 内部指向外部的有向边，则称 {m('C')} 为<strong>闭集</strong>；既互通又是闭集的子集称为<strong>不可约闭类</strong>。特别地，满足 {m('p_{ii}=1')} 的状态一旦进去就永远出不来，称为<strong>吸收态</strong>，它自己单独构成一个闭类。</p>
      </>,
    },
    {
      id: 'return',
      title: '首达概率与首达时间',
      body: <>
        <p>记 {m(t`\Pr_i`)}、{m(t`\mathbb E_i`)} 为从状态 {m('i')} 出发的条件概率与条件期望。令 {m(t`T_j^+=\inf\{n\ge1:X_n=j\}`)} 表示出发后（至少走一步）<strong>首次到达</strong>状态 {m('j')} 所用的步数（当 {m('i=j')} 时就是<strong>首次返回步数</strong>）。恰好在第 {m('n')} 步第一次到达 {m('j')} 的概率记为 {m(t`f_{ij}^{(n)}=\Pr_i(T_j^+=n)`)}，对所有步数求和就得到从 {m('i')} 出发<strong>迟早能到达 {m('j')} 的总概率</strong> {m('f_{ij}')}：</p>
        {d(t`\begin{gathered}
          f_{ij}=\sum_{n\ge1}f_{ij}^{(n)},\qquad f_{ij}^{(1)}=p_{ij}\\
          f_{ij}^{(n+1)}=\sum_{k\ne j}p_{ik}f_{kj}^{(n)}\\
          p_{ij}^{(n)}=\sum_{\ell=1}^{n} f_{ij}^{(\ell)}p_{jj}^{(n-\ell)}
        \end{gathered}`)}
        <p>上面第二行是按“第一步先跳去哪个不等于 {m('j')} 的状态 {m('k')}”分类递推；第三行则是把“第 {m('n')} 步位于 {m('j')}”这一事件，按“究竟在第 {m(t`\ell`)} 步首次到达 {m('j')}，随后再用剩下的 {m(t`n-\ell`)} 步从 {m('j')} 回到 {m('j')}（中途允许离开再回来）”进行不重不漏的拆分。</p>
        <p>实战中求“撞进目标集合 {m('A')} 的概率 {m('h_i')}”或“平均需要多少步撞进 {m('A')}（记为 {m('m_i')}）”，最通用的方法是<strong>一步分析法</strong>：记 {m(t`T_A=\inf\{n\ge0:X_n\in A\}`)}，起点已经在 {m('A')} 内时显然有 {m(t`h_i=1,\ m_i=0`)}；起点在 {m('A')} 外时，往外先迈一步（步数先加 {m('1')}），按一步落点列线性方程组求解（无穷状态时取最小非负解）：</p>
        {d(t`\begin{aligned}
          h_i&=\sum_j p_{ij}h_j\\
          m_i&=1+\sum_j p_{ij}m_j
        \end{aligned}`)}
      </>,
    },
    {
      id: 'recurrence',
      title: '常返性与判别',
      body: <>
        <p>从状态 {m('i')} 出发，按“将来能不能保证回到 {m('i')}”把状态分为两类：若首次返回概率 {m('f_{ii}=1')}，称为<strong>常返态</strong>——一旦回来，过程就像从头开始，因此常返态以概率 {m('1')} 会回来<strong>无穷多次</strong>；若 {m('f_{ii}<1')}（哪怕只有一点概率一去不返），称为<strong>暂留态（非常返态）</strong>，将来访问它的总次数有限，最终永久离开。在常返态内部，再看平均返回步数 {m(t`\mu_i=\sum_{n\ge1}n f_{ii}^{(n)}`)}：若 {m(t`\mu_i<\infty`)} 称为<strong>正常返</strong>，若 {m(t`\mu_i=\infty`)}（虽然必回，但平均等待步数无穷大）称为<strong>零常返</strong>。</p>
        <p>定义母函数 {m(t`U_i(z)=\sum_{n\ge0}p_{ii}^{(n)}z^n`)} 与 {m(t`F_i(z)=\sum_{n\ge1}f_{ii}^{(n)}z^n`)}，利用上一节的首达分解式可以得到两者的关系，令 {m(t`z\uparrow1`)} 就推出最常用的<strong>级数判别准则</strong>——直接看对角元级数发散还是收敛：</p>
        {d(t`\begin{gathered}
          U_i(z)=\frac{1}{1-F_i(z)}\quad(0\le z<1)\\
          \sum_{n\ge0}p_{ii}^{(n)}=\infty\ \Longleftrightarrow\ f_{ii}=1
        \end{gathered}`)}
        <p>当 {m('i')} 是暂留态时，级数和收敛为 {m(t`1/(1-f_{ii})`)}，恰好等于从 {m('i')} 出发一辈子访问 {m('i')} 的平均总次数（含第 {m('0')} 步）。记住一条极其省事的性质：<strong>常返、正常返、零常返和暂留全都是“互通类的共同属性”</strong>——同一个互通类里的所有状态属性完全相同。</p>
      </>,
    },
    {
      id: 'decomposition',
      title: '状态空间分解与周期',
      body: <>
        <p>任何马尔可夫链的状态空间都可以唯一分解为：<strong>全体暂留态集合 {m('D')}，加上若干个互不相交的常返闭类 {m(t`C_1,C_2,\ldots`)}</strong>。一旦走进某个常返闭类就再也不会离开，并会以概率 {m('1')} 走遍该类里的每一个状态。对于<strong>有限状态链</strong>，有两条做题必用的简化结论：① <strong>有限链绝不存在零常返态</strong>（只要常返就一定是正常返，且至少存在一个正常返闭类）；② 从暂留态出发，最终以概率 {m('1')} 会进入某个常返闭类。</p>
        <p>状态 {m('i')} 的<strong>周期</strong> {m('d(i)')}，定义为所有可能返回自身的正步数的最大公约数：</p>
        {d(t`d(i)=\gcd\{n\ge1:p_{ii}^{(n)}>0\}`)}
        <p>互通状态的周期必相同。{m('d(i)=1')} 时称为<strong>非周期</strong>——考场上最快的判断技巧是看对角线：<strong>只要状态 {m('i')} 有自环（{m('p_{ii}>0')}），{m('1')} 步就能回自己，周期立刻是 {m('1')}</strong>，它所在的整个互通类也就都是非周期的。若不可约链的周期 {m('d>1')}，可以把状态空间切成 {m('d')} 个循环小组 {m(t`G_0,\ldots,G_{d-1}`)}，每走一步依次跳到下一组；如果每隔 {m('d')} 步才观测一次（转移矩阵变为 {m('P^d')}），在每个小组上就是一条不可约非周期链。</p>
      </>,
    },
    {
      id: 'asymptotic',
      title: '转移概率的极限',
      body: <>
        <p>当步数 {m(t`n\to\infty`)} 时，多步转移概率 {m(t`p_{ij}^{(n)}`)} 的长期趋势分三种情况：若目标状态 {m('j')} 是<strong>暂留态或零常返态</strong>，则不论从哪儿出发都有 {m(t`p_{ij}^{(n)}\to0`)}。</p>
        <p>若 {m('j')} 是<strong>正常返态</strong>且周期为 {m('d')}，单看每一步的概率可能会按周期 {m('d')} 轮流振荡（记 {m(t`f_{ij}[r]`)} 为首次到达 {m('j')} 的步数除以 {m('d')} 余 {m('r')} 的概率），但如果把前 {m('n')} 步的概率取算术平均，振荡会被抹平，稳定收敛到 {m(t`f_{ij}/\mu_j`)}：</p>
        {d(t`\begin{gathered}
          \lim_{n\to\infty}p_{ij}^{(nd+r)}
          =\frac{d f_{ij}[r]}{\mu_j}\\
          \lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{n}p_{ij}^{(k)}
          =\frac{f_{ij}}{\mu_j}
        \end{gathered}`)}
        <p>最重要也最常考的是<strong>遍历链</strong>（同时满足<strong>不可约、正常返、非周期</strong>）：此时没有周期振荡，也彻底忘掉了起点 {m('i')}，直接有 {m(t`p_{ij}^{(n)}\to1/\mu_j`)}（即 {m('P^n')} 的每一行都趋向同一个正向量）。对有限状态链，只要存在某个正整数 {m('k')} 使 {m('P^k')} 的<strong>所有元素全都严格大于 {m('0')}</strong>，就能一步断定它是遍历链。</p>
      </>,
    },
    {
      id: 'stationary',
      title: '平稳分布与遍历性',
      body: <>
        <p>如果概率分布行向量 {m(t`\pi=(\pi_j)`)} 满足“从它出发走一步，分布仍然保持不变”，即满足下面的线性方程组与归一化条件，就称 {m(t`\pi`)} 为<strong>平稳分布</strong>：</p>
        {d(t`\pi P=\pi,\qquad \sum_j\pi_j=1,\qquad\pi_j\ge0`)}
        <p>除了硬解 {m(t`\pi P=\pi`)}，做生灭链或树形图题目时可以先试更强的<strong>细致平衡条件</strong>：{m(t`\pi_i p_{ij}=\pi_j p_{ji}`)}（任意两态之间往返的概率流量相等）。只要能找到满足细致平衡且归一化的 {m(t`\pi`)}，对 {m('i')} 求和就自动满足 {m(t`\pi P=\pi`)}，按比例顺推一步到位。</p>
        <p>把平稳分布、常返性与极限串成一句话：对<strong>不可约链</strong>，<strong>存在平稳分布 {m(t`\Longleftrightarrow`)} 链是正常返的</strong>，此时平稳分布唯一，且 {m(t`\pi_j=1/\mu_j`)}（平均每 {m(t`\mu_j`)} 步回来一次，长期处于 {m('j')} 的比例自然是 {m(t`1/\mu_j`)}）。注意<strong>有唯一平稳分布还不能保证极限收敛</strong>（周期链会来回摆动）；只有再加上<strong>非周期</strong>（即遍历链），才有对任意初始分布 {m(t`\alpha`)} 都成立极限 {m(t`\alpha P^n\to\pi`)}。至于有限可约链，暂留态在平稳分布中的概率必为 {m('0')}，整条链的平稳分布由各个闭类各自的平稳分布加权组合而成。</p>
      </>,
    },
    {
      id: 'boundaries',
      title: '随机游动与离散生灭链',
      body: <>
        <p><strong>一维简单随机游动</strong>：质点在整数轴上每步以概率 {m('p')} 向右走 {m('+1')}，以概率 {m('q=1-p')} 向左走 {m('-1')}。走 {m('n')} 步从 {m('i')} 到 {m('j')}，设向右走了 {m('r')} 步、向左走了 {m('n-r')} 步，由净位移 {m('2r-n=j-i')} 解出 {m('r=(n+j-i)/2')}：只有当 {m('r')} 是 {m('[0,n]')} 内的整数时概率才为 {m(t`\binom nr p^r q^{n-r}`)}，奇偶性对不上或步数不够时概率均为 {m('0')}。</p>
        <p><strong>离散生灭链</strong>：每一步最多移动到相邻状态——从 {m('i')} 退到 {m('i-1')} 的概率为 {m('a_i')}，进到 {m('i+1')} 的概率为 {m('b_i')}，留在原地的概率为 {m('1-a_i-b_i')}。遇到带边界的随机游动时要看清题意：<strong>吸收边界</strong>是一旦触边就永远停住（对角元为 {m('1')}）；<strong>反射边界</strong>是触边后留在原地或强制弹回相邻内点。对非负整数 {m(t`\{0,1,2,\ldots\}`)} 上的不可约生灭链（{m('a_0=0')}），记 {m(t`\beta_0=1`)}、{m(t`\beta_k=\prod_{r=1}^{k}a_r/b_r`)}，则整条链常返当且仅当级数 {m(t`\sum_{k\ge0}\beta_k=\infty`)}。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'two-state-steps',
      title: '两状态链的多步概率',
      diagram: 'discrete',
      question: <>
        <p>设状态空间为 {m(t`\{1,2\}`)}，初始分布为 {m(t`\alpha=(3/5,\,2/5)`)}，一步转移矩阵为</p>
        {d(t`P=\begin{pmatrix}2/3&1/3\\1/2&1/2\end{pmatrix}.`)}
        <ol>
          <li>计算 {m(t`\Pr(X_0=1,X_1=2,X_2=2)`)}。</li>
          <li>求第 1 步及第 2 步的边缘分布。</li>
          <li>计算 {m(t`\Pr(X_1=1,X_3=2)`)}。</li>
        </ol>
      </>,
      solution: <>
        <ol>
          <li>按路径相乘，{m(t`\alpha_1 p_{12}p_{22}=\tfrac35\cdot\tfrac13\cdot\tfrac12=\tfrac1{10}`)}。</li>
          <li>{m(t`\alpha P=\alpha`)}，所以 {m(t`\alpha P^2=\alpha`)}，两个时刻的分布都是 {m(t`(3/5,\,2/5)`)}。</li>
          <li>从时刻 1 到时刻 3 间隔两步，{m(t`p_{12}^{(2)}=\tfrac23\cdot\tfrac13+\tfrac13\cdot\tfrac12=\tfrac7{18}`)}。联合概率为 {m(t`\tfrac35\cdot\tfrac7{18}=\tfrac7{30}`)}。</li>
        </ol>
      </>,
    },
    {
      id: 'ruin',
      title: '赌徒破产',
      question: <p>甲有 {m('a')} 元，乙有 {m('b')} 元，{m(t`a,b`)} 均为正整数。每局输者付给赢者 1 元，无和局，直至一方输光。每局甲赢的概率为 {m('p')}，输的概率为 {m(t`q=1-p`)}。求甲输光的概率。</p>,
      solution: <>
        <p>设 {m(t`N=a+b`)}，令 {m('u_i')} 为甲从 {m('i')} 元出发先触及 0 的概率。第一步分析给出</p>
        {d(t`\begin{gathered}u_i=pu_{i+1}+qu_{i-1}\\u_0=1,\qquad u_N=0.\end{gathered}`)}
        <p>当 {m(t`0<p<1`)}，相邻差满足 {m(t`u_{i+1}-u_i=(q/p)(u_i-u_{i-1})`)}。令 {m('r=q/p')}，代入边界得到</p>
        {d(t`u_a=\begin{cases}1-a/N,&p=q,\\[3pt]\dfrac{r^a-r^N}{1-r^N},&p\ne q.\end{cases}`)}
        <p>退化情形 {m('p=0')} 时必输光，{m('p=1')} 时输光概率为 0。</p>
      </>,
    },
    {
      id: 'weather',
      title: '天气预报',
      question: <>
        <p>记 {m('R')} 为有雨，{m('N')} 为无雨。若昨天和今天依次为 {m(t`RR,NR,RN,NN`)}，则明天有雨的概率分别为 0.7、0.5、0.4、0.2。已知周一、周二都下雨，求周四下雨的概率。</p>
      </>,
      solution: <>
        <p>用最近两天定义状态，按 {m(t`RR,NR,RN,NN`)} 排列。转移后，今天的天气成为新状态的第一项。</p>
        {d(t`P=\begin{pmatrix}
          0.7&0&0.3&0\\
          0.5&0&0.5&0\\
          0&0.4&0&0.6\\
          0&0.2&0&0.8
        \end{pmatrix}.`)}
        <p>周二状态为 {m('RR')}，到周四经过两步。有雨对应 {m('RR')} 或 {m('NR')}，概率为 {m(t`0.7^2+0.3\cdot0.4=0.61`)}。</p>
      </>,
    },
    {
      id: 'closed-classes',
      title: '五状态链的分解',
      question: <>
        <p>按状态 1 至 5 排列，下列链有哪些闭类及暂留态？从状态 5 出发，最终进入各闭类的概率是多少？</p>
        {d(t`P=\tfrac12\begin{pmatrix}
          1&0&0&1&0\\
          1&0&1&0&0\\
          0&0&2&0&0\\
          2&0&0&0&0\\
          0&2&0&0&0
        \end{pmatrix}.`)}
      </>,
      solution: <p>{m(t`\{1,4\}`)} 与 {m(t`\{3\}`)} 是闭类，2 与 5 是暂留态。从 5 必先到 2，再分别以 {m('1/2')} 的概率跳到 1 或 3，因此进入两个闭类的概率各为 {m('1/2')}。</p>,
    },
    {
      id: 'periodic',
      title: '四状态链的周期',
      question: <>
        <p>时齐马尔可夫链的状态空间为 {m(t`\{1,2,3,4\}`)}，一步转移矩阵如下。画出状态转移图，判断是否有周期性。</p>
        {d(t`P=\tfrac12\begin{pmatrix}0&0&1&1\\0&0&1&1\\1&1&0&0\\1&1&0&0\end{pmatrix}.`)}
      </>,
      solution: <p>图中每个 {m(t`\{1,2\}`)} 内的状态都与 {m(t`\{3,4\}`)} 内的两个状态双向相连，每条边概率为 {m('1/2')}。每步必换组，奇数步无法返回，两步即可返回，各状态周期均为 2。</p>,
    },
    {
      id: 'reflecting',
      title: '反射边界与平稳分布',
      question: <>
        <p>考虑状态 {m(t`\{1,2,3\}`)} 上的随机游动。向右概率为 {m('p')}，向左概率为 {m(t`q=1-p`)}，且 {m(t`0<p<1`)}。若一步越界，就留在原地。写出转移矩阵，判断是否遍历，并求平稳分布。</p>
      </>,
      solution: <>
        {d(t`P=\begin{pmatrix}q&p&0\\q&0&p\\0&q&p\end{pmatrix}.`)}
        <p>相邻状态双向可达，链有限且不可约。边界存在自环，所以全链非周期，转移概率收敛到唯一平稳分布。</p>
        <p>两条边分别满足 {m(t`\pi_1p=\pi_2q`)} 和 {m(t`\pi_2p=\pi_3q`)}。令 {m('r=p/q')} 并归一化。</p>
        {d(t`\pi=\frac{(1,\,r,\,r^2)}{1+r+r^2}.`)}
      </>,
    },
  ],
};
