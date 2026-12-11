export const stochasticChapters = [
  { key: 'probability', file: 'probability.html', name: '概率论基础' },
  { key: 'processes', file: 'processes.html', name: '随机过程的概念与类型' },
  { key: 'poisson', file: 'poisson.html', name: '泊松过程' },
  { key: 'discrete', file: 'discrete.html', name: '离散时间马尔可夫链' },
  { key: 'continuous', file: 'continuous.html', name: '连续时间马尔可夫链' },
];

export const queuePage = { key: 'queueing', file: 'queueing.html', name: '排队过程' };

export const optimizationChapters = [
  { key: 'optimizationBasics', file: 'optimization-basics.html', name: '最优化基础' },
  { key: 'lineSearch', file: 'line-search.html', name: '线搜索' },
  { key: 'newton', file: 'newton.html', name: '最速下降与牛顿法' },
  { key: 'conjugateGradient', file: 'conjugate-gradient.html', name: '共轭梯度法' },
  { key: 'quasiNewton', file: 'quasi-newton.html', name: '拟牛顿法' },
];

export const chapterPages = [...stochasticChapters, queuePage, ...optimizationChapters];
