(() => {
  "use strict";

  const I18N = {
    vi: {
      skip: "Bỏ qua đến nội dung chính",
      nav_work: "Nổi bật",
      nav_projects: "Đồ án",
      nav_skills: "Kỹ năng",
      nav_about: "Về tôi",
      nav_contact: "Liên hệ",
      hero_kicker: "HUIT · GPA 3.5 / 4.0 · Sẵn sàng thực tập",
      hero_role: "Sinh viên CNTT · Full Stack & .NET Developer",
      hero_summary:
        "Sinh viên năm ba ngành Công nghệ Thông tin tại HUIT (GPA 3.5/4.0). Tập trung xây dựng ứng dụng web ASP.NET MVC, phần mềm desktop WPF và cơ sở dữ liệu SQL Server tinh gọn, chặt chẽ ràng buộc và sẵn sàng cho thực tế.",
      hero_cta_primary: "Khám phá đồ án 3D",
      hero_cta_secondary: "GitHub (@th4nkf4t296)",
      hero_drag_hint: "Kéo hoặc nhấp nền để tương tác khối 3D",
      fact_school_label: "Trường học",
      fact_gpa_label: "Điểm GPA",
      fact_tech_label: "Trọng tâm",
      work_title: "Đồ án nổi bật",
      work_sub: "Ba hệ thống tiêu biểu đã được tinh gọn mã nguồn, bổ sung ràng buộc và cảnh báo nghiệp vụ đầy đủ.",
      ex1_meta: "ASP.NET MVC 5 · Web API · 3D .GLB · Nhóm 7 (Nhóm trưởng)",
      ex1_desc:
        "Hệ thống bán & quản trị điện thoại di động kèm mô hình 3D tương tác, VietQR, OTP Gmail và Gemini AI. Bản nâng cấp v2 hoàn thiện kiểm tra file ảnh/3D, chặn chuyển trạng thái đơn ngược, kiểm tra tồn kho khi khôi phục đơn hủy và cảnh báo trực quan ngay trên form Admin.",
      ex2_title: "Quản Lý Nhà Sách",
      ex2_meta: "C# WPF · Entity Framework 6 · Crystal Reports · Nhóm 6",
      ex2_desc:
        "Phần mềm desktop phân quyền 3 vai trò (Admin, Bán hàng, Thủ kho). Bản v2 dọn sạch 0 warning, dùng Transaction chống âm kho khi thanh toán/nhập hàng, cảnh báo bán lỗ và xác nhận an toàn trước mọi thao tác xóa hoặc hủy giỏ.",
      ex3_title: "Quản Lý Bán Bánh Mì (RBAC)",
      ex3_meta: "SQL Server RBAC · Triggers · C# WPF MVVM · Nhóm 14",
      ex3_desc:
        "Hệ thống bảo mật RBAC 3 tầng trực tiếp tại SQL Server kết hợp ứng dụng WPF MVVM. Bản v2 bổ sung kiểm tra giới hạn cột SQL, Regex SĐT Việt Nam, kiểm tra tồn kho thực tế và cảnh báo biến động giá trên 50%.",
      tab_nhasach: "Nhà Sách WPF",
      tab_banhmi: "Bánh Mì RBAC",
      btn_case: "Xem chi tiết",
      btn_github: "Mã nguồn GitHub",
      proj_title: "Đồ án môn học",
      proj_role: "Khoa Công nghệ Thông tin · Lớp 15DHTH03",
      proj_summary:
        "Cả 6 đồ án công khai trên GitHub đều đã được rà soát lại: mã nguồn tinh gọn, kiểm tra ràng buộc chặt ở biên dữ liệu, bổ sung cảnh báo người dùng và kiểm thử tự động cho các thuật toán lõi.",
      proj_all_link: "Xem toàn bộ repository",
      st1_meta: "Lập trình Web · Nhóm 7 (Nhóm trưởng)",
      st1_summary: "Sửa triệt để lỗi Thêm/Sửa sản phẩm Admin, bổ sung kiểm tra upload ảnh/3D, khóa luồng trạng thái đơn hàng, ràng buộc khuyến mãi và cảnh báo tồn kho thấp.",
      st2_title: "Phần Mềm Quản Lý Nhà Sách",
      st2_meta: "Công nghệ .NET · Nhóm 6",
      st2_summary: "Dọn sạch cảnh báo biên dịch (0 error, 0 warning), bọc thanh toán/nhập kho trong DB transaction chống âm kho, cảnh báo bán lỗ và xác nhận xóa/hủy giỏ.",
      st3_title: "Hệ Thống Quản Lý Bán Bánh Mì",
      st3_meta: "Hệ Quản Trị CSDL · Nhóm 14",
      st3_summary: "RBAC 3 tầng trên SQL Server, kiểm tra giới hạn CHAR(10)/NVARCHAR, Regex SĐT Việt Nam, cảnh báo biến động giá > 50% và giao diện Amber/Obsidian mới.",
      st4_title: "Financial Manager — Quản Lý Tài Chính",
      st4_meta: "Lập trình Python · Nhóm 3 (Nhóm trưởng)",
      st4_summary: "Băm mật khẩu SHA-256, hợp nhất hàm validate ngày/tiền, sửa phân quyền User thường, cảnh báo số dư âm/giao dịch trùng/lớn, tải tỷ giá bất đồng bộ và pass self-check --test.",
      st5_title: "Từ Điển Anh–Việt (Cây AVL C++)",
      st5_meta: "Cấu trúc Dữ liệu & Giải thuật · C++",
      st5_summary: "Sửa lỗi cân bằng gốc trong InsertAVLNode, đọc dòng an toàn chống tràn, cấm ký tự ':', thêm cập nhật nghĩa & tìm tiền tố, màu console ANSI và pass self-check --test.",
      st6_title: "FatStore — Website Cửa Hàng Game",
      st6_meta: "Thiết kế Web · HTML5, CSS3 & JS",
      st6_summary: "Làm mới bảng màu Obsidian Gaming, hiệu ứng nghiêng thẻ 3D, giỏ hàng localStorage giới hạn 5 bản/game, tìm kiếm/lọc/sắp xếp và kiểm tra chặt form đăng ký/đăng nhập.",
      skills_title: "Kỹ năng kỹ thuật",
      sk1_title: "Frontend & 3D Web",
      sk2_title: "Backend & Cơ sở dữ liệu",
      sk3_title: "Thuật toán & Kỹ thuật phần mềm",
      about_title: "Về tôi",
      about_p1:
        "Mình là Dương Thành Phát, sinh viên năm ba ngành Công nghệ Thông tin tại Trường Đại học Công Thương TP.HCM (HUIT) với điểm tích lũy GPA 3.5 / 4.0. Ngoài lập trình web và phần mềm desktop, mình yêu thích nhiếp ảnh và tính thẩm mỹ của giao diện tương tác 3D.",
      about_p2:
        "Mình ưu tiên mã nguồn tinh gọn, rõ ràng, có ràng buộc và xử lý lỗi chặt chẽ ngay từ đầu. Hiện tại mình đang tìm kiếm cơ hội thực tập Full Stack / .NET / Web Developer tại TP. Hồ Chí Minh.",
      about_gpa_desc: "Điểm trung bình tích lũy (GPA)",
      about_fact1: "Công nghệ Thông tin, 2024–2028",
      about_fact2: "Đồ án chuẩn hóa trên GitHub",
      about_link: "Xem kho mã nguồn trên GitHub",
      about_caption: "Dương Thành Phát · HUIT · GPA 3.5 / 4.0",
      contact_title: "Liên hệ",
      contact_status: "Sẵn sàng cho cơ hội thực tập & hợp tác dự án tại TP. Hồ Chí Minh, Việt Nam.",
      contact_all_repos: "Tất cả đồ án",
      back_to_top: "Về đầu trang",
      modal_features: "Điểm nổi bật & nâng cấp v2",
      modal_stack: "Công nghệ sử dụng",
      modal_open_repo: "Mở mã nguồn trên GitHub",
      modal_close: "Đóng",
    },
    en: {
      skip: "Skip to main content",
      nav_work: "Featured",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_about: "About",
      nav_contact: "Contact",
      hero_kicker: "HUIT · GPA 3.5 / 4.0 · Open to internships",
      hero_role: "IT Student · Full Stack & .NET Developer",
      hero_summary:
        "Third-year Information Technology student at HUIT (GPA 3.5/4.0). Building clean, tightly validated ASP.NET MVC web apps, C# WPF desktop software, and SQL Server systems ready for real-world use.",
      hero_cta_primary: "Explore 3D work",
      hero_cta_secondary: "GitHub (@th4nkf4t296)",
      hero_drag_hint: "Drag or click backdrop to interact with 3D",
      fact_school_label: "University",
      fact_gpa_label: "GPA",
      fact_tech_label: "Focus",
      work_title: "Selected work",
      work_sub: "Three flagship systems refined with lean code, strict domain validation, and clear user warnings.",
      ex1_meta: "ASP.NET MVC 5 · Web API · 3D .GLB · Group 7 (Lead)",
      ex1_desc:
        "Smartphone e-commerce & Admin system with interactive 3D models, VietQR, Gmail OTP, and Gemini AI. v2 adds strict image/3D upload validation, order-state transition guards, stock verification on order restoration, and inline Admin alerts.",
      ex2_title: "BookStore Manager",
      ex2_meta: "C# WPF · Entity Framework 6 · Crystal Reports · Group 6",
      ex2_desc:
        "Three-role desktop app (Admin, Sales, Inventory). v2 builds with 0 errors and 0 warnings, wraps checkout/restock in DB transactions, warns on below-cost sales, and confirms destructive actions.",
      ex3_title: "BanhMi POS & RBAC",
      ex3_meta: "SQL Server RBAC · Triggers · C# WPF MVVM · Group 14",
      ex3_desc:
        "3-tier SQL Server RBAC security paired with a WPF MVVM desktop client. v2 enforces column length limits, Vietnamese phone Regex, real-time stock checks, and >50% price-change warnings.",
      tab_nhasach: "BookStore WPF",
      tab_banhmi: "BanhMi RBAC",
      btn_case: "View details",
      btn_github: "GitHub source",
      proj_title: "Course projects",
      proj_role: "Faculty of Information Technology · Class 15DHTH03",
      proj_summary:
        "All 6 public repositories have been refactored and hardened: lean engineering, strict boundary validation, clear warnings, and automated self-checks for core logic.",
      proj_all_link: "View all repositories",
      st1_meta: "Web Programming · Group 7 (Lead)",
      st1_summary: "Fixed Admin Add/Edit Product bugs, added image/3D upload validation, guarded order state transitions, validated promo constraints, and added low-stock alerts.",
      st2_title: "BookStore Management Software",
      st2_meta: ".NET Technology · Group 6",
      st2_summary: "Zero build warnings, EF6 database transactions preventing negative stock, below-cost warnings, and confirmation prompts on deletes and cart clears.",
      st3_title: "BanhMi Sales & Inventory System",
      st3_meta: "Database Systems · Group 14",
      st3_summary: "3-tier SQL Server RBAC, CHAR(10)/NVARCHAR guards, Vietnamese phone Regex, >50% price-change alerts, and refreshed Amber/Obsidian UI.",
      st4_title: "Financial Manager — Personal Finance",
      st4_meta: "Python Programming · Group 3 (Lead)",
      st4_summary: "SHA-256 auth, unified date/amount validation, fixed user role permissions, negative-balance/duplicate/large-amount warnings, async FX fetch, and passing --test check.",
      st5_title: "English–Vietnamese AVL Dictionary",
      st5_meta: "Data Structures & Algorithms · C++",
      st5_summary: "Fixed root AVL balance bug in InsertAVLNode, safe line reading, ':' delimiter guard, edit & prefix search, ANSI colors, and passing --test self-check.",
      st6_title: "FatStore — Game Store Website",
      st6_meta: "Web Design · HTML5, CSS3 & JS",
      st6_summary: "Obsidian Gaming palette, 3D card tilt, localStorage cart capped at 5 per game, live search/filter/sort, and strict login/register validation with password strength meter.",
      skills_title: "Technical stack",
      sk1_title: "Frontend & 3D Web",
      sk2_title: "Backend & Databases",
      sk3_title: "Algorithms & Engineering",
      about_title: "About me",
      about_p1:
        "I am Dương Thành Phát, a third-year Information Technology student at HUIT in Ho Chi Minh City with a 3.5 / 4.0 GPA. Beyond web and desktop engineering, I enjoy film photography and the craft of interactive 3D interfaces.",
      about_p2:
        "I prioritize lean, readable code with strict validation and reliable error handling from day one. Currently seeking a Full Stack / .NET / Web Developer internship in Ho Chi Minh City.",
      about_gpa_desc: "Cumulative GPA",
      about_fact1: "Information Technology, 2024–2028",
      about_fact2: "Hardened projects on GitHub",
      about_link: "Browse GitHub repositories",
      about_caption: "Dương Thành Phát · HUIT · GPA 3.5 / 4.0",
      contact_title: "Contact me",
      contact_status: "Open to internships & project collaborations in Ho Chi Minh City, Vietnam.",
      contact_all_repos: "All projects",
      back_to_top: "Back to top",
      modal_features: "Highlights & v2 upgrades",
      modal_stack: "Tech stack",
      modal_open_repo: "Open repository on GitHub",
      modal_close: "Close",
    },
  };

  const CASES = {
    phonestore: {
      repo: "https://github.com/th4nkf4t296/PhoneStorePro-Nhom7",
      tech: ["C#", "ASP.NET MVC 5", "Web API 2", "EF6", "SQL Server", "3D .GLB", "Gemini AI", "VietQR"],
      vi: {
        kicker: "Lập trình Web · Nhóm 7 (Nhóm trưởng)",
        title: "PhoneStore Pro v2",
        summary: "Nền tảng thương mại điện tử và quản trị cửa hàng điện thoại ASP.NET MVC 5 kèm nâng cấp bảo mật & ràng buộc Admin.",
        highlights: [
          "Sửa triệt để lỗi Thêm/Sửa sản phẩm: gán NgayTao, kiểm tra đúng HinhChinh, đồng bộ GiaGoc/GiaBan, giới hạn TenMau (50) & MoTaNgan (500).",
          "Kiểm tra định dạng & dung lượng file upload ảnh (.png/.jpg/.jpeg/.webp <= 5MB) và file 3D (.glb/.gltf <= 40MB).",
          "Chặn chuyển đơn đã giao ngược trạng thái; kiểm tra đủ tồn kho mọi sản phẩm trước khi khôi phục đơn đã hủy.",
          "Kiểm tra chặt CK_KhuyenMai_* và bổ sung cảnh báo TempData['Warning'] + inline warning khi tồn kho <= 5.",
        ],
      },
      en: {
        kicker: "Web Programming · Group 7 (Lead)",
        title: "PhoneStore Pro v2",
        summary: "ASP.NET MVC 5 smartphone store & Admin platform hardened with strict domain guards and live alerts.",
        highlights: [
          "Fixed Admin Add/Edit Product root causes: NgayTao, raw HinhChinh, GiaGoc/GiaBan checks, TenMau (50) & MoTaNgan (500) caps.",
          "Validates image (.png/.jpg/.jpeg/.webp <= 5MB) and 3D model (.glb/.gltf <= 40MB) uploads.",
          "Blocks invalid backwards transitions from delivered orders; checks stock before restoring canceled orders.",
          "Enforces CK_KhuyenMai_* constraints and adds Amber TempData['Warning'] plus inline low-stock alerts.",
        ],
      },
    },
    nhasach: {
      repo: "https://github.com/th4nkf4t296/QuanLyNhaSach-Nhom6",
      tech: ["C#", "WPF / XAML", "EF6", "SQL Server", "Crystal Reports"],
      vi: {
        kicker: "Công nghệ .NET · Nhóm 6",
        title: "Quản Lý Nhà Sách v2",
        summary: "Phần mềm desktop WPF phân quyền 3 vai trò đạt 0 error, 0 warning sau nâng cấp.",
        highlights: [
          "Quản lý DbContext bằng using, dọn sạch cảnh báo biên dịch.",
          "Bọc thanh toán bán hàng và nhập kho trong Database.BeginTransaction(), kiểm tra lại tồn kho trực tiếp chống âm kho.",
          "Cảnh báo bán lỗ (GiaBan < GiaNhap), sách sắp hết hàng <= 5, đơn giá nhập 0₫ và mật khẩu mặc định.",
          "Kiểm tra Regex SĐT, tuổi nhân viên (16–75), năm xuất bản và hộp thoại xác nhận trước thao tác xóa/hủy giỏ.",
        ],
      },
      en: {
        kicker: ".NET Technology · Group 6",
        title: "BookStore Manager v2",
        summary: "Three-role C# WPF bookstore application building cleanly with 0 errors and 0 warnings.",
        highlights: [
          "Scoped DbContext usage with using blocks and removed dead fields.",
          "Wrapped sales and restock writes in Database.BeginTransaction() with real-time stock checks.",
          "Warns on below-cost pricing, low stock (<= 5), zero import price, and default passwords.",
          "Enforces phone Regex, staff age range (16–75), valid publish year, and delete/cancel confirmations.",
        ],
      },
    },
    banhmi: {
      repo: "https://github.com/th4nkf4t296/QuanLyBanBanhMi-HQTCSDL",
      tech: ["SQL Server", "RBAC", "Triggers", "Stored Procedures", "C# WPF", "MVVM"],
      vi: {
        kicker: "Hệ Quản Trị CSDL · Nhóm 14",
        title: "Quản Lý Bán Bánh Mì RBAC v2",
        summary: "Hệ thống bảo mật RBAC 3 tầng trên SQL Server tích hợp cảnh báo nghiệp vụ ngay trên WPF MVVM.",
        highlights: [
          "Kiểm tra giới hạn cột CHAR(10)/NVARCHAR(100/255), trùng khóa chính và giá bán/nhập > 0.",
          "Kiểm tra Regex SĐT Việt Nam khi thêm khách hàng và tra cứu lịch sử mua.",
          "Kiểm tra tồn kho thực tế trước khi bán, cảnh báo tồn kho <= 5, bán > 50 cái, nhập >= 10M₫ và đổi giá > 50%.",
          "Bọc toàn bộ ADO.NET connection/command/reader trong using và làm mới sidebar Amber/Obsidian.",
        ],
      },
      en: {
        kicker: "Database Systems · Group 14",
        title: "BanhMi POS & RBAC v2",
        summary: "3-tier SQL Server RBAC system paired with a hardened C# WPF MVVM client.",
        highlights: [
          "Validates CHAR(10)/NVARCHAR(100/255) limits, duplicate keys, and positive prices.",
          "Enforces Vietnamese phone Regex for customer creation and history lookups.",
          "Checks real-time stock before checkout and warns on low stock (<= 5), bulk orders (> 50), >= 10M imports, and > 50% price swings.",
          "Disposes all ADO.NET resources cleanly with an updated Amber/Obsidian sidebar.",
        ],
      },
    },
  };

  const MOOD_ORDER = ["aurora", "solaris", "emerald"];
  const MOOD_LABELS = { aurora: "Aurora", solaris: "Solaris", emerald: "Emerald" };
  let lang = "vi";
  let mood = MOOD_ORDER.includes(document.documentElement.dataset.mood)
    ? document.documentElement.dataset.mood
    : "aurora";

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next;
    const dict = I18N[next];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById("lang-toggle").textContent = next === "vi" ? "English" : "Tiếng Việt";
  }
  document.getElementById("lang-toggle")?.addEventListener("click", () => applyLang(lang === "vi" ? "en" : "vi"));

  // 3-Studio Lighting & Palette Mood Cycle (Aurora -> Solaris -> Emerald)
  document.getElementById("mood-toggle")?.addEventListener("click", () => {
    mood = MOOD_ORDER[(MOOD_ORDER.indexOf(mood) + 1) % MOOD_ORDER.length];
    document.documentElement.dataset.mood = mood;
    const label = document.getElementById("mood-label");
    if (label) label.textContent = MOOD_LABELS[mood];
    window.dispatchEvent(new CustomEvent("portfolio:mood", { detail: mood }));
  });

  // Mobile Menu
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }));
  }

  // Exhibit Tabs
  const exhibits = Array.from(document.querySelectorAll(".exhibit"));
  const dots = Array.from(document.querySelectorAll(".exhibit-dot"));
  dots.forEach((btn) => btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.gotoExhibit);
    exhibits.forEach((el, i) => el.classList.toggle("is-active", i === idx));
    dots.forEach((b, i) => {
      b.classList.toggle("is-active", i === idx);
      b.setAttribute("aria-selected", String(i === idx));
    });
  }));

  // Case Modal
  const dialog = document.getElementById("case-dialog");
  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = CASES[btn.dataset.openCase];
      if (!item || !dialog) return;
      const t = item[lang];
      document.getElementById("case-kicker").textContent = t.kicker;
      document.getElementById("case-title").textContent = t.title;
      document.getElementById("case-summary").textContent = t.summary;
      const hl = document.getElementById("case-highlights");
      hl.innerHTML = "";
      t.highlights.forEach((x) => { const li = document.createElement("li"); li.textContent = x; hl.appendChild(li); });
      const tc = document.getElementById("case-tech");
      tc.innerHTML = "";
      item.tech.forEach((x) => { const li = document.createElement("li"); li.textContent = x; tc.appendChild(li); });
      document.getElementById("case-repo-link").href = item.repo;
      dialog.showModal();
    });
  });
  ["case-close", "case-close-btn"].forEach((id) => document.getElementById(id)?.addEventListener("click", () => dialog?.close()));
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  // Pointer-reactive Spotlight Glass & Magnetic Primary Buttons (hover devices only)
  const canHover = matchMedia("(hover: hover)").matches;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canHover) {
    document.querySelectorAll(".spotlight-card").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  // Subtle 3D tilt on featured visuals & portrait + magnetic CTA
  if (!reducedMotion && canHover) {
    document.querySelectorAll(".tilt-card").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1200px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
      }, { passive: true });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });

    document.querySelectorAll(".button-primary").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }, { passive: true });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  // GSAP 3 + ScrollTrigger Choreography (graceful no-op if CDN unavailable)
  const initMotion = () => {
    if (!window.gsap || !window.ScrollTrigger) return;
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-kicker, .hero-role, .profile-summary, .hero-cta, .hero-facts > div", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.065,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.set(".story", { y: 26, opacity: 0 });
      ScrollTrigger.batch(".story", {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }),
      });

      gsap.from(".stack-layer", {
        x: -18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".stack-layers",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".about-portrait, .about-facts > div", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#about",
          start: "top 84%",
          once: true,
        },
      });

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMotion, { once: true });
  } else {
    initMotion();
  }

  // Scroll Progress, Active Nav Spy & Skill Highlight
  const progressBar = document.getElementById("site-progress");
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-nav]"));
  const sections = ["work", "projects", "expertise", "about", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
  const stackLayers = Array.from(document.querySelectorAll(".stack-layer"));

  const onScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;

    const spyY = window.scrollY + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of sections) if (sec.offsetTop <= spyY) activeId = sec.id;
    navLinks.forEach((a) => {
      if (a.dataset.nav === activeId) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    if (stackLayers.length) {
      const mid = window.innerHeight * 0.52;
      let best = 0, dist = Infinity;
      stackLayers.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      stackLayers.forEach((el, i) => el.classList.toggle("is-active", i === best));
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
