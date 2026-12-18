// =========================================================================
// 1. FOOD CATALOG (WITH TAGS + APPETIZING SFX PROFILES)
// =========================================================================
const FOOD_CATALOG = [
  { id: 'pho', sfx: 'soup', vi: 'Phở Bò', en: 'Beef Pho', img: './assets/pho.jpg', allergens: [], tags: ['nuoc', 'soup', 'bo', 'beef', 'noodle', 'nhanh'], keywords: ['pho', 'phở', 'bo', 'bò', 'nuoc', 'nước', 'noodle', 'beef'] },
  { id: 'comtam', sfx: 'grill', vi: 'Cơm Tấm Sườn Bì Chả', en: 'Broken Rice & Pork Chop', img: './assets/comtam.jpg', allergens: ['egg'], tags: ['kho', 'dry', 'com', 'rice', 'heo', 'pork', 'nuong', 'grill'], keywords: ['com', 'cơm', 'tam', 'tấm', 'suon', 'sườn', 'rice', 'pork'] },
  { id: 'hutieu', sfx: 'soup', vi: 'Hủ Tiếu Nam Vang', en: 'Nam Vang Noodle Soup', img: './assets/hutieu.jpg', allergens: ['shellfish', 'egg'], tags: ['nuoc', 'soup', 'heo', 'pork', 'tom', 'seafood', 'noodle'], keywords: ['hu tieu', 'hủ tiếu', 'mi', 'mì', 'tom', 'tôm', 'soup'] },
  { id: 'banhcanh', sfx: 'soup', vi: 'Bánh Canh Cua', en: 'Crab Tapioca Noodle', img: './assets/banhcanh.jpg', allergens: ['shellfish', 'egg'], tags: ['nuoc', 'soup', 'seafood', 'cua', 'crab', 'noodle'], keywords: ['banh canh', 'bánh canh', 'cua', 'crab', 'hai san', 'hải sản'] },
  { id: 'bundau', sfx: 'fried', vi: 'Bún Đậu Mắm Tôm', en: 'Vermicelli & Fried Tofu', img: './assets/bundau.jpg', allergens: ['soy', 'shellfish', 'shrimppaste'], tags: ['kho', 'dry', 'chien', 'fried', 'heo', 'pork', 'tofu'], keywords: ['bun dau', 'bún đậu', 'mam tom', 'mắm tôm', 'dau hu', 'tofu'] },
  { id: 'banhmi', sfx: 'crunchy', vi: 'Bánh Mì Thịt Nướng', en: 'Vietnamese Banh Mi', img: './assets/banhmi.jpg', allergens: ['gluten'], tags: ['kho', 'dry', 'nhanh', 'fast', 'heo', 'pork', 'nuong', 're', 'cheap'], keywords: ['banh mi', 'bánh mì', 'pate', 'sandwich', 'bread', 'burger'] },
  { id: 'goicuon', sfx: 'crunchy', vi: 'Gỏi Cuốn Tôm Thịt', en: 'Fresh Spring Rolls', img: './assets/goicuon.jpg', allergens: ['shellfish', 'peanuts'], tags: ['kho', 'healthy', 'salad', 'nhe', 'light', 'tom', 'heo', 'seafood'], keywords: ['goi cuon', 'gỏi cuốn', 'cuon', 'cuốn', 'spring roll', 'healthy', 'salad'] },
  { id: 'bunbohue', sfx: 'soup', vi: 'Bún Bò Huế', en: 'Spicy Hue Beef Noodle', img: './assets/bunbohue.jpg', allergens: ['spicy', 'shrimppaste'], tags: ['nuoc', 'soup', 'bo', 'beef', 'cay', 'spicy', 'noodle'], keywords: ['bun bo', 'bún bò', 'hue', 'huế', 'cay', 'spicy'] },
  { id: 'lauthai', sfx: 'hotpot', vi: 'Lẩu Thái Hải Sản', en: 'Thai Seafood Hotpot', img: './assets/lauthai.jpg', allergens: ['shellfish', 'spicy'], tags: ['nuoc', 'soup', 'lau', 'hotpot', 'seafood', 'cay', 'spicy'], keywords: ['lau', 'lẩu', 'hotpot', 'thai', 'thái', 'muc', 'mực', 'seafood'] },
  { id: 'garan', sfx: 'fried', vi: 'Gà Rán & Khoai Tây', en: 'Crispy Fried Chicken', img: './assets/garan.jpg', allergens: ['gluten', 'dairy'], tags: ['kho', 'dry', 'chien', 'fried', 'ga', 'chicken', 'fastfood'], keywords: ['ga', 'gà', 'ran', 'rán', 'chicken', 'khoai', 'fries', 'fastfood', 'pizza'] },
  { id: 'sushi', sfx: 'sushi', vi: 'Sushi & Sashimi', en: 'Sushi & Sashimi Platter', img: './assets/sushi.jpg', allergens: ['soy', 'shellfish'], tags: ['kho', 'healthy', 'seafood', 'ca', 'fish', 'nhat', 'japanese'], keywords: ['sushi', 'sashimi', 'ca hoi', 'cá hồi', 'nhat', 'nhật', 'japanese', 'fish'] },
  { id: 'comchay', sfx: 'vegan', vi: 'Cơm Chay Thập Cẩm', en: 'Vietnamese Vegan Rice', img: './assets/comchay.jpg', allergens: ['soy'], tags: ['kho', 'com', 'rice', 'chay', 'vegan', 'vegetarian', 'healthy'], keywords: ['chay', 'vegan', 'vegetarian', 'rau', 'nam', 'nấm', 'mushroom'] }
];

const ALLERGY_OPTIONS = [
  { id: 'peanuts', vi: 'Đậu phộng', en: 'Peanuts' },
  { id: 'shellfish', vi: 'Hải sản vỏ cứng', en: 'Shellfish' },
  { id: 'dairy', vi: 'Sữa / Phô mai', en: 'Milk / Dairy' },
  { id: 'gluten', vi: 'Gluten / Bột mì', en: 'Gluten' },
  { id: 'egg', vi: 'Trứng', en: 'Egg' },
  { id: 'soy', vi: 'Đậu nành', en: 'Soy' },
  { id: 'spicy', vi: 'Đồ ăn cay', en: 'Spicy food' },
  { id: 'shrimppaste', vi: 'Mắm tôm / Mắm ruốc', en: 'Shrimp paste' }
];

const FUNNY_FOODIE_NAMES = [
  { emoji: '🍜', vi: 'Phở Tái Không Hành', en: 'Pho-get Me Not' },
  { emoji: '🧋', vi: 'Trà Sữa Full Topping', en: 'Boba Fett-ish' },
  { emoji: '🥖', vi: 'Bánh Mì Giòn Tan', en: 'Banh Mi-nator' },
  { emoji: '🌶️', vi: 'Bún Đậu Không Mắm', en: 'Soy Rebel' },
  { emoji: '🍗', vi: 'Đùi Gà Khổng Lồ', en: 'Wingman Supreme' },
  { emoji: '🍤', vi: 'Tôm Hùm Sợ Nước', en: 'Shrimply The Best' },
  { emoji: '🍚', vi: 'Cơm Tấm Sườn Cháy', en: 'Rice To Meet You' },
  { emoji: '🥟', vi: 'Há Cảo Đêm Khuya', en: 'Dim Sum-body' },
  { emoji: '🍣', vi: 'Cá Hồi Trượt Băng', en: 'Roll Model' },
  { emoji: '🍲', vi: 'Nồi Lẩu Sôi Sục', en: 'Wok This Way' },
  { emoji: '🌮', vi: 'Bánh Xèo Giòn Rụm', en: "Taco 'Bout It" },
  { emoji: '🍢', vi: 'Cá Viên Chiên Xả Láng', en: 'Skewer-ious' },
  { emoji: '🦀', vi: 'Cua Hoàng Đế Mắc Cỡ', en: 'Shell-fish Diva' },
  { emoji: '🍳', vi: 'Ốp La Lòng Đào', en: 'Egg-cellent One' },
  { emoji: '🍧', vi: 'Chè Thái Sầu Riêng', en: 'Sweet Tooth Fairy' },
  { emoji: '🥨', vi: 'Bánh Tráng Trộn Bơ', en: 'Knot Your Pretzel' },
  { emoji: '🥩', vi: 'Bò Né Chảo Gang', en: 'Grill Thrill' },
  { emoji: '🍍', vi: 'Nước Mía Siêu To', en: 'Pine-apple of My Eye' },
  { emoji: '🍕', vi: 'Pizza Phô Mai Kéo Sợi', en: 'Cheesy Does It' },
  { emoji: '🍔', vi: 'Burger Hai Tầng', en: 'Patty Cake Boss' },
  { emoji: '🥗', vi: 'Gỏi Cuốn Chấm Tương', en: 'Lettuce Turnip' },
  { emoji: '🍦', vi: 'Kem Bơ Đà Lạt', en: 'Avo-cuddle' },
  { emoji: '🧆', vi: 'Bánh Bèo Chén Nhỏ', en: 'Snack Attack' },
  { emoji: '🍛', vi: 'Cà Ri Gà Béo Ngậy', en: 'Curry On Wayward' }
];

const PILL_COLORS = ['#FFD23F', '#F26E38', '#FAF6EC', '#D92B3A', '#A7F3D0'];

// =========================================================================
// 2. I18N DICTIONARY (HUMANIZED GEN Z VIETNAMESE + CLEAN PROFESSIONAL EN)
// =========================================================================
const I18N = {
  vi: {
    page_title: "Ăn't — Gamify what you get to eat",
    reroll_title: 'Đổi nickname foodie ngẫu nhiên',
    hook: 'Gamify what you get to eat',
    s1_sub: 'Hết cảnh "ăn gì cũng được" — <span class="kw-highlight">Lọc dị ứng</span>, <span class="kw-highlight">Thả món</span> rồi <span class="kw-highlight">Chém loại trừ</span> trong 60 giây!',
    loc_title: 'Chốt khu vực tìm quán (Chủ xị)',
    loc_gps_btn: 'Ghim vị trí hiện tại (GPS)',
    loc_manual_ph: 'Hoặc gõ khu vực (VD: Quận 7, Phú Nhuận)...',
    loc_save_btn: 'Ghim',
    loc_guest_hint: 'Chủ xị sẽ ghim tọa độ để lát nữa cả hội mở Google Maps tìm quán ngon gần nhất.',
    sim_join: '+ Gọi thêm bạn',
    host_role_badge: '👑 Bạn là Chủ xị kèo này',
    qr_hint: 'Quét QR vô kèo liền cho nóng',
    copy_btn: 'Copy',
    s1_start: 'Đủ quân số rồi — Lên kèo!',
    s1_wait_host: 'Đang đợi Chủ xị chốt quân số & bấm Bắt đầu...',
    s1_waiting_room_tag: 'PHÒNG CHỜ CHỦ XỊ',
    s1_waiting_more: 'Đang đợi Chủ xị lên kèo...',
    s1_waiting_more_sub: 'Ngồi chill xíu nha — Chủ xị bấm Bắt đầu là cả hội vào việc luôn!',
    step2_tag: 'BƯỚC 1/3 • NÉ MÓN KỴ',
    s2_title: 'Có bị <span class="text-[#D92B3A]">DỊ ỨNG</span> hay <span class="text-[#D92B3A]">NÉ</span> món nào không?',
    s2_desc: 'Khai thật nha, app tự lọc sạch mấy món "red flag" ở bước sau cho bạn.',
    s2_dropdown_placeholder: 'Chọn món dị ứng / không ăn được...',
    s2_other_label: 'Món khác (tự gõ thêm)',
    s2_other_ph: 'VD: Hành lá, rau mùi, mè...',
    s2_notes_title: 'Ghi chú gu ăn hôm nay',
    s2_notes_ph: 'VD: Nay thèm đồ nước, né thịt bò, không ăn cay, ăn chay thanh đạm...',
    back: 'Quay lại',
    s2_next_skip: 'Không có, đi tiếp ➔',
    step3_tag: 'BƯỚC 2/3 • THẢ MÓN ĐANG THÈM',
    s3_hero_title: 'Chọn ít nhất <span class="text-[#D92B3A]">1 MÓN</span> bạn đang thèm!',
    s3_suggestions: 'Gợi ý hợp gu & đang hot',
    s3_custom_title: 'Chưa thấy món ruột? Tự thả luôn',
    s3_custom_ph: 'VD: Bún bò, Gà rán, Lẩu Thái...',
    s3_upload_img: '📷 Tải ảnh',
    add: 'Thả món',
    s3_done: 'Chốt giỏ món — Đi tiếp ➔',
    s4_sub: 'Đợi đồng đội thả xong là tự động mở Đấu trường Chém luôn!',
    skip_wait: '⚡ Đủ người ngay (Demo)',
    step5_tag: 'BƯỚC 3/3 • ĐẤU TRƯỜNG CHÉM',
    s5_title: 'CHÉM mấy món bạn KHÔNG ưng!',
    s5_desc: 'Món nào thấy "cấn cấn" cứ bấm SLASH thẳng tay. Chừa lại ít nhất 1 món để ăn nha!',
    s5_done: 'Chém đã tay rồi — Chốt!',
    s6_sub: 'Đang chốt sổ HP còn lại — chuẩn bị tinh thần đón kết quả!',
    s7_badge: '🏆 KÈO ĐÃ CHỐT • KHÔNG QUAY XE',
    s7_ranking_title: 'Top 3 món "sống dai" nhất kèo này',
    go_to_map: 'Mở Maps liền',
    play_again: '🔄 Lên kèo mới',
    view_ranking: '🏆 Xem bảng xếp hạng & Google Maps',
    jumpscare_banner: '💥 CHỐT ĐƠN KHÔNG CÃI 💥'
  },
  en: {
    page_title: "Ăn't — Gamify what you get to eat",
    reroll_title: 'Reroll funny foodie nickname',
    hook: 'Gamify what you get to eat',
    s1_sub: 'End "anything is fine" — <span class="kw-highlight">Filter allergies</span>, <span class="kw-highlight">Pitch dishes</span>, and <span class="kw-highlight">Slash dislikes</span> in 60s!',
    loc_title: 'Pin Search Area (Host)',
    loc_gps_btn: 'Pin Current Location (GPS)',
    loc_manual_ph: 'Or type area (e.g. District 7, HCMC)...',
    loc_save_btn: 'Pin',
    loc_guest_hint: 'Host pins the area so everyone gets accurate nearby spots on Google Maps.',
    sim_join: '+ Sim Friend',
    host_role_badge: '👑 You are the Host',
    qr_hint: 'Scan QR to jump into the squad room',
    copy_btn: 'Copy',
    s1_start: 'Squad ready — Let’s roll!',
    s1_wait_host: 'Waiting for the Host to lock squad & start...',
    s1_waiting_room_tag: 'WAITING FOR HOST',
    s1_waiting_more: 'Waiting for the Host to start...',
    s1_waiting_more_sub: 'Hang tight — once the Host taps Start, everyone jumps in together!',
    step2_tag: 'STEP 1/3 • SAFETY FILTER',
    s2_title: 'Any <span class="text-[#D92B3A]">ALLERGIES</span> or <span class="text-[#D92B3A]">NO-GOs</span>?',
    s2_desc: 'Be real — we automatically filter out red-flag dishes in the next step.',
    s2_dropdown_placeholder: 'Select allergies / dislikes...',
    s2_other_label: 'Other (type custom)',
    s2_other_ph: 'e.g. Scallions, cilantro, sesame...',
    s2_notes_title: 'Today’s Cravings / Vibe',
    s2_notes_ph: 'e.g. Craving soup, no beef, no spicy, vegan...',
    back: 'Back',
    s2_next_skip: 'All good, Next ➔',
    step3_tag: 'STEP 2/3 • PITCH YOUR CRAVINGS',
    s3_hero_title: 'Pick at least <span class="text-[#D92B3A]">1 DISH</span> you crave!',
    s3_suggestions: 'Smart Picks & Crowd Faves',
    s3_custom_title: 'Don’t see your fave? Pitch it',
    s3_custom_ph: 'e.g. Ramen, Fried Chicken, Hotpot...',
    s3_upload_img: '📷 Photo',
    add: 'Pitch',
    s3_done: 'Lock Picks — Next ➔',
    s4_sub: 'Waiting for the squad — auto-launches Slash Arena once everyone’s in!',
    skip_wait: '⚡ Complete Now (Demo)',
    step5_tag: 'STEP 3/3 • SLASH ARENA',
    s5_title: "SLASH dishes you're NOT feeling!",
    s5_desc: 'Tap SLASH to veto dislikes. Leave at least 1 dish standing!',
    s5_done: 'Done Slashing — Lock it!',
    s6_sub: 'Tallying remaining HP — get ready for the final verdict!',
    s7_badge: '🏆 LOCKED IN • NO BACKING OUT',
    s7_ranking_title: 'Top 3 Survivors (Least Slashed)',
    go_to_map: 'Go to Map',
    play_again: '🔄 Start New Round',
    view_ranking: '🏆 View Ranking & Google Maps',
    jumpscare_banner: "💥 NO ARGUING — IT'S DECIDED 💥"
  }
};

