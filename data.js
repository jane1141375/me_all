// 所有內容都放在這裡。新增作品或經歷 = 在 ENTRIES 陣列加一筆。
// 欄位規則請看 AGENTS.md。
const PROFILE = {
  name: "簡伽蓉",
  title: "靜宜大學 人工智慧應用學系・大二",
  intro: "我正在學 AI 應用開發，做過遊戲、網頁，也在教國中生使用 AI。這個網站整理我的作品與工作經驗，讓你可以快速認識我。",
  contact: [
    // { label: "GitHub", url: "https://github.com/jane1141375" },
  ]
};

const ENTRIES = [
  {
    id: "teaching-ai-di-plus",
    type: "current",
    title: "教育部 AI Di+ 實驗方案：國中 AI 應用課",
    role: "授課／教學助理",
    period: "進行中",
    status: "ongoing",
    summary: "線上教國中生 AI 應用課。例如：第六週教「決策樹演算法」，用分類遊戲讓學生自己畫出決策樹，再比較人和 AI 選問題的差別。",
    highlights: ["自己設計 80 分鐘教案與簡報（引起動機、實作、總結）", "用均一教育平台教材搭配分組練習", "對象：國中二～三年級"],
    tags: ["AI 教育", "教案設計", "決策樹", "溝通"],
    links: [{ label: "查看教學簡報 (PDF)", url: "ai-decision-tree-slides.pdf" }]
  },
  {
    id: "ta-computer-intro",
    type: "current",
    title: "大學計算機概論(一)",
    role: "助教 TA",
    period: "進行中",
    status: "ongoing",
    summary: "協助大一同學學習計算機概論，解答課程問題並協助課堂進行。",
    highlights: ["協助同學理解課程內容"],
    tags: ["助教", "計算機概論"],
    links: []
  },
  {
    id: "game-shinigami",
    type: "project",
    title: "《死神也想放特休》",
    role: "2D 遊戲製作（Unity）",
    period: "大二・2D 遊戲製作課",
    status: "wip",
    summary: "以冥界辦公室為背景的 2D 模擬經營與輕度推理遊戲。玩家是實習死神，整理亡者的人生案件，累積特休點數回人間放假。",
    highlights: ["完成遊戲企劃書與簡報（角色、玩法、數值設計）", "設計五天制玩法與 100 點特休目標", "目前使用 Unity 製作中"],
    tags: ["Unity", "2D 遊戲", "遊戲企劃", "數值設計"],
    links: [{ label: "查看企劃簡報 (PDF)", url: "shinigami-slides.pdf" }]
  },
  {
    id: "game-ar-farm",
    type: "project",
    title: "《夜幕下的訪客》飛牛牧場夜行動物 WebAR 生態導覽系統",
    role: "WebAR 生態導覽企劃與開發",
    period: "大二・智慧互動設計實務",
    status: "done",
    summary: "針對苗栗飛牛牧場遊客白天難以親眼看見夜行動物的痛點，結合 WebAR 擴增實境與生態教育，打造免下載 App 的手機互動導覽體驗，掃描解說牌即可觀看 3D 夜行動物模型並進行生態問答。",
    highlights: ["走訪飛牛牧場，分析場域需求並規劃互動", "AI 輔助建模，開發 Animal Quiz", "並參與靜宜大學數位人文智慧領航計畫學習社群成果"],
    tags: ["數位人文跨域學習社群｜WebAR 生態導覽", "WebAR", "Snapchat Lens Studio", "3D 建模", "生態教育", "跨域協作"],
    links: [
      { label: "體驗 WebAR 成品(手機)", url: "https://lens.snap.com/experience/9e3c592e-963d-4ece-ac8d-d09bd701ecc7" },
      { label: "查看成果簡報", url: "assets/game-ar-farm-slides.pdf" },
      { label: "查看成果報告書", url: "./assets/game-ar-farm-report.pdf" }
    ]
  },
  {
    id: "web-dog",
    type: "project",
    title: "好想把狗勾帶回家！",
    role: "網頁設計與開發",
    period: "大一下・進階程式設計",
    status: "done",
    summary: "大一進階程式設計課的網頁作品，已公開上線，可直接瀏覽。",
    highlights: ["已發布於 GitHub Pages"],
    tags: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "開啟作品", url: "https://jane1141375.github.io/114-2-dog/" }]
  },
  {
    id: "work-factory",
    type: "work",
    title: "工廠作業員",
    role: "作業員",
    period: "2 個月",
    status: "done",
    summary: "在工廠現場依流程作業，練習在重複性工作中保持穩定與準確。",
    highlights: ["遵守作業流程與安全規定", "穩定完成每日產量"],
    tags: ["流程作業", "耐力", "細心"],
    links: []
  },
  {
    id: "work-mcdonalds",
    type: "work",
    title: "麥當勞 春節工讀",
    role: "工讀生",
    period: "2 週",
    status: "done",
    summary: "春節期間的短期工讀，在尖峰時段處理現場工作，學習與團隊配合。",
    highlights: ["尖峰時段快速應對", "團隊分工協作"],
    tags: ["餐飲服務", "團隊合作", "抗壓"],
    links: []
  },
  {
    id: "work-hotel",
    type: "work",
    title: "飯店房務",
    role: "房務人員",
    period: "2 個月",
    status: "done",
    summary: "負責客房整理，在時間內完成並維持細節品質。",
    highlights: ["注重細節與整潔標準", "時間內完成清潔流程"],
    tags: ["服務業", "細心", "時間管理"],
    links: []
  }
];

// type: project | work | current
// status: done | wip | ongoing
const TYPE_LABEL = { project: "作品", work: "工作經驗", current: "目前進行" };
const STATUS_LABEL = { done: "已完成", wip: "製作中", ongoing: "進行中" };
