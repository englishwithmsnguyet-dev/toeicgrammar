// Registry of all 14 approved TOEIC Grammar topics (4 learning stages).
// Add each topic's data via window.TOEIC_GRAMMAR_BANKS[topicId].
window.TOEIC_GRAMMAR_BANKS = window.TOEIC_GRAMMAR_BANKS || {};

window.TOEIC_GRAMMAR_STAGES = [
  {
    id: 1,
    title: "Chặng 1: Nền tảng cụm danh từ",
    description: "Nhận diện từ loại, đại từ và từ hạn định — nhóm dễ lấy điểm nhất trong Part 5."
  },
  {
    id: 2,
    title: "Chặng 2: Trục động từ",
    description: "Nắm chắc thì, hòa hợp S–V, bị động, V-ing/to V và phân từ rút gọn."
  },
  {
    id: 3,
    title: "Chặng 3: Liên kết & cấu trúc câu",
    description: "Giới từ, liên từ/từ nối Part 6, mệnh đề quan hệ, so sánh và câu điều kiện."
  },
  {
    id: 4,
    title: "Chặng 4: Nghĩa & Collocation",
    description: ""
  }
];

window.TOEIC_GRAMMAR_TOPICS = [
  {
    id: 1,
    stage: 1,
    code: "word-forms",
    title: "Từ loại",
    titleEn: "Word Forms (N / Adj / Adv / V)",
    description: "Chọn đúng Danh từ, Tính từ, Trạng từ hoặc Động từ dựa vào vị trí trong câu và hậu tố.",
    tip: "Tự phân tích <strong>vị trí chỗ trống</strong> (sau mạo từ, tính từ sở hữu, giới từ, trợ động từ, hay trước/sau danh từ/động từ) để đoán từ loại cần điền trước khi nhìn hậu tố. Cả 10 bộ đều <strong>trộn hỗn hợp</strong> Danh từ, Tính từ, Trạng từ và Động từ giống đề thi thật!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Trộn đủ Danh từ, Tính từ, Trạng từ và Động từ." }
    ]
  },
  {
    id: 2,
    stage: 1,
    code: "pronouns",
    title: "Đại từ",
    titleEn: "Pronouns",
    description: "Đại từ chủ ngữ, tân ngữ, tính từ sở hữu, đại từ sở hữu, phản thân, chỉ định và bất định.",
    tip: "Xác định nhanh <strong>vai trò chỗ trống</strong>: làm chủ ngữ → <em>he/she/they</em>; sau động từ/giới từ → <em>him/her/them</em>; đứng trước danh từ → <em>his/her/their</em>; thay cả cụm danh từ không lặp lại → <em>mine/yours/theirs</em>; chủ ngữ &amp; tân ngữ trùng nhau hoặc nhấn mạnh → <em>himself/themselves</em>.",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Trộn đủ các dạng đại từ thường gặp trong TOEIC." }
    ]
  },
  {
    id: 3,
    stage: 1,
    code: "determiners-quantifiers",
    title: "Từ hạn định & Từ chỉ số lượng",
    titleEn: "Determiners & Quantifiers",
    description: "another/other/others, each/every/both/either/neither, much/many, few/little, most/almost, mạo từ...",
    tip: "Kiểm tra ngay <strong>danh từ đứng sau chỗ trống</strong> là <em>đếm được số ít</em> (another, each, every, a/an), <em>đếm được số nhiều</em> (other, many, few, several, both, fewer), hay <em>không đếm được</em> (much, little, less, a great deal of). Chú ý <code>most + N</code> vs <code>most of + the/tính từ sở hữu + N</code>!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Từ hạn định, từ chỉ số lượng và mạo từ." }
    ]
  },
  {
    id: 4,
    stage: 2,
    code: "verb-tenses",
    title: "Các thì",
    titleEn: "Verb Tenses",
    description: "Hiện tại, quá khứ, tương lai (đơn, tiếp diễn, hoàn thành, hoàn thành tiếp diễn) & phối thì thời gian.",
    tip: "Khoanh vùng ngay <strong>dấu hiệu thời gian</strong> trước/sau chỗ trống (<em>every, currently, last year, since/for, over the past..., by the time, by next Friday</em>) rồi đối chiếu mệnh đề còn lại để chọn đúng mốc thì!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Luyện nhận diện đủ các thì động từ TOEIC." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Luyện nhận diện đủ các thì động từ TOEIC." }
    ]
  },
  {
    id: 5,
    stage: 2,
    code: "subject-verb-agreement",
    title: "Sự hòa hợp Chủ ngữ – Động từ",
    titleEn: "Subject–Verb Agreement",
    description: "Bẫy cụm giới từ chen giữa, chủ ngữ kép, V-ing làm S, phân số/phần trăm, along with & đảo ngữ.",
    tip: "Gạch bỏ nhanh các <strong>cụm giới từ / phân từ / along with</strong> chen giữa để tìm đúng <strong>danh từ chủ ngữ cốt lõi</strong>. Nhớ phân biệt <code>The number of + N số nhiều + V ít</code> vs <code>A number of + N số nhiều + V nhiều</code>!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Luyện xác định chủ ngữ cốt lõi và chia động từ chuẩn." }
    ]
  },
  {
    id: 6,
    stage: 2,
    code: "passive-voice",
    title: "Câu bị động",
    titleEn: "Passive Voice",
    description: "Bị động mọi thì, khuyết thiếu, phân biệt chủ động vs bị động (nội động từ) & cấu trúc cố định.",
    tip: "Nhìn ngay <strong>sau chỗ trống</strong>: có tân ngữ danh từ trực tiếp → ưu tiên <em>chủ động</em>; không có tân ngữ hoặc có <code>by + tác nhân</code> → xét <em>bị động</em>. Cảnh giác các <strong>nội động từ không chia bị động</strong> (<em>occur, happen, arrive, rise, fall, expire, exist, remain, consist of, belong to</em>)!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Phân biệt chủ động – bị động và chia đúng dạng bị động." }
    ]
  },
  {
    id: 7,
    stage: 2,
    code: "gerunds-infinitives",
    title: "Danh động từ & Động từ nguyên mẫu",
    titleEn: "Gerunds & Infinitives",
    description: "V-ing vs to V theo động từ dẫn, tính từ, giới từ và mục đích.",
    tip: "Khoanh vùng ngay <strong>từ đứng ngay trước chỗ trống</strong>: nhóm <em>enjoy/avoid/consider/suggest/postpone/delay/mind/finish</em> → <code>V-ing</code>; nhóm <em>decide/agree/refuse/plan/manage/fail/afford</em> → <code>to V</code>; sau <strong>giới từ</strong> (kể cả cụm <code>look forward to / object to / be committed to / be used to</code>) → bắt buộc <code>V-ing</code>; sau <em>make/let/have + O</em> → <code>V₀</code>!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Luyện V-ing, to V, V₀, giới từ + V-ing và cấu trúc đặc biệt." }
    ]
  },
  {
    id: 8,
    stage: 2,
    code: "participles",
    title: "Phân từ & Rút gọn mệnh đề",
    titleEn: "Participles (V-ing / V-ed)",
    description: "Tính từ phân từ chỉ cảm xúc/tính chất và rút gọn mệnh đề chủ động – bị động.",
    tip: "Kiểm tra <strong>chủ thể nhận hành động</strong>: chỉ <em>cảm xúc người</em> hoặc <em>nghĩa bị động</em> (thường đi với <code>by</code>/không có tân ngữ sau) → <code>V-ed/V₃</code>; chỉ <em>tính chất vật</em> hoặc <em>nghĩa chủ động</em> (thường có tân ngữ danh từ ngay sau) → <code>V-ing</code>. Chú ý rút gọn đầu câu luôn phải cùng chủ ngữ với mệnh đề chính!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Phân từ -ing/-ed, rút gọn mệnh đề quan hệ & trạng ngữ." }
    ]
  },
  {
    id: 9,
    stage: 3,
    code: "prepositions",
    title: "Giới từ",
    titleEn: "Prepositions",
    description: "Giới từ thời gian, nơi chốn, cụm giới từ cố định và cặp dễ nhầm.",
    tip: "Xác định nhanh <strong>danh từ đứng sau</strong> là <em>mốc thời gian</em> (at/on/in/by/until/prior to), <em>khoảng thời gian</em> (for/during/within/throughout), hay <em>nơi chốn</em> (at điểm, on bề mặt/tầng, in vùng/tháng/năm). Luôn kiểm tra <strong>cặp dễ nhầm</strong>: <code>despite/because of + N</code> vs <code>although/because + S+V</code>!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Thời gian, nơi chốn, collocation, cụm giới từ và cặp dễ nhầm." }
    ]
  },
  {
    id: 10,
    stage: 3,
    code: "conjunctions-transitions",
    title: "Liên từ & Trạng từ liên kết",
    titleEn: "Conjunctions & Transitions",
    description: "Phân biệt liên từ vs giới từ (although/despite) và từ nối chuyển ý Part 6.",
    tip: "Kiểm tra ngay <strong>cấu trúc sau chỗ trống</strong> và <strong>dấu câu</strong>: sau chỗ trống là <em>mệnh đề S+V</em> → dùng <strong>liên từ</strong> (<code>although/because/while/so that</code>); là <em>cụm danh từ</em> → dùng <strong>giới từ</strong> (<code>despite/because of/during/in order to</code>); đứng sau dấu <code>.</code> / <code>;</code> và trước dấu <code>,</code> → dùng <strong>trạng từ liên kết Part 6</strong> (<code>However, / Therefore, / Moreover,</code>)!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Liên từ nhượng bộ, nguyên nhân, thời gian, điều kiện & từ nối Part 6." }
    ]
  },
  {
    id: 11,
    stage: 3,
    code: "relative-clauses",
    title: "Mệnh đề quan hệ",
    titleEn: "Relative Clauses",
    description: "who/whom/whose/which/that/where và đại từ quan hệ đi với giới từ.",
    tip: "Kiểm tra cả <strong>danh từ trước</strong> và <strong>thành phần thiếu sau</strong> chỗ trống: chỉ người làm S → <code>who</code>; làm O hoặc sau giới từ → <code>whom</code>; trước danh từ không mạo từ → <code>whose</code>; chỉ vật sau dấu phẩy hoặc sau giới từ → <strong>bắt buộc <code>which</code></strong>; mệnh đề sau đầy đủ S+V+O → <code>where/when/why</code>!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 2, title: "Bộ luyện tập 02", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 3, title: "Bộ luyện tập 03", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 4, title: "Bộ luyện tập 04", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 5, title: "Bộ luyện tập 05", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 6, title: "Bộ luyện tập 06", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 7, title: "Bộ luyện tập 07", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 8, title: "Bộ luyện tập 08", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 9, title: "Bộ luyện tập 09", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." },
      { id: 10, title: "Bộ luyện tập 10", desc: "who/whom, which/that, whose, where/when/why, giới từ + ĐTQH." }
    ]
  },
  {
    id: 12,
    stage: 3,
    code: "comparisons",
    title: "So sánh",
    titleEn: "Comparisons",
    description: "So sánh bằng, hơn, nhất, trạng từ nhấn mạnh (much/far/even) và so sánh kép.",
    tip: "Khoanh vùng ngay <strong>tín hiệu cấu trúc</strong>: có <code>than</code> → so sánh hơn (trạng từ nhấn mạnh dùng <code>much/far/even/still/significantly</code>, <strong>cấm</strong> dùng <code>very</code>!); có <code>the</code> + phạm vi → so sánh nhất; có <code>as ... as</code> → tính từ/trạng từ <strong>nguyên thể</strong>; mẫu <code>The + hơn..., the + hơn...</code> → so sánh kép!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 2, title: "Bộ luyện tập 02", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 3, title: "Bộ luyện tập 03", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 4, title: "Bộ luyện tập 04", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 5, title: "Bộ luyện tập 05", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 6, title: "Bộ luyện tập 06", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 7, title: "Bộ luyện tập 07", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 8, title: "Bộ luyện tập 08", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 9, title: "Bộ luyện tập 09", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." },
      { id: 10, title: "Bộ luyện tập 10", desc: "So sánh hơn, nhất, bằng, nhấn mạnh so sánh, so sánh kép & nâng cao." }
    ]
  },
  {
    id: 13,
    stage: 3,
    code: "conditionals-subjunctive",
    title: "Câu điều kiện & Câu giả định",
    titleEn: "Conditionals & Subjunctive",
    description: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had và câu giả định S + V₀.",
    tip: "Xác định nhanh <strong>loại câu</strong> qua cặp động từ: Loại 1 (<code>If hiện tại, will V₀</code>); Loại 2 (<code>If quá khứ/were, would V₀</code>); Loại 3 (<code>If had V₃, would have V₃</code>); Đảo ngữ bỏ <code>if</code> dùng <strong><code>Should / Were / Had</code></strong> đầu câu; sau <em>suggest/recommend/require/essential/imperative + that</em> luôn chia nguyên mẫu <strong><code>V₀</code></strong> (bị động <code>be V₃</code>)!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Điều kiện loại 0–3, đảo ngữ Should/Were/Had, giả định & hỗn hợp." }
    ]
  },
  {
    id: 14,
    stage: 4,
    code: "word-choice",
    title: "Lựa chọn từ vựng",
    titleEn: "Word Choice & Collocations",
    description: "Chọn đúng danh/động/tính/trạng từ theo ngữ cảnh thương mại TOEIC.",
    tip: "Với câu 4 từ khác gốc, hãy <strong>xác định từ loại &amp; cụm từ đi kèm (collocation)</strong> trước khi dịch toàn câu: <em>extensive experience, fill a position, renew a contract, conveniently located, regular intervals, loyal customer base...</em> Học luôn cả cụm thay vì học lẻ từng từ!",
    sets: [
      { id: 1, title: "Bộ luyện tập 01", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 2, title: "Bộ luyện tập 02", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 3, title: "Bộ luyện tập 03", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 4, title: "Bộ luyện tập 04", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 5, title: "Bộ luyện tập 05", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 6, title: "Bộ luyện tập 06", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 7, title: "Bộ luyện tập 07", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 8, title: "Bộ luyện tập 08", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 9, title: "Bộ luyện tập 09", desc: "Luyện từ vựng & collocation thương mại thực chiến." },
      { id: 10, title: "Bộ luyện tập 10", desc: "Luyện từ vựng & collocation thương mại thực chiến." }
    ]
  }
];