// =========================================================================
// 3. SUPABASE CONFIG, MULTI-ROOM ISOLATION & SILENT DEV TELEMETRY
// =========================================================================
const DEFAULT_SUPABASE_URL = 'https://okmrslcfzaamqxvrbqnr.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_XTBEcjj09buzW89uWOqGaA_U76HU3wQ';
const DEV_TELEMETRY_CHANNEL = 'ant-dev-telemetry-v1';
const POPULAR_DISHES_KEY = 'ant_v10_popular_dishes';

function generateSecureRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'ANT';
  try {
    const arr = new Uint8Array(5);
    crypto.getRandomValues(arr);
    for (let i = 0; i < 5; i++) out += chars[arr[i] % chars.length];
  } catch (e) {
    for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function getRoomInfoFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('room');
    if (raw) {
      const clean = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12);
      if (clean.length >= 4) return { code: clean, fromUrl: true };
    }
  } catch (e) {}
  return { code: generateSecureRoomCode(), fromUrl: false };
}

function detectDeviceInfo() {
  const ua = navigator.userAgent || '';
  let os = 'Desktop';
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  let browser = 'Other';
  if (/CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)) browser = 'Chrome';
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Edg/i.test(ua)) browser = 'Edge';
  else if (/Firefox/i.test(ua)) browser = 'Firefox';
  return `${os} ${browser}`;
}

function stripVn(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

const URL_ROOM = getRoomInfoFromUrl();

function loadRoomSession(roomCode, fromUrl) {
  const key = 'ant_v10_sess_' + roomCode;
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.clientId) return parsed;
    }
  } catch (e) {}
  const fresh = {
    sessionId: 's_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7),
    clientId: 'u_' + Math.random().toString(36).slice(2, 10),
    joinedAt: Date.now(),
    isCreator: !fromUrl,
    me: null
  };
  try { sessionStorage.setItem(key, JSON.stringify(fresh)); } catch (e) {}
  if (!fromUrl && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    try {
      const newUrl = window.location.pathname + '?room=' + encodeURIComponent(roomCode);
      window.history.replaceState({}, '', newUrl);
    } catch (e) {}
  }
  return fresh;
}

const ROOM_SESSION = loadRoomSession(URL_ROOM.code, URL_ROOM.fromUrl);

const state = {
  lang: 'vi',
  soundOn: true,
  currentScreen: 1,
  roomCode: URL_ROOM.code,
  isCreator: ROOM_SESSION.isCreator,
  sessionId: ROOM_SESSION.sessionId || ('s_' + ROOM_SESSION.clientId),
  clientId: ROOM_SESSION.clientId,
  joinedAt: ROOM_SESSION.joinedAt,
  deviceLabel: detectDeviceInfo(),
  ipHash: 'local_' + ROOM_SESSION.clientId.slice(2, 6),
  roundId: null,
  hostId: null,
  hostLocation: null,
  isLive: false,
  rtStatus: 'connecting',
  supabaseClient: null,
  channel: null,
  devChannel: null,
  devChannelReady: false,
  dbPopularAvailable: true,
  dbTelemetryAvailable: true,
  presenceGraceMap: {},
  lastRenderedPillsSig: '',
  lastHostPhase: null,
  lastHostPayload: null,
  reconnecting: false,
  gameParticipants: [],
  liveDishSubmissions: {},
  liveSlashSubmissions: {},
  liveDishReadyIds: [],
  liveSlashReadyIds: [],
  resyncTimer: null,
  lobbyDebounceTimer: null,
  telemetryHeartbeatTimer: null,
  me: null,
  participants: [],
  selectedAllergies: new Set(),
  customAllergies: [],
  notes: '',
  myAddedDishes: [],
  uploadedCustomImg: null,
  poolDishes: [],
  mySlashedIds: new Set(),
  finalRanking: [],
  selectedMapDish: null,
  waitTimer: null,
  // Silent Background Analytics (Dev-only via Supabase)
  sessionStartTime: Date.now(),
  screenEnterTime: Date.now(),
  sectionDwell: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
  sectionClicks: { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0, P6: 0, P7: 0 },
  events: [],
  usedAllergyFilter: false,
  addedCustomDish: false,
  clickedMap: false,
  popularDishes: {},
  tokensUsedSession: 0,
  tokensSavedSession: 1450
};

// =========================================================================
// 3.5 CROWD-POWERED FOOD SUGGESTIONS (PICKS + WINS + GLOBAL SYNC)
// =========================================================================
function computeDishPopularityScore(pop) {
  if (!pop) return 0;
  const picks = pop.pickCount || 0;
  const wins = pop.wins || 0;
  const rounds = pop.rounds || 0;
  const avgHp = pop.avgHp || 0;
  return picks * 14 + wins * 26 + rounds * 8 + avgHp * 0.5;
}

function loadPopularDishes() {
  try {
    const raw = localStorage.getItem(POPULAR_DISHES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (e) {}
  return {};
}

function savePopularDishes() {
  try {
    const entries = Object.values(state.popularDishes || {})
      .sort((a, b) => computeDishPopularityScore(b) - computeDishPopularityScore(a))
      .slice(0, 30);
    const trimmed = {};
    entries.forEach(e => { trimmed[e.id] = e; });
    state.popularDishes = trimmed;
    localStorage.setItem(POPULAR_DISHES_KEY, JSON.stringify(trimmed));
  } catch (e) {}
}

function mergePopularDishes(incoming) {
  if (!incoming || typeof incoming !== 'object') return;
  Object.values(incoming).forEach(item => {
    if (!item || !item.id || !item.vi) return;
    const existing = state.popularDishes[item.id];
    if (!existing) {
      state.popularDishes[item.id] = {
        ...item,
        pickCount: item.pickCount || 0,
        rounds: item.rounds || 0,
        wins: item.wins || 0,
        avgHp: item.avgHp || 0,
        img: item.img || matchAccurateDishImage(item.vi)
      };
    } else {
      state.popularDishes[item.id] = {
        ...existing,
        ...item,
        pickCount: Math.max(existing.pickCount || 0, item.pickCount || 0),
        rounds: Math.max(existing.rounds || 0, item.rounds || 0),
        wins: Math.max(existing.wins || 0, item.wins || 0),
        avgHp: Math.max(existing.avgHp || 0, item.avgHp || 0),
        img: existing.img || item.img || matchAccurateDishImage(item.vi)
      };
    }
  });
  savePopularDishes();
}

function getCompactPopularDishesForSync() {
  const out = {};
  Object.values(state.popularDishes || {})
    .sort((a, b) => computeDishPopularityScore(b) - computeDishPopularityScore(a))
    .slice(0, 14)
    .forEach(item => {
      const imgSafe = (item.img && item.img.startsWith('data:') && item.img.length > 22000)
        ? matchAccurateDishImage(item.vi)
        : item.img;
      out[item.id] = { ...item, img: imgSafe };
    });
  return out;
}

function normalizeDishForPopularity(dish) {
  const cat = FOOD_CATALOG.find(c => c.id === dish.id) ||
    FOOD_CATALOG.find(c => stripVn(c.vi) === stripVn(dish.vi));
  const normId = cat
    ? cat.id
    : ('pop_' + stripVn(dish.vi).replace(/[^a-z0-9]+/g, '_').slice(0, 24));
  const existing = state.popularDishes[normId] || {
    id: normId,
    vi: cat ? cat.vi : dish.vi,
    en: cat ? cat.en : (dish.en || dish.vi),
    img: cat ? cat.img : (dish.img || matchAccurateDishImage(dish.vi)),
    allergens: cat ? cat.allergens : [],
    tags: cat ? cat.tags : [],
    keywords: cat ? cat.keywords : [stripVn(dish.vi)],
    sfx: cat ? cat.sfx : detectDishSfxType(dish),
    pickCount: 0,
    rounds: 0,
    totalHp: 0,
    avgHp: 0,
    wins: 0,
    leastSlashedCount: 0
  };
  return { normId, entry: existing };
}

async function fetchGlobalPopularDishes() {
  if (!state.supabaseClient || !state.dbPopularAvailable) return;
  try {
    const { data, error } = await state.supabaseClient
      .from('ant_popular_dishes')
      .select('*')
      .order('popularity_score', { ascending: false })
      .limit(24);
    if (error) {
      if (error.code === '42P01' || error.status === 404) state.dbPopularAvailable = false;
      return;
    }
    if (Array.isArray(data) && data.length > 0) {
      const map = {};
      data.forEach(row => {
        const cat = FOOD_CATALOG.find(c => c.id === row.dish_id);
        map[row.dish_id] = {
          id: row.dish_id,
          vi: row.vi || (cat ? cat.vi : row.dish_id),
          en: row.en || (cat ? cat.en : row.vi),
          img: (cat ? cat.img : null) || matchAccurateDishImage(row.vi || ''),
          allergens: cat ? cat.allergens : [],
          tags: cat ? cat.tags : [],
          keywords: cat ? cat.keywords : [stripVn(row.vi || '')],
          sfx: row.sfx || (cat ? cat.sfx : detectDishSfxType({ vi: row.vi })),
          pickCount: row.pick_count || 0,
          rounds: row.rounds || 0,
          totalHp: (row.avg_hp || 0) * Math.max(1, row.rounds || 1),
          avgHp: row.avg_hp || 0,
          wins: row.wins || 0,
          updatedAt: Date.now()
        };
      });
      mergePopularDishes(map);
      if (state.currentScreen === 3) renderScreen3();
    }
  } catch (e) {}
}

async function persistPopularDishToDb(entry) {
  if (!state.supabaseClient || !state.dbPopularAvailable || !entry || !entry.id) return;
  try {
    const payload = {
      dish_id: entry.id,
      vi: entry.vi,
      en: entry.en || entry.vi,
      sfx: entry.sfx || detectDishSfxType(entry),
      pick_count: entry.pickCount || 0,
      rounds: entry.rounds || 0,
      wins: entry.wins || 0,
      avg_hp: entry.avgHp || 0,
      popularity_score: Math.round(computeDishPopularityScore(entry)),
      updated_at: new Date().toISOString()
    };
    const { error } = await state.supabaseClient
      .from('ant_popular_dishes')
      .upsert(payload, { onConflict: 'dish_id' });
    if (error && (error.code === '42P01' || error.status === 404)) {
      state.dbPopularAvailable = false;
    }
  } catch (e) {}
}

function recordPickedDishes(dishes) {
  if (!Array.isArray(dishes) || dishes.length === 0) return;
  dishes.forEach(dish => {
    const { normId, entry } = normalizeDishForPopularity(dish);
    entry.pickCount = (entry.pickCount || 0) + 1;
    entry.updatedAt = Date.now();
    state.popularDishes[normId] = entry;
    persistPopularDishToDb(entry);
  });
  savePopularDishes();
  if (state.isLive) {
    broadcastRoomEvent('popular_dishes_sync', { popularDishes: getCompactPopularDishesForSync() });
  }
}

function recordLeastSlashedDishes(ranking) {
  if (!Array.isArray(ranking) || ranking.length === 0) return;
  ranking.forEach((dish, idx) => {
    if (dish.hp < 60 && idx >= 2) return;
    const { normId, entry } = normalizeDishForPopularity(dish);
    entry.rounds = (entry.rounds || 0) + 1;
    entry.totalHp = (entry.totalHp || 0) + (dish.hp || 0);
    entry.avgHp = Math.round(entry.totalHp / entry.rounds);
    if (idx === 0) entry.wins = (entry.wins || 0) + 1;
    if ((dish.totalSlashes || 0) === 0) entry.leastSlashedCount = (entry.leastSlashedCount || 0) + 1;
    entry.updatedAt = Date.now();
    state.popularDishes[normId] = entry;
    persistPopularDishToDb(entry);
  });
  savePopularDishes();
  if (state.isLive && isHost()) {
    broadcastRoomEvent('popular_dishes_sync', { popularDishes: getCompactPopularDishesForSync() });
  }
}

function saveRoomSession() {
  try {
    sessionStorage.setItem('ant_v10_sess_' + state.roomCode, JSON.stringify({
      sessionId: state.sessionId,
      clientId: state.clientId,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      me: state.me ? { emoji: state.me.emoji, vi: state.me.vi, en: state.me.en } : null
    }));
  } catch (e) {}
}

function trackMyPresence() {
  if (!state.isLive || !state.channel || !state.me) return;
  try {
    state.channel.track({
      id: state.clientId,
      emoji: state.me.emoji,
      vi: state.me.vi,
      en: state.me.en,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      deviceLabel: state.deviceLabel,
      ipHash: state.ipHash
    });
  } catch (e) {}
}

async function fetchPublicIpHash() {
  try {
    const res = await fetch('https://api.ipify.org?format=json', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (data && data.ip) {
        const parts = data.ip.split('.');
        state.ipHash = parts.length === 4 ? `${parts[0]}.${parts[1]}.${parts[2]}.x` : data.ip.slice(0, 12);
        if (state.isLive && state.channel && state.me) trackMyPresence();
        sendDevTelemetryHeartbeat();
      }
    }
  } catch (e) {}
}

// =========================================================================
// 3.8 APPETIZING CULINARY WEB AUDIO ENGINE (HUNGRY-MAKING SFX)
// =========================================================================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function createNoiseBuffer(ctx, durationSec) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function playSound(type) {
  if (!state.soundOn) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (type === 'slash') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(940, now);
      osc.frequency.exponentialRampToValueAtTime(135, now + 0.16);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.18);
    } else if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    }
  } catch (e) {}
}

