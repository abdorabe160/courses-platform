"use strict";
/* منصة الكورسات — نسخة ثابتة تجريبية.
   كل البيانات (حسابات، اشتراكات، تقدم) محفوظة في localStorage عند الزائر فقط. */

const DB_KEY = "coursesPlatformMuseReplicaV1";

const SUBJECTS = [
  { name: "رياضيات", icon: "sigma", color: "#2563eb" },
  { name: "فيزياء", icon: "atom", color: "#0d9488" },
  { name: "كيمياء", icon: "flask-conical", color: "#7c3aed" },
  { name: "أحياء", icon: "leaf", color: "#16a34a" },
  { name: "لغة عربية", icon: "book-open", color: "#b45309" },
  { name: "لغة إنجليزية", icon: "languages", color: "#db2777" }
];
const GRADES = ["الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي"];
const COVER_COLORS = ["#2563eb", "#0f62d6", "#0d9488", "#16a34a", "#b45309", "#db2777", "#7c3aed", "#0f766e", "#c2410c", "#334155"];
const ROLE_LABELS = { student: "طالب", teacher: "مدرس", parent: "ولي أمر" };

function seedData() {
  return {
    users: [
      { id: "t1", role: "teacher", name: "أ. كريم الشاذلي", subject: "رياضيات",
        bio: "مدرّس رياضيات للمرحلة الثانوية، شرح مبسّط وحل تدريبات كتير.",
        phone: "01000000011", password: "demo123", color: "#2563eb" },
      { id: "t2", role: "teacher", name: "د. سارة محمود", subject: "فيزياء وكيمياء",
        bio: "مدرّسة علوم للثانوية العامة، بتربط القوانين بأمثلة من الحياة.",
        phone: "01000000012", password: "demo123", color: "#0d9488" },
      { id: "t3", role: "teacher", name: "أ. أحمد النجار", subject: "لغة عربية",
        bio: "مدرّس لغة عربية ونحو، تأسيس من الصفر لحد الإتقان.",
        phone: "01000000013", password: "demo123", color: "#b45309" },
      { id: "t4", role: "teacher", name: "مس منى رشاد", subject: "لغة إنجليزية",
        bio: "مدرّسة إنجليزي، جرامر ومحادثة بأسلوب بسيط.",
        phone: "01000000014", password: "demo123", color: "#db2777" },

      { id: "s1", role: "student", name: "يوسف أحمد (طالب تجريبي)", phone: "01000000001",
        password: "demo123", code: "STU-DEMO7K-9Q2XW4", grade: "الصف الأول الثانوي",
        subscriptions: [1, 2, 5], watched: [1, 2, 3, 4], completed: [1, 2, 4],
        watchLog: [
          { lessonId: 1, at: "2026-12-28T18:30:00" },
          { lessonId: 2, at: "2026-12-29T19:05:00" },
          { lessonId: 3, at: "2026-12-30T20:15:00" },
          { lessonId: 4, at: "2026-12-31T17:40:00" }
        ] },
      { id: "s2", role: "student", name: "مريم خالد (طالبة تجريبية)", phone: "01000000002",
        password: "demo123", code: "STU-DEMO3M-8R5TZ1", grade: "الصف الأول الثانوي",
        subscriptions: [1, 3], watched: [], completed: [], watchLog: [] },

      { id: "p1", role: "parent", name: "أبو يوسف (ولي أمر تجريبي)", phone: "01000000003",
        password: "demo123", children: ["s1"] }
    ],
    courses: [
      { id: 1, teacherId: "t1", subject: "رياضيات", grade: "الصف الأول الثانوي", price: 250, color: "#2563eb",
        title: "رياضيات أولى ثانوي — الترم الأول",
        description: "شرح كامل لجبر وهندسة وحساب مثلثات أولى ثانوي مع حل تدريبات ومراجعة ليلة الامتحان." },
      { id: 2, teacherId: "t2", subject: "فيزياء", grade: "الصف الأول الثانوي", price: 300, color: "#0d9488",
        title: "فيزياء أولى ثانوي من الصفر",
        description: "مدخل لعلم الفيزياء والقياس والحركة وقوانين نيوتن بأمثلة عملية ومسائل محلولة." },
      { id: 3, teacherId: "t3", subject: "لغة عربية", grade: "الصف الثالث الثانوي", price: 200, color: "#b45309",
        title: "تأسيس النحو للثانوية العامة",
        description: "النحو من الصفر: أقسام الكلمة، علامات الإعراب، التوابع، والممنوع من الصرف مع تطبيقات امتحانية." },
      { id: 4, teacherId: "t4", subject: "لغة إنجليزية", grade: "الصف الأول الثانوي", price: 180, color: "#db2777",
        title: "English Grammar — تأسيس الجرامر",
        description: "قواعد الإنجليزي الأساسية بأسلوب بسيط: الأزمنة، تكوين السؤال والنفي، وتدريبات فورية." },
      { id: 5, teacherId: "t2", subject: "كيمياء", grade: "الصف الأول الثانوي", price: 220, color: "#7c3aed",
        title: "علوم متكاملة أولى ثانوي",
        description: "التفاعلات الكيميائية وطبقات الغلاف الجوي والأوزون ضمن منهج العلوم المتكاملة." },
      { id: 6, teacherId: "t2", subject: "أحياء", grade: "الصف الأول الثانوي", price: 150, color: "#16a34a",
        title: "أحياء — الخلية وعضياتها",
        description: "تركيب الخلية ووظائف العضيات والفرق بين الخلية النباتية والحيوانية." }
    ],
    lessons: [
      { id: 1, courseId: 1, title: "معادلات المستقيم بمعلومية الميل", duration: 35, free: true,
        url: "https://www.youtube.com/watch?v=qHfm3lsLggQ" },
      { id: 2, courseId: 1, title: "الزوايا المنتسبة — حساب المثلثات", duration: 40, free: false,
        url: "https://www.youtube.com/watch?v=d29njQ09WkM" },
      { id: 3, courseId: 1, title: "مراجعة ليلة الامتحان — جبر وهندسة ومثلثات", duration: 120, free: false,
        url: "https://www.youtube.com/watch?v=BtRbk7u51wQ" },
      { id: 4, courseId: 2, title: "أهمية علم الفيزياء في حياتنا", duration: 25, free: true,
        url: "https://www.youtube.com/watch?v=CEhkGHCVDKQ" },
      { id: 5, courseId: 2, title: "القياس والكميات الأساسية والمشتقة", duration: 45, free: false,
        url: "https://www.youtube.com/watch?v=xN27NpF8Nx4" },
      { id: 6, courseId: 3, title: "تأسيس النحو من الصفر — تعلّم الإعراب بسهولة", duration: 30, free: true,
        url: "https://www.youtube.com/watch?v=TTTDrm-sIzI" },
      { id: 7, courseId: 3, title: "التوابع: النعت والبدل والعطف والتوكيد", duration: 30, free: false,
        url: "https://www.youtube.com/watch?v=PHLQQhXrCKo" },
      { id: 8, courseId: 3, title: "الممنوع من الصرف والأسماء الخمسة", duration: 35, free: false,
        url: "https://www.youtube.com/watch?v=OMmuAVfqI18" },
      { id: 9, courseId: 4, title: "Present Simple — المضارع البسيط", duration: 20, free: true,
        url: "https://www.youtube.com/watch?v=rKeQ1wBKGUY" },
      { id: 10, courseId: 5, title: "التفاعلات الكيميائية في الغلاف الجوي", duration: 40, free: true,
        url: "https://www.youtube.com/watch?v=l5_yIcWGfWY" },
      { id: 11, courseId: 6, title: "الخلية — المدينة اللي جواك", duration: 15, free: true,
        url: "https://www.youtube.com/watch?v=Vbo5fpbbLZM" }
    ],
    sessionUserId: null
  };
}

let db = loadDb();

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.users) && Array.isArray(parsed.courses) && Array.isArray(parsed.lessons)) {
        return parsed;
      }
    }
  } catch (e) { /* بيانات تالفة: نبدأ من البذرة */ }
  const fresh = seedData();
  try { localStorage.setItem(DB_KEY, JSON.stringify(fresh)); } catch (e) {}
  return fresh;
}
function saveDb() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
}

