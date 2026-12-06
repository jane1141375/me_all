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
    summary: "從實地走訪苗栗飛牛牧場、觀察遊客需求出發，構思結合 WebAR 的夜行動物生態導覽。個人負責 3D 建模與 Lens Studio 互動開發；面對從零開始的技術門檻，透過與 Gemini 逐步協作拆解步驟、實作與除錯，並在最後遇到檔案過大無法發布的瓶頸時，嘗試多種模型與素材壓縮方法成功上線，大幅提升了問題解決能力與耐心。",
    highlights: ["實地走訪飛牛牧場觀察場域痛點，將生態導覽構想轉化為 3D 建模與 WebAR 互動設計", "面對 Lens Studio 開發門檻，善用 Gemini 協作逐步建立互動邏輯與生態問答功能", "克服 WebAR 檔案過大無法發布的瓶頸，運用多種壓縮策略優化資源，培養技術排查能力與耐心"],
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
    summary: "結合 Teachable Machine 影像辨識與前端網頁設計的互動作品。負責標記「狗」與「其他」影像資料並訓練辨識模型；雖然起初對程式語法不熟悉，但透過與組員分工並持續運用 VS Code Copilot 提出具體修改需求、反覆測試與調整，逐步將網頁功能與互動體驗打磨完整。",
    highlights: ["負責 Teachable Machine 資料標記（狗／其他分類）與影像辨識模型訓練", "透過 VS Code Copilot 進行多輪對話式開發，學會將設計想法轉化為精準的修改指令來優化網頁", "已發布於 GitHub Pages，並整理專題成果簡報"],
    tags: ["Teachable Machine", "影像辨識", "HTML/CSS/JS", "AI 協作開發"],
    links: [
      { label: "開啟作品", url: "https://jane1141375.github.io/114-2-dog/" },
      { label: "查看簡報", url: "./assets/web-dog-slides.pdf" }
    ]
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