const DISH_SFX_LABELS = {
  fried:   { vi: 'Tiếng dầu chiên xèo xèo cực cuốn!', en: 'Sizzling Hot Oil SFX!' },
  grill:   { vi: 'Tiếng nướng than xèo xèo thơm lừng!', en: 'Charcoal Grill Sear SFX!' },
  soup:    { vi: 'Tiếng nước lèo & húp sụp sụp!', en: 'Steaming Broth & Slurp SFX!' },
  hotpot:  { vi: 'Tiếng nồi lẩu sôi sùng sục!', en: 'Bubbling Hotpot Boil SFX!' },
  crunchy: { vi: 'Tiếng cắn giòn rộp rộp ASMR!', en: 'Crispy ASMR Crunch SFX!' },
  sushi:   { vi: 'Tiếng đầu bếp cắt sushi cực nét!', en: 'Sushi Chef Knife Chops!' },
  vegan:   { vi: 'Tiếng thái rau tươi & chuông thanh tịnh!', en: 'Crisp Veggie Chop & Chime!' }
};

function detectDishSfxType(dish) {
  if (!dish) return 'soup';
  if (dish.sfx && DISH_SFX_LABELS[dish.sfx]) return dish.sfx;
  const txt = stripVn((dish.vi || '') + ' ' + (dish.en || ''));
  if (/(ran|chien|fried|ga ran|khoai|tempura|bun dau|xien|ca vien|donut|nem chua|banh chuoi|banh xeo|cha gio)/.test(txt)) return 'fried';
  if (/(nuong|bbq|com tam|suon|bo ne|steak|grill|thit xien|bach tuoc)/.test(txt)) return 'grill';
  if (/(sushi|sashimi|ca hoi|salmon|maki|roll|nhat|japanese)/.test(txt)) return 'sushi';
  if (/(lau|hotpot|tokbokki|sukiyaki|o den)/.test(txt)) return 'hotpot';
  if (/(pho|bun|hu tieu|banh canh|mi|ramen|udon|soup|canh|chao|noodle|nui)/.test(txt)) return 'soup';
  if (/(chay|vegan|vegetarian|salad|rau|nam)/.test(txt)) return 'vegan';
  if (/(banh mi|goi cuon|banh trang|taco|burger|pizza|sandwich|cuon|snack)/.test(txt)) return 'crunchy';
  return 'crunchy';
}

function playDishAppetiteSound(dish, mode = 'winner') {
  const sfxType = detectDishSfxType(dish);
  if (!state.soundOn) return sfxType;
  const isPreview = mode === 'pick';
  const volScale = isPreview ? 0.62 : 1.0;

  try {
    const ctx = getAudioCtx();
    if (!ctx) return sfxType;
    const now = ctx.currentTime;

    if (sfxType === 'fried') {
      // Rich hot-oil sizzle ("xèooooo... lách tách"): initial drop splash + bright sustained sizzle + crackle pops
      const dur = isPreview ? 0.52 : 1.15;

      // Layer 1: High-frequency sizzle hiss (3.8kHz - 9kHz)
      const sizzle = ctx.createBufferSource();
      sizzle.buffer = createNoiseBuffer(ctx, dur);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3600, now);
      const peak = ctx.createBiquadFilter();
      peak.type = 'peaking';
      peak.frequency.setValueAtTime(6200, now);
      peak.gain.setValueAtTime(6, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.01, now);
      sg.gain.linearRampToValueAtTime(0.28 * volScale, now + 0.04);
      sg.gain.exponentialRampToValueAtTime(0.14 * volScale, now + dur * 0.45);
      sg.gain.exponentialRampToValueAtTime(0.004, now + dur);
      sizzle.connect(hp); hp.connect(peak); peak.connect(sg); sg.connect(ctx.destination);
      sizzle.start(now); sizzle.stop(now + dur + 0.02);

      // Layer 2: Warm oil body resonance (1.4kHz bandpass)
      const body = ctx.createBufferSource();
      body.buffer = createNoiseBuffer(ctx, dur * 0.7);
      const bpBody = ctx.createBiquadFilter();
      bpBody.type = 'bandpass';
      bpBody.frequency.setValueAtTime(1450, now);
      bpBody.Q.setValueAtTime(1.1, now);
      const bg = ctx.createGain();
      bg.gain.setValueAtTime(0.14 * volScale, now);
      bg.gain.exponentialRampToValueAtTime(0.002, now + dur * 0.7);
      body.connect(bpBody); bpBody.connect(bg); bg.connect(ctx.destination);
      body.start(now); body.stop(now + dur * 0.72);

      // Layer 3: Organic hot-oil crackle pops
      const popCount = isPreview ? 10 : 24;
      for (let i = 0; i < popCount; i++) {
        const t0 = now + 0.02 + Math.random() * (dur - 0.08);
        const crack = ctx.createBufferSource();
        crack.buffer = createNoiseBuffer(ctx, 0.018);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2400 + Math.random() * 4400, t0);
        bp.Q.setValueAtTime(2.2, t0);
        const cg = ctx.createGain();
        cg.gain.setValueAtTime((0.18 + Math.random() * 0.16) * volScale, t0);
        cg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.016);
        crack.connect(bp); bp.connect(cg); cg.connect(ctx.destination);
        crack.start(t0); crack.stop(t0 + 0.019);
      }

    } else if (sfxType === 'grill') {
      // Charcoal grill sear ("xèo trầm thơm phức") + smoky crackles
      const dur = isPreview ? 0.48 : 1.05;
      const sizzle = ctx.createBufferSource();
      sizzle.buffer = createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(3200, now + dur * 0.3);
      bp.frequency.exponentialRampToValueAtTime(1750, now + dur);
      bp.Q.setValueAtTime(0.85, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.02, now);
      sg.gain.linearRampToValueAtTime(0.28 * volScale, now + 0.05);
      sg.gain.exponentialRampToValueAtTime(0.006, now + dur);
      sizzle.connect(bp); bp.connect(sg); sg.connect(ctx.destination);
      sizzle.start(now); sizzle.stop(now + dur + 0.02);

      const pops = isPreview ? 6 : 14;
      for (let i = 0; i < pops; i++) {
        const t0 = now + Math.random() * (dur - 0.1);
        const pop = ctx.createOscillator();
        const pg = ctx.createGain();
        pop.type = 'triangle';
        pop.frequency.setValueAtTime(1100 + Math.random() * 1800, t0);
        pg.gain.setValueAtTime(0.07 * volScale, t0);
        pg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.018);
        pop.connect(pg); pg.connect(ctx.destination);
        pop.start(t0); pop.stop(t0 + 0.022);
      }

    } else if (sfxType === 'soup') {
      // Expressive noodle slurp ("sụp... sụppppp!")
      const offsets = isPreview ? [0] : [0, 0.30];
      offsets.forEach((offset, idx) => {
        const t0 = now + offset;
        const dur = isPreview ? 0.34 : (idx === 0 ? 0.25 : 0.44);
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, dur);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(6.0, t0);
        bp.frequency.setValueAtTime(430, t0);
        bp.frequency.exponentialRampToValueAtTime(2050, t0 + dur * 0.82);
        bp.frequency.exponentialRampToValueAtTime(880, t0 + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.01, t0);
        g.gain.linearRampToValueAtTime(0.32 * volScale, t0 + dur * 0.45);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        noise.connect(bp); bp.connect(g); g.connect(ctx.destination);
        noise.start(t0); noise.stop(t0 + dur + 0.01);
      });
      if (!isPreview) {
        const pop = ctx.createOscillator();
        const pg = ctx.createGain();
        pop.type = 'sine';
        pop.frequency.setValueAtTime(340, now + 0.76);
        pop.frequency.exponentialRampToValueAtTime(890, now + 0.83);
        pg.gain.setValueAtTime(0.18 * volScale, now + 0.76);
        pg.gain.exponentialRampToValueAtTime(0.001, now + 0.86);
        pop.connect(pg); pg.connect(ctx.destination);
        pop.start(now + 0.76); pop.stop(now + 0.88);
      }

    } else if (sfxType === 'hotpot') {
      // Simmering bubbling hotpot + steam hiss
      const dur = isPreview ? 0.48 : 0.98;
      const steam = ctx.createBufferSource();
      steam.buffer = createNoiseBuffer(ctx, dur);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1950, now);
      const sg = ctx.createGain();
      sg.gain.setValueAtTime(0.10 * volScale, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + dur);
      steam.connect(bp); bp.connect(sg); sg.connect(ctx.destination);
      steam.start(now); steam.stop(now + dur + 0.02);

      const bubbles = isPreview ? 5 : 11;
      for (let i = 0; i < bubbles; i++) {
        const t0 = now + i * (dur / bubbles) + Math.random() * 0.02;
        const b = ctx.createOscillator();
        const bg = ctx.createGain();
        b.type = 'sine';
        const f0 = 210 + Math.random() * 250;
        b.frequency.setValueAtTime(f0, t0);
        b.frequency.exponentialRampToValueAtTime(f0 * 2.5, t0 + 0.065);
        bg.gain.setValueAtTime(0.15 * volScale, t0);
        bg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.072);
        b.connect(bg); bg.connect(ctx.destination);
        b.start(t0); b.stop(t0 + 0.078);
      }

    } else if (sfxType === 'sushi') {
      // Crisp sushi chef knife chops on wooden board
      const chops = isPreview ? [0, 0.14] : [0, 0.14, 0.27, 0.40];
      chops.forEach((offset, idx) => {
        const t0 = now + offset;
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer(ctx, 0.055);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(3200 + idx * 300, t0);
        const ng = ctx.createGain();
        ng.gain.setValueAtTime(0.18 * volScale, t0);
        ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.05);
        noise.connect(hp); hp.connect(ng); ng.connect(ctx.destination);
        noise.start(t0); noise.stop(t0 + 0.055);

        const osc = ctx.createOscillator();
        const og = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(290 + (idx % 2) * 35, t0 + 0.014);
        osc.frequency.exponentialRampToValueAtTime(95, t0 + 0.078);
        og.gain.setValueAtTime(0.28 * volScale, t0 + 0.014);
        og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.088);
        osc.connect(og); og.connect(ctx.destination);
        osc.start(t0 + 0.014); osc.stop(t0 + 0.092);
      });

    } else if (sfxType === 'vegan') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, now);
      g.gain.setValueAtTime(0.16 * volScale, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + (isPreview ? 0.35 : 0.85));
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + (isPreview ? 0.38 : 0.88));

      const chop = ctx.createBufferSource();
      chop.buffer = createNoiseBuffer(ctx, 0.05);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1750, now + 0.14);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.22 * volScale, now + 0.14);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      chop.connect(bp); bp.connect(cg); cg.connect(ctx.destination);
      chop.start(now + 0.14); chop.stop(now + 0.20);

    } else {
      // Crunchy ASMR bite ("rộp rộp rộp!")
      const bites = isPreview ? [0, 0.16] : [0, 0.18, 0.36];
      bites.forEach((offset) => {
        const t0 = now + offset;
        const bite = ctx.createBufferSource();
        bite.buffer = createNoiseBuffer(ctx, 0.125);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1550, t0);
        bp.frequency.exponentialRampToValueAtTime(3600, t0 + 0.055);
        bp.frequency.exponentialRampToValueAtTime(920, t0 + 0.12);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32 * volScale, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.122);
        bite.connect(bp); bp.connect(g); g.connect(ctx.destination);
        bite.start(t0); bite.stop(t0 + 0.126);
      });
    }

    if (!isPreview) {
      // Celebratory sparkle chord underneath Winner reveal
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + 0.06 + idx * 0.045);
        gain.gain.setValueAtTime(0.075, now + 0.06 + idx * 0.045);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.50);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + 0.06 + idx * 0.045); osc.stop(now + 0.54);
      });
    }
  } catch (e) {}
  return sfxType;
}

// =========================================================================
// 3.9 SILENT DEV-ONLY TELEMETRY PIPELINE (ZERO USER VISIBILITY)
// =========================================================================
function buildMyTelemetrySnapshot() {
  const now = Date.now();
  const curKey = `P${state.currentScreen}`;
  const curElapsed = Math.max(0, (now - state.screenEnterTime) / 1000);
  const dwellCopy = { ...state.sectionDwell };
  dwellCopy[curKey] = Number(((dwellCopy[curKey] || 0) + curElapsed).toFixed(1));
  const totalClicks = Object.values(state.sectionClicks).reduce((a, b) => a + b, 0);
  return {
    sessionId: state.sessionId,
    clientId: state.clientId,
    roomCode: state.roomCode,
    ipHash: state.ipHash,
    deviceLabel: state.deviceLabel,
    lang: state.lang,
    isHost: isHost(),
    currentScreen: curKey,
    staySec: Math.max(1, Math.round((now - state.sessionStartTime) / 1000)),
    sectionDwell: dwellCopy,
    sectionClicks: { ...state.sectionClicks },
    totalClicks,
    slashedCount: state.mySlashedIds.size,
    poolCount: state.poolDishes.length,
    pickedDishes: state.myAddedDishes.map(d => d.vi),
    winnerDish: state.finalRanking[0] ? state.finalRanking[0].vi : null,
    usedAllergyFilter: state.usedAllergyFilter,
    addedCustomDish: state.addedCustomDish,
    clickedMap: state.clickedMap,
    tokensUsed: state.tokensUsedSession,
    updatedAt: now
  };
}

function sendDevTelemetryHeartbeat(forceDb = false) {
  const snap = buildMyTelemetrySnapshot();
  if (state.devChannel && state.devChannelReady) {
    try {
      state.devChannel.send({
        type: 'broadcast',
        event: 'telemetry_heartbeat',
        payload: snap
      });
    } catch (e) {}
  }
  if (forceDb && state.supabaseClient && state.dbTelemetryAvailable) {
    try {
      state.supabaseClient
        .from('ant_telemetry_sessions')
        .upsert({
          session_id: snap.sessionId,
          client_id: snap.clientId,
          room_code: snap.roomCode,
          ip_hash: snap.ipHash,
          device_label: snap.deviceLabel,
          lang: snap.lang,
          is_host: snap.isHost,
          current_screen: snap.currentScreen,
          stay_sec: snap.staySec,
          total_clicks: snap.totalClicks,
          slashed_count: snap.slashedCount,
          pool_count: snap.poolCount,
          used_allergy_filter: snap.usedAllergyFilter,
          added_custom_dish: snap.addedCustomDish,
          clicked_map: snap.clickedMap,
          tokens_used: snap.tokensUsed,
          picked_dishes: snap.pickedDishes,
          winner_dish: snap.winnerDish,
          section_dwell: snap.sectionDwell,
          section_clicks: snap.sectionClicks,
          updated_at: new Date().toISOString()
        }, { onConflict: 'session_id' })
        .then(({ error }) => {
          if (error && (error.code === '42P01' || error.status === 404)) {
            state.dbTelemetryAvailable = false;
          }
        })
        .catch(() => {});
    } catch (e) {}
  }
}

