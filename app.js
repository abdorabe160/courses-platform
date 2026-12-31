"use strict";
/* منصة كورسات الطلاب — نسخة ثابتة تجريبية، البيانات في localStorage */
const DB_KEY = "courses-platform-v1";
const SUBJECTS = [
  { name: "رياضيات", icon: "∑", color: "#2563eb" },
  { name: "لغة عربية", icon: "ض", color: "#0f6b4f" },
  { name: "لغة إنجليزية", icon: "A", color: "#7c3aed" },
  { name: "فيزياء", icon: "⚛", color: "#b45309" },
  { name: "كيمياء", icon: "⚗", color: "#0e7490" },
  { name: "أحياء", icon: "❀", color: "#15803d" },
];
const GRADES = ["الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي", "الصف الثالث الإعدادي"];

function seed() {
  const teachers = [
    { id: "t1", role: "teacher", name: "أ. محمود الشاذلي", email: "teacher@demo.local", pass: "demo", bio: "مدرس رياضيات بخبرة 12 سنة في الثانوية العامة." },
    { id: "t2", role: "teacher", name: "أ. سارة عبد الرحمن", email: "sara@demo.local", pass: "demo", bio: "مدرسة لغة إنجليزية، متخصصة في التأسيس والجرامر." },
    { id: "t3", role: "teacher", name: "أ. كريم ناصر", email: "karim@demo.local", pass: "demo", bio: "مدرس فيزياء وكيمياء للمرحلة الثانوية." },
    { id: "t4", role: "teacher", name: "أ. هبة مصطفى", email: "heba@demo.local", pass: "demo", bio: "مدرسة لغة عربية وأحياء." },
  ];
  const courses = [
    { id: "c1", teacherId: "t1", title: "رياضيات الصف الثالث الثانوي — تفاضل وتكامل", subject: "رياضيات", grade: "الصف الثالث الثانوي", price: 350, desc: "شرح كامل للتفاضل والتكامل مع تدريبات على نظام الامتحان الحديث ومراجعات دورية.", lessons: [
      { id: "l1", title: "مقدمة: النهايات وفكرة الاشتقاق", mins: 32, yt: "" },
      { id: "l2", title: "قواعد الاشتقاق وتطبيقاتها", mins: 45, yt: "" },
      { id: "l3", title: "التكامل غير المحدد وطرق التعويض", mins: 50, yt: "" },
    ]},
    { id: "c2", teacherId: "t1", title: "جبر وهندسة فراغية — الصف الثاني الثانوي", subject: "رياضيات", grade: "الصف الثاني الثانوي", price: 250, desc: "تأسيس قوي في الجبر والهندسة الفراغية خطوة بخطوة مع واجبات بعد كل درس.", lessons: [
      { id: "l4", title: "المصفوفات والمحددات", mins: 40, yt: "" },
      { id: "l5", title: "الهندسة الفراغية: المستقيم والمستوى", mins: 38, yt: "" },
    ]},
    { id: "c3", teacherId: "t2", title: "إنجليزي الصف الثالث الثانوي — جرامر وقطع فهم", subject: "لغة إنجليزية", grade: "الصف الثالث الثانوي", price: 300, desc: "جرامر المنهج كاملًا بخرائط ذهنية، وتدريب مكثف على قطع الفهم والترجمة.", lessons: [
      { id: "l6", title: "Passive Voice — المبني للمجهول", mins: 35, yt: "" },
      { id: "l7", title: "ازاي تحل قطعة الفهم في 10 دقايق", mins: 28, yt: "" },
    ]},
    { id: "c4", teacherId: "t3", title: "فيزياء الصف الثالث الثانوي — كهربية حديثة", subject: "فيزياء", grade: "الصف الثالث الثانوي", price: 320, desc: "التيار الكهربي وقانونا كيرشوف والكهربية الحديثة بتجارب مبسطة وأسئلة امتحانات.", lessons: [
      { id: "l8", title: "قانون أوم للدوائر المغلقة", mins: 42, yt: "" },
      { id: "l9", title: "قانونا كيرشوف وحل الدوائر المعقدة", mins: 47, yt: "" },
    ]},
    { id: "c5", teacherId: "t4", title: "نحو الصف الأول الثانوي من الصفر", subject: "لغة عربية", grade: "الصف الأول الثانوي", price: 200, desc: "تأسيس النحو من أول الجملة الاسمية لحد الإعراب الكامل بأمثلة من الامتحانات.", lessons: [
      { id: "l10", title: "الجملة الاسمية ونواسخها", mins: 30, yt: "" },
    ]},
    { id: "c6", teacherId: "t4", title: "أحياء الصف الثاني الثانوي — الخلية والوراثة", subject: "أحياء", grade: "الصف الثاني الثانوي", price: 220, desc: "شرح الخلية والانقسام والوراثة برسومات توضيحية وملخصات لكل فصل.", lessons: [
      { id: "l11", title: "تركيب الخلية ووظائف العضيات", mins: 36, yt: "" },
    ]},
  ];
  const users = [
    ...teachers,
    { id: "s1", role: "student", name: "يوسف أحمد", email: "student@demo.local", pass: "demo", code: "STU-DEMO7K-9Q2XW4", grade: "الصف الثالث الثانوي" },
    { id: "s2", role: "student", name: "مريم خالد", email: "mariam@demo.local", pass: "demo", code: "STU-MARYAM-8K3PZ1", grade: "الصف الثاني الثانوي" },
    { id: "p1", role: "parent", name: "أحمد محمد (ولي أمر)", email: "parent@demo.local", pass: "demo", childId: "s1" },
  ];
  return {
    users, courses,
    enrollments: [ { studentId: "s1", courseId: "c1", at: "2026-12-20" }, { studentId: "s1", courseId: "c3", at: "2026-12-22" }, { studentId: "s2", courseId: "c2", at: "2026-12-21" } ],
    progress: [ { studentId: "s1", lessonId: "l1", done: true, at: "2026-12-28" }, { studentId: "s1", lessonId: "l2", done: true, at: "2026-12-29" }, { studentId: "s1", lessonId: "l6", done: true, at: "2026-12-30" } ],
    session: null,
  };
}
function load() {
  try { const raw = localStorage.getItem(DB_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  const db = seed(); save(db); return db;
}
function save(db) { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} }
let db = load();
const $ = (s, el) => (el || document).querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const me = () => db.users.find((u) => u.id === db.session) || null;
const teacherOf = (c) => db.users.find((u) => u.id === c.teacherId);
const subjectOf = (name) => SUBJECTS.find((s) => s.name === name) || { icon: "📚", color: "#0f6b4f" };
const enrolled = (sid, cid) => db.enrollments.some((e) => e.studentId === sid && e.courseId === cid);
const lessonDone = (sid, lid) => db.progress.some((p) => p.studentId === sid && p.lessonId === lid && p.done);
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.hidden = false; setTimeout(() => (t.hidden = true), 2600); }
function uid(p) { return p + Math.random().toString(36).slice(2, 9); }
function studentCode() { const r = () => Math.random().toString(36).slice(2, 6).toUpperCase(); return "STU-" + r() + "-" + r(); }
function ytId(url) { const m = String(url || "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/); return m ? m[1] : ""; }

function courseCard(c) {
  const s = subjectOf(c.subject), t = teacherOf(c);
  return `<article class="card">
    <div class="cover" style="background:${s.color}">${s.icon}</div>
    <div class="card-body">
      <div class="badges"><span class="badge">${esc(c.subject)}</span><span class="badge grey">${esc(c.grade)}</span></div>
      <h3><a href="#/course/${c.id}">${esc(c.title)}</a></h3>
      <div class="meta">${esc(t ? t.name : "")} · ${c.lessons.length} درس</div>
      <div class="price-row"><span class="price">${c.price} <small>جنيه</small></span>
      <a class="btn small" href="#/course/${c.id}">عرض الكورس</a></div>
    </div></article>`;
}

function renderHeader() {
  const u = me(), box = $("#headerActions");
  if (!u) { box.innerHTML = `<a class="btn ghost small" href="#/auth">دخول</a><a class="btn small" href="#/auth">سجّل مجانًا</a>`; return; }
  const dash = u.role === "teacher" ? "#/teacher" : u.role === "parent" ? "#/parent" : "#/student";
  box.innerHTML = `<a class="btn ghost small" href="${dash}">لوحتي</a>
    <span class="meta">${esc(u.name)}</span>
    <button class="btn small danger" id="logoutBtn">خروج</button>`;
  $("#logoutBtn").onclick = () => { db.session = null; save(db); location.hash = "#/"; render(); };
}

function viewHome() {
  const totalLessons = db.courses.reduce((a, c) => a + c.lessons.length, 0);
  const teachers = db.users.filter((u) => u.role === "teacher");
  return `
  <section class="hero">
    <h1>اتعلم من أفضل المدرسين، وتابع تقدمك درس بدرس</h1>
    <p>كورسات منظمة للمرحلة الثانوية والإعدادية، ولوحة متابعة لولي الأمر يشوف منها ابنه اشترك في إيه وشاف إيه.</p>
    <form class="hero-search" id="heroSearch"><input id="heroSearchInput" placeholder="دوّر على مادة أو كورس…"><button>ابحث</button></form>
  </section>
  <div class="stats">
    <div class="stat"><b>${db.courses.length}</b><span>كورس متاح</span></div>
    <div class="stat"><b>${teachers.length}</b><span>مدرس</span></div>
    <div class="stat"><b>${totalLessons}</b><span>درس فيديو</span></div>
    <div class="stat"><b>3</b><span>أدوار: طالب ومدرس وولي أمر</span></div>
  </div>
  <section class="block"><h2>تصفح حسب المادة</h2><p class="sub">اختار المادة وشوف كورساتها</p>
    <div class="subjects">${SUBJECTS.map((s) => {
      const n = db.courses.filter((c) => c.subject === s.name).length;
      return `<button class="subject" data-subject="${esc(s.name)}"><span class="ic" style="color:${s.color}">${s.icon}</span>${esc(s.name)}<small>${n} كورس</small></button>`;
    }).join("")}</div>
  </section>
  <section class="block"><h2>أحدث الكورسات</h2><p class="sub">ابدأ الاشتراك في دقيقة، والدروس متاحة فورًا</p>
    <div class="grid">${db.courses.map(courseCard).join("")}</div>
  </section>
  <section class="block"><h2>المدرسون</h2><p class="sub">كل مدرس له لوحته الخاصة وكورساته</p>
    <div class="grid">${teachers.map((t) => `<article class="card"><div class="card-body">
      <div class="teacher-head"><div class="avatar">${esc(t.name.replace("أ. ", "").charAt(0))}</div>
      <div><h3 style="margin:0">${esc(t.name)}</h3><div class="meta">${db.courses.filter((c) => c.teacherId === t.id).length} كورس</div></div></div>
      <p class="meta">${esc(t.bio || "")}</p></div></article>`).join("")}</div>
  </section>`;
}

let catalogState = { q: "", subjects: new Set(), grades: new Set() };
function viewCatalog() {
  const list = db.courses.filter((c) =>
    (!catalogState.q || (c.title + c.subject).includes(catalogState.q)) &&
    (!catalogState.subjects.size || catalogState.subjects.has(c.subject)) &&
    (!catalogState.grades.size || catalogState.grades.has(c.grade)));
  return `<div class="page-head"><h1>كل الكورسات</h1><p>${list.length} كورس مطابق</p></div>
  <div class="catalog">
    <aside class="filters">
      <h3>المادة</h3>
      ${SUBJECTS.map((s) => `<label><input type="checkbox" data-f="subject" value="${esc(s.name)}" ${catalogState.subjects.has(s.name) ? "checked" : ""}> ${esc(s.name)}</label>`).join("")}
      <hr><h3>الصف الدراسي</h3>
      ${GRADES.map((g) => `<label><input type="checkbox" data-f="grade" value="${esc(g)}" ${catalogState.grades.has(g) ? "checked" : ""}> ${esc(g)}</label>`).join("")}
    </aside>
    <div>${list.length ? `<div class="grid">${list.map(courseCard).join("")}</div>` : `<div class="empty">لا توجد كورسات مطابقة للفلاتر دي.</div>`}</div>
  </div>`;
}

function viewCourse(id) {
  const c = db.courses.find((x) => x.id === id);
  if (!c) return `<div class="empty" style="margin:30px 0">الكورس ده مش موجود.</div>`;
  const u = me(), t = teacherOf(c), s = subjectOf(c.subject);
  const isEnrolled = u && u.role === "student" && enrolled(u.id, c.id);
  const doneCount = u && u.role === "student" ? c.lessons.filter((l) => lessonDone(u.id, l.id)).length : 0;
  return `<div class="page-head">
      <div class="badges"><span class="badge">${esc(c.subject)}</span><span class="badge grey">${esc(c.grade)}</span></div>
      <h1>${esc(c.title)}</h1><p>${esc(c.desc)}</p>
      <p class="meta">المدرس: ${esc(t ? t.name : "")} · ${c.lessons.length} درس</p>
    </div>
    <div class="course-layout">
      <div class="panel"><h2>دروس الكورس</h2>
        ${c.lessons.map((l, i) => `<div class="lesson"><span class="n">${i + 1}</span>
          <div class="grow"><b>${esc(l.title)}</b><div class="meta">${l.mins || ""} ${l.mins ? "دقيقة" : ""}</div></div>
          ${u && u.role === "student" && lessonDone(u.id, l.id) ? `<span class="done">✓ تمت مشاهدته</span>` : ""}
          ${isEnrolled ? `<a class="btn small" href="#/watch/${c.id}/${l.id}">شاهد</a>` : ""}
        </div>`).join("") || `<p class="meta">لسه مفيش دروس في الكورس ده.</p>`}
      </div>
      <aside class="panel enroll-card">
        <div class="cover" style="background:${s.color};border-radius:8px;height:110px;margin-bottom:12px">${s.icon}</div>
        <div class="price" style="font-size:1.5rem">${c.price} <small>جنيه</small></div>
        ${isEnrolled ? `<p class="meta">أنت مشترك في الكورس ده. تقدمك: ${doneCount} من ${c.lessons.length} درس</p>
          <div class="progress"><i style="width:${c.lessons.length ? Math.round(doneCount / c.lessons.length * 100) : 0}%"></i></div>`
        : u && u.role === "student" ? `<button class="btn" id="enrollBtn" style="width:100%">اشترك الآن</button><p class="meta">الاشتراك بيتفعل فورًا في النسخة التجريبية من غير دفع.</p>`
        : `<a class="btn" href="#/auth?role=student" style="width:100%">سجّل كطالب واشترك</a>`}
      </aside>
    </div>`;
}

function viewWatch(courseId, lessonId) {
  const u = me();
  if (!u || u.role !== "student") return `<div class="empty" style="margin:30px 0">لازم تسجل دخول كطالب عشان تتفرج. <a href="#/auth?role=student">دخول</a></div>`;
  const c = db.courses.find((x) => x.id === courseId);
  const l = c && c.lessons.find((x) => x.id === lessonId);
  if (!c || !l) return `<div class="empty" style="margin:30px 0">الدرس ده مش موجود.</div>`;
  if (!enrolled(u.id, c.id)) return `<div class="empty" style="margin:30px 0">أنت مش مشترك في الكورس ده. <a href="#/course/${c.id}">اشترك من صفحة الكورس</a></div>`;
  const vid = ytId(l.yt);
  return `<div class="page-head"><p class="meta"><a href="#/course/${c.id}">${esc(c.title)}</a></p><h1>${esc(l.title)}</h1></div>
  <div style="margin:16px 0 40px">
    <div class="player">${vid ? `<iframe src="https://www.youtube-nocookie.com/embed/${vid}" allowfullscreen title="${esc(l.title)}"></iframe>`
      : `<div><div style="font-size:2.4rem">▶</div><p>مشغل فيديو تجريبي — الدرس ده من البيانات الوهمية.<br>المدرس يقدر يضيف لينك يوتيوب حقيقي من لوحته وهيظهر هنا.</p></div>`}</div>
    ${lessonDone(u.id, l.id) ? `<p class="done" style="color:var(--brand);font-weight:700">✓ سجلنا إنك شفت الدرس ده، وولي أمرك يقدر يشوفه في لوحته.</p>`
      : `<button class="btn" id="markDone">أنهيت مشاهدة الدرس</button>`}
  </div>`;
}

function viewAuth(params) {
  let role = params.get("role") || "student";
  if (!["student", "teacher", "parent"].includes(role)) role = "student";
  return `<div class="form">
    <h1>أهلًا بيك في المنصة</h1><p class="sub">سجّل حساب جديد أو ادخل بحسابك، أو جرّب حساب تجريبي بضغطة واحدة.</p>
    <div class="roles" id="roleTabs">
      ${[["student", "طالب"], ["teacher", "مدرس"], ["parent", "ولي أمر"]].map(([r, label]) =>
        `<button type="button" data-role="${r}" class="${r === role ? "on" : ""}">${label}</button>`).join("")}
    </div>
    <form id="authForm">
      <div class="field" id="nameField"><label>الاسم</label><input id="fName" placeholder="اسمك بالكامل"></div>
      <div class="field"><label>البريد الإلكتروني</label><input id="fEmail" type="email" required placeholder="name@example.com"></div>
      <div class="field"><label>كلمة المرور</label><input id="fPass" type="password" required placeholder="••••••••"></div>
      <div class="field" id="gradeField"><label>الصف الدراسي</label>
        <select id="fGrade">${GRADES.map((g) => `<option>${g}</option>`).join("")}</select></div>
      <div class="field" id="childField" hidden><label>كود الطالب (Student ID) لابنك</label>
        <input id="fChildCode" placeholder="STU-XXXX-XXXX" style="direction:ltr;text-align:left">
        <div class="meta">الكود بيظهر في لوحة الطالب، وبيه تقدر تتابع اشتراكاته ودروسه.</div></div>
      <button class="btn" style="width:100%" id="authSubmit">إنشاء حساب والدخول</button>
      <p class="meta" style="text-align:center;margin-top:10px">عندك حساب؟ املأ الإيميل وكلمة المرور وسيب الاسم فاضي وهنسجلك دخول.</p>
    </form>
    <div class="demo-box"><b>حسابات تجريبية جاهزة:</b>
      <div class="row">
        <button class="btn small ghost" data-demo="student@demo.local">دخول كطالب</button>
        <button class="btn small ghost" data-demo="teacher@demo.local">دخول كمدرس</button>
        <button class="btn small ghost" data-demo="parent@demo.local">دخول كولي أمر</button>
      </div>
      <div class="meta" style="margin-top:6px">كود الطالب التجريبي: <code style="direction:ltr">STU-DEMO7K-9Q2XW4</code></div>
    </div>
  </div>`;
}

function progressOf(studentId, course) {
  const done = course.lessons.filter((l) => lessonDone(studentId, l.id)).length;
  return { done, total: course.lessons.length, pct: course.lessons.length ? Math.round(done / course.lessons.length * 100) : 0 };
}

function viewStudent() {
  const u = me();
  if (!u || u.role !== "student") return needLogin("student");
  const mine = db.enrollments.filter((e) => e.studentId === u.id)
    .map((e) => db.courses.find((c) => c.id === e.courseId)).filter(Boolean);
  return `<div class="page-head"><h1>لوحة الطالب</h1><p>أهلًا ${esc(u.name)} · ${esc(u.grade || "")}</p></div>
  <div class="code-box"><div class="meta">كودك كطالب (Student ID) — اديه لولي أمرك عشان يتابعك</div>
    <code>${esc(u.code)}</code><br><button class="btn small ghost" id="copyCode">نسخ الكود</button></div>
  <section class="block"><h2>كورساتي</h2>
  ${mine.length ? `<div class="dash-grid">${mine.map((c) => { const p = progressOf(u.id, c); return `
    <article class="card"><div class="card-body">
      <div class="badges"><span class="badge">${esc(c.subject)}</span></div>
      <h3><a href="#/course/${c.id}">${esc(c.title)}</a></h3>
      <div class="meta">أنجزت ${p.done} من ${p.total} درس (${p.pct}%)</div>
      <div class="progress"><i style="width:${p.pct}%"></i></div>
      <div class="price-row"><span></span><a class="btn small" href="#/course/${c.id}">كمّل مذاكرة</a></div>
    </div></article>`; }).join("")}</div>`
  : `<div class="empty">لسه مش مشترك في أي كورس. <a href="#/courses">تصفح الكورسات</a></div>`}
  </section>`;
}

function viewTeacher() {
  const u = me();
  if (!u || u.role !== "teacher") return needLogin("teacher");
  const mine = db.courses.filter((c) => c.teacherId === u.id);
  const studentIds = new Set(db.enrollments.filter((e) => mine.some((c) => c.id === e.courseId)).map((e) => e.studentId));
  return `<div class="page-head"><h1>لوحة المدرس</h1><p>أهلًا ${esc(u.name)} — كورساتك ودروسك وطلابك</p></div>
  <div class="kpis">
    <div class="stat"><b>${mine.length}</b><span>كورس</span></div>
    <div class="stat"><b>${mine.reduce((a, c) => a + c.lessons.length, 0)}</b><span>درس منشور</span></div>
    <div class="stat"><b>${studentIds.size}</b><span>طالب مشترك</span></div>
  </div>
  <section class="block"><h2>كورساتي</h2>
  ${mine.length ? mine.map((c) => {
    const subs = db.enrollments.filter((e) => e.courseId === c.id);
    return `<div class="panel" style="margin-bottom:14px">
      <h3>${esc(c.title)} <span class="badge">${esc(c.subject)}</span> <span class="badge grey">${esc(c.grade)}</span></h3>
      <p class="meta">${c.lessons.length} درس · ${subs.length} طالب مشترك · ${c.price} جنيه</p>
      ${c.lessons.map((l, i) => `<div class="lesson"><span class="n">${i + 1}</span><div class="grow"><b>${esc(l.title)}</b>
        <div class="meta">${db.progress.filter((p) => p.lessonId === l.id && p.done).length} طالب شافه</div></div></div>`).join("")}
      <form class="add-lesson" data-course="${c.id}" style="margin-top:12px">
        <div class="field"><label>درس جديد: العنوان</label><input name="title" required placeholder="عنوان الدرس"></div>
        <div class="field"><label>لينك يوتيوب (اختياري)</label><input name="yt" placeholder="https://www.youtube.com/watch?v=…" style="direction:ltr;text-align:left"></div>
        <button class="btn small">انشر الدرس</button>
      </form>
    </div>`;
  }).join("") : `<div class="empty">لسه ما عملتش كورسات. اعمل أول كورس من تحت.</div>`}
  </section>
  <section class="block"><div class="panel"><h2>إنشاء كورس جديد</h2>
    <form id="newCourse">
      <div class="field"><label>عنوان الكورس</label><input name="title" required></div>
      <div class="field"><label>المادة</label><select name="subject">${SUBJECTS.map((s) => `<option>${s.name}</option>`).join("")}</select></div>
      <div class="field"><label>الصف الدراسي</label><select name="grade">${GRADES.map((g) => `<option>${g}</option>`).join("")}</select></div>
      <div class="field"><label>السعر بالجنيه</label><input name="price" type="number" min="0" value="200" required></div>
      <div class="field"><label>وصف الكورس</label><textarea name="desc" rows="3"></textarea></div>
      <button class="btn">انشر الكورس</button>
    </form></div>
  </section>`;
}

function viewParent() {
  const u = me();
  if (!u || u.role !== "parent") return needLogin("parent");
  const child = db.users.find((x) => x.id === u.childId);
  if (!child) return `<div class="page-head"><h1>لوحة ولي الأمر</h1></div>
    <div class="panel" style="max-width:520px;margin:20px auto 40px"><h3>اربط حسابك بابنك</h3>
    <form id="linkChild"><div class="field"><label>كود الطالب (Student ID)</label>
    <input name="code" required placeholder="STU-XXXX-XXXX" style="direction:ltr;text-align:left"></div>
    <button class="btn">ربط ومتابعة</button></form></div>`;
  const mine = db.enrollments.filter((e) => e.studentId === child.id)
    .map((e) => ({ e, c: db.courses.find((c) => c.id === e.courseId) })).filter((x) => x.c);
  const recent = db.progress.filter((p) => p.studentId === child.id && p.done)
    .map((p) => { for (const c of db.courses) { const l = c.lessons.find((x) => x.id === p.lessonId); if (l) return { ...p, course: c.title, lesson: l.title }; } return null; })
    .filter(Boolean).sort((a, b) => String(b.at).localeCompare(String(a.at)));
  return `<div class="page-head"><h1>لوحة ولي الأمر</h1>
    <p>متابعة ${esc(child.name)} · ${esc(child.grade || "")} · كود الطالب <code style="direction:ltr">${esc(child.code)}</code></p></div>
  <section class="block"><h2>الكورسات اللي اشترك فيها</h2>
  ${mine.length ? `<div class="panel" style="padding:4px 18px"><table>
    <tr><th>الكورس</th><th>المدرس</th><th>تاريخ الاشتراك</th><th>التقدم</th></tr>
    ${mine.map(({ e, c }) => { const p = progressOf(child.id, c); const t = teacherOf(c); return `<tr>
      <td><b>${esc(c.title)}</b></td><td>${esc(t ? t.name : "")}</td><td>${esc(e.at)}</td>
      <td>${p.done} من ${p.total} درس (${p.pct}%)<div class="progress" style="margin-top:4px"><i style="width:${p.pct}%"></i></div></td></tr>`; }).join("")}
    </table></div>` : `<div class="empty">ابنك لسه مش مشترك في أي كورس.</div>`}
  </section>
  <section class="block"><h2>الدروس اللي شافها</h2>
  ${recent.length ? `<div class="panel" style="padding:4px 18px"><table>
    <tr><th>الدرس</th><th>الكورس</th><th>التاريخ</th></tr>
    ${recent.map((r) => `<tr><td>${esc(r.lesson)}</td><td>${esc(r.course)}</td><td>${esc(r.at)}</td></tr>`).join("")}
    </table></div>` : `<div class="empty">لسه ما شافش أي درس.</div>`}
  </section>`;
}

function needLogin(role) {
  return `<div class="empty" style="margin:34px 0">الصفحة دي محتاجة تسجيل دخول. <a href="#/auth?role=${role}">سجّل دخولك</a></div>`;
}
function viewTeachers() {
  const teachers = db.users.filter((u) => u.role === "teacher");
  return `<div class="page-head"><h1>المدرسون</h1><p>كل مدرس له لوحته وكورساته على المنصة</p></div>
  <section class="block"><div class="grid">${teachers.map((t) => {
    const mine = db.courses.filter((c) => c.teacherId === t.id);
    return `<article class="card"><div class="card-body">
      <div class="teacher-head"><div class="avatar">${esc(t.name.replace("أ. ", "").charAt(0))}</div>
      <div><h3 style="margin:0">${esc(t.name)}</h3><div class="meta">${mine.length} كورس</div></div></div>
      <p class="meta">${esc(t.bio || "")}</p>
      ${mine.map((c) => `<a href="#/course/${c.id}">• ${esc(c.title)}</a>`).join("")}
    </div></article>`; }).join("")}</div></section>`;
}

function bind(view, params) {
  const hs = $("#heroSearch");
  if (hs) hs.onsubmit = (e) => { e.preventDefault(); catalogState.q = $("#heroSearchInput").value.trim(); location.hash = "#/courses"; render(); };
  document.querySelectorAll("[data-subject]").forEach((b) => b.onclick = () => {
    catalogState = { q: "", subjects: new Set([b.dataset.subject]), grades: new Set() };
    location.hash = "#/courses"; render();
  });
  document.querySelectorAll("[data-f]").forEach((cb) => cb.onchange = () => {
    const set = cb.dataset.f === "subject" ? catalogState.subjects : catalogState.grades;
    cb.checked ? set.add(cb.value) : set.delete(cb.value); render();
  });
  const enroll = $("#enrollBtn");
  if (enroll) enroll.onclick = () => {
    const u = me(), id = location.hash.split("/")[2];
    db.enrollments.push({ studentId: u.id, courseId: id, at: new Date().toISOString().slice(0, 10) });
    save(db); toast("تم الاشتراك، الدروس متاحة دلوقتي"); render();
  };
  const done = $("#markDone");
  if (done) done.onclick = () => {
    const u = me(), lessonId = location.hash.split("/")[3];
    db.progress.push({ studentId: u.id, lessonId, done: true, at: new Date().toISOString().slice(0, 10) });
    save(db); toast("اتسجلت مشاهدتك للدرس"); render();
  };
  const copy = $("#copyCode");
  if (copy) copy.onclick = () => { navigator.clipboard && navigator.clipboard.writeText(me().code); toast("اتنسخ كود الطالب"); };
  document.querySelectorAll(".add-lesson").forEach((f) => f.onsubmit = (e) => {
    e.preventDefault();
    const c = db.courses.find((x) => x.id === f.dataset.course);
    c.lessons.push({ id: uid("l"), title: f.title.value.trim(), yt: f.yt.value.trim(), mins: "" });
    save(db); toast("اتنشر الدرس في الكورس"); render();
  });
  const nc = $("#newCourse");
  if (nc) nc.onsubmit = (e) => {
    e.preventDefault();
    db.courses.unshift({ id: uid("c"), teacherId: me().id, title: nc.title.value.trim(),
      subject: nc.subject.value, grade: nc.grade.value, price: Number(nc.price.value) || 0,
      desc: nc.desc.value.trim(), lessons: [] });
    save(db); toast("اتنشر الكورس، ضيف دروسه من فوق"); render();
  };
  const link = $("#linkChild");
  if (link) link.onsubmit = (e) => {
    e.preventDefault();
    const child = db.users.find((x) => x.role === "student" && x.code === link.code.value.trim().toUpperCase());
    if (!child) return toast("الكود ده مش موجود، اتأكد منه");
    me().childId = child.id; save(db); toast("اتربط حسابك بابنك"); render();
  };
  const form = $("#authForm");
  if (form) {
    let role = params.get("role") || "student";
    const sync = () => {
      document.querySelectorAll("#roleTabs button").forEach((b) => b.classList.toggle("on", b.dataset.role === role));
      $("#gradeField").hidden = role !== "student";
      $("#childField").hidden = role !== "parent";
    };
    document.querySelectorAll("#roleTabs button").forEach((b) => b.onclick = () => { role = b.dataset.role; sync(); });
    sync();
    document.querySelectorAll("[data-demo]").forEach((b) => b.onclick = () => {
      const u = db.users.find((x) => x.email === b.dataset.demo);
      db.session = u.id; save(db);
      location.hash = u.role === "teacher" ? "#/teacher" : u.role === "parent" ? "#/parent" : "#/student";
      render();
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      const email = $("#fEmail").value.trim().toLowerCase(), pass = $("#fPass").value, name = $("#fName").value.trim();
      const existing = db.users.find((x) => x.email === email);
      if (existing) {
        if (existing.pass !== pass) return toast("كلمة المرور غلط");
        db.session = existing.id; save(db);
      } else {
        if (!name) return toast("اكتب اسمك عشان نعمل حساب جديد");
        const u = { id: uid(role[0]), role, name, email, pass };
        if (role === "student") { u.code = studentCode(); u.grade = $("#fGrade").value; }
        if (role === "parent") {
          const code = $("#fChildCode").value.trim().toUpperCase();
          if (code) {
            const child = db.users.find((x) => x.role === "student" && x.code === code);
            if (!child) return toast("كود الطالب ده مش موجود");
            u.childId = child.id;
          }
        }
        db.users.push(u); db.session = u.id; save(db);
        toast(role === "student" ? "اتعمل حسابك، كودك: " + u.code : "اتعمل حسابك");
      }
      const u = me();
      location.hash = u.role === "teacher" ? "#/teacher" : u.role === "parent" ? "#/parent" : "#/student";
      render();
    };
  }
}

function render() {
  renderHeader();
  const hash = location.hash || "#/";
  const [path, qs] = hash.slice(1).split("?");
  const params = new URLSearchParams(qs || "");
  const parts = path.split("/").filter(Boolean);
  let html;
  if (!parts.length) html = viewHome();
  else if (parts[0] === "courses") html = viewCatalog();
  else if (parts[0] === "teachers") html = viewTeachers();
  else if (parts[0] === "course") html = viewCourse(parts[1]);
  else if (parts[0] === "watch") html = viewWatch(parts[1], parts[2]);
  else if (parts[0] === "auth") html = viewAuth(params);
  else if (parts[0] === "student") html = viewStudent();
  else if (parts[0] === "teacher") html = viewTeacher();
  else if (parts[0] === "parent") html = viewParent();
  else html = viewHome();
  $("#app").innerHTML = html;
  bind(parts[0] || "home", params);
  window.scrollTo(0, 0);
}
$("#headerSearch").onsubmit = (e) => {
  e.preventDefault();
  catalogState.q = $("#headerSearchInput").value.trim();
  location.hash = "#/courses"; render();
};
window.addEventListener("hashchange", render);
render();
