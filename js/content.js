/* ============================================================
   LEONA LIU · 网站内容总表
   换内容只改这个文件。标了 TODO 的都是占位，等素材替换。
   图片/视频放在 /media/ 下，这里写相对路径即可。
   ============================================================ */
window.SITE = {
  name: "Leona Liu",
  nameZh: "刘力源",
  role: "Creative × Brand × AI",
  city: "Shanghai",
  year: "2027",
  email: "badyuanzi416@gmail.com",
  portrait: "media/portrait.jpg", // TODO 换高清照片（建议 800×1000 以上）
  presentFor: "DIY 品牌视觉 · 2026.12.22", // 演示模式封面右下角，换公司时改这里

  // 关于我（首页 About 区 & 演示模式第 2 页共用）
  about: {
    claim: ["Creative by nature.", "Strategic by practice."],
    zh: "用角色和视觉，把品牌的故事讲给对的人。",
    bio: [
      "我是刘力源，一个在上海做品牌视觉与内容的设计师。目前在捷成消费品 Wellness 市场部实习，参与 Vita Coco、巴黎水与圣培露三个国际饮品品牌的内容策划、IP 开发、达人合作与渠道视觉，单篇视频曝光 321 万+。",
      "我习惯先找用户洞察，再落到视觉和内容：原创 IP《三只鹦鹉的生活诗》让我学会经营一个角色，联合主创的两本绘本让我走完了商业出版的全流程，用 AI 独立做出 COMI，则把我的设计从画面延伸到了产品。",
    ],
    experience: [
      { time: "2026.07 — 至今", title: "多品牌营销实习", org: "捷成消费品（中国）· Wellness 市场部",
        line: "Vita Coco 椰子水 · Perrier 巴黎水 · S.Pellegrino 圣培露",
        tags: ["内容策划", "小椰子 IP", "达人合作", "渠道视觉", "数据复盘"] },
      { time: "2026 — 至今", title: "AI 产品设计与开发", org: "COMI · 个人项目",
        line: "多模型共享记忆工具，从 0 到 1 完成定义、设计与开发",
        tags: ["产品定义", "UI 设计", "品牌宣传片", "Vibe Coding"] },
      { time: "2025 — 至今", title: "原创 IP 主创与内容运营", org: "《三只鹦鹉的生活诗》",
        line: "“一颗汤圆”小红书 + 抖音双平台",
        tags: ["角色体系", "漫画叙事", "包装衍生", "账号运营"] },
      { time: "2023 — 至今", title: "出版与商业插画", org: "安徽少年儿童出版社 · 中国日报",
        line: "联合主创《超级游戏力》系列绘本 2 册 · 《三只鹦鹉的生活诗》出版筹备中 · 药食同源系列插画",
        tags: ["绘本", "商业插画"] },
    ],
    education: [
      { time: "2024 — 2027", school: "四川美术学院", degree: "硕士 · 美术与书法（美术教育与社会美育方向）" },
      { time: "2019 — 2020", school: "佛罗伦萨美术学院", degree: "插画专业 · 交换" },
      { time: "2017 — 2021", school: "四川美术学院", degree: "本科 · 艺术教育" },
    ],
    highlights: [
      { big: "2 册", text: "联合主创《超级游戏力》系列绘本，海外版权由美国圣智集团购买，输出新加坡" },
      { big: "5,000+", text: "原创 IP 双平台粉丝（小红书 + 抖音）" },
      { big: "6 万+", text: "累计获赞与收藏" },
      { big: "BIBF", text: "国际插画比赛包装赛道入围（长名单）" },
    ],
    focus: ["品牌视觉", "内容增长", "AI 创意应用"],
    skills: ["品牌主视觉", "IP 设计", "视觉叙事", "AIGC 工作流", "内容策划", "数据复盘", "交互设计", "Vibe Coding"],
    tools: ["Figma", "Photoshop", "Illustrator", "Procreate", "Midjourney", "Nano Banana", "ChatGPT", "Claude"],
  },

  // 大数字区：只放核实过的数
  stats: [
    { value: 321, suffix: "万+", label: "单篇视频曝光", note: "Vita Coco 品牌小号 · 职场主题原创视频" },
    { value: 202, suffix: "万+", label: "单篇视频观看", note: "同上" },
    { value: 53.9, suffix: "%", decimals: 1, label: "完播率", note: "同上" },
    { value: 1.38, suffix: "万+", decimals: 2, label: "单篇总互动", note: "同上" },
  ],

  // 洞洞板目录：每个挂件 = 一个板块
  // kind: key 钥匙牌 | frame 亚克力展示框 | id 证件卡套 | oval 椭圆吊牌 | note 纸质吊签 | mail 航空信封
  board: [
    { kind: "key", no: "01", title: "About Me", zh: "个人简介", href: "#about" },
    { kind: "frame", no: "02", title: "COMI", zh: "AI 产品 · 品牌宣传片", href: "#comi", img: "media/comi-film-poster.jpg",
      list: ["AI 产品设计", "品牌宣传片", "交互与记忆机制"] },
    { kind: "id", no: "03", title: "Brand Cases", zh: "国际消费品牌营销", href: "#brand", sub: "Vita Coco · Perrier · S.Pellegrino" },
    { kind: "oval", no: "04", title: "Illustration", zh: "插画 · 出版 · 原创 IP", href: "#art", chips: ["原创 IP", "绘本", "包装", "商业插画"] },
    { kind: "mail", no: "05", title: "Contact", zh: "联系方式", href: "#contact" },
  ],
  legend: { title: "Leona Liu Portfolio", sub: "Where brand meets AI.", claim: ["Brands,", "Stories", "& <em>AI visuals.</em>"] },

  // 作品索引（首页列表 & 详情）
  projects: [
    {
      id: "comi",
      no: "01",
      title: "COMI",
      line: "换个模型，接着聊。",
      tags: ["AI 产品", "品牌宣传片", "交互设计"],
      year: "2026",
      cover: "media/comi-film-poster.jpg",
      video: "media/comi-film.mp4",
    },
    {
      id: "vitacoco",
      no: "02",
      title: "Vita Coco × 小椰子",
      line: "TODO 一句观点式标题（例：让品牌账号有一张会被记住的脸）",
      tags: ["品牌内容", "IP 开发", "社媒运营"],
      year: "2026",
      cover: null, // TODO
    },
    {
      id: "perrier",
      no: "03",
      title: "Perrier × S.Pellegrino",
      line: "TODO 一句观点式标题",
      tags: ["达人合作", "渠道视觉", "项目协调"],
      year: "2026",
      cover: null, // TODO
    },
    {
      id: "parrots",
      no: "04",
      title: "三只鹦鹉的生活诗",
      line: "把日常，画成能生长的角色。",
      tags: ["原创 IP", "插画", "包装", "内容运营"],
      year: "2025—",
      cover: null, // TODO
    },
    {
      id: "illustration",
      no: "05",
      title: "插画与出版",
      line: "TODO 一句观点式标题",
      tags: ["绘本", "商业插画", "中国日报"],
      year: "2023—",
      cover: null, // TODO
    },
  ],

  /* ----------------------------------------------------------
     04 插画浮窗：顶部三个入口 + 各自的内容
     ready: false 的入口会显示"整理中"，素材到了改成 true 并补内容
     ---------------------------------------------------------- */
  art: {
    entries: [
      { id: "parrots", no: "01", kind: "原创 IP", title: "三只鹦鹉把生活烘焙成诗", en: "Life Poetry of Three Parrots",
        thumb: "media/parrots/cover-night.webp", ready: true },
      { id: "books", no: "02", kind: "出版绘本", title: "《超级游戏力》系列", en: "Picture Books",
        thumb: null, ready: false },
      { id: "chinadaily", no: "03", kind: "特约插画", title: "中国日报特约插画", en: "China Daily",
        thumb: null, ready: false },
    ],

    parrots: {
      year: "2025—",
      title: ["三只鹦鹉", "把生活烘焙成诗"],
      en: "Life Poetry of Three Parrots · Illustrated Short Poems",
      line: "牡丹鹦鹉绿豆、虎皮鹦鹉汤圆、玄凤鹦鹉茉莉，三只性格各异的鸟，把日常里的小事画成一首首短诗。",
      facts: [
        { big: "5,000+", text: "粉丝 · 小红书 + 抖音" },
        { big: "6 万+", text: "累计赞藏" },
        { big: "BIBF", text: "烘焙主题包装入围 2026 国际插画比赛包装赛道长名单" },
        { big: "出版", text: "图书筹备中" },
      ],
      // 手风琴轮播：每一条是一个系列，展开后显示该系列的全部作品，点图放大
      series: [
        { en: "Characters", zh: "角色档案", desc: "三只鸟的身份卡：名字、星座、MBTI 和爱好，先把性格立住。",
          images: [
            { src: "media/parrots/id-lvdou.webp", cap: "绿豆 · 牡丹鹦鹉" },
            { src: "media/parrots/id-tangyuan.webp", cap: "汤圆 · 虎皮鹦鹉" },
            { src: "media/parrots/id-moli.webp", cap: "茉莉 · 玄凤鹦鹉" },
          ] },
        { en: "At Home", zh: "宅家小像", desc: "三只鸟各自的宅家时刻，一只一张小像。",
          images: [
            { src: "media/parrots/home-1.webp", cap: "绿豆的宅家时刻" },
            { src: "media/parrots/home-2.webp", cap: "汤圆的宅家时刻" },
            { src: "media/parrots/home-3.webp", cap: "茉莉的宅家时刻" },
          ] },
        { en: "Rooms", zh: "生活小屋", desc: "浴室、厨房、卧室，三只鸟一起过日子的房间。",
          images: [
            { src: "media/parrots/room-bath.webp", cap: "浴室" },
            { src: "media/parrots/room-kitchen.webp", cap: "厨房" },
            { src: "media/parrots/room-bed.webp", cap: "卧室" },
          ] },
        { en: "Life Poetry", zh: "生活诗", desc: "椭圆画框里的三首小诗：合奏、雨天、相伴。",
          images: [
            { src: "media/parrots/poem-1.webp", cap: "合奏" },
            { src: "media/parrots/poem-2.webp", cap: "雨天" },
            { src: "media/parrots/poem-3.webp", cap: "相伴" },
          ] },
        { en: "Nights", zh: "夜晚", desc: "被窝帐篷、楼梯下的夜晚、周末电影夜。",
          images: [
            { src: "media/parrots/night-1.webp", cap: "被窝帐篷" },
            { src: "media/parrots/night-2.webp", cap: "楼梯下的夜晚" },
            { src: "media/parrots/night-3.webp", cap: "电影夜" },
          ] },
        { en: "Parfum", zh: "香氛概念", desc: "给三只鸟各配一款香水：一只鸟 × 一种花，写成三张香水标签。",
          images: [
            { src: "media/parrots/parfum-1.webp", cap: "N°1 Bloom Loud · 把夜晚活成节日 · 绿豆 × 郁金香" },
            { src: "media/parrots/parfum-2.webp", cap: "N°2 Whisper in Petals · 把秘密说给铃兰听 · 汤圆 × 铃兰" },
            { src: "media/parrots/parfum-3.webp", cap: "N°3 Hold the Light · 把日常活成仪式 · 茉莉 × 百合" },
          ] },
      ],
    },

    books: {
      title: "《超级游戏力》系列绘本",
      line: "与导师联合主创《浴室里的奇妙舞会》《天线超人漫游记》。导师负责故事和排版，我负责角色设计、分镜和插画。",
      facts: ["安徽少年儿童出版社", "海外版权由美国圣智集团购买", "输出新加坡"],
    },
    chinadaily: {
      title: "中国日报特约插画",
      line: "药食同源系列插画。",
      facts: [],
    },
  },

  /* ----------------------------------------------------------
     面试演示模式（present.html）页序
     type: cover | statement | story | video | stats | case | grid | end
     ---------------------------------------------------------- */
  slides: [
    {
      type: "cover",
    },
    {
      type: "statement",
      kicker: "About",
      title: "Creative by nature. Strategic by practice.",
      body: "在捷成消费品做 Vita Coco、巴黎水与圣培露的品牌内容与视觉；业余经营原创 IP《三只鹦鹉的生活诗》，联合主创两本绘本，也用 AI 独立做出了 COMI。",
    },
    {
      type: "story",
      kicker: "我也是 DIY 用户",
      title: "一台为作品集配的电脑",
      points: [
        "小白起步：让 AI 按预算推荐配置，二手配齐",
        "华硕 B460M + i5-10400F + RTX 3060",
        "BIOS 识别不到固态 → 退换致态 → 学会拆塔式散热器",
        "笔记本电池、导热片也是自己换的",
      ],
      image: null, // TODO 自己电脑的照片（可选）
    },
    {
      type: "video",
      kicker: "01 · COMI",
      title: "换个模型，接着聊。",
      src: "media/comi-film.mp4",
      poster: "media/comi-film-poster.jpg",
    },
    {
      type: "case",
      kicker: "01 · COMI",
      title: "把“记忆”做成看得见的结构",
      image: "media/comi-layers.jpg",
      points: ["对话 / 记忆 / 上下文 / 模型 分层示意", "从扁平陪伴感，到玻璃质感的发布片语言", "TODO 补一条"],
    },
    {
      type: "stats",
      kicker: "02 · Vita Coco",
      title: "一条职场视频的数据",
    },
    {
      type: "case",
      kicker: "02 · 小椰子",
      title: "TODO 小椰子 IP",
      image: null,
      points: ["从品牌视觉元素提炼角色", "人设与比例规范", "科普动画 · 9 款动态表情 · 桌宠原型"],
    },
    {
      type: "case",
      kicker: "03 · Perrier × S.Pellegrino",
      title: "TODO",
      image: null,
      points: ["10 位垂类达人筛选与合作", "天猫专供组合装视觉", "山姆渠道搭配售卖"],
    },
    {
      type: "grid",
      kicker: "04 · 三只鹦鹉的生活诗",
      title: "把日常，画成能生长的角色。",
      images: ["media/parrots/id-moli.webp", "media/parrots/poem-2.webp", "media/parrots/night-2.webp", "media/parrots/parfum-1.webp"],
    },
    {
      type: "end",
      title: "谢谢",
    },
  ],
};