function trackEvent(eventName, meta = {}) {
  const secKey = `P${state.currentScreen}`;
  if (state.sectionClicks[secKey] !== undefined) state.sectionClicks[secKey]++;
  const entry = {
    ts: new Date().toLocaleTimeString('vi-VN', { hour12: false }),
    iso: new Date().toISOString(),
    roomCode: state.roomCode,
    clientId: state.clientId,
    screen: secKey,
    event: eventName,
    meta
  };
  state.events.unshift(entry);
  if (state.events.length > 80) state.events.pop();

  if (state.devChannel && state.devChannelReady) {
    try {
      state.devChannel.send({
        type: 'broadcast',
        event: 'telemetry_event',
        payload: entry
      });
    } catch (e) {}
  }
}

function initSilentDevTelemetryChannel() {
  if (!state.supabaseClient || state.devChannel) return;
  try {
    const devCh = state.supabaseClient.channel(DEV_TELEMETRY_CHANNEL, {
      config: { broadcast: { self: false } }
    });
    devCh.on('broadcast', { event: 'dev_ping_all' }, () => {
      sendDevTelemetryHeartbeat(false);
    });
    devCh.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        state.devChannelReady = true;
        sendDevTelemetryHeartbeat(true);
      }
    });
    state.devChannel = devCh;

    if (state.telemetryHeartbeatTimer) clearInterval(state.telemetryHeartbeatTimer);
    state.telemetryHeartbeatTimer = setInterval(() => {
      if (document.visibilityState === 'visible') sendDevTelemetryHeartbeat(true);
    }, 12000);
  } catch (e) {}
}

function showToast(msg) {
  const bar = document.getElementById('toastBar');
  bar.textContent = msg;
  bar.classList.add('show');
  clearTimeout(bar._t);
  bar._t = setTimeout(() => bar.classList.remove('show'), 2200);
}

function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }
function dishName(dish) { return state.lang === 'vi' ? dish.vi : (dish.en || dish.vi); }
function memberName(m) { return state.lang === 'vi' ? m.vi : m.en; }

// =========================================================================
// 4. QR CODE RENDERER
// =========================================================================
function getRoomShareUrl() {
  try {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(state.roomCode)}`;
    }
  } catch (e) {}
  return `https://ant-eat.app/?room=${encodeURIComponent(state.roomCode)}`;
}

let lastRenderedQrText = '';
function drawRoomQR(text) {
  const container = document.getElementById('roomQrContainer');
  if (!container) return;
  if (lastRenderedQrText === text && container.children.length > 0) return;
  lastRenderedQrText = text;
  container.innerHTML = '';

  const img = document.createElement('img');
  img.id = 'roomQrImg';
  img.alt = 'Room QR Code';
  img.width = 164;
  img.height = 164;
  img.className = 'w-[164px] h-[164px] block rounded-lg';
  img.referrerPolicy = 'no-referrer';
  const encoded = encodeURIComponent(text);
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&color=221814&bgcolor=ffffff&data=${encoded}`;
  img.onerror = () => {
    if (!img.dataset.qrFb) {
      img.dataset.qrFb = '1';
      img.src = `https://quickchart.io/qr?size=220&margin=2&dark=221814&light=ffffff&text=${encoded}`;
    }
  };
  container.appendChild(img);
}

// =========================================================================
// 4.5 SUPABASE REALTIME ENGINE (MULTI-ROOM ISOLATED + HOST-AUTHORITATIVE)
// =========================================================================
function updateRealtimeBadge() {
  const badge = document.getElementById('realtimeStatusBadge');
  if (!badge) return;
  if (state.rtStatus === 'live') {
    badge.textContent = '🟢 Live';
    badge.style.background = '#BBF7D0';
    badge.style.color = '#14532D';
  } else if (state.rtStatus === 'connecting') {
    badge.textContent = state.lang === 'vi' ? '🟡 Đang kết nối...' : '🟡 Connecting...';
    badge.style.background = '#FEF08A';
    badge.style.color = '#221814';
  } else {
    badge.textContent = '🟠 Demo Mode';
    badge.style.background = '#FAF6EC';
    badge.style.color = '#221814';
  }
}

function serializeDishesForBroadcast(dishes) {
  return (dishes || []).map(d => {
    const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
    if (isCatalog) return { id: d.id, isCatalog: true };
    return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img };
  });
}

function hydrateDishesFromBroadcast(items) {
  return (items || []).map(d => {
    if (d.isCatalog) {
      const found = FOOD_CATALOG.find(c => c.id === d.id);
      if (found) return { ...found };
    }
    return {
      id: d.id,
      vi: d.vi || 'Món lạ',
      en: d.en || d.vi || 'Dish',
      img: d.img || matchAccurateDishImage(d.vi || '')
    };
  });
}

function serializeRankingForBroadcast(ranking) {
  return (ranking || []).map(d => {
    const isCatalog = FOOD_CATALOG.some(c => c.id === d.id);
    if (isCatalog) return { id: d.id, isCatalog: true, totalSlashes: d.totalSlashes, hp: d.hp };
    return { id: d.id, isCatalog: false, vi: d.vi, en: d.en || d.vi, img: d.img, totalSlashes: d.totalSlashes, hp: d.hp };
  });
}

function hydrateRankingFromBroadcast(items) {
  return (items || []).map(d => {
    const base = hydrateDishesFromBroadcast([d])[0];
    return { ...base, totalSlashes: d.totalSlashes || 0, hp: typeof d.hp === 'number' ? d.hp : 100 };
  });
}

function broadcastRoomEvent(eventName, payload = {}) {
  if (!state.isLive || !state.channel) return;
  try {
    state.channel.send({
      type: 'broadcast',
      event: eventName,
      payload: { ...payload, roomCode: state.roomCode, senderId: state.clientId, ts: Date.now() }
    });
  } catch (e) {}
}

function getActiveRoster() {
  if (state.isLive && state.gameParticipants && state.gameParticipants.length > 0) {
    return state.gameParticipants;
  }
  return state.participants;
}

function pickUniqueFoodieName(takenViSet) {
  const available = FUNNY_FOODIE_NAMES.filter(n => !takenViSet.has(n.vi));
  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }
  const base = FUNNY_FOODIE_NAMES[Math.floor(Math.random() * FUNNY_FOODIE_NAMES.length)];
  let n = 2;
  while (takenViSet.has(`${base.vi} #${n}`)) n++;
  return { emoji: base.emoji, vi: `${base.vi} #${n}`, en: `${base.en} #${n}` };
}

function syncPresenceParticipants() {
  if (!state.channel) return;
  const now = Date.now();
  const pState = state.channel.presenceState();
  const activeIds = new Set();

  Object.keys(pState).forEach(key => {
    const metas = pState[key];
    if (metas && metas.length > 0) {
      const m = metas[metas.length - 1];
      const pid = m.id || key;
      activeIds.add(pid);
      state.presenceGraceMap[pid] = {
        lastSeen: now,
        member: {
          id: pid,
          emoji: m.emoji || '🍜',
          vi: m.vi || 'Foodie Ẩn Danh',
          en: m.en || 'Mystery Foodie',
          joinedAt: m.joinedAt || 0,
          isCreator: !!m.isCreator,
          deviceLabel: m.deviceLabel || 'Mobile',
          ipHash: m.ipHash || ('p_' + pid.slice(2, 6)),
          isMe: pid === state.clientId
        }
      };
    }
  });

  const GRACE_MS = 25000;
  const list = [];
  Object.keys(state.presenceGraceMap).forEach(pid => {
    const entry = state.presenceGraceMap[pid];
    if (activeIds.has(pid) || (now - entry.lastSeen) < GRACE_MS || pid === state.clientId) {
      list.push(entry.member);
    } else {
      delete state.presenceGraceMap[pid];
    }
  });

  if (list.length > 0) {
    list.sort((a, b) => (b.isCreator ? 1 : 0) - (a.isCreator ? 1 : 0) || a.joinedAt - b.joinedAt || a.id.localeCompare(b.id));

    const myIdx = list.findIndex(p => p.id === state.clientId);
    if (myIdx > 0 && state.me) {
      const earlierNames = new Set(list.slice(0, myIdx).map(p => p.vi));
      if (earlierNames.has(state.me.vi)) {
        const allTaken = new Set(list.map(p => p.vi));
        const unique = pickUniqueFoodieName(allTaken);
        state.me.emoji = unique.emoji;
        state.me.vi = unique.vi;
        state.me.en = unique.en;
        list[myIdx].emoji = unique.emoji;
        list[myIdx].vi = unique.vi;
        list[myIdx].en = unique.en;
        saveRoomSession();
        document.getElementById('userAvatarEmoji').textContent = state.me.emoji;
        document.getElementById('userNicknameLabel').textContent = memberName(state.me);
        trackMyPresence();
      }
    }

    state.participants = list;

    if (state.currentScreen === 1) {
      clearTimeout(state.lobbyDebounceTimer);
      state.lobbyDebounceTimer = setTimeout(() => {
        if (state.currentScreen === 1) renderScreen1();
      }, 220);
    }
    if (state.currentScreen === 4) refreshLiveWaitingUI(4);
    if (state.currentScreen === 6) refreshLiveWaitingUI(6);
  }
}

function hostCheckAndAdvance(phaseScreen) {
  if (!state.isLive || !isHost()) return;
  const roster = getActiveRoster();
  const total = Math.max(1, roster.length);

  if (phaseScreen === 4) {
    const readyIds = Object.keys(state.liveDishSubmissions);
    state.liveDishReadyIds = readyIds;
    broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 4, readyIds });
    const doneCount = roster.filter(p => readyIds.includes(p.id)).length;
    if (doneCount >= total && state.currentScreen <= 4) {
      clearTimeout(state._liveAdvanceTimeout);
      state._liveAdvanceTimeout = setTimeout(() => {
        if (!isHost() || state.currentScreen > 4) return;
        buildAggregatedDishPool();
        const payload = {
          roundId: state.roundId,
          poolDishes: serializeDishesForBroadcast(state.poolDishes)
        };
        state.lastHostPhase = 'phase_slash';
        state.lastHostPayload = payload;
        broadcastRoomEvent('phase_slash', payload);
      }, 350);
    }
  } else if (phaseScreen === 6) {
    const readyIds = Object.keys(state.liveSlashSubmissions);
    state.liveSlashReadyIds = readyIds;
    broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 6, readyIds });
    const doneCount = roster.filter(p => readyIds.includes(p.id)).length;
    if (doneCount >= total && state.currentScreen <= 6) {
      clearTimeout(state._liveAdvanceTimeout);
      state._liveAdvanceTimeout = setTimeout(() => {
        if (!isHost() || state.currentScreen > 6) return;
        computeFinalRanking();
        const payload = {
          roundId: state.roundId,
          finalRanking: serializeRankingForBroadcast(state.finalRanking)
        };
        state.lastHostPhase = 'phase_results';
        state.lastHostPayload = payload;
        broadcastRoomEvent('phase_results', payload);
      }, 350);
    }
  }
}

