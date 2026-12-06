/* ENCO social templates renderer: draws every template on a canvas at full size. */
(function () {
const C = { blue: '#12557B', green: '#A4CA62', chill: '#12828E', white: '#F2F3EE', ronchi: '#EBB34D' };
const FMT = {
  post: { w: 1080, h: 1350, name: 'بوست 4:5', hint: 'إنستغرام وفيسبوك' },
  square: { w: 1080, h: 1080, name: 'مربع 1:1', hint: 'لينكدإن وفيسبوك وإكس' },
  story: { w: 1080, h: 1920, name: 'ستوري 9:16', hint: 'ستوري وريلز وتيك توك وسناب' },
  wide: { w: 1920, h: 1080, name: 'أفقي 16:9', hint: 'لينكدإن ويوتيوب وغلاف فيسبوك' }
};
const ICONS = {"whatsapp": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "instagram": "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z", "tiktok": "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z", "facebook": "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", "linkedin": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"};
const HANDLES = [['whatsapp', '+966 56 092 0980'], ['instagram', '@enco.sa_'], ['tiktok', '@enco.sa'], ['facebook', '@enco.sa_'], ['linkedin', 'Energy & Control Co.']];
const ADDR = 'King Fahad Ibn Abdulaziz Rd, Khobar, Saudi Arabia';
const MAIL = 'info@enco.com.sa';
const AR_NAME = 'إنيرجي أند كنترول';

const LAYOUTS = {
  title: { name: 'عنوان ونص', d: { title: 'أنظمة الطاقة الشمسية', sub: 'حلول متكاملة للأفراد والمنشآت', body: 'نوفر مكونات وأنظمة الطاقة الشمسية الكهروضوئية بما يتناسب مع متطلبات الاستخدام، مع خدمات التركيب والدعم الفني.' },
    de: { title: 'Solar Energy Systems', sub: 'Integrated solutions for homes and businesses', body: 'We supply photovoltaic components and systems matched to each use, with installation and technical support.' } },
  list: { name: 'قائمة', d: { title: 'مجالات عملنا', sub: 'نعمل في ثلاثة مجالات رئيسية:', items: 'شحن المركبات الكهربائية\nأنظمة الطاقة الشمسية\nأنظمة التحكم والأتمتة' },
    de: { title: 'Our Fields', sub: 'We work in three main areas:', items: 'EV Charging\nSolar Energy Systems\nControl & Automation' } },
  photo: { name: 'صورة وعنوان', d: { title: 'شحن المركبات الكهربائية', body: 'توريد وتركيب شواحن المركبات الكهربائية للمنازل والمنشآت.' },
    de: { title: 'EV Charging', body: 'Supply and installation of EV chargers for homes and businesses.' } },
  service: { name: 'خدمة بصورة ونقاط', d: { title: 'أنظمة التحكم والأتمتة', items: 'توريد لوحات وأنظمة التحكم\nالتركيب والتشغيل\nالدعم الفني', cta: '' },
    de: { title: 'Control & Automation', items: 'Control panels and systems supply\nInstallation and commissioning\nTechnical support', cta: '' } },
  tip: { name: 'نصيحة', d: { tag: 'نصيحة', num: '1', title: 'نظّف الألواح الشمسية بانتظام', body: 'الغبار يقلل كمية الضوء التي تصل إلى الألواح. نظّفها بالماء وقطعة قماش ناعمة في الصباح الباكر أو المساء.' },
    de: { tag: 'Tip', num: '1', title: 'Clean your solar panels regularly', body: 'Dust reduces the light reaching the panels. Clean them with water and a soft cloth early in the morning or in the evening.' } },
  announce: { name: 'إعلان', d: { tag: 'تواصل معنا', title: 'نسعد بخدمتكم', body: 'لطلب عرض سعر أو استشارة فنية، راسلونا عبر واتساب وسيتواصل معكم فريقنا.', cta: '+966 56 092 0980' },
    de: { tag: 'Contact us', title: 'Happy to serve you', body: 'For a quote or a technical consultation, message us on WhatsApp and our team will get back to you.', cta: '+966 56 092 0980' } },
  carousel: { name: 'كاروسيل', d: { title: 'كيف تختار نظام الطاقة الشمسية المناسب؟', sub: 'دليل سريع في ٤ خطوات', cta: 'تواصل معنا',
      slides: 'حدّد استهلاكك\nراجع فواتير الكهرباء لتعرف متوسط استهلاكك الشهري.\n\nاختر نوع النظام\nمتصل بالشبكة أو معزول أو هجين، حسب احتياجك.\n\nقيّم المساحة المتاحة\nمساحة السطح واتجاهه والظل حوله تحدد عدد الألواح الممكن تركيبها.\n\nاستشر مختصًا\nفريقنا يساعدك في الدراسة والتصميم والتركيب.' },
    de: { title: 'How to choose the right solar system', sub: 'A quick guide in 4 steps', cta: 'Contact us',
      slides: 'Know your consumption\nCheck your electricity bills to find your average monthly use.\n\nPick the system type\nOn-grid, off-grid or hybrid, depending on your needs.\n\nCheck the available space\nRoof area, orientation and shade decide how many panels fit.\n\nAsk a specialist\nOur team helps with the study, design and installation.' } },
  greeting: { name: 'تهنئة', d: { title: 'كل عام وأنتم بخير', sub: 'من أسرة إنيرجي أند كنترول' }, de: { title: 'Season’s Greetings', sub: 'From the Energy & Control Co. family' } },
  dua: { name: 'دعاء', d: { title: 'رمضان كريم', body: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ العَفْوَ فَاعْفُ عَنِّي', sub: 'رواه الترمذي' }, de: { title: 'Ramadan Kareem', body: 'O Allah, You are forgiving and love forgiveness, so forgive me', sub: 'Tirmidhi' } },
  project: { name: 'مشروع منفّذ', d: { tag: 'مشروع منفّذ', title: 'اسم المشروع', sub: 'الموقع · نوع النظام', body: '' }, de: { tag: 'Completed project', title: 'Project name', sub: 'Location · System type', body: '' } },
  job: { name: 'إعلان وظيفة', d: { tag: 'نوظّف', title: 'المسمى الوظيفي', sub: 'المدينة · دوام كامل', items: 'المتطلب الأول\nالمتطلب الثاني\nالمتطلب الثالث', cta: 'أرسل سيرتك: info@enco.com.sa' },
    de: { tag: "We're hiring", title: 'Job title', sub: 'City · Full time', items: 'First requirement\nSecond requirement\nThird requirement', cta: 'Send your CV: info@enco.com.sa' } },
  event: { name: 'معرض أو فعالية', d: { tag: 'زورونا', title: 'اسم المعرض', body: 'نسعد بزيارتكم والتعرف على حلولنا', items: 'التاريخ: ١٢ - ١٤ مارس\nالمكان: اسم المكان والمدينة\nالجناح: رقم الجناح', cta: '' },
    de: { tag: 'Visit us', title: 'Exhibition name', body: 'We look forward to meeting you', items: 'Date: 12 - 14 March\nVenue: Venue name, city\nBooth: Booth number', cta: '' } },
  product: { name: 'بطاقة منتج', d: { tag: '', title: 'اسم المنتج', body: '', items: 'القدرة: القيمة\nالنوع: القيمة\nالضمان: القيمة', cta: '+966 56 092 0980' },
    de: { tag: '', title: 'Product name', body: '', items: 'Power: value\nType: value\nWarranty: value', cta: '+966 56 092 0980' } },
  faq: { name: 'أسئلة شائعة', d: { title: 'أسئلة شائعة', slides: 'هل تقدمون خدمة التركيب؟\nنعم، نوفر التوريد والتركيب والدعم الفني.\n\nكيف أطلب عرض سعر؟\nراسلنا عبر واتساب وسيتواصل معك فريقنا.\n\nهل تخدمون المنشآت والأفراد؟\nنعم، نقدم حلولنا للأفراد والمنشآت.' },
    de: { title: 'FAQ', slides: 'Do you offer installation?\nYes, we supply, install and provide technical support.\n\nHow do I request a quote?\nMessage us on WhatsApp and our team will contact you.\n\nDo you serve homes and businesses?\nYes, our solutions are for both.' } },
  highlight: { name: 'غلاف هايلايت', d: { title: 'تواصل', icon: 'chat' }, de: { title: 'Contact', icon: 'chat' } }
};
const BLANK = { tag: '', title: '', sub: '', body: '', items: '', cta: '', num: '', slides: '', icon: 'bolt' };
function defaults(l, t, lang) {
  const L = LAYOUTS[l], th = TH[t] || {}, en = lang === 'en';
  const d = Object.assign({}, BLANK, en ? L.de : L.d);
  if (l === 'greeting' && th.g) Object.assign(d, en ? th.ge : th.g);
  if (l === 'dua' && th.g && !en) { const du = (DUAS[t] || [])[0]; d.title = th.g.title; if (du) { d.body = du.d; d.sub = du.s; } }
  if (l === 'dua' && th.ge && en) d.title = th.ge.title;
  return d;
}

const TH = {
  blue: { name: 'الأزرق الأساسي', dark: 1, ink: C.white, soft: 'rgba(242,243,238,.84)', acc: C.green, line: 'rgba(242,243,238,.24)', onAcc: C.blue, tf: 'Rubik', tw: 500, sw: [C.blue, C.chill, C.green], bg: bgBlue },
  light: { name: 'الفاتح', dark: 0, ink: C.blue, soft: 'rgba(18,85,123,.86)', acc: C.chill, line: 'rgba(18,85,123,.2)', onAcc: C.white, tf: 'Rubik', tw: 500, sw: [C.white, C.green, C.blue], bg: bgLight },
  ramadan: { occ: 1, name: 'رمضان', dark: 1, ink: '#F6EFD9', soft: 'rgba(246,239,217,.82)', acc: '#E3B85C', line: 'rgba(227,184,92,.32)', onAcc: '#0B2240', tf: 'Aref Ruqaa', tw: 700, sw: ['#0B2240', '#12557B', '#E3B85C'], bg: bgRamadan,
    g: { title: 'رمضان كريم', sub: 'أعاده الله علينا وعليكم بالخير واليُمن والبركات' }, ge: { title: 'Ramadan Kareem', sub: 'Wishing you a blessed month of peace and goodness' } },
  fitr: { occ: 1, name: 'عيد الفطر', dark: 1, ink: '#F7F3E6', soft: 'rgba(247,243,230,.85)', acc: '#E8C46A', line: 'rgba(232,196,106,.3)', onAcc: C.blue, tf: 'Aref Ruqaa', tw: 700, sw: [C.chill, C.blue, '#E8C46A'], bg: bgFitr,
    g: { title: 'عيد فطر مبارك', sub: 'تقبّل الله منا ومنكم، وكل عام وأنتم بخير' }, ge: { title: 'Eid Mubarak', sub: 'Wishing you and your family a joyful Eid Al-Fitr' } },
  adha: { occ: 1, name: 'عيد الأضحى', dark: 0, ink: C.blue, soft: 'rgba(18,85,123,.85)', acc: '#B8862F', line: 'rgba(184,134,47,.3)', onAcc: '#FFF9EC', tf: 'Aref Ruqaa', tw: 700, sw: ['#F6F0E1', '#C99A3B', C.blue], bg: bgAdha,
    g: { title: 'عيد أضحى مبارك', sub: 'تقبّل الله منا ومنكم صالح الأعمال، وكل عام وأنتم بخير' }, ge: { title: 'Eid Al-Adha Mubarak', sub: 'Wishing you and your loved ones a blessed Eid' } },
  national: { occ: 1, name: 'اليوم الوطني', dark: 1, ink: '#F4F1E6', soft: 'rgba(244,241,230,.86)', acc: '#D6B25E', line: 'rgba(214,178,94,.32)', onAcc: '#063A27', tf: 'Reem Kufi', tw: 700, sw: ['#0B5A3C', '#063A27', '#D6B25E'], bg: bgNational,
    g: { title: 'اليوم الوطني السعودي', sub: 'دام عزّك يا وطن', tag: '٢٣ سبتمبر' }, ge: { title: 'Saudi National Day', sub: 'Proud of our nation, today and every day', tag: '23 September' } },
  founding: { occ: 1, name: 'يوم التأسيس', dark: 0, ink: '#5A3420', soft: 'rgba(90,52,32,.86)', acc: '#9E3B2B', line: 'rgba(90,52,32,.24)', onAcc: '#F6EDDC', tf: 'Reem Kufi', tw: 700, sw: ['#F2E7D3', '#9E3B2B', '#C79A45'], bg: bgFounding,
    g: { title: 'يوم التأسيس', sub: 'نعتز بذكرى تأسيس الدولة السعودية ١٧٢٧م', tag: '٢٢ فبراير' }, ge: { title: 'Founding Day', sub: 'Celebrating the founding of the Saudi state in 1727', tag: '22 February' } },
  flag: { occ: 1, name: 'يوم العلم', dark: 0, ink: '#0B5E37', soft: 'rgba(11,94,55,.86)', acc: '#0B6B3A', line: 'rgba(11,94,55,.22)', onAcc: '#F4F6F1', tf: 'Reem Kufi', tw: 700, sw: ['#F4F6F1', '#0B6B3A', C.blue], bg: bgFlag,
    g: { title: 'يوم العلم', sub: 'نعتز برايتنا الخضراء شامخةً في كل يوم', tag: '١١ مارس' }, ge: { title: 'Saudi Flag Day', sub: 'Proud of our green flag, high every day', tag: '11 March' } }
};


function commBg(c1, c2, glow, light) { return (x, W, H) => { lin(x, W, H, c1, c2, 1); radial(x, W * .85, H * .12, W * .7, glow); radial(x, W * .1, H * .9, W * .5, light ? 'rgba(18,130,142,.12)' : 'rgba(164,202,98,.14)'); pulse(x, W / 2, 30, W * 1.1, 14, { dark: !light, acc: C.green }); }; }
const CM = (name, icon, c1, c2, glow, light, ink, acc, g, ge, onAcc) => ({ occ: 1, comm: 1, name, icon, dark: light ? 0 : 1, ink, soft: light ? 'rgba(18,85,123,.86)'.replace('18,85,123', hexRGB(ink).join(',')) : 'rgba(242,243,238,.86)', acc, line: light ? 'rgba(18,85,123,.2)' : 'rgba(242,243,238,.24)', onAcc: onAcc || (light ? '#fff' : C.blue), tf: 'Rubik', tw: 600, sw: [c1, c2, acc], bg: commBg(c1, c2, glow, light), g, ge });
Object.assign(TH, {
  employee: CM('يوم الموظف', 'people', '#0F4A6C', C.chill, 'rgba(164,202,98,.32)', 0, C.white, C.green, { tag: 'يوم الموظف', title: 'شكرًا لفريقنا', sub: 'جهودكم وراء كل إنجاز، ونفخر بكل واحد منكم' }, { tag: 'Employee Appreciation Day', title: 'Thank you, team', sub: 'Your effort is behind every achievement' }),
  boss: CM('يوم المدير', 'medal', '#0B2F4A', C.blue, 'rgba(235,179,77,.26)', 0, C.white, C.ronchi, { tag: 'يوم المدير · ١٦ أكتوبر', title: 'شكرًا لقيادتكم', sub: 'نقدّر رؤيتكم ودعمكم المستمر للفريق' }, { tag: "Boss's Day · 16 October", title: 'Thank you for leading us', sub: 'We value your vision and constant support' }),
  pink: CM('أكتوبر الوردي', 'ribbon', '#FBEAF0', '#F3D0DD', 'rgba(214,63,122,.18)', 1, '#7E2148', '#D63F7A', { tag: 'أكتوبر الوردي', title: 'الكشف المبكر يصنع الفرق', sub: 'ندعم حملة التوعية بسرطان الثدي' }, { tag: 'Pink October', title: 'Early detection makes a difference', sub: 'We support breast cancer awareness' }),
  earth: CM('يوم الأرض', 'globe', '#0E5B57', C.blue, 'rgba(164,202,98,.34)', 0, C.white, C.green, { tag: '٢٢ أبريل', title: 'يوم الأرض', sub: 'طاقة أنظف لكوكب أجمل' }, { tag: '22 April', title: 'Earth Day', sub: 'Cleaner energy for a better planet' }),
  earthhour: CM('ساعة الأرض', 'bulb', '#06131F', '#10283D', 'rgba(235,179,77,.18)', 0, C.white, C.ronchi, { tag: 'آخر سبت من مارس', title: 'ساعة الأرض', sub: 'أطفئ الأنوار غير الضرورية لساعة، وتذكّر قيمة كل كيلوواط' }, { tag: 'Last Saturday of March', title: 'Earth Hour', sub: 'Switch off non-essential lights for one hour' }),
  cleanenergy: CM('يوم الطاقة النظيفة', 'turbine', '#F2F3EE', '#E3EFD6', 'rgba(164,202,98,.4)', 1, C.blue, C.chill, { tag: '٢٦ يناير', title: 'اليوم الدولي للطاقة النظيفة', sub: 'نعمل على حلول طاقة أنظف وأكثر كفاءة' }, { tag: '26 January', title: 'International Day of Clean Energy', sub: 'Working on cleaner, more efficient energy solutions' }),
  environment: CM('يوم البيئة', 'leaf', '#EEF5E4', '#DCEBC6', 'rgba(18,130,142,.2)', 1, '#1F4F2E', '#4E8A2E', { tag: '٥ يونيو', title: 'اليوم العالمي للبيئة', sub: 'بيئة نظيفة مسؤوليتنا جميعًا' }, { tag: '5 June', title: 'World Environment Day', sub: 'A clean environment is everyone’s responsibility' }),
  evday: CM('يوم المركبات الكهربائية', 'ev', C.chill, '#0F4A6C', 'rgba(164,202,98,.34)', 0, C.white, C.green, { tag: '٩ سبتمبر', title: 'اليوم العالمي للمركبات الكهربائية', sub: 'نحو تنقّل أنظف وشحن أذكى' }, { tag: '9 September', title: 'World EV Day', sub: 'Towards cleaner mobility and smarter charging' }),
  safety: CM('يوم السلامة المهنية', 'helmet', '#12233A', '#1C3B57', 'rgba(235,179,77,.25)', 0, C.white, C.ronchi, { tag: '٢٨ أبريل', title: 'اليوم العالمي للسلامة والصحة في العمل', sub: 'السلامة أولًا في كل موقع عمل' }, { tag: '28 April', title: 'World Day for Safety and Health at Work', sub: 'Safety first, on every site' }),
  engineer: CM('يوم الهندسة', 'gear', C.blue, '#0B3550', 'rgba(18,130,142,.4)', 0, C.white, C.green, { tag: '٤ مارس', title: 'اليوم العالمي للهندسة', sub: 'تحية لكل مهندس يبني المستقبل' }, { tag: '4 March', title: 'World Engineering Day', sub: 'Saluting every engineer building the future' }),
  sunday: CM('يوم الشمس', 'sun', '#FFF6E2', '#F7E6BF', 'rgba(235,179,77,.4)', 1, C.blue, '#C9861E', { tag: '٣ مايو', title: 'يوم الشمس العالمي', sub: 'مصدر طاقة نظيف يشرق كل يوم' }, { tag: '3 May', title: 'International Sun Day', sub: 'A clean energy source that rises every day' })
});


const DUAS = {
  ramadan: [
    { t: 'دعاء رؤية الهلال', d: 'اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالإِيمَانِ، وَالسَّلَامَةِ وَالإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ', s: 'رواه الترمذي' },
    { t: 'دعاء الإفطار', d: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ العُرُوقُ، وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ', s: 'رواه أبو داود' },
    { t: 'دعاء ليلة القدر', d: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ العَفْوَ فَاعْفُ عَنِّي', s: 'رواه الترمذي' },
    { t: 'آية', d: 'شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ', s: 'سورة البقرة: ١٨٥' }
  ],
  arafah: [
    { t: 'خير الدعاء', d: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ المُلْكُ وَلَهُ الحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', s: 'رواه الترمذي' },
    { t: 'دعاء من القرآن', d: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', s: 'سورة البقرة: ٢٠١' },
    { t: 'التكبير', d: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، وَلِلَّهِ الحَمْدُ', s: 'تكبير العشر من ذي الحجة' }
  ]
  ,
  fitr: [
    { t: 'تهنئة العيد', d: 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ', s: 'من تهنئة الصحابة رضي الله عنهم' },
    { t: 'التكبير', d: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، وَلِلَّهِ الحَمْدُ', s: 'تكبير العيد' }
  ],
  adha: [
    { t: 'تهنئة العيد', d: 'تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ', s: 'من تهنئة الصحابة رضي الله عنهم' },
    { t: 'آية', d: 'لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ', s: 'سورة الحج: ٣٧' },
    { t: 'التكبير', d: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ، وَلِلَّهِ الحَمْدُ', s: 'تكبير العيد وأيام التشريق' }
  ],
  hijri: [
    { t: 'دعاء رؤية الهلال', d: 'اللَّهُمَّ أَهْلِلْهُ عَلَيْنَا بِالْيُمْنِ وَالإِيمَانِ، وَالسَّلَامَةِ وَالإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ', s: 'رواه الترمذي' }
  ]
};
function hills(x, W, H, cols) { cols.forEach((c, i) => { x.fillStyle = c; x.beginPath(); const b = H * (.82 + i * .05); x.moveTo(0, H); x.lineTo(0, b); for (let X = 0; X <= W; X += 30) x.lineTo(X, b - Math.sin((X / W) * Math.PI * (1.4 + i * .5) + i) * H * (.05 - i * .012) - (i === 0 && Math.abs(X - W * .62) < W * .18 ? (1 - Math.abs(X - W * .62) / (W * .18)) * H * .07 : 0)); x.lineTo(W, H); x.closePath(); x.fill(); }); }
function bgArafah(x, W, H) { lin(x, W, H, '#FBF1DD', '#EBCB93'); radial(x, W * .5, H * .62, W * .55, 'rgba(255,220,150,.55)'); pattern8(x, W, H, 160, '#8A5A1E', .05); hills(x, W, H, ['rgba(176,128,70,.22)', 'rgba(150,104,52,.26)', 'rgba(120,80,38,.3)']); }
function minaret(x, cx, w, top, base) { x.beginPath(); x.rect(cx - w / 2, top + w * 1.6, w, base - top - w * 1.6); x.moveTo(cx - w * .75, top + w * 1.6); x.lineTo(cx, top); x.lineTo(cx + w * .75, top + w * 1.6); x.closePath(); x.fill(); x.fillRect(cx - w * .95, top + (base - top) * .38, w * 1.9, w * .35); x.beginPath(); x.arc(cx, top - w * .5, w * .32, 0, 7); x.fill(); }
function mosque(x, W, H, col, k, by) { x.save(); x.fillStyle = col; const cx = W * .5, r = W * .17 * k, b = by;
  x.beginPath(); x.moveTo(cx - r, b); x.bezierCurveTo(cx - r, b - r * 1.25, cx - r * .22, b - r * 1.15, cx, b - r * 1.7); x.bezierCurveTo(cx + r * .22, b - r * 1.15, cx + r, b - r * 1.25, cx + r, b); x.closePath(); x.fill();
  x.fillRect(cx - r * 1.45, b - r * .38, r * 2.9, H - b + r * .38); x.fillRect(cx - r * .03, b - r * 2.15, r * .06, r * .5); x.beginPath(); x.arc(cx, b - r * 2.2, r * .07, 0, 7); x.fill();
  for (const sg of [-1, 1]) { minaret(x, cx + sg * r * 2.05, r * .2, b - r * 2.5, b + r * .2); x.fillRect(cx + sg * r * 1.45 - (sg > 0 ? 0 : r * .35), b - r * .1, r * .35, r * .3); }
  x.restore(); }
function bgJumuah(x, W, H) { lin(x, W, H, '#F7FAF3', '#D3E8DC'); radial(x, W * .5, H * .16, W * .75, 'rgba(255,240,190,.75)'); pattern8(x, W, H, 150, '#0F6F7A', .045);
  x.save(); x.globalAlpha = .5; x.strokeStyle = '#E3B85C'; x.lineWidth = 2; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(W * .5, -40); x.lineTo(W * .5 + i * W * .28, H * .62); x.stroke(); } x.restore();
  mosque(x, W, H, 'rgba(15,111,122,.10)', .78, H * .83); mosque(x, W, H, 'rgba(15,111,122,.13)', 1, H * .915); }
function bgHijri(x, W, H) { lin(x, W, H, '#0A2A33', '#0F4A55'); radial(x, W * .5, H * .3, W * .6, 'rgba(164,202,98,.16)'); pattern8(x, W, H, 150, '#D8C27A', .06); dots(x, W, H, 110, '#F2EBD3', 21, H * .65); const s = Math.min(W, H) / 1080; crescent(x, W * .82, H * .16 + (H > W ? 80 : 0), 52 * s, '#E9D48E'); }

Object.assign(TH, {
  arafah: { occ: 1, rel: 1, name: 'يوم عرفة', dark: 0, ink: '#4A3115', soft: 'rgba(74,49,21,.86)', acc: '#8A5A1E', line: 'rgba(74,49,21,.24)', onAcc: '#FBF1DD', tf: 'Aref Ruqaa', tw: 700, sw: ['#FBF1DD', '#EBCB93', '#8A5A1E'], bg: bgArafah,
    g: { title: 'يوم عرفة', sub: 'خير الدعاء دعاء يوم عرفة، تقبّل الله منا ومنكم صالح الأعمال' }, ge: { title: 'Day of Arafah', sub: 'May Allah accept our good deeds and yours' } },
  hijri: { occ: 1, rel: 1, name: 'العام الهجري', dark: 1, ink: '#F2EBD3', soft: 'rgba(242,235,211,.86)', acc: '#E0C978', line: 'rgba(224,201,120,.3)', onAcc: '#0A2A33', tf: 'Aref Ruqaa', tw: 700, sw: ['#0A2A33', '#0F4A55', '#E0C978'], bg: bgHijri,
    g: { title: 'عام هجري سعيد', sub: 'كل عام وأنتم بخير بمناسبة العام الهجري الجديد' }, ge: { title: 'Happy Hijri New Year', sub: 'Wishing you a blessed new Hijri year' } }
});
TH.jumuah = { occ: 1, rel: 1, name: 'يوم الجمعة', dark: 0, ink: '#0B4A55', soft: 'rgba(11,74,85,.86)', acc: '#0F6F7A', line: 'rgba(11,74,85,.22)', onAcc: '#FFFFFF', tf: 'Aref Ruqaa', tw: 700, sw: ['#F7FAF3', '#D3E8DC', '#0F6F7A'], bg: bgJumuah,
  g: { title: 'جمعة مباركة', sub: 'أسأل الله أن يجعله يوم خير وبركة عليكم، وأن يتقبل منا ومنكم صالح الأعمال' }, ge: { title: 'Blessed Friday', sub: 'Wishing you a Jumu\'ah full of peace, goodness and blessings' } };
DUAS.jumuah = [
  { t: 'الصلاة على النبي', d: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', s: 'يُستحب الإكثار منها يوم الجمعة' },
  { t: 'دعاء من القرآن', d: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', s: 'سورة البقرة: ٢٠١' },
  { t: 'شرح الصدر', d: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', s: 'سورة طه: ٢٥-٢٦' },
  { t: 'الإعانة على العبادة', d: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ', s: 'رواه أبو داود والنسائي' }
];
['ramadan', 'fitr', 'adha'].forEach(k => TH[k].rel = 1);

function bgNewYear(x, W, H) {
  lin(x, W, H, '#0B2A44', C.blue, 1); radial(x, W * .5, H * .4, W * .7, 'rgba(18,130,142,.35)');
  const r = rnd(33), cols = [C.green, C.ronchi, C.white, C.chill], s = Math.min(W, H) / 1080;
  [[.16, .14, 110], [.84, .12, 140], [.93, .66, 70], [.07, .7, 64]].forEach(([fx, fy, R], k) => { const cx = W * fx, cy = H * fy; for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9 + k, d0 = R * s * .3, d1 = R * s * (.75 + r() * .3); x.strokeStyle = cols[(i + k) % 4]; x.globalAlpha = .55; x.lineWidth = 5 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + Math.cos(a) * d0, cy + Math.sin(a) * d0); x.lineTo(cx + Math.cos(a) * d1, cy + Math.sin(a) * d1); x.stroke(); x.globalAlpha = .9; x.fillStyle = cols[(i + k) % 4]; x.beginPath(); x.arc(cx + Math.cos(a) * (d1 + 12 * s), cy + Math.sin(a) * (d1 + 12 * s), 4 * s, 0, 7); x.fill(); } });
  x.globalAlpha = 1; dots(x, W, H, 90, C.white, 5, H * .7); pulse(x, W / 2, 30, W * 1.1, 14, { dark: 1, acc: C.green });
}
Object.assign(TH, { newyear: { occ: 1, comm: 1, big: 1, name: 'السنة الميلادية', dark: 1, ink: C.white, soft: 'rgba(242,243,238,.86)', acc: C.green, line: 'rgba(242,243,238,.24)', onAcc: C.blue, tf: 'Rubik', tw: 600, sw: ['#0B2A44', C.blue, C.green], bg: bgNewYear,
  g: { tag: 'عام ميلادي سعيد', title: '2027', sub: 'نتمنى لكم عامًا مليئًا بالإنجاز والنجاح' }, ge: { tag: 'Happy New Year', title: '2027', sub: 'Wishing you a year full of achievement and success' } } });

const FONTS = {
  title: [['', 'خط المناسبة'], ['Aref Ruqaa', 'رقعة'], ['Reem Kufi', 'كوفي'], ['Amiri', 'نسخ (أميري)'], ['Rubik', 'خط الهوية']],
  dua: [['Amiri', 'أميري'], ['Noto Naskh Arabic', 'نوتو نسخ'], ['Scheherazade New', 'شهرزاد'], ['Rubik', 'خط الهوية']]
};
const FW = { 'Aref Ruqaa': 700, 'Reem Kufi': 700, Amiri: 400, Rubik: 600, 'Noto Naskh Arabic': 500, 'Scheherazade New': 400 };
const assets = { logoDark: null, logoLight: null };
let loaded = null;
function loadImg(src) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }); }
function load(base) {
  if (loaded) return loaded;
  base = base || '';
  const fonts = [['Rubik', 'fonts/Rubik.ttf', '300 900'], ['Nunito', 'fonts/Nunito.ttf', '200 1000'], ['Aref Ruqaa', 'fonts/ArefRuqaa.ttf', '700'], ['Reem Kufi', 'fonts/ReemKufi.ttf', '400 700'], ['Amiri', 'fonts/Amiri.ttf', '400'], ['Noto Naskh Arabic', 'fonts/NotoNaskh.ttf', '400 700'], ['Scheherazade New', 'fonts/Scheherazade.ttf', '400']];
  const EM = window.ENCO_EMBED, src = u => EM ? EM[u] : base + u;
  loaded = Promise.all([
    ...fonts.filter(([f, u]) => !EM || EM[u]).map(([f, u, w]) => new FontFace(f, `url(${src(u)})`, { weight: w }).load().then(ff => document.fonts.add(ff)).catch(() => {})),
    loadImg(src('img/logo-en-reverse.png')).then(i => assets.logoDark = i),
    loadImg(src('img/logo-en-primary.png')).then(i => assets.logoLight = i)
  ]);
  return loaded;
}

/* helpers */
function hexRGB(h) { h = String(h || '#000').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgba(h, a) { const [r, g, b] = hexRGB(h); return `rgba(${r},${g},${b},${a})`; }
function lum(h) { const [r, g, b] = hexRGB(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
const isAr = s => /[؀-ۿ]/.test(s);
function rnd(seed) { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function setFont(x, fam, wt, sz) { x.font = `${wt} ${sz}px "${fam}", "Rubik", "Nunito", sans-serif`; }
function wrap(x, text, maxW) {
  const out = [];
  for (const para of String(text).split('\n')) {
    const words = para.split(/\s+/).filter(Boolean); let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }
    if (cur) out.push(cur);
  }
  return out;
}
function rr(x, X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); }
function radial(x, cx, cy, r, col) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); x.fillStyle = g; x.fillRect(0, 0, x.canvas.width, x.canvas.height); }
function lin(x, W, H, a, b, ang) { const g = ang ? x.createLinearGradient(0, 0, W, H) : x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H); }

/* text block: auto-shrinks until it fits maxLines */
function tb(x, o) {
  const latin = !isAr(o.text);
  const fam = latin && (o.fam === 'Rubik' || o.fam === 'Aref Ruqaa' || o.fam === 'Reem Kufi') ? 'Nunito' : o.fam;
  let size = o.size, ls;
  for (;;) { setFont(x, fam, o.wt, size); ls = wrap(x, o.text, o.maxW); if (ls.length <= o.maxLines || size <= o.min) break; size -= 4; }
  const lh = size * (o.lh || 1.45);
  return { h: ls.length * lh, draw(cx, y) {
    setFont(x, fam, o.wt, size); x.fillStyle = o.color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = latin ? 'ltr' : 'rtl';
    ls.forEach((l, i) => x.fillText(l, cx, y + lh * i + lh / 2));
  } };
}

/* brand pulse bar: rounded dots and bars */
function pulse(x, cx, y, maxW, h, th) {
  const cols = th.dark ? [th.acc, 'rgba(242,243,238,.85)', C.chill, th.acc, C.ronchi, 'rgba(242,243,238,.5)'] : [C.blue, th.acc, C.green, C.blue, C.ronchi, C.chill];
  const r = rnd(7), pieces = []; let w = 0;
  while (w < maxW) { const len = r() < .45 ? h : h * (1.6 + Math.floor(r() * 3) * .9); pieces.push(len); w += len + h * .55; }
  w -= h * .55; let X = cx - w / 2;
  pieces.forEach((len, i) => { x.fillStyle = cols[(i * 5 + (len > h ? 1 : 0)) % cols.length]; x.globalAlpha = .55 + .45 * Math.sin(i * .7) ** 2; rr(x, X, y, len, h, h / 2); x.fill(); X += len + h * .55; });
  x.globalAlpha = 1;
}

/* social footer */
function glyph(x, name, cx, cy, s, col) { x.save(); x.translate(cx - s / 2, cy - s / 2); x.scale(s / 24, s / 24); x.fillStyle = col; x.fill(new Path2D(ICONS[name])); x.restore(); }
function pin(x, cx, cy, s, col) { x.fillStyle = col; x.beginPath(); x.arc(cx, cy - s * .15, s * .32, Math.PI, 0); x.lineTo(cx, cy + s * .5); x.closePath(); x.fill(); }
function footer(x, W, H, th, wide, y0, m) {
  x.strokeStyle = th.line; x.lineWidth = 2; x.beginPath(); x.moveTo(m, y0); x.lineTo(W - m, y0); x.stroke();
  const n = HANDLES.length, cw = (W - 2 * m) / n;
  x.textBaseline = 'middle'; x.direction = 'ltr';
  HANDLES.forEach(([ic, h], i) => {
    const cx = m + cw * i + cw / 2;
    if (wide) {
      setFont(x, 'Nunito', 600, 24); const tw = x.measureText(h).width, tot = 52 + 14 + tw, sx = cx - tot / 2;
      x.strokeStyle = th.ink; x.lineWidth = 2.5; x.beginPath(); x.arc(sx + 26, y0 + 58, 24, 0, 7); x.stroke(); glyph(x, ic, sx + 26, y0 + 58, 24, th.ink);
      x.fillStyle = th.soft; x.textAlign = 'left'; x.fillText(h, sx + 66, y0 + 59);
    } else {
      x.strokeStyle = th.ink; x.lineWidth = 3; x.beginPath(); x.arc(cx, y0 + 62, 30, 0, 7); x.stroke(); glyph(x, ic, cx, y0 + 62, 30, th.ink);
      setFont(x, 'Nunito', 600, 22); x.fillStyle = th.soft; x.textAlign = 'center'; x.fillText(h, cx, y0 + 122);
    }
  });
  const ly = y0 + (wide ? 120 : 172);
  setFont(x, 'Nunito', 500, 22); x.fillStyle = th.soft; x.textAlign = 'left';
  const t1 = ADDR, t2 = MAIL, gap = 60, w1 = x.measureText(t1).width, w2 = x.measureText(t2).width, tot = 30 + w1 + gap + 34 + w2; let sx = W / 2 - tot / 2;
  pin(x, sx + 10, ly - 2, 26, th.soft); x.fillStyle = th.soft; x.fillText(t1, sx + 30, ly + 1); sx += 30 + w1 + gap;
  x.strokeStyle = th.soft; x.lineWidth = 2; rr(x, sx, ly - 9, 24, 18, 3); x.stroke(); x.beginPath(); x.moveTo(sx + 1, ly - 8); x.lineTo(sx + 12, ly + 1); x.lineTo(sx + 23, ly - 8); x.stroke();
  x.fillText(t2, sx + 34, ly + 1);
}
const FOOT_H = { post: 228, square: 212, story: 270, wide: 168 };

/* occasion ornaments */
function star8(x, cx, cy, R, r) { x.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8 - Math.PI / 2, d = i % 2 ? r : R; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); }
function star4(x, cx, cy, R) { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? R * .28 : R; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); x.fill(); }
function pattern8(x, W, H, s, col, a) { x.save(); x.globalAlpha = a; x.strokeStyle = col; x.lineWidth = 2; for (let yy = 0; yy < H + s; yy += s) for (let xx = (yy / s % 2) * s / 2; xx < W + s; xx += s) { star8(x, xx, yy, s * .34, s * .26); x.stroke(); } x.restore(); }
function rosette(x, cx, cy, R, col, a) { x.save(); x.globalAlpha = a; x.strokeStyle = col; x.lineWidth = 3; for (let k = 0; k < 4; k++) { star8(x, cx, cy, R * (1 - k * .2), R * (1 - k * .2) * .78); x.stroke(); } x.beginPath(); x.arc(cx, cy, R * 1.08, 0, 7); x.stroke(); x.restore(); }
function crescent(x, cx, cy, R, col) {
  const c = document.createElement('canvas'); c.width = c.height = Math.ceil(R * 4); const t = c.getContext('2d'), o = R * 2;
  t.fillStyle = col; t.beginPath(); t.arc(o, o, R, 0, 7); t.fill(); t.globalCompositeOperation = 'destination-out'; t.beginPath(); t.arc(o + R * .38, o - R * .22, R * .86, 0, 7); t.fill();
  x.save(); x.shadowColor = col; x.shadowBlur = R * .6; x.drawImage(c, cx - o, cy - o); x.restore();
}
function lantern(x, cx, top, len, s, col) {
  x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, top); x.lineTo(cx, top + len); x.stroke();
  const y = top + len; x.save(); x.shadowColor = '#FFD27A'; x.shadowBlur = s * .9; x.fillStyle = 'rgba(255,214,130,.9)'; rr(x, cx - s * .28, y + s * .32, s * .56, s * .78, s * .1); x.fill(); x.restore();
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - s * .1, y); x.lineTo(cx + s * .1, y); x.lineTo(cx + s * .42, y + s * .34); x.lineTo(cx - s * .42, y + s * .34); x.closePath(); x.fill();
  x.strokeStyle = col; x.lineWidth = 3; rr(x, cx - s * .32, y + s * .3, s * .64, s * .84, s * .08); x.stroke();
  x.beginPath(); x.moveTo(cx, y + s * .3); x.lineTo(cx, y + s * 1.14); x.stroke();
  x.beginPath(); x.moveTo(cx - s * .42, y + s * 1.12); x.lineTo(cx + s * .42, y + s * 1.12); x.lineTo(cx + s * .14, y + s * 1.38); x.lineTo(cx - s * .14, y + s * 1.38); x.closePath(); x.fill();
  x.beginPath(); x.arc(cx, y + s * 1.46, s * .07, 0, 7); x.fill();
}
function sparkles(x, W, H, n, col, seed, zone) { const r = rnd(seed); x.fillStyle = col; for (let i = 0; i < n; i++) { const px = r() * W, py = r() * H; if (zone && !zone(px, py)) continue; x.globalAlpha = .35 + r() * .6; star4(x, px, py, 6 + r() * 14); } x.globalAlpha = 1; }
function dots(x, W, H, n, col, seed, maxY) { const r = rnd(seed); x.fillStyle = col; for (let i = 0; i < n; i++) { x.globalAlpha = .3 + r() * .7; x.beginPath(); x.arc(r() * W, r() * (maxY || H), .8 + r() * 2.2, 0, 7); x.fill(); } x.globalAlpha = 1; }
function confetti(x, W, H, y, h, seed, cols) { const r = rnd(seed); for (let X = -20; X < W; X += 26 + r() * 40) { const len = r() < .5 ? 16 : 16 + r() * 50; x.fillStyle = cols[Math.floor(r() * cols.length)]; x.globalAlpha = .5 + r() * .5; rr(x, X, y + r() * h, len, 16, 8); x.fill(); } x.globalAlpha = 1; }

function bgBlue(x, W, H) { lin(x, W, H, '#0F4A6C', C.chill, 1); radial(x, W * .9, H * .12, W * .75, 'rgba(164,202,98,.30)'); radial(x, W * .05, H * .95, W * .6, 'rgba(235,179,77,.16)'); radial(x, W * .3, H * .55, W * .5, 'rgba(18,85,123,.45)'); }
function bgLight(x, W, H) { x.fillStyle = C.white; x.fillRect(0, 0, W, H); radial(x, W * .1, H * .08, W * .7, 'rgba(164,202,98,.38)'); radial(x, W * .85, H * .45, W * .55, 'rgba(235,179,77,.26)'); radial(x, W * .5, H * 1.05, W * .7, 'rgba(18,130,142,.20)'); }
function bgRamadan(x, W, H) {
  lin(x, W, H, '#081A33', '#12557B'); radial(x, W * .5, H * .35, W * .7, 'rgba(227,184,92,.14)'); pattern8(x, W, H, 150, '#E3B85C', .07); dots(x, W, H, 120, '#F6EFD9', 11, H * .6);
  const s = Math.min(W, H) / 1080; crescent(x, W * .9 - 40 * s, H * .2 + (H > W ? H * .02 : 0), 62 * s, '#F1CF7E');
  [[.74, .07, 74], [.82, .03, 140], [.9, .05, 40]].forEach(([fx, fy, l]) => lantern(x, W * fx, 0, (l + fy * 300) * s, 60 * s, '#E3B85C'));
}
function bgFitr(x, W, H) {
  lin(x, W, H, C.chill, '#0D4766', 0); radial(x, W * .5, H * .45, W * .7, 'rgba(232,196,106,.18)'); radial(x, W * .9, H * .05, W * .5, 'rgba(164,202,98,.25)');
  rosette(x, W * .5, H * .47, Math.min(W, H) * .52, '#E8C46A', .12);
  const cols = [C.green, '#E8C46A', C.white, C.ronchi]; confetti(x, W, H, -8, 30, 3, cols); confetti(x, W, H, H - 30, 30, 5, cols);
  sparkles(x, W, H, 40, '#F5DD9A', 9, (px, py) => (px < W * .2 || px > W * .8) && py < H * .74);
}
function bgAdha(x, W, H) {
  x.fillStyle = '#F7F2E6'; x.fillRect(0, 0, W, H); radial(x, W * .5, H * .4, W * .75, 'rgba(201,154,59,.22)'); radial(x, W * .1, H * .95, W * .6, 'rgba(18,130,142,.18)');
  rosette(x, W * .5, H * .47, Math.min(W, H) * .52, C.blue, .08); pattern8(x, W, H, 160, '#B8862F', .06);
  const s = Math.min(W, H) / 1080; crescent(x, W - 130 * s, 150 * s + (H > W ? 120 : 0), 46 * s, '#C99A3B');
  sparkles(x, W, H, 34, '#C99A3B', 4, (px, py) => (px < W * .18 || px > W * .82) && py < H * .74);
}
function bgNational(x, W, H) {
  lin(x, W, H, '#0B5A3C', '#05301F', 1); radial(x, W * .85, H * .1, W * .7, 'rgba(214,178,94,.20)'); pattern8(x, W, H, 140, '#D6B25E', .06);
  x.save(); for (let i = 0; i < 4; i++) { x.globalAlpha = .1 + i * .04; x.fillStyle = i % 2 ? '#1E7A52' : '#13694A'; x.beginPath(); x.moveTo(0, H * (.78 + i * .06)); x.bezierCurveTo(W * .35, H * (.62 + i * .06), W * .65, H * (.98 + i * .02), W, H * (.74 + i * .07)); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill(); }
  x.globalAlpha = .9; x.strokeStyle = '#D6B25E'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, H * .8); x.bezierCurveTo(W * .35, H * .64, W * .65, H * 1.0, W, H * .76); x.stroke(); x.restore();
}
function sadu(x, W, y, h) {
  const cols = ['#5A3420', '#9E3B2B', '#C79A45', '#F2E7D3']; x.fillStyle = cols[0]; x.fillRect(0, y, W, h);
  const t = h * .62; x.fillStyle = cols[2]; x.fillRect(0, y + h * .1, W, h * .08); x.fillRect(0, y + h * .82, W, h * .08);
  for (let X = 0, i = 0; X < W + t; X += t, i++) { x.fillStyle = i % 2 ? cols[1] : cols[3]; x.beginPath(); x.moveTo(X, y + h * .24); x.lineTo(X + t / 2, y + h * .5); x.lineTo(X, y + h * .76); x.lineTo(X - t / 2, y + h * .5); x.closePath(); x.fill(); }
}
function bgFounding(x, W, H) {
  x.fillStyle = '#F2E7D3'; x.fillRect(0, 0, W, H); radial(x, W * .5, H * .45, W * .7, 'rgba(199,154,69,.22)'); radial(x, W * .9, H * .9, W * .5, 'rgba(158,59,43,.12)');
  pattern8(x, W, H, 170, '#9E3B2B', .05); const s = Math.min(W, H) / 1080; sadu(x, W, 0, 44 * s); sadu(x, W, H - 44 * s, 44 * s);
}
function bgFlag(x, W, H) {
  x.fillStyle = '#F4F6F1'; x.fillRect(0, 0, W, H); radial(x, W * .2, H * .1, W * .6, 'rgba(164,202,98,.25)');
  const s = Math.min(W, H) / 1080;
  for (let i = 0; i < 3; i++) { x.globalAlpha = [.18, .35, 1][i]; x.fillStyle = '#0B6B3A'; x.beginPath(); const b = H - (130 - i * 34) * s; x.moveTo(0, b); for (let X = 0; X <= W; X += 20) x.lineTo(X, b + Math.sin(X / W * Math.PI * 2 + i) * 26 * s); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fill(); }
  x.globalAlpha = 1; x.fillStyle = '#0B6B3A'; x.fillRect(0, 0, W, 14 * s);
}

/* photo area */
function photoArea(x, img, X, Y, w, h, th, pz) {
  pz = pz || { zoom: 1, px: 0, py: 0 };
  x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip();
  if (img) { const k = Math.max(w / img.width, h / img.height) * pz.zoom, iw = img.width * k, ih = img.height * k; x.drawImage(img, X + (w - iw) / 2 * (1 + pz.px), Y + (h - ih) / 2 * (1 + pz.py), iw, ih); }
  else {
    const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, th.dark ? 'rgba(242,243,238,.10)' : 'rgba(18,85,123,.10)'); g.addColorStop(1, th.dark ? 'rgba(242,243,238,.03)' : 'rgba(18,85,123,.03)'); x.fillStyle = g; x.fillRect(X, Y, w, h);
    x.strokeStyle = th.line; x.lineWidth = 2; for (let d = -h; d < w; d += 36) { x.beginPath(); x.moveTo(X + d, Y + h); x.lineTo(X + d + h, Y); x.stroke(); }
    const cx = X + w / 2, cy = Y + h / 2; x.fillStyle = th.dark ? 'rgba(10,40,60,.55)' : 'rgba(242,243,238,.85)'; rr(x, cx - 190, cy - 44, 380, 88, 44); x.fill();
    setFont(x, pz.en ? 'Nunito' : 'Rubik', 500, 34); x.fillStyle = th.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = pz.en ? 'ltr' : 'rtl'; x.fillText(pz.en ? 'Your photo here' : 'ضع الصورة هنا', cx, cy + 2);
  }
  x.restore();
}

/* highlight icons, drawn as rounded strokes */
function hicon(x, name, cx, cy, s, col) {
  x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = s * .07; x.lineCap = 'round'; x.lineJoin = 'round';
  const P = (pts, fill) => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(cx + a * s, cy + b * s) : x.moveTo(cx + a * s, cy + b * s)); x.closePath(); fill ? x.fill() : x.stroke(); };
  if (name === 'bolt') P([[.08, -.5], [-.28, .06], [-.02, .06], [-.1, .5], [.28, -.08], [.02, -.08]]);
  else if (name === 'sun') { x.beginPath(); x.arc(cx, cy, s * .2, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(cx + Math.cos(a) * s * .32, cy + Math.sin(a) * s * .32); x.lineTo(cx + Math.cos(a) * s * .46, cy + Math.sin(a) * s * .46); x.stroke(); } }
  else if (name === 'gear') { x.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, d = i % 2 ? s * .32 : s * .42; x.lineTo(cx + Math.cos(a - .12) * d, cy + Math.sin(a - .12) * d); x.lineTo(cx + Math.cos(a + .12) * d, cy + Math.sin(a + .12) * d); } x.closePath(); x.stroke(); x.beginPath(); x.arc(cx, cy, s * .13, 0, 7); x.stroke(); }
  else if (name === 'chat') glyph(x, 'whatsapp', cx, cy, s * .9, col);
  else if (name === 'star') { x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? s * .2 : s * .46; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); x.stroke(); }
  else if (name === 'eye') { x.beginPath(); x.moveTo(cx - s * .46, cy); x.quadraticCurveTo(cx, cy - s * .46, cx + s * .46, cy); x.quadraticCurveTo(cx, cy + s * .46, cx - s * .46, cy); x.stroke(); x.beginPath(); x.arc(cx, cy, s * .13, 0, 7); x.fill(); }
  else if (name === 'target') { [.44, .28, .1].forEach((r, i) => { x.beginPath(); x.arc(cx, cy, s * r, 0, 7); i < 2 ? x.stroke() : x.fill(); }); }
  else if (name === 'plug') { x.beginPath(); x.moveTo(cx - s * .12, cy - s * .46); x.lineTo(cx - s * .12, cy - s * .22); x.moveTo(cx + s * .12, cy - s * .46); x.lineTo(cx + s * .12, cy - s * .22); x.stroke(); rr(x, cx - s * .28, cy - s * .22, s * .56, s * .3, s * .08); x.stroke(); x.beginPath(); x.moveTo(cx, cy + s * .08); x.quadraticCurveTo(cx, cy + s * .3, cx + s * .2, cy + s * .46); x.stroke(); }
  else if (name === 'people') { [[-.24, .12, .8], [.24, .12, .8], [0, 0, 1]].forEach(([dx, dy, k]) => { x.beginPath(); x.arc(cx + dx * s, cy + (dy - .2) * s, s * .11 * k, 0, 7); x.stroke(); x.beginPath(); x.arc(cx + dx * s, cy + (dy + .2) * s, s * .19 * k, Math.PI, 0); x.stroke(); }); }
  else if (name === 'medal') { x.beginPath(); x.moveTo(cx - s * .2, cy - s * .48); x.lineTo(cx - s * .06, cy - s * .12); x.moveTo(cx + s * .2, cy - s * .48); x.lineTo(cx + s * .06, cy - s * .12); x.stroke(); x.beginPath(); x.arc(cx, cy + s * .12, s * .26, 0, 7); x.stroke(); x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? s * .06 : s * .14; x.lineTo(cx + Math.cos(a) * d, cy + s * .12 + Math.sin(a) * d); } x.closePath(); x.fill(); }
  else if (name === 'ribbon') { x.lineWidth = s * .09; x.beginPath(); x.moveTo(cx - s * .26, cy + s * .46); x.bezierCurveTo(cx + s * .1, cy, cx + s * .34, cy - s * .3, cx + s * .12, cy - s * .44); x.bezierCurveTo(cx, cy - s * .52, cx - s * .12, cy - s * .44, cx - s * .14, cy - s * .32); x.moveTo(cx + s * .26, cy + s * .46); x.bezierCurveTo(cx - s * .1, cy, cx - s * .34, cy - s * .3, cx - s * .12, cy - s * .44); x.stroke(); }
  else if (name === 'globe') { x.beginPath(); x.arc(cx, cy, s * .42, 0, 7); x.stroke(); x.beginPath(); x.ellipse(cx, cy, s * .18, s * .42, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx - s * .42, cy); x.lineTo(cx + s * .42, cy); x.moveTo(cx - s * .36, cy - s * .2); x.lineTo(cx + s * .36, cy - s * .2); x.moveTo(cx - s * .36, cy + s * .2); x.lineTo(cx + s * .36, cy + s * .2); x.stroke(); }
  else if (name === 'bulb') { x.beginPath(); x.arc(cx, cy - s * .1, s * .3, Math.PI * .8, Math.PI * 2.2); x.lineTo(cx + s * .12, cy + s * .26); x.lineTo(cx - s * .12, cy + s * .26); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(cx - s * .12, cy + s * .36); x.lineTo(cx + s * .12, cy + s * .36); x.moveTo(cx - s * .08, cy + s * .46); x.lineTo(cx + s * .08, cy + s * .46); x.stroke(); }
  else if (name === 'turbine') { x.beginPath(); x.moveTo(cx - s * .03, cy - s * .06); x.lineTo(cx - s * .07, cy + s * .5); x.lineTo(cx + s * .07, cy + s * .5); x.lineTo(cx + s * .03, cy - s * .06); x.stroke(); for (let i = 0; i < 3; i++) { x.save(); x.translate(cx, cy - s * .1); x.rotate(i * Math.PI * 2 / 3 - Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(s * .08, s * .16, 0, s * .4); x.quadraticCurveTo(-s * .05, s * .16, 0, 0); x.fill(); x.restore(); } x.beginPath(); x.arc(cx, cy - s * .1, s * .05, 0, 7); x.fill(); }
  else if (name === 'leaf') { x.beginPath(); x.moveTo(cx - s * .34, cy + s * .38); x.bezierCurveTo(cx - s * .42, cy - s * .2, cx, cy - s * .46, cx + s * .4, cy - s * .42); x.bezierCurveTo(cx + s * .42, cy, cx + s * .1, cy + s * .38, cx - s * .34, cy + s * .38); x.stroke(); x.beginPath(); x.moveTo(cx - s * .4, cy + s * .46); x.quadraticCurveTo(cx, cy, cx + s * .3, cy - s * .32); x.stroke(); }
  else if (name === 'helmet') { x.beginPath(); x.arc(cx, cy + s * .12, s * .36, Math.PI, 0); x.stroke(); x.beginPath(); x.moveTo(cx - s * .46, cy + s * .14); x.lineTo(cx + s * .46, cy + s * .14); x.stroke(); rr(x, cx - s * .07, cy - s * .32, s * .14, s * .3, s * .05); x.stroke(); }
  else if (name === 'ev') { x.beginPath(); x.moveTo(cx - s * .46, cy + s * .14); x.lineTo(cx - s * .46, cy - s * .02); x.lineTo(cx - s * .3, cy - s * .06); x.lineTo(cx - s * .18, cy - s * .24); x.lineTo(cx + s * .18, cy - s * .24); x.lineTo(cx + s * .32, cy - s * .06); x.lineTo(cx + s * .46, cy - s * .02); x.lineTo(cx + s * .46, cy + s * .14); x.closePath(); x.stroke(); [-.26, .26].forEach(d => { x.beginPath(); x.arc(cx + d * s, cy + s * .16, s * .09, 0, 7); x.fill(); }); x.beginPath(); x.moveTo(cx + s * .02, cy - s * .2); x.lineTo(cx - s * .06, cy - s * .08); x.lineTo(cx + s * .02, cy - s * .08); x.lineTo(cx - s * .04, cy + s * .04); x.stroke(); }
  x.restore();
}
const HICONS = { bolt: 'شحن', sun: 'طاقة شمسية', gear: 'تحكم وأتمتة', chat: 'تواصل', star: 'قيمنا', eye: 'رؤيتنا', target: 'رسالتنا', plug: 'خدماتنا', ev: 'مركبات كهربائية', turbine: 'طاقة نظيفة', people: 'فريقنا', helmet: 'السلامة' };

