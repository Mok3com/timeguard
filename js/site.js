/* ============================================================
   Mok3com TimeGuard — site behaviour
   Every string lives in the data objects below and is swapped
   whole when the language changes. Arabic RTL and English LTR
   share the same markup.
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initialLang() {
    try {
      var q = (location.search.match(/[?&]lang=(ar|en)\b/) || [])[1];
      if (q) return q;
      var saved = window.localStorage.getItem('tg-lang');
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {}
    return 'ar';
  }

  var lang = initialLang();
  var activeCat = 'all';
  var currentList = [];
  var lbIndex = 0;

  /* ---------- copy (unchanged from the original site) ---------- */
  var UI = {
    ar: {
      navTag: 'رعاية أسرية ذكية',
      navFeat: 'المميزات', navTour: 'جولة بالصور', navHow: 'طريقة العمل',
      navPlans: 'المحلي و Pro', navGuides: 'أدلة الاستخدام', navFaq: 'الأسئلة الشائعة', navDl: 'التحميل',
      heroBadge: '🛡️ رعاية أسرية ذكية لأجهزة ويندوز',
      heroTitle: 'نظّم وقت أطفالك على الكمبيوتر واطمن عليهم بأمان وهدوء، من البيت أو من أي مكان',
      heroSub: 'برنامج متكامل يجمع بين تنظيم ساعات اللعب والدراسة، حظر البرامج والمواقع الضارة، استراحات الصلاة والعين مع الأذان، البث الحي والتحكم عن بُعد، وإدارة البرامج العاملة لحظياً بدون أي تعقيد.',
      heroOs: 'مدعوم على ويندوز 11 و10 (أفضل تجربة) — وويندوز 8.1 و7 SP1 متوقع أن يعمل عليهما',
      heroOsLink: 'متطلبات النظام والتحميل',
      heroCtaTour: '🖼️ استكشف كل الأدوات بالصور',
      heroCtaPdf: '📥 تحميل دليل الاستخدام PDF',
      stats: [['12', 'شاشة وأداة متكاملة'], ['30', 'يوم تجربة كاملة'], ['2', 'لغة عربية وإنجليزية فورية']],
      featTitle: 'كل ما يحتاجه الوالدان في برنامج واحد مريح للعين',
      featSub: 'وصف واضح ومباشر لكل أداة في البرنامج ومكان وجودها — مصممة للأسر والآباء والأمهات.',
      tourTitle: 'جولة مصوّرة كاملة داخل جميع أقسام البرنامج',
      tourSub: 'اضغط على أي شاشة لتكبير الصورة وقراءة الشرح الواضح لمكان الأداة وطريقة استخدامها.',
      fAll: 'عرض الكل (12)', fDaily: 'الوقت والحسابات (4)', fProt: 'الحماية والمتصفح (4)', fRem: 'التحكم عن بُعد (4)',
      howTitle: 'ابدأ في 3 خطوات بسيطة جداً',
      howSub: 'لا يتطلب أي خبرة سابقة — كل الإعدادات جاهزة ومشروحة بالعربية والإنجليزية.',
      plansTitle: 'حماية محلية تعمل بعد التجربة — ومميزات سحابية متكاملة مع Pro',
      plansSub: 'ابدأ بتجربة كاملة لكل المزايا لمدة 30 يوماً، وبعدها يظل البرنامج يعمل دون اتصال بالإنترنت وبدون الخدمات السحابية والذكاء الاصطناعي.',
      guidesTitle: '📘 حمّل دليل المستخدم المصوّر بالكامل (PDF)',
      guidesSub: 'كتيّب عملي أنيق مرفق به جميع الصور المرقّمة والخطوات المشروحة — جاهز للإرسال مع كل نسخة أو للاحتفاظ به على جهازك.',
      dlAr: '📥 الدليل العربي PDF', dlEn: '📥 English User Guide PDF',
      faqTitle: 'الأسئلة الشائعة للآباء والأمهات',
      footDesc: 'رعاية أسرية ذكية وتنظيم وقت العائلة',
      a11yMenu: 'القائمة', a11yPrev: 'السابق', a11yNext: 'التالي',
      navContact: 'تواصل', navLegal: 'قانوني',
      metaTitle: 'Mok3com TimeGuard — برنامج رقابة أبوية لويندوز',
      metaDesc: 'برنامج رقابة أبوية لويندوز: تنظيم وقت الكمبيوتر، حظر البرامج والمواقع، استراحات الصلاة والراحة، بث حي وتحكم عن بُعد من المتصفح أو تليجرام، وإدارة البرامج العاملة لحظياً.',
      dlBarTag: '🪟 نسخة ويندوز',
      dlBarText: 'جرّب كل مزايا Mok3com TimeGuard لمدة 30 يوم',
      dlBarBtn: 'تحميل البرنامج',
      dlBarClose: 'إغلاق شريط التحميل',
      dlbTitle: 'جاهز تجرّب البرنامج على جهازك؟',
      dlbSub: 'نسخة ويندوز بتثبيت خطوة واحدة، وتجربة كاملة لكل المزايا لمدة 30 يوم.',
      dlbCta: 'تحميل البرنامج الآن',
      dlbNote: 'لو ظهرت رسالة «Windows protected your PC»: المثبّت لم يُوقَّع بشهادة بعد، فتحقّق من بصمة SHA-256 في صفحة التحميل ثم اضغط «More info» و«Run anyway».',
      dlbMore: 'متطلبات النظام وشرح التثبيت خطوة بخطوة',
      contactTitle: 'للطلب والتفاصيل والتفعيل',
      contactSub: 'لو عندك سؤال عن مزايا البرنامج، أو محتاج تعرف طريقة الشراء أو تفعيل نسخة Pro، كلّمنا من القناة اللي تناسبك.',
      contactC1T: 'الشراء والتفعيل عبر البريد',
      contactC1D: 'اكتب لنا عن النسخة الكاملة أو تفعيل Pro، ونرد عليك على نفس البريد.',
      contactCta: 'راسلنا بالبريد',
      contactEmailSub: 'Mok3com TimeGuard — استفسار عن الشراء والتفعيل',
      contactC2T: 'الشراء والتفعيل على واتساب',
      contactC2D: 'كلّمنا على واتساب لتفاصيل النسخة الكاملة والتفعيل.',
      contactWa: 'واتساب',
      contactC4T: 'قناة تليجرام للأخبار والتحديثات',
      contactC4D: 'اشترك في القناة لتصلك آخر الأخبار والتحديثات أولاً بأول.',
      contactTg: 'قناة تليجرام',
      contactC3T: 'صفحة البرنامج على فيسبوك',
      contactC3D: 'تابع آخر الأخبار والتحديثات من صفحة البرنامج الرسمية.',
      contactFb: 'صفحة فيسبوك',
      footFb: 'فيسبوك',
      footContact: 'تواصل معنا', footLegal: 'إخلاء المسؤولية'
    },
    en: {
      navTag: 'Smart Parental Care',
      navFeat: 'Features', navTour: 'Visual Tour', navHow: 'How It Works',
      navPlans: 'Local vs Pro', navGuides: 'User Guides', navFaq: 'FAQ', navDl: 'Download',
      heroBadge: '🛡️ Smart Family Care for Windows PCs',
      heroTitle: 'Guide Your Children’s Screen Time Safely, At Home or Anywhere',
      heroSub: 'An all-in-one family suite with daily time limits, app & website blocking, prayer & eye-rest breaks with Adhan, smooth live screen viewing, and instant running-app controls.',
      heroOs: 'Supported on Windows 11 and 10 (best experience); Windows 8.1 and 7 SP1 are expected to work',
      heroOsLink: 'System requirements & download',
      heroCtaTour: '🖼️ Explore All Tools Visually',
      heroCtaPdf: '📥 Download PDF User Guide',
      stats: [['12', 'Complete Visual Guides'], ['30', 'Day Full Trial'], ['2', 'Arabic & English Ready']],
      featTitle: 'Everything Parents Need in One Calm, Clear Console',
      featSub: 'Clear explanations of what every tool does and where to find it — crafted for everyday parents.',
      tourTitle: 'Complete Visual Tour of Every Screen in the Program',
      tourSub: 'Click any screenshot to zoom in and read a plain-language guide on where it lives and how it helps.',
      fAll: 'Show All (12)', fDaily: 'Time & Accounts (4)', fProt: 'Safety & Browser (4)', fRem: 'Remote Control (4)',
      howTitle: 'Get Started in 3 Simple Steps',
      howSub: 'No technical background needed — everything is guided cleanly in Arabic and English.',
      plansTitle: 'Local Protection After the Trial, Plus Full Cloud Power with Pro',
      plansSub: 'Start with a full 30-day trial of every feature. After that the program keeps working offline, without the internet services and AI.',
      guidesTitle: '📘 Download the Complete Illustrated User Manual (PDF)',
      guidesSub: 'A clean, step-by-step customer manual with annotated screenshots for every feature — ready for every family.',
      dlAr: '📥 Arabic Guide PDF', dlEn: '📥 English User Guide PDF',
      faqTitle: 'Frequently Asked Questions',
      footDesc: 'Smart Family Care & Balanced Screen Time',
      a11yMenu: 'Menu', a11yPrev: 'Previous', a11yNext: 'Next',
      navContact: 'Contact', navLegal: 'Legal',
      metaTitle: 'Mok3com TimeGuard — Parental Control for Windows PCs',
      metaDesc: 'Parental-control software for Windows PCs: daily screen-time limits, app and website blocking, prayer and health breaks, live screen viewing and remote control from any browser or Telegram.',
      dlBarTag: '🪟 Windows build',
      dlBarText: 'Try every Mok3com TimeGuard feature for 30 days',
      dlBarBtn: 'Download',
      dlBarClose: 'Dismiss download bar',
      dlbTitle: 'Ready to run it on your own PC?',
      dlbSub: 'Windows build — a one-step install, and a full 30-day trial of every feature.',
      dlbCta: 'Download the program',
      dlbNote: 'If Windows shows "Windows protected your PC": the installer is not code-signed yet. Check the SHA-256 checksum on the download page, then click "More info" and "Run anyway".',
      dlbMore: 'System requirements and step-by-step install',
      contactTitle: 'Orders, details & activation',
      contactSub: 'Questions about what a feature does, how to buy, or how to activate a Pro copy? Reach us on whichever channel suits you.',
      contactC1T: 'Buying & activation by email',
      contactC1D: 'Write to us about the full version or activating Pro, and we will reply to the same address.',
      contactCta: 'Email us',
      contactEmailSub: 'Mok3com TimeGuard — Buying & activation enquiry',
      contactC2T: 'Buying & activation on WhatsApp',
      contactC2D: 'Message us on WhatsApp for the full version or activating Pro.',
      contactWa: 'WhatsApp',
      contactC4T: 'Telegram channel for news & updates',
      contactC4D: 'Join the channel to get news and updates as they happen.',
      contactTg: 'Telegram channel',
      contactC3T: 'The program page on Facebook',
      contactC3D: 'Follow the program’s official page for news and updates.',
      contactFb: 'Facebook page',
      footFb: 'Facebook',
      footContact: 'Contact', footLegal: 'Legal notice'
    }
  };

  var HIGHLIGHTS = [
    { ic: '⏱️', arT: 'تنظيم الوقت والجدول المرن', arD: 'تحديد رصيد يومي وساعات مسموحة لكل يوم، مع أزرار فورية لزيادة أو خصم الوقت وحماية رصيد الطفل عند الخمول.', enT: 'Daily Time & 7×24 Schedule', enD: 'Set daily minute allowances and custom day schedules, with one-click bonus/deduct buttons.' },
    { ic: '🕌', arT: 'وقفات الصلاة والراحة مع الأذان', arD: 'توقف تلقائي مريح للعين وللصلوات الخمس بصوت الشيخ مشاري العفاسي أو أي ملف صوتي تختاره، مع زر استكمال واضح.', enT: 'Prayer & Health Breaks + Adhan', enD: 'Automatic gentle pauses for daily prayers with built-in Mishary Alafasy Adhan or custom audio.' },
    { ic: '🚫', arT: 'حظر الألعاب والمواقع والإضافات', arD: 'امنع برامج أو خصص لها دقائق محددة يومياً، واحمِ التصفح عبر إضافة المتصفح وتبويب التركيز الدراسي.', enT: 'App, Web & Browser Protection', enD: 'Block or time-limit any game, filter unsafe sites, and pin a focus study tab inside browsers.' },
    { ic: '⚡', arT: 'مدير المهام الحي للويندوز', arD: 'اعرض كل البرامج المفتوحة الآن على جهاز الطفل وأغلقها أو احظرها فوراً من الكمبيوتر أو من المتصفح أو التليجرام.', enT: 'Live Windows Task Manager', enD: 'Inspect running programs in real time on local or remote PCs and close or block any app immediately.' },
    { ic: '🖥️', arT: 'أجهزة العائلة والبث المباشر السريع', arD: 'اربط أجهزة أبنائك عبر حساب العائلة أو بالاتصال السريع برقم 9 أرقام وبثّ الشاشة الحية وتحكم بها بسلاسة فائقة.', enT: 'Family Sync & 9-Digit Quick Connect', enD: 'Manage all family PCs or connect instantly with a 9-digit Desk ID for smooth mouse & keyboard control.' },
    { ic: '📱', arT: 'تليجرام، الويب، والمساعد الذكي AI', arD: 'تحكّم الكامل عن بُعد عبر بوت التليجرام أو لوحة الويب، أو اسأل المساعد الذكي بالعربية والإنجليزية.', enT: 'Telegram, Web & Smart AI', enD: 'Manage limits, snapshots, and running apps directly from Telegram, a web browser, or AI chat.' }
  ];

  var GALLERY = [
    { cat: 'daily', file: '01_dashboard_analytics.png', arW: 'لوحة التحكم والإحصائيات', enW: 'Dashboard & Stats', arT: 'القيادة والوقت السريع وسجل المواقع', enT: 'Dashboard, Quick Time & Site History', arD: 'اعرف رصيد الطفل المتبقي، وأضف له وقتاً أو اقفل الشاشة، وراجع المواقع التي زارها اليوم.', enD: 'View remaining minutes, adjust playtime in one click, and check today’s visited sites.' },
    { cat: 'remote', file: '02_family_devices_quickconnect.png', arW: 'أجهزة العائلة', enW: 'Family Devices', arT: 'ربط أجهزة العائلة أو الاتصال السريع بـ 9 أرقام', enT: 'Family Account Sync & 9-Digit Quick Connect', arD: 'اربط كل أجهزة الأبناء بحساب واحد يتحدث تلقائياً، أو اتصل فوراً برقم 9 أرقام بدون تسجيل حساب.', enD: 'Sync family PCs automatically or connect instantly to any PC using a 9-digit Desk ID.' },
    { cat: 'daily', file: '03_accounts_time_limits.png', arW: 'الحسابات والوقت', enW: 'Accounts & Time', arT: 'تمييز حساب الطفل عن الأب + الجدول الأسبوعي', enT: 'Child vs Parent Role & 7×24 Schedule', arD: 'اجعل حسابك حراً كوالد، وحدد ساعات السماح والرصيد اليومي والاستراحات الصحية لحساب كل طفل.', enD: 'Keep parent accounts unrestricted while setting daily limits and health breaks per child.' },
    { cat: 'protection', file: '04_restrictions_shields.png', arW: 'البرامج والمواقع', enW: 'Apps & Sites', arT: 'حظر الألعاب أو تحديد دقائق لها + حظر المواقع', enT: 'Block / Limit Games & Filter Websites', arD: 'تحكّم في أي لعبة أو برنامج بالمنع الدائم أو بوقت يومي محدد مع قائمة المواقع والكلمات المحجوبة.', enD: 'Assign permanent blocks or daily minute caps to any game plus website & keyword filters.' },
    { cat: 'protection', file: '05_live_task_manager.png', arW: 'مدير المهام الحي', enW: 'Live Task Manager', arT: 'عرض البرامج العاملة الآن وإغلاقها لحظياً', enT: 'View & Close Running Windows Programs Live', arD: 'اعرض التطبيقات المفتوحة حالياً واستهلاكها وأغلق أي برنامج بنقرة واحدة أو احظره عن الطفل.', enD: 'See active apps in real time, close single or all instances, or block them for your child.' },
    { cat: 'protection', file: '06_browser_ext_adhan.png', arW: 'إضافة المتصفح والأذان', enW: 'Browser Ext & Adhan', arT: 'تبويب التركيز، جودة الفيديو، وصوت الأذان', enT: 'Focus Tab, Video Quality & Prayer Adhan', arD: 'ثبّت درساً محدداً في المتصفح، قلّل جودة الفيديو تلقائياً، واضبط صوت الأذان للشيخ مشاري العفاسي.', enD: 'Pin a study lesson, cap YouTube video quality, protect the extension, and set Adhan audio.' },
    { cat: 'remote', file: '07_telegram_cloud.png', arW: 'تليجرام والسحابة', enW: 'Telegram & Cloud', arT: 'ربط بوت تليجرام ورابط اللوحة السحابية', enT: 'Telegram Bot Pairing & Cloud Web URL', arD: 'اربط تليجرام عبر رمز التحقق لتستلم التنبيهات ورابط لوحة الويب للتحكم من أي مكان.', enD: 'Pair Telegram with a verification code to receive alerts and your Cloud Web Dashboard link.' },
    { cat: 'remote', file: '08_ai_assistant.png', arW: 'المساعد الذكي AI', enW: 'AI Assistant', arT: 'مساعد ذكي يدير الوقت والبرامج بموافقتك', enT: 'Smart AI Assistant With Parent Approval', arD: 'اسأل عن حالة طفلك والبرامج المفتوحة الآن واطلب تعديلات بلغة طبيعية مع تأكيدك قبل التنفيذ.', enD: 'Ask about child activity or open apps in plain language and confirm proposed actions.' },
    { cat: 'remote', file: '09_live_screen_control.png', arW: 'البث الحي للشاشة', enW: 'Live Screen', arT: 'بث حي سريع والتحكم الكامل بالماوس والكيبورد', enT: '30 FPS Live Stream & Remote Mouse/Keyboard', arD: 'بثّ الشاشة بسلاسة مع تحكم فوري في الجودة، نافذة التكبير، وحفظ اللقطات.', enD: 'Enjoy smooth live screen viewing with on-the-fly quality switching and full remote input.' },
    { cat: 'daily', file: '10_themes_floating_island.png', arW: 'المظاهر والويدجيت', enW: 'Themes & Island', arT: 'ثيمات متعددة والجزيرة العائمة الذكية', enT: 'Custom Themes & Floating Countdown Island', arD: 'بدّل المظهر فوراً بدون وميض، وخصص شريط الوقت المتبقي وموعد الصلاة للطفل.', enD: 'Switch dark/light themes smoothly and customize the child’s floating timer bar.' },
    { cat: 'daily', file: '11_settings_updates.png', arW: 'الإعدادات والتحديثات', enW: 'Settings & Updates', arT: 'وقفات الصلاة، الأمان، والتحديثات', enT: 'Prayer Breaks, Console Lock & Updates', arD: 'اضبط مدينتك لمواقيت الصلاة، فعّل القفل التلقائي لنافذة الوالد، وتابع التحديثات.', enD: 'Configure prayer city, auto-lock for the admin window, wellness alerts & updates.' },
    { cat: 'protection', file: '13_extension_popup_break_screen.png', arW: 'المتصفح وشاشة الاستراحة', enW: 'Extension & Break Screen', arT: 'نافذة إضافة المتصفح وشاشة وقفة الصلاة', enT: 'Extension Status & Mandatory Break Overlay', arD: 'إحصائية الزيارات وقواعد الحماية داخل المتصفح، وشاشة الراحة الهادئة وزر استكمال الوقت.', enD: 'Live visit counting inside browsers plus the calm Break/Prayer overlay with Resume button.' },
  ];

  var STEPS = [
    { ic: '1️⃣', arT: 'ثبّت البرنامج وحدد حسابات الأبناء', arD: 'شغّل المثبّت مرة واحدة، ثم حدد حسابات أطفالك من «الحسابات والوقت» واضبط ساعات اليوم المسموحة.', enT: 'Install & Select Child Accounts', enD: 'Run the installer once, open "Accounts & Time" to pick child accounts, and set daily limits.' },
    { ic: '2️⃣', arT: 'أضف الحماية والإضافة وتليجرام (اختياري)', arD: 'فعّل حظر البرامج والمواقع، ركّب إضافة المتصفح لمتابعة الزيارات، واربط تليجرام أو حساب العائلة.', enT: 'Enable Shields & Connect', enD: 'Turn on app/web blocking, add the browser extension, and connect Telegram or your Family Account.' },
    { ic: '3️⃣', arT: 'تابع وتحكم براحة بال من أي مكان', arD: 'أدر الوقت والزيارات والبرامج العاملة وأغلق أي تطبيق أو امنح وقتاً إضافياً خلال ثوانٍ.', enT: 'Manage It All With Peace of Mind', enD: 'Track daily usage, view live screen or active apps, and reward bonus time in seconds.' }
  ];

  var FAQS = [
    { arQ: 'هل يقيّد البرنامج حسابي الشخصي كأب أو أم؟', arA: 'لا أبداً. بمجرد ضبط حسابك في ويندوز على وضع «مدير النظام / الأب» يظل حراً بالكامل بينما تطبق الحدود على حسابات الأطفال فقط.', enQ: 'Will it restrict my own parent account?', enA: 'Never. Once your account is marked as System Admin / Parent, it remains 100% unrestricted.' },
    { arQ: 'هل أحتاج إلى حساب سحابي للتحكم في جهاز طفلي في المنزل؟', arA: 'يمكنك استخدام حساب العائلة الموحّد (مع تحديث تلقائي كل 5 دقائق)، أو استخدام «الاتصال السريع» مباشرة برقم الجهاز المكوّن من 9 أرقام بدون أي حساب.', enQ: 'Do I have to create a cloud account to connect to another PC?', enA: 'No! Use your Family Account for automatic 5-minute sync, OR use 9-digit Quick Connect without an account.' },
    { arQ: 'هل إضافة المتصفح تسجّل المواقع والمدة على حسابات الأطفال؟', arA: 'نعم، تحسب كل موقع يزوره الطفل والوقت الفعلي الذي قضاه فيه مع حفظ الزيارات تلقائياً وتنبيهك فوراً عند حظر أي موقع.', enQ: 'Does the browser extension record visited websites and time spent?', enA: 'Yes! It records each visited site and real active duration automatically for child accounts (and optionally for diagnostics on admin).' },
    { arQ: 'ما إصدارات ويندوز التي يعمل عليها البرنامج؟', arA: 'الإصدار 1.0.4 مدعوم على ويندوز 11 وويندوز 10 بنسخة 64-بت، وهما الخيار الموصى به. ويندوز 8.1 وويندوز 7 (Service Pack 1) مع .NET Framework 4: متوقع أن يعمل عليهما البرنامج وأدوات الحماية المحلية، ولم نُجرِّب التثبيت عليهما بعد. لوحة التحكم السحابية والتحكم عن بُعد يحتاجان ويندوز 10 أو 11 بنسخة 64-بت. التفاصيل في صفحة التحميل.', enQ: 'Which Windows versions does it run on?', enA: 'Version 1.0.4 is supported on 64-bit Windows 11 and Windows 10, which are the recommended choice. Windows 8.1 and Windows 7 (Service Pack 1) with .NET Framework 4 are expected to run the program and the local protection tools, but an install on them has not been tested yet. The cloud dashboard and remote control need 64-bit Windows 10 or 11. Full details are on the download page.' },
    { arQ: 'ماذا يحدث بعد انتهاء فترة الـ 30 يوماً التجريبية إذا لم أشترك في Pro؟', arA: 'تستمر جميع أدوات الحماية المحلية على الكمبيوتر وإضافة المتصفح والأذان ومدير المهام المحلي في العمل دون توقف بعد انتهاء التجربة، دون اتصال بالإنترنت وبدون الخدمات السحابية والذكاء الاصطناعي.', enQ: 'What keeps working if I don’t upgrade after the 30-day Pro trial?', enA: 'All local protections, browser extension filtering, health & prayer breaks, Adhan audio, and local task management keep working after the trial, offline, without the internet services and AI.' }
  ];

  /* ---------- helpers ---------- */
  function el(id) { return document.getElementById(id); }

  function qsa(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- scroll choreography: logo grows at the top, shrinks on scroll ---------- */
  var navbar = el('navbar');
  var SHRINK_DISTANCE = 190;
  var lastP = -1;
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop || 0;

    var p = Math.min(1, Math.max(0, y / SHRINK_DISTANCE));
    if (Math.abs(p - lastP) > 0.0015) {
      root.style.setProperty('--logo-p', p.toFixed(4));
      lastP = p;
    }

    var max = root.scrollHeight - window.innerHeight;
    var sp = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    root.style.setProperty('--scroll-p', sp.toFixed(4));

    navbar.classList.toggle('is-scrolled', y > 6);

    markActiveSection();
  }

  function requestScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll);

  /* ---------- mobile drawer ---------- */
  var navToggle = el('nav-toggle');

  function closeNav() {
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', function () {
    var open = document.body.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  qsa('.nav-links a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  document.addEventListener('click', function (e) {
    if (!document.body.classList.contains('nav-open')) return;
    if (el('nav-links').contains(e.target) || navToggle.contains(e.target)) return;
    closeNav();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) closeNav();
  });

  /* ---------- active section in the nav ---------- */
  var sections = ['features', 'tour', 'how', 'plans', 'guides', 'contact', 'faq']
    .map(function (id) { return el(id); })
    .filter(Boolean);

  var navFor = {
    features: 'nav-feat', tour: 'nav-tour', how: 'nav-how',
    plans: 'nav-plans', guides: 'nav-guides', contact: 'nav-contact', faq: 'nav-faq'
  };

  var activeId = null;

  function markActiveSection() {
    if (!sections.length) return;

    var line = (navbar.getBoundingClientRect().height || 0) + 90;
    var id = null;

    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= line) id = s.id;
    });

    if (id === activeId) return;
    activeId = id;

    qsa('.nav-links a').forEach(function (a) { a.classList.remove('is-active'); });
    var link = id ? el(navFor[id]) : null;
    if (link && link.closest && link.closest('.nav-links')) link.classList.add('is-active');
  }
  /* ---------- scroll reveal ---------- */
  var revealOn = !reduceMotion && !!window.AOS;

  function decorate() {
    if (!revealOn) return;

    qsa('.hero-copy, .hero-visual, .promo-banner, .guide-banner').forEach(function (node) {
      if (!node.hasAttribute('data-aos')) node.setAttribute('data-aos', 'fade-up');
    });

    qsa('.sec-head').forEach(function (node) {
      if (!node.hasAttribute('data-aos')) node.setAttribute('data-aos', 'fade-up');
    });

    ['.fcard', '.gcard', '.pcard', '.faq-item', '.step-card'].forEach(function (sel) {
      qsa(sel).forEach(function (node, i) {
        if (node.hasAttribute('data-aos')) return;
        node.setAttribute('data-aos', 'fade-up');
        node.style.setProperty('--d', ((i % 3) * 80) + 'ms');
      });
    });
  }

  function refreshReveal() {
    if (!revealOn) return;
    decorate();
    if (window.AOS) window.AOS.refreshHard();
  }

  if (revealOn) {
    root.classList.add('aos-on');
    window.AOS.init({
      duration: 720,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: false
    });
  }

  /* ---------- animated counters ---------- */
  var CountUpCtor = (window.countUp && window.countUp.CountUp) || window.CountUp || null;

  function animateStats() {
    if (reduceMotion || !CountUpCtor) return;

    var nodes = qsa('#hero-stats b');
    if (!nodes.length) return;

    var start = function (node) {
      var end = parseInt(node.getAttribute('data-count') || node.textContent, 10);
      if (isNaN(end)) return;
      var c = new CountUpCtor(node, end, { duration: 1.5, useGrouping: false });
      if (!c.error) c.start();
    };

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(start);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        start(entry.target);
      });
    }, { threshold: 0.5 });

    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- animated banner marquee ---------- */
  function renderMarquee() {
    var ar = lang === 'ar';
    var track = el('promo-track');
    if (!track) return;

    var items = HIGHLIGHTS.map(function (h) {
      return '<span class="mq-item">' + esc(ar ? h.arT : h.enT) + '</span>' +
             '<span class="mq-dot" aria-hidden="true">•</span>';
    }).join('');

    track.innerHTML = '<span class="mq-copy">' + items + '</span>' +
                      '<span class="mq-copy" aria-hidden="true">' + items + '</span>';
  }

  /* ---------- language render ---------- */
  function renderDynamic() {
    var ar = lang === 'ar';
    var u = UI[lang];

    root.setAttribute('dir', ar ? 'rtl' : 'ltr');
    root.setAttribute('lang', lang);

    el('btn-lang').textContent = ar ? 'English' : 'العربية';

    el('nav-tag').textContent = u.navTag;
    el('nav-feat').textContent = u.navFeat;
    el('nav-tour').textContent = u.navTour;
    el('nav-how').textContent = u.navHow;
    el('nav-plans').textContent = u.navPlans;
    el('nav-guides').textContent = u.navGuides;
    el('nav-faq').textContent = u.navFaq;
    if (el('nav-dl')) el('nav-dl').textContent = u.navDl;

    el('hero-badge').textContent = u.heroBadge;
    el('hero-title').textContent = u.heroTitle;
    el('hero-sub').textContent = u.heroSub;
    if (el('hero-os')) el('hero-os').textContent = u.heroOs;
    if (el('hero-os-link')) el('hero-os-link').textContent = u.heroOsLink;
    el('hero-cta-tour').textContent = u.heroCtaTour;
    el('hero-cta-pdf').textContent = u.heroCtaPdf;
    el('hero-cta-pdf').setAttribute('href', ar ? 'downloads/Mok3com_TimeGuard_User_Guide_AR.pdf' : 'downloads/Mok3com_TimeGuard_User_Guide_EN.pdf');
    el('hero-img').src = (ar ? 'images/ar/' : 'images/en/') + '01_dashboard_analytics.png';

    el('promo-cta').textContent = u.heroCtaTour;

    el('hero-stats').innerHTML = u.stats.map(function (s) {
      return '<div><b data-count="' + esc(s[0]) + '">' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>';
    }).join('');

    el('feat-title').textContent = u.featTitle;
    el('feat-sub').textContent = u.featSub;
    el('tour-title').textContent = u.tourTitle;
    el('tour-sub').textContent = u.tourSub;
    el('f-all').textContent = u.fAll;
    el('f-daily').textContent = u.fDaily;
    el('f-prot').textContent = u.fProt;
    el('f-rem').textContent = u.fRem;
    el('how-title').textContent = u.howTitle;
    el('how-sub').textContent = u.howSub;
    el('plans-title').textContent = u.plansTitle;
    el('plans-sub').textContent = u.plansSub;
    el('guides-title').textContent = u.guidesTitle;
    el('guides-sub').textContent = u.guidesSub;
    el('dl-ar').textContent = u.dlAr;
    el('dl-en').textContent = u.dlEn;
    el('faq-title').textContent = u.faqTitle;
    el('foot-desc').textContent = u.footDesc;

    el('nav-contact').textContent = u.navContact;
    el('nav-legal').textContent = u.navLegal;
    el('foot-contact').textContent = u.footContact;
    el('foot-legal').textContent = u.footLegal;

    el('dlbar-tag').textContent = u.dlBarTag;
    el('dlbar-text').textContent = u.dlBarText;
    el('dlbar-btn-t').textContent = u.dlBarBtn;
    el('dlbar-close').setAttribute('aria-label', u.dlBarClose);

    el('dlb-title').textContent = u.dlbTitle;
    el('dlb-sub').textContent = u.dlbSub;
    el('dlb-cta-t').textContent = u.dlbCta;
    el('dlb-note').textContent = u.dlbNote;
    if (el('dlb-more')) el('dlb-more').textContent = u.dlbMore;

    el('contact-title').textContent = u.contactTitle;
    el('contact-sub').textContent = u.contactSub;
    el('contact-c1-t').textContent = u.contactC1T;
    el('contact-c1-d').textContent = u.contactC1D;
    el('contact-cta-t').textContent = u.contactCta;
    if (el('contact-email')) {
      el('contact-email').href = 'mailto:mok3com@mtguardpc.com?subject=' + encodeURIComponent(u.contactEmailSub);
    }
    el('contact-c2-t').textContent = u.contactC2T;
    el('contact-c2-d').textContent = u.contactC2D;
    el('contact-wa-t').textContent = u.contactWa;
    el('contact-c4-t').textContent = u.contactC4T;
    el('contact-c4-d').textContent = u.contactC4D;
    el('contact-tg-t').textContent = u.contactTg;
    el('contact-c3-t').textContent = u.contactC3T;
    el('contact-c3-d').textContent = u.contactC3D;
    el('contact-fb-t').textContent = u.contactFb;
    if (el('foot-fb')) el('foot-fb').textContent = u.footFb;

    document.title = u.metaTitle;
    setMeta('name', 'description', u.metaDesc);
    setMeta('property', 'og:title', u.metaTitle);
    setMeta('property', 'og:description', u.metaDesc);
    setMeta('name', 'twitter:title', u.metaTitle);
    setMeta('name', 'twitter:description', u.metaDesc);

    el('nav-toggle').setAttribute('aria-label', u.a11yMenu);
    el('lb-prev').setAttribute('aria-label', u.a11yPrev);
    el('lb-next').setAttribute('aria-label', u.a11yNext);

    el('highlights-grid').innerHTML = HIGHLIGHTS.map(function (h) {
      return '<div class="fcard">' +
        '<div class="ic">' + h.ic + '</div>' +
        '<h3>' + esc(ar ? h.arT : h.enT) + '</h3>' +
        '<p>' + esc(ar ? h.arD : h.enD) + '</p>' +
        '</div>';
    }).join('');

    el('steps-grid').innerHTML = STEPS.map(function (s) {
      return '<div class="fcard step-card">' +
        '<div class="ic">' + s.ic + '</div>' +
        '<h3>' + esc(ar ? s.arT : s.enT) + '</h3>' +
        '<p>' + esc(ar ? s.arD : s.enD) + '</p>' +
        '</div>';
    }).join('');

    el('plans-grid').innerHTML =
      '<div class="pcard">' +
        '<h3>🛡️ ' + esc(ar ? 'النسخة المحلية (تعمل بعد التجربة)' : 'Local Family Protection (Keeps Working After the Trial)') + '</h3>' +
        '<ul>' +
          '<li>✅ ' + esc(ar ? 'حدود الوقت اليومية والجدول الأسبوعي 7×24' : 'Daily limits & flexible 7×24 weekly schedule') + '</li>' +
          '<li>✅ ' + esc(ar ? 'حظر البرامج والألعاب وتحديد وقت لكل تطبيق' : 'Permanent app block & per-app daily minute caps') + '</li>' +
          '<li>✅ ' + esc(ar ? 'إضافة المتصفح وتتبّع الزيارات وتبويب التركيز' : 'Browser Extension, visit tracking & Focus Tab') + '</li>' +
          '<li>✅ ' + esc(ar ? 'مدير المهام الحي المحلي لإغلاق البرامج العاملة' : 'Local Live Task Manager to close running apps') + '</li>' +
          '<li>✅ ' + esc(ar ? 'وقفات الصلاة التلقائية والأذان والجزيرة العائمة' : 'Auto Prayer & Health breaks, Adhan & Island') + '</li>' +
        '</ul>' +
      '</div>' +
      '<div class="pcard pro">' +
        '<h3>⭐ ' + esc(ar ? 'نسخة Pro (تجربة كاملة 30 يوماً)' : 'Pro Edition (30-Day Full Trial)') + '</h3>' +
        '<ul>' +
          '<li>🚀 ' + esc(ar ? 'كل مميزات النسخة المحلية المذكورة' : 'Everything in the Local Edition') + '</li>' +
          '<li>📱 ' + esc(ar ? 'لوحة الويب السحابية وبوت تليجرام الكامل' : 'Cloud Web Dashboard & Parent Telegram Bot') + '</li>' +
          '<li>🖥️ ' + esc(ar ? 'ربط أجهزة العائلة والاتصال السريع (9 أرقام)' : 'Family Devices Sync & 9-Digit Quick Connect') + '</li>' +
          '<li>🎥 ' + esc(ar ? 'بث حي حتى 30FPS والتحكم بالماوس والكيبورد' : 'Smooth up to 30 FPS Live Stream & Remote Control') + '</li>' +
          '<li>🤖 ' + esc(ar ? 'المساعد الذكي AI ومدير المهام عن بُعد' : 'Smart Parental AI & Remote Live Task Manager') + '</li>' +
        '</ul>' +
      '</div>';

    renderMarquee();
    renderGallery();
    renderFaq();
    refreshReveal();
    animateStats();
  }

  /* ---------- tour gallery ---------- */
  function renderGallery() {
    var ar = lang === 'ar';
    var grid = el('gallery-grid');

    currentList = GALLERY.filter(function (item) {
      return activeCat === 'all' || item.cat === activeCat;
    });

    grid.innerHTML = currentList.map(function (item, i) {
      var src = (ar ? 'images/ar/' : 'images/en/') + item.file;
      var title = ar ? item.arT : item.enT;
      return '<article class="gcard" tabindex="0" role="button" aria-label="' + esc(title) + '" data-index="' + i + '">' +
        '<div class="gshot"><img src="' + src + '" alt="' + esc(title) + '" loading="lazy" width="1440" height="900" /></div>' +
        '<div class="gbody">' +
          '<div class="gwhere">📍 ' + esc(ar ? item.arW : item.enW) + '</div>' +
          '<h3>' + esc(title) + '</h3>' +
          '<p>' + esc(ar ? item.arD : item.enD) + '</p>' +
        '</div>' +
      '</article>';
    }).join('');

    qsa('.gcard', grid).forEach(function (card) {
      var open = function () { openLightbox(parseInt(card.getAttribute('data-index'), 10)); };
      card.addEventListener('click', open);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = el('lightbox');
  var lbImg = el('lb-img');
  var lastFocus = null;

  function paintLightbox() {
    var ar = lang === 'ar';
    var item = currentList[lbIndex];
    if (!item) return;

    lbImg.classList.remove('zoomed');
    lbImg.src = (ar ? 'images/ar/' : 'images/en/') + item.file;
    lbImg.alt = ar ? item.arT : item.enT;
    el('lb-where').textContent = '📍 ' + (ar ? item.arW : item.enW);
    el('lb-title').textContent = ar ? item.arT : item.enT;
    el('lb-desc').textContent = ar ? item.arD : item.enD;
    el('lb-count').textContent = (lbIndex + 1) + ' / ' + currentList.length;
  }

  function openLightbox(index) {
    if (!currentList.length) return;
    lastFocus = document.activeElement;
    lbIndex = Math.max(0, Math.min(currentList.length - 1, index || 0));
    paintLightbox();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    el('lb-close').focus();
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function stepLightbox(dir) {
    if (!currentList.length) return;
    lbIndex = (lbIndex + dir + currentList.length) % currentList.length;
    paintLightbox();
  }

  el('lb-close').addEventListener('click', closeLightbox);
  el('lb-prev').addEventListener('click', function () { stepLightbox(-1); });
  el('lb-next').addEventListener('click', function () { stepLightbox(1); });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  lbImg.addEventListener('click', function (e) {
    if (lbImg.classList.contains('zoomed')) {
      lbImg.classList.remove('zoomed');
      lbImg.style.transformOrigin = 'center center';
      return;
    }
    var rect = lbImg.getBoundingClientRect();
    var x = ((e.clientX - rect.left) / rect.width) * 100;
    var y = ((e.clientY - rect.top) / rect.height) * 100;
    lbImg.style.transformOrigin = x + '% ' + y + '%';
    lbImg.classList.add('zoomed');
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeNav();
      return;
    }
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(lang === 'ar' ? 1 : -1);
    if (e.key === 'ArrowRight') stepLightbox(lang === 'ar' ? -1 : 1);
  });

  /* ---------- FAQ ---------- */
  function renderFaq() {
    var ar = lang === 'ar';
    var box = el('faq-list');

    box.innerHTML = FAQS.map(function (f, idx) {
      return '<div class="faq-item' + (idx === 0 ? ' open' : '') + '">' +
        '<button type="button" class="faq-q"><span>' + esc(ar ? f.arQ : f.enQ) + '</span><span>▾</span></button>' +
        '<div class="faq-a">' + esc(ar ? f.arA : f.enA) + '</div>' +
      '</div>';
    }).join('');

    qsa('.faq-q', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.parentNode.classList.toggle('open');
      });
    });
  }

  /* ---------- controls ---------- */
  el('btn-lang').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { window.localStorage.setItem('tg-lang', lang); } catch (e) {}
    renderDynamic();
  });

  qsa('.ftab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCat = btn.getAttribute('data-cat');
      qsa('.ftab').forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderGallery();
      refreshReveal();
    });
  });


  /* ---------- meta tags follow the language ---------- */
  function setMeta(attr, key, value) {
    var node = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (node) node.setAttribute('content', value);
  }

  /* ---------- download bar ---------- */
  var dlbar = el('dlbar');
  var dlbarClose = el('dlbar-close');

  try {
    if (window.sessionStorage.getItem('tg-dlbar-off') === '1') {
      document.body.classList.add('dlbar-off');
    }
  } catch (e) {}

  dlbarClose.addEventListener('click', function () {
    document.body.classList.add('dlbar-off');
    try { window.sessionStorage.setItem('tg-dlbar-off', '1'); } catch (e) {}
  });

  /* ---------- ripple on buttons ---------- */
  if (!reduceMotion) {
    document.addEventListener('pointerdown', function (e) {
      var btn = e.target.closest ? e.target.closest('.btn, .dlbar-btn') : null;
      if (!btn) return;
      var r = btn.getBoundingClientRect();
      var size = Math.max(r.width, r.height);
      var span = document.createElement('span');
      span.className = 'ripple';
      span.style.width = span.style.height = size + 'px';
      span.style.left = (e.clientX - r.left - size / 2) + 'px';
      span.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(span);
      window.setTimeout(function () { if (span.parentNode) span.parentNode.removeChild(span); }, 640);
    });
  }

  /* ---------- pointer tilt on feature cards ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer && !reduceMotion) {
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest ? e.target.closest('.fcard') : null;
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width;
      var py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ty', ((px - 0.5) * 7).toFixed(2) + 'deg');
      card.style.setProperty('--tx', ((0.5 - py) * 6).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      var card = e.target.closest ? e.target.closest('.fcard') : null;
      if (!card) return;
      card.style.setProperty('--tx', '0deg');
      card.style.setProperty('--ty', '0deg');
    }, { passive: true });
  }

  /* ---------- hero parallax ---------- */
  if (!reduceMotion) {
    var heroShot = document.querySelector('.hero-visual .shot');
    var heroPar = function () {
      if (!heroShot) return;
      var y = window.pageYOffset || 0;
      if (y > 900) return;
      heroShot.style.setProperty('--par', Math.min(28, y * 0.045).toFixed(1) + 'px');
    };
    window.addEventListener('scroll', heroPar, { passive: true });
    heroPar();
  }

  /* ---------- pending placeholders (contact channel / Facebook page) ---------- */
  var phLinks = document.querySelectorAll('a[data-placeholder]');
  for (var pi = 0; pi < phLinks.length; pi++) {
    phLinks[pi].setAttribute('aria-disabled', 'true');
    phLinks[pi].addEventListener('click', function (e) { e.preventDefault(); });
  }

  /* ---------- go ---------- */
  renderDynamic();
  onScroll();
})();