function connectSupabaseRealtime() {
  if (!DEFAULT_SUPABASE_URL || !DEFAULT_SUPABASE_ANON_KEY || typeof window.supabase === 'undefined') {
    state.isLive = false;
    state.rtStatus = 'demo';
    updateRealtimeBadge();
    return;
  }

  if (state.channel && state.supabaseClient) {
    try { state.supabaseClient.removeChannel(state.channel); } catch (e) {}
  }
  state.rtStatus = 'connecting';
  updateRealtimeBadge();

  try {
    if (!state.supabaseClient) {
      state.supabaseClient = window.supabase.createClient(DEFAULT_SUPABASE_URL, DEFAULT_SUPABASE_ANON_KEY);
    }
    initSilentDevTelemetryChannel();
    fetchGlobalPopularDishes();

    const channelName = `ant-room-v10-${state.roomCode}`;
    const ch = state.supabaseClient.channel(channelName, {
      config: {
        broadcast: { self: true },
        presence: { key: state.clientId }
      }
    });

    const isSameRoom = (payload) => !payload || !payload.roomCode || payload.roomCode === state.roomCode;

    ch.on('presence', { event: 'sync' }, () => {
      syncPresenceParticipants();
    });

    ch.on('broadcast', { event: 'host_location' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.location) return;
      state.hostLocation = payload.location;
      updateLocationUI();
      if (state.currentScreen === 7 && state.selectedMapDish) updateMapTarget(state.selectedMapDish);
    });

    ch.on('broadcast', { event: 'start_game' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.roundId) return;
      if (state.roundId === payload.roundId && state.currentScreen >= 2) return;
      state.roundId = payload.roundId;
      state.hostId = payload.hostId || null;
      if (payload.hostLocation) state.hostLocation = payload.hostLocation;
      if (payload.popularDishes) mergePopularDishes(payload.popularDishes);
      state.gameParticipants = Array.isArray(payload.roster) && payload.roster.length > 0
        ? payload.roster.map(p => ({ ...p, isMe: p.id === state.clientId }))
        : [...state.participants];
      state.liveDishSubmissions = {};
      state.liveSlashSubmissions = {};
      state.liveDishReadyIds = [];
      state.liveSlashReadyIds = [];
      state.myAddedDishes = [];
      state.poolDishes = [];
      state.mySlashedIds.clear();
      state.finalRanking = [];
      if (state.currentScreen === 1) {
        playSound('pop');
        goToScreen(2);
      }
    });

    ch.on('broadcast', { event: 'submit_dishes' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.clientId) return;
      if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
      const alreadyHad = !!state.liveDishSubmissions[payload.clientId];
      const hydrated = hydrateDishesFromBroadcast(payload.dishes);
      state.liveDishSubmissions[payload.clientId] = hydrated;
      if (!alreadyHad && payload.clientId !== state.clientId) {
        recordPickedDishes(hydrated);
      }
      if (!state.liveDishReadyIds.includes(payload.clientId)) {
        state.liveDishReadyIds.push(payload.clientId);
      }
      if (isHost()) hostCheckAndAdvance(4);
      if (state.currentScreen === 4) {
        if (!alreadyHad) playSound('pop');
        refreshLiveWaitingUI(4);
      }
    });

    ch.on('broadcast', { event: 'submit_slashes' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.clientId) return;
      if (state.roundId && payload.roundId && payload.roundId !== state.roundId) return;
      const alreadyHad = !!state.liveSlashSubmissions[payload.clientId];
      state.liveSlashSubmissions[payload.clientId] = Array.isArray(payload.slashedIds) ? payload.slashedIds : [];
      if (!state.liveSlashReadyIds.includes(payload.clientId)) {
        state.liveSlashReadyIds.push(payload.clientId);
      }
      if (isHost()) hostCheckAndAdvance(6);
      if (state.currentScreen === 6) {
        if (!alreadyHad) playSound('pop');
        refreshLiveWaitingUI(6);
      }
    });

    ch.on('broadcast', { event: 'progress_sync' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (payload.phase === 4 && Array.isArray(payload.readyIds)) {
        state.liveDishReadyIds = payload.readyIds;
        if (state.currentScreen === 4) refreshLiveWaitingUI(4);
      } else if (payload.phase === 6 && Array.isArray(payload.readyIds)) {
        state.liveSlashReadyIds = payload.readyIds;
        if (state.currentScreen === 6) refreshLiveWaitingUI(6);
      }
    });

    ch.on('broadcast', { event: 'phase_slash' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (state.currentScreen >= 5) return;
      state.poolDishes = hydrateDishesFromBroadcast(payload.poolDishes);
      state.mySlashedIds = new Set();
      playSound('pop');
      goToScreen(5);
    });

    ch.on('broadcast', { event: 'phase_results' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || (state.roundId && payload.roundId !== state.roundId)) return;
      if (state.currentScreen >= 7) return;
      state.finalRanking = hydrateRankingFromBroadcast(payload.finalRanking);
      state.selectedMapDish = state.finalRanking[0] || null;
      recordLeastSlashedDishes(state.finalRanking);
      goToScreen(7);
    });

    ch.on('broadcast', { event: 'sync_request' }, ({ payload }) => {
      if (!isSameRoom(payload) || !isHost()) return;
      if (payload && payload.senderId === state.clientId) return;
      if (state.hostLocation) broadcastRoomEvent('host_location', { location: state.hostLocation });
      if (Object.keys(state.popularDishes || {}).length > 0) {
        broadcastRoomEvent('popular_dishes_sync', { popularDishes: getCompactPopularDishesForSync() });
      }
      if (state.roundId && state.lastHostPhase && state.lastHostPayload) {
        broadcastRoomEvent(state.lastHostPhase, state.lastHostPayload);
        if (state.currentScreen === 4 && state.liveDishReadyIds.length > 0) {
          broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 4, readyIds: state.liveDishReadyIds });
        } else if (state.currentScreen === 6 && state.liveSlashReadyIds.length > 0) {
          broadcastRoomEvent('progress_sync', { roundId: state.roundId, phase: 6, readyIds: state.liveSlashReadyIds });
        }
      }
    });

    ch.on('broadcast', { event: 'popular_dishes_sync' }, ({ payload }) => {
      if (!isSameRoom(payload) || !payload || !payload.popularDishes) return;
      mergePopularDishes(payload.popularDishes);
      if (state.currentScreen === 3) renderScreen3();
    });

    ch.on('broadcast', { event: 'play_again' }, ({ payload }) => {
      if (!isSameRoom(payload)) return;
      state.lastHostPhase = null;
      state.lastHostPayload = null;
      state.roundId = null;
      state.gameParticipants = [];
      state.selectedAllergies.clear();
      state.customAllergies = [];
      state.notes = '';
      state.myAddedDishes = [];
      state.poolDishes = [];
      state.mySlashedIds.clear();
      state.finalRanking = [];
      state.liveDishSubmissions = {};
      state.liveSlashSubmissions = {};
      state.liveDishReadyIds = [];
      state.liveSlashReadyIds = [];
      const notesEl = document.getElementById('dietaryNotesInput');
      if (notesEl) notesEl.value = '';
      const jModal = document.getElementById('jumpscareModal');
      if (jModal) jModal.classList.add('hidden');
      if (state.currentScreen !== 1) goToScreen(1);
    });

    ch.subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        state.isLive = true;
        state.rtStatus = 'live';
        updateRealtimeBadge();
        trackMyPresence();
        if (state.roundId || !state.isCreator) {
          broadcastRoomEvent('sync_request', { clientId: state.clientId });
        }
        sendDevTelemetryHeartbeat(true);
        trackEvent('supabase_realtime_connected', { room: state.roomCode });
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        state.rtStatus = 'connecting';
        updateRealtimeBadge();
        if (!state.reconnecting && document.visibilityState === 'visible') {
          state.reconnecting = true;
          setTimeout(() => {
            state.reconnecting = false;
            if (state.rtStatus !== 'live' && state.rtStatus !== 'demo') {
              connectSupabaseRealtime();
            }
          }, 2500);
        }
      }
    });

    state.channel = ch;
  } catch (e) {
    state.isLive = false;
    state.rtStatus = 'demo';
    updateRealtimeBadge();
  }
}

// =========================================================================
// 5. NAVIGATION & SCREEN RENDERING
// =========================================================================
function goToScreen(num) {
  const now = Date.now();
  const dwellSec = Math.max(0.5, (now - state.screenEnterTime) / 1000);
  const prevKey = `P${state.currentScreen}`;
  if (state.currentScreen !== num) {
    state.sectionDwell[prevKey] = Number(((state.sectionDwell[prevKey] || 0) + dwellSec).toFixed(1));
    trackEvent('screen_transition', { from: prevKey, to: `P${num}`, dwell_s: Number(dwellSec.toFixed(1)) });
  }
  state.screenEnterTime = now;
  state.currentScreen = num;

  if (state.waitTimer) { clearInterval(state.waitTimer); state.waitTimer = null; }
  if (state.resyncTimer) { clearInterval(state.resyncTimer); state.resyncTimer = null; }

  document.querySelectorAll('.screen-container').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`screen-${num}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('[data-step-dot]').forEach(dot => {
    const step = Number(dot.getAttribute('data-step-dot'));
    dot.style.background = step < num ? 'var(--accent)' : (step === num ? 'var(--ink)' : '#FAF6EC');
  });

  window.scrollTo(0, 0);
  sendDevTelemetryHeartbeat(true);

  if (num === 1) renderScreen1();
  if (num === 2) renderScreen2();
  if (num === 3) renderScreen3();
  if (num === 4) startWaitingRoom(4);
  if (num === 5) renderScreen5();
  if (num === 6) startWaitingRoom(6);
  if (num === 7) renderScreen7(true);
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.title = t('page_title');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });

  document.getElementById('langToggleBtn').textContent = state.lang === 'vi' ? 'VI 🇻🇳' : 'EN 🇬🇧';
  document.getElementById('userAvatarEmoji').textContent = state.me.emoji;
  document.getElementById('userNicknameLabel').textContent = memberName(state.me);

  if (state.currentScreen === 1) renderScreen1();
  if (state.currentScreen === 2) renderScreen2();
  if (state.currentScreen === 3) renderScreen3();
  if (state.currentScreen === 4 && state.isLive) refreshLiveWaitingUI(4);
  if (state.currentScreen === 5) renderScreen5();
  if (state.currentScreen === 6 && state.isLive) refreshLiveWaitingUI(6);
  if (state.currentScreen === 7) renderScreen7(false);
}

function isHost() {
  if (!state.isLive) return true;
  if (state.roundId && state.hostId) return state.hostId === state.clientId;
  if (!state.participants || state.participants.length === 0) return state.isCreator;
  return state.participants[0].id === state.clientId;
}

function updateLocationUI() {
  const hostNow = isHost();
  const controls = document.getElementById('hostLocationControls');
  const guestHint = document.getElementById('guestLocationHint');
  const badge = document.getElementById('roomLocationStatusBadge');
  if (controls) controls.classList.toggle('hidden', !hostNow);
  if (guestHint) guestHint.classList.toggle('hidden', hostNow);
  if (badge) {
    if (state.hostLocation && state.hostLocation.label) {
      badge.textContent = '✓ ' + state.hostLocation.label;
      badge.style.background = '#E4F1C3';
    } else {
      badge.textContent = state.lang === 'vi' ? 'Chưa ghim' : 'Not pinned';
      badge.style.background = '#FAF6EC';
    }
  }
}

// --- SCREEN 1: LOBBY & CHỦ XỊ WAITING ROOM ---
function renderScreen1() {
  const count = state.participants.length;
  const hostNow = isHost();
  const hostMember = state.participants[0] || state.me;

  document.getElementById('roomCodeBadge').textContent = `ROOM #${state.roomCode}`;
  const url = getRoomShareUrl();
  document.getElementById('roomLinkText').textContent = url;
  if (hostNow) drawRoomQR(url);
  updateRealtimeBadge();
  updateLocationUI();

  const hostQrSection = document.getElementById('hostQrSection');
  const guestWaitCard = document.getElementById('guestWaitingMoreCard');
  if (hostQrSection) hostQrSection.classList.toggle('hidden', !hostNow);
  if (guestWaitCard) guestWaitCard.classList.toggle('hidden', hostNow);

  if (!hostNow && hostMember) {
    const hostNameBadge = document.getElementById('guestHostNameBadge');
    const hostWaitTxt = document.getElementById('guestWaitingHostText');
    if (hostNameBadge) {
      hostNameBadge.textContent = state.lang === 'vi'
        ? `👑 Chủ xị: ${hostMember.emoji} ${memberName(hostMember)}`
        : `👑 Host: ${hostMember.emoji} ${memberName(hostMember)}`;
    }
    if (hostWaitTxt) {
      hostWaitTxt.textContent = state.lang === 'vi'
        ? `Đang đợi Chủ xị (${memberName(hostMember)}) chốt quân số & bấm Bắt đầu...`
        : `Waiting for Host (${memberName(hostMember)}) to start...`;
    }
  }

  const simBtn = document.getElementById('simJoinBtn');
  if (simBtn) {
    simBtn.classList.toggle('hidden', state.isLive && !hostNow);
    simBtn.textContent = state.isLive
      ? (state.lang === 'vi' ? '🔗 Rủ thêm bạn' : '🔗 Invite')
      : t('sim_join');
  }

  document.getElementById('participantCountHeading').textContent =
    state.lang === 'vi' ? `Đã tụ họp ${count} chiến hữu` : `${count} foodies in the room`;

  const pillsSig = state.lang + '|' + state.participants.map((p, idx) => `${idx}:${p.id}:${p.emoji}:${p.vi}:${p.en}`).join(',');
  if (state.lastRenderedPillsSig !== pillsSig) {
    state.lastRenderedPillsSig = pillsSig;
    const container = document.getElementById('participantPills');
    container.innerHTML = '';
    state.participants.forEach((p, idx) => {
      const bg = PILL_COLORS[idx % PILL_COLORS.length];
      const textColor = (bg === '#D92B3A' || bg === '#F26E38') ? '#FFFFFF' : '#221814';
      const pill = document.createElement('span');
      pill.className = 'neo-pill px-3 py-1.5 text-xs inline-flex items-center gap-1';
      pill.style.background = bg;
      pill.style.color = textColor;
      const hostTag = idx === 0 ? (state.lang === 'vi' ? '👑 Chủ xị · ' : '👑 Host · ') : '';
      const youTag = p.isMe ? (state.lang === 'vi' ? ' (Bạn)' : ' (You)') : '';
      pill.textContent = `${hostTag}${p.emoji} ${memberName(p)}${youTag}`;
      container.appendChild(pill);
    });
  }

  const startBtn = document.getElementById('startRoomBtn');
  const waitBanner = document.getElementById('guestWaitingHostBanner');
  if (startBtn) startBtn.classList.toggle('hidden', !hostNow);
  if (waitBanner) waitBanner.classList.toggle('hidden', hostNow);
}

// --- SCREEN 2: ALLERGIES & NOTES ---
function renderScreen2() {
  const s2Back = document.getElementById('s2BackBtn');
  if (s2Back) s2Back.classList.toggle('hidden', state.isLive);

  const grid = document.getElementById('allergyOptionsGrid');
  grid.innerHTML = '';
  ALLERGY_OPTIONS.forEach(opt => {
    const checked = state.selectedAllergies.has(opt.id);
    const label = document.createElement('label');
    label.className = 'flex items-center gap-2 p-2.5 rounded-xl border-2 border-[#221814] cursor-pointer text-sm font-extrabold transition-colors ' + (checked ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]');
    label.innerHTML = `<input type="checkbox" class="w-4 h-4 accent-[#D92B3A]" ${checked ? 'checked' : ''} data-allergy-id="${opt.id}" /><span>${state.lang === 'vi' ? opt.vi : opt.en}</span>`;
    label.querySelector('input').addEventListener('change', (e) => {
      playSound('pop');
      if (e.target.checked) {
        state.selectedAllergies.add(opt.id);
        state.usedAllergyFilter = true;
      } else {
        state.selectedAllergies.delete(opt.id);
      }
      trackEvent('toggle_allergy', { allergy: opt.id, selected: e.target.checked });
      renderScreen2();
    });
    grid.appendChild(label);
  });

  const tagsWrap = document.getElementById('selectedAllergyTags');
  tagsWrap.innerHTML = '';
  const allChosen = [
    ...Array.from(state.selectedAllergies).map(id => {
      const found = ALLERGY_OPTIONS.find(o => o.id === id);
      return { key: id, type: 'std', label: found ? (state.lang === 'vi' ? found.vi : found.en) : id };
    }),
    ...state.customAllergies.map((txt, i) => ({ key: i, type: 'custom', label: txt }))
  ];

  allChosen.forEach(item => {
    const chip = document.createElement('span');
    chip.className = 'neo-pill px-3 py-1 text-xs bg-[#D92B3A] text-white inline-flex items-center gap-1.5';
    chip.innerHTML = `<span>${item.label}</span><button type="button" class="font-black">×</button>`;
    chip.querySelector('button').addEventListener('click', () => {
      if (item.type === 'std') state.selectedAllergies.delete(item.key);
      else state.customAllergies.splice(item.key, 1);
      renderScreen2();
    });
    tagsWrap.appendChild(chip);
  });

  const ddLabel = document.getElementById('allergyDropdownLabel');
  const nextLabel = document.getElementById('s2NextBtnLabel');
  if (allChosen.length === 0) {
    ddLabel.textContent = t('s2_dropdown_placeholder');
    nextLabel.textContent = t('s2_next_skip');
  } else {
    ddLabel.textContent = state.lang === 'vi'
      ? `Đã tick ${allChosen.length} món cần né`
      : `${allChosen.length} restriction(s) selected`;
    nextLabel.textContent = state.lang === 'vi'
      ? `Chốt bộ lọc (${allChosen.length} mục) ➔`
      : `Continue (${allChosen.length}) ➔`;
  }
}

// --- SCREEN 3: SMART CROWD-WEIGHTED SUGGESTIONS + APPETIZING SFX ---
function matchAccurateDishImage(text) {
  const normalized = stripVn(text);
  if (!normalized) return FOOD_CATALOG[0].img;
  for (const dish of FOOD_CATALOG) {
    if (stripVn(dish.vi).includes(normalized) || stripVn(dish.en).includes(normalized)) return dish.img;
    for (const kw of dish.keywords) {
      if (normalized.includes(stripVn(kw))) return dish.img;
    }
  }
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) hash = (hash * 31 + normalized.charCodeAt(i)) % FOOD_CATALOG.length;
  return FOOD_CATALOG[Math.abs(hash)].img;
}

