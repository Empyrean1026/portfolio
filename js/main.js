/* ================================================================
   Portfolio — JavaScript 交互脚本
   ================================================================

   功能清单：
   1. 粒子背景（Canvas）
   2. 打字机效果
   3. 深色模式切换
   4. 汉堡菜单
   5. 滚动动画（Intersection Observer）
   6. 技能条动画
   7. 项目卡片 → 详情弹窗（Modal）
   8. 联系表单提交
   9. Header 背景滚动变化
   10. 回到顶部按钮
   ================================================================ */


// ================================================================
//  1. 粒子背景（Particle System）
//     用 Canvas 绘制动态粒子连线效果
// ================================================================

// 获取 Canvas 元素及其 2D 渲染上下文
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

let particles = [];            // 粒子数组
let particleCount = 80;        // 粒子数量
let mouseX = -1000;            // 鼠标 X 坐标（初始在屏幕外）
let mouseY = -1000;            // 鼠标 Y 坐标

/**
 * 调整 Canvas 尺寸填满整个视口
 */
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// 初始设置 + 监听窗口大小变化
window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});

resizeCanvas();

/**
 * 创建粒子对象
 */
function createParticle() {
  return {
    x: Math.random() * canvas.width,          // 随机 X
    y: Math.random() * canvas.height,         // 随机 Y
    vx: (Math.random() - 0.5) * 0.8,          // X 方向速度
    vy: (Math.random() - 0.5) * 0.8,          // Y 方向速度
    r: Math.random() * 2 + 1,                 // 半径 1~3px
  };
}

/**
 * 初始化所有粒子
 */
function initParticles() {
  particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push(createParticle());
  }
}

initParticles();

/**
 * 绘制一帧
 * 1. 清除画布
 * 2. 移动每个粒子
 * 3. 绘制粒子之间的连线（距离近的线更亮）
 */
