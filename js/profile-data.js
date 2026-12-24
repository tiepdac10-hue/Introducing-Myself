/**
 * ============================================================
 *  INTRODUCING MYSELF — PROFILE DATA (SINGLE SOURCE OF TRUTH)
 * ============================================================
 *  Chỉ cần chỉnh sửa file này để thay thế toàn bộ nội dung cá
 *  nhân trên website mà không phải sửa sâu vào HTML/CSS/JS.
 *
 *  Lưu ý trung thực:
 *  - Các mục trong ngoặc vuông [...] là placeholder rõ ràng để
 *    bạn tự điền thông tin thật của mình.
 *  - Không tự bịa thành tích, kinh nghiệm hay thông tin liên hệ.
 */

window.PROFILE_DATA = {
  meta: {
    siteTitle: "Introducing Myself — Nguyễn Đắc Tiệp / Kairi",
    brandMark: "IM—26",
    editionLabel: "HỒ SƠ CÁ NHÂN / TỰ GIỚI THIỆU",
    updatedAt: "CẬP NHẬT: [12 / 2026]",
    timezoneLabel: "VN · GMT+7",
    footerCopyright: "© 2026 Nguyễn Đắc Tiệp / Kairi"
  },

  hero: {
    eyebrow: "ẤN BẢN SỐ 01 — ĐANG TRONG QUÁ TRÌNH HOÀN THIỆN",
    /**
     * Headline dùng mảng segments để trộn chữ thẳng và chữ nghiêng màu nhấn.
     * highlight: true sẽ hiển thị bằng font serif nghiêng + màu vermilion.
     */
    statementLines: [
      [
        { text: "Đang học cách ", highlight: false },
        { text: "hiểu sâu,", highlight: true }
      ],
      [
        { text: "viết ", highlight: false },
        { text: "gọn hơn", highlight: true },
        { text: " mỗi ngày.", highlight: false }
      ]
    ],
    name: "Kairi",
    tagline: "Sinh viên mới, chân ướt chân ráo tập tành vibecode 🤡",
    ctaLabel: "Khám phá hồ sơ",
    secondaryCta: {
      label: "Mở kết nối",
      href: "#contact"
    },
    portrait: {
      /**
       * Để dùng ảnh thật:
       * 1. Bỏ ảnh vào thư mục assets/ (ví dụ: assets/avatar.jpg)
       * 2. Điền đường dẫn vào src: "assets/avatar.jpg"
       * Khi src rỗng (""), website sẽ hiển thị khung specimen nghệ thuật gọn gàng.
       */
      src: "assets/avatar.jpg",
      alt: "Ảnh chân dung của Nguyễn Tiệp",
      monogram: "IM",
      captionLeft: "CHÂN DUNG",
      captionRight: "SPECIMEN / 01"
    },
    statusChips: [
      { label: "TRẠNG THÁI", value: "[Đang học & xây dựng dự án cá nhân]" },
      { label: "TẬP TRUNG", value: "[Web · Lập trình · UI/UX]" }
    ]
  },

  about: {
    index: "01",
    label: "ABOUT ME",
    heading: "Một vài dòng thật về người đứng sau trang web này.",
    /**
     * Bảng thông tin nhanh (Ledger Spec Sheet)
     */
    specSheet: [
      { key: "Họ và tên", value: "Nguyễn Đắc Tiệp" },
      { key: "Biệt danh / Handle", value: "Kairi" },
      { key: "Quê quán", value: "Thái Bình" },
      { key: "Trường / Nơi học", value: "Cao Đẳng FPT Polytechnic" },
      { key: "Ngành học", value: "Lập trình Web" },
      { key: "Lĩnh vực quan tâm", value: "[Frontend / Backend / Full-stack / AI / ...]" },
      { key: "Ngôn ngữ", value: "[Tiếng Việt · Tiếng Anh]" }
    ],
    bioParagraphs: [
      "Chào bạn, tôi là Nguyễn Đắc Tiệp. Hiện tại tôi đang theo học Lập trình Web và dành phần lớn thời gian để rèn luyện nền tảng lập trình cũng như cách thiết kế sản phẩm số dễ dùng, có cá tính.",
      "Thay vì cố gắng tỏ ra biết tất cả, tôi chọn ghi lại hành trình học tập một cách trung thực: những thứ tôi đang thực hành đều đặn, những khái niệm đang còn mới mẻ, và những hướng đi tôi muốn khám phá trong thời gian tới."
    ],
    educationNote: {
      title: "Quá trình học tập",
      text: "[Tóm tắt ngắn quá trình học của bạn — ví dụ: bắt đầu tiếp cận lập trình từ khi nào, môn học hoặc hướng nghiên cứu nào khiến bạn thấy hứng thú nhất, và cách bạn tự học ngoài giờ trên lớp.]"
    },
    /**
     * Tab Quan điểm cá nhân (3 góc nhìn chuyển đổi mượt mà)
     */
    perspectives: [
      {
        id: "learning",
        tab: "Về việc học",
        quote: "Hiểu chậm nhưng chắc luôn đáng giá hơn việc lướt nhanh qua hàng chục công nghệ mà không tự tay làm được một thứ trọn vẹn.",
        note: "[Có thể thay bằng câu nói hoặc triết lý học tập của riêng bạn]"
      },
      {
        id: "technology",
        tab: "Về công nghệ",
        quote: "Công nghệ thú vị nhất không phải vì nó phức tạp, mà vì nó giải quyết được một vấn đề rất đời thường bằng cách gọn gàng.",
        note: "[Chia sẻ góc nhìn của bạn về vai trò của công nghệ]"
      },
      {
        id: "craft",
        tab: "Về sáng tạo",
        quote: "Một giao diện có cá tính không cần phát sáng ở khắp nơi. Chỉ cần khoảng trống hợp lý, chữ rõ ràng và vài chi tiết có chủ đích.",
        note: "[Quan điểm của bạn về thẩm mỹ / thiết kế / làm sản phẩm]"
      }
    ]
  },

  skills: {
    index: "02",
    label: "MY SKILLS",
    heading: "Bản đồ những kỹ năng đang học.",
    intro: "Không dùng thanh 95% thiếu căn cứ. Mỗi kỹ năng ở đây được gắn theo đúng giai đoạn thực hành hiện tại để giữ sự trung thực — bạn hãy chỉnh sửa level (1–4) và ghi chú cho khớp với mình.",
    levels: {
      1: { name: "Sắp tìm hiểu", short: "ROADMAP", ring: 3 },
      2: { name: "Đang làm quen", short: "EXPLORING", ring: 2 },
      3: { name: "Đang thực hành", short: "PRACTICING", ring: 1 },
      4: { name: "Vận dụng tốt cơ bản", short: "BUILDING", ring: 1 }
    },
    categories: [
      { id: "all", label: "Tất cả" },
      { id: "language", label: "Ngôn ngữ" },
      { id: "frontend", label: "Frontend" },
      { id: "backend", label: "Backend & Data" },
      { id: "tools", label: "Công cụ" }
    ],
    /**
     * Lưu ý: Đây là danh sách mẫu trung thực cho người đang học.
     * Hãy xóa / thêm / đổi mức level (1 đến 4) đúng với năng lực thật của bạn!
     */
    items: [
      {
        id: "html",
        name: "HTML5",
        category: "frontend",
        level: 3,
        statusNote: "Đang thực hành cấu trúc semantic, form và khả năng truy cập (a11y).",
        focus: "[Cập nhật bài tập hoặc dự án nhỏ bạn đã làm với HTML]"
      },
      {
        id: "css",
        name: "CSS3",
        category: "frontend",
        level: 3,
        statusNote: "Làm quen với Flexbox, Grid, biến CSS và thiết kế responsive.",
        focus: "[Ví dụ: Bố cục phá cách, animation nhẹ mượt với transform/opacity]"
      },
      {
        id: "javascript",
        name: "JavaScript",
        category: "language",
        level: 2,
        statusNote: "Đang rèn luyện DOM, sự kiện, hàm, mảng và tư duy xử lý logic.",
        focus: "[Ghi chú phần bạn đang học: async/await, fetch API, ...]"
      },
      {
        id: "python",
        name: "Python",
        category: "language",
        level: 2,
        statusNote: "[Placeholder] Thay bằng ngôn ngữ bạn thực sự đang học trên lớp hoặc tự học.",
        focus: "[Ví dụ: Cú pháp cơ bản, giải bài tập thuật toán]"
      },
      {
        id: "git",
        name: "Git & GitHub",
        category: "tools",
        level: 2,
        statusNote: "Đang làm quen với commit, branch cơ bản và quản lý mã nguồn.",
        focus: "[Mục tiêu tiếp theo: pull request, làm việc nhóm trên repo]"
      },
      {
        id: "sql",
        name: "SQL cơ bản",
        category: "backend",
        level: 2,
        statusNote: "[Placeholder] Đang tìm hiểu cách thiết kế bảng và truy vấn dữ liệu.",
        focus: "[Điều chỉnh hoặc xóa nếu bạn chưa học SQL]"
      },
      {
        id: "uiux",
        name: "Tư duy UI/UX",
        category: "frontend",
        level: 2,
        statusNote: "Chú ý tới typography, khoảng trắng, độ tương phản và trải nghiệm người dùng.",
        focus: "[Công cụ đang thử: Figma / phác thảo trên giấy]"
      },
      {
        id: "backend-next",
        name: "[Công nghệ Backend mục tiêu]",
        category: "backend",
        level: 1,
        statusNote: "Nằm trong lộ trình tìm hiểu tiếp theo (ví dụ: PHP / Node.js / FastAPI).",
        focus: "[Điền công nghệ bạn dự định học]"
      },
      {
        id: "vscode",
        name: "VS Code & DevTools",
        category: "tools",
        level: 3,
        statusNote: "Sử dụng để viết code, kiểm tra bố cục responsive và debug cơ bản.",
        focus: "[Thói quen làm việc / extension yêu thích của bạn]"
      },
      {
        id: "api",
        name: "REST API",
        category: "backend",
        level: 1,
        statusNote: "Chưa đào sâu — đang lên kế hoạch học cách kết nối frontend với backend.",
        focus: "[Sẽ cập nhật khi bắt đầu làm project có API thật]"
      }
    ]
  },

  interests: {
    index: "03",
    label: "MY INTERESTS",
    heading: "Những thứ giữ cho sự tò mò không bao giờ tắt.",
    games: {
      code: "A / INTERACTIVE",
      title: "Games",
      summary: "Tôi thích cách một trò chơi kể chuyện không cần quá nhiều lời, thiết kế nhịp độ và tạo cảm giác điều khiển mượt mà.",
      genres: [
        {
          id: "story",
          label: "[Thể loại 1 · Bắn Súng]",
          detail: "Valorant, Free Fire, Delta Force"
        },
        {
          id: "strategy",
          label: "[Thể loại 2 · Chiến thuật",
          detail: "Liên Quân Mobile, TFT"
        },
        {
          id: "coop",
          label: "[Thể loại 3 · Sinh Tồn]",
          detail: "Minecraft"
        }
      ],
      footnote: "TỰA GAME ĐANG CHƠI: TFT, Minecraft, Liên Quân Mobile, Valorant"
    },
    music: {
      code: "B / SOUNDTRACK",
      title: "Âm nhạc",
      summary: "Âm nhạc là cách nhanh nhất để đổi tâm trạng — có lúc cần sự tập trung khi code, có lúc chỉ muốn nghe gì đó chậm rãi.",
      tracks: [
        {
          code: "SIDE A · 01",
          title: "Giấc mơ tình cờ",
          artist: "Hiya",
          mood: "Tập trung · Nhịp đều",
          note: "Một giai điệu rất chill như một cuộc tình trong bài thơ nào đó vậy."
        },
        {
          code: "SIDE A · 02",
          title: "3:03 PM",
          artist: "Sharou",
          mood: "Thư giãn · Buổi tối",
          note: "Một giai điệu bạn hay mở lại khi muốn nghỉ ngơi."
        },
        {
          code: "SIDE B · 03",
          title: "TỪ EM MÀ RA",
          artist: "Lil Z",
          mood: "Năng lượng · Cuối tuần",
          note: "Khi nhạc cất lên bản thân mới nhận ra có rất nhiều thói quen của cô ấy."
        }
      ]
    },
    tech: {
      code: "C / CURIOSITY",
      title: "Công nghệ",
      summary: "Quan tâm đến giao điểm giữa kỹ thuật và cảm xúc — cách web, phần mềm và công cụ mới thay đổi cách con người làm việc hàng ngày.",
      topics: [
        {
          tag: "Creative Web",
          text: "Những trang web có bố cục lạ, typography mạnh và tương tác tinh tế mà vẫn nhẹ."
        },
        {
          tag: "Tự động hóa",
          text: "[Placeholder] Cách dùng script hoặc công cụ đơn giản để giảm việc lặp đi lặp lại."
        },
        {
          tag: "Phần cứng / Setup",
          text: "[Placeholder] Tìm hiểu bàn phím cơ, không gian làm việc gọn gàng hoặc thiết bị số."
        },
        {
          tag: "Sản phẩm & UX",
          text: "Quan sát vì sao một ứng dụng nhỏ lại dễ chịu đến mức người ta muốn mở lại mỗi ngày."
        }
      ]
    },
    other: {
      code: "D / OPEN SLOT",
      title: "[Sở thích cá nhân khác]",
      summary: "[Khoảng trống dành riêng cho bạn: đọc sách, chụp ảnh, thể thao, cà phê, vẽ vời hay bất cứ điều gì khiến bạn thấy vui.]",
      tags: ["[Sở thích 1]", "[Sở thích 2]", "[Sở thích 3]"]
    }
  },

  journey: {
    index: "04",
    label: "MY JOURNEY",
    heading: "Từng cột mốc nhỏ tạo nên hướng đi hiện tại.",
    intro: "Nhấn vào từng cột mốc để mở ghi chú chi tiết. Toàn bộ thời gian và sự kiện đều là khung mẫu — bạn hãy điền câu chuyện thật của mình.",
    milestones: [
      {
        period: "[NĂM / GIAI ĐOẠN 01]",
        tag: "KHỞI ĐẦU",
        title: "[Lần đầu tiếp xúc với lĩnh vực bạn theo đuổi]",
        summary: "Khoảnh khắc hoặc lý do khiến bạn tò mò về máy tính, thiết kế hoặc lập trình.",
        details: "[Mô tả cụ thể: bạn đã thử làm gì đầu tiên, cảm giác lúc đó ra sao, hoặc ai/điều gì truyền cảm hứng cho bạn.]",
        tags: ["[Mốc mở đầu]", "[Ghi chú]"]
      },
      {
        period: "[NĂM / GIAI ĐOẠN 02]",
        tag: "HỌC TẬP",
        title: "[Bắt đầu học chuyên ngành / tự học có hệ thống]",
        summary: "Giai đoạn làm quen với kiến thức nền tảng, thuật toán, tư duy logic hoặc thiết kế cơ bản.",
        details: "[Điền tên trường, ngành học hoặc khóa tự học quan trọng. Ghi lại 1 khó khăn lớn bạn từng gặp và cách bạn vượt qua.]",
        tags: ["[Nền tảng]", "[Bài học rút ra]"]
      },
      {
        period: "[NĂM / GIAI ĐOẠN 03]",
        tag: "THỰC HÀNH",
        title: "[Xây dựng những sản phẩm cá nhân đầu tiên]",
        summary: "Chuyển từ việc chỉ xem bài giảng sang tự tay dựng giao diện, viết script và sửa lỗi thật.",
        details: "[Ví dụ: website Introducing Myself này là một bước thực hành HTML/CSS/JS thuần, chú trọng bố cục và trải nghiệm người dùng.]",
        tags: ["HTML / CSS / JS", "[Dự án nhỏ]"]
      },
      {
        period: "[HIỆN TẠI · 2026]",
        tag: "ĐANG DIỄN RA",
        title: "[Củng cố kỹ năng cốt lõi & tìm hướng đi rõ ràng hơn]",
        summary: "Tiếp tục học đều mỗi ngày, làm gọn quy trình làm việc và sẵn sàng kết nối học hỏi.",
        details: "[Liệt kê 2–3 việc bạn đang ưu tiên trong học kỳ hoặc quý hiện tại.]",
        tags: ["Tự học", "Thực hành", "Kết nối"]
      }
    ],
    futureHorizon: {
      label: "→ ĐỊNH HƯỚNG TƯƠNG LAI",
      items: [
        {
          horizon: "Ngắn hạn (6–12 tháng)",
          goal: "[Ví dụ: Hoàn thiện nền tảng Frontend & JavaScript, xây dựng 2–3 dự án thực tế có mã nguồn sạch.]"
        },
        {
          horizon: "Trung hạn (1–2 năm)",
          goal: "[Ví dụ: Làm quen sâu hơn với Backend/API, tham gia dự án nhóm hoặc tìm cơ hội thực tập phù hợp.]"
        },
        {
          horizon: "Dài hạn",
          goal: "[Ví dụ: Trở thành người có thể tự thiết kế và xây dựng trọn vẹn sản phẩm số có ích và có dấu ấn riêng.]"
        }
      ]
    }
  },

  contact: {
    index: "05",
    label: "CONTACT",
    headingLines: [
      { text: "Mở một ", highlight: false },
      { text: "cuộc trò chuyện", highlight: true },
      { text: " mới.", highlight: false }
    ],
    intro: "Nếu bạn muốn trao đổi về học tập, góp ý cho trang web này, hoặc đơn giản là chào nhau một tiếng — hãy để lại tin nhắn hoặc kết nối qua các kênh bên dưới.",
    email: "tiepdac10@gmail.com",
    locationNote: "[Tp.Thái Bình, Việt Nam] · Phản hồi thường trong 15-30p",
    topics: ["Chào hỏi", "Học tập & Trao đổi", "Góp ý giao diện", "Hợp tác dự án"],
    /**
     * Thay "#" bằng đường dẫn thật của bạn.
     * Để placeholder rõ ràng, các liên kết có URL "#" sẽ mở thông báo nhắc cập nhật thay vì lỗi.
     */
    socials: [
      {
        index: "01",
        name: "GitHub",
        handle: "tiepdac10-hue",
        url: "#",
        note: "Mã nguồn & ghi chép học tập"
      },
      {
        index: "02",
        name: "Facebook",
        handle: "https://www.facebook.com/100064698673382",
        url: "#",
        note: "Kết nối đời thường"
      },
      {
        index: "03",
        name: "LinkedIn",
        handle: "[linkedin.com/in/username]",
        url: "#",
        note: "Hồ sơ học tập & công việc"
      },
      {
        index: "04",
        name: "Discord",
        handle: "https://discord.com/users/1213828648596144158",
        url: "#",
        note: "Game, âm nhạc & trao đổi nhanh"
      }
    ]
  }
};