function getFilteredSuggestions() {
  const noteNorm = stripVn(state.notes);

  const negRules = [
    { patterns: ['khong an bo', 'ko an bo', 'khong bo', 'ko bo', 'kieng bo', 'tranh bo', 'ne bo', 'ne thit bo', 'no beef'], tag: 'bo' },
    { patterns: ['khong an heo', 'ko an heo', 'khong heo', 'ko heo', 'kieng heo', 'ne heo', 'no pork'], tag: 'heo' },
    { patterns: ['khong an ga', 'ko an ga', 'khong ga', 'ko ga', 'ne ga', 'no chicken'], tag: 'ga' },
    { patterns: ['khong an cay', 'ko an cay', 'khong cay', 'ko cay', 'it cay', 'ne cay', 'no spicy', 'not spicy'], tag: 'cay' },
    { patterns: ['khong hai san', 'ko hai san', 'khong an hai san', 'ko tom', 'khong tom', 'ne hai san', 'no seafood', 'no shellfish'], tag: 'seafood' },
    { patterns: ['khong chien', 'ko chien', 'tranh chien', 'khong dau mo', 'ko dau mo', 'no fried'], tag: 'chien' },
    { patterns: ['khong nuoc', 'ko nuoc', 'khong an nuoc', 'no soup'], tag: 'nuoc' },
    { patterns: ['khong kho', 'ko kho', 'khong an kho', 'no dry'], tag: 'kho' },
    { patterns: ['khong com', 'ko com', 'no rice'], tag: 'com' },
    { patterns: ['khong ca', 'ko ca', 'no fish'], tag: 'ca' }
  ];

  const excludedTags = new Set();
  negRules.forEach(rule => {
    if (rule.patterns.some(p => noteNorm.includes(p))) excludedTags.add(rule.tag);
  });

  const wantsVegan = (noteNorm.includes('an chay') || noteNorm.includes('do chay') || noteNorm.includes('vegan') || noteNorm.includes('vegetarian'))
    && !noteNorm.includes('khong an chay') && !noteNorm.includes('ko an chay');

  const prefChecks = [
    { patterns: ['do nuoc', 'mon nuoc', 'soup', 'broth', 'noodle', 'bun', 'pho', 'lau'], tag: 'nuoc' },
    { patterns: ['mon kho', 'do kho', 'dry', 'com', 'rice'], tag: 'kho' },
    { patterns: ['healthy', 'nhe', 'salad', 'eat clean', 'it beo', 'light'], tag: 'healthy' },
    { patterns: ['nhanh', 'fast', 'gon', 'quick', 're', 'cheap'], tag: 'nhanh' },
    { patterns: ['lau', 'hotpot'], tag: 'lau' },
    { patterns: ['cay', 'spicy'], tag: 'cay' },
    { patterns: ['hai san', 'seafood'], tag: 'seafood' }
  ];
  const preferredTags = new Set();
  prefChecks.forEach(p => {
    if (!excludedTags.has(p.tag) && p.patterns.some(k => noteNorm.includes(k))) preferredTags.add(p.tag);
  });

  // Merge catalog + frequently chosen custom dishes from user results
  const catalogIds = new Set(FOOD_CATALOG.map(d => d.id));
  const popularExtra = Object.values(state.popularDishes || {})
    .filter(p => !catalogIds.has(p.id) && ((p.pickCount || 0) >= 2 || (p.avgHp || 0) >= 65))
    .map(p => ({
      id: p.id,
      vi: p.vi,
      en: p.en || p.vi,
      img: p.img || matchAccurateDishImage(p.vi),
      allergens: p.allergens || [],
      tags: p.tags || [],
      keywords: p.keywords || [stripVn(p.vi)],
      sfx: p.sfx || detectDishSfxType(p)
    }));

  const combinedCatalog = [...FOOD_CATALOG, ...popularExtra];

  const safe = combinedCatalog.filter(dish => {
    for (const a of state.selectedAllergies) {
      if (dish.allergens.includes(a)) return false;
    }
    for (const custom of state.customAllergies) {
      const c = stripVn(custom);
      if (!c) continue;
      if (stripVn(dish.vi).includes(c) || stripVn(dish.en).includes(c)) return false;
      if (dish.keywords.some(k => stripVn(k).includes(c) || c.includes(stripVn(k)))) return false;
      if (dish.tags.some(tg => tg === c)) return false;
    }
    if (wantsVegan && !dish.tags.includes('chay')) return false;
    for (const ex of excludedTags) {
      if (dish.tags.includes(ex)) return false;
    }
    return true;
  });

  // Sort: user craving notes first -> crowd popularity score (picks + wins + HP) second!
  safe.sort((a, b) => {
    const prefA = preferredTags.size > 0 ? a.tags.filter(tg => preferredTags.has(tg)).length : 0;
    const prefB = preferredTags.size > 0 ? b.tags.filter(tg => preferredTags.has(tg)).length : 0;
    if (prefB !== prefA) return prefB - prefA;
    return computeDishPopularityScore(state.popularDishes[b.id]) - computeDishPopularityScore(state.popularDishes[a.id]);
  });

  return safe;
}

function renderMyAddedListDropdown() {
  const count = state.myAddedDishes.length;
  document.getElementById('myListCountLabel').textContent = state.lang === 'vi'
    ? `Giỏ món bạn đã thả (${count})`
    : `Your picked dishes (${count})`;

  const panel = document.getElementById('myListDropdownPanel');
  if (count === 0) {
    panel.innerHTML = `<div class="text-xs font-bold text-[#5C504A] text-center py-2">${state.lang === 'vi' ? 'Giỏ còn trống — bấm Thả món bên dưới nha!' : 'No dishes yet — tap Add + below!'}</div>`;
    return;
  }
  panel.innerHTML = '';
  state.myAddedDishes.forEach(d => {
    const row = document.createElement('div');
    row.className = 'flex items-center justify-between gap-2 p-2 rounded-xl border-2 border-[#221814] bg-[#FAF6EC]';
    row.innerHTML = `
      <div class="flex items-center gap-2 min-w-0">
        <img src="${d.img}" alt="${dishName(d)}" class="w-11 h-9 rounded-lg object-cover border border-[#221814] shrink-0" />
        <span class="text-sm font-black truncate">${dishName(d)}</span>
      </div>
      <button type="button" class="w-7 h-7 rounded-full bg-[#D92B3A] text-white font-black text-sm shrink-0">×</button>
    `;
    row.querySelector('button').addEventListener('click', () => {
      state.myAddedDishes = state.myAddedDishes.filter(x => x.id !== d.id);
      trackEvent('remove_dish_from_list', { dish: d.vi });
      renderScreen3();
    });
    panel.appendChild(row);
  });
}

function getPopularityBadgeText(dishId) {
  const pop = state.popularDishes[dishId];
  if (!pop) return '';
  if ((pop.wins || 0) >= 1) {
    return state.lang === 'vi' ? `👑 Top chọn (${pop.pickCount || pop.rounds}x)` : `👑 Top Pick (${pop.pickCount || pop.rounds}x)`;
  }
  if ((pop.pickCount || 0) >= 2) {
    return state.lang === 'vi' ? `🔥 Đang hot (${pop.pickCount}x)` : `🔥 Trending (${pop.pickCount}x)`;
  }
  if ((pop.avgHp || 0) >= 65 && (pop.rounds || 0) >= 1) {
    return state.lang === 'vi' ? `🔥 Hay được chọn` : `🔥 Crowd Fave`;
  }
  return '';
}

function renderScreen3() {
  renderMyAddedListDropdown();

  const suggestions = getFilteredSuggestions();
  const filteredOut = Math.max(0, FOOD_CATALOG.length - suggestions.filter(s => FOOD_CATALOG.some(c => c.id === s.id)).length);
  const badge = document.getElementById('filterStatusBadge');
  if (filteredOut > 0) {
    badge.textContent = state.lang === 'vi' ? `Đã lọc ${filteredOut} món kỵ` : `Filtered ${filteredOut} unsafe`;
    badge.style.background = '#FFD23F';
  } else {
    badge.textContent = state.lang === 'vi' ? 'Chuẩn gu • An toàn 100%' : '100% Safe Picks';
    badge.style.background = '#E4F1C3';
  }

  const hasFreeText = (state.notes.trim().length > 0 || state.customAllergies.length > 0);
  state.tokensUsedSession = hasFreeText ? 165 : 0;
  state.tokensSavedSession = 1450 - state.tokensUsedSession;

  const grid = document.getElementById('suggestedDishesGrid');
  grid.innerHTML = '';

  if (suggestions.length === 0) {
    grid.innerHTML = `
      <div class="col-span-2 p-4 rounded-xl border-2 border-dashed border-[#D92B3A] bg-[#FEE2E2] text-center space-y-1">
        <div class="text-sm font-black text-[#991B1B]">
          ${state.lang === 'vi' ? '⚠️ Bộ lọc hơi gắt nên chưa có món mặc định khớp!' : '⚠️ No default dishes match all filters!'}
        </div>
        <div class="text-xs font-bold text-[#7F1D1D]">
          ${state.lang === 'vi' ? 'Gõ ngay món an toàn bạn đang thèm ở ô bên dưới nha.' : 'Pitch your own safe dish in the box below.'}
        </div>
      </div>
    `;
  } else {
    suggestions.slice(0, 8).forEach(dish => {
      const isAdded = state.myAddedDishes.some(x => x.id === dish.id);
      const popBadge = getPopularityBadgeText(dish.id);
      const card = document.createElement('div');
      card.className = 'neo-card-sm overflow-hidden bg-white flex flex-col justify-between';
      card.innerHTML = `
        <div>
          <div class="relative h-24 overflow-hidden border-b-2 border-[#221814] bg-[#E4F1C3]">
            <img src="${dish.img}" alt="${dishName(dish)}" class="w-full h-full object-cover" />
            ${popBadge
              ? `<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full border border-[#221814] bg-[#FFD23F] text-[10px] font-black text-[#221814]">${popBadge}</span>`
              : ''}
          </div>
          <div class="p-2 pb-1.5">
            <div class="text-sm font-black leading-tight line-clamp-2">${dishName(dish)}</div>
          </div>
        </div>
        <div class="p-2 pt-0">
          <button type="button" class="w-full py-2 rounded-lg border-2 border-[#221814] text-xs font-black transition-colors ${isAdded ? 'bg-[#E4F1C3] text-[#166534]' : 'bg-[#FFD23F] text-[#221814]'}">
            ${isAdded ? (state.lang === 'vi' ? 'Đã thả ✓' : 'Picked ✓') : (state.lang === 'vi' ? '+ Thả món' : 'Add +')}
          </button>
        </div>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (isAdded) {
          playSound('pop');
          state.myAddedDishes = state.myAddedDishes.filter(x => x.id !== dish.id);
          trackEvent('unpick_suggestion', { dish: dish.vi });
        } else {
          // Play appetizing food SFX when chosen! (e.g. oil sizzle for fried chicken!)
          playDishAppetiteSound(dish, 'pick');
          state.myAddedDishes.push({ ...dish });
          trackEvent('pick_suggestion', { dish: dish.vi, sfx: detectDishSfxType(dish) });
        }
        renderScreen3();
      });
      grid.appendChild(card);
    });
  }

  const preview = document.getElementById('customDishPreviewImg');
  if (!state.uploadedCustomImg) {
    preview.src = matchAccurateDishImage(document.getElementById('customDishNameInput').value);
  } else {
    preview.src = state.uploadedCustomImg;
  }
}

// --- SCREEN 4 & 6 WAITING ROOMS ---
function refreshLiveWaitingUI(screenNum) {
  const isAddPhase = screenNum === 4;
  const roster = getActiveRoster();
  const total = Math.max(1, roster.length);
  const localKeys = Object.keys(isAddPhase ? state.liveDishSubmissions : state.liveSlashSubmissions);
  const syncedKeys = isAddPhase ? state.liveDishReadyIds : state.liveSlashReadyIds;
  const readyIds = new Set([...localKeys, ...syncedKeys]);
  const doneCount = roster.filter(p => readyIds.has(p.id)).length;

  const counterEl = document.getElementById(isAddPhase ? 's4CounterText' : 's6CounterText');
  const barEl = document.getElementById(isAddPhase ? 's4ProgressBar' : 's6ProgressBar');
  const listEl = document.getElementById(isAddPhase ? 's4MemberStatus' : 's6MemberStatus');
  const skipBtn = document.getElementById(isAddPhase ? 's4FastForwardBtn' : 's6FastForwardBtn');

  counterEl.textContent = isAddPhase
    ? (state.lang === 'vi' ? `${doneCount} / ${total} chiến hữu đã thả món` : `${doneCount} / ${total} players pitched dishes`)
    : (state.lang === 'vi' ? `${doneCount} / ${total} chiến hữu đã chém xong` : `${doneCount} / ${total} players finished slashing`);

  barEl.style.width = `${Math.min(100, Math.round((doneCount / total) * 100))}%`;

  listEl.innerHTML = '';
  roster.forEach(p => {
    const ready = readyIds.has(p.id);
    const chip = document.createElement('span');
    chip.className = 'neo-pill px-2.5 py-1 text-xs';
    chip.style.background = ready ? '#E4F1C3' : '#FAF6EC';
    chip.textContent = `${ready ? '✅' : '⏳'} ${memberName(p)}`;
    listEl.appendChild(chip);
  });

  if (skipBtn) {
    if (state.isLive) {
      const hostNow = isHost();
      skipBtn.classList.toggle('hidden', !hostNow);
      skipBtn.textContent = state.lang === 'vi' ? '⚡ Chủ xị: Chốt bước tiếp luôn' : '⚡ Host: Advance room now';
    } else {
      skipBtn.classList.remove('hidden');
      skipBtn.textContent = t('skip_wait');
    }
  }

  if (state.isLive && isHost() && doneCount >= total && state.currentScreen === screenNum) {
    hostCheckAndAdvance(screenNum);
  }
}

