/* ===== 工作台数据 ===== */

// 侧边栏导航配置（使用 SVG 图标 + 文字，避免 emoji 字体缺失）
const NAV_ITEMS = [
  { id: 'fitness',  name: '健身塑形', icon: 'fitness' },
  { id: 'english',  name: '英语学习', icon: 'english' },
  { id: 'ipo',      name: '港股IPO',  icon: 'ipo' },
  { id: 'hksi',     name: '证券期货', icon: 'hksi' },
  { id: 'express',  name: '沟通能力', icon: 'express' },
  { id: 'news',     name: '当日新闻', icon: 'news' },
  { id: 'account',  name: '我的账户', icon: 'account' },
];

// 工作台名称
const APP_NAME = 'winter 工作台';

// SVG 图标库（精简通用，适配浅色背景）
const ICONS = {
  fitness: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg>',
  english: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/></svg>',
  ipo: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/></svg>',
  hksi: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/></svg>',
  express: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>',
  news: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 5H6V6h12v2zm-8 8H6v-6h4v6zm8 0h-6v-2h6v2zm0-4h-6v-2h6v2z"/></svg>',
  account: '<svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M21 7.28V5c0-1.1-.9-2-2-2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-2.28c.59-.35 1-.98 1-1.72V9c0-.74-.41-1.38-1-1.72zM20 9v6h-4V9h4zM5 19V5h14v2h-6c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h6v2H5z"/></svg>',
};

// 通用小图标
const ICON = {
  breakfast: '☀',
  lunch: '🍱',
  dinner: '🥗',
  snack: '🥜',
  fire: '🔥',
  star: '★',
  starOutline: '☆',
  check: '✓',
  arrow: '→',
  bookmark: '📖',
  speaker: '🔊',
  mic: '🎤',
  search: '🔍',
  filter: '▾',
};

/* =========================================================
 * 1. 健身塑形 - 每日饮食方案（7 天循环）
 * ========================================================= */
const FITNESS_PLANS = [
  {
    day: 'Day 1', date: '周五', totalKcal: 1850,
    summary: '高蛋白中碳水，激活代谢',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '燕麦牛奶 + 水煮蛋 + 蓝莓', kcal: 420,
        ratio: 'P 28g · C 52g · F 12g',
        items: '燕麦 40g / 牛奶 200ml / 鸡蛋 2 个 / 蓝莓 50g' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '糙米饭 + 香煎鸡胸 + 西兰花', kcal: 580,
        ratio: 'P 42g · C 65g · F 14g',
        items: '糙米 80g / 鸡胸 150g / 西兰花 200g / 橄榄油 5g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '三文鱼 + 藜麦 + 芦笋', kcal: 520,
        ratio: 'P 36g · C 45g · F 18g',
        items: '三文鱼 120g / 藜麦 60g / 芦笋 150g / 柠檬少许' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '希腊酸奶 + 杏仁', kcal: 230,
        ratio: 'P 18g · C 12g · F 14g',
        items: '无糖酸奶 150g / 杏仁 15g' },
    ],
  },
  {
    day: 'Day 2', date: '周六', totalKcal: 1800,
    summary: '中等蛋白，强化蔬菜纤维',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '全麦三明治 + 牛油果 + 番茄', kcal: 410,
        ratio: 'P 22g · C 48g · F 16g',
        items: '全麦面包 2 片 / 鸡蛋 1 个 / 牛油果半个 / 番茄 50g' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '牛肉拌面 + 时蔬', kcal: 600,
        ratio: 'P 38g · C 70g · F 14g',
        items: '荞麦面 80g / 牛里脊 100g / 菠菜 100g / 胡萝卜 50g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '豆腐虾仁 + 杂粮饭 + 凉拌黄瓜', kcal: 480,
        ratio: 'P 32g · C 50g · F 12g',
        items: '嫩豆腐 200g / 虾仁 80g / 杂粮饭 60g / 黄瓜 100g' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '苹果 + 花生酱', kcal: 220,
        ratio: 'P 6g · C 28g · F 10g',
        items: '苹果 1 个 / 花生酱 10g' },
    ],
  },
  {
    day: 'Day 3', date: '周日', totalKcal: 1880,
    summary: '高碳水日，训练后补给',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '红薯 + 牛奶 + 蛋白棒', kcal: 450,
        ratio: 'P 30g · C 65g · F 10g',
        items: '红薯 200g / 牛奶 250ml / 蛋白棒 1 根' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '鸡腿肉 + 土豆 + 玉米', kcal: 620,
        ratio: 'P 40g · C 80g · F 14g',
        items: '去皮鸡腿 150g / 土豆 150g / 玉米半根 / 青菜 100g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '鳕鱼 + 红薯 + 西葫芦', kcal: 490,
        ratio: 'P 34g · C 48g · F 10g',
        items: '鳕鱼 130g / 红薯 150g / 西葫芦 200g' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '香蕉 + 牛奶', kcal: 220,
        ratio: 'P 8g · C 38g · F 4g',
        items: '香蕉 1 根 / 牛奶 200ml' },
    ],
  },
  {
    day: 'Day 4', date: '周一', totalKcal: 1820,
    summary: '均衡日，主打海鱼与根茎',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '豆浆 + 全麦包 + 煎蛋', kcal: 400,
        ratio: 'P 24g · C 45g · F 14g',
        items: '无糖豆浆 300ml / 全麦餐包 2 个 / 煎蛋 1 个' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '金枪鱼 + 藜麦 + 时蔬沙拉', kcal: 580,
        ratio: 'P 36g · C 60g · F 16g',
        items: '水浸金枪鱼 120g / 藜麦 70g / 生菜 100g / 彩椒 80g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '番茄牛腩 + 糙米饭 + 菠菜', kcal: 540,
        ratio: 'P 38g · C 55g · F 18g',
        items: '牛腩 100g / 糙米 60g / 番茄 150g / 菠菜 100g' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '坚果 + 蓝莓酸奶', kcal: 220,
        ratio: 'P 12g · C 22g · F 12g',
        items: '混合坚果 15g / 蓝莓酸奶 100g' },
    ],
  },
  {
    day: 'Day 5', date: '周二', totalKcal: 1860,
    summary: '增肌日，高蛋白补给',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '蛋白奶昔 + 燕麦 + 香蕉', kcal: 460,
        ratio: 'P 35g · C 55g · F 10g',
        items: '乳清蛋白 30g / 燕麦 40g / 香蕉半根 / 牛奶 200ml' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '鸡胸 + 红薯 + 西蓝花', kcal: 620,
        ratio: 'P 48g · C 65g · F 12g',
        items: '鸡胸 180g / 红薯 200g / 西蓝花 200g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '虾仁 + 蔬菜 + 杂粮饭', kcal: 480,
        ratio: 'P 30g · C 50g · F 10g',
        items: '虾仁 120g / 时蔬 200g / 杂粮饭 60g' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '茶叶蛋 + 小番茄', kcal: 200,
        ratio: 'P 14g · C 6g · F 12g',
        items: '茶叶蛋 2 个 / 小番茄 100g' },
    ],
  },
  {
    day: 'Day 6', date: '周三', totalKcal: 1900,
    summary: '家庭日，兼顾口感与均衡',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '小米粥 + 鸡蛋饼 + 凉拌黄瓜', kcal: 430,
        ratio: 'P 22g · C 60g · F 12g',
        items: '小米 50g / 鸡蛋 2 个 / 面粉 30g / 黄瓜 100g' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '清蒸鲈鱼 + 米饭 + 时蔬', kcal: 600,
        ratio: 'P 40g · C 70g · F 12g',
        items: '鲈鱼 150g / 米饭 100g / 青菜 150g / 冬瓜 100g' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '番茄虾仁意面', kcal: 560,
        ratio: 'P 30g · C 80g · F 14g',
        items: '全麦意面 80g / 虾仁 100g / 番茄 150g / 橄榄油 8g' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '酸奶水果杯', kcal: 210,
        ratio: 'P 10g · C 32g · F 4g',
        items: '无糖酸奶 150g / 草莓 80g / 燕麦 10g' },
    ],
  },
  {
    day: 'Day 7', date: '周四', totalKcal: 1780,
    summary: '轻食日，给肠胃放个假',
    meals: [
      { type: '早餐', icon: 'sun', color: '#FFE0B2',
        name: '蔬菜鸡蛋卷 + 豆浆', kcal: 380,
        ratio: 'P 22g · C 30g · F 18g',
        items: '鸡蛋 2 个 / 菠菜 50g / 胡萝卜 30g / 豆浆 250ml' },
      { type: '午餐', icon: 'lunch', color: '#C8E6C9',
        name: '鸡胸沙拉 + 全麦面包', kcal: 520,
        ratio: 'P 38g · C 45g · F 18g',
        items: '鸡胸 120g / 混合生菜 150g / 番茄 / 黄瓜 / 全麦面包 1 片' },
      { type: '晚餐', icon: 'dinner', color: '#DCEDC8',
        name: '鱼片粥 + 凉拌木耳', kcal: 460,
        ratio: 'P 30g · C 55g · F 8g',
        items: '草鱼片 100g / 大米 50g / 木耳 50g / 姜丝少许' },
      { type: '加餐', icon: 'snack', color: '#FFF9C4',
        name: '黄瓜 + 腰果', kcal: 220,
        ratio: 'P 8g · C 12g · F 16g',
        items: '黄瓜 1 根 / 腰果 20g' },
    ],
  },
];

