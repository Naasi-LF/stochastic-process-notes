import { Math } from './Math.jsx';

const m = (tex) => <Math tex={tex} />;
const d = (tex) => <Math tex={tex} display />;
const t = String.raw;

export const queueing = {
  topics: [
    {
      id: 'queue-model',
      title: '排队模型与性能指标',
      body: <>
        <p>记 {m('X(t)')} 为时刻 {m('t')} <strong>整个系统里的总人数</strong>（注意包含<strong>正在窗口接受服务的人 + 在后面排队干等的人</strong>）。Kendall 分类记号 <strong>A / B / s / K</strong> 四项依次表示：到达间隔分布 / 服务时间分布 / 并行服务台个数 {m('s')} / 系统最多容纳的总人数 {m('K')}（省略 {m('K')} 时默认容量无限）。字母 <strong>M</strong> 代表无记忆性（Markov），即到达间隔服从指数分布（等价于泊松到达）、服务时间也服从指数分布。</p>
        <p>设顾客外部到达率为 {m(t`\lambda`)}，单个服务台的服务速率为 {m(t`\mu`)}（即平均每人服务时长为 {m(t`1/\mu`)}）。当系统达到稳态、处于人数 {m('n')} 的概率为 {m(t`\pi_n`)} 时，若 {m(t`n\le s`)} 则所有人都在窗口接受服务，排队人数为 {m('0')}；若 {m('n>s')}，则有 {m('s')} 人在服务、{m('n-s')} 人在排队（统一记为 {m(t`(n-s)^+=\max(n-s,0)`)}）。排队论最核心的<strong>四个稳态指标</strong>一定要分清“全系统”与“纯排队区”（下角标带 {m('q')} 代表 queue，只算干等的部分）：</p>
        {d(t`L=\sum_{n\ge0}n\pi_n,\qquad L_q=\sum_{n\ge0}(n-s)^+\pi_n`)}
        <p>其中 <strong>{m('L')} 是平均系统总人数（队长），{m('L_q')} 是平均排队等待人数（等待队长）；{m('W')} 是每位进场顾客在系统里的平均逗留总时间（排队 + 服务），{m('W_q')} 是平均纯排队等待时间</strong>（容量有限时求和上界取到 {m('K')}）。</p>
      </>,
    },
    {
      id: 'little',
      title: 'Little 定律与有效到达率',
      body: <>
        <p>求出稳态分布 {m(t`\pi_n`)} 后通常先算人数 {m('L')} 和 {m('L_q')}，而平均时间 {m('W')} 和 {m('W_q')} 不用再去求复杂的时间分布积分，直接套<strong>Little（利特尔）定律</strong>就能换算：<strong>平均滞留人数 = 有效到达率 × 平均滞留时间</strong>，这一规律对“整个系统”和“纯排队区”同时成立：</p>
        {d(t`L=\lambda_{\mathrm e}W,\qquad L_q=\lambda_{\mathrm e}W_q`)}
        <p>用 Little 公式最容易踩坑的地方是分母究竟除 {m(t`\lambda`)} 还是 {m(t`\lambda_{\mathrm e}`)}：这里的 {m(t`\lambda_{\mathrm e}`)} 是<strong>有效到达率（实际成功进入系统的顾客平均速率）</strong>。当容量无限（来者不拒）时，{m(t`\lambda_{\mathrm e}=\lambda`)}；但在有限容量 {m('M/M/s/K')} 模型中，一旦系统满员（处于状态 {m('K')}）新来的顾客就会被拒之门外——由于泊松到达具有“到达者看到的稳态分布等于时间平均稳态分布（PASTA）”的性质，顾客被拒绝（阻塞）的概率就是满员概率 {m(t`\pi_K`)}，因此<strong>有效到达率为 {m(t`\lambda_{\mathrm e}=\lambda(1-\pi_K)`)}</strong>。此外，只要进场顾客不中途退队且每人只服务一次，逗留时间自然等于等待时间加一次平均服务时间：{m(t`W=W_q+1/\mu`)}（注意进门无需排队就直接服务的人，其等待时间记为 {m('0')}，也要算进 {m('W_q')} 的分母人数里）。</p>
      </>,
    },
    {
      id: 'queue-generator',
      title: '生成矩阵与稳态平衡',
      body: <>
        <p>{m('M/M/s/K')} 本质上就是一个标准的<strong>生灭过程</strong>：状态 {m('n')} 表示系统人数，未满员（{m('n<K')}）时新顾客以速率 {m(t`\lambda`)} 进场使人数加 {m('1')}（满员时再来人直接流失，不改变状态）；同时当前有 {m(t`\min(n,s)`)} 个窗口正在忙碌，合起来以总速率 {m(t`\mu_n=\min(n,s)\mu`)} 完成服务使人数减 {m('1')}：</p>
        {d(t`\begin{gathered}
          q_{n,n+1}=\lambda_n,\qquad q_{n,n-1}=\mu_n\\
          q_{nn}=-(\lambda_n+\mu_n)
        \end{gathered}`)}
        <p>其中 {m(t`\lambda_n=\lambda\mathbf 1_{\{n<K\}}`)}（无限容量时对所有 {m(t`n\ge0`)} 都有 {m(t`\lambda_n=\lambda`)}）。直接套上一章生灭过程的<strong>相邻流量平衡式 {m(t`\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}`)}</strong>，算出比例权重 {m('w_n')} 再归一化，就能通杀所有 {m('M/M/s/K')} 稳态分布：</p>
        {d(t`\begin{gathered}
          \pi_n\lambda_n=\pi_{n+1}\mu_{n+1}\\
          w_0=1,\qquad w_n=\prod_{j=0}^{n-1}\frac{\lambda_j}{\mu_{j+1}}\\
          \pi_n=\frac{w_n}{\sum_j w_j}
        \end{gathered}`)}
        <p>注意稳态存在条件：<strong>有限容量 {m('K<\infty')} 时只有有限项求和，无论 {m(t`\lambda`)} 比 {m(t`\mu`)} 大多少都一定存在唯一稳态</strong>（来得太快无非是大部分人被拒之门外）；而<strong>无限容量 {m('K=\infty')} 时必须满足总服务能力大于到达率</strong>，否则队伍会越排越长永无止境，不存在稳态。</p>
      </>,
    },
    {
      id: 'single-server',
      title: '单服务台 M/M/1',
      body: <>
        <p>最基础的单窗口无限容量模型 {m('M/M/1')} 中，记服务强度（利用率）为 {m(t`\rho=\lambda/\mu`)}。只有当 <strong>{m(t`\rho<1`)}（即 {m(t`\lambda<\mu`)}，服务得比来得快）</strong>时系统才有稳态：此时权重为等比数列 {m(t`w_n=\rho^n`)}，归一化后稳态人数服从几何分布 {m(t`\pi_n=(1-\rho)\rho^n`)}（{m(t`n\ge0`)}）。其中窗口空闲的概率是 {m(t`\pi_0=1-\rho`)}，窗口忙碌的概率正好就是 {m(t`\rho`)}。四个核心指标建议直接熟记：</p>
        {d(t`\begin{gathered}
          L=\frac{\rho}{1-\rho}=\frac{\lambda}{\mu-\lambda},\qquad L_q=\frac{\rho^2}{1-\rho}\\
          W=\frac{1}{\mu-\lambda},\qquad
          W_q=\frac{\rho}{\mu-\lambda}
        \end{gathered}`)}
        <p>在先到先服务（FCFS）规则下，稳态顾客在系统里的<strong>总逗留时间 {m('T')} 依然服从指数分布 {m(t`\operatorname{Exp}(\mu-\lambda)`)}</strong>；而纯等待时间 {m('T_q')} 是个混合分布：以概率 {m(t`\pi_0=1-\rho`)} 进门不用等（{m('T_q=0')}），对 {m(t`t\ge0`)} 有尾概率 {m(t`P(T_q>t)=\rho e^{-(\mu-\lambda)t}`)}。</p>
      </>,
    },
    {
      id: 'multiple-servers',
      title: '多服务台与有限容量',
      body: <>
        <p>对 {m('s')} 个并行窗口的模型，记总负载 {m(t`a=\lambda/\mu`)}，单台平均利用率 {m(t`\rho=a/s=\lambda/(s\mu)`)}。写生灭权重时以 {m('n=s')} 为分界线：{m(t`n\le s`)} 时死亡率 {m(t`n\mu`)} 随人数递增，分母出现阶乘 {m('n!')}；一旦 {m('n>s')}，{m('s')} 个窗口全满，死亡率封顶为常数 {m(t`s\mu`)}，往后每多一人权重都乘固定公比 {m(t`\rho`)}：</p>
        {d(t`w_n=\begin{cases}
          a^n/n!,&0\le n\le s,\\
          (a^s/s!)\rho^{n-s},&n>s.
        \end{cases}`)}
        <p>对无限容量的 <strong>{m('M/M/s/\\infty')}</strong>，等比尾巴可求和要求 <strong>{m(t`\rho=\lambda/(s\mu)<1`)}</strong>。新顾客到达时发现窗口全满、<strong>必须排队的概率</strong>就是 {m(t`\sum_{n\ge s}\pi_n`)}，化简后记作 Erlang C 公式 {m(t`C=\pi_s/(1-\rho)`)}，由此可得等待队长与平均等待时间（再加 {m('1/\mu')} 得 {m('W')}，加 {m('a')} 得 {m('L')}）：</p>
        {d(t`L_q=\frac{C\rho}{1-\rho},\qquad W_q=\frac{C}{s\mu-\lambda}`)}
        <p>对有限容量的 <strong>{m('M/M/s/K')}</strong>，直接把上面的权重 {m('w_n')} 截断到 {m('n=K')} 求和归一化即可（特别在单窗口 {m('M/M/1/K')} 且恰有 {m(t`\lambda=\mu`)} 即 {m(t`\rho=1`)} 时，所有权重都是 {m('1')}，状态 {m(t`0,1,\ldots,K`)} 等可能，各占 {m('1/(K+1)')}）；算 {m('W,W_q')} 时别忘了除以有效到达率 {m(t`\lambda_{\mathrm e}=\lambda(1-\pi_K)`)}。</p>
      </>,
    },
    {
      id: 'erlang-loss',
      title: '无等待系统与电话交换',
      body: <>
        <p>当系统容量恰好等于服务台数，即 <strong>{m('M/M/s/s')}（Erlang 损失制 / 电话交换机模型）</strong>时，根本没有等候室：有空闲外线就立刻接通，{m('s')} 条线全占满时新打进来的电话直接听忙音挂断（阻塞流失）。此时没有人排队，恒有 {m('L_q=0')}、{m('W_q=0')}，接通电话的平均逗留时间就是平均通话时长 {m(t`W=1/\mu`)}。</p>
        <p>记 {m(t`a=\lambda/\mu`)}，把权重 {m(t`w_n=a^n/n!`)} 从 {m('0')} 加到 {m('s')}，满线拒接的概率（呼损率 / 阻塞概率）就是著名的 <strong>Erlang B 公式</strong>：</p>
        {d(t`B_s(a)=\pi_s=\frac{a^s/s!}{\sum_{n=0}^s a^n/n!}`)}
        <p>有效接通率为 {m(t`\lambda_{\mathrm e}=\lambda(1-B_s(a))`)}，乘上平均通话时间 {m(t`1/\mu`)} 就得到平均同时占用的线路条数 {m(t`L=a(1-B_s(a))`)}。</p>
      </>,
    },
    {
      id: 'batch-arrivals',
      title: '成批到达',
      body: <>
        <p>如果顾客不是一个一个来，而是<strong>每批固定 {m('b')} 个人结伴到达</strong>（记为 {m(t`M^{[b]}/M/1`)}）：批次按强度为 {m(t`\lambda_b`)} 的泊松过程到达，因此按人头算的总到达率为 {m(t`\lambda=b\lambda_b`)}；单个服务台仍然一个一个服务，速率为 {m(t`\mu`)}。注意它<strong>不再是普通生灭过程</strong>——因为来一批人时状态直接从 {m('n')} 跨跳到 {m('n+b')}（速率 {m(t`\lambda_b`)}），服务完一人时从 {m('n')} 退回 {m('n-1')}（速率 {m(t`\mu`)}）。</p>
        <p>记利用率 {m(t`\rho=b\lambda_b/\mu`)}，无限容量稳态依然要求 {m(t`\rho<1`)}。直接按“流出 = 流入”列全局平衡方程（当 {m('n<b')} 时，约定向下越界的 {m(t`\pi_{n-b}=0`)}）：</p>
        {d(t`\begin{aligned}
          \lambda_b\pi_0&=\mu\pi_1\\
          (\lambda_b+\mu)\pi_n&=\lambda_b\pi_{n-b}+\mu\pi_{n+1}\quad(n\ge1)
        \end{aligned}`)}
        <p>因为不能逐项消元，标准解法是<strong>母函数法</strong>：把第 {m('n')} 个方程乘上 {m('z^n')} 对所有 {m(t`n\ge0`)} 求和，整理出稳态人数母函数 {m(t`G(z)=\sum_{n\ge0}\pi_n z^n`)}，利用 {m('G(1)=1')} 定出空闲概率 {m(t`\pi_0=1-\rho`)}，再在 {m('z=1')} 处求导得出平均队长 {m('L')}（进门那一批人里排在后面的同伴也得等前面的同伴先服务完，所以比单人到达多了个 {m('(b+1)/2')} 因子）：</p>
        {d(t`\begin{gathered}
          G(z)=\frac{1-\rho}{1-(\lambda_b/\mu)(z+\cdots+z^b)}\\
          L=G'(1)=\frac{\rho(b+1)}{2(1-\rho)}\\
          L_q=L-\rho
        \end{gathered}`)}
      </>,
    },
    {
      id: 'finite-source',
      title: '有限源模型与机器维修',
      body: <>
        <p>前面的模型都假设外面的潜在顾客无穷无尽，到达率固定不变；而在<strong>机器看管（有限源模型）</strong>中，车间里总共只有 {m('M')} 台机器，每台正常运转的机器以速率 {m(t`\lambda`)} 独立发生故障，坏了之后送去由 {m('s')} 名维修工修理（每人修复速率 {m(t`\mu`)}）。</p>
        <p>把“坏掉的机器看作进场排队的顾客”，以当前<strong>故障机器总数 {m(t`n\in\{0,1,\ldots,M\}`)}</strong> 为状态。关键区别在于：当已经有 {m('n')} 台趴窝时，车间里只剩 {m('M-n')} 台好机器还在转，因此<strong>新出故障的“到达率”随状态线性递减</strong>：</p>
        {d(t`\lambda_n=(M-n)\lambda,\qquad \mu_n=\min(n,s)\mu`)}
        <p>写出这组 {m(t`\lambda_n,\mu_n`)} 后，后面完全回到有限状态生灭过程的老套路：用相邻平衡算出 {m(t`w_0,\ldots,w_M`)} 并归一化得 {m(t`\pi_n`)}，进而算出平均故障台数 {m('L')} 和平均等待修理台数 {m('L_q')}。如果要用 Little 定律算每台机器坏掉后的平均停机时间 {m('W')}，此时的有效到达率就是长期平均每小时新坏掉的机器数：{m(t`\lambda_{\mathrm e}=\sum_{n=0}^M\lambda_n\pi_n=\lambda(M-L)`)}（正好等于平均在运转的好机器台数 {m('M-L')} 乘单台故障率 {m(t`\lambda`)}）。</p>
      </>,
    },
  ],
  exercises: [
    {
      id: 'one-counter',
      title: '单台服务的四个指标',
      question: <p>顾客按泊松过程以每小时 2 人到达。一个服务台每小时平均服务 3 人，服务时间服从指数分布，队列容量无限。求 {m('L,L_q,W,W_q')}。</p>,
      solution: <>
        <p>{m(t`\rho=2/3<1`)}，由 M/M/1 的稳态公式得到</p>
        {d(t`\begin{gathered}
          L=2,\qquad L_q=4/3\\
          W=1,\qquad W_q=2/3
        \end{gathered}`)}
        <p>两个时间均以小时计，逗留时间包含平均服务时间 {m('1/3')} 小时。</p>
      </>,
    },
    {
      id: 'finite-capacity',
      title: '有限容量与入场顾客的等待',
      question: <p>在 M/M/1/2 中，{m(t`\lambda=\mu=2`)}（每小时），满员拒绝。写出生成矩阵，求阻塞概率、有效到达率，以及入场者的平均逗留和等待时间。</p>,
      solution: <>
        {d(t`Q=\begin{pmatrix}-2&2&0\\2&-4&2\\0&2&-2\end{pmatrix}`)}
        <p>相邻状态双向速率相同，{m(t`\pi_0=\pi_1=\pi_2=1/3`)}。阻塞概率为 {m('1/3')}，{m(t`\lambda_{\mathrm e}=4/3`)}。人数与队长分别为 {m('L=1')} 和 {m('L_q=1/3')}。</p>
        {d(t`W=\frac{1}{4/3}=\frac34,\qquad W_q=\frac{1/3}{4/3}=\frac14`)}
        <p>单位为小时。</p>
      </>,
    },
    {
      id: 'two-counters',
      title: '两台并行服务的等待概率',
      question: <p>在 M/M/2 中，{m(t`\lambda=3`)}、{m(t`\mu=2`)}（每小时）。求到达后必须等待的概率与平均等待时间。</p>,
      solution: <>
        <p>{m('a=3/2')}，{m(t`\rho=3/4`)}。权重总和为 {m(t`1+3/2+(9/8)/(1-3/4)=7`)}，所以 {m(t`\pi_0=1/7`)}。</p>
        {d(t`C=\frac{(9/8)/7}{1-3/4}=\frac{9}{14},\qquad W_q=\frac{9}{14}`)}
        <p>总服务率与到达率相差每小时 1 人，因此平均等待为 {m('9/14')} 小时。</p>
      </>,
    },
    {
      id: 'telephone-switch',
      title: '电话线路的阻塞',
      question: <p>某总机有两条外线。呼叫按每小时 4 次的泊松过程到达，每次通话平均半小时，时间服从指数分布。两线占用时拒接。求被拒绝的概率。</p>,
      solution: <p>这是 M/M/2/2，{m(t`a=4/2=2`)}，状态 {m('0,1,2')} 的权重是 {m('1,2,2')}。因此 Erlang B 阻塞概率为 {m('2/5')}。</p>,
    },
    {
      id: 'arrivals-in-pairs',
      title: '两人一批的客流',
      question: <p>顾客每批两人，以每小时 1 批的泊松过程到达。单台服务率为每小时 3 人，服务时间服从指数分布。求 {m('L,L_q,W,W_q')}。</p>,
      solution: <>
        <p>有效人数到达率为 2 人每小时，{m(t`\rho=2/3`)}。由批到达公式与 Little 定律得</p>
        {d(t`\begin{gathered}
          L=3,\qquad L_q=7/3\\
          W=3/2,\qquad W_q=7/6
        \end{gathered}`)}
        <p>时间以小时计。</p>
      </>,
    },
    {
      id: 'repair-shop',
      title: '三台机器与一名维修工',
      question: <p>3 台独立运行的机器，每台故障率为每小时 1 次。一名维修工的修复率为每小时 2 台。故障和维修时间均为指数分布。求平均故障数和平均等待维修数。</p>,
      solution: <>
        <p>在状态 {m('n')} 的故障率为 {m('3-n')}，正状态的修复率为 2。相邻平衡给出权重 {m(t`(1,3/2,3/2,3/4)`)}。</p>
        {d(t`\pi=\frac{(4,6,6,3)}{19},\qquad L=\frac{27}{19}`)}
        <p>正状态总概率 {m('15/19')} 等于正在维修的平均台数，所以 {m('L_q=12/19')}。</p>
      </>,
    },
  ],
};