function startWaitingRoom(screenNum) {
  const isAddPhase = screenNum === 4;

  if (state.isLive) {
    const sendMySubmission = () => {
      if (state.currentScreen !== screenNum) return;
      if (isAddPhase) {
        const mySerialized = serializeDishesForBroadcast(state.myAddedDishes);
        state.liveDishSubmissions[state.clientId] = hydrateDishesFromBroadcast(mySerialized);
        if (!state.liveDishReadyIds.includes(state.clientId)) state.liveDishReadyIds.push(state.clientId);
        broadcastRoomEvent('submit_dishes', { roundId: state.roundId, clientId: state.clientId, dishes: mySerialized });
      } else {
        const mySlashes = Array.from(state.mySlashedIds);
        state.liveSlashSubmissions[state.clientId] = mySlashes;
        if (!state.liveSlashReadyIds.includes(state.clientId)) state.liveSlashReadyIds.push(state.clientId);
        broadcastRoomEvent('submit_slashes', { roundId: state.roundId, clientId: state.clientId, slashedIds: mySlashes });
      }
    };

    sendMySubmission();
    refreshLiveWaitingUI(screenNum);
    if (isHost()) hostCheckAndAdvance(screenNum);

    if (state.resyncTimer) clearInterval(state.resyncTimer);
    state.resyncTimer = setInterval(() => {
      if (state.currentScreen !== screenNum) {
        clearInterval(state.resyncTimer);
        state.resyncTimer = null;
        return;
      }
      sendMySubmission();
    }, 2000);
    return;
  }

  // Demo Mode simulation
  const total = state.participants.length;
  let doneCount = 1;

  function updateUI() {
    const counterEl = document.getElementById(isAddPhase ? 's4CounterText' : 's6CounterText');
    const barEl = document.getElementById(isAddPhase ? 's4ProgressBar' : 's6ProgressBar');
    const listEl = document.getElementById(isAddPhase ? 's4MemberStatus' : 's6MemberStatus');
    const skipBtn = document.getElementById(isAddPhase ? 's4FastForwardBtn' : 's6FastForwardBtn');
    if (skipBtn) skipBtn.classList.remove('hidden');

    counterEl.textContent = isAddPhase
      ? (state.lang === 'vi' ? `${doneCount} / ${total} chiến hữu đã thả món` : `${doneCount} / ${total} players pitched dishes`)
      : (state.lang === 'vi' ? `${doneCount} / ${total} chiến hữu đã chém xong` : `${doneCount} / ${total} players finished slashing`);

    barEl.style.width = `${Math.round((doneCount / total) * 100)}%`;

    listEl.innerHTML = '';
    state.participants.forEach((p, idx) => {
      const ready = idx < doneCount;
      const chip = document.createElement('span');
      chip.className = 'neo-pill px-2.5 py-1 text-xs';
      chip.style.background = ready ? '#E4F1C3' : '#FAF6EC';
      chip.textContent = `${ready ? '✅' : '⏳'} ${memberName(p)}`;
      listEl.appendChild(chip);
    });
  }

  updateUI();

  state.waitTimer = setInterval(() => {
    doneCount++;
    playSound('pop');
    updateUI();
    if (doneCount >= total) {
      clearInterval(state.waitTimer);
      state.waitTimer = null;
      setTimeout(() => {
        if (isAddPhase) { buildAggregatedDishPool(); goToScreen(5); }
        else { computeFinalRanking(); goToScreen(7); }
      }, 450);
    }
  }, 850);
}

function buildAggregatedDishPool() {
  const map = new Map();

  if (state.isLive && Object.keys(state.liveDishSubmissions).length > 0) {
    const sortedIds = Object.keys(state.liveDishSubmissions).sort();
    sortedIds.forEach(cid => {
      const list = state.liveDishSubmissions[cid] || [];
      list.forEach(d => {
        const key = d.id || ('custom_' + stripVn(d.vi));
        if (!map.has(key)) map.set(key, d);
      });
    });
    if (map.size < 2) {
      const safe = getFilteredSuggestions();
      const fallbackPool = safe.length > 0 ? safe : FOOD_CATALOG;
      for (const d of fallbackPool) {
        if (map.size >= 3) break;
        if (!map.has(d.id)) map.set(d.id, { ...d });
      }
    }
    state.poolDishes = Array.from(map.values());
    state.mySlashedIds = new Set();
    return;
  }

  const safe = getFilteredSuggestions();
  const baseSafe = safe.length > 0 ? safe : FOOD_CATALOG;
  const userPicks = state.myAddedDishes.length > 0 ? state.myAddedDishes : baseSafe.slice(0, 2);
  userPicks.forEach(d => map.set(d.id, d));

  for (const d of baseSafe) {
    if (map.size >= 5) break;
    if (!map.has(d.id)) map.set(d.id, { ...d });
  }
  state.poolDishes = Array.from(map.values());
  state.mySlashedIds = new Set();
}

function spawnSlashSparks(card) {
  const colors = ['#FFFFFF', '#FFD23F', '#F26E38', '#D92B3A'];
  const frag = document.createDocumentFragment();
  const created = [];
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('span');
    spark.className = 'slash-spark';
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 32 + Math.random() * 64;
    spark.style.setProperty('--sx', Math.round(Math.cos(angle) * dist) + 'px');
    spark.style.setProperty('--sy', Math.round(Math.sin(angle) * dist) + 'px');
    spark.style.background = colors[i % colors.length];
    frag.appendChild(spark);
    created.push(spark);
  }
  card.appendChild(frag);
  setTimeout(() => created.forEach(s => s.remove()), 440);
}

// --- SCREEN 5: SLASH ARENA ---
function renderScreen5() {
  document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
  const list = document.getElementById('slashArenaList');
  list.innerHTML = '';

  state.poolDishes.forEach(dish => {
    const isSlashed = state.mySlashedIds.has(dish.id);
    const card = document.createElement('div');
    card.className = `neo-card-sm dish-slash-card p-3 flex items-center gap-3 bg-[#FAF6EC] ${isSlashed ? 'slashed' : ''}`;
    card.innerHTML = `
      <div class="slash-flash"></div>
      <div class="slash-blade"></div>
      <div class="slash-scar"></div>
      <img src="${dish.img}" alt="${dishName(dish)}" class="w-20 h-16 rounded-xl object-cover border-2 border-[#221814] shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="dish-title text-base font-black leading-snug line-clamp-2">${dishName(dish)}</div>
      </div>
      <button type="button" class="neo-btn px-4 py-2.5 text-sm shrink-0 ${isSlashed ? 'bg-[#FAF6EC] text-[#221814]' : 'bg-[#D92B3A] text-white'}">
        ${isSlashed ? (state.lang === 'vi' ? 'Hoàn tác' : 'Undo') : '⚔️ SLASH'}
      </button>
    `;

    const btn = card.querySelector('button');
    btn.addEventListener('click', () => {
      if (!isSlashed) {
        if (state.mySlashedIds.size >= state.poolDishes.length - 1) {
          showToast(state.lang === 'vi' ? 'Chừa lại ít nhất 1 món để ăn chứ!' : 'Keep at least 1 dish alive!');
          return;
        }
        playSound('slash');
        state.mySlashedIds.add(dish.id);
        trackEvent('slash_dish', { dish: dish.vi });
        spawnSlashSparks(card);
        card.classList.add('slashing', 'shake', 'slashed');
        btn.textContent = state.lang === 'vi' ? 'Hoàn tác' : 'Undo';
        btn.className = 'neo-btn px-4 py-2.5 text-sm shrink-0 bg-[#FAF6EC] text-[#221814]';
        document.getElementById('slashCountBadge').textContent = `${state.mySlashedIds.size} ⚔️`;
        setTimeout(() => {
          card.classList.remove('slashing', 'shake');
          renderScreen5();
        }, 440);
      } else {
        playSound('pop');
        state.mySlashedIds.delete(dish.id);
        trackEvent('unslash_dish', { dish: dish.vi });
        renderScreen5();
      }
    });

    list.appendChild(card);
  });
}

// --- SCREEN 7: WINNER + HOST-LOCATION GOOGLE MAPS ---
function computeFinalRanking() {
  const totalPlayers = Math.max(1, getActiveRoster().length);

  if (state.isLive && Object.keys(state.liveSlashSubmissions).length > 0) {
    const slashCounts = {};
    Object.values(state.liveSlashSubmissions).forEach(arr => {
      (arr || []).forEach(id => { slashCounts[id] = (slashCounts[id] || 0) + 1; });
    });
    const scored = state.poolDishes.map(dish => {
      const totalSlashes = slashCounts[dish.id] || 0;
      const hp = Math.max(5, Math.round(((totalPlayers - totalSlashes) / totalPlayers) * 100));
      return { ...dish, totalSlashes, hp };
    });
    scored.sort((a, b) => a.totalSlashes - b.totalSlashes || b.hp - a.hp || a.id.localeCompare(b.id));
    state.finalRanking = scored;
    state.selectedMapDish = scored[0];
    recordLeastSlashedDishes(scored);
    trackEvent('winner_determined_live', { winner: scored[0].vi, hp: scored[0].hp, slashes: scored[0].totalSlashes });
    sendDevTelemetryHeartbeat(true);
    return;
  }

  const friendCount = Math.max(1, totalPlayers - 1);
  const scored = state.poolDishes.map((dish, idx) => {
    const mySlash = state.mySlashedIds.has(dish.id) ? 1 : 0;
    const friendSlashes = Math.min(friendCount, (idx === 0 && mySlash === 0) ? 0 : Math.floor(Math.random() * (friendCount + 1)));
    const totalSlashes = mySlash + friendSlashes;
    const hp = Math.max(5, Math.round(((totalPlayers - totalSlashes) / totalPlayers) * 100));
    return { ...dish, totalSlashes, hp };
  });

  scored.sort((a, b) => a.totalSlashes - b.totalSlashes || b.hp - a.hp);
  state.finalRanking = scored;
  state.selectedMapDish = scored[0];
  recordLeastSlashedDishes(scored);
  trackEvent('winner_determined', { winner: scored[0].vi, hp: scored[0].hp, slashes: scored[0].totalSlashes });
  sendDevTelemetryHeartbeat(true);
}

function openJumpscarePopup() {
  const winner = state.finalRanking[0];
  if (!winner) return;
  const sfxType = playDishAppetiteSound(winner, 'winner');
  const sfxLabel = DISH_SFX_LABELS[sfxType] || DISH_SFX_LABELS.soup;
  const sfxTextEl = document.getElementById('jumpscareSfxText');
  if (sfxTextEl) sfxTextEl.textContent = state.lang === 'vi' ? sfxLabel.vi : sfxLabel.en;
  document.getElementById('jumpscareTitle').textContent = state.lang === 'vi'
    ? `${dishName(winner)} chốt đơn!`
    : `${dishName(winner)} is da winner!`;
  document.getElementById('jumpscareImg').src = winner.img;
  document.getElementById('jumpscareSubtitle').textContent = state.lang === 'vi'
    ? `Trụ vững với ${winner.hp}% HP (chỉ dính ${winner.totalSlashes} nhát chém) — Triển liền thôi!`
    : `Survived with ${winner.hp}% HP (only ${winner.totalSlashes} slashes) — Let's eat!`;

  document.getElementById('jumpscareModal').classList.remove('hidden');

  if (typeof confetti === 'function') {
    confetti({ particleCount: 48, spread: 68, disableForReducedMotion: true, origin: { y: 0.55 }, colors: ['#D92B3A', '#F26E38', '#FFD23F', '#E4F1C3'] });
  }
}