/* ---------- أدوات ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function icon(name, cls) {
  return '<i data-lucide="' + esc(name) + '"' + (cls ? ' class="' + esc(cls) + '"' : "") + "></i>";
}
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
}
let toastTimer = null;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}
function currentUser() {
  return db.users.find(u => u.id === db.sessionUserId) || null;
}
function userById(id) { return db.users.find(u => u.id === id) || null; }
function courseById(id) { return db.courses.find(c => c.id === Number(id)) || null; }
function lessonsOf(courseId) { return db.lessons.filter(l => l.courseId === Number(courseId)); }
function subjectInfo(name) {
  return SUBJECTS.find(s => s.name === name) || { name: name, icon: "book-open", color: "#0f62d6" };
}
function initials(name) {
  const clean = String(name || "").replace(/^(أ\.|د\.|مس)\s*/, "").trim();
  return clean ? clean.charAt(0) : "؟";
}
function avatarHtml(user, sizeClass) {
  const color = (user && user.color) || "#0f62d6";
  return '<span class="avatar ' + (sizeClass || "") + '" style="background:' + esc(color) + '">' +
    esc(initials(user ? user.name : "")) + "</span>";
}
function studentsOfCourse(courseId) {
  return db.users.filter(u => u.role === "student" && (u.subscriptions || []).includes(Number(courseId)));
}
function courseProgress(student, courseId) {
  const lessons = lessonsOf(courseId);
  if (!lessons.length) return { done: 0, total: 0, percent: 0 };
  const done = lessons.filter(l => (student.completed || []).includes(l.id)).length;
  return { done, total: lessons.length, percent: Math.round((done / lessons.length) * 100) };
}
function totalMinutes(courseId) {
  return lessonsOf(courseId).reduce((sum, l) => sum + (Number(l.duration) || 0), 0);
}
function formatDuration(minutes) {
  const m = Number(minutes) || 0;
  if (m >= 60) {
    const h = Math.floor(m / 60), rest = m % 60;
    return h + " ساعة" + (rest ? " و" + rest + " دقيقة" : "");
  }
  return m + " دقيقة";
}
function formatDateTime(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  return d.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" }) +
    "، " + d.toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" });
}
function youtubeId(url) {
  const m = String(url || "").match(
    /(?:youtube\.com\/(?:watch\?[^#]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
}
function isMp4(url) { return /\.mp4(\?|#|$)/i.test(String(url || "")); }
function generateStudentCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = n => {
    let out = "";
    const buf = new Uint32Array(n);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else for (let i = 0; i < n; i++) buf[i] = Math.floor(Math.random() * 4294967296);
    for (let i = 0; i < n; i++) out += chars[buf[i] % chars.length];
    return out;
  };
  let code;
  do { code = "STU-" + part(6) + "-" + part(6); }
  while (db.users.some(u => u.code === code));
  return code;
}
function nextId(items) {
  return items.reduce((max, x) => Math.max(max, Number(x.id) || 0), 0) + 1;
}

/* ---------- الهيدر ---------- */
function renderHeader(activeNav) {
  $$(".main-nav a").forEach(a => a.classList.toggle("active", a.dataset.nav === activeNav));
  const box = $("#headerActions");
  const user = currentUser();
  document.body.classList.toggle("is-guest", !user);
  document.body.classList.toggle("is-authed", !!user);
  if (!user) {
    box.innerHTML = "";
  } else {
    box.innerHTML =
      '<a class="user-chip" href="#/dashboard">' + avatarHtml(user) +
        '<span class="user-name">' + esc(user.name) + "</span></a>" +
      '<button class="btn btn-ghost btn-sm" id="logoutBtn" type="button">' + icon("log-out") + " خروج</button>";
    $("#logoutBtn").addEventListener("click", () => {
      db.sessionUserId = null;
      saveDb();
      toast("تم تسجيل الخروج");
      location.hash = "#/login";
      render();
    });
  }
  refreshIcons();
}

/* ---------- مكوّنات مشتركة ---------- */
function courseCard(course) {
  const teacher = userById(course.teacherId);
  const subj = subjectInfo(course.subject);
  const lessons = lessonsOf(course.id);
  const freeCount = lessons.filter(l => l.free).length;
  const user = currentUser();
  const subscribed = user && user.role === "student" && (user.subscriptions || []).includes(course.id);
  return '' +
  '<article class="course-card">' +
    '<a href="#/course/' + course.id + '" aria-label="' + esc(course.title) + '">' +
      '<div class="course-cover" style="background:' + esc(course.color) + '">' +
        '<div class="cover-top">' +
          '<span class="cover-icon">' + icon(subj.icon) + "</span>" +
          '<span class="badge">' + icon("graduation-cap") + esc(course.grade) + "</span>" +
        "</div>" +
        '<div class="cover-subject">' + esc(course.subject) + "</div>" +
      "</div>" +
    "</a>" +
    '<div class="course-body">' +
      '<div class="course-badges">' +
        '<span class="badge badge-blue">' + esc(course.subject) + "</span>" +
        (freeCount ? '<span class="badge badge-green">' + icon("play-circle") + freeCount + " درس معاينة مجانية</span>" : "") +
        (subscribed ? '<span class="badge badge-green">' + icon("check-circle-2") + "مشترك</span>" : "") +
      "</div>" +
      '<h3 class="course-title"><a href="#/course/' + course.id + '">' + esc(course.title) + "</a></h3>" +
      '<p class="course-desc">' + esc(course.description) + "</p>" +
      '<div class="course-teacher">' + avatarHtml(teacher) +
        "<span>" + esc(teacher ? teacher.name : "مدرس") +
        "<small>" + esc(teacher ? teacher.subject : "") + "</small></span></div>" +
      '<div class="course-meta">' +
        "<span>" + icon("play-square") + lessons.length + " درس</span>" +
        "<span>" + icon("clock") + formatDuration(totalMinutes(course.id)) + "</span>" +
        "<span>" + icon("users") + studentsOfCourse(course.id).length + " طالب</span>" +
      "</div>" +
      '<div class="course-foot">' +
        '<span class="price">' + esc(course.price) + " <small>جنيه</small></span>" +
        '<a class="btn btn-sm" href="#/course/' + course.id + '">عرض الكورس</a>' +
      "</div>" +
    "</div>" +
  "</article>";
}

function teacherCard(teacher) {
  const courses = db.courses.filter(c => c.teacherId === teacher.id);
  const studentIds = new Set();
  courses.forEach(c => studentsOfCourse(c.id).forEach(s => studentIds.add(s.id)));
  return '' +
  '<article class="teacher-card">' +
    avatarHtml(teacher, "avatar-lg") +
    "<h3>" + esc(teacher.name) + "</h3>" +
    '<div class="teacher-subject">' + esc(teacher.subject) + "</div>" +
    '<p class="teacher-bio">' + esc(teacher.bio || "") + "</p>" +
    '<div class="teacher-stats">' +
      "<span><b>" + courses.length + "</b> كورس</span>" +
      "<span><b>" + studentIds.size + "</b> طالب</span>" +
    "</div>" +
    '<a class="btn btn-outline btn-sm" style="margin-top:16px" href="#/courses?teacher=' +
      encodeURIComponent(teacher.id) + '">كورسات المدرس</a>' +
  "</article>";
}

/* ---------- الرئيسية ---------- */
function viewHome() {
  const teachers = db.users.filter(u => u.role === "teacher");
  const students = db.users.filter(u => u.role === "student");
  const featured = db.courses.slice(0, 6);
  const subjectTiles = SUBJECTS.map(s => {
    const count = db.courses.filter(c => c.subject === s.name).length;
    return '<a class="subject-tile" href="#/courses?subject=' + encodeURIComponent(s.name) + '">' +
      '<span class="subject-icon" style="background:' + esc(s.color) + '">' + icon(s.icon) + "</span>" +
      "<b>" + esc(s.name) + "</b><span>" + count + (count === 1 ? " كورس" : " كورسات") + "</span></a>";
  }).join("");

  return '' +
  '<section class="hero"><div class="container">' +
    '<h1>تعلم مع مدرسينك وخلي <span class="accent">ولي أمرك</span> متابع معاك</h1>' +
    '<p class="hero-sub">كورسات منظمة للثانوية العامة في الرياضيات والفيزياء والكيمياء والأحياء واللغات، بشرح مبسّط وتدريبات ومراجعات، وتقدمك ظاهر لك ولولي أمرك أول بأول.</p>' +
    '<form class="hero-search" id="heroSearch" role="search">' +
      icon("search", "search-icon") +
      '<input type="search" id="heroSearchInput" placeholder="ابحث عن كورس، مادة، أو مدرس…" aria-label="ابحث عن كورس">' +
      '<button type="submit">ابحث</button>' +
    "</form>" +
    '<div class="hero-actions">' +
      '<a class="btn" href="#/register">ابدأ مجانًا</a>' +
      '<a class="btn btn-outline" href="#/courses">تصفح الكورسات</a>' +
    "</div>" +
  "</div>" +
  '<div class="hero-stats"><div class="container hero-stats-inner">' +
    '<div class="hero-stat"><b>' + teachers.length + "</b><span>مدرّس</span></div>" +
    '<div class="hero-stat"><b>' + db.courses.length + "</b><span>كورس</span></div>" +
    '<div class="hero-stat"><b>' + db.lessons.length + "</b><span>درس</span></div>" +
    '<div class="hero-stat"><b>' + students.length + "</b><span>طالب</span></div>" +
  "</div></div></section>" +

  '<section class="section"><div class="container">' +
    '<div class="section-head"><div><span class="eyebrow">تصفح حسب المادة</span>' +
    "<h2>اختر مادتك وابدأ</h2></div>" +
    '<a class="btn btn-outline" href="#/courses">كل الكورسات ' + icon("arrow-left") + "</a></div>" +
    '<div class="subject-grid">' + subjectTiles + "</div>" +
  "</div></section>" +

  '<section class="section section-soft"><div class="container">' +
    '<div class="section-head"><div><span class="eyebrow">كورسات مميزة</span>' +
    "<h2>كورسات الترم الحالي</h2>" +
    "<p>ابدأ بدرس معاينة مجاني في كل كورس، واشترك لما تتأكد إن الشرح مناسب لك.</p></div>" +
    '<a class="btn btn-outline" href="#/courses">عرض الكل ' + icon("arrow-left") + "</a></div>" +
    '<div class="course-grid">' + featured.map(courseCard).join("") + "</div>" +
  "</div></section>" +

  '<section class="section"><div class="container">' +
    '<div class="section-head"><div><span class="eyebrow">فريق التدريس</span>' +
    "<h2>تعرّف على مدرسينا</h2></div>" +
    '<a class="btn btn-outline" href="#/teachers">كل المدرسين ' + icon("arrow-left") + "</a></div>" +
    '<div class="teacher-grid">' + teachers.map(teacherCard).join("") + "</div>" +
  "</div></section>" +

  '<section class="section section-soft"><div class="container">' +
    '<div class="section-head"><div><span class="eyebrow">حساب لكل دور</span>' +
    "<h2>طالب، مدرس، أو ولي أمر؟</h2></div></div>" +
    '<div class="role-grid">' +
      '<div class="role-card"><span class="subject-icon" style="background:#0f62d6">' + icon("backpack") + "</span>" +
        "<h3>أنا طالب</h3><p>اشترك في كورسات صفك، شاهد الدروس، وتابع تقدمك وإنجازك درسًا بدرس، واحصل على كود طالب خاص بك.</p>" +
        '<a class="btn btn-outline" href="#/register?role=student">إنشاء حساب طالب</a></div>' +
      '<div class="role-card"><span class="subject-icon" style="background:#0d9488">' + icon("presentation") + "</span>" +
        "<h3>أنا مدرس</h3><p>انشر كورساتك ودروسك بالفيديو، وعدّلها في أي وقت، وتابع طلابك المشتركين ومشاهداتهم من لوحة واحدة.</p>" +
        '<a class="btn btn-outline" href="#/register?role=teacher">إنشاء حساب مدرس</a></div>' +
      '<div class="role-card"><span class="subject-icon" style="background:#b45309">' + icon("users") + "</span>" +
        "<h3>أنا ولي أمر</h3><p>اربط كود ابنك بحسابك وشاهد كورساته وتقدمه والدروس التي شاهدها وآخر نشاطه، ويمكنك ربط أكثر من ابن.</p>" +
        '<a class="btn btn-outline" href="#/register?role=parent">إنشاء حساب ولي أمر</a></div>' +
    "</div></div></section>";
}

function bindHome() {
  const form = $("#heroSearch");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#heroSearchInput").value.trim();
    location.hash = "#/courses" + (q ? "?q=" + encodeURIComponent(q) : "");
  });
}

/* ---------- كتالوج الكورسات ---------- */
function viewCatalog(params) {
  const q = (params.get("q") || "").trim();
  const selectedSubjects = params.getAll("subject");
  const selectedGrades = params.getAll("grade");
  const teacherId = params.get("teacher") || "";
  const sort = params.get("sort") || "newest";
  const teacher = teacherId ? userById(teacherId) : null;

  let results = db.courses.filter(course => {
    const t = userById(course.teacherId);
    const haystack = (course.title + " " + course.subject + " " + course.grade + " " +
      course.description + " " + (t ? t.name + " " + t.subject : "")).toLowerCase();
    if (q && !haystack.includes(q.toLowerCase())) return false;
    if (selectedSubjects.length && !selectedSubjects.includes(course.subject)) return false;
    if (selectedGrades.length && !selectedGrades.includes(course.grade)) return false;
    if (teacherId && course.teacherId !== teacherId) return false;
    return true;
  });
  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") results.sort((a, b) => b.price - a.price);
  else if (sort === "lessons") results.sort((a, b) => lessonsOf(b.id).length - lessonsOf(a.id).length);
  else results.sort((a, b) => b.id - a.id);

  const subjectOptions = SUBJECTS.map(s => {
    const count = db.courses.filter(c => c.subject === s.name).length;
    return '<label class="filter-option"><input type="checkbox" name="subject" value="' + esc(s.name) + '"' +
      (selectedSubjects.includes(s.name) ? " checked" : "") + "> " + esc(s.name) +
      '<span class="count">' + count + "</span></label>";
  }).join("");
  const gradeOptions = GRADES.map(g => {
    const count = db.courses.filter(c => c.grade === g).length;
    return '<label class="filter-option"><input type="checkbox" name="grade" value="' + esc(g) + '"' +
      (selectedGrades.includes(g) ? " checked" : "") + "> " + esc(g) +
      '<span class="count">' + count + "</span></label>";
  }).join("");

  const grid = results.length
    ? '<div class="course-grid" style="grid-template-columns:repeat(auto-fill,minmax(272px,1fr))">' +
        results.map(courseCard).join("") + "</div>"
    : '<div class="empty-state">' + icon("search-x") +
        "<h3>لا توجد كورسات مطابقة</h3><p>جرّب تغيير كلمة البحث أو إلغاء بعض الفلاتر.</p>" +
        '<a class="btn btn-outline" href="#/courses">إعادة تعيين الفلاتر</a></div>';

  return '' +
  '<section class="page-head"><div class="container">' +
    "<h1>كتالوج الكورسات</h1>" +
    "<p>" + (teacher ? "كورسات " + esc(teacher.name) + " — " : "") +
      "اختر الكورس المناسب لصفك ومادتك، وابدأ بمعاينة مجانية.</p>" +
  "</div></section>" +
  '<div class="container catalog-layout">' +
    '<aside class="filters"><h3>' + icon("sliders-horizontal") + "تصفية النتائج</h3>" +
      '<form id="filterForm">' +
        '<div class="filter-group"><h4>المادة</h4>' + subjectOptions + "</div>" +
        '<div class="filter-group"><h4>الصف الدراسي</h4>' + gradeOptions + "</div>" +
        '<button class="btn btn-block" type="submit" style="margin-top:18px">تطبيق الفلاتر</button>' +
        '<a class="btn btn-ghost btn-block" href="#/courses" style="margin-top:9px">إعادة تعيين</a>' +
      "</form></aside>" +
    "<div>" +
      '<div class="catalog-toolbar">' +
        '<span class="results-count">عرض <b>' + results.length + "</b> من " + db.courses.length + " كورس" +
          (q ? ' لبحث «' + esc(q) + "»" : "") + "</span>" +
        '<label class="small muted">ترتيب حسب ' +
          '<select class="select" id="sortSelect">' +
            '<option value="newest"' + (sort === "newest" ? " selected" : "") + ">الأحدث</option>" +
            '<option value="price-asc"' + (sort === "price-asc" ? " selected" : "") + ">السعر: من الأقل</option>" +
            '<option value="price-desc"' + (sort === "price-desc" ? " selected" : "") + ">السعر: من الأعلى</option>" +
            '<option value="lessons"' + (sort === "lessons" ? " selected" : "") + ">الأكثر دروسًا</option>" +
          "</select></label>" +
      "</div>" + grid +
    "</div>" +
  "</div>";
}

function catalogHash(params) {
  const qs = params.toString();
  return "#/courses" + (qs ? "?" + qs : "");
}
function bindCatalog(params) {
  const form = $("#filterForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const next = new URLSearchParams();
    const q = params.get("q"); if (q) next.set("q", q);
    const teacher = params.get("teacher"); if (teacher) next.set("teacher", teacher);
    const sort = params.get("sort"); if (sort) next.set("sort", sort);
    $$('input[name="subject"]:checked', form).forEach(i => next.append("subject", i.value));
    $$('input[name="grade"]:checked', form).forEach(i => next.append("grade", i.value));
    location.hash = catalogHash(next);
  });
  const sortSelect = $("#sortSelect");
  if (sortSelect) sortSelect.addEventListener("change", () => {
    const next = new URLSearchParams(params.toString());
    next.set("sort", sortSelect.value);
    location.hash = catalogHash(next);
  });
}

/* ---------- المدرسون ---------- */
function viewTeachers() {
  const teachers = db.users.filter(u => u.role === "teacher");
  return '' +
  '<section class="page-head"><div class="container">' +
    "<h1>المدرسون</h1><p>نخبة من مدرسي الثانوية العامة، كل مدرس متخصص في مادته وبأسلوب شرح مبسّط.</p>" +
  "</div></section>" +
  '<section class="section"><div class="container">' +
    '<div class="teacher-grid">' + teachers.map(teacherCard).join("") + "</div>" +
  "</div></section>";
}

/* ---------- صفحة الكورس ---------- */
function canWatchLesson(user, course, lesson) {
  if (lesson.free) return true;
  if (!user) return false;
  if (user.role === "student") return (user.subscriptions || []).includes(course.id);
  if (user.role === "teacher") return course.teacherId === user.id;
  return false;
}

function viewCourse(courseId, lessonId) {
  const course = courseById(courseId);
  if (!course) {
    return '<section class="section"><div class="container"><div class="empty-state">' +
      icon("search-x") + "<h3>الكورس غير موجود</h3><p>ربما تم حذف هذا الكورس.</p>" +
      '<a class="btn" href="#/courses">تصفح الكورسات</a></div></div></section>';
  }
  const teacher = userById(course.teacherId);
  const subj = subjectInfo(course.subject);
  const lessons = lessonsOf(course.id);
  const user = currentUser();
  const isStudent = user && user.role === "student";
  const subscribed = isStudent && (user.subscriptions || []).includes(course.id);
  const isOwner = user && user.role === "teacher" && course.teacherId === user.id;
  const progress = isStudent ? courseProgress(user, course.id) : null;

  let active = lessons.find(l => l.id === Number(lessonId)) || null;
  if (!active) active = lessons.find(l => canWatchLesson(user, course, l)) || lessons[0] || null;
  const activeAllowed = active && canWatchLesson(user, course, active);

  let playerHtml;
  if (!active) {
    playerHtml = '<div class="player-wrap"><div class="player-locked">' + icon("video-off") +
      "<h3>لا توجد دروس بعد</h3><p>سيضيف المدرس دروس هذا الكورس قريبًا.</p></div></div>";
  } else if (!activeAllowed) {
    playerHtml = '<div class="player-wrap"><div class="player-locked">' + icon("lock") +
      "<h3>هذا الدرس للمشتركين</h3><p>اشترك في الكورس لمشاهدة «" + esc(active.title) + "» وباقي الدروس.</p>" +
      (isStudent
        ? '<button class="btn" type="button" data-subscribe="' + course.id + '">اشترك الآن — ' + esc(course.price) + " جنيه</button>"
        : '<a class="btn" href="#/login">سجّل دخولك كطالب للاشتراك</a>') +
      "</div></div>";
  } else {
    const yt = youtubeId(active.url);
    if (yt) {
      playerHtml = '<div class="player-wrap"><iframe src="https://www.youtube.com/embed/' + esc(yt) +
        '?rel=0" title="' + esc(active.title) + '" allowfullscreen ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe></div>';
    } else if (isMp4(active.url)) {
      playerHtml = '<div class="player-wrap"><video controls preload="metadata" src="' + esc(active.url) + '"></video></div>';
    } else {
      playerHtml = '<div class="player-wrap"><div class="player-locked">' + icon("play-circle") +
        "<h3>" + esc(active.title) + "</h3><p>رابط الدرس خارجي.</p>" +
        '<a class="btn" href="' + esc(active.url) + '" target="_blank" rel="noopener">فتح الدرس</a></div></div>';
    }
  }

  const activeDone = isStudent && active && (user.completed || []).includes(active.id);
  const nowPlaying = active ? '' +
    '<div class="now-playing"><h3>' + esc(active.title) + "</h3>" +
    (isStudent && activeAllowed
      ? '<button class="btn ' + (activeDone ? "btn-ghost" : "btn-green") + ' btn-sm" type="button" data-complete="' + active.id + '">' +
          icon(activeDone ? "check-circle-2" : "circle") + (activeDone ? "أنجزت هذا الدرس" : "وضع علامة إنجاز") + "</button>"
      : "") +
    "</div>" +
    '<p class="muted small">' + icon("clock") + " " + formatDuration(active.duration) +
      (active.free ? ' · <span class="badge badge-green">معاينة مجانية</span>' : ' · <span class="badge badge-gray">للمشتركين</span>') +
    "</p>" : "";

  const lessonItems = lessons.map((lesson, i) => {
    const allowed = canWatchLesson(user, course, lesson);
    const done = isStudent && (user.completed || []).includes(lesson.id);
    const watched = isStudent && (user.watched || []).includes(lesson.id);
    return '<li class="lesson-item' + (active && lesson.id === active.id ? " active" : "") + (done ? " done" : "") + '">' +
      '<span class="lesson-num">' + (done ? icon("check") : (i + 1)) + "</span>" +
      '<div class="lesson-main"><b>' + esc(lesson.title) + "</b>" +
        "<small><span>" + icon("clock") + formatDuration(lesson.duration) + "</span>" +
        (lesson.free
          ? '<span class="badge badge-green">معاينة مجانية</span>'
          : '<span class="badge badge-gray">' + icon("lock") + "للمشتركين</span>") +
        (watched ? '<span class="badge badge-blue">' + icon("eye") + "تمت مشاهدته</span>" : "") +
        (done ? '<span class="badge badge-green">' + icon("check-circle-2") + "منجز</span>" : "") +
        "</small></div>" +
      (allowed
        ? '<a class="btn btn-outline btn-sm" href="#/course/' + course.id + "/lesson/" + lesson.id + '">' +
            icon("play") + "مشاهدة</a>"
        : '<button class="btn btn-ghost btn-sm" type="button" data-locked-lesson="' + lesson.id + '">' +
            icon("lock") + "مشاهدة</button>") +
      (isStudent && allowed
        ? '<button class="btn ' + (done ? "btn-ghost" : "btn-green") + ' btn-sm" type="button" data-complete="' + lesson.id + '">' +
            icon(done ? "check-circle-2" : "circle") + (done ? "منجز" : "إنجاز") + "</button>"
        : "") +
    "</li>";
  }).join("");

  let subscribeAction;
  if (subscribed) {
    subscribeAction = '<a class="btn btn-green btn-block" href="#/dashboard">' + icon("check-circle-2") + "أنت مشترك — تابع تقدمك</a>";
  } else if (isOwner) {
    subscribeAction = '<a class="btn btn-block" href="#/dashboard">' + icon("settings") + "إدارة هذا الكورس</a>";
  } else if (isStudent) {
    subscribeAction = '<button class="btn btn-block" type="button" data-subscribe="' + course.id + '">اشترك الآن</button>' +
      '<p class="muted small center" style="margin-top:10px">اشتراك فوري في النسخة التجريبية، بدون دفع حقيقي.</p>';
  } else if (user) {
    subscribeAction = '<p class="muted small center">الاشتراك متاح لحسابات الطلاب فقط.</p>' +
      '<a class="btn btn-outline btn-block" href="#/register?role=student">إنشاء حساب طالب</a>';
  } else {
    subscribeAction = '<a class="btn btn-block" href="#/login">اشترك الآن</a>' +
      '<p class="muted small center" style="margin-top:10px">سجّل دخولك كطالب أو أنشئ حسابًا مجانيًا للاشتراك.</p>';
  }

  const progressHtml = progress ? '' +
    '<div style="margin-top:18px"><div class="progress-row">' +
      '<span class="small muted">تقدمك في الكورس</span>' +
      '<span class="progress"><span class="progress-bar" style="width:' + progress.percent + '%"></span></span>' +
      "<b>" + progress.percent + "%</b></div>" +
      '<p class="muted small" style="margin:6px 0 0">أنجزت ' + progress.done + " من " + progress.total + " درس</p></div>" : "";

  return '' +
  '<section class="course-head"><div class="container">' +
    '<nav class="breadcrumb"><a href="#/">الرئيسية</a>' + icon("chevron-left") +
      '<a href="#/courses">الكورسات</a>' + icon("chevron-left") +
      '<a href="#/courses?subject=' + encodeURIComponent(course.subject) + '">' + esc(course.subject) + "</a>" +
      icon("chevron-left") + "<span>" + esc(course.title) + "</span></nav>" +
    '<div class="course-badges" style="margin-bottom:14px">' +
      '<span class="badge badge-blue">' + icon(subj.icon) + esc(course.subject) + "</span>" +
      '<span class="badge badge-gray">' + icon("graduation-cap") + esc(course.grade) + "</span>" +
      (lessons.some(l => l.free) ? '<span class="badge badge-green">' + icon("play-circle") + "فيه معاينة مجانية</span>" : "") +
    "</div>" +
    "<h1>" + esc(course.title) + "</h1>" +
    '<p class="lead">' + esc(course.description) + "</p>" +
    '<div class="course-head-meta">' +
      "<span>" + avatarHtml(teacher) + "<b>" + esc(teacher ? teacher.name : "") + "</b></span>" +
      "<span>" + icon("play-square") + lessons.length + " درس</span>" +
      "<span>" + icon("clock") + formatDuration(totalMinutes(course.id)) + " فيديو</span>" +
      "<span>" + icon("users") + studentsOfCourse(course.id).length + " طالب مشترك</span>" +
    "</div>" +
  "</div></section>" +

  '<div class="container course-layout"><div>' +
    playerHtml + nowPlaying +
    '<div class="panel" style="margin-top:26px"><h2>محتوى الكورس</h2>' +
      '<p class="muted">' + lessons.length + " درس · " + formatDuration(totalMinutes(course.id)) +
        " · الدروس المجانية متاحة للمعاينة قبل الاشتراك.</p>" +
      (lessons.length ? '<ol class="lesson-list">' + lessonItems + "</ol>"
                      : '<p class="muted">لا توجد دروس في هذا الكورس بعد.</p>') +
    "</div>" +
    '<div class="panel"><h2>عن المدرس</h2>' +
      '<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">' + avatarHtml(teacher, "avatar-lg") +
        '<div style="flex:1;min-width:220px"><h3 style="margin-bottom:2px">' + esc(teacher ? teacher.name : "") + "</h3>" +
        '<div class="teacher-subject">' + esc(teacher ? teacher.subject : "") + "</div>" +
        '<p class="muted" style="margin:0">' + esc(teacher ? teacher.bio || "" : "") + "</p></div></div>" +
    "</div>" +
  "</div>" +

  '<aside class="subscribe-card">' +
    '<div class="subscribe-cover" style="background:' + esc(course.color) + '">' +
      '<span class="cover-subject">' + esc(course.subject) + "</span></div>" +
    '<div class="subscribe-body">' +
      '<div class="subscribe-price"><b>' + esc(course.price) + "</b><span>جنيه — اشتراك كامل في الكورس</span></div>" +
      subscribeAction + progressHtml +
      '<h3 style="margin-top:22px;font-size:1rem">الكورس يشمل</h3>' +
      '<ul class="includes" style="border-top:0;padding-top:0;margin-top:8px">' +
        "<li>" + icon("play-square") + lessons.length + " درس فيديو</li>" +
        "<li>" + icon("clock") + formatDuration(totalMinutes(course.id)) + " شرح</li>" +
        "<li>" + icon("eye") + lessons.filter(l => l.free).length + " درس معاينة مجانية</li>" +
        "<li>" + icon("infinity") + "وصول دائم في النسخة التجريبية</li>" +
        "<li>" + icon("smartphone") + "مشاهدة من الموبايل أو الكمبيوتر</li>" +
      "</ul>" +
    "</div></aside></div>";
}

function recordWatch(lesson) {
  const user = currentUser();
  if (!user || user.role !== "student" || !lesson) return;
  user.watched = user.watched || [];
  user.watchLog = user.watchLog || [];
  const already = user.watched.includes(lesson.id);
  if (!already) user.watched.push(lesson.id);
  user.watchLog = user.watchLog.filter(w => w.lessonId !== lesson.id);
  user.watchLog.push({ lessonId: lesson.id, at: new Date().toISOString() });
  saveDb();
}

function bindCourse(courseId, lessonId) {
  const course = courseById(courseId);
  if (!course) return;
  const lessons = lessonsOf(course.id);
  let active = lessons.find(l => l.id === Number(lessonId)) || null;
  if (!active) active = lessons.find(l => canWatchLesson(currentUser(), course, l)) || lessons[0] || null;
  if (active && canWatchLesson(currentUser(), course, active)) recordWatch(active);

  $$("[data-subscribe]").forEach(btn => btn.addEventListener("click", () => {
    const user = currentUser();
    if (!user) { location.hash = "#/login"; return; }
    if (user.role !== "student") { toast("الاشتراك متاح لحسابات الطلاب فقط"); return; }
    user.subscriptions = user.subscriptions || [];
    if (!user.subscriptions.includes(course.id)) {
      user.subscriptions.push(course.id);
      saveDb();
      toast("تم الاشتراك في «" + course.title + "» بنجاح");
    }
    render();
  }));
  $$("[data-complete]").forEach(btn => btn.addEventListener("click", () => {
    const user = currentUser();
    if (!user || user.role !== "student") return;
    const id = Number(btn.dataset.complete);
    user.completed = user.completed || [];
    if (user.completed.includes(id)) {
      user.completed = user.completed.filter(x => x !== id);
      toast("تم إلغاء علامة الإنجاز");
    } else {
      user.completed.push(id);
      if (!(user.watched || []).includes(id)) {
        user.watched = user.watched || [];
        user.watched.push(id);
      }
      toast("أحسنت! تم إنجاز الدرس");
    }
    saveDb();
    render();
  }));
  $$("[data-locked-lesson]").forEach(btn => btn.addEventListener("click", () => {
    location.hash = "#/course/" + course.id + "/lesson/" + btn.dataset.lockedLesson;
  }));
}

/* ---------- الدخول والتسجيل ---------- */
const ROLE_META = {
  student: {
    label: "طالب", icon: "backpack", color: "#0f62d6", demoPhone: "01000000001",
    desc: "كورسات ودروس وتقدمك أول بأول",
    benefits: [
      "اشترك في كورسات صفك وابدأ بمعاينة مجانية",
      "تابع تقدمك وإنجازك درسًا بدرس",
      "كود طالب خاص يربط به ولي أمرك حسابه"
    ]
  },
  teacher: {
    label: "مدرس", icon: "presentation", color: "#0d9488", demoPhone: "01000000011",
    desc: "انشر كورساتك وتابع طلابك",
    benefits: [
      "انشر كورساتك ودروسك بالفيديو من لوحتك",
      "عدّل كورساتك ودروسك في أي وقت",
      "تابع طلابك المشتركين ومشاهداتهم"
    ]
  },
  parent: {
    label: "ولي أمر", icon: "users", color: "#b45309", demoPhone: "01000000003",
    desc: "تابع ابنك بكود الطالب",
    benefits: [
      "اربط حسابك بابنك بكود الطالب",
      "شاهد كورساته وتقدمه في كل كورس",
      "الدروس التي شاهدها وآخر نشاطه، ويمكنك ربط أكثر من ابن"
    ]
  }
};

function validRole(params) {
  return ["student", "teacher", "parent"].includes(params.get("role")) ? params.get("role") : "student";
}

function roleCardsHtml(activeRole, mode) {
  const base = mode === "register" ? "#/register" : "#/login";
  return '<div class="auth-role-cards" role="tablist" aria-label="اختر نوع الحساب">' +
    Object.keys(ROLE_META).map(key => {
      const r = ROLE_META[key];
      const active = key === activeRole;
      return '<a class="auth-role-card' + (active ? " active" : "") + '" role="tab" aria-selected="' + active + '"' +
        ' href="' + base + "?role=" + key + '">' +
        '<span class="auth-role-icon" style="background:' + esc(r.color) + '">' + icon(r.icon) + "</span>" +
        "<b>" + r.label + "</b>" +
        '<span class="auth-role-desc">' + r.desc + "</span></a>";
    }).join("") + "</div>";
}

function authModeToggleHtml(role, mode) {
  return '<div class="auth-mode-toggle" role="tablist" aria-label="تسجيل الدخول أو إنشاء حساب">' +
    '<a class="' + (mode === "login" ? "active" : "") + '" href="#/login?role=' + role + '">تسجيل الدخول</a>' +
    '<a class="' + (mode === "register" ? "active" : "") + '" href="#/register?role=' + role + '">حساب جديد</a>' +
  "</div>";
}

function passwordFieldHtml(id, placeholder, autocomplete) {
  return '<div class="field"><label for="' + id + '">كلمة المرور</label>' +
    '<div class="password-wrap">' +
      '<input id="' + id + '" type="password" dir="ltr" style="text-align:left" placeholder="' + esc(placeholder) +
        '" required autocomplete="' + autocomplete + '">' +
      '<button class="password-toggle" type="button" data-password-toggle="' + id + '"' +
        ' aria-label="إظهار كلمة المرور" aria-pressed="false">' + icon("eye") + "</button>" +
    "</div></div>";
}

function bindPasswordToggles() {
  $$("[data-password-toggle]").forEach(btn => btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.passwordToggle);
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.setAttribute("aria-pressed", String(show));
    btn.setAttribute("aria-label", show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور");
    btn.innerHTML = icon(show ? "eye-off" : "eye");
    refreshIcons();
    input.focus();
  }));
}

