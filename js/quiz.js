/* 茶知识自测：10 道单选题，即时解析 + 成绩 + 逐题回顾 + 重新挑战 */
(function () {
  'use strict';

  var play = document.getElementById('quizPlay');
  var quizOptions = document.getElementById('quizOptions');
  var questionEl = document.getElementById('quizQuestion');
  if (!play || !quizOptions || !questionEl) return;

  var counterEl = document.getElementById('quizCounter');
  var scoreBadge = document.getElementById('quizScoreBadge');
  var progressBar = document.getElementById('quizProgressBar');
  var progressTrack = document.querySelector('.quiz-progress');
  var feedback = document.getElementById('quizFeedback');
  var feedbackResult = document.getElementById('feedbackResult');
  var feedbackText = document.getElementById('feedbackText');
  var nextBtn = document.getElementById('nextQuestion');
  var resultPanel = document.getElementById('quizResult');
  var scoreRing = document.getElementById('scoreRing');
  var scoreValue = document.getElementById('scoreValue');
  var scoreTitle = document.getElementById('scoreTitle');
  var scoreMessage = document.getElementById('scoreMessage');
  var reviewList = document.getElementById('reviewList');
  var retryBtn = document.getElementById('retryQuiz');

  var questions = [
    {
      question: '中国六大茶类主要按照什么来划分？',
      options: ['茶叶的颜色', '加工工艺和品质特征', '茶树的种植海拔', '采摘的季节'],
      answer: 1,
      explain: '六大茶类依据鲜叶加工工艺和成茶的品质特征划分，不是简单地按颜色或产地命名。'
    },
    {
      question: '哪一道工序是绿茶加工的关键，让它保持“清汤绿叶”？',
      options: ['渥堆', '闷黄', '杀青', '摇青'],
      answer: 2,
      explain: '杀青用高温钝化酶的活性，停止多酚类物质的氧化，从而保留绿茶的绿色与鲜爽。'
    },
    {
      question: '白茶的主要加工工序是什么？',
      options: ['杀青 → 揉捻 → 干燥', '萎凋 → 干燥', '做青 → 杀青 → 焙火', '渥堆 → 蒸压'],
      answer: 1,
      explain: '白茶不炒不揉，主要经过萎凋和干燥。白毫银针、白牡丹、寿眉都是白茶的代表。'
    },
    {
      question: '“闷黄”是哪一类茶的特色工艺？',
      options: ['绿茶', '黄茶', '乌龙茶', '黑茶'],
      answer: 1,
      explain: '黄茶在绿茶工艺基础上增加闷黄，形成“叶黄汤黄”的品质，滋味更甜醇。'
    },
    {
      question: '下面哪一种茶属于乌龙茶？',
      options: ['西湖龙井', '安溪铁观音', '白毫银针', '六安瓜片'],
      answer: 1,
      explain: '安溪铁观音是乌龙茶的代表。西湖龙井、六安瓜片属于绿茶，白毫银针属于白茶。'
    },
    {
      question: '冲泡细嫩的绿茶，比较合适的水温是多少？',
      options: ['100℃ 的沸水', '80–85℃', '必须低于 40℃', '越烫越好'],
      answer: 1,
      explain: '绿茶细嫩，80–85℃ 左右更合适。沸水容易烫熟茶芽，使茶汤变得苦涩。'
    },
    {
      question: '紫砂壶保温、透气性较好，更适合冲泡哪一类茶？',
      options: ['细嫩的绿茶', '高香乌龙茶、普洱熟茶', '冰镇果茶', '速溶茶粉'],
      answer: 1,
      explain: '紫砂壶保温性好，适合乌龙茶、普洱熟茶等需要较高水温和多次冲泡的茶。'
    },
    {
      question: '为客人斟茶时，一般斟到杯子的多少比较得体？',
      options: ['十分满', '七分满', '二分之一', '只滴几滴'],
      answer: 1,
      explain: '“茶满欺客”，斟茶七分满，既方便客人端杯，也给茶香留出空间。'
    },
    {
      question: '普洱熟茶通常属于六大茶类中的哪一类？',
      options: ['绿茶', '红茶', '黑茶', '黄茶'],
      answer: 2,
      explain: '普洱熟茶经过渥堆等后发酵工艺，通常归入黑茶。它的汤色红浓，陈香醇厚。'
    },
    {
      question: '2022 年，“中国传统制茶技艺及其相关习俗”被列入了什么名录？',
      options: ['世界自然遗产名录', '联合国教科文组织人类非物质文化遗产代表作名录', '世界记忆名录', '世界灌溉工程遗产名录'],
      answer: 1,
      explain: '2022 年，“中国传统制茶技艺及其相关习俗”列入联合国教科文组织人类非物质文化遗产代表作名录。'
    }
  ];

  var letters = ['A', 'B', 'C', 'D'];
  var current = 0;
  var score = 0;
  var answered = false;
  var answers = [];

  function updateHeader(progressCount) {
    counterEl.textContent = '第 ' + (current + 1) + ' / ' + questions.length + ' 题';
    scoreBadge.textContent = '已答对 ' + score + ' 题';
    var percent = Math.round(progressCount / questions.length * 100);
    progressBar.style.width = percent + '%';
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(progressCount));
  }

  function renderQuestion() {
    answered = false;
    var q = questions[current];
    updateHeader(current);
    questionEl.textContent = q.question;
    quizOptions.innerHTML = '';
    feedback.hidden = true;
    feedback.className = 'quiz-feedback';
    nextBtn.hidden = true;
    nextBtn.textContent = '下一题';

    q.options.forEach(function (option, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.setAttribute('data-index', String(index));

      var letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = letters[index];
      var label = document.createElement('span');
      label.textContent = option;
      btn.appendChild(letter);
      btn.appendChild(label);

      btn.addEventListener('click', function () { chooseAnswer(index); });
      quizOptions.appendChild(btn);
    });

    try { questionEl.focus({ preventScroll: true }); } catch (e) { questionEl.focus(); }
  }

  function chooseAnswer(selected) {
    if (answered) return;
    answered = true;

    var q = questions[current];
    var isCorrect = selected === q.answer;
    if (isCorrect) score += 1;
    answers.push({ selected: selected, correct: isCorrect });

    Array.prototype.forEach.call(quizOptions.querySelectorAll('.quiz-option'), function (btn) {
      var idx = Number(btn.getAttribute('data-index'));
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add('is-correct');
      if (idx === selected && !isCorrect) btn.classList.add('is-wrong');
    });

    feedback.hidden = false;
    feedback.className = 'quiz-feedback ' + (isCorrect ? 'is-correct' : 'is-wrong');
    feedbackResult.textContent = isCorrect ? '回答正确！' : '这题没答对，正确答案是 ' + letters[q.answer] + '。';
    feedbackText.textContent = q.explain;

    updateHeader(current + 1);
    nextBtn.hidden = false;
    nextBtn.textContent = current === questions.length - 1 ? '查看成绩 →' : '下一题 →';
    nextBtn.focus({ preventScroll: true });
  }

  function showResult() {
    play.hidden = true;
    resultPanel.hidden = false;
    var total = questions.length;
    var angle = Math.round(score / total * 360);
    scoreRing.style.setProperty('--score', angle + 'deg');
    scoreValue.textContent = String(score);
    scoreBadge.textContent = '已答对 ' + score + ' 题';

    var title, message;
    if (score >= 9) {
      title = '茶博士 · 炉火纯青';
      message = '十题中答对 ' + score + ' 题！你对茶的分类、冲泡、礼仪和历史都很熟悉，可以给朋友当小老师了。';
    } else if (score >= 7) {
      title = '资深茶友 · 渐入佳境';
      message = '十题中答对 ' + score + ' 题。你的茶知识基础很扎实，再回顾一下错题，就能更上一层楼。';
    } else if (score >= 5) {
      title = '入门茶客 · 已识茶香';
      message = '十题中答对 ' + score + ' 题。你已经掌握了不少基础知识，不妨到茶叶分类和冲泡指南里再逛一逛。';
    } else {
      title = '初识茶香 · 再来一盏';
      message = '十题中答对 ' + score + ' 题。没关系，每一杯好茶都需要慢慢品。看看下面的解析，再挑战一次吧。';
    }
    scoreTitle.textContent = title;
    scoreMessage.textContent = message;

    reviewList.innerHTML = '';
    questions.forEach(function (q, idx) {
      var item = answers[idx] || { selected: -1, correct: false };
      var wrap = document.createElement('div');
      wrap.className = 'review-item ' + (item.correct ? 'is-right' : 'is-wrong');

      var head = document.createElement('div');
      head.className = 'review-head';
      var status = document.createElement('span');
      status.className = 'review-status';
      status.textContent = item.correct ? '答对' : '答错';
      var text = document.createElement('span');
      text.textContent = (idx + 1) + '. ' + q.question;
      head.appendChild(status);
      head.appendChild(text);

      var answer = document.createElement('p');
      answer.className = 'review-answer';
      var picked = item.selected >= 0 ? letters[item.selected] + '. ' + q.options[item.selected] : '未作答';
      answer.textContent = '你的答案：' + picked + '　｜　正确答案：' + letters[q.answer] + '. ' + q.options[q.answer] + '　' + q.explain;

      wrap.appendChild(head);
      wrap.appendChild(answer);
      reviewList.appendChild(wrap);
    });

    resultPanel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    var heading = scoreTitle;
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      try { heading.focus({ preventScroll: true }); } catch (e) { heading.focus(); }
    }
  }

  nextBtn.addEventListener('click', function () {
    if (!answered) return;
    if (current === questions.length - 1) {
      showResult();
    } else {
      current += 1;
      renderQuestion();
      play.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    }
  });

  retryBtn.addEventListener('click', function () {
    current = 0;
    score = 0;
    answered = false;
    answers = [];
    resultPanel.hidden = true;
    play.hidden = false;
    renderQuestion();
    play.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });

  renderQuestion();
})();
