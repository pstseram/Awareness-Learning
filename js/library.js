/**
 * library.js
 * ---------------------------------------------------------------
 * Renders the lesson library as a master/detail explorer:
 *   - left panel: searchable, scrollable lesson list
 *   - right panel: details for whichever lesson is selected
 *
 * All lesson data (id, category, title, description, slides,
 * level) is listed below. Each `icon` value is a semantic key
 * that maps to the vector icon set in icons.js.
 * ---------------------------------------------------------------
 */

window.addEventListener("load", () => {
  const position = sessionStorage.getItem("libraryScrollPosition");

  if (position) {
    window.scrollTo({
      top: Number(position),
      behavior: "smooth",
    });

    sessionStorage.removeItem("libraryScrollPosition");
  }
});

const courses = [
  {
    id: "module1",
    icon: "mask",
    category: "AI SECURITY",
    title: "Defeating The Digital Puppeteer",
    description:
      "Discover how attackers use AI-powered voice cloning, deepfakes and social engineering to create fake identities. Learn how to recognize manipulation attempts, verify information and avoid being tricked by convincing digital deception.",
    slides: "12",
    level: "Beginner",
  },

 {
  id: "module2",
  icon: "cpu",
  category: "AI SECURITY",
  title: "Secure AI Habits",
  description:
    "Learn how to use AI tools safely in your daily work. Understand what information should never be shared, how to check AI-generated responses and how to build secure habits when working with artificial intelligence.",
  slides: "11",
  level: "Beginner",
},

 {
  id: "module3",
  icon: "shield-check",
  category: "AI SAFETY",
  title: "AI Safety Protocols",
  description:
    "Understand the risks of using artificial intelligence and learn practical steps to use AI responsibly. This lesson covers protecting sensitive information, identifying unreliable AI content and making safer decisions.",
  slides: "12",
  level: "Intermediate",
},

  {
  id: "module4",
  icon: "puzzle",
  category: "BROWSER SECURITY",
  title: "Danger Of Browser Extensions",
  description:
    "Learn how browser extensions can become a hidden security risk. Discover how malicious extensions can steal information, monitor activity and access accounts, and learn how to choose safer tools.",
  slides: "12",
  level: "Beginner",
},

 {
  id: "module5",
  icon: "video",
  category: "DEEPFAKE SECURITY",
  title: "Deepfake Detection Briefing",
  description:
    "Learn how deepfake technology creates realistic fake videos and audio. Discover simple techniques to identify suspicious content, verify digital information and avoid falling for AI-generated deception.",
  slides: "12",
  level: "Intermediate",
},

  {
  id: "module6",
  icon: "id-card",
  category: "IDENTITY SECURITY",
  title: "Deepfake Infiltration",
  description:
    "Explore how criminals use fake identities, stolen information and deepfake technology to gain trust. Learn how to recognize identity-based attacks and protect yourself and your organization.",
  slides: "12",
  level: "Intermediate",
},

 {
  id: "module7",
  icon: "lock",
  category: "ACCOUNT SECURITY",
  title: "Securing Beyond Passwords",
  description:
    "Learn why passwords alone are no longer enough to protect accounts. Understand how multi-factor authentication adds extra security and how simple actions can prevent account compromise.",
  slides: "12",
  level: "Beginner",
},

 {
  id: "module8",
  icon: "layers",
  category: "DIGITAL SAFETY",
  title: "The Hidden Cost of Convenience",
  description:
    "Explore how everyday digital tools and online services can introduce security risks. Learn how to balance convenience with safety while making smarter choices online.",
  slides: "11",
  level: "Intermediate",
},

{
  id: "module9",
  icon: "bug",
  category: "MALWARE DEFENSE",
  title: "Ransomware Defense Guide",
  description:
    "Understand how ransomware attacks work, how criminals spread malware and why backups and secure habits matter. Learn practical ways to reduce the risk of losing important data.",
  slides: "11",
  level: "Intermediate",
},

  {
  id: "module10",
  icon: "wifi",
  category: "NETWORK SECURITY",
  title: "Secure Public Wi-Fi",
  description:
    "Learn how attackers use unsafe networks and fake hotspots to steal information. Discover how to safely connect to public Wi-Fi and protect your personal and business data.",
  slides: "11",
  level: "Beginner",
},

 {
  id: "module11",
  icon: "link",
  category: "SOCIAL ENGINEERING",
  title: "The Indirect Attack",
  description:
    "Learn how attackers exploit trust and relationships instead of directly attacking systems. Understand how social engineering works and how to identify unusual requests before responding.",
  slides: "10",
  level: "Intermediate",
},

  {
  id: "module12",
  icon: "briefcase",
  category: "CYBERCRIME AWARENESS",
  title: "Why Did We Hack You?",
  description:
    "Understand how cybercriminals think and operate like a business. Learn why people and organizations become targets and how attackers use planning, profit and deception.",
  slides: "9",
  level: "Intermediate",
},

  {
  id: "module13",
  icon: "mail",
  category: "PHISHING AWARENESS",
  title: "Inspect Before You Trust",
  description:
    "Learn how phishing messages are designed to create urgency and trick people into unsafe actions. Discover how to identify suspicious emails, links and requests before they cause harm.",
  slides: "9",
  level: "Intermediate",
},

 {
  id: "module14",
  icon: "target",
  category: "SPEAR PHISHING",
  title: "The More I Know About You",
  description:
    "Learn how attackers gather personal information to create highly convincing targeted attacks. Understand how oversharing online can increase risk and how to protect your digital identity.",
  slides: "9",
  level: "Intermediate",
},

  {
  id: "module15",
  icon: "git-branch",
  category: "SECURE DEVELOPMENT",
  title: "Git Security Awareness",
  description:
    "Learn how developers can protect source code and repositories from accidental exposure. Understand risks like leaked secrets, unsafe commits and insecure development practices.",
  slides: "11",
  level: "Intermediate",
},
{
  id: "module16",
  icon: "server",
  category: "PLATFORM SECURITY",
  title: "Platform Security Awareness",
  description:
    "Learn how modern development platforms help protect applications through security checks, dependency scanning and automated protection tools. Understand how these features reduce security risks.",
  slides: "9",
  level: "Intermediate",
},
];