/* =========================================================
 * 2. 英语学习 - 零基础 7 天学习内容
 * ========================================================= */
const ENGLISH_DAYS = [
  {
    grammar: { title: '音标入门：元音 /iː/ 与 /ɪ/ 的区别',
      content: '元音 /iː/ 是长元音，发音时嘴角向两边拉开，舌位靠前；/ɪ/ 是短元音，嘴型更放松，舌位稍低。例：sheep /ʃiːp/（绵羊）vs ship /ʃɪp/（轮船）。' },
    words: [
      { word: 'hello', phon: '/həˈloʊ/', pos: 'int.', trans: '你好；喂', ex: 'Hello, my name is Tom. 你好，我叫 Tom。' },
      { word: 'thank', phon: '/θæŋk/', pos: 'v.', trans: '感谢；谢谢', ex: 'Thank you for your help. 谢谢你的帮助。' },
      { word: 'please', phon: '/pliːz/', pos: 'adv.', trans: '请', ex: 'Please sit down. 请坐。' },
      { word: 'sorry', phon: '/ˈsɒri/', pos: 'adj.', trans: '抱歉的；对不起', ex: 'I am sorry, I am late. 对不起，我迟到了。' },
      { word: 'yes', phon: '/jes/', pos: 'adv.', trans: '是的', ex: 'Yes, I agree. 是的，我同意。' },
      { word: 'no', phon: '/noʊ/', pos: 'adv.', trans: '不；没有', ex: 'No, thank you. 不，谢谢。' },
    ],
    follow: ['Hello, how are you?', 'Nice to meet you.', 'I am fine, thank you.'],
  },
  {
    grammar: { title: '基础语法点：人称代词 I / you / he / she',
      content: 'I（我）永远大写；you（你/你们）单复数同形；he（他）指男性，she（她）指女性。搭配 be 动词：I am / You are / He is / She is。' },
    words: [
      { word: 'name', phon: '/neɪm/', pos: 'n.', trans: '名字；姓名', ex: 'What is your name? 你叫什么名字？' },
      { word: 'good', phon: '/ɡʊd/', pos: 'adj.', trans: '好的；棒的', ex: 'Have a good day! 祝你一天愉快！' },
      { word: 'morning', phon: '/ˈmɔːrnɪŋ/', pos: 'n.', trans: '早晨；上午', ex: 'Good morning, teacher! 老师早上好！' },
      { word: 'night', phon: '/naɪt/', pos: 'n.', trans: '夜晚；晚上', ex: 'Good night, mom. 妈妈，晚安。' },
      { word: 'friend', phon: '/frend/', pos: 'n.', trans: '朋友', ex: 'He is my best friend. 他是我最好的朋友。' },
      { word: 'family', phon: '/ˈfæməli/', pos: 'n.', trans: '家庭；家人', ex: 'I love my family. 我爱我的家人。' },
    ],
    follow: ['What is your name?', 'I am a student.', 'He is my friend.'],
  },
  {
    grammar: { title: '基础语法点：一般现在时 be 动词',
      content: '一般现在时表状态或习惯。be 动词随主语变化：I am / He/She/It is / We/You/They are。否定：is not = isn\'t，are not = aren\'t。' },
    words: [
      { word: 'student', phon: '/ˈstuːdnt/', pos: 'n.', trans: '学生', ex: 'I am a student. 我是一名学生。' },
      { word: 'teacher', phon: '/ˈtiːtʃər/', pos: 'n.', trans: '老师；教师', ex: 'She is a good teacher. 她是一位好老师。' },
      { word: 'book', phon: '/bʊk/', pos: 'n.', trans: '书；书本', ex: 'This is my book. 这是我的书。' },
      { word: 'apple', phon: '/ˈæpl/', pos: 'n.', trans: '苹果', ex: 'I eat an apple every day. 我每天吃一个苹果。' },
      { word: 'water', phon: '/ˈwɔːtər/', pos: 'n.', trans: '水', ex: 'Drink more water. 多喝水。' },
      { word: 'happy', phon: '/ˈhæpi/', pos: 'adj.', trans: '快乐的；开心的', ex: 'I am very happy. 我非常开心。' },
    ],
    follow: ['I am a student.', 'She is a teacher.', 'They are happy.'],
  },
  {
    grammar: { title: '基础语法点：指示代词 this / that',
      content: 'this（这个）用于近处，that（那个）用于远处。复数为 these（这些）/ those（那些）。' },
    words: [
      { word: 'this', phon: '/ðɪs/', pos: 'pron.', trans: '这；这个', ex: 'This is my pen. 这是我的钢笔。' },
      { word: 'that', phon: '/ðæt/', pos: 'pron.', trans: '那；那个', ex: 'That is your bag. 那是你的包。' },
      { word: 'cat', phon: '/kæt/', pos: 'n.', trans: '猫', ex: 'I have a cat. 我有一只猫。' },
      { word: 'dog', phon: '/dɔːɡ/', pos: 'n.', trans: '狗', ex: 'The dog is cute. 这只狗很可爱。' },
      { word: 'red', phon: '/red/', pos: 'adj.', trans: '红色的', ex: 'The apple is red. 苹果是红色的。' },
      { word: 'big', phon: '/bɪɡ/', pos: 'adj.', trans: '大的', ex: 'It is a big house. 这是一栋大房子。' },
    ],
    follow: ['This is a book.', 'That is a cat.', 'These are my friends.'],
  },
  {
    grammar: { title: '基础语法点：基数词 1-10',
      content: 'one 1, two 2, three 3, four 4, five 5, six 6, seven 7, eight 8, nine 9, ten 10。注意 12 是 twelve, 13 是 thirteen。' },
    words: [
      { word: 'one', phon: '/wʌn/', pos: 'num.', trans: '一；一个', ex: 'I have one apple. 我有一个苹果。' },
      { word: 'two', phon: '/tuː/', pos: 'num.', trans: '二；两个', ex: 'Two cats are playing. 两只猫在玩耍。' },
      { word: 'three', phon: '/θriː/', pos: 'num.', trans: '三；三个', ex: 'There are three books. 这里有三本书。' },
      { word: 'ten', phon: '/ten/', pos: 'num.', trans: '十', ex: 'I have ten fingers. 我有十根手指。' },
      { word: 'year', phon: '/jɪr/', pos: 'n.', trans: '年；年岁', ex: 'I am ten years old. 我十岁。' },
      { word: 'time', phon: '/taɪm/', pos: 'n.', trans: '时间', ex: 'What time is it? 几点了？' },
    ],
    follow: ['I am ten years old.', 'I have two cats.', 'There are three books.'],
  },
  {
    grammar: { title: '基础语法点：情态动词 can 的用法',
      content: 'can 表示"能、会"，后接动词原形。否定 can\'t = cannot。一般现在时中各人称都用 can。' },
    words: [
      { word: 'can', phon: '/kæn/', pos: 'v.', trans: '能；会', ex: 'I can swim. 我会游泳。' },
      { word: 'swim', phon: '/swɪm/', pos: 'v.', trans: '游泳', ex: 'Can you swim? 你会游泳吗？' },
      { word: 'run', phon: '/rʌn/', pos: 'v.', trans: '跑；奔跑', ex: 'I can run fast. 我能跑得很快。' },
      { word: 'read', phon: '/riːd/', pos: 'v.', trans: '阅读；读', ex: 'She can read English. 她会读英语。' },
      { word: 'sing', phon: '/sɪŋ/', pos: 'v.', trans: '唱歌', ex: 'He can sing well. 他唱歌很好听。' },
      { word: 'dance', phon: '/dæns/', pos: 'v.', trans: '跳舞', ex: 'They can dance. 他们会跳舞。' },
    ],
    follow: ['I can swim.', 'Can you help me?', 'She can read English.'],
  },
  {
    grammar: { title: '基础语法点：一般现在时实义动词',
      content: '主语是第三人称单数（he/she/it）时，动词加 -s 或 -es：work→works, go→goes, study→studies。否定用 does not (doesn\'t)。' },
    words: [
      { word: 'work', phon: '/wɜːrk/', pos: 'v.', trans: '工作；劳动', ex: 'He works in a company. 他在一家公司工作。' },
      { word: 'live', phon: '/lɪv/', pos: 'v.', trans: '居住；生活', ex: 'I live in Beijing. 我住在北京。' },
      { word: 'like', phon: '/laɪk/', pos: 'v.', trans: '喜欢', ex: 'She likes music. 她喜欢音乐。' },
      { word: 'play', phon: '/pleɪ/', pos: 'v.', trans: '玩；演奏', ex: 'He plays football. 他踢足球。' },
      { word: 'eat', phon: '/iːt/', pos: 'v.', trans: '吃', ex: 'I eat breakfast at 7. 我七点吃早餐。' },
      { word: 'drink', phon: '/drɪŋk/', pos: 'v.', trans: '喝；饮用', ex: 'She drinks coffee. 她喝咖啡。' },
    ],
    follow: ['He works hard.', 'I like apples.', 'She drinks milk every day.'],
  },
];

/* =========================================================
 * 3. 港股 IPO 知识课程
 * ========================================================= */