function demoButtonHtml(role) {
  const r = ROLE_META[role];
  return '<div class="demo-box">' +
    '<button class="btn btn-outline btn-block auth-demo-btn" type="button" data-demo="' + r.demoPhone + '">' +
      icon(r.icon) + "دخول تجريبي كـ" + r.label + "</button>" +
    '<p class="muted small center" style="margin:10px 0 0">بيانات تجريبية جاهزة — كلمة مرور الحسابات التجريبية: <b dir="ltr">demo123</b></p></div>';
}

function bindDemoButtons() {
  $$("[data-demo]").forEach(btn => btn.addEventListener("click", () => {
    const user = db.users.find(u => u.phone === btn.dataset.demo && u.password === "demo123");
    if (!user) { toast("الحساب التجريبي غير متاح"); return; }
    db.sessionUserId = user.id;
    saveDb();
    toast("أهلًا بك، " + user.name);
    location.hash = "#/dashboard";
    render();
  }));
}

function authPanelHtml(role) {
  const r = ROLE_META[role];
  const teachers = db.users.filter(u => u.role === "teacher").length;
  const students = db.users.filter(u => u.role === "student").length;
  return '<aside class="auth-panel" aria-label="مزايا حساب ' + r.label + '">' +
    '<span class="auth-panel-icon" style="background:' + esc(r.color) + '">' + icon(r.icon) + "</span>" +
    "<h2>حساب " + r.label + "</h2>" +
    '<ul class="auth-benefits">' +
      r.benefits.map(b => "<li>" + icon("check-circle-2") + "<span>" + esc(b) + "</span></li>").join("") +
    "</ul>" +
    '<div class="auth-stats">' +
      "<div><b>" + teachers + "</b><span>مدرّس</span></div>" +
      "<div><b>" + db.courses.length + "</b><span>كورس</span></div>" +
      "<div><b>" + db.lessons.length + "</b><span>درس فيديو</span></div>" +
      "<div><b>" + students + "</b><span>طالب</span></div>" +
    "</div>" +
    '<p class="auth-panel-note">' + icon("sparkles") +
      "<span>بيانات تجريبية جاهزة — جرّب المنصة على طول بالدخول التجريبي.</span></p>" +
  "</aside>";
}