function updateMapTarget(dish) {
  state.selectedMapDish = dish;
  const label = document.getElementById('mapTargetDishLabel');
  const subLabel = document.getElementById('mapLocationSubLabel');
  const btn = document.getElementById('goToMapBtn');

  label.textContent = state.lang === 'vi'
    ? `Quán ${dishName(dish)} ngon gần đây`
    : `Best ${dishName(dish)} nearby`;

  const dishTerm = state.lang === 'vi' ? dish.vi : dishName(dish);
  if (state.hostLocation && state.hostLocation.type === 'gps' && typeof state.hostLocation.lat === 'number') {
    const lat = state.hostLocation.lat.toFixed(5);
    const lng = state.hostLocation.lng.toFixed(5);
    subLabel.textContent = state.lang === 'vi'
      ? `📍 Theo GPS Chủ xị (${lat}, ${lng})`
      : `📍 Near Host GPS (${lat}, ${lng})`;
    btn.href = `https://www.google.com/maps/search/${encodeURIComponent(dishTerm)}/@${lat},${lng},15z`;
  } else if (state.hostLocation && state.hostLocation.label) {
    subLabel.textContent = state.lang === 'vi'
      ? `📍 Khu vực: ${state.hostLocation.label}`
      : `📍 Area: ${state.hostLocation.label}`;
    btn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${dishTerm} ${state.hostLocation.label}`)}`;
  } else {
    subLabel.textContent = state.lang === 'vi'
      ? 'TP. Hồ Chí Minh • Mở Google Maps'
      : 'Ho Chi Minh City • Open Google Maps';
    const q = state.lang === 'vi' ? `${dish.vi} gần đây Ho Chi Minh City` : `${dishName(dish)} near me Ho Chi Minh City`;
    btn.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
}

function renderScreen7(triggerJumpscare) {
  if (!state.finalRanking.length) computeFinalRanking();
  const winner = state.finalRanking[0];

  document.getElementById('s7WinnerHeading').textContent = state.lang === 'vi'
    ? `${dishName(winner)} chốt đơn!`
    : `${dishName(winner)} is da winner!`;
  document.getElementById('s7WinnerImg').src = winner.img;
  document.getElementById('s7WinnerHpPill').textContent = `${winner.hp}% HP`;
  document.getElementById('s7WinnerName').textContent = dishName(winner);
  document.getElementById('s7WinnerMeta').textContent = state.lang === 'vi'
    ? `Sống dai nhất (${winner.totalSlashes} nhát chém)`
    : `Least slashed (${winner.totalSlashes} slashes)`;

  const rankList = document.getElementById('s7RankingList');
  rankList.innerHTML = '';
  const medals = ['🥇 #1', '🥈 #2', '🥉 #3'];
  state.finalRanking.slice(0, 3).forEach((item, idx) => {
    const isSelected = state.selectedMapDish && state.selectedMapDish.id === item.id;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = `w-full neo-card-sm p-3 flex items-center gap-3 text-left transition-all ${isSelected ? 'bg-[#FFD23F]' : 'bg-[#FAF6EC]'}`;
    row.innerHTML = `
      <img src="${item.img}" alt="${dishName(item)}" class="w-14 h-11 rounded-lg object-cover border-2 border-[#221814] shrink-0" />
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <span class="text-sm font-black truncate">${medals[idx]} ${dishName(item)}</span>
          <span class="text-xs font-black shrink-0" style="color: var(--primary);">${item.hp}% HP</span>
        </div>
        <div class="mt-1.5 w-full h-2 rounded-full border border-[#221814] bg-white overflow-hidden">
          <div class="h-full" style="width: ${item.hp}%; background: ${idx === 0 ? '#16A34A' : (idx === 1 ? '#F26E38' : '#D92B3A')};"></div>
        </div>
      </div>
    `;
    row.addEventListener('click', () => {
      playDishAppetiteSound(item, 'pick');
      updateMapTarget(item);
      trackEvent('select_ranked_dish_for_map', { rank: idx + 1, dish: item.vi });
      renderScreen7(false);
    });
    rankList.appendChild(row);
  });

  updateMapTarget(state.selectedMapDish || winner);

  const playAgainBtn = document.getElementById('playAgainBtn');
  if (playAgainBtn) playAgainBtn.classList.toggle('hidden', state.isLive && !isHost());

  if (triggerJumpscare) openJumpscarePopup();
}

// =========================================================================
// 6. INITIALIZATION & EVENT WIRING
// =========================================================================
function initParticipants(forceDemoBots = false) {
  const shuffled = [...FUNNY_FOODIE_NAMES].sort(() => Math.random() - 0.5);
  if (!state.me) {
    const picked = ROOM_SESSION.me || shuffled[0];
    state.me = {
      id: state.clientId,
      ...picked,
      joinedAt: state.joinedAt,
      isCreator: state.isCreator,
      deviceLabel: state.deviceLabel,
      ipHash: state.ipHash,
      isMe: true
    };
    saveRoomSession();
  }
  if (forceDemoBots || !DEFAULT_SUPABASE_URL) {
    state.participants = [
      state.me,
      { id: 'bot_1', ...shuffled[1], deviceLabel: 'iOS Safari', ipHash: '14.161.12.x', isMe: false },
      { id: 'bot_2', ...shuffled[2], deviceLabel: 'Android Chrome', ipHash: '113.172.8.x', isMe: false },
      { id: 'bot_3', ...shuffled[3], deviceLabel: 'iOS Safari', ipHash: '171.244.5.x', isMe: false }
    ];
  } else {
    state.participants = [state.me];
  }
}

function wireEvents() {
  document.getElementById('rerollNameBtn').addEventListener('click', () => {
    playSound('pop');
    const taken = new Set(state.participants.map(p => p.vi));
    const pick = pickUniqueFoodieName(taken);
    state.me.emoji = pick.emoji;
    state.me.vi = pick.vi;
    state.me.en = pick.en;
    saveRoomSession();
    trackMyPresence();
    trackEvent('reroll_foodie_name', { new_name: pick.vi });
    applyTranslations();
    showToast(`${pick.emoji} ${memberName(state.me)}`);
  });

  document.getElementById('soundToggleBtn').addEventListener('click', (e) => {
    state.soundOn = !state.soundOn;
    e.currentTarget.textContent = state.soundOn ? '🔊' : '🔇';
    trackEvent('toggle_sound', { enabled: state.soundOn });
  });

  document.getElementById('langToggleBtn').addEventListener('click', () => {
    playSound('pop');
    state.lang = state.lang === 'vi' ? 'en' : 'vi';
    trackEvent('switch_language', { lang: state.lang });
    applyTranslations();
  });

  document.getElementById('shareGpsBtn').addEventListener('click', () => {
    if (!isHost()) return;
    playSound('pop');
    if (!navigator.geolocation) {
      showToast(state.lang === 'vi' ? 'Trình duyệt không hỗ trợ GPS, gõ tay khu vực nha!' : 'GPS not supported, type area instead!');
      return;
    }
    const btn = document.getElementById('shareGpsBtn');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = state.lang === 'vi' ? '⏳ Đang dò tọa độ GPS...' : '⏳ Getting GPS...';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        btn.disabled = false;
        btn.innerHTML = orig;
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        state.hostLocation = {
          type: 'gps',
          lat,
          lng,
          label: `GPS (${lat.toFixed(3)}, ${lng.toFixed(3)})`
        };
        updateLocationUI();
        broadcastRoomEvent('host_location', { location: state.hostLocation });
        trackEvent('host_share_gps', { lat: Number(lat.toFixed(3)), lng: Number(lng.toFixed(3)) });
        showToast(state.lang === 'vi' ? 'Đã ghim tọa độ GPS cho cả hội! 📍' : 'Pinned GPS location for squad! 📍');
      },
      () => {
        btn.disabled = false;
        btn.innerHTML = orig;
        showToast(state.lang === 'vi' ? 'Chưa lấy được GPS — gõ khu vực ở ô dưới nha!' : 'GPS denied — type your area below!');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
    );
  });

  document.getElementById('saveManualLocationBtn').addEventListener('click', () => {
    if (!isHost()) return;
    const inp = document.getElementById('manualLocationInput');
    const val = inp.value.trim();
    if (!val) {
      showToast(state.lang === 'vi' ? 'Gõ tên quận/khu vực trước nha (VD: Quận 7)!' : 'Enter an area first!');
      return;
    }
    playSound('pop');
    state.hostLocation = { type: 'text', label: val };
    updateLocationUI();
    broadcastRoomEvent('host_location', { location: state.hostLocation });
    trackEvent('host_set_manual_location', { area: val });
    showToast(state.lang === 'vi' ? `Đã ghim khu vực: ${val} 📍` : `Pinned area: ${val} 📍`);
  });

  document.getElementById('simJoinBtn').addEventListener('click', () => {
    playSound('pop');
    if (state.isLive) { document.getElementById('copyRoomLinkBtn').click(); return; }
    if (state.participants.length >= 6) {
      showToast(state.lang === 'vi' ? 'Phòng tối đa 6 chiến hữu thôi nha!' : 'Max 6 players per room!');
      return;
    }
    const taken = new Set(state.participants.map(p => p.vi));
    const next = pickUniqueFoodieName(taken);
    state.participants.push({ id: 'bot_' + Date.now(), ...next, deviceLabel: 'Android Chrome', ipHash: '14.200.' + state.participants.length + '.x', isMe: false });
    trackEvent('friend_joined_room', { total: state.participants.length });
    renderScreen1();
  });

  document.getElementById('copyRoomLinkBtn').addEventListener('click', () => {
    playSound('pop');
    const link = document.getElementById('roomLinkText').textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    trackEvent('copy_room_link', { room: state.roomCode });
    showToast(state.lang === 'vi' ? 'Đã copy link kèo! Quăng vào group chat ngay 🔗' : 'Room link copied! Drop it in the group chat 🔗');
  });

  document.getElementById('startRoomBtn').addEventListener('click', () => {
    if (!isHost()) return;
    playSound('pop');
    state.liveDishSubmissions = {};
    state.liveSlashSubmissions = {};
    state.liveDishReadyIds = [];
    state.liveSlashReadyIds = [];
    trackEvent('start_game', { players: state.participants.length, live: state.isLive });
    if (state.isLive) {
      const roundId = 'r_' + Date.now();
      const roster = state.participants.map(p => ({
        id: p.id, emoji: p.emoji, vi: p.vi, en: p.en, isCreator: !!p.isCreator, deviceLabel: p.deviceLabel, ipHash: p.ipHash
      }));
      state.roundId = roundId;
      state.hostId = state.clientId;
      state.gameParticipants = roster.map(p => ({ ...p, isMe: p.id === state.clientId }));
      const startPayload = { roundId, hostId: state.clientId, roster, hostLocation: state.hostLocation, popularDishes: getCompactPopularDishesForSync() };
      state.lastHostPhase = 'start_game';
      state.lastHostPayload = startPayload;
      broadcastRoomEvent('start_game', startPayload);
    }
    goToScreen(2);
  });

  document.getElementById('allergyDropdownTrigger').addEventListener('click', () => {
    playSound('pop');
    const menu = document.getElementById('allergyDropdownMenu');
    const chev = document.getElementById('allergyDropdownChevron');
    const isHidden = menu.classList.toggle('hidden');
    chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
  });
  document.getElementById('otherAllergyCheck').addEventListener('change', (e) => {
    document.getElementById('otherAllergyInputWrap').classList.toggle('hidden', !e.target.checked);
  });
  document.getElementById('addOtherAllergyBtn').addEventListener('click', () => {
    const inp = document.getElementById('otherAllergyInput');
    const val = inp.value.trim();
    if (!val) return;
    playSound('pop');
    state.customAllergies.push(val);
    state.usedAllergyFilter = true;
    inp.value = '';
    trackEvent('add_custom_allergy', { value: val });
    renderScreen2();
  });
  document.getElementById('dietaryNotesInput').addEventListener('input', (e) => {
    state.notes = e.target.value;
  });

  document.getElementById('s2BackBtn').addEventListener('click', () => goToScreen(1));
  document.getElementById('s2NextBtn').addEventListener('click', () => {
    playSound('pop');
    trackEvent('submit_allergies', {
      count: state.selectedAllergies.size + state.customAllergies.length,
      has_notes: state.notes.trim().length > 0
    });
    goToScreen(3);
  });

  document.getElementById('myListDropdownBtn').addEventListener('click', () => {
    playSound('pop');
    const panel = document.getElementById('myListDropdownPanel');
    const chev = document.getElementById('myListChevron');
    const isHidden = panel.classList.toggle('hidden');
    chev.style.transform = isHidden ? 'rotate(0deg)' : 'rotate(180deg)';
  });

  document.getElementById('customDishNameInput').addEventListener('input', (e) => {
    if (!state.uploadedCustomImg) {
      document.getElementById('customDishPreviewImg').src = matchAccurateDishImage(e.target.value);
      document.getElementById('customImgTag').textContent = 'Auto';
    }
  });
  document.getElementById('customDishFileInput').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target.result;
      const imgObj = new Image();
      imgObj.onload = () => {
        const maxDim = 220;
        let w = imgObj.width, h = imgObj.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
          else { w = Math.round(w * maxDim / h); h = maxDim; }
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(imgObj, 0, 0, w, h);
        state.uploadedCustomImg = c.toDataURL('image/jpeg', 0.55);
        document.getElementById('customDishPreviewImg').src = state.uploadedCustomImg;
        document.getElementById('customImgTag').textContent = 'Custom';
        trackEvent('upload_custom_dish_photo', { size_kb: Math.round(state.uploadedCustomImg.length / 1024) });
      };
      imgObj.onerror = () => {
        state.uploadedCustomImg = rawDataUrl;
        document.getElementById('customDishPreviewImg').src = rawDataUrl;
        document.getElementById('customImgTag').textContent = 'Custom';
      };
      imgObj.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('addCustomDishBtn').addEventListener('click', () => {
    const inp = document.getElementById('customDishNameInput');
    const name = inp.value.trim();
    if (!name) {
      showToast(state.lang === 'vi' ? 'Gõ tên món bạn thèm trước nha!' : 'Enter a dish name first!');
      return;
    }
    const img = state.uploadedCustomImg || matchAccurateDishImage(name);
    const newDish = {
      id: `custom_${state.clientId}_${Date.now()}`,
      vi: name,
      en: name,
      img
    };
    playDishAppetiteSound(newDish, 'pick');
    state.myAddedDishes.push(newDish);
    state.addedCustomDish = true;
    inp.value = '';
    state.uploadedCustomImg = null;
    document.getElementById('customDishFileInput').value = '';
    document.getElementById('customImgTag').textContent = 'Auto';
    trackEvent('add_custom_dish', { name, sfx: detectDishSfxType(newDish) });
    showToast(state.lang === 'vi' ? `Đã thả "${name}" vô giỏ!` : `Pitched "${name}"!`);
    renderScreen3();
  });

  document.getElementById('s3BackBtn').addEventListener('click', () => goToScreen(2));
  document.getElementById('s3NextBtn').addEventListener('click', () => {
    playSound('pop');
    if (state.myAddedDishes.length === 0) {
      const safe = getFilteredSuggestions();
      if (safe.length > 0) {
        state.myAddedDishes.push({ ...safe[0] });
        showToast(state.lang === 'vi' ? `Thả nhanh "${safe[0].vi}" cho bạn luôn!` : `Auto-pitched ${safe[0].en}!`);
      } else {
        showToast(state.lang === 'vi' ? 'Thả ít nhất 1 món an toàn trước khi đi tiếp nha!' : 'Pitch at least 1 safe dish first!');
        return;
      }
    }
    recordPickedDishes(state.myAddedDishes);
    trackEvent('finish_picking_dishes', { count: state.myAddedDishes.length, dishes: state.myAddedDishes.map(d => d.vi) });
    goToScreen(4);
  });

  document.getElementById('s4FastForwardBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    if (state.waitTimer) clearInterval(state.waitTimer);
    buildAggregatedDishPool();
    if (state.isLive) {
      const payload = { roundId: state.roundId, poolDishes: serializeDishesForBroadcast(state.poolDishes) };
      state.lastHostPhase = 'phase_slash';
      state.lastHostPayload = payload;
      broadcastRoomEvent('phase_slash', payload);
    } else {
      goToScreen(5);
    }
  });

  document.getElementById('s6FastForwardBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    if (state.waitTimer) clearInterval(state.waitTimer);
    computeFinalRanking();
    if (state.isLive) {
      const payload = { roundId: state.roundId, finalRanking: serializeRankingForBroadcast(state.finalRanking) };
      state.lastHostPhase = 'phase_results';
      state.lastHostPayload = payload;
      broadcastRoomEvent('phase_results', payload);
    } else {
      goToScreen(7);
    }
  });

  document.getElementById('s5DoneBtn').addEventListener('click', () => {
    playSound('pop');
    trackEvent('finish_slashing', { slashed_count: state.mySlashedIds.size });
    goToScreen(6);
  });

  document.getElementById('closeJumpscareBtn').addEventListener('click', () => {
    playSound('pop');
    document.getElementById('jumpscareModal').classList.add('hidden');
    trackEvent('click_view_ranking');
  });
  document.getElementById('replayJumpscareBtn').addEventListener('click', openJumpscarePopup);
  document.getElementById('jumpscareSfxBadge').addEventListener('click', () => {
    if (state.finalRanking[0]) playDishAppetiteSound(state.finalRanking[0], 'winner');
  });

  document.getElementById('goToMapBtn').addEventListener('click', () => {
    state.clickedMap = true;
    trackEvent('click_go_to_map', { dish: state.selectedMapDish ? state.selectedMapDish.vi : '' });
    sendDevTelemetryHeartbeat(true);
  });

  document.getElementById('playAgainBtn').addEventListener('click', () => {
    if (state.isLive && !isHost()) return;
    playSound('pop');
    state.selectedAllergies.clear();
    state.customAllergies = [];
    state.notes = '';
    state.myAddedDishes = [];
    state.poolDishes = [];
    state.mySlashedIds.clear();
    state.finalRanking = [];
    document.getElementById('dietaryNotesInput').value = '';
    state.liveDishSubmissions = {};
    state.liveSlashSubmissions = {};
    if (state.isLive) broadcastRoomEvent('play_again', {});
    trackEvent('play_again');
    goToScreen(1);
  });
}

// iOS Safari & mobile wake-up recovery
function handleMobileWakeUp() {
  if (state.rtStatus === 'demo') return;
  if (!state.channel || state.channel.state !== 'joined') {
    connectSupabaseRealtime();
  } else if (state.isLive) {
    trackMyPresence();
    if (state.roundId || !state.isCreator) {
      broadcastRoomEvent('sync_request', { clientId: state.clientId });
    }
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') handleMobileWakeUp();
  else sendDevTelemetryHeartbeat(true);
});
window.addEventListener('pagehide', () => sendDevTelemetryHeartbeat(true));
window.addEventListener('pageshow', (e) => { if (e.persisted) handleMobileWakeUp(); });
window.addEventListener('online', handleMobileWakeUp);
document.addEventListener('touchstart', () => { try { getAudioCtx(); } catch (e) {} }, { once: true, passive: true });

window.addEventListener('DOMContentLoaded', () => {
  state.popularDishes = loadPopularDishes();
  initParticipants();
  wireEvents();
  applyTranslations();
  renderScreen1();
  connectSupabaseRealtime();
  fetchPublicIpHash();
  trackEvent('session_start', { room: state.roomCode, device: state.deviceLabel });
});
