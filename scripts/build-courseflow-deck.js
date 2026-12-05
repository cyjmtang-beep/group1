const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const {
  MdPhoneIphone,
  MdDashboard,
  MdQrCode2,
  MdQuiz,
  MdPhotoLibrary,
  MdGroups,
  MdFolderOpen,
  MdLock,
  MdBolt,
  MdVerifiedUser,
} = require("react-icons/md");
const { applyTheme } = require("/Users/gary/Library/Application Support/Cursor/AgentStores/cursor_agent_stores/u540483592/files/skills/pptx/scripts/apply_theme.js");

const OUT = "/Users/gary/.cursor/skills/corporate-onboarding-poster/AI for HR/group1/CourseFlow_LD_Demo_Pro.pptx";
const FONT = "PingFang TC";

const THEME = {
  name: "CourseFlow Demo Pro",
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: "0F172A",
    lt1: "FFFFFF",
    dk2: "312E81",
    lt2: "EEF2FF",
    accent1: "4F46E5",
    accent2: "059669",
    accent3: "0284C7",
    accent4: "7C3AED",
    accent5: "D97706",
    accent6: "64748B",
    hlink: "4F46E5",
    folHlink: "312E81",
  },
};

async function iconData(Icon, color) {
  const fill = color.startsWith("#") ? color : "#" + color;
  let svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Icon, { size: 256, color: fill }));
  svg = svg.replace(/currentColor/g, fill);
  if (!svg.includes("xmlns")) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  const buf = await sharp(Buffer.from(svg)).resize(256, 256).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

function addTxt(slide, text, opts) {
  slide.addText(text, Object.assign({ fontFace: FONT, isTextBox: true, margin: 0 }, opts));
}