const IPO_CHAPTERS = [
  {
    ch: '第 1 节', title: '基础概念：什么是港股 IPO',
    points: [
      { h: '核心定义', items: [
        '<b>IPO（Initial Public Offering）</b>：首次公开招股，指企业第一次向公众投资者出售股份并在港交所挂牌交易。',
        '港股 IPO 由<b>香港联合交易所（联交所）</b>负责审核上市资格，由<b>证监会（SFC）</b>进行双重存档监管。',
      ]},
      { h: '关键参与方', items: [
        '发行人 / 上市公司（Company）；',
        '保荐人（Sponsor）通常为投行；',
        '承销商 / 包销团（Underwriter）；',
        '法律顾问、会计师、资产评估机构；',
        '配售代理、股份过户处。',
      ]},
      { h: '发行方式', items: [
        '公开认购（Public Offer）：散户申购，约占发行量的 10%；',
        '国际配售（International Placing）：机构投资者，约占 90%；',
        '回拨机制：超额认购倍数达到一定标准时，公开部分扩大。',
      ]},
    ],
  },
  {
    ch: '第 2 节', title: '监管框架：港交所 + 证监会双层架构',
    points: [
      { h: '双层监管', items: [
        '<b>香港证监会（SFC）</b>：监管牌照、披露质量、防止欺诈；',
        '<b>港交所（HKEX）/ 联交所</b>：审核上市资格、上市规则执行；',
        '两者形成 "<b>双重存档（Dual Filing）</b>" 机制。',
      ]},
      { h: '主要法规', items: [
        '《证券及期货条例》（SFO）—— 主体法规；',
        '《公司收购、合并及股份回购守则》；',
        '《上市规则》（主板《主板上市规则》第 8 章 / GEM 第 11 章）；',
        '《证券上市规则》附录中的上市资格、财务测试。',
      ]},
      { h: '监管核心', items: [
        '保护投资者利益；',
        '确保市场公平、有序、透明；',
        '减少系统性风险。',
      ]},
    ],
  },
  {
    ch: '第 3 节', title: '上市条件：财务测试与资格门槛',
    points: [
      { h: '主板财务测试（3 选 1）', items: [
        '① 盈利测试：最近 3 年盈利 ≥ 5,000 万港元（最近 1 年 ≥ 2,000 万，前 2 年合计 ≥ 3,000 万）；',
        '② 市值 / 收入测试：上市时市值 ≥ 40 亿港元，最近 1 年收入 ≥ 5 亿港元；',
        '③ 市值 / 收入 / 现金流量测试：上市时市值 ≥ 20 亿港元，最近 1 年收入 ≥ 5 亿港元，前 3 年现金流入合计 ≥ 1 亿港元。',
      ]},
      { h: '其他必备条件', items: [
        '最低市值：上市时 ≥ 5 亿港元（特殊情况由联交所酌情）；',
        '公众持股：≥ 25%（若市值 > 100 亿，可降至 10%）；',
        '股东人数：至少 300 名；',
        '管理层稳定：至少 3 年前由同一批人管理；',
        '保荐人：必须委任合资格保荐人。',
      ]},
      { h: 'GEM（前创业板）', items: [
        '无最低盈利要求；',
        '最低市值 1.5 亿港元；',
        '公众持股 ≥ 20%；',
        '强制保荐期 2 年。',
      ]},
    ],
  },
  {
    ch: '第 4 节', title: '保荐制度：保荐人的职责与角色',
    points: [
      { h: '保荐人定义', items: [
        '由联交所批准、可担任上市保荐的机构，通常为投行；',
        '负责辅导、推荐、协助发行人完成整个上市流程；',
        '在上市文件中承担 "<b>尽职调查（Due Diligence）</b>" 责任。',
      ]},
      { h: '保荐人核心职责', items: [
        '协助起草招股书（Prospectus）；',
        '进行尽职调查，确保披露真实、准确、完整；',
        '向联交所提交上市申请（A1 表格）；',
        '辅导公司董事了解《上市规则》及责任；',
        '上市后继续履行 "<b>保荐期</b>" 内的持续督导义务（一般 6 个月）。',
      ]},
      { h: '责任与风险', items: [
        '保荐人因虚假陈述须承担民事赔偿甚至刑事责任；',
        '联交所可对违规保荐人采取纪律处分（警告、罚款、吊销资格）。',
      ]},
    ],
  },
  {
    ch: '第 5 节', title: '招股流程：从立项到挂牌的完整路径',
    points: [
      { h: '阶段 1：筹备期（Pre-IPO）', items: [
        '引入战略投资者 / Pre-IPO 融资；',
        '重组架构（红筹 / H 股 / 直接持股）；',
        '委任保荐人、律师、会计师、资产评估机构。',
      ]},
      { h: '阶段 2：申请与聆讯', items: [
        '向联交所提交 A1 申请（招股书草稿）；',
        '证监会与联交所双重存档；',
        '通过 "<b>上市委员会聆讯（Listing Committee Hearing）</b>"；',
        '获得上市批准。',
      ]},
      { h: '阶段 3：发行与挂牌', items: [
        '正式刊发招股书；',
        '公开招股期（一般 3-5 个工作日）；',
        '定价、公布配售结果；',
        '首日挂牌交易。',
      ]},
      { h: '关键时间节点', items: [
        'A1 提交至聆讯：通常 3-6 个月；',
        '聆讯至刊发招股书：1-2 周；',
        '招股至挂牌：约 2 周。',
      ]},
    ],
  },
  {
    ch: '第 6 节', title: '定价配售：发行价格与回拨机制',
    points: [
      { h: '定价机制', items: [
        '<b>固定价（Fixed Price）</b>：发行人事先确定价格；',
        '<b>累计投标（Book Building）</b>：根据机构订单簿决定最终发行价；',
        '港股 IPO 多采用 "<b>累计投标 + 公开认购</b>" 混合方式。',
      ]},
      { h: '回拨机制', items: [
        '初始：公开发售 10%，国际配售 90%；',
        '当公开认购超额 10-50 倍：回拨至 30%；',
        '超额 50-100 倍：回拨至 40%；',
        '超额 100 倍以上：回拨至 50%。',
      ]},
      { h: '基石投资者', items: [
        '上市前签订认购协议的大型机构；',
        '通常有 6 个月禁售期；',
        '为发行提供背书。',
      ]},
    ],
  },
  {
    ch: '第 7 节', title: '后市机制：暗盘、绿鞋与稳价',
    points: [
      { h: '暗盘交易（Grey Market）', items: [
        '正式挂牌前一交易日，由部分券商提供的场外交易；',
        '反映市场对首日表现的预期；',
        '注意：流动性低、价差大、有失真可能。',
      ]},
      { h: '绿鞋机制（Over-allotment Option）', items: [
        '超额配售权：发行规模的 15% 可在上市后 30 日内超额配售；',
        '主承销商可选择：① 行使绿鞋增发 15% 平摊需求；② 在二级市场买入稳价；',
        '目的：防止上市后股价大幅破发。',
      ]},
      { h: '稳定价格行动', items: [
        '主承销商在上市后 30 日内可进行稳价操作；',
        '在价格跌破发行价时买入支撑；',
        '稳定期结束后股价回归真实供需。',
      ]},
    ],
  },
];

/* =========================================================
 * 4. 证券期货学习（HKSI 卷一）分章 + 配套习题
 * ========================================================= */
