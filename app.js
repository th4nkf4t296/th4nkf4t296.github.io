(() => {
  "use strict";

  // =========================================================================
  // 1. i18n (VI <-> EN)
  // =========================================================================
  const I18N = {
    vi: {
      skip: "Bỏ qua đến nội dung chính",
      nav_work: "Đồ án nổi bật",
      nav_projects: "Đồ án môn học",
      nav_skills: "Kỹ năng",
      nav_about: "Về tôi",
      nav_contact: "Liên hệ",
      hero_role: "Sinh viên CNTT · Full Stack & .NET Developer",
      hero_summary:
        "Mình là sinh viên năm ba ngành Công nghệ Thông tin tại Trường Đại học Công Thương TP.HCM (HUIT). Mình tập trung xây dựng các ứng dụng web ASP.NET MVC, phần mềm desktop WPF, và hệ thống cơ sở dữ liệu SQL Server có cấu trúc rõ ràng, dễ bảo trì và giải quyết bài toán thực tế.",
      hero_cta_primary: "Khám phá đồ án nổi bật",
      hero_cta_secondary: "Xem GitHub (@th4nkf4t296)",
      fact_school_label: "Trường học",
      fact_school_val: "ĐH Công Thương TP.HCM (HUIT)",
      fact_major_label: "Chuyên ngành",
      fact_major_val: "Công nghệ Thông tin · 2024–2028",
      fact_tech_label: "Công nghệ chính",
      work_title: "Đồ án nổi bật",
      work_sub:
        "Ba đồ án tiêu biểu thể hiện khả năng xây dựng full-stack web, ứng dụng desktop và thiết kế cơ sở dữ liệu.",
      ex1_kicker: "E-commerce & Quản trị · Lập trình Web (Nhóm 7 — Nhóm trưởng)",
      ex1_desc:
        "Hệ thống quản lý & bán điện thoại di động ASP.NET MVC 5 kèm RESTful Web API, mô hình sản phẩm 3D (.glb), giỏ hàng AJAX, thanh toán VietQR, xác thực OTP Gmail và trợ lý AI Gemini. Đã rà soát và sửa triệt để lỗi thêm/sửa sản phẩm phía Admin.",
      ex2_kicker: "Desktop App · Công nghệ .NET (Nhóm 6)",
      ex2_title: "Quản Lý Nhà Sách",
      ex2_desc:
        "Phần mềm desktop C# WPF kết nối SQL Server qua Entity Framework 6, hỗ trợ phân quyền 3 vai trò (Admin, Nhân viên bán hàng, Thủ kho), lập hóa đơn bán/nhập và xuất báo cáo Crystal Reports.",
      ex3_kicker: "Cơ sở dữ liệu · Hệ Quản Trị CSDL (Nhóm 14)",
      ex3_title: "Quản Lý Bán Bánh Mì (RBAC)",
      ex3_desc:
        "Hệ thống bán hàng & kho tích hợp bảo mật RBAC 3 tầng ngay trên SQL Server (db_owner, Role_BanHang, Role_ThuKho), Stored Procedures, Triggers tự động trừ tồn kho và giao diện C# WPF MVVM.",
      tab_nhasach: "Nhà Sách WPF",
      tab_banhmi: "Bánh Mì RBAC",
      btn_case: "Xem chi tiết đồ án",
      btn_github: "Mã nguồn GitHub ↗",
      proj_title: "Đồ án môn học",
      proj_role: "Khoa Công nghệ Thông tin · Lớp 15DHTH03",
      proj_period: "2024 — Hiện tại",
      proj_summary:
        "Tổng hợp 6 đồ án môn học đã hoàn thiện từ năm nhất đến năm ba, trải dài từ cấu trúc dữ liệu C++, ứng dụng Python, thiết kế web tĩnh cho tới hệ thống SQL Server và ASP.NET MVC full-stack. Tất cả mã nguồn đều đã làm sạch và công khai trên GitHub.",
      proj_all_link: "Mở tất cả repository ↗",
      st1_kicker: "Lập trình Web · Đồ án nhóm 7 (Nhóm trưởng)",
      st1_summary:
        "Website thương mại điện tử và quản trị cửa hàng điện thoại hoàn chỉnh, tích hợp RESTful Web API, mô hình 3D xoay 360°, trợ lý ảo AI và quy trình đặt hàng – xác thực OTP qua Gmail.",
      st1_p1_t: "Phía người dùng",
      st1_p1_d: "Tìm kiếm không dấu, lọc đa tiêu chí, so sánh máy, xem 3D .glb, giỏ hàng AJAX & VietQR.",
      st1_p2_t: "Quản trị Admin",
      st1_p2_d: "Biểu đồ doanh thu đa chỉ số, CRUD sản phẩm/loại/hãng/đơn hàng, in hóa đơn & phân quyền.",
      st1_p3_t: "Bản sửa lỗi Admin",
      st1_p3_d: "Khắc phục lỗi NgayTao, HinhChinh rỗng, CK_SanPham_GiaBan, cắt chuỗi TenMau & thêm kiểm tra EF.",
      st2_kicker: "Công nghệ .NET · Nhóm 6",
      st2_title: "Phần Mềm Quản Lý Nhà Sách",
      st2_summary:
        "Ứng dụng desktop C# WPF quản lý nghiệp vụ bán sách, nhập kho, danh mục sách/NXB/nhà cung cấp và thống kê doanh thu định kỳ.",
      st2_p1_t: "Phân quyền vai trò",
      st2_p1_d: "Đăng nhập tách biệt Admin, Nhân viên bán hàng và Nhân viên thủ kho.",
      st2_p2_t: "Bán & Nhập kho",
      st2_p2_d: "Lập hóa đơn bán, hóa đơn nhập kèm chi tiết và tính tổng tiền tự động.",
      st2_p3_t: "Báo cáo thống kê",
      st2_p3_d: "Xuất báo cáo chuyên nghiệp trực tiếp từ SQL Server bằng Crystal Reports.",
      st3_kicker: "Hệ Quản Trị CSDL · Nhóm 14",
      st3_title: "Hệ Thống Quản Lý Bán Bánh Mì",
      st3_summary:
        "Đề tài tập trung sâu vào thiết kế, ràng buộc toàn vẹn và bảo mật dữ liệu tại tầng SQL Server, kết nối ứng dụng WPF theo kiến trúc MVVM.",
      st3_p1_t: "RBAC 3 tầng",
      st3_p1_d: "Thiết lập Login/User/Role SQL Server (db_owner, Role_BanHang, Role_ThuKho).",
      st3_p2_t: "T-SQL nghiệp vụ",
      st3_p2_d: "Cài đặt Stored Procedures, Triggers cập nhật tồn kho và Views thống kê.",
      st3_p3_t: "Ứng dụng WPF",
      st3_p3_d: "Tách bạch View/ViewModel/Model dễ mở rộng cho màn hình bán hàng & nhập kho.",
      st4_kicker: "Lập trình Python · Nhóm 3 (Nhóm trưởng)",
      st4_title: "Financial Manager — Quản Lý Tài Chính Cá Nhân",
      st4_summary:
        "Ứng dụng desktop Python sử dụng Tkinter giúp theo dõi thu chi cá nhân, tự động đồng bộ tỷ giá USD/VND từ Internet và sao lưu dữ liệu JSON an toàn.",
      st4_p1_t: "Giao diện Dashboard",
      st4_p1_d: "Thiết kế layout Tkinter, custom style/button và bảng Treeview tính tổng thu/chi.",
      st4_p2_t: "Tỷ giá realtime",
      st4_p2_d: "Gọi API qua requests để cập nhật tỷ giá USD/VND mới nhất khi khởi chạy.",
      st4_p3_t: "Phân quyền & Backup",
      st4_p3_d: "Hỗ trợ tài khoản Admin/User và tự động sao lưu file JSON mỗi khi thay đổi.",
      st5_kicker: "Cấu trúc Dữ liệu & Giải thuật · C++",
      st5_title: "Từ Điển Anh–Việt ứng dụng Cây AVL",
      st5_summary:
        "Chương trình từ điển Anh–Việt trên C++ sử dụng cây tìm kiếm nhị phân tự cân bằng AVL đảm bảo tốc độ tra cứu, thêm và xóa ổn định O(log n).",
      st5_p1_t: "Cân bằng tự động",
      st5_p1_d: "Cài đặt đầy đủ 4 phép quay LL, RR, LR, RL duy trì hệ số cân bằng [-1, 1].",
      st5_p2_t: "Xử lý từ điển",
      st5_p2_d: "Đọc/ghi dữ liệu dic.txt, chuẩn hóa chuỗi nhập và hỗ trợ CRUD từ vựng.",
      st5_p3_t: "Hiệu năng ổn định",
      st5_p3_d: "Tránh suy biến cây nhị phân thành danh sách liên kết khi nạp dữ liệu đã sắp xếp.",
      st6_kicker: "Thiết kế Web · HTML5 & CSS3",
      st6_title: "FatStore — Website Cửa Hàng Game",
      st6_summary:
        "Website cửa hàng game phong cách hiện đại với trang chủ showcase, danh mục sản phẩm, các trang chi tiết riêng cho từng tựa game và giao diện đăng nhập/đăng ký.",
      st6_p1_t: "Layout & Responsive",
      st6_p1_d: "Thiết kế hoàn toàn bằng HTML5 ngữ nghĩa và CSS3 thuần hiển thị gọn trên nhiều màn hình.",
      st6_p2_t: "Trang chi tiết game",
      st6_p2_d: "Xây dựng 6 trang chi tiết riêng (Cyberpunk 2077, Elden Ring, RDR2, God of War, GTA V, Witcher 3).",
      st6_p3_t: "Luồng trang đầy đủ",
      st6_p3_d: "Điều hướng liền mạch giữa Trang chủ, Sản phẩm, Giới thiệu, Đăng nhập & Đăng ký.",
      skills_title: "Kỹ năng kỹ thuật",
      sk1_title: "Frontend & Giao diện",
      sk2_title: "Backend & Cơ sở dữ liệu",
      sk3_title: "Thuật toán & Công cụ",
      about_title: "Về tôi",
      about_p1:
        "Mình là sinh viên năm ba ngành Công nghệ Thông tin tại Trường Đại học Công Thương TP.HCM (HUIT). Mình thích việc kết nối đầy đủ các lớp của một sản phẩm — từ giao diện người dùng rõ ràng, logic xử lý phía backend, cho tới thiết kế cơ sở dữ liệu chặt chẽ và bảo mật.",
      about_p2:
        "Hiện tại mình đang hướng tới cơ hội thực tập Full Stack / .NET / Web Developer để đóng góp vào sản phẩm thực tế, học hỏi quy trình làm việc chuyên nghiệp và hoàn thiện kỹ năng mỗi ngày. Các thành tích, cuộc thi và chứng chỉ sẽ được mình cập nhật thêm trong thời gian tới.",
      about_fact1: "Công nghệ Thông tin, 2024–2028",
      about_fact2: "Đồ án môn học trên GitHub",
      about_link: "Xem kho mã nguồn trên GitHub ↗",
      about_caption: "Dương Thành Phát — Sinh viên CNTT, HUIT",
      contact_title: "Liên hệ",
      contact_status: "Sẵn sàng cho cơ hội thực tập & hợp tác dự án tại TP. Hồ Chí Minh, Việt Nam.",
      contact_all_repos: "Tất cả đồ án",
      back_to_top: "Về đầu trang ↑",
      modal_features: "Điểm nổi bật kỹ thuật",
      modal_stack: "Công nghệ sử dụng",
      modal_open_repo: "Mở mã nguồn trên GitHub ↗",
      modal_close: "Đóng"
    },
    en: {
      skip: "Skip to main content",
      nav_work: "Selected work",
      nav_projects: "Course projects",
      nav_skills: "Skills",
      nav_about: "About",
      nav_contact: "Contact",
      hero_role: "IT Student · Full Stack & .NET Developer",
      hero_summary:
        "I am a third-year Information Technology student at Ho Chi Minh City University of Industry and Trade (HUIT). I build ASP.NET MVC web applications, C# WPF desktop software, and structured SQL Server database systems focused on reliability and real-world workflows.",
      hero_cta_primary: "Explore selected work",
      hero_cta_secondary: "View GitHub (@th4nkf4t296)",
      fact_school_label: "University",
      fact_school_val: "HUIT — Ho Chi Minh City",
      fact_major_label: "Major",
      fact_major_val: "Information Technology · 2024–2028",
      fact_tech_label: "Primary stack",
      work_title: "Selected work",
      work_sub:
        "Three flagship academic projects highlighting full-stack web engineering, desktop development, and database security.",
      ex1_kicker: "E-commerce & Admin · Web Programming (Group 7 — Team Lead)",
      ex1_desc:
        "Smartphone retail and store management platform built with ASP.NET MVC 5, RESTful Web API, interactive 3D (.glb) product viewer, AJAX cart, VietQR payments, Gmail OTP verification, and Gemini AI assistant. Includes a complete fix for the Admin Add/Edit Product workflow.",
      ex2_kicker: "Desktop App · .NET Technology (Group 6)",
      ex2_title: "BookStore Manager",
      ex2_desc:
        "C# WPF desktop software backed by SQL Server and Entity Framework 6, featuring three role levels (Admin, Sales Staff, Inventory Clerk), sales/import invoicing, and Crystal Reports analytics.",
      ex3_kicker: "Database Systems · DBMS Course (Group 14)",
      ex3_title: "BanhMi POS & RBAC",
      ex3_desc:
        "Bakery sales and inventory system featuring 3-tier SQL Server RBAC security (db_owner, Role_BanHang, Role_ThuKho), Stored Procedures, automatic stock Triggers, and a C# WPF MVVM client.",
      tab_nhasach: "BookStore WPF",
      tab_banhmi: "BanhMi RBAC",
      btn_case: "View project details",
      btn_github: "GitHub source ↗",
      proj_title: "Course projects",
      proj_role: "Faculty of Information Technology · Class 15DHTH03",
      proj_period: "2024 — Present",
      proj_summary:
        "A curated archive of 6 academic projects from year one to year three — spanning C++ data structures, Python desktop tools, static web design, SQL Server RBAC systems, and full-stack ASP.NET MVC. All repositories are cleaned and publicly available on GitHub.",
      proj_all_link: "Open all repositories ↗",
      st1_kicker: "Web Programming · Group 7 (Team Lead)",
      st1_summary:
        "Complete smartphone e-commerce store and Admin dashboard integrating RESTful Web API, interactive 3D models, an AI shopping assistant, and Gmail OTP checkout flows.",
      st1_p1_t: "Customer storefront",
      st1_p1_d: "Accent-insensitive search, multi-filter catalog, device comparison, 3D .glb viewer, AJAX cart & VietQR.",
      st1_p2_t: "Admin dashboard",
      st1_p2_d: "Multi-metric revenue charts, full CRUD for products/categories/brands/orders, invoices & RBAC.",
      st1_p3_t: "Admin bug fix",
      st1_p3_d: "Resolved missing NgayTao, null HinhChinh, CK_SanPham_GiaBan check violation, TenMau length cap & EF error handling.",
      st2_kicker: ".NET Technology · Group 6",
      st2_title: "BookStore Management Software",
      st2_summary:
        "C# WPF desktop application managing bookstore sales, inventory imports, publishers/suppliers, and periodic revenue reports.",
      st2_p1_t: "Role-based access",
      st2_p1_d: "Dedicated login workflows for Admin, Sales Staff, and Inventory Clerks.",
      st2_p2_t: "Sales & Stock",
      st2_p2_d: "Creates sales and import invoices with line-item details and automatic totals.",
      st2_p3_t: "Reporting",
      st2_p3_d: "Generates printable revenue and stock reports directly via Crystal Reports.",
      st3_kicker: "Database Management · Group 14",
      st3_title: "BanhMi Sales & Inventory System",
      st3_summary:
        "Database-first project emphasizing relational integrity, T-SQL business logic, and SQL Server RBAC connected to a WPF MVVM desktop app.",
      st3_p1_t: "3-Tier RBAC",
      st3_p1_d: "Enforces SQL Server logins, users, and roles (db_owner, Role_BanHang, Role_ThuKho).",
      st3_p2_t: "T-SQL logic",
      st3_p2_d: "Implements Stored Procedures, stock-sync Triggers, and reporting Views.",
      st3_p3_t: "WPF MVVM client",
      st3_p3_d: "Clean separation of Views, ViewModels, and Models for sales and inventory screens.",
      st4_kicker: "Python Programming · Group 3 (Team Lead)",
      st4_title: "Financial Manager — Personal Finance App",
      st4_summary:
        "Python Tkinter desktop app for tracking personal income and expenses with realtime USD/VND exchange rates and automatic JSON backups.",
      st4_p1_t: "Dashboard UI",
      st4_p1_d: "Custom Tkinter theme, styled controls, and Treeview ledger summarizing totals.",
      st4_p2_t: "Realtime FX rates",
      st4_p2_d: "Fetches live USD/VND rates via requests upon startup.",
      st4_p3_t: "Auth & Auto-backup",
      st4_p3_d: "Supports Admin/User accounts and creates automatic JSON snapshots on updates.",
      st5_kicker: "Data Structures & Algorithms · C++",
      st5_title: "English–Vietnamese AVL Tree Dictionary",
      st5_summary:
        "C++ console dictionary backed by a self-balancing AVL binary search tree guaranteeing O(log n) search, insertion, and deletion.",
      st5_p1_t: "Self-balancing",
      st5_p1_d: "Implements LL, RR, LR, and RL rotations keeping balance factors within [-1, 1].",
      st5_p2_t: "Dictionary I/O",
      st5_p2_d: "Loads and persists dic.txt with string normalization and full CRUD operations.",
      st5_p3_t: "Predictable speed",
      st5_p3_d: "Prevents BST degeneration even when importing pre-sorted word lists.",
      st6_kicker: "Web Design · HTML5 & CSS3",
      st6_title: "FatStore — Game Store Website",
      st6_summary:
        "Modern static game storefront featuring a showcase landing page, catalog grid, individual game detail pages, and authentication UI.",
      st6_p1_t: "Pure HTML/CSS",
      st6_p1_d: "Built with semantic HTML5 and responsive CSS3 without heavy frameworks.",
      st6_p2_t: "Detail pages",
      st6_p2_d: "Includes 6 dedicated game pages (Cyberpunk 2077, Elden Ring, RDR2, God of War, GTA V, Witcher 3).",
      st6_p3_t: "Full navigation",
      st6_p3_d: "Smooth multi-page flow across Home, Games, About, Login, and Register.",
      skills_title: "Technical capabilities",
      sk1_title: "Frontend & Interfaces",
      sk2_title: "Backend & Databases",
      sk3_title: "Algorithms & Tooling",
      about_title: "About me",
      about_p1:
        "I am a third-year Information Technology student at HUIT in Ho Chi Minh City. I enjoy connecting every layer of a product — from clean user interfaces and reliable backend logic to well-structured, secure databases.",
      about_p2:
        "I am currently looking for a Full Stack / .NET / Web Developer internship where I can contribute to real products, learn professional engineering practices, and grow continuously. Awards, competitions, and certifications will be added here soon.",
      about_fact1: "Information Technology, 2024–2028",
      about_fact2: "Course projects on GitHub",
      about_link: "Browse repositories on GitHub ↗",
      about_caption: "Dương Thành Phát — IT Student, HUIT",
      contact_title: "Contact me",
      contact_status: "Open to internships & project collaborations in Ho Chi Minh City, Vietnam.",
      contact_all_repos: "All projects",
      back_to_top: "Back to top ↑",
      modal_features: "Technical highlights",
      modal_stack: "Tech stack",
      modal_open_repo: "Open repository on GitHub ↗",
      modal_close: "Close"
    }
  };

  const CASES = {
    phonestore: {
      repo: "https://github.com/th4nkf4t296/PhoneStorePro-Nhom7",
      tech: ["C#", "ASP.NET MVC 5", "ASP.NET Web API 2", "Entity Framework 6", "SQL Server", "Bootstrap 5", "3D .GLB", "Gemini AI", "VietQR"],
      vi: {
        kicker: "Lập trình Web · Đồ án nhóm 7 (Nhóm trưởng)",
        title: "PhoneStore Pro — Quản Lý & Bán Điện Thoại",
        summary: "Hệ thống thương mại điện tử và trang quản trị bán điện thoại di động đầy đủ luồng nghiệp vụ khách hàng lẫn Admin, kèm RESTful Web API và mô hình 3D tương tác.",
        highlights: [
          "Tìm kiếm không dấu, lọc đa tiêu chí, so sánh cấu hình và xem mô hình sản phẩm 3D (.glb).",
          "Giỏ hàng AJAX không tải lại trang, áp mã giảm giá, thanh toán VietQR / MoMo / COD và xác thực OTP Gmail.",
          "Trợ lý ảo tư vấn sản phẩm tích hợp Gemini AI (có fallback thông minh khi chạy offline).",
          "Đã sửa triệt để lỗi Thêm/Sửa sản phẩm phía Admin: gán NgayTao/NgayCapNhat, kiểm tra đúng cột HinhChinh, đồng bộ GiaGoc/GiaBan tránh vi phạm CK_SanPham_GiaBan, cắt an toàn TenMau (50 ký tự) & MoTaNgan (500 ký tự)."
        ]
      },
      en: {
        kicker: "Web Programming · Group 7 (Team Lead)",
        title: "PhoneStore Pro — Smartphone E-Commerce",
        summary: "Full-featured smartphone storefront and Admin portal built on ASP.NET MVC 5, Entity Framework 6, SQL Server, RESTful Web API, and interactive 3D models.",
        highlights: [
          "Accent-insensitive search, multi-facet filtering, specification comparison, and 3D (.glb) model viewer.",
          "AJAX shopping cart, promo codes, VietQR / MoMo / COD checkout, and Gmail SMTP OTP authentication.",
          "Gemini AI shopping assistant with smart database fallback when offline.",
          "Fixed Admin Add/Edit Product bugs: populated required NgayTao/NgayCapNhat, checked raw HinhChinh instead of fallback getter, enforced CK_SanPham_GiaBan (GiaBan <= GiaGoc), capped TenMau/MoTaNgan lengths, and added EF validation handling."
        ]
      }
    },
    nhasach: {
      repo: "https://github.com/th4nkf4t296/QuanLyNhaSach-Nhom6",
      tech: ["C#", "WPF / XAML", "Entity Framework 6", "SQL Server", "Crystal Reports"],
      vi: {
        kicker: "Công nghệ .NET · Đồ án nhóm 6",
        title: "Phần Mềm Quản Lý Nhà Sách",
        summary: "Ứng dụng desktop quản lý cửa hàng sách trọn gói, hỗ trợ phân quyền 3 nhóm người dùng và xuất báo cáo thống kê qua Crystal Reports.",
        highlights: [
          "Đăng nhập và phân quyền chi tiết cho Admin, Nhân viên bán hàng và Nhân viên thủ kho.",
          "Quản lý sách, thể loại, nhà xuất bản, nhà cung cấp và tìm kiếm nhanh theo nhiều tiêu chí.",
          "Lập hóa đơn bán hàng & hóa đơn nhập kho kèm chi tiết và tính tổng tiền tự động.",
          "Thiết kế mẫu báo cáo thống kê chuyên nghiệp bằng Crystal Reports."
        ]
      },
      en: {
        kicker: ".NET Technology · Group 6",
        title: "BookStore Management Software",
        summary: "Desktop bookstore management system built with C# WPF, Entity Framework 6, SQL Server, and Crystal Reports.",
        highlights: [
          "Three-role authentication separating Admin, Sales Staff, and Inventory Clerks.",
          "Full CRUD for books, categories, publishers, suppliers, and instant search.",
          "Sales and stock-import invoicing with line-item details and automatic totals.",
          "Integrated printable reports generated directly with Crystal Reports."
        ]
      }
    },
    banhmi: {
      repo: "https://github.com/th4nkf4t296/QuanLyBanBanhMi-HQTCSDL",
      tech: ["SQL Server", "T-SQL", "RBAC", "Triggers", "Stored Procedures", "C# WPF", "MVVM"],
      vi: {
        kicker: "Hệ Quản Trị CSDL · Đồ án nhóm 14",
        title: "Hệ Thống Quản Lý Bán Bánh Mì (RBAC)",
        summary: "Hệ thống bán hàng nhấn mạnh thiết kế CSDL chuẩn hóa, xử lý nghiệp vụ ngay tại SQL Server và phân quyền bảo mật RBAC 3 tầng.",
        highlights: [
          "Thiết kế đầy đủ khóa chính, khóa ngoại, CHECK/UNIQUE constraints trong QLBANBANHMI.sql.",
          "Cài đặt Stored Procedures, Triggers tự động cập nhật tồn kho và Views thống kê doanh thu.",
          "Bảo mật 3 tầng bằng SQL Server Logins/Users/Roles: db_owner, Role_BanHang, Role_ThuKho.",
          "Ứng dụng Desktop C# WPF áp dụng mô hình MVVM gọn gàng, tách biệt dữ liệu và giao diện."
        ]
      },
      en: {
        kicker: "Database Management · Group 14",
        title: "BanhMi Sales & Inventory (RBAC)",
        summary: "Database-centric sales and inventory platform implementing 3-tier SQL Server RBAC security and T-SQL automation connected to a WPF MVVM client.",
        highlights: [
          "Normalized schema with strict primary/foreign keys and CHECK/UNIQUE constraints.",
          "Business logic implemented via Stored Procedures, stock-sync Triggers, and Views.",
          "3-tier RBAC security configured with SQL Server roles (db_owner, Role_BanHang, Role_ThuKho).",
          "Clean C# WPF desktop application structured with the MVVM pattern."
        ]
      }
    }
  };

  let currentLang = "vi";

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "vi" ? "English" : "Tiếng Việt";
  }

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLang(currentLang === "vi" ? "en" : "vi");
    });
  }

  // =========================================================================
  // 2. Mobile Menu Toggle
  // =========================================================================
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // =========================================================================
  // 3. Featured Exhibits Switcher
  // =========================================================================
  const exhibits = Array.from(document.querySelectorAll(".exhibit"));
  const exhibitDots = Array.from(document.querySelectorAll(".exhibit-dot"));
  function setExhibit(index) {
    exhibits.forEach((el, i) => el.classList.toggle("is-active", i === index));
    exhibitDots.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }
  exhibitDots.forEach((btn) => {
    btn.addEventListener("click", () => setExhibit(Number(btn.dataset.gotoExhibit)));
  });

  // =========================================================================
  // 4. Case Detail Modal Dialog
  // =========================================================================
  const dialog = document.getElementById("case-dialog");
  const caseKicker = document.getElementById("case-kicker");
  const caseTitle = document.getElementById("case-title");
  const caseSummary = document.getElementById("case-summary");
  const caseHighlights = document.getElementById("case-highlights");
  const caseTech = document.getElementById("case-tech");
  const caseRepoLink = document.getElementById("case-repo-link");

  function openCase(id) {
    const item = CASES[id];
    if (!item || !dialog) return;
    const t = item[currentLang];
    caseKicker.textContent = t.kicker;
    caseTitle.textContent = t.title;
    caseSummary.textContent = t.summary;
    caseHighlights.innerHTML = "";
    t.highlights.forEach((h) => {
      const li = document.createElement("li");
      li.textContent = h;
      caseHighlights.appendChild(li);
    });
    caseTech.innerHTML = "";
    item.tech.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      caseTech.appendChild(li);
    });
    caseRepoLink.href = item.repo;
    dialog.showModal();
  }

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase));
  });
  ["case-close", "case-close-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el && dialog) el.addEventListener("click", () => dialog.close());
  });
  if (dialog) {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // Portrait image fallback
  const portraitImg = document.getElementById("portrait-img");
  const portraitFallback = document.getElementById("portrait-fallback");
  if (portraitImg && portraitFallback) {
    portraitImg.addEventListener("error", () => {
      portraitImg.style.display = "none";
      portraitFallback.hidden = false;
    });
  }

  // =========================================================================
  // 5. Scroll Progress, Active Nav Spy & Skill Layer Highlight
  // =========================================================================
  const progressBar = document.getElementById("site-progress");
  const sections = ["work", "projects", "expertise", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll(".site-nav a[data-nav]"));
  const stackLayers = Array.from(document.querySelectorAll(".stack-layer"));

  let scrollPct = 0;
  function updateScrollUI() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    scrollPct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${scrollPct.toFixed(4)})`;
    }

    const spyY = window.scrollY + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= spyY) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      if (a.dataset.nav === activeId) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    // Highlight nearest skill layer
    if (stackLayers.length) {
      const mid = window.innerHeight * 0.52;
      let bestIdx = 0;
      let bestDist = Infinity;
      stackLayers.forEach((layer, idx) => {
        const rect = layer.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const d = Math.abs(center - mid);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      stackLayers.forEach((layer, idx) => layer.classList.toggle("is-active", idx === bestIdx));
    }
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // =========================================================================
  // 6. Pointer Glow & Dot
  // =========================================================================
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const glow = document.getElementById("pointer-glow");
  const dot = document.getElementById("pointer-dot");

  let mx = window.innerWidth * 0.65;
  let my = window.innerHeight * 0.35;
  let gx = mx, gy = my, dx = mx, dy = my;

  if (!reducedMotion && finePointer && glow && dot) {
    window.addEventListener(
      "pointermove",
      (e) => {
        document.body.classList.add("has-pointer");
        mx = e.clientX;
        my = e.clientY;
      },
      { passive: true }
    );
  }

  // =========================================================================
  // 7. Ambient Deep-Space Canvas (Starfield + Ringed Planet + Orbital Rings)
  // =========================================================================
  const canvas = document.getElementById("space-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1;
    let stars = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(180, Math.floor((w * h) / 7800));
      stars = Array.from({ length: count }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((seed * 17 + 131) % 233280) / 233280;
        const r3 = ((seed * 31 + 97) % 233280) / 233280;
        return {
          x: r1 * w,
          y: r2 * h,
          size: 0.6 + r3 * 1.65,
          depth: 0.2 + r3 * 0.9,
          alpha: 0.25 + r3 * 0.65,
          phase: r1 * Math.PI * 2
        };
      });
    }
    window.addEventListener("resize", resize);
    resize();

    function drawPlanet(t) {
      const px = w * 0.78 - scrollPct * w * 0.08 + (mx / w - 0.5) * -28;
      const py = h * 0.42 - scrollPct * h * 0.1 + (my / h - 0.5) * -18;
      const radius = Math.min(w, h) * 0.17;

      // Ambient halo
      const halo = ctx.createRadialGradient(px, py, radius * 0.4, px, py, radius * 2.3);
      halo.addColorStop(0, "rgba(91, 140, 255, 0.2)");
      halo.addColorStop(0.5, "rgba(124, 200, 255, 0.06)");
      halo.addColorStop(1, "rgba(5, 10, 22, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(px, py, radius * 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Back orbital ring
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28 + scrollPct * 0.18);
      ctx.strokeStyle = "rgba(124, 200, 255, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.95, radius * 0.46, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(91, 140, 255, 0.12)";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.68, radius * 0.39, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Planet sphere
      const sphere = ctx.createRadialGradient(
        px - radius * 0.35,
        py - radius * 0.32,
        radius * 0.12,
        px,
        py,
        radius
      );
      sphere.addColorStop(0, "#24437a");
      sphere.addColorStop(0.45, "#0f1e3a");
      sphere.addColorStop(1, "#050a16");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();

      // Crisp rim light
      ctx.strokeStyle = "rgba(124, 200, 255, 0.28)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, radius, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();

      // Front orbital ring + glowing node
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28 + scrollPct * 0.18);
      ctx.strokeStyle = "rgba(124, 200, 255, 0.34)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.95, radius * 0.46, 0, 0, Math.PI);
      ctx.stroke();
      ctx.strokeStyle = "rgba(91, 140, 255, 0.16)";
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.68, radius * 0.39, 0, 0, Math.PI);
      ctx.stroke();

      // Orbiting satellite dot
      const ang = t * 0.00035 + scrollPct * 3.2;
      const sx = Math.cos(ang) * radius * 1.95;
      const sy = Math.sin(ang) * radius * 0.46;
      ctx.fillStyle = "#b3deff";
      ctx.shadowColor = "#7cc8ff";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function render(t) {
      ctx.clearRect(0, 0, w, h);

      // Stars with parallax
      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(t * 0.0018 + s.phase);
        const yOff = (s.y - scrollPct * 120 * s.depth) % h;
        const py = yOff < 0 ? yOff + h : yOff;
        const px = s.x + (mx / w - 0.5) * -14 * s.depth;
        ctx.fillStyle = s.size > 1.7
          ? `rgba(179, 222, 255, ${(s.alpha * twinkle).toFixed(3)})`
          : `rgba(243, 248, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (w >= 640) {
        drawPlanet(t);
      }

      // Smooth pointer layers
      if (!reducedMotion && finePointer && glow && dot) {
        gx += (mx - gx) * 0.08;
        gy += (my - gy) * 0.08;
        dx += (mx - dx) * 0.28;
        dy += (my - dy) * 0.28;
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
        dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      }

      if (!reducedMotion) {
        requestAnimationFrame(render);
      }
    }

    render(0);
  }
})();
