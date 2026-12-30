/* 首页“茶知识速查”：在本地知识条目中即时搜索，不依赖网络或后台服务 */
(function () {
  'use strict';

  var form = document.getElementById('siteSearchForm');
  var input = document.getElementById('siteSearch');
  var panel = document.getElementById('searchResults');
  if (!form || !input || !panel) return;

  var index = [
    {
      title: '绿茶：清汤绿叶，鲜爽回甘',
      category: '茶叶分类',
      description: '不发酵茶，核心工艺是杀青。代表茶有西湖龙井、洞庭碧螺春、信阳毛尖。',
      keywords: '绿茶 龙井 碧螺春 毛尖 不发酵 杀青 清汤绿叶',
      url: 'tea-types.html#green'
    },
    {
      title: '白茶：不炒不揉，毫香清鲜',
      category: '茶叶分类',
      description: '微发酵茶，以萎凋和干燥为主。代表茶有白毫银针、白牡丹、寿眉。',
      keywords: '白茶 白毫银针 白牡丹 寿眉 萎凋 微发酵 福鼎 政和',
      url: 'tea-types.html#white'
    },
    {
      title: '黄茶：多一道“闷黄”',
      category: '茶叶分类',
      description: '轻发酵茶，叶黄汤黄，滋味甜醇。代表茶有君山银针、蒙顶黄芽、霍山黄芽。',
      keywords: '黄茶 闷黄 君山银针 蒙顶黄芽 霍山黄芽 轻发酵',
      url: 'tea-types.html#yellow'
    },
    {
      title: '乌龙茶：半发酵的香气高手',
      category: '茶叶分类',
      description: '做青与焙火带来层次丰富的花香、果香和焙火香。代表茶有铁观音、武夷岩茶、凤凰单丛。',
      keywords: '乌龙茶 青茶 铁观音 大红袍 武夷岩茶 凤凰单丛 半发酵 摇青 做青',
      url: 'tea-types.html#oolong'
    },
    {
      title: '红茶：红汤红叶，甜香温暖',
      category: '茶叶分类',
      description: '全发酵茶，经过萎凋、揉捻、发酵、干燥。代表茶有正山小种、祁门红茶、滇红。',
      keywords: '红茶 正山小种 祁门红茶 滇红 全发酵 红汤红叶 蜜香',
      url: 'tea-types.html#black'
    },
    {
      title: '黑茶：后发酵的岁月陈香',
      category: '茶叶分类',
      description: '经渥堆等工艺形成陈香与醇厚滋味。代表茶有普洱熟茶、安化黑茶、广西六堡茶。',
      keywords: '黑茶 普洱熟茶 安化黑茶 六堡茶 渥堆 后发酵 陈香 紧压茶',
      url: 'tea-types.html#dark'
    },
    {
      title: '六大茶类究竟按什么分类？',
      category: '茶叶分类',
      description: '依据加工工艺和品质特征划分，不是按茶叶颜色，也不是按茶树品种。',
      keywords: '分类 六大茶类 依据 加工工艺 品质特征 国家标准 30766',
      url: 'tea-types.html#classification'
    },
    {
      title: '冲泡助手：水温、投茶量与时间',
      category: '冲泡指南',
      description: '选择茶类和杯子容量，立刻得到投茶量、水温、出汤时间与冲泡步骤。',
      keywords: '冲泡 水温 投茶量 时间 比例 多少度 杯子容量 计算器 助手',
      url: 'brewing.html#brew-assistant'
    },
    {
      title: '六大茶类冲泡速查表',
      category: '冲泡指南',
      description: '一张表查看六类茶在 150 ml 杯中的建议投茶量、水温、出汤时间与器皿。',
      keywords: '速查表 冲泡 水温 水温多少 时间 比例 绿茶 白茶 黄茶 乌龙 红茶 黑茶',
      url: 'brewing.html#quick-table'
    },
    {
      title: '盖碗、公道杯与品茗杯',
      category: '茶器礼仪',
      description: '认识一席茶桌上的常见茶器，以及它们分别承担的作用。',
      keywords: '盖碗 紫砂壶 公道杯 品茗杯 茶荷 茶巾 茶器 三才碗',
      url: 'teaware.html#wares'
    },
    {
      title: '斟茶为什么只倒七分满？',
      category: '茶器礼仪',
      description: '茶桌礼仪不在繁琐，而在温杯、斟茶、分汤、奉茶与续水的小动作里。',
      keywords: '礼仪 七分满 斟茶 奉茶 分茶 公道杯 续水 温杯',
      url: 'teaware.html#etiquette'
    },
    {
      title: '一条茶路：茶马古道、海上茶路与万里茶道',
      category: '茶史传播',
      description: '茶叶怎样从中国山野走向各地？三条贸易路线讲清传播的故事。',
      keywords: '茶马古道 海上茶路 万里茶道 传播 贸易 茶史 贸易路线',
      url: 'history.html#routes'
    },
    {
      title: '从陆羽《茶经》到宋代点茶',
      category: '茶史传播',
      description: '沿着时间线看茶从药食、煎茶、点茶到撮泡与工夫茶的演变。',
      keywords: '茶经 陆羽 唐朝 煎茶 宋代 点茶 斗茶 明代 撮泡 工夫茶',
      url: 'history.html#timeline'
    },
    {
      title: '中国传统制茶技艺：人类非物质文化遗产',
      category: '茶史传播',
      description: '2022 年，“中国传统制茶技艺及其相关习俗”列入联合国教科文组织人类非遗代表作名录。',
      keywords: '非遗 世界遗产 联合国教科文组织 制茶技艺 2022 传统文化',
      url: 'history.html#heritage'
    },
    {
      title: '茶知识自测：10 道题',
      category: '知识自测',
      description: '边答边看解析，最后有得分、评价和逐题回顾，还可以重新挑战。',
      keywords: '测试 测验 答题 自测 题目 分数 评分 挑战',
      url: 'quiz.html'
    }
  ];

  function createResult(item) {
    var link = document.createElement('a');
    link.className = 'search-result';
    link.href = item.url;

    var top = document.createElement('div');
    top.className = 'search-result-top';
    var title = document.createElement('strong');
    title.textContent = item.title;
    var category = document.createElement('em');
    category.textContent = item.category;
    top.appendChild(title);
    top.appendChild(category);

    var desc = document.createElement('p');
    desc.textContent = item.description;

    link.appendChild(top);
    link.appendChild(desc);
    return link;
  }

  function render() {
    var raw = input.value.trim().toLowerCase();
    panel.innerHTML = '';

    if (!raw) {
      panel.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      return;
    }

    var terms = raw.split(/\s+/).filter(Boolean);
    var matches = index.filter(function (item) {
      var haystack = (item.title + ' ' + item.category + ' ' + item.description + ' ' + item.keywords).toLowerCase();
      return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
    }).slice(0, 6);

    panel.hidden = false;
    input.setAttribute('aria-expanded', 'true');

    if (!matches.length) {
      var empty = document.createElement('p');
      empty.className = 'search-empty';
      empty.textContent = '没有找到相关内容。试试“龙井”“水温”“盖碗”“茶史”等关键词。';
      panel.appendChild(empty);
      return;
    }

    matches.forEach(function (item) {
      panel.appendChild(createResult(item));
    });
  }

  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (input.value.trim()) render(); });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!input.value.trim()) {
      input.focus();
      return;
    }
    render();
    var first = panel.querySelector('a.search-result');
    if (first) window.location.href = first.href;
  });

  input.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      panel.hidden = true;
      input.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('click', function (event) {
    if (!form.contains(event.target)) {
      panel.hidden = true;
      input.setAttribute('aria-expanded', 'false');
    }
  });
})();