const HKSI_CHAPTERS = [
  {
    id: 1, title: '香港金融业监管概览', sub: '证监会的角色、目标与架构',
    reading: `
      <h3>1. 香港金融监管的总体目标</h3>
      <p>香港证监会（SFC）的四大目标：维持市场公平、有序、透明；促进市场自发调节；为投资者提供保障；减少金融犯罪。</p>
      <h4>关键要点</h4>
      <ul>
        <li>香港证监会是<b>独立法定机构</b>，根据《证券及期货条例》（SFO）成立；</li>
        <li>主要监管对象：<b>持牌人</b>（如券商、投行、基金经理）；</li>
        <li>不直接监管<b>上市公司</b>——由港交所负责，但 SFC 拥有对上市公司的"双重存档"权；</li>
        <li>与<b>国际证监会组织（IOSCO）</b>密切合作，参与跨境监管。</li>
      </ul>
      <h4>易考点</h4>
      <ul>
        <li>SFC 何时介入调查？——接到投诉、发现违规、市场异常时；</li>
        <li>证监会的资金来源：主要来自<b>市场征费</b>，不依赖政府拨款；</li>
        <li><b>《证券及期货条例》</b>于 2003 年生效，整合了 10 部旧条例。</li>
      </ul>
    `,
    quiz: [
      { q: '香港证监会（SFC）的主要监管目标不包括以下哪项？',
        options: ['维持市场公平有序','保障投资者','直接监管上市公司日常运营','减少金融犯罪'],
        answer: 'C', explain: 'SFC 不直接监管上市公司的日常运营，这由<b>港交所（HKEX）</b>通过《上市规则》负责。SFC 主要监管持牌人和市场行为。' },
      { q: '《证券及期货条例》（SFO）于哪一年生效？',
        options: ['1997','2003','2008','2014'], answer: 'B',
        explain: 'SFO 于 2003 年 4 月 1 日生效，整合了此前的 10 部证券及期货相关条例。' },
      { q: '关于证监会的资金来源，下列说法正确的是？',
        options: ['完全依赖政府拨款','主要来自市场征费','由港交所支付','由持牌人按固定比例上缴'],
        answer: 'B', explain: 'SFC 的主要资金来源是<b>市场征费</b>和牌照费，独立于政府财政。' },
    ],
  },
  {
    id: 2, title: '相关香港法例及《公司条例》的原则', sub: '普通法、衡平法与公司法',
    reading: `
      <h3>1. 香港法律制度</h3>
      <p>香港属<b>普通法（Common Law）</b>司法管辖区，源自英国法律体系。法律渊源包括：成文法、判例法、习惯法。</p>
      <h4>关键要点</h4>
      <ul>
        <li><b>成文法（Statute Law）</b>：由立法会通过，例如《公司条例》《证券及期货条例》；</li>
        <li><b>判例法（Case Law）</b>：法院判决具有约束力，下级法院须遵循上级判决；</li>
        <li><b>衡平法（Equity）</b>：补充普通法的不足，例如信托法、禁制令；</li>
        <li>终审权：香港终审法院。</li>
      </ul>
      <h3>2. 《公司条例》核心</h3>
      <ul>
        <li>现行《公司条例》（Cap. 622）于 2014 年生效；</li>
        <li>统一了香港公司的设立、运营、合并、清盘等规则；</li>
        <li>重要概念：<b>法人地位（Legal Personality）</b>——公司是独立法人；</li>
        <li><b>董事受信责任（Fiduciary Duty）</b>：对公司忠诚、谨慎、避免利益冲突。</li>
      </ul>
    `,
    quiz: [
      { q: '香港的法律体系属于？',
        options: ['大陆法系','普通法系','伊斯兰法系','混合法系'],
        answer: 'B', explain: '香港属<b>普通法系（Common Law）</b>，源自英国，强调判例法的约束力。' },
      { q: '现行《公司条例》（Cap. 622）于哪一年生效？',
        options: ['2003','2008','2014','2018'], answer: 'C',
        explain: '《公司条例》（Cap. 622）于 2014 年 3 月 3 日生效，取代此前的旧《公司条例》。' },
      { q: '关于公司董事的"受信责任"，下列哪项不属于？',
        options: ['对公司忠诚','避免利益冲突','谨慎行使职权','优先考虑个人利益'],
        answer: 'D', explain: '董事受信责任要求<b>优先考虑公司利益</b>，而非个人利益。' },
    ],
  },
  {
    id: 3, title: '《证券及期货条例》', sub: '架构、发牌、监管核心',
    reading: `
      <h3>1. 条例结构</h3>
      <p>SFO 共 17 部（Part I - Part XVII），涵盖：监管机构（Part II）、发牌（Part V）、业务操守（Part VII/IX）、市场失当行为（Part XIII/XIV）等。</p>
      <h4>关键要点</h4>
      <ul>
        <li><b>Part V 牌照制度</b>：1-10 号牌照，分别对应 10 类受规管活动（如证券交易、期货合约交易、资产管理等）；</li>
        <li><b>Part VII 业务操守</b>：要求持牌人以客户利益为先，公平对待客户；</li>
        <li><b>Part VIII 监管调查</b>：SFC 的调查权、搜查权、要求提供资料的权力；</li>
        <li><b>Part XIII 市场失当行为审裁处（MIC）</b>：处理内幕交易、操纵市场等；</li>
        <li><b>Part XIV 内幕交易</b>：列为刑事罪行。</li>
      </ul>
      <h3>2. 10 类受规管活动（重点）</h3>
      <ul>
        <li>1 号：证券交易；2 号：期货合约交易；3 号：杠杆式外汇交易；</li>
        <li>4 号：就证券提供意见；5 号：就期货合约提供意见；</li>
        <li>6 号：机构融资咨询；7 号：提供自动化交易服务；</li>
        <li>8 号：证券保证金融资；9 号：资产管理；10 号：信贷评级服务。</li>
      </ul>
    `,
    quiz: [
      { q: '《证券及期货条例》中，关于"内幕交易"的规定主要在？',
        options: ['Part V','Part VII','Part XIV','Part XV'],
        answer: 'C', explain: '<b>Part XIV</b> 处理内幕交易相关罪行；Part XIII 是市场失当行为审裁处（MIC）。' },
      { q: '"证券交易"对应的受规管活动编号是？',
        options: ['1 号','3 号','6 号','9 号'], answer: 'A',
        explain: '<b>1 号牌照</b> = 证券交易；9 号牌照 = 资产管理。' },
      { q: '下列哪一项不属于《证券及期货条例》规定的市场失当行为？',
        options: ['内幕交易','操纵市场','虚假交易','正常套期保值'],
        answer: 'D', explain: '正常套期保值是合法合规的风险管理行为，<b>不属于</b>市场失当行为。' },
    ],
  },
  {
    id: 4, title: '发牌及注册与附属法例', sub: '申请流程、资本与客户资产',
    reading: `
      <h3>1. 发牌要求</h3>
      <p>在港从事受规管活动必须取得 SFC 牌照。申请主体分为：<b>持牌法团（Licensed Corporation）</b>、<b>持牌代表（Licensed Representative）</b>、<b>负责人员（Responsible Officer, RO）</b>。</p>
      <h4>关键要点</h4>
      <ul>
        <li>每家持牌法团至少 2 名 RO，其中 1 名为"<b>合规主任</b>"，1 名为"<b>高级管理团队</b>"成员；</li>
        <li><b>胜任能力</b>：通过相关考试（如 HKSI 卷一/卷二）+ 行业经验；</li>
        <li><b>财政资源</b>：根据受规管活动类型，最低实缴股本 500 万 - 5,000 万港元；</li>
        <li><b>客户资产分离</b>：客户证券、款项必须与公司自有资产<b>严格分离</b>。</li>
      </ul>
      <h3>2. 重要附属法例</h3>
      <ul>
        <li>《证券及期货（财政资源）规则》（FRR）：最低流动资金要求；</li>
        <li>《证券及期货（客户证券）规则》：客户证券的保管与再质押；</li>
        <li>《证券及期货（客户款项）规则》：客户款项的隔离与处理；</li>
        <li>《证券及期货（成交单据、户口结单及收据）规则》。</li>
      </ul>
    `,
    quiz: [
      { q: '持牌法团至少需要多少名"负责人员（RO）"？',
        options: ['1 名','2 名','3 名','5 名'], answer: 'B',
        explain: 'SFC 要求每家持牌法团至少 2 名 RO，包括 1 名合规主任和 1 名高管。' },
      { q: '关于客户资产的处理，下列说法错误的是？',
        options: ['必须与公司自有资产分离','可挪用于公司日常运营','需存于指定信托账户','需定期对账'],
        answer: 'B', explain: '客户资产<b>严禁挪用于公司运营</b>，必须严格分离保管，违反属严重违规。' },
      { q: '《证券及期货（财政资源）规则》（FRR）规定的监管对象是？',
        options: ['投资者','持牌法团的最低流动资金','上市公司','港交所'],
        answer: 'B', explain: 'FRR 规定持牌法团必须维持的<b>最低流动资金</b>，以应对风险。' },
    ],
  },
  {
    id: 5, title: '业务操守与客户关系', sub: '操守准则、合规与利益冲突',
    reading: `
      <h3>1. 《操守准则》（Code of Conduct）</h3>
      <p>SFC 发布的《持牌人或注册人操守准则》是持牌人日常行为的核心规范。</p>
      <h4>关键原则</h4>
      <ul>
        <li><b>诚实公平（Honesty & Fairness）</b>：以客户利益为先；</li>
        <li><b>勤勉尽责（Due Diligence）</b>：充分了解客户与产品；</li>
        <li><b>适当性（Know Your Client, KYC）</b>：确保产品适合客户的风险承受能力；</li>
        <li><b>披露义务</b>：充分披露费用、风险、利益冲突；</li>
        <li><b>最佳执行（Best Execution）</b>：以最优条件执行客户交易。</li>
      </ul>
      <h3>2. 利益冲突管理</h3>
      <ul>
        <li>识别：识别所有可能利益冲突；</li>
        <li>披露：向客户充分披露冲突；</li>
        <li>管理：通过内部防火墙、隔离部门等手段管理；</li>
        <li>避免：必要时需放弃相关业务以避免冲突。</li>
      </ul>
    `,
    quiz: [
      { q: '"KYC" 在《操守准则》中指？',
        options: ['了解你的产品','了解你的客户','知晓你的成本','掌握你的控制'],
        answer: 'B', explain: 'KYC = <b>Know Your Client</b>，即了解你的客户，包括风险偏好、财务状况、投资经验。' },
      { q: '关于"最佳执行"原则，下列说法错误的是？',
        options: ['以最优条件执行客户交易','只考虑价格因素','应综合考虑价格、速度、可靠性','适用于所有客户订单'],
        answer: 'B', explain: '最佳执行<b>不是只看价格</b>，而需综合考虑价格、速度、执行确定性等多重因素。' },
      { q: '持牌人发现自身存在与客户的利益冲突时，应当？',
        options: ['隐瞒不报','立即与客户对冲','向客户充分披露并采取管理措施','终止所有业务'],
        answer: 'C', explain: '根据《操守准则》，应<b>及时披露</b>冲突，并采取管理措施（如内部隔离）。' },
    ],
  },
  {
    id: 6, title: '业务运作与常规', sub: '内控、反洗钱与合规管理',
    reading: `
      <h3>1. 内部监控与合规</h3>
      <p>持牌法团必须建立完善的<b>内部监控系统</b>，包括：合规部门、风险管理、内部审计、员工培训。</p>
      <h4>关键要点</h4>
      <ul>
        <li><b>三层防线</b>：业务部门 → 风险/合规 → 内部审计；</li>
        <li><b>独立合规主任</b>：直接向董事会汇报；</li>
        <li><b>员工合规培训</b>：每年不少于规定学时；</li>
        <li><b>投诉处理机制</b>：及时记录并调查客户投诉。</li>
      </ul>
      <h3>2. 反洗钱（AML）与反恐融资（CFT）</h3>
      <ul>
        <li>遵循<b>《打击洗钱及恐怖分子资金筹集条例》</b>（AMLO）；</li>
        <li><b>KYC</b>：识别客户身份、核实资金来源；</li>
        <li><b>持续监控</b>：监控异常交易；</li>
        <li><b>可疑交易报告（STR）</b>：发现可疑须向 JFIU 报告；</li>
        <li>遵循<b>财务行动特别组织（FATF）</b>国际标准。</li>
      </ul>
    `,
    quiz: [
      { q: '持牌法团发现可疑交易，应向哪个机构报告？',
        options: ['香港证监会','港交所','联合财富情报组（JFIU）','警务处'],
        answer: 'C', explain: '可疑交易报告（STR）应提交给<b>联合财富情报组（JFIU）</b>，由警务处与海关联合运营。' },
      { q: '"三层防线"中，第二道防线是？',
        options: ['业务部门','风险/合规部门','内部审计','董事会'],
        answer: 'B', explain: '<b>风险/合规部门</b>是第二道防线，业务部门是第一道，内部审计是第三道。' },
      { q: '下列哪项不属于反洗钱（AML）的"了解客户"内容？',
        options: ['身份核实','资金来源调查','客户职业背景','员工考勤记录'],
        answer: 'D', explain: '员工考勤与反洗钱无关，KYC 重点是<b>客户身份与资金来源</b>。' },
    ],
  },
  {
    id: 7, title: '在香港交易所的参与', sub: '交易、结算与互联互通',
    reading: `
      <h3>1. 香港交易所（HKEX）架构</h3>
      <p>HKEX 旗下包括：<b>联交所（SEHK）</b>、<b>期交所（HKFE）</b>、<b>香港结算（HKSCC）</b>、<b>香港中央结算有限公司</b>。</p>
      <h4>关键要点</h4>
      <ul>
        <li><b>联交所</b>：主板、GEM 两个市场；</li>
        <li><b>期交所</b>：恒指期货、恒生科技指数期货等；</li>
        <li><b>HKSCC</b>：中央结算系统（CCASS），负责交收与登记；</li>
        <li>交易时段：早市 9:30-12:00，午市 13:00-16:00（港股）；</li>
        <li>实行 <b>T+2 交收</b>制度。</li>
      </ul>
      <h3>2. 互联互通机制</h3>
      <ul>
        <li><b>沪港通</b>（2014 年开通）；<b>深港通</b>（2016 年开通）；</li>
        <li><b>北向交易</b>：境外资金买 A 股；<b>南向交易</b>：内地资金买港股；</li>
        <li><b>债券通</b>（2017 年）；<b>互换通</b>（2023 年）；</li>
        <li>每日额度逐步放宽，已成为跨境投资主渠道。</li>
      </ul>
    `,
    quiz: [
      { q: '港股股票交收制度是？',
        options: ['T+0','T+1','T+2','T+3'], answer: 'C',
        explain: '港股实行 <b>T+2 交收制度</b>，即交易日后第二个工作日完成交收。' },
      { q: '"深港通"于哪一年开通？',
        options: ['2014','2015','2016','2018'], answer: 'C',
        explain: '<b>深港通</b>于 2016 年 12 月 5 日开通，比沪港通（2014 年 11 月）晚约 2 年。' },
      { q: '港股的午市交易时间是？',
        options: ['12:00-14:00','13:00-16:00','13:30-15:30','14:00-17:00'],
        answer: 'B', explain: '港股午市为 <b>13:00-16:00</b>，早市 9:30-12:00。' },
    ],
  },
  {
    id: 8, title: '取得公开资本', sub: '上市规则、收购与股份回购',
    reading: `
      <h3>1. 上市规则要点</h3>
      <p>主板《上市规则》共 20 多章，核心章节：第 6 章（董事会）、第 8 章（上市资格）、第 13 章（持续责任）、第 14 章（须予公布的交易）、第 14A 章（关联交易）。</p>
      <h4>关键要点</h4>
      <ul>
        <li><b>第 8 章</b>：上市资格、财务测试；</li>
        <li><b>第 13 章</b>：持续责任——年报、中报、披露易公告；</li>
        <li><b>第 14 章</b>：将公司交易按规模分为 5 类——<b>须披露交易、主要交易、非常重大收购、极端交易、关连交易</b>；</li>
        <li><b>第 14A 章</b>：关联交易（关连交易）须独立股东批准；</li>
        <li><b>第 17 章</b>：停牌与复牌。</li>
      </ul>
      <h3>2. 收购、合并与股份回购</h3>
      <ul>
        <li>受<b>《公司收购、合并及股份回购守则》</b>规范（俗称"<b>收购守则</b>"）；</li>
        <li>强制全面要约：取得 ≥ 30% 股权时触发；</li>
        <li>自由增持比例：30% - 50%；</li>
        <li>股份回购：须按《公司条例》及《上市规则》进行。</li>
      </ul>
    `,
    quiz: [
      { q: '根据《上市规则》，触发强制全面要约的持股比例是？',
        options: ['20%','25%','30%','50%'], answer: 'C',
        explain: '《收购守则》规定，取得一家公司 <b>30% 或以上</b>投票权时，须向所有股东提出全面要约。' },
      { q: '《上市规则》第 14 章主要规范？',
        options: ['上市资格','公司须予公布的交易','董事会构成','关联交易'],
        answer: 'B', explain: '第 14 章规范<b>须予公布的交易</b>（按规模分 5 类），关联交易则在第 14A 章。' },
      { q: '关于股份回购，下列说法错误的是？',
        options: ['须遵守《公司条例》','须遵守《收购守则》','可任意时点进行','需在股东大会授权范围内'],
        answer: 'C', explain: '股份回购<b>不能任意时点</b>进行，必须按规定时间窗口和额度执行，避免操纵市场。' },
    ],
  },
  {
    id: 9, title: '市场失当行为及不当交易手法', sub: '内幕交易、操纵市场与执法',
    reading: `
      <h3>1. 六大市场失当行为</h3>
      <p>《证券及期货条例》第 XIII 部规定，6 种行为构成市场失当行为（Market Misconduct）：</p>
      <h4>具体类型</h4>
      <ul>
        <li><b>① 内幕交易（Insider Dealing）</b>：利用未公开的股价敏感信息交易；</li>
        <li><b>② 操纵市场（Market Manipulation）</b>：包括虚假交易、操纵价格、散布谣言等；</li>
        <li><b>③ 虚假交易</b>：制造虚假成交假象；</li>
        <li><b>④ 操控价格</b>：通过控制买卖盘影响价格；</li>
        <li><b>⑤ 披露虚假或误导性资料</b>：影响他人投资决策；</li>
        <li><b>⑥ 操纵证券市场</b>。</li>
      </ul>
      <h3>2. 执法与处罚</h3>
      <ul>
        <li><b>市场失当行为审裁处（MIC）</b>：民事性质的审裁机构；</li>
        <li>可判处：<b>最高 1,000 万港元罚款 + 5 年内禁止参与证券市场</b>；</li>
        <li>刑事检控：可由 SFC 提交律政司提出；</li>
        <li>内幕交易可处：<b>最高罚款 1,000 万港元 + 10 年监禁</b>。</li>
      </ul>
    `,
    quiz: [
      { q: '《证券及期货条例》规定的市场失当行为共有几种？',
        options: ['4 种','5 种','6 种','8 种'], answer: 'C',
        explain: 'SFO 第 XIII 部规定 <b>6 种</b>市场失当行为，包括内幕交易、操纵市场等。' },
      { q: '内幕交易的最高刑事处罚是？',
        options: ['500 万港元罚款 + 3 年监禁','1,000 万港元罚款 + 10 年监禁','2,000 万港元罚款 + 5 年监禁','终身监禁'],
        answer: 'B', explain: '根据 SFO，内幕交易最高 <b>1,000 万港元罚款 + 10 年监禁</b>。' },
      { q: 'MIC（市场失当行为审裁处）的性质是？',
        options: ['刑事法庭','民事审裁机构','行政机构','自律组织'],
        answer: 'B', explain: 'MIC 是<b>民事性质的审裁机构</b>，但可对违规者施加类似刑事的严厉处罚。' },
    ],
  },
];