function authShellHtml(mode, role, heading, sub, errorId, formHtml) {
  return '<section class="auth-page"><div class="container auth-layout">' +
    '<div class="auth-card">' +
      "<h1>" + heading + "</h1>" +
      '<p class="sub">' + sub + "</p>" +
      roleCardsHtml(role, mode) +
      authModeToggleHtml(role, mode) +
      '<div class="form-error" id="' + errorId + '" hidden></div>' +
      formHtml +
      demoButtonHtml(role) +
    "</div>" +
    authPanelHtml(role) +
  "</div></section>";
}

function viewLogin(params) {
  const role = validRole(params);
  const form =
    '<form id="loginForm" novalidate>' +
      '<div class="field"><label for="loginPhone">رقم الموبايل</label>' +
        '<input id="loginPhone" type="tel" inputmode="tel" dir="ltr" style="text-align:left" placeholder="01xxxxxxxxx" required autocomplete="tel"></div>' +
      passwordFieldHtml("loginPassword", "••••••••", "current-password") +
      '<button class="btn btn-block auth-submit" type="submit">دخول</button>' +
    "</form>";
  return authShellHtml("login", role, "تسجيل الدخول",
    "اختر نوع حسابك وادخل برقم موبايلك وكلمة المرور.", "loginError", form);
}