async function main() {
  const I = {
    phone: await iconData(MdPhoneIphone, "FFFFFF"),
    dash: await iconData(MdDashboard, "FFFFFF"),
    qr: await iconData(MdQrCode2, "FFFFFF"),
    quiz: await iconData(MdQuiz, "FFFFFF"),
    photo: await iconData(MdPhotoLibrary, "FFFFFF"),
    group: await iconData(MdGroups, "FFFFFF"),
    folder: await iconData(MdFolderOpen, "FFFFFF"),
    lock: await iconData(MdLock, "FFFFFF"),
    bolt: await iconData(MdBolt, "FFFFFF"),
    shield: await iconData(MdVerifiedUser, "FFFFFF"),
  };

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "CourseFlow LD Demo Pro";
  pres.author = "CourseFlow LD";
  pres.company = "CourseFlow LD";
  pres.subject = "Interactive Demo Pro walkthrough from courseflow_l_d_demo_pro.html";
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

  const C = pres.SchemeColor;
  const R = pres.shapes.ROUNDED_RECTANGLE;

  pres.defineSlideMaster({
    title: "TITLE_DARK",
    background: { color: C.text2 },
    objects: [],
  });

  pres.defineSlideMaster({
    title: "TITLE_ONLY",
    background: { color: C.background1 },
    objects: [
      {
        text: {
          text: "CourseFlow L&D Demo Pro  ·  courseflow_l_d_demo_pro.html",
          options: { x: 0.5, y: 7.12, w: 10.6, h: 0.24, fontSize: 11, fontFace: FONT, color: C.accent6, margin: 0 },
        },
      },
    ],
    slideNumber: { x: 12.35, y: 7.1, w: 0.45, h: 0.26, fontSize: 11, color: C.accent6 },
    placeholders: [
      {
        options: {
          name: "title",
          type: "title",
          x: 0.5,
          y: 0.3,
          w: 12.3,
          h: 0.58,
          fontSize: 28,
          fontFace: FONT,
          bold: true,
          color: C.text1,
          margin: 0,
        },
      },
    ],
  });

  pres.addSection({ title: "開場" });
  pres.addSection({ title: "畫面" });
  pres.addSection({ title: "課堂流程" });
  pres.addSection({ title: "數據與歸檔" });
  pres.addSection({ title: "示範" });

  // 1 Title
  {
    const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "開場" });
    s.addShape(R, { x: 0.5, y: 1.35, w: 0.52, h: 0.52, rectRadius: 0.1, fill: { color: C.accent1 }, objectName: "Logo" });
    s.addImage({ data: I.shield, x: 0.59, y: 1.44, w: 0.34, h: 0.34, objectName: "Logo icon" });
    addTxt(s, "CourseFlow L&D  ·  Demo Pro", {
      x: 1.16, y: 1.4, w: 11, h: 0.42, fontSize: 16, bold: true, color: C.background1,
    });
    addTxt(s, "同屏示範課後行政與合規", {
      x: 0.5, y: 2.1, w: 12.3, h: 0.9, fontSize: 36, bold: true, color: C.background1,
    });
    addTxt(s, "左邊 L&D 管理控制台，右邊 iPhone 學員模擬器。預載 3 個企業課程，現場一鍵走完簽到、3 題 MC、相片存證、人事檔與課堂報告。", {
      x: 0.5, y: 3.15, w: 11.8, h: 1.05, fontSize: 18, color: C.background1,
    });
    const chips = ["HR L&D 完整版", "MVP 1–5 + 報告", "繁中 / English"];
    chips.forEach((t, i) => {
      s.addShape(R, { x: 0.5 + i * 3.15, y: 5.55, w: 2.95, h: 0.5, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: "chip " + t });
      addTxt(s, t, { x: 0.5 + i * 3.15, y: 5.55, w: 2.95, h: 0.5, fontSize: 14, bold: true, color: C.background1, align: "center", valign: "middle" });
    });
    s.addNotes("打開 courseflow_l_d_demo_pro.html。先切繁中，再講這是示範版不是 Production。");
  }

  // 2 Split view
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "畫面" });
    addTxt(s, "示範畫面：控制台 + 學員手機", { placeholder: "title" });
    s.addShape(R, { x: 0.5, y: 1.08, w: 7.35, h: 5.7, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "left pane" });
    s.addShape(pres.shapes.OVAL, { x: 0.78, y: 1.32, w: 0.5, h: 0.5, fill: { color: C.accent1 }, objectName: "ld icon bg" });
    s.addImage({ data: I.dash, x: 0.88, y: 1.42, w: 0.3, h: 0.3, objectName: "ld icon" });
    addTxt(s, "L&D 管理控制台", { x: 1.42, y: 1.36, w: 6, h: 0.42, fontSize: 22, bold: true, color: C.text1 });
    addTxt(s, [
      { text: "目前課程資料夾、SharePoint 路徑、MS Forms 名單", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "展示課室 QR、開放／關閉簽到、鎖定／解鎖測驗", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "3 項存證清單：出席、測驗、相片", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "學員表：Walk-in、補考、人事檔同步", options: { breakLine: true, paraSpaceAfter: 8 } },
      { text: "生成課堂完整報告、Power Automate 存 PDF", options: { paraSpaceAfter: 0 } },
    ], { x: 0.78, y: 2.05, w: 6.75, h: 4.3, fontSize: 16, color: C.text1 });

    s.addShape(R, { x: 8.1, y: 1.08, w: 4.7, h: 5.7, rectRadius: 0.1, fill: { color: "1E293B" }, objectName: "phone frame" });
    s.addShape(R, { x: 8.32, y: 1.7, w: 4.26, h: 4.85, rectRadius: 0.12, fill: { color: C.background1 }, objectName: "phone screen" });
    s.addShape(R, { x: 8.32, y: 1.7, w: 4.26, h: 1.55, rectRadius: 0.08, fill: { color: C.accent1 }, objectName: "phone header" });
    addTxt(s, "學員簽到及課後評估", { x: 8.5, y: 1.82, w: 3.9, h: 0.28, fontSize: 12, color: C.background1 });
    addTxt(s, "FY26-SEC-102", { x: 8.5, y: 2.1, w: 3.9, h: 0.28, fontSize: 12, bold: true, color: C.background1 });
    addTxt(s, "1. 簽到  →  2. 測驗＋評分  →  3. 自動歸檔", { x: 8.5, y: 2.48, w: 3.9, h: 0.5, fontSize: 12, color: C.background1 });
    addTxt(s, "此 QR 剩餘填寫時限  60s\n\n員工編號\nEMP-1048\n\n毋須 PIN、免登入\n確認簽到並開始測驗", {
      x: 8.5, y: 3.4, w: 3.9, h: 2.85, fontSize: 14, color: C.text1,
    });
    s.addNotes("投影時保持桌面模擬器開啟。左邊改狀態，右邊即時反映。");
  }

  // 3 Three courses
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "畫面" });
    addTxt(s, "預載 3 個課程資料夾", { placeholder: "title" });
    const courses = [
      { code: "FY26-SEC-102", title: "網絡安全基礎課程 — B 班", meta: "11 月 28 日  ·  3.0 hrs  ·  Sarah Jenkins", note: "8 人名單，Marcus 待簽到，Jordan 需補考", accent: C.accent1 },
      { code: "FY26-LDR-205", title: "領導力與有效回饋工作坊", meta: "11 月 27 日  ·  2.5 hrs  ·  David Thorne", note: "含 Walk-in；Aisha 待測驗；相片未上載", accent: C.accent2 },
      { code: "FY26-ONB-011", title: "新員工入職培訓 — 11 月梯次", meta: "11 月 24 日  ·  4.0 hrs  ·  Sarah Jenkins", note: "5 人齊紀錄，PDF 已模擬存入 SharePoint", accent: C.accent4 },
    ];
    courses.forEach((c, i) => {
      const y = 1.1 + i * 1.85;
      s.addShape(R, { x: 0.5, y, w: 12.3, h: 1.7, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "course " + c.code });
      s.addShape(R, { x: 0.72, y: y + 0.38, w: 2.55, h: 0.42, rectRadius: 0.06, fill: { color: c.accent }, objectName: "code " + c.code });
      addTxt(s, c.code, { x: 0.72, y: y + 0.38, w: 2.55, h: 0.42, fontSize: 12, bold: true, color: C.background1, align: "center", valign: "middle" });
      addTxt(s, c.title, { x: 3.5, y: y + 0.28, w: 8.9, h: 0.45, fontSize: 20, bold: true, color: C.text1 });
      addTxt(s, c.meta, { x: 3.5, y: y + 0.75, w: 8.9, h: 0.32, fontSize: 14, color: C.text1 });
      addTxt(s, c.note, { x: 3.5, y: y + 1.1, w: 8.9, h: 0.35, fontSize: 14, color: C.accent1 });
    });
    s.addNotes("頂部課程分頁可切換。現場用 SEC-102 做主線，ONB-011 展示已完成 3/3。");
  }

  // 4 Three pillars
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "畫面" });
    addTxt(s, "課程資料夾完整度：3 項內部存證", { placeholder: "title" });
    const pillars = [
      { n: "1", file: "Attendance_Log.csv", t: "出席紀錄表", d: "已核實出席／缺席。可開放簽到、Walk-in、標記請假或缺席。", icon: I.group },
      { n: "2", file: "Quiz_Results.xlsx", t: "測驗成績與滿意度", d: "3 題 MC 即時批改，Level 1 星級。不及格進入補考名單。", icon: I.quiz },
      { n: "3", file: "Course_Photos", t: "課堂相片存證", d: "內部歸檔，不對外分享。拖放上載後納入報告。", icon: I.photo },
    ];
    pillars.forEach((p, i) => {
      const x = 0.5 + i * 4.2;
      s.addShape(R, { x, y: 1.12, w: 3.95, h: 5.55, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "pillar " + p.n });
      s.addShape(pres.shapes.OVAL, { x: x + 0.28, y: 1.4, w: 0.58, h: 0.58, fill: { color: C.accent1 }, objectName: "picon bg " + p.n });
      s.addImage({ data: p.icon, x: x + 0.39, y: 1.51, w: 0.36, h: 0.36, objectName: "picon " + p.n });
      addTxt(s, p.n, { x: x + 1.05, y: 1.48, w: 2.5, h: 0.45, fontSize: 22, bold: true, color: C.accent1 });
      addTxt(s, p.t, { x: x + 0.28, y: 2.2, w: 3.4, h: 0.85, fontSize: 20, bold: true, color: C.text1 });
      addTxt(s, p.file, { x: x + 0.28, y: 3.1, w: 3.4, h: 0.35, fontSize: 13, color: C.accent1 });
      addTxt(s, p.d, { x: x + 0.28, y: 3.6, w: 3.4, h: 2.5, fontSize: 16, color: C.text1 });
    });
    s.addNotes("齊 3/3 才出現資料夾已完成，並可自動觸發 PDF 存檔。");
  }

  // 5 QR controls
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "課堂流程" });
    addTxt(s, "課室 QR：防代簽，導師可關閘", { placeholder: "title" });
    s.addShape(R, { x: 0.5, y: 1.12, w: 5.4, h: 5.55, rectRadius: 0.1, fill: { color: C.text2 }, objectName: "qr hero" });
    addTxt(s, "展示課室 QR", { x: 0.75, y: 1.35, w: 4.9, h: 0.4, fontSize: 16, color: C.background1 });
    addTxt(s, "每 30 秒換碼", { x: 0.75, y: 1.85, w: 4.9, h: 0.7, fontSize: 32, bold: true, color: C.background1 });
    addTxt(s, "換碼後舊碼仍可填 30 秒。學員掃碼後輸入員工編號，毋須 PIN、免登入。截圖外傳無法長期代簽。", {
      x: 0.75, y: 2.7, w: 4.9, h: 2.0, fontSize: 16, color: C.background1,
    });
    addTxt(s, "課室螢幕標題：請用手機掃描動態 QR Code", { x: 0.75, y: 5.0, w: 4.9, h: 1.2, fontSize: 14, color: C.background1 });

    const ctrls = [
      { t: "簽到開放／關閉", d: "關閉後防止課後補簽或外傳代簽。遲到者找現場 L&D。" },
      { t: "測驗鎖定／解鎖", d: "開堂可只簽到；落堂前解鎖 3 題 MC 與 Level 1 評分。" },
      { t: "立即換新 QR", d: "導師可手動輪換。模擬器可按「重掃最新 QR」。" },
    ];
    ctrls.forEach((c, i) => {
      const y = 1.12 + i * 1.85;
      s.addShape(R, { x: 6.15, y, w: 6.65, h: 1.7, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "ctrl " + c.t });
      addTxt(s, c.t, { x: 6.45, y: y + 0.22, w: 6.1, h: 0.42, fontSize: 20, bold: true, color: C.text1 });
      addTxt(s, c.d, { x: 6.45, y: y + 0.72, w: 6.1, h: 0.75, fontSize: 15, color: C.text1 });
    });
    s.addNotes("示範：開課室 QR → 模擬器掃 → 輸入 EMP-1048。然後關簽到給聽眾看閘門。");
  }

  // 6 Phone 3 steps
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "課堂流程" });
    addTxt(s, "學員手機三步：即時寫入 L&D 與 HR", { placeholder: "title" });
    const steps = [
      { n: "1", t: "簽到", d: "掃動態 QR，輸入員工編號。不在名單可即場 Walk-in。" },
      { n: "2", t: "測驗＋評分", d: "3 題課堂 MC + 1–5 星 Level 1。未解鎖時顯示等待畫面。" },
      { n: "3", t: "自動歸檔", d: "出席、成績、評分寫入課程資料夾，並同步個人人事培訓檔。" },
    ];
    steps.forEach((st, i) => {
      const x = 0.5 + i * 4.2;
      s.addShape(R, { x, y: 1.12, w: 3.95, h: 3.55, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "step " + st.n });
      addTxt(s, st.n, { x: x + 0.28, y: 1.35, w: 3.4, h: 0.7, fontSize: 40, bold: true, color: C.accent1 });
      addTxt(s, st.t, { x: x + 0.28, y: 2.1, w: 3.4, h: 0.5, fontSize: 22, bold: true, color: C.text1 });
      addTxt(s, st.d, { x: x + 0.28, y: 2.7, w: 3.4, h: 1.6, fontSize: 15, color: C.text1 });
    });
    s.addShape(R, { x: 0.5, y: 4.88, w: 12.3, h: 1.78, rectRadius: 0.1, fill: { color: C.text2 }, objectName: "quiz note" });
    addTxt(s, "SEC-102 示範題：釣魚電郵、MFA、公用 Wi-Fi 必須用公司 VPN。及格線 67%。提交後即時對答案，不及格標「需補考」。", {
      x: 0.78, y: 5.15, w: 11.75, h: 1.3, fontSize: 16, color: C.background1,
    });
    s.addNotes("用 Marcus EMP-1048 走完整簽到＋測驗。他預設待簽到，效果最清楚。");
  }

  // 7 Roster PDPO
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "數據與歸檔" });
    addTxt(s, "名單、Walk-in、補考、PDPO 人事檔", { placeholder: "title" });
    const roster = [
      ["EMP-1041", "Elena Rostova", "已出席 09:02", "100%", "已歸檔"],
      ["EMP-1044", "Jordan Alvarez", "已出席 09:08", "33% 需補考", "已歸檔"],
      ["EMP-1047", "Claire Beaumont", "請假（病假）", "不適用", "已歸檔"],
      ["EMP-1048", "Marcus Vance", "待簽到", "待測驗", "待同步"],
    ];
    addTxt(s, "編號                  學員                         出席                    測驗                 人事檔", {
      x: 0.7, y: 1.05, w: 12.0, h: 0.32, fontSize: 12, bold: true, color: C.accent1,
    });
    roster.forEach((row, i) => {
      const y = 1.42 + i * 0.7;
      s.addShape(R, {
        x: 0.5, y, w: 12.3, h: 0.62, rectRadius: 0.06,
        fill: { color: i % 2 === 0 ? C.background2 : C.background1 },
        objectName: "roster " + row[0],
      });
      addTxt(s, row[0], { x: 0.7, y, w: 1.7, h: 0.62, fontSize: 13, bold: true, color: C.text1, valign: "middle" });
      addTxt(s, row[1], { x: 2.5, y, w: 2.6, h: 0.62, fontSize: 13, color: C.text1, valign: "middle" });
      addTxt(s, row[2], { x: 5.2, y, w: 2.5, h: 0.62, fontSize: 13, color: C.text1, valign: "middle" });
      addTxt(s, row[3], { x: 7.8, y, w: 2.3, h: 0.62, fontSize: 13, color: C.text1, valign: "middle" });
      addTxt(s, row[4], { x: 10.2, y, w: 2.3, h: 0.62, fontSize: 13, color: C.text1, valign: "middle" });
    });
    const notes = [
      { t: "現場補錄", d: "未經 MS Forms 報名但現場出席，可加姓名與部門。" },
      { t: "發送補考提醒", d: "Jordan 33% 低於 67%，L&D 可一鍵發補考電郵。" },
      { t: "PDPO 分權", d: "點姓名只見該員工課程、時數、出席、成績，不含同事名單或課堂相片。" },
    ];
    notes.forEach((n, i) => {
      const x = 0.5 + i * 4.2;
      s.addShape(R, { x, y: 4.4, w: 3.95, h: 2.25, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "note " + n.t });
      addTxt(s, n.t, { x: x + 0.22, y: 4.55, w: 3.5, h: 0.4, fontSize: 16, bold: true, color: C.text1 });
      addTxt(s, n.d, { x: x + 0.22, y: 5.05, w: 3.5, h: 1.35, fontSize: 14, color: C.text1 });
    });
    s.addNotes("表內數字來自 Demo Pro 預載 SEC-102，不是虛構 KPI。");
  }

  // 8 Charts from demo roster
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "數據與歸檔" });
    addTxt(s, "SEC-102 預載名單：出席與成績", { placeholder: "title" });
    const stats = [
      { v: "6", l: "已出席", sub: "8 人名單之中" },
      { v: "1", l: "請假", sub: "Claire 病假" },
      { v: "1", l: "待簽到", sub: "Marcus EMP-1048" },
      { v: "4", l: "滿分 100%", sub: "已交卷學員" },
      { v: "1", l: "67% 及格", sub: "剛過及格線" },
      { v: "1", l: "33% 需補考", sub: "Jordan Alvarez" },
    ];
    stats.forEach((st, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 0.5 + col * 4.2;
      const y = 1.15 + row * 2.7;
      s.addShape(R, { x, y, w: 3.95, h: 2.5, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "stat " + st.l });
      addTxt(s, st.v, { x: x + 0.28, y: y + 0.25, w: 3.4, h: 0.85, fontSize: 40, bold: true, color: C.accent1 });
      addTxt(s, st.l, { x: x + 0.28, y: y + 1.15, w: 3.4, h: 0.45, fontSize: 18, bold: true, color: C.text1 });
      addTxt(s, st.sub, { x: x + 0.28, y: y + 1.65, w: 3.4, h: 0.5, fontSize: 14, color: C.text1 });
    });
    s.addNotes("來源：Demo Pro INITIAL_COURSES FY26-SEC-102 roster。未交卷 = Claire 請假 + Marcus 待簽。");
  }

  // 9 Report
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "數據與歸檔" });
    addTxt(s, "生成課堂完整報告", { placeholder: "title" });
    const kpis = [
      { v: "實際出席率", d: "報名出席與 Walk-in 分開計" },
      { v: "測驗及格率", d: "及格線 67%，標出補考" },
      { v: "平均測驗分數", d: "已交卷學員平均分" },
      { v: "課堂滿意度 L1", d: "1–5 星分佈圖" },
    ];
    kpis.forEach((k, i) => {
      const x = 0.5 + i * 3.2;
      s.addShape(R, { x, y: 1.1, w: 3.0, h: 2.35, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "kpi " + k.v });
      addTxt(s, k.v, { x: x + 0.18, y: 1.3, w: 2.64, h: 0.9, fontSize: 18, bold: true, color: C.accent1 });
      addTxt(s, k.d, { x: x + 0.18, y: 2.25, w: 2.64, h: 0.95, fontSize: 14, color: C.text1 });
    });
    const extras = [
      { t: "圖表", d: "出席分佈、成績合規、部門人數、星級分佈" },
      { t: "智能總結", d: "L&D 行政摘要 + 學員課後意見精選" },
      { t: "輸出", d: "列印／另存 PDF，或交 Power Automate 存入該課程 SharePoint 資料夾" },
    ];
    extras.forEach((e, i) => {
      const x = 0.5 + i * 4.2;
      s.addShape(R, { x, y: 3.65, w: 3.95, h: 2.95, rectRadius: 0.1, fill: { color: i === 2 ? C.text2 : C.background2 }, objectName: "rep " + e.t });
      addTxt(s, e.t, { x: x + 0.25, y: 3.85, w: 3.45, h: 0.45, fontSize: 18, bold: true, color: i === 2 ? C.background1 : C.text1 });
      addTxt(s, e.d, { x: x + 0.25, y: 4.4, w: 3.45, h: 1.85, fontSize: 15, color: i === 2 ? C.background1 : C.text1 });
    });
    s.addNotes("按「生成課堂完整報告」。數字跟住目前課程狀態變，不要報死數字。");
  }

  // 10 Power Automate
  {
    const s = pres.addSlide({ masterName: "TITLE_ONLY", sectionTitle: "數據與歸檔" });
    addTxt(s, "齊 3/3 之後：Power Automate 存 PDF", { placeholder: "title" });
    const pa = [
      { n: "1", t: "HTTP 觸發", d: "When an HTTP request is received。JSON：courseCode、fileName、sharepointPath、reportHtml。" },
      { n: "2", t: "OneDrive 建檔", d: "Create file，把 reportHtml 暫存成 .html。" },
      { n: "3", t: "轉 PDF", d: "Convert file，目標格式 PDF。" },
      { n: "4", t: "寫入 SharePoint", d: "Create file 到該課程資料夾，檔名用 fileName。" },
    ];
    pa.forEach((p, i) => {
      const x = 0.5 + (i % 4) * 3.2;
      s.addShape(R, { x, y: 1.12, w: 3.0, h: 4.0, rectRadius: 0.1, fill: { color: C.background2 }, objectName: "pa " + p.n });
      addTxt(s, p.n, { x: x + 0.2, y: 1.3, w: 2.6, h: 0.65, fontSize: 32, bold: true, color: C.accent1 });
      addTxt(s, p.t, { x: x + 0.2, y: 2.05, w: 2.6, h: 0.7, fontSize: 18, bold: true, color: C.text1 });
      addTxt(s, p.d, { x: x + 0.2, y: 2.8, w: 2.6, h: 2.0, fontSize: 14, color: C.text1 });
    });
    addTxt(s, "未填 Webhook 時為示範模擬模式；填公司 URL 才發真實 HTTP POST。可勾選「齊晒 3/3 紀錄時自動觸發」。", {
      x: 0.5, y: 5.35, w: 12.3, h: 1.3, fontSize: 15, color: C.text1,
    });
    s.addNotes("設定在頂欄 Power Automate。現場用模擬模式即可，不要當場貼真實 webhook。");
  }

  // 11 Demo script
  {
    const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "示範" });
    addTxt(s, "現場示範順序", { x: 0.5, y: 0.85, w: 12.3, h: 0.45, fontSize: 16, bold: true, color: C.accent1 });
    addTxt(s, "打開 Demo Pro，用 SEC-102 走一遍", { x: 0.5, y: 1.3, w: 12.3, h: 0.7, fontSize: 28, bold: true, color: C.background1 });
    const seq = [
      { n: "1", t: "切繁中，保持學員模擬器", d: "頂欄語言 + 不要隱藏手機" },
      { n: "2", t: "展示課室 QR，簽到 EMP-1048", d: "Marcus 從待簽到變成已出席" },
      { n: "3", t: "交 3 題 MC 與星級", d: "左邊測驗進度與人事檔即時更新" },
      { n: "4", t: "點 Jordan 看補考，點姓名看 PDPO 檔", d: "只見本人紀錄" },
      { n: "5", t: "生成報告，切到 ONB-011 看 3/3", d: "已完成課程與 PDF 模擬存檔" },
    ];
    seq.forEach((q, i) => {
      const y = 2.15 + i * 0.88;
      addTxt(s, q.n, { x: 0.5, y, w: 0.55, h: 0.7, fontSize: 22, bold: true, color: C.accent1 });
      addTxt(s, q.t, { x: 1.15, y, w: 6.6, h: 0.38, fontSize: 16, bold: true, color: C.background1 });
      addTxt(s, q.d, { x: 7.8, y, w: 4.9, h: 0.7, fontSize: 14, color: C.background1 });
    });
    s.addNotes("檔案：courseflow_l_d_demo_pro.html。重設示範數據按鈕可還原。");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("Wrote", OUT);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