/* =========================================================
 * 5. 沟通能力 - 双语精准表达思维训练（每日 1 组）
 * 结构：思维框架 + 精准替换 + 表达演练，全部中英双语对照
 * ========================================================= */
const EXPRESS_DAYS = [
  {
    framework: {
      name: '结论先行法（BLUF: Bottom Line Up Front）',
      scene: '适用场景：汇报、答辩、客户沟通——任何需要快速传递核心信息的场合',
      cn: '先抛结论，再补理由，最后给行动。听者 10 秒内就能抓住要点，避免长篇铺垫后才说到重点。',
      en: 'Lead with the conclusion, then reasons, then action. The listener grasps the core within 10 seconds, avoiding long detours before the point lands.',
      exampleCn: '「建议下周三上线 V2 版本。理由：① 测试通过率 98%；② 竞品本周已发同类功能；③ 再延一周将损失约 50 万订单。行动：明天冻结代码，周二灰度，周三全量。」',
      exampleEn: '"I recommend launching V2 next Wednesday. Reasons: (1) 98% test pass rate; (2) competitors shipped similar features this week; (3) another week\'s delay costs ~500K in orders. Action: freeze code tomorrow, canary Tuesday, full rollout Wednesday."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '这个方案我觉得还行，大家可以看看。',
        proCn: '建议采纳该方案，核心收益是周期缩短 30% 且风险可控。',
        plainEn: 'I think this plan is okay, you guys can take a look.',
        proEn: 'I recommend adopting this plan: it cuts cycle time by 30% with controllable risk.' },
      { scene: '观点输出',
        plainCn: '这个东西其实挺重要的，不能忽视。',
        proCn: '这是决定项目成败的关键变量，必须优先处理。',
        plainEn: 'This thing is actually quite important, we can\'t ignore it.',
        proEn: 'This is the decisive variable for the project\'s success and must be prioritized.' },
      { scene: '日常交流',
        plainCn: '我最近有点忙，可能没时间。',
        proCn: '本周已排满，最快下周一可启动，届时优先安排。',
        plainEn: 'I\'m a bit busy lately, might not have time.',
        proEn: 'My week is fully booked; I can start next Monday at the earliest and will prioritize it then.' },
      { scene: '职场沟通',
        plainCn: '那个客户说不太满意，让我再改改。',
        proCn: '客户对交互流程不满，核心卡点是结算步骤过多，建议简化为三步。',
        plainEn: 'That client said they\'re not very satisfied, asked me to revise.',
        proEn: 'The client\'s concern is the checkout flow; the core blocker is too many steps—propose simplifying to three.' },
      { scene: '观点输出',
        plainCn: '我觉得我们应该多关注用户体验。',
        proCn: '建议本季度将 40% 研发资源投入体验优化，目标 NPS 提升 15 分。',
        plainEn: 'I think we should pay more attention to user experience.',
        proEn: 'Propose allocating 40% of R&D capacity to experience optimization this quarter, targeting a 15-point NPS lift.' },
    ],
    practice: {
      topic: '高频话题：向主管申请加薪',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：希望下半年度薪资上调 15%。理由：① 本年度主导 3 个关键项目，带来约 200 万营收增量；② 同岗位市场薪资中位数为 X，目前低于该水平 18%。总结：基于产出与市场基准，恳请考虑本次调整，我愿继续承担更大责任。',
      refEn: 'Conclusion: I\'m requesting a 15% salary increase for the second half of the year. Reasons: (1) I led 3 key projects this year, driving ~2M in incremental revenue; (2) the market median for this role is X, and I\'m currently 18% below it. Summary: Based on output and market benchmarks, I ask you to consider this adjustment—I\'m ready to take on more responsibility.',
    },
  },
  {
    framework: {
      name: '分类拆解法（MECE: Mutually Exclusive, Collectively Exhaustive）',
      scene: '适用场景：复杂问题分析、方案汇报、述职——把混沌拆成不重不漏的子项',
      cn: '把问题拆成相互独立、完全穷尽的若干维度，逐一说明。听者能立刻看到全局结构，不会迷失在细节里。',
      en: 'Break the problem into mutually exclusive, collectively exhaustive dimensions, and address each. The listener sees the full structure at once, never lost in details.',
      exampleCn: '「客户流失可拆为三层：① 产品层（功能缺失占比 45%）；② 体验层（响应慢占比 30%）；③ 价格层（性价比疑虑占比 25%）。按层归因后，优先攻产品层。」',
      exampleEn: '"Churn breaks into three layers: (1) Product—missing features, 45%; (2) Experience—slow response, 30%; (3) Price—value-for-money doubts, 25%. After layered attribution, tackle the product layer first."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '这个问题挺复杂的，得好好想想。',
        proCn: '该问题可拆为成本、风险、收益三个维度，逐一评估后再决策。',
        plainEn: 'This problem is quite complex, we need to think carefully.',
        proEn: 'This issue breaks into three dimensions—cost, risk, and benefit—evaluate each before deciding.' },
      { scene: '观点输出',
        plainCn: '竞品比我们强不少，得加油。',
        proCn: '竞品在「响应速度」与「移动端体验」领先我们约 2 个身位，其余维度持平。',
        plainEn: 'Competitors are much better than us, we need to work harder.',
        proEn: 'Competitors lead by ~2 lengths on response speed and mobile experience; other dimensions are on par.' },
      { scene: '日常交流',
        plainCn: '这个事情我考虑过了，不太好办。',
        proCn: '这事卡在审批流程，需要先过法务，再过财务，预计两周内推进。',
        plainEn: 'I\'ve thought about this, it\'s not easy to handle.',
        proEn: 'This is stuck in approvals: legal first, then finance—expect progress within two weeks.' },
      { scene: '职场沟通',
        plainCn: '团队最近状态不太好。',
        proCn: '团队瓶颈在「跨部门协作」与「需求频繁变更」两项，建议固定需求窗口与对接人。',
        plainEn: 'The team hasn\'t been in a great state lately.',
        proEn: 'The team\'s bottlenecks are cross-team coordination and frequent requirement churn—propose fixed intake windows and dedicated liaisons.' },
      { scene: '观点输出',
        plainCn: '市场变化太快，我们得灵活。',
        proCn: '建议建立双周迭代 + 月度复盘机制，以节奏对抗不确定性。',
        plainEn: 'The market changes too fast, we need to be flexible.',
        proEn: 'Propose a biweekly iteration + monthly retrospective cadence to counter uncertainty with rhythm.' },
    ],
    practice: {
      topic: '高频话题：向团队解释一次延期',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：V2 版本将延期至下周五上线。理由：① 第三方接口出现兼容性问题，需联调 3 天；② 关键路径测试用例仍有 12 条未通过。总结：已锁定资源攻坚，下周五准时上线，期间每日同步进度。',
      refEn: 'Conclusion: V2 will be delayed to next Friday. Reasons: (1) a third-party API compatibility issue needs 3 days of integration; (2) 12 critical-path test cases still fail. Summary: Resources are locked to push this through, launch next Friday on time, with daily progress syncs meanwhile.',
    },
  },
  {
    framework: {
      name: '类比解释法（Analogy）',
      scene: '适用场景：向非专业人士解释专业概念、跨部门沟通、客户宣讲',
      cn: '用听者已熟悉的事物作类比，把陌生概念映射到已知模型上。听者无需背景知识即可建立直觉理解。',
      en: 'Map an unfamiliar concept onto something the listener already knows. They build intuition without needing background knowledge.',
      exampleCn: '「中台就像中央厨房：门店只负责出餐，食材预处理、配方标准化都在中央厨房完成，这样开新店成本低、出餐快、口味一致。」',
      exampleEn: '"A middle-platform is like a central kitchen: stores only plate dishes, while ingredient prep and recipe standardization happen centrally—so new stores open cheap, serve fast, and taste consistent."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '这个技术挺难懂的，我说不清楚。',
        proCn: '可以把这个技术理解为快递分拣中心：进来是一堆包裹，按规则分流到不同出口。',
        plainEn: 'This tech is hard to explain, I can\'t really say it clearly.',
        proEn: 'Think of it as a parcel sorting center: parcels come in, get routed to different exits by rules.' },
      { scene: '观点输出',
        plainCn: '我们的商业模式很特别。',
        proCn: '我们的模式像「订阅制+裂变」：用户付费一次，自发带来 1.5 个新用户。',
        plainEn: 'Our business model is quite special.',
        proEn: 'Our model is subscription-plus-referral: one paying user spontaneously brings 1.5 new users.' },
      { scene: '日常交流',
        plainCn: '最近压力有点大。',
        proCn: '最近像一直拉满的弓弦，需要松一下才能再发力。',
        plainEn: 'I\'ve been under a lot of pressure lately.',
        proEn: 'I\'ve been like a bowstring drawn taut—I need to ease off to draw again.' },
      { scene: '职场沟通',
        plainCn: '数据安全很重要，大家要注意。',
        proCn: '数据安全像金库门锁：一道不够，要密码+生物识别+审计日志三重防线。',
        plainEn: 'Data security is very important, everyone pay attention.',
        proEn: 'Data security is like a vault door: one lock isn\'t enough—password, biometrics, and audit logs form three layers.' },
      { scene: '观点输出',
        plainCn: '这个市场机会不多了。',
        proCn: '这市场像退潮前的最后一班船，错过本轮窗口至少再等 18 个月。',
        plainEn: 'There aren\'t many opportunities left in this market.',
        proEn: 'This market is like the last boat before low tide—miss this window and you wait at least 18 months.' },
    ],
    practice: {
      topic: '高频话题：向投资人解释你的商业模式',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：我们的模式是「SaaS+交易抽佣」双轮驱动。理由：① 订阅费覆盖固定成本，客户年续费率 87%；② 每笔交易抽佣 0.6%，随交易量增长线性放大收入。总结：这种结构既有稳定性又有想象空间，适合本轮 500 万融资的 scaling 节奏。',
      refEn: 'Conclusion: Our model is a dual engine of SaaS plus transaction take-rate. Reasons: (1) subscription covers fixed costs with 87% annual renewal; (2) 0.6% per-transaction commission scales revenue linearly with volume. Summary: This structure offers both stability and upside, fitting the scaling pace for this 5M round.',
    },
  },
  {
    framework: {
      name: '正反论证法（Steelman + Counterpoint）',
      scene: '适用场景：说服决策者、辩论、风险评估——既论证己方又预演反对意见',
      cn: '先把己方观点立住（正面），再主动抛出最强反对意见并反驳（反面）。听者会信任你考虑全面，而非片面卖弄。',
      en: 'Build your case (steelman), then raise the strongest counterpoint and rebut it. Listeners trust that you\'ve considered all sides, not just cherry-picked.',
      exampleCn: '「正：上云可降本 40%、弹性扩容。反：可能担忧数据合规。回应：可选用私有云+加密传输，已通过等保三级。结论：上云收益显著大于风险。」',
      exampleEn: '"Pro: cloud cuts cost 40% and scales elastically. Con: data compliance concerns. Rebuttal: use private cloud with encrypted transit, already passing Level 3 security certification. Conclusion: benefits clearly outweigh risks."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '我觉得这个方案没问题。',
        proCn: '该方案正反两面看：正面是周期短、成本低；反面是可扩展性受限，建议用作过渡方案。',
        plainEn: 'I think this plan is fine.',
        proEn: 'Looking at both sides: pro—short cycle, low cost; con—limited extensibility, so I propose it as a transitional solution.' },
      { scene: '观点输出',
        plainCn: '这个方向不对。',
        proCn: '这个方向短期看似合理，但长期会侵蚀品牌信任，建议止步于此。',
        plainEn: 'This direction is wrong.',
        proEn: 'This direction looks reasonable short-term but will erode brand trust long-term—recommend stopping here.' },
      { scene: '日常交流',
        plainCn: '这个事情有利有弊。',
        proCn: '这事利在降本 20%，弊在客户感知下降 8%，权衡后建议分阶段推进。',
        plainEn: 'This thing has pros and cons.',
        proEn: 'Pros: 20% cost reduction. Cons: 8% dip in customer perception. On balance, recommend a phased rollout.' },
      { scene: '职场沟通',
        plainCn: '我们应该跟竞品学。',
        proCn: '可借鉴竞品的「分层定价」逻辑，但要规避其「隐性扣费」的反面案例。',
        plainEn: 'We should learn from competitors.',
        proEn: 'Borrow their tiered-pricing logic, but avoid their counterexample of hidden fees.' },
      { scene: '观点输出',
        plainCn: '这件事不能简单看。',
        proCn: '这事要从「机会成本」和「沉没成本」两个角度看，前者决定做不做，后者不应影响决策。',
        plainEn: 'You can\'t look at this simply.',
        proEn: 'View this through opportunity cost and sunk cost: the former decides whether to do it, the latter shouldn\'t influence the decision.' },
    ],
    practice: {
      topic: '高频话题：说服团队采用新技术栈',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：建议下季度切换到新栈。理由：① 新栈性能提升 3 倍，可直接优化 P99 延迟；② 长期维护成本比旧栈低 35%。可能反方意见是迁移成本高，但分阶段迁移可摊薄至每迭代 2 人周。总结：短期阵痛可控，长期收益显著，建议启动。',
      refEn: 'Conclusion: I recommend switching tech stacks next quarter. Reasons: (1) the new stack triples performance, directly improving P99 latency; (2) long-term maintenance is 35% cheaper. Likely counterpoint: migration cost—but phased migration spreads it to 2 person-weeks per iteration. Summary: short-term pain is manageable, long-term gain is clear—let\'s start.',
    },
  },
  {
    framework: {
      name: '金字塔原理（Pyramid Principle）',
      scene: '适用场景：高层汇报、战略文档、长篇提案——结构化复杂内容',
      cn: '顶层一句核心结论，下层 3 个支撑要点，每个要点再向下展开。任何一层都自洽，听者可按层级深度取用。',
      en: 'Top layer: one core conclusion. Below: three supporting points, each further expanded. Every layer is self-contained, so listeners can dip in at the depth they need.',
      exampleCn: '「顶层：建议进入东南亚市场。第二层：① 市场空间 50 亿；② 竞争密度低；③ 团队有本地经验。第三层展开每个要点的数据与依据。」',
      exampleEn: '"Top: I recommend entering Southeast Asia. Layer 2: (1) 5B market space; (2) low competitive density; (3) team has local experience. Layer 3: expand each point with data and evidence."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '关于这件事我有几点想说的。',
        proCn: '核心结论：本季度建议暂停扩张。三大支撑：现金流、市场、团队，下面逐一展开。',
        plainEn: 'I have a few points to make about this.',
        proEn: 'Core conclusion: I recommend pausing expansion this quarter. Three supports: cash flow, market, team—let me expand each.' },
      { scene: '观点输出',
        plainCn: '我觉得这事不简单。',
        proCn: '这事可拆为「表面冲突—深层利益—结构性矛盾」三层，逐层解析才能找到根因。',
        plainEn: 'I think this isn\'t simple.',
        proEn: 'Break this into three layers: surface conflict, underlying interests, structural contradictions—only then can we find the root cause.' },
      { scene: '日常交流',
        plainCn: '我最近想了很多。',
        proCn: '我把想法整理成了三层：现状判断、核心问题、行动方案，先说结论。',
        plainEn: 'I\'ve been thinking a lot lately.',
        proEn: 'I\'ve organized my thoughts into three layers: current read, core problem, action plan—starting with the conclusion.' },
      { scene: '职场沟通',
        plainCn: '这次复盘我总结了几个点。',
        proCn: '复盘核心结论：本轮增长靠流量红利，下轮必须靠留存。三个支撑：渠道、产品、运营。',
        plainEn: 'I summarized a few points in this retrospective.',
        proEn: 'Retro conclusion: this round grew on traffic dividends, next round must come from retention. Three supports: channel, product, ops.' },
      { scene: '观点输出',
        plainCn: '这件事的关键是要做好规划。',
        proCn: '建议采用「目标-路径-资源」三层框架：先定北极星目标，再选路径，最后配资源。',
        plainEn: 'The key to this is good planning.',
        proEn: 'Propose a goal-path-resource framework: set the North Star goal first, then choose the path, then allocate resources.' },
    ],
    practice: {
      topic: '高频话题：向董事会汇报年度战略',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：下年度战略为「深耕存量、稳拓增量」。理由：① 存量用户 LTV 提升 25% 即可贡献 1.2 亿增量，ROI 最高；② 增量市场窗口仍在但需精选 2 个区域试点。总结：不盲目扩张，用存量现金流反哺增量探索，全年风险可控。',
      refEn: 'Conclusion: Next year\'s strategy is "deepen the base, prudently expand." Reasons: (1) lifting存量 user LTV by 25% delivers 120M incremental with the highest ROI; (2) growth windows remain but require 2 carefully selected regional pilots. Summary: No blind expansion—use base cash flow to fund exploration, keeping annual risk contained.',
    },
  },
  {
    framework: {
      name: '问题-方案-收益法（PSR: Problem-Solution-Result）',
      scene: '适用场景：提案、宣讲、路演——以问题锚定注意力，以方案给出答案，以收益落地价值',
      cn: '先用一个真实痛点抓住注意力，再给出解法，最后量化收益。听者跟着你的逻辑走，每一步都有「为什么」和「所以呢」。',
      en: 'Open with a real pain point to anchor attention, present the solution, then quantify the result. Listeners follow your logic with a "why" and a "so what" at every step.',
      exampleCn: '「问题：当前客服人力成本占营收 6%，且夜间响应慢。方案：引入智能路由+FAQ 机器人。收益：预计降本 40%，夜间响应缩短至 30 秒。」',
      exampleEn: '"Problem: customer service costs are 6% of revenue with slow after-hours response. Solution: smart routing plus FAQ bot. Result: projected 40% cost cut, after-hours response down to 30 seconds."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '我有个新想法想跟大家说。',
        proCn: '当前痛点是 XX，我建议用 YY 方案，预计能拿到 ZZ 收益。',
        plainEn: 'I have a new idea I want to share.',
        proEn: 'The current pain point is XX; I propose solution YY, expected to deliver ZZ.' },
      { scene: '观点输出',
        plainCn: '这个东西很有价值。',
        proCn: '该方案价值在于：把 XX 问题从人工转为自动化，可释放 3 人月/季度。',
        plainEn: 'This thing is very valuable.',
        proEn: 'The value here: automating XX frees up 3 person-months per quarter.' },
      { scene: '日常交流',
        plainCn: '我最近有点累，想休息。',
        proCn: '最近精力透支明显，计划本周休两天，回来后效率会更高。',
        plainEn: 'I\'ve been a bit tired lately, want to rest.',
        proEn: 'I\'m clearly depleted—plan to take two days off this week and return sharper.' },
      { scene: '职场沟通',
        plainCn: '我们应该改善客户体验。',
        proCn: '客户核心痛点是「等待时长」，建议引入异步通知，预计满意度提升 12 分。',
        plainEn: 'We should improve customer experience.',
        proEn: 'The core pain is wait time—introduce async notifications, expected to lift satisfaction by 12 points.' },
      { scene: '观点输出',
        plainCn: '这件事的回报很高。',
        proCn: '该事项投入 1 人月，预计 6 个月内回本，年化 ROI 约 200%。',
        plainEn: 'The return on this is very high.',
        proEn: 'A 1 person-month investment breaks even within 6 months, ~200% annualized ROI.' },
    ],
    practice: {
      topic: '高频话题：向客户推销你的服务',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：我们的服务能为您降本 30% 并提升客户留存。理由：① 已在 5 家同规模客户验证，平均 4 个月回本；② 我们的方案包含专属顾问与 SLA 保障，非纯工具型。总结：先用一周免费试点验证效果，再决定是否签约。',
      refEn: 'Conclusion: Our service cuts your costs 30% and lifts retention. Reasons: (1) proven across 5 clients of similar scale, average payback in 4 months; (2) our package includes a dedicated advisor and SLA, not just a tool. Summary: Start with a one-week free pilot to verify results, then decide on the contract.',
    },
  },
  {
    framework: {
      name: '因果链法（Causal Chain）',
      scene: '适用场景：解释复杂现象、归因分析、复盘——把因果一层层推下去',
      cn: '把「因为 A 所以 B，因为 B 所以 C」讲清楚，每一步都显性化。听者能跟着链条走完整逻辑，而不是只看到一个孤立结论。',
      en: 'Make "A causes B, B causes C" explicit at every step. Listeners follow the full chain rather than landing on an isolated conclusion.',
      exampleCn: '「需求频繁变更 → 开发反复返工 → 测试时间被压缩 → 线上缺陷率上升 → 客户投诉增加。根因在前端的需求管理，不在后端的测试。」',
      exampleEn: '"Requirement churn → dev rework → test time squeezed → production defects rise → customer complaints grow. Root cause is upstream requirement management, not downstream testing."',
    },
    upgrades: [
      { scene: '职场沟通',
        plainCn: '这个结果不太理想。',
        proCn: '结果偏差源于三步因果：需求未冻结→开发返工→测试压缩，根因在前端。',
        plainEn: 'This result isn\'t great.',
        proEn: 'The miss traces through three causal steps: requirements weren\'t frozen → dev rework → testing squeezed; root cause is upstream.' },
      { scene: '观点输出',
        plainCn: '用户为什么流失，我猜是体验不好。',
        proCn: '流失链条：加载慢 → 跳出率升 → 转化漏斗收缩 → LTV 下降，建议从加载性能切入。',
        plainEn: 'Why users churn, I guess it\'s the experience.',
        proEn: 'Churn chain: slow load → higher bounce → narrower funnel → lower LTV; start with performance.' },
      { scene: '日常交流',
        plainCn: '我最近效率不高。',
        proCn: '效率低源于：睡眠不足→注意力涣散→任务返工，建议先调整作息。',
        plainEn: 'My efficiency has been low lately.',
        proEn: 'Low efficiency traces to: poor sleep → scattered focus → task rework; fix the sleep first.' },
      { scene: '职场沟通',
        plainCn: '客户为什么投诉，我也说不清。',
        proCn: '投诉链路：发货延迟→客户预期落空→客服响应慢→情绪升级，建议优化发货与响应两端。',
        plainEn: 'Why customers complain, I can\'t really say.',
        proEn: 'Complaint chain: shipping delay → expectations missed → slow CS response → emotion escalates; fix shipping and response together.' },
      { scene: '观点输出',
        plainCn: '这事的影响很大。',
        proCn: '这事会触发链式反应：成本上升→定价被迫调整→竞品趁机抢占，建议提前锁价。',
        plainEn: 'The impact of this is big.',
        proEn: 'This triggers a chain: costs rise → pricing must adjust → competitors grab share; lock pricing early.' },
    ],
    practice: {
      topic: '高频话题：解释一次业绩下滑',
      structureCn: '按「核心结论 + 2 个支撑理由 + 1 句总结」结构完成',
      structureEn: 'Structure: Core conclusion + 2 supporting reasons + 1 summary line',
      refCn: '结论：本季下滑是结构性而非偶发性。理由：① 因果链为：上游原材料涨价 → 毛利率压缩 → 促销力度被迫下调 → 销量回落 8%；② 同期获客成本上升 22%，进一步放大利润压力。总结：根因在成本侧而非需求侧，下季度应聚焦供应链谈判与 SKU 优化，而非盲目促销。',
      refEn: 'Conclusion: this quarter\'s decline is structural, not a one-off. Reasons: (1) the causal chain is upstream material price hikes → margin compression → forced promo cuts → 8% volume decline; (2) CAC rose 22% over the same period, compounding the pressure. Summary: the root cause is cost-side, not demand-side—next quarter should focus on supplier negotiation and SKU optimization, not blind promotion.',
    },
  },
];