function slidesOf(o) { return String(o.slides || '').split(/\n\s*\n/).map(b => b.split('\n').map(s => s.trim()).filter(Boolean)).filter(b => b.length).map(b => ({ t: b[0], d: b.slice(1).join(' ') })).slice(0, 8); }
function slideCount(o) { return o.layout === 'carousel' ? slidesOf(o).length + 2 : 1; }

function render(canvas, o) {
  const f = FMT[o.fmt] || FMT.post, W = f.w, H = f.h, en = o.lang === 'en';
  let th = TH[o.theme] || TH.blue; const L = o.layout;
  const full = L === 'photo' && o.full;
  if (full) th = Object.assign({}, th, { dark: 1, ink: C.white, soft: 'rgba(242,243,238,.9)', acc: th.dark ? th.acc : C.green, line: 'rgba(242,243,238,.3)', onAcc: C.blue });
  const cid = o.cid && o.cid.on && (TH[o.theme] || {}).occ ? o.cid : null;
  if (cid) { const dk = lum(cid.c1) + lum(cid.c2) < 1; th = Object.assign({}, th, { dark: dk ? 1 : 0, ink: cid.ink, soft: rgba(cid.ink, .86), acc: cid.acc, line: rgba(cid.ink, .26), onAcc: dk ? cid.c2 : cid.c1, tf: cid.font || th.tf, tw: cid.font ? 400 : th.tw }); }
  if (o.yc && /^#[0-9a-f]{6}$/i.test(o.yc) && th.comm && !cid) { /* لون السنة: لون مساند للأيام المجتمعية، يُظلَّل أو يُفتَّح حتى يبقى مقروءًا على الخلفية */
    let yc = o.yc; const mix = (h, t, k) => { const a = hexRGB(h), b = hexRGB(t); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
    if (th.dark) { for (let i = 0; i < 8 && lum(yc) < .42; i++) yc = mix(yc, '#ffffff', .15); } else { for (let i = 0; i < 12 && lum(yc) > .5; i++) yc = mix(yc, '#0B2F4A', .12); }
    th = Object.assign({}, th, { acc: yc, onAcc: lum(yc) > .6 ? '#12557B' : '#FFFFFF', line: rgba(yc, .45) }); }
  if (o.titleFont && th.occ && !(cid && cid.font)) th = Object.assign({}, th, { tf: o.titleFont, tw: FW[o.titleFont] || 400 });
  const duaF = o.duaFont || 'Amiri', duaW = duaF === 'Rubik' ? 500 : FW[duaF] || 400;
  canvas.width = W; canvas.height = H; const x = canvas.getContext('2d');
  x.direction = 'rtl';
  if (cid) { lin(x, W, H, cid.c1, cid.c2, 1); if (cid.bg) { const k = Math.max(W / cid.bg.width, H / cid.bg.height); x.drawImage(cid.bg, (W - cid.bg.width * k) / 2, (H - cid.bg.height * k) / 2, cid.bg.width * k, cid.bg.height * k); } }
  else (TH[o.theme] || TH.blue).bg(x, W, H);
  const wide = o.fmt === 'wide', story = o.fmt === 'story', m = wide ? 110 : 84;
  const safeTop = story ? 170 : 0, safeBot = story ? 150 : 0;
  const nS = slideCount(o), si = Math.min(o.slide || 0, nS - 1), lastSlide = L === 'carousel' && si === nS - 1;
  const showFoot = L === 'highlight' ? false : L === 'carousel' ? lastSlide : o.footer;
  const fh = showFoot ? FOOT_H[o.fmt] : 0, base = cid ? null : TH[o.theme] || TH.blue;
  const footY = H - safeBot - fh - (o.fmt === 'post' || o.fmt === 'square' ? 8 : 16) - (base === TH.founding ? 44 : 0) - (base === TH.flag ? 90 : 0);
  let top = safeTop + (wide ? 70 : 64), bottom = showFoot ? footY - 30 : H - safeBot - (L === 'carousel' ? 130 : 80);
  let cx = W / 2, cw = W - 2 * m - (wide ? 160 : 40);
  const big = (story ? 1.25 : wide ? 1 : o.fmt === 'square' ? .9 : 1) * (o.scale || 1);
  const pz = { zoom: o.zoom || 1, px: o.px || 0, py: o.py || 0, en };

  /* photo regions */
  if (full) {
    photoArea(x, o.img, 0, 0, W, o.img ? H : H * .42, th, pz);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(8,30,48,.55)'); g.addColorStop(.35, 'rgba(8,30,48,.15)'); g.addColorStop(.6, 'rgba(12,60,88,.7)'); g.addColorStop(1, 'rgba(10,50,74,.94)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    top = wide ? H * .3 : H * .45;
  } else if (L === 'photo' && o.photoBelow) {
    const fadeC = th.dark ? 'rgba(14,70,100,.85)' : 'rgba(242,243,238,.9)';
    if (wide) { const px0 = W * .54; photoArea(x, o.img, px0, 0, W - px0, showFoot ? footY : H, th, pz); cx = px0 / 2 + m / 2; cw = px0 - 2 * m; }
    else { const ph = Math.round(H * (story ? .4 : o.fmt === 'square' ? .36 : .4)), pEnd = showFoot ? footY - 24 : H - safeBot, py0 = pEnd - ph;
      photoArea(x, o.img, 0, py0, W, ph, th, pz);
      const g = x.createLinearGradient(0, py0, 0, py0 + 200); g.addColorStop(0, fadeC); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, py0, W, 200);
      bottom = py0 - 20; }
  } else if (L === 'photo') {
    if (wide) { const pw = W * .46; photoArea(x, o.img, 0, 0, pw, showFoot ? footY : H, th, pz); cx = pw + (W - pw) / 2; cw = W - pw - 2 * m; }
    else { const ph = Math.round(H * (story ? .5 : o.fmt === 'square' ? .44 : .5)); photoArea(x, o.img, 0, 0, W, ph, th, pz);
      const g = x.createLinearGradient(0, ph - 220, 0, ph); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, th.dark ? 'rgba(14,70,100,.85)' : 'rgba(242,243,238,.9)'); x.fillStyle = g; x.fillRect(0, ph - 220, W, 220);
      top = ph + 40; }
    if (o.img || wide) { const g2 = x.createLinearGradient(0, 0, 0, 260 + safeTop); g2.addColorStop(0, 'rgba(8,30,48,.55)'); g2.addColorStop(1, 'rgba(8,30,48,0)'); x.fillStyle = g2; x.fillRect(0, 0, wide ? W * .46 : W, 260 + safeTop); }
  }
  /* logo */
  const logoW = wide ? 300 : 250;
  if (L !== 'greeting' && L !== 'highlight' && L !== 'dua') {
    const img = ((L === 'photo' && !o.photoBelow && (o.img || wide)) || th.dark) ? assets.logoDark : assets.logoLight;
    if (img) x.drawImage(img, m, safeTop + (wide ? 70 : 64), logoW, logoW * img.height / img.width);
    if (L !== 'photo' || (o.photoBelow && !wide)) top += logoW * .35 + 40;
  }

  const B = [], add = (b, gap) => { b.gap = B.length ? gap : 0; B.push(b); };
  const tf = th.tf, tw = th.tw, deco = tf !== 'Rubik';
  const T = (text, size, o2) => tb(x, Object.assign({ text, fam: 'Rubik', wt: 400, size: Math.round(size * big), min: 22, maxW: cw, maxLines: 3, lh: 1.5, color: th.soft }, o2 || {}));
  const pill = t => { setFont(x, isAr(t) ? 'Rubik' : 'Nunito', 500, 30); const tWid = x.measureText(t).width + 60; add({ h: 58, draw(c, y) { x.strokeStyle = th.acc; x.lineWidth = 2.5; rr(x, c - tWid / 2, y, tWid, 56, 28); x.stroke(); setFont(x, isAr(t) ? 'Rubik' : 'Nunito', 500, 30); x.fillStyle = th.acc; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = isAr(t) ? 'rtl' : 'ltr'; x.fillText(t, c, y + 30); } }, 30); };
  const badge = (t, r) => add({ h: r * 2, draw(c, y) { x.fillStyle = th.acc; x.beginPath(); x.arc(c, y + r, r, 0, 7); x.fill(); setFont(x, 'Nunito', 800, r * 1.05); x.fillStyle = th.onAcc; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'ltr'; x.fillText(t, c, y + r + r * .06); } }, 0);
  const checks = (items, sz) => { const rh = Math.round(sz * 2.1), lw = Math.min(cw, wide ? 900 : 760);
    add({ h: rh * items.length, draw(c, y) { items.forEach((it, i) => { const ar = isAr(it); setFont(x, ar ? 'Rubik' : 'Nunito', 500, sz); const tw2 = Math.min(x.measureText(it).width, lw - 70), tot = tw2 + 62, yy = y + rh * i + rh / 2;
      const s0 = c - tot / 2, ix = ar ? s0 + tot - 22 : s0 + 22, tx = ar ? s0 + tot - 62 : s0 + 62;
      x.fillStyle = th.acc; x.beginPath(); x.arc(ix, yy, 21, 0, 7); x.fill(); x.strokeStyle = th.onAcc; x.lineWidth = 4.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(ix - 9, yy); x.lineTo(ix - 2, yy + 8); x.lineTo(ix + 10, yy - 7); x.stroke();
      x.fillStyle = th.ink; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr'; x.textAlign = ar ? 'right' : 'left'; x.fillText(it, tx, yy + 2, lw - 70); }); } }, 34); };
  const kv = its => { const lw = Math.min(cw, wide ? 1000 : 820), rh = Math.round(66 * big);
    add({ h: its.length * (rh + 10) - 10, draw(c, y) { its.forEach((it, i) => { const k0 = it.split(/[:：]/), key = k0.length > 1 ? k0[0].trim() : '', val = (k0.length > 1 ? k0.slice(1).join(':') : it).trim(), ar = isAr(it), yy = y + i * (rh + 10);
      x.fillStyle = th.dark ? 'rgba(242,243,238,.08)' : 'rgba(18,85,123,.06)'; rr(x, c - lw / 2, yy, lw, rh, rh / 2); x.fill();
      x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr';
      if (key) { setFont(x, ar ? 'Rubik' : 'Nunito', 600, Math.round(30 * big)); x.fillStyle = th.acc; x.textAlign = ar ? 'right' : 'left'; x.fillText(key, ar ? c + lw / 2 - 34 : c - lw / 2 + 34, yy + rh / 2 + 2, lw * .4); }
      setFont(x, isAr(val) ? 'Rubik' : 'Nunito', 500, Math.round(30 * big)); x.fillStyle = th.ink; x.direction = isAr(val) ? 'rtl' : 'ltr';
      if (key) { x.textAlign = ar ? 'left' : 'right'; x.fillText(val, ar ? c - lw / 2 + 34 : c + lw / 2 - 34, yy + rh / 2 + 2, lw * .55); } else { x.textAlign = 'center'; x.fillText(val, c, yy + rh / 2 + 2, lw - 60); } }); } }, 34); };
  const ctaB = t => { const ar = isAr(t); setFont(x, ar ? 'Rubik' : 'Nunito', 700, 34); const pw = Math.min(x.measureText(t).width + (ar ? 90 : 150), cw);
    add({ h: 84, draw(c, y) { x.fillStyle = th.acc; rr(x, c - pw / 2, y, pw, 84, 42); x.fill(); setFont(x, ar ? 'Rubik' : 'Nunito', 700, 34); x.fillStyle = th.onAcc; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr';
      if (!ar && /^\+?[\d\s]+$/.test(t)) { glyph(x, 'whatsapp', c - pw / 2 + 58, y + 42, 36, th.onAcc); x.fillText(t, c + 22, y + 44); } else x.fillText(t, c, y + 44, pw - 50); } }, 40); };
  const qrB = () => { if (!(o.qr && o.qr.on && o.qr.text && window.qrcode)) return; let q; try { q = window.qrcode(0, 'M'); q.addData(o.qr.text); q.make(); } catch (e) { return; }
    const n = q.getModuleCount(), S = Math.round((story ? 210 : wide ? 180 : 170) * (o.scale || 1)), pad = 14, cell = (S - 2 * pad) / n, lab = o.qr.label || '';
    add({ h: S + (lab ? 46 : 0), draw(c, y) { x.fillStyle = '#FFFFFF'; rr(x, c - S / 2, y, S, S, 18); x.fill(); x.fillStyle = '#12557B';
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect(Math.floor(c - S / 2 + pad + k * cell), Math.floor(y + pad + r * cell), Math.ceil(cell), Math.ceil(cell));
      if (lab) { const ar = isAr(lab); setFont(x, ar ? 'Rubik' : 'Nunito', 500, 26); x.fillStyle = th.soft; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr'; x.fillText(lab, c, y + S + 26); } } }, 30); };
  const items = String(o.items || '').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8);
  const pulseB = () => { if (o.pulse) add({ h: 22, draw(c, y) { pulse(x, c, y, Math.min(cw * .8, 760), 22, th); } }, 54); };

  if (L === 'highlight') {
    const R = Math.min(W, H) * .36, cy = H / 2;
    x.strokeStyle = th.line; x.lineWidth = 4; x.beginPath(); x.arc(W / 2, cy, R, 0, 7); x.stroke();
    x.fillStyle = th.dark ? 'rgba(242,243,238,.06)' : 'rgba(18,85,123,.05)'; x.beginPath(); x.arc(W / 2, cy, R, 0, 7); x.fill();
    hicon(x, o.icon || 'bolt', W / 2, cy - (o.title ? R * .18 : 0), R * .9, th.dark ? th.acc : th.ink);
    if (o.title) T(o.title, 64, { wt: 500, maxW: R * 1.5, maxLines: 1, min: 34, color: th.ink }).draw(W / 2, cy + R * .42);
    return canvas;
  }
  if (L === 'greeting') {
    if (cid && cid.logo) { let lh2 = Math.round((story ? 300 : wide ? 200 : 220) * (o.scale || 1)), lw2 = lh2 * cid.logo.width / cid.logo.height; if (lw2 > cw * .6) { lw2 = cw * .6; lh2 = lw2 * cid.logo.height / cid.logo.width; } add({ h: lh2, draw(c, y) { x.drawImage(cid.logo, c - lw2 / 2, y, lw2, lh2); } }, 0); }
    if (th.icon && !(cid && cid.logo)) { const R = Math.round((story ? 130 : wide ? 90 : 105) * (o.scale || 1)); add({ h: R * 2, draw(c, y) { x.strokeStyle = th.acc; x.lineWidth = 4; x.beginPath(); x.arc(c, y + R, R, 0, 7); x.stroke(); hicon(x, th.icon, c, y + R, R * 1.25, th.acc); } }, 0); }
    if (o.tag) pill(o.tag);
    if (o.title) add(tb(x, { text: o.title, fam: tf, wt: tw, size: Math.round((th.big ? 230 : deco ? 150 : th.comm ? 96 : 110) * big), min: 60, maxW: cw, maxLines: 2, lh: deco ? 1.35 : 1.2, color: th.dark ? th.acc : th.ink }), 34);
    if (o.sub) add(T(o.sub, 40, { lh: 1.55, maxW: cw }), 26);
    if (o.body) add(T(o.body, 32, { wt: 300, maxW: cw * .85, maxLines: 4 }), 20);
    if (o.duaOn && o.duaText) { const q = /سورة/.test(o.duaSrc || '') ? ['﴿ ', ' ﴾'] : ['«', '»'];
      add({ h: 2, draw(c, y) { x.strokeStyle = th.line; x.lineWidth = 2; x.beginPath(); x.moveTo(c - 120, y); x.lineTo(c + 120, y); x.stroke(); } }, 34);
      add(T(q[0] + o.duaText + q[1], 40, { fam: duaF, wt: duaW, maxW: cw * .9, maxLines: story ? 5 : 3, lh: 1.85, min: 24, color: th.ink }), 26);
      if (o.duaSrc) add(T(o.duaSrc, 26, { maxLines: 1, color: th.acc, wt: 500, min: 20 }), 10); }
    if (o.toName) add(T(o.toName, 52, { wt: 600, color: th.ink, maxLines: 1, min: 30 }), 40);
    add({ h: 22, draw(c, y) { x.fillStyle = th.acc; for (let i = -1; i <= 1; i++) { x.save(); x.translate(c + i * 34, y + 11); x.rotate(Math.PI / 4); x.fillRect(-6, -6, 12, 12); x.restore(); } } }, 44);
    const img = th.dark ? assets.logoDark : assets.logoLight, lw = wide ? 300 : 300 * big, lh = img ? lw * img.height / img.width : 100;
    add({ h: lh, draw(c, y) { if (img) x.drawImage(img, c - lw / 2, y, lw, lh); } }, 44);
  } else if (L === 'dua') {
    /* ornamental frame */
    const fi = story ? 70 : 44, fy0 = safeTop + fi, fy1 = (showFoot ? footY - 24 : H - safeBot - fi);
    x.save(); x.strokeStyle = th.acc; x.globalAlpha = .75; x.lineWidth = 3; rr(x, fi, fy0, W - 2 * fi, fy1 - fy0, 26); x.stroke(); x.globalAlpha = .4; x.lineWidth = 1.5; rr(x, fi + 14, fy0 + 14, W - 2 * fi - 28, fy1 - fy0 - 28, 18); x.stroke(); x.globalAlpha = 1; x.fillStyle = th.acc;
    [[fi, fy0], [W - fi, fy0], [fi, fy1], [W - fi, fy1]].forEach(([a, b]) => { star8(x, a, b, 22, 15); x.fill(); }); x.restore();
    top = fy0 + 50; bottom = fy1 - 50;
    if (o.title) add(T(o.title, deco ? 96 : 76, { fam: tf, wt: tw, maxLines: 2, lh: 1.3, min: 50, color: th.dark ? th.acc : th.ink }), 0);
    add({ h: 22, draw(c, y) { x.fillStyle = th.acc; for (let i = -1; i <= 1; i++) { x.save(); x.translate(c + i * 34, y + 11); x.rotate(Math.PI / 4); x.fillRect(-6, -6, 12, 12); x.restore(); } } }, 30);
    if (o.body) { const q = isAr(o.body) ? ['﴿', '﴾'] : ['“', '”']; const quran = /سورة/.test(o.sub || ''); const txt = quran ? q[0] + ' ' + o.body + ' ' + q[1] : '«' + o.body + '»';
      add(T(isAr(o.body) ? txt : '“' + o.body + '”', 52, { fam: isAr(o.body) ? duaF : 'Nunito', wt: isAr(o.body) ? duaW : 500, maxW: cw * .9, maxLines: story ? 8 : 6, lh: 1.95, min: 30, color: th.ink }), 34); }
    if (o.sub) add(T(o.sub, 30, { maxLines: 1, color: th.acc, wt: 500 }), 22);
    const img = th.dark ? assets.logoDark : assets.logoLight, lw = wide ? 220 : 220 * big, lh = img ? lw * img.height / img.width : 80;
    add({ h: lh, draw(c, y) { if (img) x.drawImage(img, c - lw / 2, y, lw, lh); } }, 46);
  } else if (L === 'carousel') {
    const S = slidesOf(o);
    if (si === 0) {
      if (o.tag) pill(o.tag);
      if (o.title) add(T(o.title, 92, { fam: tf, wt: deco ? tw : 600, maxLines: 3, lh: 1.25, min: 50, color: th.ink }), 28);
      if (o.sub) add(T(o.sub, 40, { wt: 500, color: th.acc, maxLines: 2 }), 24);
      pulseB();
    } else if (!lastSlide) {
      const s = S[si - 1]; badge(String(si), 62 * big);
      add(T(s.t, 72, { wt: 600, maxLines: 2, lh: 1.3, min: 44, color: th.ink }), 34);
      if (s.d) add(T(s.d, 38, { maxW: cw * .92, maxLines: story ? 8 : 6, lh: 1.65 }), 26);
    } else {
      add(T(o.cta || (en ? 'Contact us' : 'تواصل معنا'), 84, { wt: 600, maxLines: 2, lh: 1.3, color: th.ink }), 0);
      add(T(en ? 'We are happy to answer your questions' : 'يسعدنا الرد على استفساراتكم', 38, { color: th.acc, wt: 500 }), 24);
      pulseB();
    }
    /* page dots and swipe hint */
    const dy = H - safeBot - (lastSlide ? fh + 50 : 80), gap = 30, sx0 = W / 2 - (nS - 1) * gap / 2;
    if (!lastSlide) for (let i = 0; i < nS; i++) { x.fillStyle = i === si ? th.acc : th.line; rr(x, sx0 + i * gap - (i === si ? 18 : 7), dy - 7, i === si ? 36 : 14, 14, 7); x.fill(); }
    if (si < nS - 1) { setFont(x, en ? 'Nunito' : 'Rubik', 500, 30); x.fillStyle = th.soft; x.direction = en ? 'ltr' : 'rtl'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(en ? 'Swipe  →' : 'اسحب للمزيد  ←', W - m, dy); }
  } else if (L === 'faq') {
    if (o.title) add(T(o.title, 80, { wt: 600, maxLines: 2, lh: 1.3, color: th.ink }), 0);
    const Q = slidesOf(o).slice(0, story ? 5 : 4), qs = Math.round(36 * big), as = Math.round(30 * big), lw = Math.min(cw, wide ? 1100 : 860);
    Q.forEach((q, i) => {
      const qb = T(q.t, 36, { wt: 600, maxW: lw - 90, maxLines: 2, lh: 1.4, color: th.ink }), ab = q.d ? T(q.d, 30, { maxW: lw - 90, maxLines: 3, lh: 1.55 }) : null;
      add({ h: qb.h + (ab ? ab.h + 8 : 0) + 30, draw(c, y) { x.fillStyle = th.dark ? 'rgba(242,243,238,.07)' : 'rgba(18,85,123,.05)'; rr(x, c - lw / 2, y, lw, qb.h + (ab ? ab.h + 8 : 0) + 30, 22); x.fill();
        const ar = isAr(q.t), bx = ar ? c + lw / 2 - 40 : c - lw / 2 + 40; x.fillStyle = th.acc; x.beginPath(); x.arc(bx, y + 15 + qb.h / 2, 20, 0, 7); x.fill(); setFont(x, ar ? 'Rubik' : 'Nunito', 700, 24); x.fillStyle = th.onAcc; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr'; x.fillText(ar ? 'س' : 'Q', bx, y + 17 + qb.h / 2);
        qb.draw(c + (ar ? -25 : 25), y + 15); if (ab) ab.draw(c + (ar ? -25 : 25), y + 23 + qb.h); } }, i ? 18 : 36);
    });
  } else if (L === 'project') {
    if (o.tag) pill(o.tag);
    if (o.title) add(T(o.title, 76, { wt: 600, maxLines: 2, lh: 1.3, color: th.ink }), 20);
    if (o.sub) add(T(o.sub, 34, { wt: 500, color: th.acc, maxLines: 1 }), 14);
    const gap = 24, pw = (Math.min(cw + 40, wide ? 1500 : 940) - gap) / 2, ph = Math.round(wide ? 300 : story ? 760 : o.fmt === 'square' ? 330 : 470);
    add({ h: ph, draw(c, y) { const R = c + gap / 2, L0 = c - gap / 2 - pw, en2 = en;
      [[en2 ? L0 : R, o.img2, en2 ? 'Before' : 'قبل'], [en2 ? R : L0, o.img, en2 ? 'After' : 'بعد']].forEach(([X, im, lab], i) => {
        x.save(); rr(x, X, y, pw, ph, 24); x.clip(); photoArea(x, im, X, y, pw, ph, th, i ? pz : { zoom: 1, px: 0, py: 0, en }); x.restore();
        setFont(x, en ? 'Nunito' : 'Rubik', 600, 30); const tw3 = x.measureText(lab).width + 44; x.fillStyle = i ? th.acc : (th.dark ? 'rgba(8,30,48,.75)' : 'rgba(242,243,238,.92)'); rr(x, X + pw / 2 - tw3 / 2, y + 20, tw3, 52, 26); x.fill();
        x.fillStyle = i ? th.onAcc : th.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = en ? 'ltr' : 'rtl'; x.fillText(lab, X + pw / 2, y + 47); }); } }, 34);
    if (o.body) add(T(o.body, 34, { maxW: cw * .92, maxLines: 3, lh: 1.6 }), 26);
  } else if (L === 'job' || L === 'event' || L === 'product') {
    if (o.tag) pill(o.tag);
    if (L === 'product') { const ph = Math.round(story ? 640 : wide ? 0 : o.fmt === 'square' ? 300 : 420); if (ph) { const pw = Math.min(cw, 880); add({ h: ph, draw(c, y) { x.save(); rr(x, c - pw / 2, y, pw, ph, 28); x.clip(); x.fillStyle = th.dark ? 'rgba(242,243,238,.94)' : '#FFFFFF'; x.fillRect(c - pw / 2, y, pw, ph);
      if (o.img) { const k = Math.min(pw * .86 / o.img.width, ph * .86 / o.img.height) * pz.zoom; x.drawImage(o.img, c - o.img.width * k / 2 + pz.px * pw * .2, y + ph / 2 - o.img.height * k / 2 + pz.py * ph * .2, o.img.width * k, o.img.height * k); } else photoArea(x, null, c - pw / 2, y, pw, ph, TH.light, pz); x.restore(); } }, 0); } }
    if (o.title) add(T(o.title, L === 'product' ? 70 : 82, { wt: 600, maxLines: 2, lh: 1.3, color: th.ink }), L === 'product' ? 36 : 26);
    if (o.sub) add(T(o.sub, 36, { wt: 500, color: th.acc, maxLines: 2 }), 16);
    if (o.body) add(T(o.body, 34, { maxW: cw * .92, maxLines: 3, lh: 1.6 }), 22);
    if (items.length) { if (L === 'job') checks(items, Math.round(34 * big)); else kv(items); }
    if (o.cta) ctaB(o.cta);
    qrB();
  } else {
    if (L === 'tip') { if (o.tag) pill(o.tag); if (o.num) badge(o.num, 70 * big); }
    else if (o.tag) pill(o.tag);
    if (L === 'service') { const ph = Math.round((story ? 620 : wide ? 0 : o.fmt === 'square' ? 300 : 420) * (o.scale ? 1 : 1)); if (ph) { const pw = Math.min(cw, 880); add({ h: ph, draw(c, y) { x.save(); rr(x, c - pw / 2, y, pw, ph, 28); x.clip(); photoArea(x, o.img, c - pw / 2, y, pw, ph, th, pz); x.restore(); } }, 0); } }
    if (o.title) add(T(o.title, L === 'photo' || L === 'service' ? 72 : 84, { fam: tf, wt: deco ? tw : 500, maxLines: L === 'announce' || L === 'tip' ? 3 : 2, lh: 1.3, min: 44, color: th.ink }), L === 'service' ? 40 : 26);
    if (o.sub) add(T(o.sub, 38, { wt: 500, maxLines: 2, lh: 1.45, min: 26, color: th.acc }), 22);
    if (o.body) add(T(o.body, 36, { maxW: cw * .92, maxLines: story ? 7 : 5, lh: 1.65, min: 24 }), 30);
    if (L === 'list' && items.length) { const rh = Math.round((items.length > 5 ? 62 : 76) * big), lw = Math.min(cw, wide ? 900 : 720);
      add({ h: rh * items.length, draw(c, y) { items.forEach((it, i) => { x.strokeStyle = th.line; x.lineWidth = 2; x.beginPath(); x.moveTo(c - lw / 2, y + rh * i); x.lineTo(c + lw / 2, y + rh * i); x.stroke();
        setFont(x, isAr(it) ? 'Rubik' : 'Nunito', 400, Math.round(36 * big)); x.fillStyle = th.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = isAr(it) ? 'rtl' : 'ltr'; x.fillText(it, c, y + rh * i + rh / 2 + 2); });
        x.beginPath(); x.moveTo(c - lw / 2, y + rh * items.length); x.lineTo(c + lw / 2, y + rh * items.length); x.stroke(); } }, 34); }
    if (L === 'service' && items.length) checks(items, Math.round(34 * big));
    if (o.cta && (L === 'announce' || L === 'service' || L === 'title')) ctaB(o.cta);
    qrB();
    if (L !== 'photo' && L !== 'service') pulseB();
  }
  let total = B.reduce((s, b) => s + b.h + b.gap, 0); const avail = bottom - top;
  if (total > avail) { const gs = B.reduce((s, b) => s + b.gap, 0), hs = total - gs, k = Math.max(.45, Math.min(1, (avail - hs) / (gs || 1))); B.forEach(b => b.gap *= k); total = hs + gs * k; }
  const fit = total > avail ? avail / total : 1;
  let y = top + Math.max(0, (avail - total) / 2);
  if (fit < 1) { x.save(); x.translate(cx * (1 - fit), top * (1 - fit)); x.scale(fit, fit); }
  B.forEach(b => { y += b.gap; b.draw(cx, y); y += b.h; });
  if (fit < 1) x.restore();
  if (showFoot) { if (story) { x.save(); x.translate(W / 2, footY); x.scale(1.08, 1.08); x.translate(-W / 2, -footY); footer(x, W, H, th, wide, footY, 92); x.restore(); } else footer(x, W, H, th, wide, footY, m); }
  if (o.badge && TH[o.badge] && o.badge !== o.theme) {
    const b = TH[o.badge], label = en && b.ge ? (b.big ? b.ge.tag : b.ge.title) : b.name, ar = isAr(label);
    setFont(x, ar ? 'Rubik' : 'Nunito', 600, 28); const tw2 = x.measureText(label).width, ic = b.icon ? 44 : 0, bw = tw2 + ic + (ic ? 58 : 44), bh = 64;
    const by = safeTop + (wide ? 76 : 70), bx = W - m - bw;
    x.save(); x.shadowColor = 'rgba(0,0,0,.18)'; x.shadowBlur = 16; x.fillStyle = b.dark ? b.sw[0] : '#FFFFFF'; rr(x, bx, by, bw, bh, bh / 2); x.fill(); x.restore();
    x.strokeStyle = b.acc; x.lineWidth = 2.5; rr(x, bx, by, bw, bh, bh / 2); x.stroke();
    if (ic) hicon(x, b.icon, ar ? bx + bw - 22 - ic / 2 : bx + 22 + ic / 2, by + bh / 2, ic, b.acc);
    x.fillStyle = b.dark ? b.ink : b.acc; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr'; x.textAlign = 'center';
    x.fillText(label, ar ? bx + (bw - ic - 14) / 2 : bx + ic + 14 + (bw - ic - 14) / 2, by + bh / 2 + 2);
  }
  return canvas;
}

window.ENCO = { FONTFILES: { Rubik: 'fonts/Rubik.ttf', Nunito: 'fonts/Nunito.ttf', 'Aref Ruqaa': 'fonts/ArefRuqaa.ttf', 'Reem Kufi': 'fonts/ReemKufi.ttf', Amiri: 'fonts/Amiri.ttf', 'Noto Naskh Arabic': 'fonts/NotoNaskh.ttf', 'Scheherazade New': 'fonts/Scheherazade.ttf' }, FMT, TH, LAYOUTS, HICONS, DUAS, FONTS, load, render, assets, slideCount, defaults };
})();
