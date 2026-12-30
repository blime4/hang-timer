/* 岩点 · Hang Timer — 纯前端，无依赖 */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const KEY = 'hangtimer.v1';
  const store = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };

  /* ── 文案（简体 / 繁體） ── */
  const I18N = {
    zh: {
      'app.title': '岩点', 'app.sub': 'HANG TIMER', 'doc.title': '岩点 · 悬挂计时器',
      'doc.desc': '攀岩居家训练的小工具：7-3 悬挂打点计时器，时间全部可调。',
      'nav.presets': '方案', 'nav.params': '设置', 'nav.log': '记录', 'drawer.title': '训练',
      'drawer.close': '关闭',
      'phase.idle': '就绪', 'phase.prep': '准备', 'phase.hang': '悬挂',
      'phase.rest': '休息', 'phase.setRest': '组间休息', 'phase.done': '完成',
      'en.idle': 'READY', 'en.prep': 'GET READY', 'en.hang': 'HANG',
      'en.rest': 'REST', 'en.setRest': 'SET BREAK', 'en.done': 'DONE',
      'f.now': '进度',
      'hint.idle': '按「开始」进入训练',
      'hint.prep': '准备上板 · 深呼吸',
      'hint.hang': '手指挂住板子 · 收紧核心',
      'hint.rest': '松手 · 甩一甩手臂',
      'hint.tail': '最后一挂完成 · 缓一缓',
      'hint.setRest': '组间休息 · 喝口水',
      'hint.done': '全部完成 · 记得拉伸',
      'sub.idle': '每组 {a} 秒 · 共 {b} 组 · 悬挂 {t}',
      'sub.run': '第 {s} 组 · 第 {r} / {n} 次',
      'sub.setRest': '第 {s} 组完成',
      'sub.done': '本次共悬挂 {t}',
      'sets.total': '共 <b>{b}</b> 组', 'sets.now': '第 <b>{a}</b> / {b} 组',
      'plan': '<b>{h}</b> 挂 · <b>{r}</b> 歇 · <b>{n}</b> {nu} × <b>{s}</b> {su}', 'plan.edit': '调整',
      'btn.start': '开始', 'btn.pause': '暂停', 'btn.resume': '继续', 'btn.reset': '重置', 'btn.skip': '跳过',
      'hint.keys': '空格 开始 / 暂停 · R 重置 · S 跳过 · V 语音 · Esc 关闭面板',
      'preset.title': '训练方案', 'param.title': '时间设置', 'log.title': '训练记录', 'log.clear': '清空',
      'next.label': '下一段',
      'p.hang': '悬挂', 'p.hang.d': '手指发力在板上的时间',
      'p.rest': '休息', 'p.rest.d': '两次悬挂之间的松手时间',
      'p.reps': '每组次数', 'p.reps.d': '挂 + 歇 循环的次数',
      'p.sets': '组数', 'p.sets.d': '一共做几组',
      'p.setRest': '组间休息', 'p.setRest.d': '两组之间的恢复时间',
      'p.prep': '准备时间', 'p.prep.d': '开始后倒数多久上板',
      'p.tail': '组末休息', 'p.tail.d': '最后一挂后也歇满，让每组时长整齐',
      'unit.s': '秒', 'unit.times': '次', 'unit.sets': '组', 'unit.min': '分',
      'sum': '每组 <b>{a}</b> 秒 · 共 <b>{b}</b> 组 · 累计悬挂 <b>{c}</b>',
      'stat.week': '近 7 天训练', 'stat.hang': '累计悬挂（分钟）', 'stat.streak': '连续天数',
      'log.empty': '还没有记录，练完一组会出现在这里',
      'foot.note': '数据只保存在本机浏览器里 · 上板前记得先热身',
      'log.item': '{h} 挂 {r} 歇 × {n} · {s} 组',
      'intro.title': '怎么用',
      'intro.1.t': '调时间', 'intro.1.d': '点右上角「设置」，悬挂、休息、次数、组数都能改。',
      'intro.2.t': '按开始', 'intro.2.d': '橙色是悬挂（手指挂住板子），青色是休息（松手）。',
      'intro.3.t': '听声音', 'intro.3.d': '每段切换有提示音，最后 3 秒打点；也可以打开「语音提示」，直接听口令。',
      'intro.ok': '知道了',
      'tip.sound': '声音提示', 'tip.tick': '每秒打点', 'tip.voice': '语音提示',
      'tip.help': '怎么用', 'tip.lang': '繁 / 简',
      'v.on': '语音提示已开启',
      'v.prep': '准备', 'v.hang': '悬挂', 'v.hangLast': '最后一挂',
      'v.rest': '休息', 'v.setRest': '组间休息', 'v.done': '训练完成',
      'v.set': '第 {s} 组', 'v.n3': '三', 'v.n2': '二', 'v.n1': '一', 'v.sep': '，',
      'v.fail': '这台设备无法播放语音，请检查系统是否装了语音引擎，或换用 Chrome 打开'
    },
    tw: {
      'app.title': '岩點', 'app.sub': 'HANG TIMER', 'doc.title': '岩點 · 懸掛計時器',
      'doc.desc': '攀岩居家訓練的小工具：7-3 懸掛打點計時器，時間全部可調。',
      'nav.presets': '方案', 'nav.params': '設定', 'nav.log': '記錄', 'drawer.title': '訓練',
      'drawer.close': '關閉',
      'phase.idle': '就緒', 'phase.prep': '準備', 'phase.hang': '懸掛',
      'phase.rest': '休息', 'phase.setRest': '組間休息', 'phase.done': '完成',
      'en.idle': 'READY', 'en.prep': 'GET READY', 'en.hang': 'HANG',
      'en.rest': 'REST', 'en.setRest': 'SET BREAK', 'en.done': 'DONE',
      'f.now': '進度',
      'hint.idle': '按「開始」進入訓練',
      'hint.prep': '準備上板 · 深呼吸',
      'hint.hang': '手指掛住板子 · 收緊核心',
      'hint.rest': '鬆手 · 甩一甩手臂',
      'hint.tail': '最後一掛完成 · 緩一緩',
      'hint.setRest': '組間休息 · 喝口水',
      'hint.done': '全部完成 · 記得拉伸',
      'sub.idle': '每組 {a} 秒 · 共 {b} 組 · 懸掛 {t}',
      'sub.run': '第 {s} 組 · 第 {r} / {n} 次',
      'sub.setRest': '第 {s} 組完成',
      'sub.done': '本次共懸掛 {t}',
      'sets.total': '共 <b>{b}</b> 組', 'sets.now': '第 <b>{a}</b> / {b} 組',
      'plan': '<b>{h}</b> 掛 · <b>{r}</b> 歇 · <b>{n}</b> {nu} × <b>{s}</b> {su}', 'plan.edit': '調整',
      'btn.start': '開始', 'btn.pause': '暫停', 'btn.resume': '繼續', 'btn.reset': '重置', 'btn.skip': '跳過',
      'hint.keys': '空格 開始 / 暫停 · R 重置 · S 跳過 · V 語音 · Esc 關閉面板',
      'preset.title': '訓練方案', 'param.title': '時間設定', 'log.title': '訓練記錄', 'log.clear': '清空',
      'next.label': '下一段',
      'p.hang': '懸掛', 'p.hang.d': '手指發力在板上的時間',
      'p.rest': '休息', 'p.rest.d': '兩次懸掛之間的鬆手時間',
      'p.reps': '每組次數', 'p.reps.d': '掛 + 歇 循環的次數',
      'p.sets': '組數', 'p.sets.d': '一共做幾組',
      'p.setRest': '組間休息', 'p.setRest.d': '兩組之間的恢復時間',
      'p.prep': '準備時間', 'p.prep.d': '開始後倒數多久上板',
      'p.tail': '組末休息', 'p.tail.d': '最後一掛後也歇滿，讓每組時長整齊',
      'unit.s': '秒', 'unit.times': '次', 'unit.sets': '組', 'unit.min': '分',
      'sum': '每組 <b>{a}</b> 秒 · 共 <b>{b}</b> 組 · 累計懸掛 <b>{c}</b>',
      'stat.week': '近 7 天訓練', 'stat.hang': '累計懸掛（分鐘）', 'stat.streak': '連續天數',
      'log.empty': '還沒有記錄，練完一組會出現在這裡',
      'foot.note': '資料只儲存在本機瀏覽器裡 · 上板前記得先熱身',
      'log.item': '{h} 掛 {r} 歇 × {n} · {s} 組',
      'intro.title': '怎麼用',
      'intro.1.t': '調時間', 'intro.1.d': '點右上角「設定」，懸掛、休息、次數、組數都能改。',
      'intro.2.t': '按開始', 'intro.2.d': '橙色是懸掛（手指掛住板子），青色是休息（鬆手）。',
      'intro.3.t': '聽聲音', 'intro.3.d': '每段切換有提示音，最後 3 秒打點；也可以打開「語音提示」，直接聽口令。',
      'intro.ok': '知道了',
      'tip.sound': '聲音提示', 'tip.tick': '每秒打點', 'tip.voice': '語音提示',
      'tip.help': '怎麼用', 'tip.lang': '繁 / 簡',
      'v.on': '語音提示已開啟',
      'v.prep': '準備', 'v.hang': '懸掛', 'v.hangLast': '最後一掛',
      'v.rest': '休息', 'v.setRest': '組間休息', 'v.done': '訓練完成',
      'v.set': '第 {s} 組', 'v.n3': '三', 'v.n2': '二', 'v.n1': '一', 'v.sep': '，',
      'v.fail': '這台裝置無法播放語音，請檢查系統是否裝了語音引擎，或改用 Chrome 開啟'
    },
    en: {
      'app.title': 'Hold', 'app.sub': 'HANG TIMER', 'doc.title': 'Hold · Hang Timer',
      'doc.desc': 'A home climbing training tool: 7-3 hang interval timer, every value adjustable.',
      'nav.presets': 'Plans', 'nav.params': 'Settings', 'nav.log': 'Log', 'drawer.title': 'Training',
      'drawer.close': 'Close',
      'phase.idle': 'Ready', 'phase.prep': 'Get ready', 'phase.hang': 'Hang',
      'phase.rest': 'Rest', 'phase.setRest': 'Set break', 'phase.done': 'Done',
      'en.idle': 'READY', 'en.prep': 'GET READY', 'en.hang': 'HANG',
      'en.rest': 'REST', 'en.setRest': 'SET BREAK', 'en.done': 'DONE',
      'f.now': 'Progress',
      'hint.idle': 'Press Start to begin',
      'hint.prep': 'Chalk up · take a deep breath',
      'hint.hang': 'Fingers on the edge · brace your core',
      'hint.rest': 'Let go · shake out your arms',
      'hint.tail': 'Last rep done · ease off',
      'hint.setRest': 'Set break · take a sip of water',
      'hint.done': 'All done · remember to stretch',
      'sub.idle': '{a}s per set · {b} {su} · {t} total',
      'sub.run': 'Set {s} · rep {r} / {n}',
      'sub.setRest': 'Set {s} complete',
      'sub.done': '{t} hanging this session',
      'sets.total': '<b>{b}</b> sets', 'sets.now': 'Set <b>{a}</b> / {b}',
      'plan': '<b>{h}</b>s on · <b>{r}</b>s off · <b>{n}</b> {nu} × <b>{s}</b> {su}', 'plan.edit': 'Edit',
      'btn.start': 'Start', 'btn.pause': 'Pause', 'btn.resume': 'Resume', 'btn.reset': 'Reset', 'btn.skip': 'Skip',
      'hint.keys': 'Space start / pause · R reset · S skip · V voice · Esc close panel',
      'preset.title': 'Training plans', 'param.title': 'Timing', 'log.title': 'Training log', 'log.clear': 'Clear',
      'next.label': 'Next',
      'p.hang': 'Hang', 'p.hang.d': 'Time on the edge with your fingers loaded',
      'p.rest': 'Rest', 'p.rest.d': 'Time off the board between hangs',
      'p.reps': 'Reps per set', 'p.reps.d': 'How many hang + rest cycles',
      'p.sets': 'Sets', 'p.sets.d': 'How many sets in total',
      'p.setRest': 'Set break', 'p.setRest.d': 'Recovery time between sets',
      'p.prep': 'Prep time', 'p.prep.d': 'Countdown before you get on the board',
      'p.tail': 'End-of-set rest', 'p.tail.d': 'Also rest after the last rep, so every set is the same length',
      'unit.s': 's', 'unit.times': 'reps', 'unit.times.1': 'rep', 'unit.sets': 'sets', 'unit.sets.1': 'set', 'unit.min': 'min',
      'sum': '<b>{a}</b>s per set · <b>{b}</b> sets · <b>{c}</b> of hanging in total',
      'stat.week': 'Sessions · 7 days', 'stat.hang': 'Total hang (min)', 'stat.streak': 'Day streak',
      'log.empty': 'No records yet — finish a session and it will show up here',
      'foot.note': 'Data stays in this browser only · always warm up before you hang',
      'log.item': '{h}s on {r}s off × {n} {nu} · {s} {su}',
      'intro.title': 'How to use',
      'intro.1.t': 'Set your times', 'intro.1.d': 'Open Settings in the top right — hang, rest, reps and sets are all adjustable.',
      'intro.2.t': 'Press Start', 'intro.2.d': 'Orange means hang (fingers on the edge), teal means rest (let go).',
      'intro.3.t': 'Listen', 'intro.3.d': 'A tone marks every change and the last 3 seconds tick. Turn on Voice cues to hear spoken commands.',
      'intro.ok': 'Got it',
      'tip.sound': 'Sound cues', 'tip.tick': 'Tick every second', 'tip.voice': 'Voice cues',
      'tip.help': 'How to use', 'tip.lang': 'Language',
      'v.on': 'Voice cues on',
      'v.prep': 'Get ready', 'v.hang': 'Hang', 'v.hangLast': 'Last hang',
      'v.rest': 'Rest', 'v.setRest': 'Set break', 'v.done': 'Session complete',
      'v.set': 'Set {s}', 'v.n3': 'Three', 'v.n2': 'Two', 'v.n1': 'One', 'v.sep': ', ',
      'v.fail': 'Voice playback is not available on this device — check that a speech engine is installed, or open this page in Chrome'
    }
  };

  const LANGS = [
    { id: 'zh', label: '简', name: '简体中文' },
    { id: 'tw', label: '繁', name: '繁體中文' },
    { id: 'en', label: 'EN', name: 'English' }
  ];

  const opts = Object.assign({ sound: true, tick: false, voice: false, lang: 'zh' }, store.opts || {});
  if (!store.opts || !store.opts.lang) {
    // 首次访问：英文浏览器给英文界面，其余默认简体中文
    const nl = (navigator.language || '').toLowerCase();
    if (nl.startsWith('en')) opts.lang = 'en';
  }
  const cfg = Object.assign({ hang: 7, rest: 3, reps: 6, sets: 3, setRest: 60, prep: 3, tail: true }, store.cfg || {});
  let log = Array.isArray(store.log) ? store.log : [];

  const t = (k, v = {}) => {
    let s = (I18N[opts.lang] && I18N[opts.lang][k]) || I18N.zh[k] || k;
    for (const n in v) s = s.split('{' + n + '}').join(v[n]);
    return s;
  };
  // 英文单复数：n === 1 时优先用 xxx.1
  const unit = (k, n) => (n === 1 && I18N[opts.lang] && I18N[opts.lang][k + '.1']) || t(k);

  /* ── 预设与参数 ── */
  const PRESETS = [
    { id: '73', name: { zh: '73 训练', tw: '73 訓練', en: '7-3 Protocol' },
      desc: { zh: '7 挂 3 歇 × 6 · 每组 60 秒', tw: '7 掛 3 歇 × 6 · 每組 60 秒', en: '7s on / 3s off × 6 · 60s per set' },
      cfg: { hang: 7, rest: 3, reps: 6, sets: 3, setRest: 60, prep: 3, tail: true } },
    { id: '90', name: { zh: '90 训练', tw: '90 訓練', en: '9-5 Protocol' },
      desc: { zh: '9 挂 5 歇 × 4 · 每组 56 秒', tw: '9 掛 5 歇 × 4 · 每組 56 秒', en: '9s on / 5s off × 4 · 56s per set' },
      cfg: { hang: 9, rest: 5, reps: 4, sets: 3, setRest: 60, prep: 3, tail: true } },
    { id: 'max', name: { zh: '最大力量', tw: '最大力量', en: 'Max strength' },
      desc: { zh: '10 秒 × 3 次 · 每次歇 3 分钟', tw: '10 秒 × 3 次 · 每次歇 3 分鐘', en: '10s × 3 reps · 3 min rest between' },
      cfg: { hang: 10, rest: 180, reps: 3, sets: 1, setRest: 0, prep: 5, tail: false } },
    { id: 'easy', name: { zh: '新手起步', tw: '新手起步', en: 'Beginner' },
      desc: { zh: '5 挂 5 歇 × 6 · 2 组', tw: '5 掛 5 歇 × 6 · 2 組', en: '5s on / 5s off × 6 · 2 sets' },
      cfg: { hang: 5, rest: 5, reps: 6, sets: 2, setRest: 60, prep: 3, tail: true } }
  ];

  const PARAMS = [
    { key: 'hang', min: 1, max: 60, step: 1, unit: 'unit.s' },
    { key: 'rest', min: 0, max: 300, step: 1, unit: 'unit.s' },
    { key: 'reps', min: 1, max: 20, step: 1, unit: 'unit.times' },
    { key: 'sets', min: 1, max: 10, step: 1, unit: 'unit.sets' },
    { key: 'setRest', min: 0, max: 600, step: 10, unit: 'unit.s' },
    { key: 'prep', min: 0, max: 15, step: 1, unit: 'unit.s' }
  ];

  /* ── 状态 ── */
  const S = { phase: 'idle', t: 0, rep: 1, set: 1, tail: false, running: false, paused: false, last: 0, raf: 0 };
  const durOf = (p) => p === 'hang' ? cfg.hang : p === 'rest' ? cfg.rest
    : p === 'setRest' ? cfg.setRest : p === 'prep' ? cfg.prep : 0;
  const perSet = () => cfg.reps * (cfg.hang + cfg.rest) - (cfg.tail ? 0 : cfg.rest);
  const totalHang = () => cfg.hang * cfg.reps * cfg.sets;
  const fmtDur = (s) => {
    s = Math.round(s);
    return s >= 60 ? `${Math.floor(s / 60)} ${t('unit.min')} ${s % 60 ? (s % 60) + ' ' + t('unit.s') : ''}`.trim() : `${s} ${t('unit.s')}`;
  };

  /* ── 声音 ── */
  let ac = null;
  function tone(freq, dur = 0.12, { type = 'sine', gain = 0.16, at = 0 } = {}) {
    if (!opts.sound) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + at;
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(ac.destination);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch {}
  }
  const snd = {
    prep: () => tone(440, 0.1),
    hang: () => { tone(660, 0.1, { type: 'triangle', gain: 0.2 }); tone(990, 0.16, { type: 'triangle', gain: 0.2, at: 0.09 }); },
    rest: () => { tone(660, 0.1, { gain: 0.18 }); tone(440, 0.18, { gain: 0.18, at: 0.09 }); },
    setRest: () => tone(520, 0.3, { gain: 0.15 }),
    done: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, { type: 'triangle', gain: 0.16, at: i * 0.11 })); },
    tick: () => tone(1400, 0.035, { gain: 0.08, type: 'square' }),
    beat: () => tone(900, 0.03, { gain: 0.06 })
  };

  /* ── 语音提示（Web Speech API，可选） ── */
  const TTS = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis.getVoices() || []; } catch { voices = []; } }
  if (TTS) {
    loadVoices();
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    else window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice() {
    if (!voices.length) loadVoices();
    const want = opts.lang === 'en' ? ['en-us', 'en-gb', 'en']
      : opts.lang === 'tw' ? ['zh-tw', 'zh-hk', 'zh'] : ['zh-cn', 'zh-hans', 'zh'];
    for (const w of want) {
      const v = voices.find(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(w));
      if (v) return v;
    }
    return null;
  }

  /* 安卓 Chrome 的 Web Speech 有几个坑，逐个兜住：
     1) cancel() 之后立刻 speak()，新语句会被一起吞掉 → 先 cancel，隔一拍再 speak
     2) utterance 没有强引用会被 GC 回收，语音直接不播 → 用 live 数组持有
     3) 引擎可能卡在 paused → speak 前先 resume()
     4) 显式指定 voice 在部分安卓机上静默失败 → 失败后去掉 voice 再试一次
     5) 引擎完全不响应（无中文语音包 / 内置浏览器阉割）→ 看门狗超时后提示用户 */
  const live = [];
  let speakTimer = 0, voiceBroken = false, primed = false;

  function fire(text, rate, withVoice) {
    const ss = window.speechSynthesis;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = opts.lang === 'en' ? 'en-US' : opts.lang === 'tw' ? 'zh-TW' : 'zh-CN';
    if (withVoice) { const v = pickVoice(); if (v) u.voice = v; }
    u.rate = rate; u.volume = 1;
    live.push(u);
    let started = false, over = false;
    const drop = () => { const i = live.indexOf(u); if (i >= 0) live.splice(i, 1); };
    const retry = () => {
      over = true; drop();
      if (!withVoice) { voiceBroken = true; note(t('v.fail')); killVoice(); return; }
      try { ss.cancel(); } catch {}
      speakTimer = setTimeout(() => { try { fire(text, rate, false); } catch {} }, 160);
    };
    u.onstart = () => { started = true; voiceBroken = false; };
    u.onend = () => { if (!over) { over = true; drop(); } };
    u.onerror = (e) => {
      if (over) return;
      const why = e && e.error;
      // 被我们自己 cancel 掉的属于正常打断
      if (why === 'interrupted' || why === 'canceled' || why === 'cancelled') { over = true; drop(); return; }
      retry();
    };
    ss.speak(u);
    setTimeout(() => {
      // 引擎已经在出声就不算失败（只是启动慢）
      if (!started && !over && !ss.speaking) retry();
    }, 3000);
  }

  function say(text, rate = 1.05) {
    if (!opts.voice || !TTS || !text || voiceBroken) return;
    const ss = window.speechSynthesis;
    try {
      if (ss.paused) ss.resume();
      clearTimeout(speakTimer);
      if (ss.speaking || ss.pending) {
        ss.cancel();
        speakTimer = setTimeout(() => { try { fire(text, rate, true); } catch {} }, 140);
      } else {
        fire(text, rate, true);
      }
    } catch {}
  }

  /* 安卓 Chrome 要求首次发声必须发生在用户手势里，否则后续调用全部静默失败。
     所以在点击「开始 / 语音开关」时先用一次静音发声把引擎解锁。 */
  function prime() {
    if (!TTS || primed) return;
    primed = true;
    try {
      const ss = window.speechSynthesis;
      if (ss.paused) ss.resume();
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      u.lang = opts.lang === 'en' ? 'en-US' : opts.lang === 'tw' ? 'zh-TW' : 'zh-CN';
      live.push(u);
      u.onend = u.onerror = () => { const i = live.indexOf(u); if (i >= 0) live.splice(i, 1); };
      ss.speak(u);
    } catch {}
  }
  function hush() {
    if (!TTS) return;
    clearTimeout(speakTimer);
    try { window.speechSynthesis.cancel(); } catch {}
  }

  /* 轻提示（语音不可用等场景） */
  let noteTimer = 0;
  function note(msg) {
    const box = $('#toast'); if (!box) return;
    box.textContent = msg;
    box.classList.add('on');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => box.classList.remove('on'), 4600);
  }
  // 确认语音不可用：把开关关掉，避免界面显示「已开启」却没有声音
  function killVoice() {
    opts.voice = false; store.opts = opts; save();
    const b = $('#btnVoice'); if (b) b.setAttribute('aria-pressed', 'false');
  }

  function speakPhase(p) {
    if (p === 'prep') return say(t('v.prep'));
    if (p === 'hang') {
      let s = S.rep === cfg.reps ? t('v.hangLast') : t('v.hang');
      if (S.rep === 1 && S.set > 1) s = t('v.set', { s: S.set }) + t('v.sep') + s;
      return say(s);
    }
    if (p === 'rest') return say(t('v.rest'));
    if (p === 'setRest') return say(t('v.setRest'));
    if (p === 'done') return say(t('v.done'));
  }

  /* ── 屏幕常亮 ── */
  let wake = null;
  async function wakeOn() { try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch {} }
  function wakeOff() { try { wake && wake.release(); } catch {} wake = null; }

  /* ── 计时引擎 ── */
  function enter(phase) {
    S.phase = phase; S.t = 0;
    if (snd[phase]) snd[phase]();
    speakPhase(phase);
    if (phase === 'hang') puff();
    if (phase === 'done') finish();
    morphTo(phase);
    renderStatic();
  }

  function advance() {
    const p = S.phase;
    if (p === 'prep') return enter('hang');
    if (p === 'hang') {
      if (S.rep < cfg.reps) { S.rep++; return enter('rest'); }
      if (cfg.tail && cfg.rest > 0) { S.tail = true; return enter('rest'); }
      return afterSet();
    }
    if (p === 'rest') {
      if (S.tail) { S.tail = false; return afterSet(); }
      return enter('hang');
    }
    if (p === 'setRest') { S.set++; S.rep = 1; return enter(cfg.prep > 0 ? 'prep' : 'hang'); }
  }

  function afterSet() {
    if (S.set >= cfg.sets) return enter('done');
    if (cfg.setRest > 0) return enter('setRest');
    S.set++; S.rep = 1;
    return enter(cfg.prep > 0 ? 'prep' : 'hang');
  }

  function frame(ts) {
    if (!S.running) return;
    const dt = Math.min(0.25, (ts - S.last) / 1000);
    S.last = ts;
    const before = Math.floor(S.t);
    S.t += dt;
    const dur = durOf(S.phase);
    const rem = dur - S.t;
    if (Math.floor(S.t) > before && rem > 0.05) {
      if (rem <= 3) {
        snd.tick();
        const n = Math.round(rem);
        if (n >= 1 && n <= 3) say(t('v.n' + n), 1.2);
      } else if (opts.tick) snd.beat();
    }
    if (S.t >= dur) advance();
    render();
    if (S.running) S.raf = requestAnimationFrame(frame);
  }

  function start() {
    if (opts.voice) prime();
    if (S.phase === 'idle' || S.phase === 'done') {
      S.rep = 1; S.set = 1; S.tail = false;
      enter(cfg.prep > 0 ? 'prep' : 'hang');
    }
    S.running = true; S.paused = false; S.last = performance.now();
    wakeOn(); renderStatic(); render();
    cancelAnimationFrame(S.raf);
    S.raf = requestAnimationFrame(frame);
  }
  function pause() {
    S.running = false; S.paused = true;
    cancelAnimationFrame(S.raf); wakeOff(); hush(); renderStatic();
  }
  function reset() {
    S.running = false; S.paused = false; S.phase = 'idle'; S.t = 0; S.rep = 1; S.set = 1; S.tail = false;
    cancelAnimationFrame(S.raf); wakeOff(); hush();
    morphTo('idle');
    renderStatic(); render();
  }
  function skip() {
    if (S.phase === 'idle' || S.phase === 'done') return;
    advance();
    if (!S.running) { renderStatic(); render(); }
  }

  function finish() {
    S.running = false; cancelAnimationFrame(S.raf); wakeOff();
    log.unshift({ ts: Date.now(), hang: cfg.hang, rest: cfg.rest, reps: cfg.reps, sets: cfg.sets, total: totalHang() });
    log = log.slice(0, 60);
    store.log = log; save();
    renderLog();
  }

  /* ── 岩点形状：每个阶段一块不同的岩点，切换时平滑变形 ── */
  const f1 = (v) => v.toFixed(1);
  function genHold(seed, cx, cy, r, n = 9, jit = 0.15) {
    let s = seed >>> 0;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const pts = [];
    const off = rnd() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const a = off + (i / n) * Math.PI * 2;
      const rr = r * (1 + (rnd() * 2 - 1) * jit);
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    return pts;
  }
  function toPath(p) {
    const n = p.length;
    let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return d + 'Z';
  }
  const SHAPE_SEED = { idle: 11, prep: 23, hang: 37, rest: 53, setRest: 61, done: 71 };
  const shapeCache = {};
  const shapeOf = (p) => shapeCache[p] || (shapeCache[p] = genHold(SHAPE_SEED[p] || 11, 200, 200, 166, 10, 0.13));
  let curPts = null, morphRaf = 0;
  function setShape(d) { el.shape.setAttribute('d', d); el.shade.setAttribute('d', d); }
  function morphTo(phase) {
    const to = shapeOf(phase);
    if (!curPts) { curPts = to.map(p => p.slice()); setShape(toPath(curPts)); return; }
    const from = curPts.map(p => p.slice());
    const t0 = performance.now(), dur = 640;
    cancelAnimationFrame(morphRaf);
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      curPts = from.map((p, i) => [p[0] + (to[i][0] - p[0]) * e, p[1] + (to[i][1] - p[1]) * e]);
      setShape(toPath(curPts));
      if (k < 1) morphRaf = requestAnimationFrame(step);
    };
    morphRaf = requestAnimationFrame(step);
  }
  function paintWall() {
    const w = $('#wall'); if (!w) return;
    const holds = [[1092, 126, 46, 202], [1046, 672, 52, 303], [168, 706, 36, 404]];
    w.innerHTML = holds.map(([x, y, r, seed]) => `<path d="${toPath(genHold(seed, x, y, r, 8, 0.2))}"/>`).join('');
  }

  /* ── 渲染 ── */
  const el = {
    body: document.body, chip: $('#phaseChip'), en: $('#phaseEn'), hint: $('#phaseHint'), next: $('#phaseNext'),
    readout: $('#readout'), main: $('#timeMain'), tenths: $('#timeTenths'), sub: $('#timeSub'),
    dial: $('#dial'), shape: $('#shape'), shade: $('#shapeShade'), chalk: $('#chalk'),
    route: $('#route'), plan: $('#planLine'),
    startLabel: $('#btnStartLabel'),
    presets: $('#presets'), params: $('#params'), summary: $('#summary'),
    stats: $('#stats'), log: $('#log'),
    drawer: $('#drawer'), scrim: $('#scrim'), intro: $('#intro')
  };

  /* 打点刻度环：60 格刻度，剩余时间从 12 点方向顺时针熄灭 */
  const DIAL_N = 60;
  let dialLit = -1;
  function buildDial() {
    const inner = 183, outer = 196;
    let h = '';
    for (let i = 0; i < DIAL_N; i++) {
      const a = (-90 + (i / DIAL_N) * 360) * Math.PI / 180;
      const c = Math.cos(a), s = Math.sin(a);
      h += `<line x1="${f1(200 + c * inner)}" y1="${f1(200 + s * inner)}" x2="${f1(200 + c * outer)}" y2="${f1(200 + s * outer)}" stroke-width="2.4"/>`;
    }
    el.dial.innerHTML = h;
  }
  function paintDial(frac) {
    const lit = frac <= 0 ? 0 : Math.min(DIAL_N, Math.ceil(frac * DIAL_N - 1e-6));
    if (lit === dialLit) return;
    dialLit = lit;
    const lines = el.dial.children;
    for (let i = 0; i < lines.length; i++) lines[i].setAttribute('class', i < lit ? 'on' : '');
  }

  function puff() {
    if (!el.chalk) return;
    el.chalk.innerHTML = '';
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 90;
      const b = document.createElement('b');
      b.style.setProperty('--dx', Math.cos(a) * d + 'px');
      b.style.setProperty('--dy', Math.sin(a) * d * 0.8 + 24 + 'px');
      b.style.animationDelay = Math.random() * 90 + 'ms';
      el.chalk.appendChild(b);
    }
    setTimeout(() => { el.chalk.innerHTML = ''; }, 1300);
  }

  let routeSig = '';
  function renderRoute() {
    const done = S.phase === 'done', idle = S.phase === 'idle';
    const sig = [cfg.reps, S.rep, S.tail, S.phase === 'done' ? 1 : 0, idle ? 1 : 0].join('|');
    if (sig === routeSig) return;
    routeSig = sig;

    const n = cfg.reps, W = 540, L = 34, R = 76;
    const r = n <= 5 ? 22 : n <= 8 ? 18 : n <= 12 ? 14 : n <= 16 ? 11 : 8.5;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const k = n > 1 ? i / (n - 1) : 0;
      const x = n > 1 ? L + k * (W - L - R) : (W - R + L) / 2;
      const y = 64 - k * 26 + (n > 2 ? Math.sin(i * 2.1) * 4 : 0);
      pts.push([x, y]);
    }
    let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
    for (let i = 1; i < n; i++) {
      const a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2;
      d += `C${f1(mx)} ${f1(a[1])} ${f1(mx)} ${f1(b[1])} ${f1(b[0])} ${f1(b[1])}`;
    }
    let h = n > 1 ? `<path class="line" d="${d}"/>` : '';
    pts.forEach(([x, y], i) => {
      const cls = done || S.tail || i + 1 < S.rep ? 'done' : (i + 1 === S.rep && !idle ? 'active' : '');
      h += `<path class="rhold ${cls}" d="${toPath(genHold(900 + i * 13, x, y, r, 7, 0.2))}"/>`;
      if (cls === 'active') h += `<circle class="halo" cx="${f1(x)}" cy="${f1(y)}" r="${r + 4}"/>`;
    });
    const [lx, ly] = pts[n - 1];
    const fx = lx + r + 12;
    h += `<g class="flag" transform="translate(${f1(fx)} ${f1(ly)})"><line x1="0" y1="5" x2="0" y2="-21"/><path d="M0 -21l13 4.5L0 -12z"/></g>`
      + `<text class="top" x="${f1(fx + 18)}" y="${f1(ly - 13)}">TOP</text>`;
    el.route.innerHTML = h;
  }

  function render() {
    const idle = S.phase === 'idle', done = S.phase === 'done';
    const dur = idle ? cfg.hang : durOf(S.phase);
    const rem = idle ? cfg.hang : done ? 0 : Math.max(0, dur - S.t);
    const frac = dur > 0 ? rem / dur : 0;
    const shown = rem + 1e-9;

    const txt = done ? '✓' : String(Math.floor(shown));
    el.main.textContent = txt;
    el.readout.classList.toggle('is-wide', txt.length >= 3);
    el.tenths.textContent = done ? '' : '.' + Math.floor((shown % 1) * 10);

    paintDial(done ? 1 : frac);
    renderRoute();
  }

  function renderStatic() {
    const p = S.phase;
    el.body.dataset.phase = p;
    el.body.classList.toggle('is-running', S.running);
    el.body.classList.toggle('is-paused', S.paused);
    el.chip.textContent = t('phase.' + p);
    el.en.textContent = t('en.' + p);
    el.startLabel.textContent = S.running ? t('btn.pause') : S.paused ? t('btn.resume') : t('btn.start');

    // 当前阶段在做什么
    let hint = '';
    if (p === 'idle') hint = t('hint.idle');
    else if (p === 'prep') hint = t('hint.prep');
    else if (p === 'hang') hint = t('hint.hang');
    else if (p === 'rest') hint = S.tail ? t('hint.tail') : t('hint.rest');
    else if (p === 'setRest') hint = t('hint.setRest');
    else if (p === 'done') hint = t('hint.done');
    el.hint.textContent = hint;

    // 下一段
    const H = `${t('phase.hang')} ${cfg.hang}s`, R = `${t('phase.rest')} ${cfg.rest}s`;
    const after = S.set >= cfg.sets ? t('phase.done')
      : cfg.setRest > 0 ? `${t('phase.setRest')} ${cfg.setRest}s`
      : cfg.prep > 0 ? `${t('phase.prep')} ${cfg.prep}s` : H;
    let nx = '';
    if (p === 'idle') nx = cfg.prep > 0 ? `${t('phase.prep')} ${cfg.prep}s` : H;
    else if (p === 'prep' || p === 'setRest') nx = H;
    else if (p === 'hang') nx = (S.rep < cfg.reps || (cfg.tail && cfg.rest > 0)) ? R : after;
    else if (p === 'rest') nx = S.tail ? after : H;
    else if (p === 'done') nx = '—';
    el.next.innerHTML = nx ? `<b>${nx}</b>` : '—';

    let sub = '';
    if (p === 'idle') sub = t('sub.idle', { a: perSet(), b: cfg.sets, t: fmtDur(totalHang()), su: unit('unit.sets', cfg.sets) });
    else if (p === 'setRest') sub = t('sub.setRest', { s: S.set });
    else if (p === 'done') sub = t('sub.done', { t: fmtDur(totalHang()) });
    else sub = t('sub.run', { s: S.set, r: S.rep, n: cfg.reps });
    el.sub.textContent = sub;

    el.plan.innerHTML = t('plan', {
      h: cfg.hang, r: cfg.rest, n: cfg.reps, s: cfg.sets,
      nu: unit('unit.times', cfg.reps), su: unit('unit.sets', cfg.sets)
    }) + `<em>${t('plan.edit')}</em>`;

    const locked = p !== 'idle' && p !== 'done';
    el.presets.querySelectorAll('button').forEach(b => b.disabled = locked);
    el.params.querySelectorAll('button').forEach(b => b.disabled = locked);
    el.body.classList.toggle('is-locked', locked);
    routeSig = '';
  }

  function renderPresets() {
    const cur = JSON.stringify(cfg);
    el.presets.innerHTML = PRESETS.map(p => {
      const on = JSON.stringify(Object.assign({}, cfg, p.cfg)) === cur;
      return `<button class="preset${on ? ' on' : ''}" data-id="${p.id}">
        <span><span class="name">${p.name[opts.lang]}</span><span class="desc">${p.desc[opts.lang]}</span></span>
        <span class="dot"></span></button>`;
    }).join('');
  }

  function renderParams() {
    el.params.innerHTML = PARAMS.map(p => `
      <div class="param">
        <div class="lab"><b>${t('p.' + p.key)}</b><span>${t('p.' + p.key + '.d')}</span></div>
        <div class="stepper">
          <button data-key="${p.key}" data-d="-1" aria-label="-">−</button>
          <output>${cfg[p.key]}<small>${unit(p.unit, cfg[p.key])}</small></output>
          <button data-key="${p.key}" data-d="1" aria-label="+">+</button>
        </div>
      </div>`).join('') + `
      <div class="param">
        <div class="lab"><b>${t('p.tail')}</b><span>${t('p.tail.d')}</span></div>
        <button class="switch" data-key="tail" role="switch" aria-checked="${cfg.tail}"><i></i></button>
      </div>`;
    el.summary.innerHTML = t('sum', { a: perSet(), b: cfg.sets, c: fmtDur(totalHang()) });
  }

  function renderLog() {
    const now = Date.now(), day = 864e5;
    const days = new Set(log.map(e => new Date(e.ts).toDateString()));
    let week = 0, total = 0, streak = 0;
    log.forEach(e => { if (now - e.ts <= 7 * day) week++; total += e.total || 0; });
    for (let i = 0; i < 365; i++) {
      const d = new Date(now - i * day).toDateString();
      if (days.has(d)) streak++; else if (i > 0) break;
    }
    el.stats.innerHTML = `
      <div class="stat"><b>${week}</b><span>${t('stat.week')}</span></div>
      <div class="stat"><b>${Math.round(total / 60)}</b><span>${t('stat.hang')}</span></div>
      <div class="stat"><b>${streak}</b><span>${t('stat.streak')}</span></div>`;

    if (!log.length) { el.log.innerHTML = `<li class="empty">${t('log.empty')}</li>`; return; }
    const pad = n => String(n).padStart(2, '0');
    el.log.innerHTML = log.slice(0, 8).map(e => {
      const d = new Date(e.ts);
      return `<li><span class="t">${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}</span>
        <span class="v">${t('log.item', { h: e.hang, r: e.rest, n: e.reps, s: e.sets, nu: unit('unit.times', e.reps), su: unit('unit.sets', e.sets) })}</span></li>`;
    }).join('');
  }

  function applyLang() {
    document.documentElement.lang = opts.lang === 'en' ? 'en' : opts.lang === 'tw' ? 'zh-Hant' : 'zh-CN';
    document.title = t('doc.title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('doc.desc'));
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-title]').forEach(n => { n.title = t(n.dataset.i18nTitle); });
    document.querySelectorAll('[data-i18n-label]').forEach(n => { n.setAttribute('aria-label', t(n.dataset.i18nLabel)); });
    $('#btnHelp').title = t('tip.help');
    const lg = $('#langs');
    if (lg) lg.querySelectorAll('button').forEach(b => {
      const on = b.dataset.lang === opts.lang;
      b.setAttribute('aria-pressed', on);
      b.title = LANGS.find(l => l.id === b.dataset.lang).name;
    });
    renderPresets(); renderParams(); renderLog(); renderStatic(); render();
  }

  /* ── 引导 / 抽屉 ── */
  function showIntro() {
    el.intro.classList.add('on'); el.scrim.classList.add('on');
    el.intro.setAttribute('aria-hidden', 'false');
  }
  function hideIntro() {
    el.intro.classList.remove('on'); el.intro.setAttribute('aria-hidden', 'true');
    if (!el.drawer.classList.contains('open')) el.scrim.classList.remove('on');
    if (!store.intro) { store.intro = true; save(); }
  }
  function openDrawer(id) {
    el.intro.classList.remove('on');
    el.drawer.classList.add('open'); el.scrim.classList.add('on');
    el.drawer.setAttribute('aria-hidden', 'false');
    if (id) setTimeout(() => {
      const s = document.getElementById(id);
      if (s) s.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }, 180);
  }
  function closeDrawer() {
    el.drawer.classList.remove('open'); el.scrim.classList.remove('on');
    el.drawer.setAttribute('aria-hidden', 'true');
  }

  /* ── 事件 ── */
  const toggle = () => (S.running ? pause() : start());
  $('#btnStart').addEventListener('click', toggle);
  $('#btnReset').addEventListener('click', reset);
  $('#btnSkip').addEventListener('click', skip);
  $('#btnClose').addEventListener('click', closeDrawer);
  $('#btnHelp').addEventListener('click', showIntro);
  $('#btnIntroOk').addEventListener('click', hideIntro);
  el.scrim.addEventListener('click', () => { if (el.intro.classList.contains('on')) hideIntro(); else closeDrawer(); });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]');
    if (b) openDrawer(b.dataset.open);
  });

  $('#btnSound').addEventListener('click', (e) => {
    opts.sound = !opts.sound; store.opts = opts; save();
    e.currentTarget.setAttribute('aria-pressed', opts.sound);
    if (opts.sound) snd.hang();
  });
  $('#btnTick').addEventListener('click', (e) => {
    opts.tick = !opts.tick; store.opts = opts; save();
    e.currentTarget.setAttribute('aria-pressed', opts.tick);
  });
  const btnVoice = $('#btnVoice');
  if (!TTS) { btnVoice.hidden = true; opts.voice = false; }
  btnVoice.addEventListener('click', () => {
    opts.voice = !opts.voice; store.opts = opts; save();
    btnVoice.setAttribute('aria-pressed', opts.voice);
    if (opts.voice) { voiceBroken = false; prime(); say(t('v.on')); } else hush();
  });
  // 安卓要求首次发声必须在用户手势内：任何一次点击 / 按键都先把引擎解锁
  ['pointerdown', 'touchend', 'keydown'].forEach(ev =>
    document.addEventListener(ev, () => { if (opts.voice) prime(); }, { passive: true }));
  const lg = $('#langs');
  if (lg) lg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-lang]'); if (!b || b.dataset.lang === opts.lang) return;
    opts.lang = b.dataset.lang; store.opts = opts; save(); applyLang();
  });
  $('#btnClearLog').addEventListener('click', () => {
    if (!log.length) return;
    if (confirm(t('log.clear') + '?')) { log = []; store.log = log; save(); renderLog(); }
  });

  el.presets.addEventListener('click', (e) => {
    const b = e.target.closest('.preset'); if (!b || b.disabled) return;
    Object.assign(cfg, PRESETS.find(p => p.id === b.dataset.id).cfg);
    store.cfg = cfg; save();
    renderPresets(); renderParams(); reset();
  });
  el.params.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.key === 'tail') {
      cfg.tail = !cfg.tail;
    } else {
      const def = PARAMS.find(p => p.key === b.dataset.key);
      const v = Math.min(def.max, Math.max(def.min, cfg[def.key] + def.step * Number(b.dataset.d)));
      if (v === cfg[def.key]) return;
      cfg[def.key] = v;
    }
    store.cfg = cfg; save();
    renderParams(); renderPresets(); reset();
  });

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') {
      if (el.intro.classList.contains('on')) hideIntro(); else closeDrawer();
      return;
    }
    if (el.intro.classList.contains('on')) return;
    if (e.code === 'Space') { e.preventDefault(); toggle(); }
    else if (e.key === 'r' || e.key === 'R') reset();
    else if (e.key === 's' || e.key === 'S') skip();
    else if ((e.key === 'v' || e.key === 'V') && TTS) btnVoice.click();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.running) pause(); });

  /* ── 初始化 ── */
  $('#btnSound').setAttribute('aria-pressed', opts.sound);
  $('#btnTick').setAttribute('aria-pressed', opts.tick);
  btnVoice.setAttribute('aria-pressed', opts.voice);
  paintWall();
  buildDial();
  morphTo('idle');
  applyLang();
  if (!store.intro) showIntro();
  // 页面从后台切回前台时，引擎可能卡在 paused
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && TTS && opts.voice) { try { window.speechSynthesis.resume(); } catch {} }
  });
})();