function bindLogin(params) {
  bindDemoButtons();
  bindPasswordToggles();
  const role = validRole(params);
  $("#loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const phone = $("#loginPhone").value.trim();
    const password = $("#loginPassword").value;
    const error = $("#loginError");
    const user = db.users.find(u => u.phone === phone);
    if (!user || user.password !== password) {
      error.textContent = "رقم الموبايل أو كلمة المرور غير صحيحة.";
      error.hidden = false;
      return;
    }
    if (user.role !== role) {
      error.textContent = "هذا الرقم مسجل كـ" + ROLE_LABELS[user.role] + "، اختر نوع الحساب الصحيح من الأعلى.";
      error.hidden = false;
      return;
    }
    db.sessionUserId = user.id;
    saveDb();
    toast("أهلًا بك، " + user.name);
    location.hash = "#/dashboard";
    render();
  });
}

function viewRegister(params) {
  const role = validRole(params);
  const subjectOptions = SUBJECTS.map(s =>
    '<option value="' + esc(s.name) + '">' + esc(s.name) + "</option>").join("") +
    '<option value="فيزياء وكيمياء">فيزياء وكيمياء</option>';
  const gradeOptions = GRADES.map(g => '<option value="' + esc(g) + '">' + esc(g) + "</option>").join("");

  const roleFields =
    role === "student"
      ? '<div class="field"><label for="regGrade">الصف الدراسي</label>' +
          '<select id="regGrade" required>' + gradeOptions + "</select>" +
          '<div class="hint">ستحصل على كود طالب خاص بك يربط به ولي أمرك حسابه لمتابعتك.</div></div>'
      : role === "teacher"
      ? '<div class="field"><label for="regSubject">المادة التي تدرّسها</label>' +
          '<select id="regSubject" required>' + subjectOptions + "</select></div>" +
        '<div class="field"><label for="regBio">نبذة عنك</label>' +
          '<textarea id="regBio" rows="3" placeholder="مثال: مدرّس رياضيات للمرحلة الثانوية، شرح مبسّط وحل تدريبات كتير."></textarea></div>'
      : '<div class="field"><label for="regChildCode">كود الطالب (اختياري)</label>' +
          '<input id="regChildCode" type="text" dir="ltr" style="text-align:left" placeholder="STU-XXXXXX-XXXXXX">' +
          '<div class="hint">اربط حسابك بابنك الآن، أو أضف الكود لاحقًا من لوحة التحكم. يمكنك ربط أكثر من طالب.</div></div>';

  const form =
    '<form id="registerForm" novalidate>' +
      '<div class="field"><label for="regName">الاسم بالكامل</label>' +
        '<input id="regName" type="text" placeholder="مثال: يوسف أحمد" required autocomplete="name"></div>' +
      '<div class="field"><label for="regPhone">رقم الموبايل</label>' +
        '<input id="regPhone" type="tel" inputmode="tel" dir="ltr" style="text-align:left" placeholder="01xxxxxxxxx" required autocomplete="tel"></div>' +
      passwordFieldHtml("regPassword", "6 أحرف على الأقل", "new-password") +
      roleFields +
      '<button class="btn btn-block auth-submit" type="submit">إنشاء حساب</button>' +
    "</form>";
  return authShellHtml("register", role, "إنشاء حساب مجاني",
    "اختر نوع حسابك واملأ بياناتك، وابدأ في دقيقة.", "registerError", form);
}

