/* Complete bilingual dictionary — every visible string lives here. */
const I18N = {
  zh: {
    app_name: "MoodTrace AI", tagline: "留下日常碎片，读懂你的情绪",
    nav_home: "伙伴", nav_calendar: "日历", nav_journal: "日志", nav_weekly: "周报", nav_settings: "设置",
    // identity setup
    welcome_title: "很高兴遇见你", welcome_sub: "在开始之前，先选一个陪你的伙伴吧",
    choose_pet: "可爱小宠物", choose_pet_desc: "一只软乎乎的小家伙，陪你闹陪你笑",
    choose_soul: "灵魂伴侣", choose_soul_desc: "一个懂你的人，安静听你说话",
    hatch_title: "你的蛋宝宝准备好啦", hatch_hint: "轻点蛋壳，迎接你的新伙伴",
    setup_name: "给它/TA 起个名字", setup_name_ph: "输入名字",
    setup_traits_pet: "性格（可多选）", setup_traits_soul: "TA 的性格（可多选）",
    traits: { gentle:"温柔", lively:"活泼", clingy:"黏人", shy:"害羞", witty:"俏皮", calm:"安静", caring:"体贴", sunny:"阳光", mature:"成熟", playful:"爱玩", loyal:"专一", soft:"柔软" },
    setup_role: "TA 是你的", role_none: "不填",
    roles: { pet:"宠物", brother:"哥哥", sister:"妹妹", older_sister:"姐姐", boyfriend:"男朋友", girlfriend:"女朋友", bestie:"闺蜜", friend:"好朋友" },
    start_btn: "开始旅程", skip: "暂时跳过",
    // home
    home_hello: "今天过得怎么样？", home_ask: "和我聊聊吧～",
    btn_record: "记录今天", home_no_record: "还没有记录，和我说说话吧",
    pet_mood_idle: "在等你来找我玩呢", pet_mood_happy: "今天心情不错～",
    // chat
    chat_title: "聊聊今天", chat_upload: "传张照片", chat_placeholder: "说点什么吧…",
    chat_mic: "按住说话", chat_send: "发送", chat_listening: "在听你说…",
    chat_finish: "聊完啦，写进日志", chat_finish_hint: "我会把我们的对话写成一封信",
    chat_tip: "可以打字，也可以点麦克风说话。想到什么说什么，我会慢慢听。",
    chat_voice_unsupported: "这个浏览器不支持语音，用打字告诉我也一样～",
    // report / letter
    letter_title: "写给你的信", letter_tags: "情绪标签", letter_score: "情绪分数",
    letter_saved: "已经收好啦，去日历里看看吧", save_log: "收好这封信",
    // calendar
    cal_title: "情绪日历", cal_sub: "每个表情，都是那天的你", cal_prev: "上个月", cal_next: "下个月",
    cal_empty: "这天还没有记录", cal_detail: "那天的故事", cal_chat: "我们的对话", cal_analysis: "写给你的信",
    cal_image: "那天的照片", cal_back: "返回日历", cal_no_image: "（那天没有照片）",
    mood_labels: { 1:"很低落", 2:"有点闷", 3:"还行", 4:"不错", 5:"很开心" },
    // weekly
    weekly_title: "情绪周报", weekly_sub: "回看这一周的心情起伏",
    weekly_gen: "生成周报", weekly_need: "至少 2 条日志才能生成周报哦",
    weekly_chart: "最近 7 天情绪曲线", weekly_letter: "这周的复盘信",
    weekly_point_hint: "点曲线上的点，看那天的日记", weekly_empty: "这周还没有记录",
    // settings
    set_title: "设置", set_lang: "界面语言", set_companion: "我的伙伴", set_edit: "修改伙伴设定",
    set_data: "数据管理", set_export: "导出全部数据", set_clear: "清空所有数据",
    set_clear_confirm: "确定清空所有记录吗？不可恢复。", set_cancel: "取消", set_confirm: "确定清空",
    set_privacy: "你的数据保存在本机，不会上传。", set_api: "AI 已配置" , set_api_no: "AI 未配置",
    set_reset_identity: "重新选择伙伴",
    api_title: "AI 设置", api_key: "API Key", api_key_ph: "粘贴豆包 API Key（ark-...）",
    api_base: "API 地址", api_model: "模型名", api_save: "保存", api_hint: "只需填一次，保存在这台手机；密钥不会上传到任何服务器。",
    // misc
    loading: "让我想想…", error: "出了点小状况，等下再试试", ok: "好", saving: "保存中…",
    install_hint: "点击浏览器菜单里的「添加到主屏幕」，就能像 App 一样打开",
  },
  en: {
    app_name: "MoodTrace AI", tagline: "Capture daily fragments, understand your emotions",
    nav_home: "Companion", nav_calendar: "Calendar", nav_journal: "Journal", nav_weekly: "Weekly", nav_settings: "Settings",
    welcome_title: "Nice to meet you", welcome_sub: "Before we start, pick someone to keep you company",
    choose_pet: "A cute pet", choose_pet_desc: "A soft little friend to play and laugh with",
    choose_soul: "A close companion", choose_soul_desc: "Someone who gets you and listens quietly",
    hatch_title: "Your little egg is ready", hatch_hint: "Tap the egg to meet your new friend",
    setup_name: "Give them a name", setup_name_ph: "Enter a name",
    setup_traits_pet: "Personality (pick a few)", setup_traits_soul: "Their personality (pick a few)",
    traits: { gentle:"Gentle", lively:"Lively", clingy:"Affectionate", shy:"Shy", witty:"Witty", calm:"Calm", caring:"Caring", sunny:"Sunny", mature:"Mature", playful:"Playful", loyal:"Loyal", soft:"Soft" },
    setup_role: "They are your", role_none: "Skip",
    roles: { pet:"pet", brother:"brother", sister:"sister", older_sister:"older sister", boyfriend:"boyfriend", girlfriend:"girlfriend", bestie:"best friend", friend:"close friend" },
    start_btn: "Start the journey", skip: "Skip for now",
    home_hello: "How was your day?", home_ask: "Talk to me～",
    btn_record: "Record today", home_no_record: "No records yet — come talk to me",
    pet_mood_idle: "Waiting for you to come play", pet_mood_happy: "Feeling good today～",
    chat_title: "Let's talk", chat_upload: "Add a photo", chat_placeholder: "Say something…",
    chat_mic: "Hold to speak", chat_send: "Send", chat_listening: "Listening…",
    chat_finish: "Done — write my journal", chat_finish_hint: "I'll turn our chat into a letter for you",
    chat_tip: "Type or tap the mic to speak. Say whatever comes to mind — I'll listen slowly.",
    chat_voice_unsupported: "This browser has no voice input — typing works just as well.",
    letter_title: "A letter for you", letter_tags: "Emotion tags", letter_score: "Mood score",
    letter_saved: "All tucked away — find it on the calendar", save_log: "Keep this letter",
    cal_title: "Mood calendar", cal_sub: "Every face is a day of yours", cal_prev: "Prev", cal_next: "Next",
    cal_empty: "Nothing recorded this day", cal_detail: "That day's story", cal_chat: "Our conversation", cal_analysis: "A letter for you",
    cal_image: "That day's photo", cal_back: "Back to calendar", cal_no_image: "(no photo that day)",
    mood_labels: { 1:"Really low", 2:"A bit down", 3:"Okay", 4:"Good", 5:"Great" },
    weekly_title: "Weekly report", weekly_sub: "Look back on this week's ups and downs",
    weekly_gen: "Generate report", weekly_need: "Need at least 2 journal entries first",
    weekly_chart: "Mood curve, last 7 days", weekly_letter: "This week's letter",
    weekly_point_hint: "Tap a point on the curve to open that day's journal", weekly_empty: "No records this week",
    set_title: "Settings", set_lang: "Language", set_companion: "My companion", set_edit: "Edit companion",
    set_data: "Data", set_export: "Export all data", set_clear: "Clear all data",
    set_clear_confirm: "Clear all records? This cannot be undone.", set_cancel: "Cancel", set_confirm: "Yes, clear",
    set_privacy: "Your data stays on this device and is never uploaded.", set_api: "AI configured", set_api_no: "AI not configured",
    set_reset_identity: "Choose companion again",
    api_title: "AI settings", api_key: "API Key", api_key_ph: "Paste your Doubao API Key (ark-...)",
    api_base: "API base URL", api_model: "Model", api_save: "Save", api_hint: "Fill once; saved on this device. Your key is never uploaded anywhere.",
    loading: "Let me think…", error: "Something went wrong — please try again", ok: "OK", saving: "Saving…",
    install_hint: "Tap your browser menu → Add to Home Screen to open it like an app",
  }
};

let currentLang = localStorage.getItem('mt_lang') || 'zh';
function t(key){ const d = I18N[currentLang] || I18N.zh; return d[key] !== undefined ? d[key] : (I18N.zh[key] || key); }
function setLang(lang){ currentLang = lang; localStorage.setItem('mt_lang', lang); document.documentElement.lang = lang; }
function tr(key, sub){ return (I18N[currentLang] && I18N[currentLang][key] && I18N[currentLang][key][sub]) || (I18N.zh[key] && I18N.zh[key][sub]) || sub; }
