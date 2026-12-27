/* Complete bilingual dictionary — every visible string lives here. */
const I18N = {
  zh: {
    app_name: "小猫日记", tagline: "养一只小猫，记下每一天",
    nav_home: "小家", nav_shop: "商城", nav_games: "游戏", nav_diary: "日记", nav_settings: "设置",
    // adopt setup
    welcome_title: "认领你的小猫", welcome_sub: "挑一只合眼缘的小家伙，给它起个名字吧",
    choose_breed: "选择花色", adopt_btn: "认领它 →",
    setup_name: "给它起个名字", setup_name_ph: "比如：团子、年糕、奶糖",
    setup_traits_pet: "性格（可多选）", setup_traits_soul: "性格（可多选）",
    traits: { gentle:"温柔", lively:"活泼", clingy:"黏人", shy:"害羞", witty:"俏皮", calm:"安静", caring:"体贴", sunny:"阳光", mature:"成熟", playful:"爱玩", loyal:"专一", soft:"柔软",
      sarcastic:"毒舌", tsundere:"傲娇", goofy:"搞笑", lazy:"懒散", brave:"勇敢", curious:"好奇", stubborn:"倔强", romantic:"浪漫", nerdy:"聪明", foodie:"吃货", grumpy:"小暴躁", clingy2:"依赖" },
    start_btn: "开始旅程", skip: "先随便起个名",
    // home
    home_hello: "今天过得怎么样？", home_ask: "和我聊聊吧～",
    btn_record: "记录今天", home_no_record: "还没有记录，和我说说话吧",
    pet_mood_idle: "在等你来找我玩呢", pet_mood_happy: "今天心情不错～",
    coins: "金币", checkin: "签到", place: "放置", story: "故事", quests: "每日任务",
    // checkin & quests
    checkin_title: "每日签到", checkin_done: "今天已经签过啦", checkin_get: "领取签到",
    checkin_streak: "连续签到", checkin_total: "累计签到", checkin_reward: "签到 +10 金币",
    quest_title: "每日任务", quest_chat: "和小猫聊一次天", quest_gomoku: "和小猫下一局五子棋",
    quest_draw: "和小猫玩一局你画我猜", quest_checkin: "每日签到", quest_claim: "领取", quest_claimed: "已领取",
    // room / placement
    room_title: "布置小家", place_hint: "从仓库把家具、玩具放进房间，点房间里的物品可以收回仓库",
    warehouse: "我的仓库", placed: "已摆放", pick_up: "收回仓库", put_in: "放进房间",
    // shop
    shop_title: "小猫商城", shop_buy: "购买", shop_owned: "已拥有", shop_equip: "穿戴", shop_unequip: "脱下",
    shop_cat_furniture: "家具", shop_cat_decor: "装饰", shop_cat_toy: "玩具",
    shop_cat_outfit: "衣服", shop_cat_action: "动作库",
    shop_not_enough: "金币不够啦，去签到或玩游戏赚一点～", shop_bought: "买好啦，去「放置」摆上吧",
    shop_action_bought: "新动作学会啦，小猫会偶尔表演哦",
    // games
    games_title: "和小猫玩", game_dg: "你画我猜", game_gomoku: "五子棋",
    dg_me: "我画，小猫猜", dg_cat: "小猫画，我猜", dg_rule: "5 题里答对 3 题，奖励 10 金币",
    // story
    story_title: "我们的故事", story_days: "相伴天数", story_gomoku: "五子棋", story_draw: "你画我猜",
    story_correct: "答对题数", story_chats: "聊天次数", story_letters: "写给你的信",
    story_moment: "影响小猫最深的一次", story_music: "舒缓音乐", story_music_on: "音乐开", story_music_off: "音乐关",
    // chat
    chat_title: "聊聊今天", chat_upload: "传张照片", chat_placeholder: "说点什么吧…",
    chat_mic: "按住说话", chat_send: "发送", chat_listening: "在听你说…",
    chat_finish: "聊完啦，写进日志", chat_finish_hint: "我会把我们的对话写成一封信",
    chat_tip: "可以打字，也可以点麦克风说话。想到什么说什么，我会慢慢听。",
    chat_voice_unsupported: "这个浏览器不支持语音，用打字告诉我也一样～",
    // report / letter
    letter_title: "写给你的信", letter_tags: "情绪标签", letter_score: "情绪分数",
    letter_saved: "已经收好啦，去日记里看看吧", save_log: "收好这封信",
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
    set_title: "设置", set_lang: "界面语言", set_companion: "我的小猫", set_edit: "修改小猫设定",
    set_data: "数据管理", set_export: "导出全部数据", set_clear: "清空所有数据",
    set_clear_confirm: "确定清空所有记录吗？不可恢复。", set_cancel: "取消", set_confirm: "确定清空",
    set_privacy: "你的数据保存在本机，不会上传。", set_api: "AI 已配置" , set_api_no: "AI 未配置",
    set_reset_identity: "重新认领小猫",
    api_title: "AI 设置", api_key: "API Key", api_key_ph: "粘贴豆包 API Key（ark-...）",
    api_base: "API 地址", api_model: "模型名", api_save: "保存", api_hint: "只需填一次，保存在这台手机；密钥不会上传到任何服务器。",
    // misc
    loading: "让我想想…", error: "出了点小状况，等下再试试", ok: "好", saving: "保存中…",
    install_hint: "点击浏览器菜单里的「添加到主屏幕」，就能像 App 一样打开",
  },
  en: {
    app_name: "Kitten Diary", tagline: "Raise a kitten, keep your days",
    nav_home: "Home", nav_shop: "Shop", nav_games: "Play", nav_diary: "Diary", nav_settings: "Settings",
    // adopt setup
    welcome_title: "Adopt your kitten", welcome_sub: "Pick the one you like and give it a name",
    choose_breed: "Choose a coat", adopt_btn: "Adopt it →",
    setup_name: "Give it a name", setup_name_ph: "Like: Mochi, Miso, Cream",
    setup_traits_pet: "Personality (pick a few)", setup_traits_soul: "Personality (pick a few)",
    traits: { gentle:"Gentle", lively:"Lively", clingy:"Affectionate", shy:"Shy", witty:"Witty", calm:"Calm", caring:"Caring", sunny:"Sunny", mature:"Mature", playful:"Playful", loyal:"Loyal", soft:"Soft",
      sarcastic:"Sassy", tsundere:"Tsundere", goofy:"Goofy", lazy:"Lazy", brave:"Brave", curious:"Curious", stubborn:"Stubborn", romantic:"Romantic", nerdy:"Brainy", foodie:"Foodie", grumpy:"Grumpy", clingy2:"Clingy" },
    start_btn: "Start the journey", skip: "Pick a name for me",
    // home
    home_hello: "How was your day?", home_ask: "Talk to me～",
    btn_record: "Record today", home_no_record: "No records yet — come talk to me",
    pet_mood_idle: "Waiting for you to come play", pet_mood_happy: "Feeling good today～",
    coins: "Coins", checkin: "Check in", place: "Decorate", story: "Our Story", quests: "Daily quests",
    // checkin & quests
    checkin_title: "Daily check-in", checkin_done: "Already checked in today", checkin_get: "Check in",
    checkin_streak: "Streak", checkin_total: "Total check-ins", checkin_reward: "+10 coins",
    quest_title: "Daily quests", quest_chat: "Chat with your kitten", quest_gomoku: "Play a game of Gomoku",
    quest_draw: "Play a round of Draw & Guess", quest_checkin: "Daily check-in", quest_claim: "Claim", quest_claimed: "Done",
    // room / placement
    room_title: "Decorate home", place_hint: "Move items from your warehouse into the room. Tap an item in the room to put it back.",
    warehouse: "Warehouse", placed: "In the room", pick_up: "Put back", put_in: "Place",
    // shop
    shop_title: "Kitten Shop", shop_buy: "Buy", shop_owned: "Owned", shop_equip: "Wear", shop_unequip: "Take off",
    shop_cat_furniture: "Furniture", shop_cat_decor: "Decor", shop_cat_toy: "Toys",
    shop_cat_outfit: "Outfits", shop_cat_action: "Actions",
    shop_not_enough: "Not enough coins — check in or play a game～", shop_bought: "Bought! Place it in Decorate",
    shop_action_bought: "New action learned! Your kitten will show it off",
    // games
    games_title: "Play together", game_dg: "Draw & Guess", game_gomoku: "Gomoku",
    dg_me: "I draw, kitten guesses", dg_cat: "Kitten draws, I guess", dg_rule: "3 out of 5 correct = +10 coins",
    // story
    story_title: "Our story", story_days: "Days together", story_gomoku: "Gomoku games", story_draw: "Draw & Guess",
    story_correct: "Correct guesses", story_chats: "Chats", story_letters: "Letters written",
    story_moment: "The moment that touched your kitten most", story_music: "Soft music", story_music_on: "Music on", story_music_off: "Music off",
    // chat
    chat_title: "Let's talk", chat_upload: "Add a photo", chat_placeholder: "Say something…",
    chat_mic: "Hold to speak", chat_send: "Send", chat_listening: "Listening…",
    chat_finish: "Done — write my journal", chat_finish_hint: "I'll turn our chat into a letter for you",
    chat_tip: "Type or tap the mic to speak. Say whatever comes to mind — I'll listen slowly.",
    chat_voice_unsupported: "This browser has no voice input — typing works just as well.",
    // report / letter
    letter_title: "A letter for you", letter_tags: "Emotion tags", letter_score: "Mood score",
    letter_saved: "All tucked away — find it in your Diary", save_log: "Keep this letter",
    // calendar
    cal_title: "Mood calendar", cal_sub: "Every face is a day of yours", cal_prev: "Prev", cal_next: "Next",
    cal_empty: "Nothing recorded this day", cal_detail: "That day's story", cal_chat: "Our conversation", cal_analysis: "A letter for you",
    cal_image: "That day's photo", cal_back: "Back to calendar", cal_no_image: "(no photo that day)",
    mood_labels: { 1:"Really low", 2:"A bit down", 3:"Okay", 4:"Good", 5:"Great" },
    // weekly
    weekly_title: "Weekly report", weekly_sub: "Look back on this week's ups and downs",
    weekly_gen: "Generate report", weekly_need: "Need at least 2 journal entries first",
    weekly_chart: "Mood curve, last 7 days", weekly_letter: "This week's letter",
    weekly_point_hint: "Tap a point on the curve to open that day's journal", weekly_empty: "No records this week",
    // settings
    set_title: "Settings", set_lang: "Language", set_companion: "My kitten", set_edit: "Edit kitten",
    set_data: "Data", set_export: "Export all data", set_clear: "Clear all data",
    set_clear_confirm: "Clear all records? This cannot be undone.", set_cancel: "Cancel", set_confirm: "Yes, clear",
    set_privacy: "Your data stays on this device and is never uploaded.", set_api: "AI configured", set_api_no: "AI not configured",
    set_reset_identity: "Adopt a new kitten",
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