function bindRegister(params) {
  bindDemoButtons();
  bindPasswordToggles();
  const role = validRole(params);
  $("#registerForm").addEventListener("submit", e => {
    e.preventDefault();
    const error = $("#registerError");
    const fail = msg => { error.textContent = msg; error.hidden = false; };
    const name = $("#regName").value.trim();
    const phone = $("#regPhone").value.trim();
    const password = $("#regPassword").value;
    if (name.length < 3) return fail("اكتب اسمك بالكامل.");
    if (!/^01[0-9]{9}$/.test(phone)) return fail("اكتب رقم موبايل مصري صحيح من 11 رقمًا يبدأ بـ01.");
    if (password.length < 6) return fail("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
    if (db.users.some(u => u.phone === phone)) return fail("هذا الرقم مسجل بالفعل، سجّل دخولك بدلًا من ذلك.");

    const user = {
      id: role.charAt(0) + Date.now().toString(36) + Math.floor(Math.random() * 1e4),
      role, name, phone, password
    };
    if (role === "student") {
      user.grade = $("#regGrade").value;
      user.code = generateStudentCode();
      user.subscriptions = []; user.watched = []; user.completed = []; user.watchLog = [];
    } else if (role === "teacher") {
      user.subject = $("#regSubject").value;
      user.bio = $("#regBio").value.trim();
      user.color = subjectInfo(user.subject).color;
    } else {
      user.children = [];
      const code = $("#regChildCode").value.trim().toUpperCase();
      if (code) {
        const child = db.users.find(u => u.role === "student" && u.code === code);
        if (!child) return fail("كود الطالب غير صحيح، تأكد منه أو اتركه فارغًا واربطه لاحقًا.");
        user.children.push(child.id);
      }
    }
    db.users.push(user);
    db.sessionUserId = user.id;
    saveDb();
    toast(role === "student"
      ? "تم إنشاء حسابك! كود الطالب الخاص بك: " + user.code
      : "تم إنشاء حسابك بنجاح، أهلًا بك " + user.name);
    location.hash = "#/dashboard";
    render();
  });
}

/* ---------- لوحات التحكم ---------- */
function dashHead(user, subtitle) {
  return '<section class="dash-head"><div class="container dash-head-inner">' +
    avatarHtml(user, "avatar-lg") +
    "<div><h1>أهلًا، " + esc(user.name) + "</h1>" +
    '<p class="muted" style="margin:0"><span class="badge badge-blue">' + esc(ROLE_LABELS[user.role]) + "</span> " +
      esc(subtitle || "") + "</p></div>" +
  "</div></section>";
}
function statCard(iconName, value, label) {
  return '<div class="stat-card"><span class="stat-icon">' + icon(iconName) + "</span>" +
    "<div><b>" + esc(value) + "</b><span>" + esc(label) + "</span></div></div>";
}
function myCourseRow(student, course) {
  const p = courseProgress(student, course.id);
  const teacher = userById(course.teacherId);
  const subj = subjectInfo(course.subject);
  return '<div class="my-course">' +
    '<span class="my-course-cover" style="background:' + esc(course.color) + '">' + icon(subj.icon) + "</span>" +
    '<div class="my-course-main"><b>' + esc(course.title) + "</b>" +
      '<span class="muted small">' + esc(teacher ? teacher.name : "") + " · " + esc(course.subject) +
        " · أنجزت " + p.done + " من " + p.total + " درس</span>" +
      '<div class="progress-row" style="margin-top:7px"><span class="progress">' +
        '<span class="progress-bar" style="width:' + p.percent + '%"></span></span><b>' + p.percent + "%</b></div>" +
    "</div>" +
    '<a class="btn btn-outline btn-sm" href="#/course/' + course.id + '">متابعة</a></div>';
}
function recentLessonsHtml(student, limit) {
  const log = (student.watchLog || []).slice().sort((a, b) => new Date(b.at) - new Date(a.at));
  const items = log.slice(0, limit || 5).map(entry => {
    const lesson = db.lessons.find(l => l.id === entry.lessonId);
    if (!lesson) return "";
    const course = courseById(lesson.courseId);
    const done = (student.completed || []).includes(lesson.id);
    return '<div class="recent-item">' + icon(done ? "check-circle-2" : "play-circle") +
      '<div style="flex:1;min-width:0"><b>' + esc(lesson.title) + "</b>" +
      '<div class="muted small">' + esc(course ? course.title : "") + " · " + formatDateTime(entry.at) +
      (done ? " · منجز" : "") + "</div></div>" +
      (course ? '<a class="btn btn-ghost btn-sm" href="#/course/' + course.id + "/lesson/" + lesson.id + '">مشاهدة</a>' : "") +
      "</div>";
  }).join("");
  return items || '<p class="muted">لم تشاهد أي درس بعد. ابدأ من <a href="#/courses">كتالوج الكورسات</a>.</p>';
}

/* --- الطالب --- */
function viewStudentDashboard(user) {
  const myCourses = (user.subscriptions || []).map(courseById).filter(Boolean);
  const watchedCount = (user.watched || []).length;
  const completedCount = (user.completed || []).length;
  const totalLessons = myCourses.reduce((s, c) => s + lessonsOf(c.id).length, 0);
  const overall = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  return dashHead(user, user.grade || "") +
  '<div class="container dash-body">' +
    '<div class="panel"><h2>' + icon("id-card") + " كود الطالب</h2>" +
      '<p class="muted">شارك هذا الكود مع ولي أمرك ليربط حسابه بك ويتابع تقدمك وكورساتك.</p>' +
      '<div class="code-box"><code id="studentCode">' + esc(user.code) + "</code>" +
        '<button class="btn btn-sm" type="button" id="copyCodeBtn">' + icon("copy") + "انسخ الكود</button></div>" +
    "</div>" +
    '<div class="stat-grid">' +
      statCard("book-open", myCourses.length, "كورس مشترك فيه") +
      statCard("eye", watchedCount, "درس شاهدته") +
      statCard("check-circle-2", completedCount, "درس أنجزته") +
      statCard("trending-up", overall + "%", "تقدمك العام") +
    "</div>" +
    '<div class="dash-grid">' +
      '<div class="panel"><div class="section-head" style="margin-bottom:8px"><h2>كورساتي</h2>' +
        '<a class="btn btn-outline btn-sm" href="#/courses">تصفح المزيد</a></div>' +
        (myCourses.length ? myCourses.map(c => myCourseRow(user, c)).join("")
          : '<p class="muted">لم تشترك في أي كورس بعد.</p><a class="btn" href="#/courses">تصفح الكورسات</a>') +
      "</div>" +
      '<div class="panel"><h2>آخر دروس شاهدتها</h2>' + recentLessonsHtml(user, 6) + "</div>" +
    "</div>" +
  "</div>";
}
function bindStudentDashboard(user) {
  const btn = $("#copyCodeBtn");
  if (btn) btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(user.code);
      toast("تم نسخ كود الطالب: " + user.code);
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents($("#studentCode"));
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
      toast("انسخ الكود المحدد الآن: " + user.code);
    }
  });
}

/* --- المدرس --- */
let editingCourseId = null;
let selectedCoverColor = COVER_COLORS[0];

