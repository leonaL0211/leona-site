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

  // 首屏一段话定位（Hugo Hoppmann 式：身份+城市+硬成果+自有项目）
  // TODO 等 Leon 定稿
  intro:
    "我是刘力源，一个在上海做品牌视觉与内容的设计师。在捷成消费品，我为 Vita Coco、巴黎水与圣培露做社媒内容与达人合作，单篇视频曝光 321 万+；业余时间，我养大了一个叫“三只鹦鹉”的原创 IP，也用 AI 独立做出了一款记忆工具 COMI。",

  // 大数字区：只放核实过的数
  stats: [
    { value: 321, suffix: "万+", label: "单篇视频曝光", note: "Vita Coco 品牌小号 · 职场主题原创视频" },
    { value: 202, suffix: "万+", label: "单篇视频观看", note: "同上" },
    { value: 53.9, suffix: "%", decimals: 1, label: "完播率", note: "同上" },
    { value: 5000, suffix: "+", label: "原创 IP 粉丝", note: "“一颗汤圆”小红书 + 抖音 · TODO 更新到最新" },
  ],

  // 洞洞板目录：每个挂件 = 一个板块
  // kind: key 钥匙牌 | frame 亚克力展示框 | id 证件卡套 | oval 椭圆吊牌 | note 纸质吊签 | mail 航空信封
  board: [
    { kind: "key", no: "01", title: "About Me", zh: "个人简介", href: "#about" },
    { kind: "frame", no: "02", title: "COMI", zh: "AI 产品 · 品牌宣传片", href: "#comi", img: "media/comi-film-poster.jpg",
      list: ["AI 产品设计", "品牌宣传片", "交互与记忆机制"] },
    { kind: "id", no: "03", title: "Brand Cases", zh: "国际消费品牌营销", href: "#vitacoco", sub: "Vita Coco · Perrier · S.Pellegrino" },
    { kind: "oval", no: "04", title: "Illustration", zh: "插画 · 出版 · 原创 IP", href: "#parrots", chips: ["原创 IP", "绘本", "包装", "商业插画"] },
    { kind: "note", no: "05", title: "Proposal", zh: "华硕概念提案", href: "#asus", concept: true },
    { kind: "mail", no: "06", title: "Contact", zh: "联系方式", href: "#contact" },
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
    {
      id: "asus",
      no: "06",
      title: "ProArt · 静默工坊",
      line: "算力退场，灵感留白。",
      tags: ["概念提案", "主视觉", "小红书内容"],
      year: "2026",
      cover: null, // TODO Leona 出图
      concept: true, // 个人概念提案，非官方
    },
  ],

  /* ----------------------------------------------------------
     面试演示模式（present.html）页序
     type: cover | statement | story | video | stats | case | proposal | grid | end
     notes: 讲稿提示，只在按 N / 点「讲稿」时显示
     ---------------------------------------------------------- */
  slides: [
    {
      type: "cover",
      notes: "开场：问好，自我介绍一句。",
    },
    {
      type: "statement",
      kicker: "About",
      title: "品牌视觉 × 内容 × AI",
      body: "TODO 一段话定位（与首页同步或更口语）。",
      notes: "30 秒讲清：我是谁、做过什么、为什么来这个岗位。",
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
      notes:
        "收尾那句一定要说：因为是从小白一路踩坑过来的，清楚新手在哪犹豫，这正是种草内容最该去说服的地方。",
    },
    {
      type: "video",
      kicker: "01 · COMI",
      title: "换个模型，接着聊。",
      src: "media/comi-film.mp4",
      poster: "media/comi-film-poster.jpg",
      notes: "说明：一个下午完成；哪些是 AI 生成，哪些是自己的分镜、文案、配色和那条对齐线。",
    },
    {
      type: "case",
      kicker: "01 · COMI",
      title: "把“记忆”做成看得见的结构",
      image: "media/comi-layers.jpg",
      points: ["对话 / 记忆 / 上下文 / 模型 分层示意", "从扁平陪伴感，到玻璃质感的发布片语言", "TODO 补一条"],
      notes: "可以把网站截图和宣传片放一起讲：同一个角色，两种调性。",
    },
    {
      type: "stats",
      kicker: "02 · Vita Coco",
      title: "一条职场视频的数据",
      notes: "讲清个人贡献与归因的局限：选题判断是我的，平台推荐有偶然性。",
    },
    {
      type: "case",
      kicker: "02 · 小椰子",
      title: "TODO 小椰子 IP",
      image: null,
      points: ["从品牌视觉元素提炼角色", "人设与比例规范", "科普动画 · 9 款动态表情 · 桌宠原型"],
      notes: "这是“在别人的品牌框架里做设计”的证据。",
    },
    {
      type: "case",
      kicker: "03 · Perrier × S.Pellegrino",
      title: "TODO",
      image: null,
      points: ["10 位垂类达人筛选与合作", "天猫专供组合装视觉", "山姆渠道搭配售卖"],
      notes: "",
    },
    {
      type: "grid",
      kicker: "04 · 三只鹦鹉的生活诗",
      title: "把日常，画成能生长的角色。",
      images: [null, null, null, null], // TODO 4–6 张
      notes: "证明原创能力即可，别讲太久。",
    },
    {
      type: "proposal",
      kicker: "06 · 概念提案",
      title: "ProArt · 静默工坊",
      subtitle: "算力退场，灵感留白。 Power in Silence. Space for Craft.",
      image: null, // TODO 主 KV
      notes: "个人概念提案，非官方。讲洞察 → 主张 → KV → 小红书三连 → 衡量指标。被问到 ROG/吹雪时口头带 BTF 思路。",
    },
    {
      type: "end",
      title: "谢谢",
      notes: "收尾时问：后续流程和大概时间；这个岗位实习后是否对应正式名额。",
    },
  ],
};