/* =========================================================
 * 6. 当日新闻
 * ========================================================= */
const NEWS_CATEGORIES = [
  { id: 'all', name: '全部' },
  { id: 'policy', name: '宏观政策' },
  { id: 'hk', name: '港股市场' },
  { id: 'a', name: 'A 股市场' },
  { id: 'industry', name: '重点行业' },
  { id: 'overseas', name: '海外市场' },
];

const NEWS_ITEMS = [
  { cat: 'policy', icon: 'P', title: '央行重启逆回购操作，单日净投放 3,000 亿元，稳定跨月资金面。',
    impact: '资金面边际宽松，对债市形成支撑，关注短端利率波动。', tone: 'positive', time: '09:12' },
  { cat: 'hk', icon: 'H', title: '恒生指数早盘高开 0.8%，科技股领涨，恒生科技指数涨超 1.5%。',
    impact: '外资情绪回暖，互联网龙头或受催化，关注南向资金动向。', tone: 'positive', time: '09:35' },
  { cat: 'a', icon: 'A', title: 'A 股三大指数集体低开，新能源板块回调，半导体相对抗跌。',
    impact: '板块轮动延续，资金在成长与价值间再平衡，警惕高位股回调。', tone: 'negative', time: '09:45' },
  { cat: 'industry', icon: 'I', title: '乘联会数据：7 月新能源乘用车零售预计同比 +38%，渗透率突破 53%。',
    impact: '行业景气度延续，关注整车与电池龙头的中报预期。', tone: 'positive', time: '10:08' },
  { cat: 'overseas', icon: 'G', title: '美联储 7 月议息会议纪要释放鸽派信号，9 月降息预期升温。',
    impact: '美元指数走弱，新兴市场流动性受益，港股估值压制缓解。', tone: 'positive', time: '10:25' },
  { cat: 'policy', icon: 'P', title: '国务院发布《关于促进服务消费高质量发展的意见》，提振餐饮、文旅。',
    impact: '服务消费板块或迎来政策红利，关注酒店、景区、餐饮龙头。', tone: 'positive', time: '11:02' },
  { cat: 'hk', icon: 'H', title: '港交所优化 SPAC 上市机制，引入更具吸引力的并购期限条款。',
    impact: '港股 SPAC 生态有望复苏，优质标的并购退出渠道更顺畅。', tone: 'positive', time: '11:38' },
  { cat: 'industry', icon: 'I', title: '英伟达 Blackwell 芯片量产推迟，国产算力替代主线再获关注。',
    impact: '短期或冲击海外 AI 链，国产 GPU/服务器厂商有望加速渗透。', tone: 'positive', time: '13:15' },
  { cat: 'a', icon: 'A', title: '北向资金午后加速流入，全天净买入超 50 亿元，重点加仓白酒与银行。',
    impact: '外资风险偏好回升，蓝筹价值股获得边际增量配置。', tone: 'positive', time: '14:40' },
  { cat: 'overseas', icon: 'G', title: '美国 6 月 PCE 同比 +2.5%，核心 PCE 创年内新低，通胀压力缓解。',
    impact: '强化美联储降息预期，美债收益率下行，利好港股科技与生物科技。', tone: 'positive', time: '15:20' },
];

/* =========================================================
 * 7. 我的账户 - 初始数据
 * ========================================================= */
const ACCOUNT_INITIAL = {
  todayIncome: 0,
  todayExpense: 0,
  records: [
    { type: 'income', amount: 2000, name: '月初工资到账', date: '2026-07-01' },
    { type: 'expense', amount: 156, name: '超市采购', date: '2026-07-03' },
    { type: 'expense', amount: 88, name: '午餐外卖', date: '2026-07-08' },
    { type: 'income', amount: 800, name: '副业项目结算', date: '2026-07-12' },
    { type: 'expense', amount: 320, name: '健身房月卡', date: '2026-07-15' },
    { type: 'expense', amount: 268, name: '交通与餐饮', date: '2026-07-20' },
    { type: 'income', amount: 1500, name: '家人转账', date: '2026-07-25' },
    { type: 'expense', amount: 450, name: '聚餐+电影', date: '2026-07-28' },
  ],
};