function viewTeacherDashboard(user) {
  const myCourses = db.courses.filter(c => c.teacherId === user.id);
  const myLessons = db.lessons.filter(l => myCourses.some(c => c.id === l.courseId));
  const studentIds = new Set();
  let views = 0;
  myCourses.forEach(c => studentsOfCourse(c.id).forEach(s => {
    studentIds.add(s.id);
    views += (s.watched || []).filter(id => lessonsOf(c.id).some(l => l.id === id)).length;
  }));
  const editing = editingCourseId ? courseById(editingCourseId) : null;
  if (editing && editing.teacherId !== user.id) editingCourseId = null;
  const formCourse = editingCourseId ? courseById(editingCourseId) : null;
  if (formCourse) selectedCoverColor = formCourse.color;

  const subjectOptions = SUBJECTS.map(s =>
    '<option value="' + esc(s.name) + '"' + (formCourse && formCourse.subject === s.name ? " selected" : "") + ">" +
      esc(s.name) + "</option>").join("");
  const gradeOptions = GRADES.map(g =>
    '<option value="' + esc(g) + '"' + (formCourse && formCourse.grade === g ? " selected" : "") + ">" +
      esc(g) + "</option>").join("");
  const swatches = COVER_COLORS.map(color =>
    '<button type="button" class="color-swatch' + (color === selectedCoverColor ? " selected" : "") +
      '" data-color="' + esc(color) + '" style="background:' + esc(color) + '" aria-label="لون الغلاف ' + esc(color) + '"></button>').join("");
  const courseOptions = myCourses.map(c =>
    '<option value="' + c.id + '">' + esc(c.title) + "</option>").join("");

  const manageCourses = myCourses.length ? myCourses.map(course => {
    const lessons = lessonsOf(course.id);
    const students = studentsOfCourse(course.id);
    const courseViews = students.reduce((sum, s) =>
      sum + (s.watched || []).filter(id => lessons.some(l => l.id === id)).length, 0);
    const lessonRows = lessons.map(lesson =>
      "<tr><td>" + esc(lesson.title) + "</td><td>" + formatDuration(lesson.duration) + "</td>" +
      "<td>" + (lesson.free ? '<span class="badge badge-green">معاينة مجانية</span>' : '<span class="badge badge-gray">للمشتركين</span>') + "</td>" +
      '<td><button class="btn btn-danger btn-sm" type="button" data-delete-lesson="' + lesson.id + '">' +
        icon("trash-2") + "حذف</button></td></tr>").join("");
    return '<div class="manage-course">' +
      '<div class="manage-course-head">' +
        '<span class="my-course-cover" style="background:' + esc(course.color) + '">' + icon(subjectInfo(course.subject).icon) + "</span>" +
        '<div><b>' + esc(course.title) + "</b>" +
          '<div class="muted small">' + esc(course.subject) + " · " + esc(course.grade) + " · " + esc(course.price) +
            " جنيه · " + lessons.length + " درس · " + students.length + " طالب · " + courseViews + " مشاهدة</div></div>" +
        '<div class="manage-actions">' +
          '<a class="btn btn-ghost btn-sm" href="#/course/' + course.id + '">' + icon("eye") + "معاينة</a>" +
          '<button class="btn btn-outline btn-sm" type="button" data-edit-course="' + course.id + '">' + icon("pencil") + "تعديل</button>" +
          '<button class="btn btn-danger btn-sm" type="button" data-delete-course="' + course.id + '">' + icon("trash-2") + "حذف</button>" +
        "</div></div>" +
      (lessons.length
        ? '<div class="table-wrap" style="margin-top:14px"><table><thead><tr><th>الدرس</th><th>المدة</th><th>النوع</th><th></th></tr></thead><tbody>' +
            lessonRows + "</tbody></table></div>"
        : '<p class="muted small" style="margin:12px 0 0">لا توجد دروس في هذا الكورس بعد، أضف أول درس من نموذج «درس جديد».</p>') +
    "</div>";
  }).join("") : '<p class="muted">لم تنشر أي كورس بعد. أنشئ أول كورس من نموذج «كورس جديد».</p>';

  const subscriberRows = [];
  myCourses.forEach(course => {
    studentsOfCourse(course.id).forEach(student => {
      const lessons = lessonsOf(course.id);
      const watched = lessons.filter(l => (student.watched || []).includes(l.id)).length;
      const p = courseProgress(student, course.id);
      subscriberRows.push("<tr><td><b>" + esc(student.name) + "</b>" +
        '<div class="muted small" dir="ltr" style="text-align:right">' + esc(student.phone) + "</div></td>" +
        "<td>" + esc(course.title) + "</td><td>" + watched + " / " + lessons.length + "</td>" +
        "<td>" + p.percent + "%</td></tr>");
    });
  });

  return dashHead(user, user.subject || "") +
  '<div class="container dash-body">' +
    '<div class="stat-grid">' +
      statCard("book-open", myCourses.length, "كورس منشور") +
      statCard("play-square", myLessons.length, "درس") +
      statCard("users", studentIds.size, "طالب مشترك") +
      statCard("eye", views, "مشاهدة دروس") +
    "</div>" +

    '<div class="dash-grid">' +
      '<div class="panel" id="courseFormPanel"><h2>' + icon(formCourse ? "pencil" : "plus-circle") + " " +
          (formCourse ? "تعديل الكورس" : "كورس جديد") + "</h2>" +
        '<form id="courseForm"><div class="form-grid">' +
          '<div class="field full"><label for="courseTitle">عنوان الكورس</label>' +
            '<input id="courseTitle" required placeholder="مثال: رياضيات أولى ثانوي — الترم الأول" value="' +
              esc(formCourse ? formCourse.title : "") + '"></div>' +
          '<div class="field"><label for="courseSubject">المادة</label>' +
            '<select id="courseSubject" required>' + subjectOptions + "</select></div>" +
          '<div class="field"><label for="courseGrade">الصف الدراسي</label>' +
            '<select id="courseGrade" required>' + gradeOptions + "</select></div>" +
          '<div class="field"><label for="coursePrice">السعر (جنيه)</label>' +
            '<input id="coursePrice" type="number" min="0" step="1" required placeholder="250" value="' +
              esc(formCourse ? formCourse.price : "") + '"></div>' +
          '<div class="field"><label>لون الغلاف</label><div class="color-palette" id="colorPalette">' + swatches + "</div></div>" +
          '<div class="field full"><label for="courseDescription">وصف الكورس</label>' +
            '<textarea id="courseDescription" rows="3" placeholder="ماذا سيتعلم الطالب في هذا الكورس؟">' +
              esc(formCourse ? formCourse.description : "") + "</textarea></div>" +
        "</div>" +
        '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
          '<button class="btn" type="submit">' + (formCourse ? "حفظ التعديلات" : "نشر الكورس") + "</button>" +
          (formCourse ? '<button class="btn btn-ghost" type="button" id="cancelEditBtn">إلغاء التعديل</button>' : "") +
        "</div></form></div>" +

      '<div class="panel"><h2>' + icon("plus-circle") + " درس جديد</h2>" +
        (myCourses.length
          ? '<form id="lessonForm">' +
              '<div class="field"><label for="lessonCourse">الكورس</label>' +
                '<select id="lessonCourse" required>' + courseOptions + "</select></div>" +
              '<div class="field"><label for="lessonTitle">عنوان الدرس</label>' +
                '<input id="lessonTitle" required placeholder="مثال: معادلات المستقيم بمعلومية الميل"></div>' +
              '<div class="field"><label for="lessonUrl">رابط الفيديو (يوتيوب أو MP4)</label>' +
                '<input id="lessonUrl" type="url" dir="ltr" style="text-align:left" required placeholder="https://www.youtube.com/watch?v=..."></div>' +
              '<div class="form-grid">' +
                '<div class="field"><label for="lessonDuration">المدة (دقيقة)</label>' +
                  '<input id="lessonDuration" type="number" min="1" step="1" required placeholder="35"></div>' +
                '<div class="field" style="display:flex;align-items:end;padding-bottom:16px">' +
                  '<label class="check-row"><input type="checkbox" id="lessonFree"> معاينة مجانية</label></div>' +
              "</div>" +
              '<button class="btn" type="submit">إضافة الدرس</button></form>'
          : '<p class="muted">أنشئ كورسًا أولًا، ثم أضف دروسه من هنا.</p>') +
      "</div>" +
    "</div>" +

    '<div class="panel"><h2>كورساتي ودروسها</h2>' + manageCourses + "</div>" +

    '<div class="panel"><h2>المشتركون والمشاهدات</h2>' +
      (subscriberRows.length
        ? '<div class="table-wrap"><table><thead><tr><th>الطالب</th><th>الكورس</th><th>دروس شاهدها</th><th>التقدم</th></tr></thead><tbody>' +
            subscriberRows.join("") + "</tbody></table></div>"
        : '<p class="muted">لا يوجد مشتركون في كورساتك بعد.</p>') +
    "</div>" +
  "</div>";
}