let activeId = null;
let searchTerm = "";

function difficultyBadgeClass(level) {
  const key = (level || "").toLowerCase();
  if (key === "beginner") return "badge-beginner";
  if (key === "advanced") return "badge-advanced";
  return "badge-intermediate";
}

function filteredCourses() {
  const term = searchTerm.trim().toLowerCase();
  if (!term) return courses;

  return courses.filter((c) =>
    [c.title, c.category, c.description].join(" ").toLowerCase().includes(term)
  );
}

/* --- LessonListItem ----------------------------------------------------- */
function renderListItem(course) {
  const isActive = course.id === activeId;

  return `
    <li>
      <button
        class="lesson-list-item ${isActive ? "active" : ""}"
        onclick="selectCourse('${course.id}')"
        aria-current="${isActive ? "true" : "false"}"
      >
        <span class="item-icon">${icon(course.icon, { size: 19 })}</span>
        <span class="item-text">
  <span class="item-title">${course.title}</span>
</span>
        <span class="item-chevron">${icon("chevron-right", { size: 16 })}</span>
      </button>
    </li>
  `;
}

/* --- LessonSidebar -------------------------------------------------------- */
function renderSidebar() {
  const list = document.getElementById("lessonList");
  const items = filteredCourses();

  list.innerHTML = items.length
    ? items.map(renderListItem).join("")
    : `<li class="lesson-list-empty">No lessons match "${searchTerm}".</li>`;
}

/* --- LessonDetail ---------------------------------------------------------- */
function renderDetail() {
  const panel = document.getElementById("lessonDetail");
  const course = courses.find((c) => c.id === activeId);

  if (!course) {
    panel.innerHTML = `
      <div class="detail-empty">
        ${icon("book", { size: 40 })}
        <h2 style="color:var(--ink-500); margin:0;">Select a lesson to get started</h2>
        <p style="margin:0; max-width:380px;">Choose any lesson from the list to see its details here.</p>
      </div>
    `;
    return;
  }

 panel.innerHTML = `
    <div class="detail-body">

        <span class="badge badge-category">${course.category}</span>

        <h1 class="detail-title">${course.title}</h1>

        <p class="detail-description">
            ${course.description}
        </p>

        <div class="detail-meta">
            <span class="meta-chip">
                ${icon("book", {size:16})}
                ${course.slides} Slides
            </span>

            <span class="badge ${difficultyBadgeClass(course.level)}">
                ${icon("gauge",{size:14})}
                ${course.level}
            </span>
        </div>

        <div class="detail-footer">
            <button class="btn-primary" onclick="openCourse('${course.id}')">
                Start Lesson
                ${icon("arrow",{size:18})}
            </button>
        </div>

    </div>

    <div class="detail-corner-icon">
        ${icon(course.icon,{size:180,strokeWidth:1.2})}
    </div>
`;
}

function renderAll() {
  renderSidebar();
  renderDetail();
}

function selectCourse(id) {
  activeId = id;
  renderAll();
  closeSidebarDrawer();
}

/* --- Search ---------------------------------------------------------------- */
function handleSearchInput(e) {
  searchTerm = e.target.value;
  renderSidebar();
}

/* --- Mobile drawer ----------------------------------------------------------- */
function openSidebarDrawer() {
  document.getElementById("lessonSidebar").classList.add("open");
  document.getElementById("sidebarBackdrop").classList.add("open");
}

function closeSidebarDrawer() {
  document.getElementById("lessonSidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
}

/* --- Navigation (unchanged) -------------------------------------------------- */
function openCourse(module) {
  sessionStorage.setItem("libraryScrollPosition", window.scrollY);

  document.body.classList.add("page-exit");

  setTimeout(() => {
    window.location.href = "course.html?module=" + module;
  }, 500);
}

function initLibrary() {
  activeId = courses[0].id;
  renderAll();

  document.getElementById("lessonSearch").addEventListener("input", handleSearchInput);
  document.getElementById("sidebarToggle").addEventListener("click", openSidebarDrawer);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeSidebarDrawer);
}

initLibrary();
