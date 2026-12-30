/* 冲泡指南页：随茶类和杯容量实时计算投茶量并更新建议 */
(function () {
  'use strict';

  var form = document.getElementById('brewForm');
  if (!form) return;

  var volumeInput = document.getElementById('cupVolume');
  var volumeOutput = document.getElementById('volumeOutput');
  var result = document.getElementById('brewResult');
  var resultTea = document.getElementById('resultTea');
  var resultAmount = document.getElementById('resultAmount');
  var resultTemp = document.getElementById('resultTemp');
  var resultTime = document.getElementById('resultTime');
  var resultVessel = document.getElementById('resultVessel');
  var resultNote = document.getElementById('resultNote');
  var resultSteps = document.getElementById('resultSteps');

  // ratio = 每 100 ml 水建议投放的干茶克数；结果为日常参考，可按口味微调。
  var teas = {
    green: {
      name: '绿茶',
      ratio: 2.0,
      temp: '80–85℃',
      time: '20–30 秒',
      vessel: '玻璃杯 / 盖碗',
      note: '绿茶细嫩，水温不宜过高。可先注入少量热水润茶，再沿杯壁注水，避免把茶叶冲得上下翻滚。',
      steps: ['温杯后投入干茶，轻嗅茶香。', '注入 80–85℃ 热水，至杯身七分满。', '静候 20–30 秒，待茶芽舒展即可品饮。']
    },
    white: {
      name: '白茶',
      ratio: 2.3,
      temp: '90–95℃',
      time: '30–45 秒',
      vessel: '盖碗 / 玻璃杯',
      note: '白毫银针等芽头细嫩的白茶可稍降水温；寿眉叶片较厚，可用更高水温并适当延长浸泡。',
      steps: ['温杯洁具，投入干茶。', '沿杯壁缓缓注入 90–95℃ 热水。', '浸泡 30–45 秒后出汤，感受毫香与清甜。']
    },
    yellow: {
      name: '黄茶',
      ratio: 2.0,
      temp: '80–85℃',
      time: '25–35 秒',
      vessel: '玻璃杯 / 盖碗',
      note: '黄茶经过“闷黄”，汤色杏黄、滋味甜醇。水温与绿茶相近，不要用沸水久闷。',
      steps: ['温杯后投茶，闻一闻清甜香气。', '注入 80–85℃ 热水。', '等待 25–35 秒，观叶黄汤亮即可出汤。']
    },
    oolong: {
      name: '乌龙茶',
      ratio: 5.0,
      temp: '95–100℃',
      time: '10–20 秒',
      vessel: '盖碗 / 紫砂壶',
      note: '高香乌龙适合沸水高冲激发香气。前几泡快进快出，之后每泡可逐渐延长坐杯时间。',
      steps: ['烫热盖碗或壶，投入约半壶干茶。', '注入 95–100℃ 热水，可先快速润茶。', '第一泡约 10–20 秒出汤，后续逐泡延时。']
    },
    black: {
      name: '红茶',
      ratio: 2.3,
      temp: '90–95℃',
      time: '20–30 秒',
      vessel: '盖碗 / 瓷壶',
      note: '红茶可清饮，也可按喜好调饮。水温过低香气不易展开，过高或久闷则容易发酸发涩。',
      steps: ['温杯投茶，轻摇闻香。', '注入 90–95℃ 热水，水流平稳。', '20–30 秒后出汤，可连续冲泡数次。']
    },
    dark: {
      name: '黑茶',
      ratio: 3.3,
      temp: '95–100℃',
      time: '10–20 秒',
      vessel: '盖碗 / 紫砂壶',
      note: '紧压茶可先撬散醒茶，并快速润茶一次。老茶、粗老叶可适当延长坐杯，甚至用陶壶煮饮。',
      steps: ['温壶后投茶，可先用沸水快速润茶一次。', '再次注入 95–100℃ 热水。', '10–20 秒出汤，后续逐泡增加时间。']
    }
  };

  var letters = ['A', 'B', 'C', 'D'];

  function getTea() {
    var checked = form.querySelector('input[name="teaType"]:checked');
    var key = checked ? checked.value : 'green';
    return teas[key] || teas.green;
  }

  function update() {
    var tea = getTea();
    var volume = Math.min(600, Math.max(100, Number(volumeInput.value) || 150));
    var grams = Math.round((tea.ratio * volume / 100) * 2) / 2;

    volumeOutput.textContent = volume + ' ml';
    resultTea.textContent = tea.name;
    resultAmount.textContent = grams.toFixed(1);
    resultTemp.textContent = tea.temp;
    resultTime.textContent = tea.time;
    resultVessel.textContent = tea.vessel;
    resultNote.textContent = tea.note;

    resultSteps.innerHTML = '';
    tea.steps.forEach(function (stepText) {
      var li = document.createElement('li');
      li.textContent = stepText;
      resultSteps.appendChild(li);
    });

    if (result) result.setAttribute('data-current-tea', tea.name);
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', function (event) { event.preventDefault(); });
  form.addEventListener('reset', function () {
    // 等表单完成重置后，再恢复默认茶类和 150 ml。
    window.setTimeout(function () {
      volumeInput.value = '150';
      var green = form.querySelector('input[name="teaType"][value="green"]');
      if (green) green.checked = true;
      update();
    }, 0);
  });

  update();
})();