function drawParticles() {
  // 半透明清除产生拖尾效果
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 遍历每个粒子
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // 更新位置
    p.x += p.vx;
    p.y += p.vy;

    // 边界反弹
    if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    // 绘制粒子圆点
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(99, 102, 241, 0.4)";
    ctx.fill();

    // 计算与其他粒子的距离，在阈值内画连线
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 120;          // 连线最大距离

      if (dist < maxDist) {
        // 距离越近，线条越亮越粗
        const alpha = (1 - dist / maxDist) * 0.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    // 鼠标连接：如果鼠标离粒子足够近，画一条线到鼠标位置
    const dx = p.x - mouseX;
    const dy = p.y - mouseY;
    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    if (distToMouse < 180) {
      const alpha = (1 - distToMouse / 180) * 0.6;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(mouseX, mouseY);
      ctx.strokeStyle = `rgba(244, 63, 94, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  // 请求下一帧（形成连续动画）
  requestAnimationFrame(drawParticles);
}

// 启动粒子动画
drawParticles();

// 监听鼠标移动，更新鼠标坐标
document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// 触摸设备：移动时获取触摸位置
document.addEventListener("touchmove", (e) => {
  mouseX = e.touches[0].clientX;
  mouseY = e.touches[0].clientY;
});


// ================================================================
//  2. 打字机效果（Typewriter）
//     逐个显示字符，模拟打字效果
// ================================================================

const typewriterEl = document.getElementById("typewriter");

// 要打出的文字数组（对应不同身份）
const typeStrings = [
    "李　玄鑑",              
    "日本 IT 就活中"
];

let typeIndex = 0;        // 当前字符串索引
let charIndex = 0;        // 当前字符位置
let isDeleting = false;   // 是否在删除
let typeSpeed = 100;      // 打字速度（ms）

/**
 * 打字机核心函数
 */
function typeEffect() {
  const current = typeStrings[typeIndex];

  if (!isDeleting) {
    // ── 打字阶段 ──
    charIndex++;
    typewriterEl.textContent = current.substring(0, charIndex);
    typeSpeed = 100;

    // 如果打完了，停顿后开始删除
    if (charIndex === current.length) {
      isDeleting = true;
      typeSpeed = 1500;         // 打完停顿 1.5 秒
    }
  } else {
    // ── 删除阶段 ──
    charIndex--;
    typewriterEl.textContent = current.substring(0, charIndex);
    typeSpeed = 50;

    // 删完了，换下一个词
    if (charIndex === 0) {
      isDeleting = false;
      typeIndex = (typeIndex + 1) % typeStrings.length;
      typeSpeed = 500;          // 删完停顿 0.5 秒再打新词
    }
  }

  setTimeout(typeEffect, typeSpeed);
}

// 启动打字机
typeEffect();


// ================================================================
//  3. 深色模式切换（Dark Mode Toggle）
// ================================================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

/**
 * 切换深色/浅色模式
 * 通过改变 HTML 的 data-theme 属性实现
 */
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";

  // 切换主题
  html.setAttribute("data-theme", isDark ? "light" : "dark");

  // 切换图标
  themeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";

  // 保存用户偏好到 localStorage
  localStorage.setItem("theme", isDark ? "light" : "dark");
});

// 页面加载时恢复用户之前选择的主题
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeIcon.className = savedTheme === "light" ? "fas fa-sun" : "fas fa-moon";
}


// ================================================================
//  4. 汉堡菜单（移动端导航切换）
// ================================================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// 点击导航链接后，在移动端自动关闭菜单
navLinks.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


// ================================================================
//  5. 滚动动画（Scroll Reveal via Intersection Observer）
//     当元素进入视口时添加上去 .active 类，触发 CSS 动画
// ================================================================

/**
 * Intersection Observer：监听元素是否进入视口
 * - entries：被监听的元素列表
 * - observer：观察器本身（可用来停止监听）
 */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 元素进入视口 → 添加 active 类
        entry.target.classList.add("active");
        // 添加上之后就不再观察，提高性能
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,         // 10% 元素可见时触发
    rootMargin: "0px 0px -50px 0px",   // 提前 50px 触发
  }
);

// 找到所有包含 .reveal 的元素并开始观察
document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});


// ================================================================
//  6. 技能条动画
//     当技能区域进入视口时，进度条从 0 扩展到目标百分比
// ================================================================

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 获取进度值（来自 data-progress 属性）
        const progress = entry.target.dataset.progress;
        // 设置宽度触发 CSS transition 动画
        entry.target.style.width = progress + "%";
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

// 观察所有技能进度条
document.querySelectorAll(".skill-progress").forEach((el) => {
  skillObserver.observe(el);
});


// ================================================================
//  7. 项目卡片 → 详情弹窗（Modal）
// ================================================================

// 项目数据（实际项目中可以从 API 获取）
const projectsData = [
  {
    title: "ECサイト",
    subtitle: "フルスタックECサイト",
    color: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    icon: "fa-shopping-cart",
    description:
      "React と Node.js を使用して構築したフルスタックECサイトです。ユーザー認証、商品検索、カート機能、決済連携までを実装。フロントエンドは React + Redux、バックエンドは Express + MongoDB で構成されています。",
    tech: "React / Node.js / MongoDB / Stripe / Docker",
    period: "2024.01 - 2024.04",
    role: "フルスタック開発（個人開発）",
    github: "#",
    demo: "#",
  },
  {
    title: "AI チャットボット",
    subtitle: "対話型AIアシスタント",
    color: "linear-gradient(135deg, #f43f5e, #ec4899)",
    icon: "fa-robot",
    description:
      "OpenAI API を活用した対話型 AI チャットボットです。自然言語での質問応答に加え、文脈を保持した継続対話が可能。Flask でバックエンドを構築し、フロントエンドはシンプルな HTML/JS で実装。",
    tech: "Python / Flask / OpenAI API / WebSocket",
    period: "2025.10 - 2025.12",
    role: "バックエンド開発（個人開発）",
    github: "https://github.com/Empyrean1026/ai-chatbot",
    demo: "https://github.com/Empyrean1026/ai-chatbot",
  },
  {
    title: "データ分析ダッシュボード",
    subtitle: "リアルタイム可視化",
    color: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    icon: "fa-chart-line",
    description:
      "Vue.js と D3.js を使用したデータ分析ダッシュボードです。売上データやユーザー統計をリアルタイムに可視化。フィルタリングや日付範囲指定による動的なデータ操作に対応しています。",
    tech: "Vue.js / D3.js / Express / PostgreSQL / WebSocket",
    period: "2023.07 - 2023.09",
    role: "フロントエンド開発（チーム開発）",
    github: "#",
    demo: "#",
  },
  {
    title: "タスク管理アプリ",
    subtitle: "クロスプラットフォームアプリ",
    color: "linear-gradient(135deg, #10b981, #059669)",
    icon: "fa-mobile-alt",
    description:
      "Flutter で開発したクロスプラットフォーム対応のタスク管理アプリです。Firebase をバックエンドに使用し、リアルタイム同期、プッシュ通知、タグ分類などの機能を実装。iOS/Android 両方で動作します。",
    tech: "Flutter / Dart / Firebase / Cloud Firestore",
    period: "2023.04 - 2023.06",
    role: "モバイル開発（個人開発）",
    github: "#",
    demo: "#",
  },
];

const modal = document.getElementById("project-modal");
const modalBody = modal.querySelector(".modal-body");
const modalClose = document.getElementById("modal-close");
const modalOverlay = modal.querySelector(".modal-overlay");

/**
 * 打开项目详情弹窗
 * @param {number} index - 项目在 projectsData 中的索引
 */
function openModal(index) {
  const p = projectsData[index];

  // 动态填充弹窗内容
  modalBody.innerHTML = `
    <div class="modal-screenshot" style="background: ${p.color};">
      <i class="fas ${p.icon}"></i>
    </div>
    <h2>${p.title}</h2>
    <p>${p.description}</p>
    <div class="modal-details">
      <div class="modal-detail-item">
        <h4>使用技術</h4>
        <p>${p.tech}</p>
      </div>
      <div class="modal-detail-item">
        <h4>開発期間</h4>
        <p>${p.period}</p>
      </div>
      <div class="modal-detail-item">
        <h4>担当</h4>
        <p>${p.role}</p>
      </div>
    </div>
    <div class="modal-links">
      <a href="${p.github}" class="btn btn-outline" target="_blank">
        <i class="fab fa-github"></i> GitHub
      </a>
      <a href="${p.demo}" class="btn btn-primary" target="_blank">
        <i class="fas fa-external-link-alt"></i> Demo
      </a>
    </div>
  `;

  // 显示弹窗
  modal.classList.add("active");
  // 防止背景滚动
  document.body.style.overflow = "hidden";
}

/**
 * 关闭弹窗
 */
function closeModal() {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// 点击每个项目卡片 → 打开弹窗
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", () => {
    const index = parseInt(card.dataset.project);
    openModal(index);
  });
});

// 点击关闭按钮
modalClose.addEventListener("click", closeModal);

// 点击遮罩层（弹窗外区域）→ 关闭
modalOverlay.addEventListener("click", closeModal);

// 按 ESC 键 → 关闭
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});


// ================================================================
//  8. 联系表单提交
// ================================================================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();   // 阻止页面刷新

  // 收集表单数据
  const formData = {
    name: document.getElementById("form-name").value.trim(),
    email: document.getElementById("form-email").value.trim(),
    subject: document.getElementById("form-subject").value.trim(),
    message: document.getElementById("form-message").value.trim(),
  };

  // 简单的表单验证
  if (!formData.name || !formData.email || !formData.message) {
    alert("必須項目（お名前・メール・メッセージ）を入力してください。");
    return;
  }

  // 模拟发送成功提示（实际项目中这里会发请求到服务器）
  alert(
    "お問い合わせいただきありがとうございます。\n" +
    "通常2〜3営業日以内にご連絡いたします。"
  );

  // 清空表单
  contactForm.reset();
});


// ================================================================
//  9. Header 背景 + 回到顶部按钮 滚动效果
// ================================================================

const header = document.getElementById("header");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  // --- Header 添加阴影 ---
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.15)";
  } else {
    header.style.boxShadow = "none";
  }

  // --- 回到顶部按钮显示/隐藏 ---
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// 点击回到顶部
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ================================================================
//  10. 平滑滚动 | 导航栏激活状态
// ================================================================

// 当页面滚动时，高亮当前所在的导航项
const sections = document.querySelectorAll(".section[id], #hero");
const navLinkEls = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinkEls.forEach((link) => {
    link.style.color = "";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "var(--primary)";
    }
  });
});

/* ================================================================
   おわり / End
   以上就是所有 JavaScript 交互逻辑。
   数据驱动 + DOM 操作，是前端开发的核心思维方式。
   ================================================================ */