function bindTeacherDashboard(user) {
  $$("#colorPalette .color-swatch").forEach(btn => btn.addEventListener("click", () => {
    selectedCoverColor = btn.dataset.color;
    $$("#colorPalette .color-swatch").forEach(b => b.classList.toggle("selected", b === btn));
  }));

  const courseForm = $("#courseForm");
  if (courseForm) courseForm.addEventListener("submit", e => {
    e.preventDefault();
    const data = {
      title: $("#courseTitle").value.trim(),
      subject: $("#courseSubject").value,
      grade: $("#courseGrade").value,
      price: Math.max(0, Number($("#coursePrice").value) || 0),
      description: $("#courseDescription").value.trim(),
      color: selectedCoverColor
    };
    if (!data.title) { toast("اكتب عنوان الكورس"); return; }
    if (editingCourseId) {
      const course = courseById(editingCourseId);
      if (course && course.teacherId === user.id) Object.assign(course, data);
      editingCourseId = null;
      toast("تم حفظ تعديلات الكورس");
    } else {
      db.courses.push(Object.assign({ id: nextId(db.courses), teacherId: user.id }, data));
      toast("تم نشر الكورس «" + data.title + "»");
    }
    saveDb();
    render();
  });
  const cancelBtn = $("#cancelEditBtn");
  if (cancelBtn) cancelBtn.addEventListener("click", () => { editingCourseId = null; render(); });

  const lessonForm = $("#lessonForm");
  if (lessonForm) lessonForm.addEventListener("submit", e => {
    e.preventDefault();
    const courseId = Number($("#lessonCourse").value);
    const course = courseById(courseId);
    if (!course || course.teacherId !== user.id) { toast("اختر كورسًا من كورساتك"); return; }
    const title = $("#lessonTitle").value.trim();
    const url = $("#lessonUrl").value.trim();
    const duration = Math.max(1, Number($("#lessonDuration").value) || 0);
    if (!title || !url) { toast("اكتب عنوان الدرس ورابط الفيديو"); return; }
    if (!youtubeId(url) && !isMp4(url)) {
      toast("الرابط يجب أن يكون فيديو يوتيوب أو ملف MP4 مباشر");
      return;
    }
    db.lessons.push({
      id: nextId(db.lessons), courseId, title, url, duration,
      free: $("#lessonFree").checked
    });
    saveDb();
    toast("تمت إضافة الدرس «" + title + "»");
    render();
  });

  $$("[data-edit-course]").forEach(btn => btn.addEventListener("click", () => {
    editingCourseId = Number(btn.dataset.editCourse);
    render();
    const panel = $("#courseFormPanel");
    if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  $$("[data-delete-course]").forEach(btn => btn.addEventListener("click", () => {
    const course = courseById(btn.dataset.deleteCourse);
    if (!course || course.teacherId !== user.id) return;
    if (!confirm("حذف كورس «" + course.title + "» وكل دروسه؟ سيختفي من حسابات الطلاب المشتركين.")) return;
    const lessonIds = lessonsOf(course.id).map(l => l.id);
    db.courses = db.courses.filter(c => c.id !== course.id);
    db.lessons = db.lessons.filter(l => l.courseId !== course.id);
    db.users.forEach(u => {
      if (u.role !== "student") return;
      u.subscriptions = (u.subscriptions || []).filter(id => id !== course.id);
      u.watched = (u.watched || []).filter(id => !lessonIds.includes(id));
      u.completed = (u.completed || []).filter(id => !lessonIds.includes(id));
      u.watchLog = (u.watchLog || []).filter(w => !lessonIds.includes(w.lessonId));
    });
    if (editingCourseId === course.id) editingCourseId = null;
    saveDb();
    toast("تم حذف الكورس");
    render();
  }));
  $$("[data-delete-lesson]").forEach(btn => btn.addEventListener("click", () => {
    const lesson = db.lessons.find(l => l.id === Number(btn.dataset.deleteLesson));
    if (!lesson) return;
    const course = courseById(lesson.courseId);
    if (!course || course.teacherId !== user.id) return;
    if (!confirm("حذف درس «" + lesson.title + "»؟")) return;
    db.lessons = db.lessons.filter(l => l.id !== lesson.id);
    db.users.forEach(u => {
      if (u.role !== "student") return;
      u.watched = (u.watched || []).filter(id => id !== lesson.id);
      u.completed = (u.completed || []).filter(id => id !== lesson.id);
      u.watchLog = (u.watchLog || []).filter(w => w.lessonId !== lesson.id);
    });
    saveDb();
    toast("تم حذف الدرس");
    render();
  }));
}

/* --- ولي الأمر --- */
function viewParentDashboard(user) {
  const children = (user.children || []).map(userById).filter(Boolean);
  const childCards = children.map(child => {
    const childCourses = (child.subscriptions || []).map(courseById).filter(Boolean);
    const watchedCount = (child.watched || []).length;
    const completedCount = (child.completed || []).length;
    const totalLessons = childCourses.reduce((s, c) => s + lessonsOf(c.id).length, 0);
    const overall = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
    const log = (child.watchLog || []).slice().sort((a, b) => new Date(b.at) - new Date(a.at));
    const lastActivity = log.length ? formatDateTime(log[0].at) : "لا يوجد نشاط بعد";
    const watchedLessons = log.map(entry => {
      const lesson = db.lessons.find(l => l.id === entry.lessonId);
      if (!lesson) return "";
      const course = courseById(lesson.courseId);
      const done = (child.completed || []).includes(lesson.id);
      return '<div class="recent-item">' + icon(done ? "check-circle-2" : "eye") +
        '<div style="flex:1;min-width:0"><b>' + esc(lesson.title) + "</b>" +
        '<div class="muted small">' + esc(course ? course.title : "") + " · شاهدها " + formatDateTime(entry.at) +
        (done ? " · أنجزها" : "") + "</div></div></div>";
    }).join("");

    return '<div class="child-card">' +
      '<div class="child-head">' + avatarHtml(child, "avatar-lg") +
        "<div><h3>" + esc(child.name) + "</h3>" +
        '<span class="muted small">' + esc(child.grade || "") + " · كود الطالب: " +
          '<b dir="ltr">' + esc(child.code) + "</b></span></div>" +
        '<span class="spacer"></span>' +
        '<button class="btn btn-danger btn-sm" type="button" data-unlink="' + esc(child.id) + '">' +
          icon("unlink") + "إلغاء الربط</button></div>" +
      '<div class="stat-grid" style="margin:18px 0">' +
        statCard("book-open", childCourses.length, "كورس مشترك فيه") +
        statCard("eye", watchedCount, "درس شاهده") +
        statCard("check-circle-2", completedCount, "درس أنجزه") +
        statCard("trending-up", overall + "%", "التقدم العام") +
      "</div>" +
      '<p class="muted">' + icon("activity") + " آخر نشاط: <b>" + esc(lastActivity) + "</b></p>" +
      "<h3>كورساته وتقدمه</h3>" +
      (childCourses.length ? childCourses.map(c => myCourseRow(child, c)).join("")
        : '<p class="muted">لم يشترك في أي كورس بعد.</p>') +
      '<h3 style="margin-top:22px">الدروس التي شاهدها</h3>' +
      (watchedLessons || '<p class="muted">لم يشاهد أي درس بعد.</p>') +
    "</div>";
  }).join("");

  return dashHead(user, "متابعة تقدم أبنائك") +
  '<div class="container dash-body">' +
    '<div class="panel"><h2>' + icon("link") + " ربط طالب جديد</h2>" +
      '<p class="muted">اكتب كود الطالب الذي يظهر في حساب ابنك (يبدأ بـSTU-) لربطه بحسابك ومتابعة كورساته وتقدمه. يمكنك ربط أكثر من طالب.</p>' +
      '<form class="inline-form" id="linkChildForm">' +
        '<input id="childCodeInput" type="text" placeholder="STU-XXXXXX-XXXXXX" required aria-label="كود الطالب">' +
        '<button class="btn" type="submit">ربط الطالب</button></form>' +
      '<div class="form-error" id="linkError" hidden style="margin-top:14px"></div>' +
    "</div>" +
    (children.length ? childCards
      : '<div class="empty-state">' + icon("users") + "<h3>لا يوجد طالب مرتبط بعد</h3>" +
          "<p>اربط حساب ابنك بكود الطالب الخاص به لتظهر كورساته وتقدمه هنا.</p></div>") +
  "</div>";
}
function bindParentDashboard(user) {
  $("#linkChildForm").addEventListener("submit", e => {
    e.preventDefault();
    const code = $("#childCodeInput").value.trim().toUpperCase();
    const error = $("#linkError");
    const child = db.users.find(u => u.role === "student" && u.code === code);
    if (!child) {
      error.textContent = "كود الطالب غير صحيح، تأكد من الكود كما يظهر في حساب الطالب.";
      error.hidden = false;
      return;
    }
    user.children = user.children || [];
    if (user.children.includes(child.id)) {
      error.textContent = "هذا الطالب مرتبط بحسابك بالفعل.";
      error.hidden = false;
      return;
    }
    user.children.push(child.id);
    saveDb();
    toast("تم ربط " + child.name + " بحسابك");
    render();
  });
  $$("[data-unlink]").forEach(btn => btn.addEventListener("click", () => {
    const child = userById(btn.dataset.unlink);
    if (!confirm("إلغاء ربط " + (child ? child.name : "هذا الطالب") + " بحسابك؟")) return;
    user.children = (user.children || []).filter(id => id !== btn.dataset.unlink);
    saveDb();
    toast("تم إلغاء الربط");
    render();
  }));
}

function viewDashboard() {
  const user = currentUser();
  if (!user) return null;
  if (user.role === "teacher") return viewTeacherDashboard(user);
  if (user.role === "parent") return viewParentDashboard(user);
  return viewStudentDashboard(user);
}
function bindDashboard() {
  const user = currentUser();
  if (!user) return;
  if (user.role === "teacher") bindTeacherDashboard(user);
  else if (user.role === "parent") bindParentDashboard(user);
  else bindStudentDashboard(user);
}

/* ---------- المواد ---------- */
function viewSubjects() {
  const tiles = SUBJECTS.map(s => {
    const courses = db.courses.filter(c => c.subject === s.name);
    const lessons = courses.reduce((sum, c) => sum + lessonsOf(c.id).length, 0);
    return '<a class="subject-tile" href="#/courses?subject=' + encodeURIComponent(s.name) + '">' +
      '<span class="subject-icon" style="background:' + esc(s.color) + '">' + icon(s.icon) + "</span>" +
      "<b>" + esc(s.name) + "</b><span>" + courses.length + (courses.length === 1 ? " كورس" : " كورسات") +
      " · " + lessons + " درس</span></a>";
  }).join("");
  return '<section class="page-head"><div class="container">' +
    "<h1>المواد</h1><p>اختر المادة لتصفح كورساتها المتاحة للثانوية العامة.</p></div></section>" +
    '<section class="section"><div class="container"><div class="subject-grid">' + tiles + "</div></div></section>";
}

/* ---------- التوجيه ---------- */
function parseRoute() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  return { parts: path.split("/").filter(Boolean), params: new URLSearchParams(query || "") };
}

function render() {
  const { parts, params } = parseRoute();
  const app = $("#app");
  let html = "";
  let activeNav = "";
  let bind = null;
  let title = "منصة الكورسات — منصة تعليمية للثانوية العامة";

  /* قبل تسجيل الدخول: أول صفحة هي الدخول واختيار الحساب بس.
     الكورسات والمدرسون والبحث والفوتر يظهروا بعد الدخول. */
  if (!currentUser() && parts[0] !== "login" && parts[0] !== "register") {
    if (location.hash !== "#/login") { location.hash = "#/login"; return; }
    parts[0] = "login";
  }

  if (parts.length === 0) {
    html = viewHome(); activeNav = "home"; bind = bindHome;
  } else if (parts[0] === "courses") {
    html = viewCatalog(params); activeNav = "courses";
    bind = () => bindCatalog(params);
    title = "الكورسات — منصة الكورسات";
  } else if (parts[0] === "subjects") {
    html = viewSubjects(); activeNav = "subjects";
    title = "المواد — منصة الكورسات";
  } else if (parts[0] === "teachers") {
    html = viewTeachers(); activeNav = "teachers";
    title = "المدرسون — منصة الكورسات";
  } else if (parts[0] === "course" && parts[1]) {
    const lessonId = parts[2] === "lesson" ? parts[3] : null;
    html = viewCourse(parts[1], lessonId); activeNav = "courses";
    bind = () => bindCourse(parts[1], lessonId);
    const course = courseById(parts[1]);
    if (course) title = course.title + " — منصة الكورسات";
  } else if (parts[0] === "login") {
    if (currentUser()) { location.hash = "#/dashboard"; return; }
    html = viewLogin(params); bind = () => bindLogin(params);
    title = "تسجيل الدخول — منصة الكورسات";
  } else if (parts[0] === "register") {
    if (currentUser()) { location.hash = "#/dashboard"; return; }
    html = viewRegister(params); bind = () => bindRegister(params);
    title = "إنشاء حساب — منصة الكورسات";
  } else if (parts[0] === "dashboard") {
    if (!currentUser()) { location.hash = "#/login"; return; }
    html = viewDashboard(); bind = bindDashboard;
    title = "لوحة التحكم — منصة الكورسات";
  } else {
    html = '<section class="section"><div class="container"><div class="empty-state">' +
      icon("compass") + "<h3>الصفحة غير موجودة</h3><p>تأكد من الرابط أو ارجع للرئيسية.</p>" +
      '<a class="btn" href="#/">الرئيسية</a></div></div></section>';
  }

  document.title = title;
  app.innerHTML = html;
  renderHeader(activeNav);
  if (bind) bind();
  refreshIcons();
  window.scrollTo(0, 0);
}

$("#headerSearch").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#headerSearchInput").value.trim();
  location.hash = "#/courses" + (q ? "?q=" + encodeURIComponent(q) : "");
  if (parseRoute().parts[0] === "courses") render();
});

window.addEventListener("hashchange", render);
render();
