// Peshqadamlar hayoti — Ma’lumotlar bazasi («Buxoro qo‘lyozmasi va Oltin siyoh»)
// Barcha sanalar, kunya-laqablar va sahih hadis/voqea manbalari (Buxoriy, Muslim, Termiziy, Abu Dovud, Ahmad) aniq saqlangan.

const APP_DATA = {
  "categories": [
    {
      "id": "sahobalar",
      "title": "Sahobalar",
      "subtitle": "37 ulug‘ sahoba • 6 toifa",
      "description": "Rasululloh (s.a.v.)ni iymon bilan ko‘rgan va islomda vafot etgan eng afzal avlod vakillari.",
      "icon": "shamsa",
      "hasSubgroups": true,
      "subgroups": [
        {
          "id": "xulafoi_roshidin",
          "title": "1. Xulafoi roshidinlar",
          "subtitle": "Ummatning eng afzal zotlari",
          "badge": "To‘rt xalifa"
        },
        {
          "id": "asharai_mubashshara_olti",
          "title": "2. Asharai mubashsharaning qolgan olti nafari",
          "subtitle": "Hayotlik chog‘ida jannat bashorati berilgan sahobalar",
          "badge": "Jannat bashorati"
        },
        {
          "id": "ahli_bayt_ayollar",
          "title": "3. Ahli Bayt va eng afzal ayol sahobalar",
          "subtitle": "Mo‘minlar onalari va Payg‘ambarimiz (s.a.v.) xonadoni",
          "badge": "Ahli Bayt"
        },
        {
          "id": "badr_qorilar_fiqh",
          "title": "4. Badr ahlining ulug‘lari, qorilar va fiqh peshvolari",
          "subtitle": "Ilk fidoyilar, vahiy kotiblari va qiroat-fiqh ustozlari",
          "badge": "Badr va ilm ahli"
        },
        {
          "id": "muksirun_hofizlar",
          "title": "5. Eng ko‘p hadis rivoyat qilganlar (Muksirun) va ilm hofizlari",
          "subtitle": "Sunnatni kelajak avlodlarga yetkazgan ulug‘ roviylar",
          "badge": "Muksirun"
        },
        {
          "id": "lashkarboshi_shoir",
          "title": "6. Islom lashkarboshisi va shoiri",
          "subtitle": "Shijoat va so‘z zakovati bilan xizmat qilgan sahobalar",
          "badge": "Qilich va qalam"
        }
      ]
    },
    {
      "id": "tobeinlar",
      "title": "Tobeinlar",
      "subtitle": "Ulug‘ tobeinlar hayoti",
      "description": "Sahobalarni ko‘rib, ulardan ilm, fiqh va go‘zal odob olgan ikkinchi avlod peshqadamlari.",
      "icon": "lamp",
      "hasSubgroups": false
    },
    {
      "id": "tabaa_tobeinlar",
      "title": "Tabaa tobeinlar",
      "subtitle": "Ilm zanjiri vorislari",
      "description": "Tobeinlardan ta’lim olib, Qur’on va Sunnat ilmini mustahkamlagan uchinchi avlod ulamolari.",
      "icon": "compass",
      "hasSubgroups": false
    },
    {
      "id": "mujtahid_imomlar",
      "title": "Mujtahid imomlar",
      "subtitle": "To‘rt buyuk mazhab imomi",
      "description": "Qur’on va Sunnat asosida islom fiqhini tizimga solgan to‘rt ulug‘ mujtahid imom.",
      "icon": "dome",
      "hasSubgroups": false
    },
    {
      "id": "muhaddislar",
      "title": "Muhaddislar",
      "subtitle": "Hadis ilmi peshqadamlari",
      "description": "Rasululloh (s.a.v.) hadislarini to‘plab, sahihini saralab bergan buyuk muhaddis imomlar.",
      "icon": "quill",
      "hasSubgroups": false
    },
    {
      "id": "mufassirlar",
      "title": "Mufassirlar",
      "subtitle": "Tafsir va bayon ulamolari",
      "description": "Qur’oni karim oyatlarining ma’nolarini sharhlab bergan buyuk tafsir imomlari.",
      "icon": "book",
      "hasSubgroups": false
    },
    {
      "id": "faqihlar",
      "title": "Faqihlar",
      "subtitle": "Fiqh va odob olimlari",
      "description": "Islom huquqi, odob-axloq va tarbiyaga oid mo‘tabar asarlar bitgan buyuk allomalar.",
      "icon": "scales",
      "hasSubgroups": false
    }
  ],
  "scholars": [
    /* ==================== 1-TOIFA: XULAFOI ROSHIDINLAR (1–4) ==================== */
    {
      "id": "abu_bakr",
      "categoryId": "sahobalar",
      "subgroupId": "xulafoi_roshidin",
      "name": "Abu Bakr Siddiq (r.a.)",
      "kunyaLaqab": "Siddiq, Atiq, Abu Bakr, 1-xalifa",
      "shortRole": "Siddiq • Atiq • 1-xalifa",
      "hijri": "Vafoti: 13-h.",
      "lifespan": "63 yosh",
      "rankBadge": "Xulafoi roshidin",
      "bio": {
        "fullName": "Abdulloh ibn Usmon (Abu Quhofa) at-Taymiy al-Qurashiy",
        "kunya": "Siddiq, Atiq, Abu Bakr, 1-xalifa",
        "lineage": "Quraysh qabilasining Banu Taym urug‘idan. Rasululloh (s.a.v.) bilan nasablari Murra ibn Ka’bda tutashadi.",
        "family": "Otalari Abu Quhofa, onalari Ummul Xayr. Farzandlari: Abdulloh, Abdurahmon, Muhammad, Asmo, Oisha (mo‘minlar onasi) va Ummu Kulsum.",
        "summary": "Erkaklardan birinchi bo‘lib iymon keltirgan, Rasululloh (s.a.v.)ning eng yaqin do‘stlari va hijratdagi hamrohlari. Payg‘ambarimiz (s.a.v.) vafotlaridan so‘ng musulmonlarning birinchi xalifasi bo‘lib, Qur’oni karimni ilk bor bir mushafga jamlash ishiga boshchilik qilganlar.",
        "keyFact": "Hijratda Savr g‘oridagi hamrohligi Qur’oni karimda zikr qilingan; Isro va Me’roj voqeasini hech ikkilanmay tasdiqlaganlari uchun «Siddiq» unvonini olganlar."
      },
      "stories": {
        "storyTitle": "Eng yaqin do‘stlik va Savr g‘oridagi hamrohlik",
        "storyText": "Abu Bakr Siddiq (r.a.) butun umrlarini Islom va Rasululloh (s.a.v.)ga sadoqat bilan o‘tkazdilar. Hijrat kechasi Payg‘ambarimiz (s.a.v.) bilan Savr g‘orida hamroh bo‘ldilar va bu sadoqat Qur’oni karimda abadiy zikr qilindi. Rasululloh (s.a.v.) vafotlaridan oldin u kishining qadrini barcha sahobalar oldida yuksak e’tirof etdilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Agar Rabbimdan o‘zga xalil (eng yaqin do‘st) tutganimda, albatta Abu Bakrni tutgan bo‘lardim.» (Buxoriy, Muslim). Hijratda Savr g‘oridagi hamrohligi Qur’onda zikr qilingan.",
        "source": "Buxoriy, Muslim",
        "lesson": "Haqiqiy do‘stlik qiyin damlarda sodiq qolish, haqiqatni ikkilanmay qo‘llab-quvvatlash va Allohga tavakkul qilishda namoyon bo‘ladi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Agar Rabbimdan o‘zga xalil tutganimda, albatta uni tutgan bo‘lardim», deb qaysi sahobani aytganlar?",
          "options": [
            "Abu Bakr Siddiq (r.a.)",
            "Umar ibn Xattob (r.a.)",
            "Usmon ibn Affon (r.a.)",
            "Ali ibn Abu Tolib (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan sahih hadisda Rasululloh (s.a.v.) Abu Bakr Siddiq (r.a.) haqida shunday marhamat qilganlar."
        },
        {
          "q": "Abu Bakr Siddiq (r.a.) nechanchi hijriy yilda vafot etganlar?",
          "options": [
            "11-h.",
            "13-h.",
            "23-h.",
            "35-h."
          ],
          "correct": 1,
          "explanation": "Birinchi xalifa Abu Bakr Siddiq (r.a.) hijriy 13-yilda 63 yoshlarida vafot etganlar."
        }
      ]
    },
    {
      "id": "umar_xattob",
      "categoryId": "sahobalar",
      "subgroupId": "xulafoi_roshidin",
      "name": "Umar ibn Xattob (r.a.)",
      "kunyaLaqab": "Al-Foruq, Abu Hafs, Amirul mo‘minin, 2-xalifa",
      "shortRole": "Al-Foruq • Amirul mo‘minin • 2-xalifa",
      "hijri": "Vafoti: 23-h.",
      "lifespan": "63 yosh",
      "rankBadge": "Xulafoi roshidin",
      "bio": {
        "fullName": "Umar ibn Xattob ibn Nufayl al-Adaviy al-Qurashiy",
        "kunya": "Al-Foruq, Abu Hafs, Amirul mo‘minin, 2-xalifa",
        "lineage": "Quraysh qabilasining Banu Adiy urug‘idan. Haq bilan botilni ajratuvchi bo‘lganlari uchun «Al-Foruq» deb atalganlar.",
        "family": "Otalari Xattob ibn Nufayl, onalari Hantama. Mashhur farzandlari: Abdulloh ibn Umar (r.a.) va mo‘minlar onasi Hafsa (r.a.).",
        "summary": "Islomning ikkinchi xalifasi. U kishining Islomga kirishlari musulmonlarga katta kuch-quvvat berdi. O‘n yillik xalifalik davrlarida adolatli boshqaruv, hijriy taqvim va davlat devonlarini yo‘lga qo‘ydilar.",
        "keyFact": "Musulmonlar tarixida ilk bor «Amirul mo‘minin» (mo‘minlar amiri) unvoni bilan atalgan va hijriy yil hisobini joriy qilgan zot."
      },
      "stories": {
        "storyTitle": "Shayton ham chetlab o‘tadigan haybat",
        "storyText": "Umar ibn Xattob (r.a.) haqiqat yo‘lida qat’iyatli, taqvoda mustahkam va adolatda tengsiz edilar. U kishining iymoni va salobati shunchalik yuksak ediki, Rasululloh (s.a.v.) shayton ham Umar yurgan yo‘ldan boshqa yo‘lga burilishini marhamat qilganlar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Ey Ibn Xattob, qaysi ko‘chadan yursang, shayton albatta sendan boshqa ko‘chadan yuradi.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Haqiqatda sobit turish, adolatli bo‘lish va yomonlikka qarshi qat’iyat ko‘rsatish insonni yuksak salobat egasi qiladi."
      },
      "quiz": [
        {
          "q": "Umar ibn Xattob (r.a.)ning «Al-Foruq» laqabi qanday ma’noni bildiradi?",
          "options": [
            "Ikki nur sohibi",
            "Haq bilan botilni ajratuvchi",
            "Ummatning ishonchli kishisi",
            "Allohning qilichi"
          ],
          "correct": 1,
          "explanation": "«Al-Foruq» — haq bilan botilni ajratuvchi degan ma’noni anglatadi."
        },
        {
          "q": "Rasululloh (s.a.v.) «Qaysi ko‘chadan yursang, shayton albatta sendan boshqa ko‘chadan yuradi», deb kimga aytganlar?",
          "options": [
            "Abu Bakr Siddiq (r.a.)",
            "Umar ibn Xattob (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Sa’d ibn Abu Vaqqos (r.a.)"
          ],
          "correct": 1,
          "explanation": "Bu sahih hadis Buxoriy va Muslim to‘plamlarida Umar ibn Xattob (r.a.) fazilati haqida rivoyat qilingan."
        }
      ]
    },
    {
      "id": "usmon_affon",
      "categoryId": "sahobalar",
      "subgroupId": "xulafoi_roshidin",
      "name": "Usmon ibn Affon (r.a.)",
      "kunyaLaqab": "Zunnurayn, Abu Amr, 3-xalifa",
      "shortRole": "Zunnurayn • Abu Amr • 3-xalifa",
      "hijri": "Vafoti: 35-h.",
      "lifespan": "82 yosh",
      "rankBadge": "Xulafoi roshidin",
      "bio": {
        "fullName": "Usmon ibn Affon ibn Abul Os al-Umaviy al-Qurashiy",
        "kunya": "Zunnurayn, Abu Amr, 3-xalifa",
        "lineage": "Qurayshning Banu Umayya urug‘idan. Rasululloh (s.a.v.) bilan nasablari Abdumanofda tutashadi.",
        "family": "Rasululloh (s.a.v.)ning ikki qizlari — avval Ruqayya (r.a.), so‘ng Ummu Kulsum (r.a.)ga uylanganlar.",
        "summary": "Islomning uchinchi xalifasi. O‘ta hayoli, yumshoq tabiatli va saxovatpesha sahoba. Habashiston va Madinaga hijrat qilganlar. Xalifalik davrlarida Qur’oni karim mushaflarini ko‘paytirib, yirik shaharlarga yuborganlar.",
        "keyFact": "Payg‘ambarimiz (s.a.v.)ning ikki qizlariga uylanganlari uchun «Zunnurayn» (ikki nur sohibi) deb atalganlar; Tabuk qo‘shinini o‘z hisoblaridan jihozlaganlar."
      },
      "stories": {
        "storyTitle": "Farishtalar ham hayo qilgan saxovatli zot",
        "storyText": "Usmon ibn Affon (r.a.) beqiyos hayo va saxovat sohibi edilar. Qiyinchilik davrida — Tabuk g‘azotida «Jayshul usra» (qiyinchilik qo‘shini)ni o‘z mablag‘lari hisobidan tuyalar, otlar va oziq-ovqat bilan jihozlab berdilar. U kishining go‘zal hayosi tufayli Rasululloh (s.a.v.) ham kiyimlarini tartibga keltirib kutib olardilar.",
        "quoteLabel": "Sahih hadis (Muslim)",
        "quoteText": "«Farishtalar hayo qilgan kishidan men ham hayo qilmayinmi?» (Muslim). Tabuk g‘azotida qiyinchilik qo‘shinini (Jayshul usra) o‘z hisobidan jihozlagan.",
        "source": "Muslim",
        "lesson": "Hayo va odob insonning eng go‘zal ziynatidir; boylik esa muhtojlar va ezgu ishlar yo‘lida sarflanganda qadr topadi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Farishtalar hayo qilgan kishidan men ham hayo qilmayinmi?» deb qaysi sahobani ta’riflaganlar?",
          "options": [
            "Usmon ibn Affon (r.a.)",
            "Abu Ubayda ibn Jarroh (r.a.)",
            "Talha ibn Ubaydulloh (r.a.)",
            "Abdurahmon ibn Avf (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Muslim rivoyat qilgan hadisda Rasululloh (s.a.v.) Usmon ibn Affon (r.a.)ning yuksak hayosini shunday e’tirof etganlar."
        },
        {
          "q": "Tabuk g‘azotidagi «Jayshul usra» (qiyinchilik qo‘shini)ni o‘z hisobidan jihozlagan sahoba kim?",
          "options": [
            "Usmon ibn Affon (r.a.)",
            "Ali ibn Abu Tolib (r.a.)",
            "Zubayr ibn Avvom (r.a.)",
            "Sa’d ibn Muoz (r.a.)"
          ],
          "correct": 0,
          "explanation": "Usmon ibn Affon (r.a.) Tabuk g‘azotida qo‘shinni o‘z mablag‘lari bilan jihozlab katta saxovat ko‘rsatganlar."
        }
      ]
    },
    {
      "id": "ali_abu_tolib",
      "categoryId": "sahobalar",
      "subgroupId": "xulafoi_roshidin",
      "name": "Ali ibn Abu Tolib (r.a.)",
      "kunyaLaqab": "Abu Turob, Abul Hasan, Asadulloh, 4-xalifa",
      "shortRole": "Abu Turob • Abul Hasan • Asadulloh • 4-xalifa",
      "hijri": "Vafoti: 40-h.",
      "lifespan": "63 yosh",
      "rankBadge": "Xulafoi roshidin",
      "bio": {
        "fullName": "Ali ibn Abu Tolib ibn Abdulmuttalib al-Hoshimiy",
        "kunya": "Abu Turob, Abul Hasan, Asadulloh, 4-xalifa",
        "lineage": "Qurayshning Banu Hoshim urug‘idan, Rasululloh (s.a.v.)ning amakivachchalari va kuyovlari.",
        "family": "Otalari Abu Tolib, onalari Fotima binti Asad. Rasululloh (s.a.v.)ning qizlari Fotima (r.a.)ga uylanganlar. Farzandlari: Hasan, Husayn, Zaynab va Ummu Kulsum.",
        "summary": "Yosh bolalar orasida birinchi bo‘lib Islomni qabul qilgan zot. Rasululloh (s.a.v.) tarbiyalarida ulg‘ayib, chuqur ilm, qozilik adolati va beqiyos shijoat bilan tanilganlar. Musulmonlarning to‘rtinchi xalifasi.",
        "keyFact": "Rasululloh (s.a.v.) Xaybar kunida bayroqni «Alloh va Uning Rasuli yaxshi ko‘radigan kishiga» berishlarini aytib, aynan Ali (r.a.)ni chaqirganlar."
      },
      "stories": {
        "storyTitle": "Xaybar bayroqdori",
        "storyText": "Xaybar qal’asi qamal qilingan kunlarda Rasululloh (s.a.v.) ertaga bayroqni Alloh va Uning Rasuli yaxshi ko‘radigan, o‘zi ham Alloh va Rasulini yaxshi ko‘radigan kishiga topshirishlarini e’lon qildilar. Barcha sahobalar bu sharafga yetishishni orzu qildi. Ertasi kuni Payg‘ambarimiz (s.a.v.) ko‘zlari og‘rib turgan Ali (r.a.)ni chaqirib duo qildilar, ko‘zlari darhol tuzaldi va bayroqni olib Xaybar fathiga boshchilik qildilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Xaybar kunida Rasululloh (s.a.v.): «Ertaga bayroqni Alloh va Uning Rasuli yaxshi ko‘radigan kishiga beraman», deb Alini chaqirganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Alloh va Uning Rasuliga bo‘lgan samimiy muhabbat insonga ham ilm, ham jasorat va buyuk sharaf baxsh etadi."
      },
      "quiz": [
        {
          "q": "Xaybar kunida Rasululloh (s.a.v.) bayroqni «Alloh va Uning Rasuli yaxshi ko‘radigan kishiga beraman», deb kimni chaqirganlar?",
          "options": [
            "Ali ibn Abu Tolib (r.a.)",
            "Hamza ibn Abdulmuttalib (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Ja’far ibn Abu Tolib (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Xaybar kunida bu buyuk sharaf Ali ibn Abu Tolib (r.a.)ga nasib etgan."
        },
        {
          "q": "Ali ibn Abu Tolib (r.a.)ning mashhur kunyalari qaysilar?",
          "options": [
            "Abu Turob va Abul Hasan",
            "Abu Hafs va Abu Amr",
            "Abu Is’hoq va Abul A’var",
            "Abu Sulaymon va Abul Valid"
          ],
          "correct": 0,
          "explanation": "Ali ibn Abu Tolib (r.a.) «Abu Turob» va «Abul Hasan» kunyalari hamda «Asadulloh» laqabi bilan mashhurlar."
        }
      ]
    },

    /* ==================== 2-TOIFA: ASHARAI MUBASHSHARANING QOLGAN OLTI NAFARI (5–10) ==================== */
    {
      "id": "abu_ubayda",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Abu Ubayda ibn Jarroh (r.a.)",
      "kunyaLaqab": "Aminul umma (Ummatning ishonchli kishisi), Abu Ubayda",
      "shortRole": "Aminul umma • Ummatning ishonchli kishisi",
      "hijri": "Vafoti: 18-h.",
      "lifespan": "58 yosh",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Omir ibn Abdulloh ibn al-Jarroh al-Fihriy al-Qurashiy",
        "kunya": "Aminul umma (Ummatning ishonchli kishisi), Abu Ubayda",
        "lineage": "Qurayshning Banul Horis ibn Fihr urug‘idan. Islomni ilk kunlarda qabul qilgan peshqadamlardan.",
        "family": "Habashistonga va Madinaga hijrat qilganlar, Badr va barcha g‘azotlarda qatnashganlar. Shom fathlariga boshchilik qilganlar.",
        "summary": "Omonatdorligi, kamtarligi, yumshoq xulqi va jasorati bilan barcha sahobalar hurmatini qozongan zot. Hijriy 18-yilda Shomdagi Amvos vabosida vafot etganlar.",
        "keyFact": "Najron ahli o‘zlariga eng ishonchli hakam so‘raganida, Rasululloh (s.a.v.) aynan Abu Ubayda (r.a.)ni yuborganlar."
      },
      "stories": {
        "storyTitle": "Ummatning eng ishonchli kishisi",
        "storyText": "Najron elchilari Rasululloh (s.a.v.)ning huzurlariga kelib, o‘zaro masalalarida adolat bilan hukm chiqaradigan eng ishonchli bir kishini yuborishni so‘radilar. Payg‘ambarimiz (s.a.v.) barcha sahobalar ichidan Abu Ubayda ibn Jarroh (r.a.)ni tanlab, u kishiga «Aminul umma» sharafli unvonini berdilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Har bir ummatning ishonchli kishisi bor, bu ummatning ishonchli kishisi Abu Ubaydadir.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Ishonchlilik va omonatga xiyonat qilmaslik — inson egallashi mumkin bo‘lgan eng oliy unvondir."
      },
      "quiz": [
        {
          "q": "«Aminul umma» (Ummatning ishonchli kishisi) unvoni qaysi sahobaga berilgan?",
          "options": [
            "Abu Ubayda ibn Jarroh (r.a.)",
            "Zubayr ibn Avvom (r.a.)",
            "Talha ibn Ubaydulloh (r.a.)",
            "Sa’id ibn Zayd (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan hadisda Rasululloh (s.a.v.) Abu Ubayda ibn Jarroh (r.a.)ni ummatning ishonchli kishisi deb ataganlar."
        }
      ]
    },
    {
      "id": "talha_ubaydulloh",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Talha ibn Ubaydulloh (r.a.)",
      "kunyaLaqab": "Talhatul xayr, Tirik shahid, Abu Muhammad",
      "shortRole": "Talhatul xayr • Tirik shahid • Abu Muhammad",
      "hijri": "Vafoti: 36-h.",
      "lifespan": "64 yosh atrofida",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Talha ibn Ubaydulloh ibn Usmon at-Taymiy al-Qurashiy",
        "kunya": "Talhatul xayr, Tirik shahid, Abu Muhammad",
        "lineage": "Qurayshning Banu Taym urug‘idan. Abu Bakr Siddiq (r.a.) da’vati bilan Islomni eng avval qabul qilgan sakkiz kishidan biri.",
        "family": "Otalari Ubaydulloh, onalari Sa’ba bint al-Hazramiy. O‘g‘illari Muhammad ibn Talha taqvodorligi bilan mashhur bo‘lgan.",
        "summary": "Nihoyatda saxiy va fidoyi sahoba. Rasululloh (s.a.v.) u kishini saxovatlari tufayli «Talhatul xayr» (yaxshilik Talhasi) va «Talhatul fayyoz» deb ataganlar.",
        "keyFact": "Uhud jangida Payg‘ambarimiz (s.a.v.)ni himoya qilib, o‘nlab jarohat olgan va «Tirik shahid» maqtoviga sazovor bo‘lganlar."
      },
      "stories": {
        "storyTitle": "Uhud kunidagi tirik qalqon",
        "storyText": "Uhud jangining eng og‘ir lahzasida mushriklar Rasululloh (s.a.v.) tomon o‘q yog‘dira boshladilar. Talha ibn Ubaydulloh (r.a.) Payg‘ambarimiz (s.a.v.)ning oldilariga o‘tib, o‘z tanalari va qo‘llari bilan o‘qlarni to‘sdilar. Natijada qo‘llari shol bo‘lib qoldi, ammo Rasululloh (s.a.v.)ni omon saqlab qoldilar.",
        "quoteLabel": "Sahih hadis (Termiziy)",
        "quoteText": "Uhud kunida Rasulullohni o‘z tanasi bilan o‘qlardan to‘sib, qo‘li shol bo‘lib qolgan. «Kim yer yuzida yurgan shahidni ko‘rmoqchi bo‘lsa, Talhaga qarasin.» (Termiziy)",
        "source": "Termiziy",
        "lesson": "Fidoyilik va mardlik — og‘ir damda yaqinlaringiz va haqiqat himoyasi uchun o‘zingizni ayamaslikdir."
      },
      "quiz": [
        {
          "q": "Uhud kunida Rasululloh (s.a.v.)ni o‘z tanasi bilan o‘qlardan to‘sgan «Tirik shahid» kim?",
          "options": [
            "Talha ibn Ubaydulloh (r.a.)",
            "Sa’id ibn Zayd (r.a.)",
            "Abdurahmon ibn Avf (r.a.)",
            "Abu Zar G‘iforiy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Termiziy rivoyat qilgan hadisda Rasululloh (s.a.v.) Talha ibn Ubaydulloh (r.a.)ni «yer yuzida yurgan shahid» deb ataganlar."
        }
      ]
    },
    {
      "id": "zubayr_avvom",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Zubayr ibn Avvom (r.a.)",
      "kunyaLaqab": "Havoriyu Rasulilloh, Abu Abdulloh",
      "shortRole": "Havoriyu Rasulilloh • Abu Abdulloh",
      "hijri": "Vafoti: 36-h.",
      "lifespan": "66 yosh atrofida",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Zubayr ibn al-Avvom ibn Xuvaylid al-Asadiy al-Qurashiy",
        "kunya": "Havoriyu Rasulilloh, Abu Abdulloh",
        "lineage": "Onalari Safiyya binti Abdulmuttalib — Rasululloh (s.a.v.)ning ammalari. Xadija (r.a.)ning jiyanlari.",
        "family": "Abu Bakr Siddiq (r.a.)ning qizlari Asmo (r.a.)ga uylanganlar. O‘g‘illari Abdulloh ibn Zubayr va Urva ibn Zubayr mashhur olim bo‘lganlar.",
        "summary": "16 yoshlarida Islomni qabul qilgan, Islom yo‘lida ilk bor qilich yalang‘ochlagan jasur sahoba. Habashiston va Madinaga hijrat qilgan, Badr va barcha g‘azotlarda qatnashgan.",
        "keyFact": "Rasululloh (s.a.v.) u kishiga «Havoriyu Rasulilloh» (Rasulullohning maxsus yordamchisi) degan buyuk unvonni berganlar."
      },
      "stories": {
        "storyTitle": "Payg‘ambarimiz (s.a.v.)ning havoriysi",
        "storyText": "Xandaq (Ahzob) g‘azotida Rasululloh (s.a.v.) Banu Qurayza qabilasi haqida xabar olib kelish uchun kim borishini uch marta so‘radilar. Har safar Zubayr ibn Avvom (r.a.) birinchi bo‘lib: «Men boraman, yo Rasululloh!» deb shay turdilar. Shunda Payg‘ambarimiz (s.a.v.) u kishining bu sadoqatini oliy unvon bilan taqdirladilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Har bir payg‘ambarning havoriysi (yordamchisi) bor, mening havoriyim Zubayrdir.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Xayrli ishga hamisha birinchi bo‘lib «men tayyorman!» deb javob berish insonni ishonchli yordamchiga aylantiradi."
      },
      "quiz": [
        {
          "q": "«Havoriyu Rasulilloh» (Rasulullohning yordamchisi) unvoniga qaysi sahoba sazovor bo‘lgan?",
          "options": [
            "Zubayr ibn Avvom (r.a.)",
            "Abu Ubayda ibn Jarroh (r.a.)",
            "Sa’d ibn Abu Vaqqos (r.a.)",
            "Ubay ibn Ka’b (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Rasululloh (s.a.v.) Zubayr ibn Avvom (r.a.)ni «mening havoriyim» deb ataganlar."
        }
      ]
    },
    {
      "id": "abdurahmon_avf",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Abdurahmon ibn Avf (r.a.)",
      "kunyaLaqab": "Abu Muhammad, halol tijorat va saxovat timsoli",
      "shortRole": "Abu Muhammad • Halol tijorat va saxovat timsoli",
      "hijri": "Vafoti: 32-h.",
      "lifespan": "75 yosh atrofida",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Abdurahmon ibn Avf ibn Abd Avf az-Zuhriy al-Qurashiy",
        "kunya": "Abu Muhammad, halol tijorat va saxovat timsoli",
        "lineage": "Qurayshning Banu Zuhra urug‘idan. Islomni ilk qabul qilgan sakkiz peshqadamdan biri.",
        "family": "Habashiston va Madinaga hijrat qilganlar. Umar (r.a.) xalifa saylash uchun tuzgan olti kishilik sho‘ro a’zosi bo‘lganlar.",
        "summary": "Halol mehnat, tijorat barakasi va cheksiz ehson timsoli. Madinaga hech narsasiz hijrat qilib, halol savdo orqali ulkan boylik orttirgan va uni musulmonlar manfaatiga sarflaganlar.",
        "keyFact": "Madinaga kelganlarida ansoriy birodarlari taklif qilgan tayyor boylikni emas, o‘z mehnati bilan halol kasb qilishni tanlaganlar."
      },
      "stories": {
        "storyTitle": "«Menga bozorning yo‘lini ko‘rsating»",
        "storyText": "Madinaga hijrat qilingach, Rasululloh (s.a.v.) Abdurahmon ibn Avf (r.a.)ni ansoriy sahoba Sa’d ibn Rabi’ (r.a.) bilan birodar qildilar. Sa’d (r.a.) yarim mol-mulkini bo‘lishishni taklif etganida, Abdurahmon ibn Avf (r.a.) unga baraka tilab duo qildilar va: «Menga bozorning yo‘lini ko‘rsating», dedilar. Qisqa vaqtda halol savdo bilan boyib, ko‘plab karvonlarni faqirlarga ehson qildilar.",
        "quoteLabel": "Sahih voqea (Buxoriy)",
        "quoteText": "Madinaga hijrat qilgach, ansoriy birodari taklif etgan yarim mol-mulkni rad etib: «Menga bozorning yo‘lini ko‘rsating», degan va halol tijorat bilan katta boylik orttirib, ko‘p ehson qilgan. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Tayyor narsaga ko‘z tikmasdan, o‘z mehnati va halol hunari bilan rizq topish hamda topganidan boshqalarga ehson qilish eng to‘g‘ri yo‘ldir."
      },
      "quiz": [
        {
          "q": "Madinaga hijrat qilgach, ansoriy birodari taklif etgan yarim mol-mulkni rad etib: «Menga bozorning yo‘lini ko‘rsating», degan sahoba kim?",
          "options": [
            "Abdurahmon ibn Avf (r.a.)",
            "Usmon ibn Affon (r.a.)",
            "Talha ibn Ubaydulloh (r.a.)",
            "Sa’id ibn Zayd (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyatiga ko‘ra, Abdurahmon ibn Avf (r.a.) halol mehnat va tijoratni tanlab, katta ehson sohibiga aylanganlar."
        }
      ]
    },
    {
      "id": "sad_abu_vaqqos",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Sa’d ibn Abu Vaqqos (r.a.)",
      "kunyaLaqab": "Abu Is’hoq, ilk o‘q otuvchi, Qodisiya qahramoni",
      "shortRole": "Abu Is’hoq • Ilk o‘q otuvchi • Qodisiya qahramoni",
      "hijri": "Vafoti: 55-h.",
      "lifespan": "80 yoshdan oshgan",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Sa’d ibn Molik (Abu Vaqqos) ibn Uhayb az-Zuhriy al-Qurashiy",
        "kunya": "Abu Is’hoq, ilk o‘q otuvchi, Qodisiya qahramoni",
        "lineage": "Qurayshning Banu Zuhra urug‘idan — Rasululloh (s.a.v.)ning onalari Omina (r.a.)ning urug‘idan bo‘lganlari uchun Payg‘ambarimiz u kishini «tog‘am» deb faxrlanardilar.",
        "family": "17 yoshlarida Islomni qabul qilgan ilk sahobalardan. Asharai mubashshara ichida eng oxiri vafot etgan zot.",
        "summary": "Islom yo‘lida ilk bor o‘q otgan mohir mergan, duosi mustajob sahoba va mashhur Qodisiya g‘alabasining bosh qo‘mondoni.",
        "keyFact": "Rasululloh (s.a.v.) Uhud kunida u kishiga «ota-onam senga fido bo‘lsin!» deb murojaat qilgan yagona sahobadirlar."
      },
      "stories": {
        "storyTitle": "«Otgin, ey Sa’d, ota-onam senga fido bo‘lsin!»",
        "storyText": "Sa’d ibn Abu Vaqqos (r.a.) juda mohir kamonchi edilar. Uhud jangida Rasululloh (s.a.v.) o‘z qo‘llari bilan sadoqdan o‘qlarni olib Sa’dga uzatib turdilar va: «Otgin, ey Sa’d, ota-onam senga fido bo‘lsin!» deb ruhlantirdilar. Keyinchalik Umar (r.a.) davrida Qodisiya fathiga rahbarlik qildilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Uhud kunida Rasululloh (s.a.v.) unga o‘q uzatib: «Otgin, ey Sa’d, ota-onam senga fido bo‘lsin!» deganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "O‘z kasbi va mahoratini mukammal egallash hamda uni ezgulik yo‘lida ishlatish insonni yuksak hurmatga sazovor qiladi."
      },
      "quiz": [
        {
          "q": "Uhud kunida Rasululloh (s.a.v.) kimga o‘q uzatib: «Otgin, ota-onam senga fido bo‘lsin!» deganlar?",
          "options": [
            "Sa’d ibn Abu Vaqqos (r.a.)",
            "Sa’d ibn Muoz (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Zubayr ibn Avvom (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Rasululloh (s.a.v.) bu ulug‘ e’tirofni Sa’d ibn Abu Vaqqos (r.a.)ga aytganlar."
        }
      ]
    },
    {
      "id": "said_zayd",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara_olti",
      "name": "Sa’id ibn Zayd (r.a.)",
      "kunyaLaqab": "Abul A’var, duosi mustajob sahoba",
      "shortRole": "Abul A’var • Duosi mustajob sahoba",
      "hijri": "Vafoti: 51-h.",
      "lifespan": "70 yoshdan oshgan",
      "rankBadge": "Asharai mubashshara",
      "bio": {
        "fullName": "Sa’id ibn Zayd ibn Amr ibn Nufayl al-Adaviy al-Qurashiy",
        "kunya": "Abul A’var, duosi mustajob sahoba",
        "lineage": "Qurayshning Banu Adiy urug‘idan. Otalari Zayd ibn Amr johiliyat davridayoq butlarga sig‘inmagan hanif zot bo‘lgan.",
        "family": "Umar ibn Xattob (r.a.)ning singillari Fotima binti Xattobga uylanganlar; Umar (r.a.)ning Islomga kirishiga ularning xonadonidagi Qur’on tilovati sabab bo‘lgan.",
        "summary": "Islomni eng ilk davrda qabul qilgan, taqvodor va duosi ijobat bo‘ladigan sahoba. Asharai mubashshara hadisini rivoyat qilgan zotlardan.",
        "keyFact": "Mazlum holatda qilgan duosi darhol ijobat bo‘lishi bilan tanilgan sahobadirlar."
      },
      "stories": {
        "storyTitle": "Mazlumning duosi va adolat",
        "storyText": "Kufada Arvo ismli bir ayol Sa’id ibn Zayd (r.a.)ga yerining bir qismini tortib oldi deb tuhmat qildi. Sa’id (r.a.) Payg‘ambarimiz (s.a.v.)dan eshitgan hadislarini eslatib, o‘zlarining haqligini aytdilar va: «Allohim, agar u yolg‘onchi bo‘lsa, ko‘zini ko‘r qil va o‘z yerida halok qil», deb duo qildilar. Oradan ko‘p o‘tmay, o‘sha ayol ko‘r bo‘lib, hovlisidagi quduqqa tushib halok bo‘ldi.",
        "quoteLabel": "Sahih voqea (Buxoriy, Muslim)",
        "quoteText": "Bir ayol unga yer masalasida tuhmat qilganida duobad qilgan, o‘sha ayol ko‘r bo‘lib, o‘z yeridagi quduqqa tushib halok bo‘lgan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Birovga tuhmat qilish va haqqiga xiyonat qilish og‘ir gunohdir; hamisha rostgo‘y va birovning haqqidan qo‘rquvchi bo‘ling."
      },
      "quiz": [
        {
          "q": "Yer masalasida tuhmat qilinganida duosi ijobat bo‘lgan Asharai mubashshara sahobasi kim?",
          "options": [
            "Sa’id ibn Zayd (r.a.)",
            "Zayd ibn Sobit (r.a.)",
            "Abu Dardo (r.a.)",
            "Jobir ibn Abdulloh (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslimda keltirilgan voqeada Sa’id ibn Zayd (r.a.)ning tuhmatchi ayolga qarshi duosi mustajob bo‘lgani rivoyat qilingan."
        }
      ]
    },

    /* ==================== 3-TOIFA: AHLI BAYT VA ENG AFZAL AYOL SAHOBALAR (11–15) ==================== */
    {
      "id": "xadija_xuvaylid",
      "categoryId": "sahobalar",
      "subgroupId": "ahli_bayt_ayollar",
      "name": "Xadija binti Xuvaylid (r.a.)",
      "kunyaLaqab": "Tohira, Kubro, Mo‘minlar onasi",
      "shortRole": "Tohira • Kubro • Mo‘minlar onasi",
      "hijri": "Vafoti: Hijratdan 3 yil avval",
      "lifespan": "65 yosh",
      "rankBadge": "Mo‘minlar onasi",
      "bio": {
        "fullName": "Xadija binti Xuvaylid ibn Asad al-Qurashiya",
        "kunya": "Tohira, Kubro, Mo‘minlar onasi",
        "lineage": "Qurayshning obro‘li va asilzoda xonadonidan. Johiliyat davridayoq pokligi uchun «Tohira» (pokiza) deb atalganlar.",
        "family": "Rasululloh (s.a.v.)ning birinchi va eng suyukli zavjalari. Payg‘ambarimiz (s.a.v.)ning barcha farzandlari (Ibrohimdan tashqari) u kishidan tug‘ilganlar.",
        "summary": "Insonlar ichida birinchi bo‘lib iymon keltirgan ulug‘ zot. Ilk vahiy kelgan paytda Rasululloh (s.a.v.)ga dalda berib, mol-mulki va qalbi bilan Islom da’vatini qo‘llab-quvvatlaganlar.",
        "keyFact": "Alloh taolo Jabroil (a.s.) orqali salom yo‘llagan va jannatdagi sokin uy bilan xushxabar bergan mo‘minlar onasidirlar."
      },
      "stories": {
        "storyTitle": "Allohdan kelgan salom va jannat xushxabari",
        "storyText": "Xadija onamiz (r.a.) Payg‘ambarimiz (s.a.v.)ga eng og‘ir sinovli Makka yillarida tinchlik, mehr va sadoqat bilan hamroh bo‘ldilar. Bir kuni Jabroil (a.s.) Rasululloh (s.a.v.)ning huzurlariga kelib: «Mana Xadija taom va ichimlik olib kelmoqda. U kelganida unga Rabbidan va mendan salom ayting hamda jannatda gavhardan qurilgan, shovqin va mashaqqat bo‘lmagan uy bilan xushxabar bering», dedilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Jabroil (a.s.) orqali Allohdan salom yo‘llangan va jannatda gavhardan bo‘lgan, shovqin va mashaqqat yo‘q uy bilan xushxabar berilgan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Oilada mehr-muhabbat, sokinlik va og‘ir damlarda bir-biriga dalda bo‘lish eng buyuk mukofotga loyiq fazilatdir."
      },
      "quiz": [
        {
          "q": "Jabroil (a.s.) orqali Allohdan salom yo‘llangan va jannatda gavhardan bo‘lgan uy bilan xushxabar berilgan mo‘minlar onasi kim?",
          "options": [
            "Xadija binti Xuvaylid (r.a.)",
            "Oisha binti Abu Bakr (r.a.)",
            "Fotima binti Muhammad (r.a.)",
            "Hafsa binti Umar (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan sahih hadisda bu buyuk xushxabar Xadija binti Xuvaylid (r.a.)ga berilgani keltirilgan."
        }
      ]
    },
    {
      "id": "fotima_muhammad",
      "categoryId": "sahobalar",
      "subgroupId": "ahli_bayt_ayollar",
      "name": "Fotima binti Muhammad (r.a.)",
      "kunyaLaqab": "Zahro, Ummu Abiha, Jannat ayollari sayyidasi",
      "shortRole": "Zahro • Ummu Abiha • Jannat ayollari sayyidasi",
      "hijri": "Vafoti: 11-h.",
      "lifespan": "29 yosh atrofida",
      "rankBadge": "Ahli Bayt",
      "bio": {
        "fullName": "Fotima az-Zahro binti Muhammad (s.a.v.)",
        "kunya": "Zahro, Ummu Abiha, Jannat ayollari sayyidasi",
        "lineage": "Rasululloh (s.a.v.) va Xadija onamiz (r.a.)ning kenja va eng suyukli qizlari.",
        "family": "Ali ibn Abu Tolib (r.a.)ning zavjalari. Farzandlari: Hasan, Husayn (jannat yigitlari sayyidlari), Zaynab va Ummu Kulsum.",
        "summary": "Yurish-turishi, so‘zlash odobi va go‘zal axloqida Rasululloh (s.a.v.)ga eng ko‘p o‘xshagan farzand. Otalariga nihoyatda mehribon bo‘lganlari uchun «Ummu Abiha» (otasining onasidek g‘amxo‘r) deb atalganlar. Payg‘ambarimiz (s.a.v.)dan olti oy o‘tib vafot etganlar.",
        "keyFact": "Rasululloh (s.a.v.) safarga chiqishdan oldin eng oxiri Fotima (r.a.) bilan xayrlashar, safardan qaytgach esa birinchi bo‘lib u kishini ziyorat qilardilar."
      },
      "stories": {
        "storyTitle": "«Fotima mening bir bo‘lagimdir»",
        "storyText": "Rasululloh (s.a.v.) qizlari Fotima (r.a.) kirib kelsalar, o‘rinlaridan turib kutib olar, peshonalaridan o‘pib o‘z o‘rinlariga o‘tqazardilar. Fotima (r.a.) ham otalariga xuddi shunday ehtirom ko‘rsatardilar. Payg‘ambarimiz (s.a.v.) u kishining hurmatini barcha ummatga ochiq e’lon qilganlar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Fotima mening bir bo‘lagimdir, uni g‘azablantirgan meni g‘azablantiribdi.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Ota-ona va farzand o‘rtasidagi chuqur mehr-oqibat va o‘zaro hurmat baxtli oilaning asosidir."
      },
      "quiz": [
        {
          "q": "«Fotima mening bir bo‘lagimdir» hadisi qaysi manbalarda rivoyat qilingan va Fotima (r.a.) nechanchi hijriy yilda vafot etganlar?",
          "options": [
            "Buxoriy va Muslim; 11-h.",
            "Abu Dovud; 23-h.",
            "Termiziy; 35-h.",
            "Ahmad; 58-h."
          ],
          "correct": 0,
          "explanation": "Bu hadis Buxoriy va Muslimda rivoyat qilingan; Fotima (r.a.) hijriy 11-yilda vafot etganlar."
        }
      ]
    },
    {
      "id": "oisha_abu_bakr",
      "categoryId": "sahobalar",
      "subgroupId": "ahli_bayt_ayollar",
      "name": "Oisha binti Abu Bakr (r.a.)",
      "kunyaLaqab": "Siddiqa, Humayro, Ummu Abdulloh, ulug‘ faqiha",
      "shortRole": "Siddiqa • Humayro • Ulug‘ faqiha",
      "hijri": "Vafoti: 58-h.",
      "lifespan": "66 yosh atrofida",
      "rankBadge": "Mo‘minlar onasi",
      "bio": {
        "fullName": "Oisha binti Abu Bakr Siddiq at-Taymiya al-Qurashiya",
        "kunya": "Siddiqa, Humayro, Ummu Abdulloh, ulug‘ faqiha",
        "lineage": "Abu Bakr Siddiq (r.a.) va Ummu Rumon (r.a.)ning qizlari. Rasululloh (s.a.v.)ning suyukli zavjalari.",
        "family": "Jiyanlari Abdulloh ibn Zubayrga nisbat berilib «Ummu Abdulloh» kunyasini olganlar. Ko‘plab sahobalar va tobeinlar u kishidan ilm olganlar.",
        "summary": "Islom tarixidagi eng buyuk faqiha va muhaddisa ayol. 2210 ta hadis rivoyat qilganlar. Katta sahobalar ham murakkab fiqhiy masalalarda u kishining huzurlariga kelib javob olishardi.",
        "keyFact": "Eng ko‘p hadis rivoyat qilgan (Muksirun) yetti sahobadan biri hamda fiqh, tafsir, tib va arab adabiyotida tengsiz olima."
      },
      "stories": {
        "storyTitle": "Ilm va fazilatda tengsiz mo‘minlar onasi",
        "storyText": "Oisha onamiz (r.a.) nihoyatda zakiy, o‘tkir xotirali va ilmga chanqoq edilar. Rasululloh (s.a.v.)ning uydagi hayotlari, ibodatlari va go‘zal axloqlarini ummatga mukammal yetkazib berdilar. Payg‘ambarimiz (s.a.v.) u kishining ayollar orasidagi yuksak maqomini go‘zal o‘xshatish bilan ta’riflaganlar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Oishaning boshqa ayollardan fazli sarid taomining boshqa taomlardan fazli kabidir.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Ilm o‘rganish, savol so‘rab chuqur anglash va o‘rganganini boshqalarga yetkazish qiz bolalar uchun ham, o‘g‘il bolalar uchun ham buyuk sharafdir."
      },
      "quiz": [
        {
          "q": "«Oishaning boshqa ayollardan fazli sarid taomining boshqa taomlardan fazli kabidir» hadisi kimning fazilati haqida?",
          "options": [
            "Oisha binti Abu Bakr (r.a.)",
            "Xadija binti Xuvaylid (r.a.)",
            "Fotima binti Muhammad (r.a.)",
            "Asmo binti Abu Bakr (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan ushbu hadis ulug‘ faqiha Oisha binti Abu Bakr (r.a.) fazilatlari haqidadir."
        }
      ]
    },
    {
      "id": "hamza_abdulmuttalib",
      "categoryId": "sahobalar",
      "subgroupId": "ahli_bayt_ayollar",
      "name": "Hamza ibn Abdulmuttalib (r.a.)",
      "kunyaLaqab": "Asadulloh, Sayyidush-shuhado, Abu Umora",
      "shortRole": "Asadulloh • Sayyidush-shuhado • Abu Umora",
      "hijri": "Vafoti: 3-h.",
      "lifespan": "58 yosh atrofida",
      "rankBadge": "Sayyidush-shuhado",
      "bio": {
        "fullName": "Hamza ibn Abdulmuttalib ibn Hoshim al-Qurashiy",
        "kunya": "Asadulloh, Sayyidush-shuhado, Abu Umora",
        "lineage": "Rasululloh (s.a.v.)ning amakilari va emikdosh birodarlari.",
        "family": "Makkada eng jasur, adolatparvar va hurmatli pahlavonlardan biri bo‘lganlar.",
        "summary": "Islomni qabul qilgan kunlaridan boshlab Rasululloh (s.a.v.) va musulmonlarning eng kuchli himoyachisiga aylanganlar. Badr g‘azotida beqiyos qahramonlik ko‘rsatib, hijriy 3-yilda Uhud g‘azotida shahid bo‘lganlar.",
        "keyFact": "Rasululloh (s.a.v.) u kishiga «Asadulloh» (Allohning sheri) va «Sayyidush-shuhado» (Shahidlar sayyidi) unvonlarini berganlar."
      },
      "stories": {
        "storyTitle": "Ka’ba yonidagi mardona himoya",
        "storyText": "Hamza (r.a.) ovdan qaytib kelayotganlarida, Abu Jahl Rasululloh (s.a.v.)ga ozor berib haqoratlaganini eshitib qoldilar. G‘azablanib to‘g‘ri Ka’ba yoniga bordilar, Abu Jahlning boshiga kamonlari bilan urib: «Men uning dinidaman, uning aytganini aytaman, kuching yetsa menga javob qaytar!» deya butun Quraysh oldida Islomni qabul qilganlarini e’lon qildilar. Uhud jangida esa shahid bo‘ldilar.",
        "quoteLabel": "Mashhur tarixiy voqea",
        "quoteText": "Abu Jahl Rasulullohga ozor berganini eshitib, Ka’ba yonida uni kamon bilan urib, Islomni qabul qilganini e’lon qilgan; Uhudda shahid bo‘lgan.",
        "source": "Siyrat va sahih manbalar",
        "lesson": "Zulmga befarq bo‘lmaslik, zaiflarni va haqiqatni mardlarcha himoya qilish haqiqiy jasorat belgisidir."
      },
      "quiz": [
        {
          "q": "«Sayyidush-shuhado» (Shahidlar sayyidi) va «Asadulloh» laqablari bilan tanilgan, Uhudda shahid bo‘lgan sahoba kim?",
          "options": [
            "Hamza ibn Abdulmuttalib (r.a.)",
            "Ja’far ibn Abu Tolib (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Sa’d ibn Muoz (r.a.)"
          ],
          "correct": 0,
          "explanation": "Rasululloh (s.a.v.)ning amakilari Hamza ibn Abdulmuttalib (r.a.) hijriy 3-yilda Uhudda shahid bo‘lganlar."
        }
      ]
    },
    {
      "id": "jafar_abu_tolib",
      "categoryId": "sahobalar",
      "subgroupId": "ahli_bayt_ayollar",
      "name": "Ja’far ibn Abu Tolib (r.a.)",
      "kunyaLaqab": "Ja’fari Tayyor, Zul-janohayn (ikki qanot sohibi), Abul masokin",
      "shortRole": "Ja’fari Tayyor • Zul-janohayn • Abul masokin",
      "hijri": "Vafoti: 8-h.",
      "lifespan": "40 yosh atrofida",
      "rankBadge": "Ahli Bayt",
      "bio": {
        "fullName": "Ja’far ibn Abu Tolib ibn Abdulmuttalib al-Hoshimiy",
        "kunya": "Ja’fari Tayyor, Zul-janohayn (ikki qanot sohibi), Abul masokin",
        "lineage": "Rasululloh (s.a.v.)ning amakivachchalari, Ali ibn Abu Tolib (r.a.)ning akalari.",
        "family": "Habashistonga hijrat qilgan musulmonlarning rahbari va Najoshiy huzuridagi so‘zlovchisi bo‘lganlar. Miskinlarga mehribonligi uchun «Abul masokin» deb atalganlar.",
        "summary": "Tashqi ko‘rinishi va go‘zal axloqi jihatidan Rasululloh (s.a.v.)ga juda o‘xshar edilar. Hijriy 8-yilda Mu’ta g‘azotida qo‘mondon sifatida bayroqni tutib qahramonlarcha shahid bo‘lganlar.",
        "keyFact": "Mu’ta jangida ikki qo‘llari kesilgach, Alloh taolo u kishiga jannatda uchadigan ikki qanot ato etgani haqida xushxabar berilgan."
      },
      "stories": {
        "storyTitle": "Mu’ta qahramoni va jannatdagi ikki qanot",
        "storyText": "Mu’ta g‘azotida Zayd ibn Horisa (r.a.) shahid bo‘lgach, bayroqni Ja’far ibn Abu Tolib (r.a.) qo‘lga oldilar. O‘ng qo‘llari kesilganda bayroqni chap qo‘llariga oldilar, chap qo‘llari ham kesilgach, bayroq yerga tushmasligi uchun ikki bilaklari bilan bag‘irlariga bosib turdilar va shahid bo‘ldilar. Rasululloh (s.a.v.) u kishiga jannatda ikki qanot berilganini xabar qildilar.",
        "quoteLabel": "Sahih hadis (Buxoriy)",
        "quoteText": "Mu’ta g‘azotida bayroqni tutib turib ikki qo‘li kesilgach, Alloh unga jannatda uchadigan ikki qanot ato etgani haqida xabar berilgan. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Zimmaga yuklatilgan omonat va burchga oxirigacha sodiq qolish insonga abadiy sharaf keltiradi."
      },
      "quiz": [
        {
          "q": "Mu’ta g‘azotida bayroqni tutib ikki qo‘li kesilgan va «Zul-janohayn» (ikki qanot sohibi) deb atalgan sahoba kim?",
          "options": [
            "Ja’far ibn Abu Tolib (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Hamza ibn Abdulmuttalib (r.a.)",
            "Solim Mavlo Abu Huzayfa (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyatiga ko‘ra, Ja’far ibn Abu Tolib (r.a.)ga jannatda uchadigan ikki qanot berilgani xabar qilingan."
        }
      ]
    },

    /* ==================== 4-TOIFA: BADR AHLINING ULUG‘LARI, QORILAR VA FIQH PESHVOLARI (16–28) ==================== */
    {
      "id": "sad_muoz",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Sa’d ibn Muoz (r.a.)",
      "kunyaLaqab": "Abu Amr, Avs qabilasi sayyidi",
      "shortRole": "Abu Amr • Avs qabilasi sayyidi",
      "hijri": "Vafoti: 5-h.",
      "lifespan": "37 yosh",
      "rankBadge": "Badr ahli",
      "bio": {
        "fullName": "Sa’d ibn Muoz ibn an-Nu’mon al-Ansoriy al-Avsiy",
        "kunya": "Abu Amr, Avs qabilasi sayyidi",
        "lineage": "Madinadagi Avs qabilasining ulug‘ boshlig‘i (sayyidi). Mus’ab ibn Umayr (r.a.) da’vati bilan Islomni qabul qilgan.",
        "family": "Islomni qabul qilgan kuniyoq butun Banu Abdulashhal urug‘i u kishining da’vati bilan Islomga kirgan.",
        "summary": "Badr, Uhud va Xandaq g‘azotlarida katta fidoyilik ko‘rsatgan ansorlar peshvosi. Atigi olti-yetti yil musulmon bo‘lib yashagan bo‘lsalar-da, iymonlari va xizmatlari beqiyos bo‘lgan.",
        "keyFact": "Xandaq g‘azotida olgan jarohatlari tufayli hijriy 5-yilda shahid bo‘lganlar va vafotlaridan Rahmonning Arshi titragan."
      },
      "stories": {
        "storyTitle": "Rahmonning Arshi titragan zot",
        "storyText": "Sa’d ibn Muoz (r.a.) Islomga kirganlaridan to vafotlarigacha bor kuchlarini Alloh va Uning Rasuliga xizmat qilishga bag‘ishladilar. Xandaq jangida o‘q tegib yaralandilar va hijriy 5-yilda 37 yoshlarida vafot etdilar. Rasululloh (s.a.v.) u kishining Alloh huzuridagi yuksak martabasini sahobalarga e’lon qildilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Sa’d ibn Muozning vafotidan Rahmonning Arshi titradi.» (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Umrning qisqaligi emas, balki uni iymon, samimiyat va ezgu amallar bilan qanday mazmunli o‘tkazish muhimdir."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Uning vafotidan Rahmonning Arshi titradi», deb qaysi sahoba haqida aytganlar?",
          "options": [
            "Sa’d ibn Muoz (r.a.)",
            "Sa’d ibn Abu Vaqqos (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Bilol ibn Raboh (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan sahih hadisda Avs qabilasi sayyidi Sa’d ibn Muoz (r.a.) haqida shunday marhamat qilingan."
        }
      ]
    },
    {
      "id": "musab_umayr",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Mus’ab ibn Umayr (r.a.)",
      "kunyaLaqab": "Al-Muqri’, Abu Abdulloh, Islomning ilk elchisi",
      "shortRole": "Al-Muqri’ • Islomning ilk elchisi",
      "hijri": "Vafoti: 3-h.",
      "lifespan": "40 yosh atrofida",
      "rankBadge": "Badr ahli",
      "bio": {
        "fullName": "Mus’ab ibn Umayr ibn Hoshim al-Abdariy al-Qurashiy",
        "kunya": "Al-Muqri’, Abu Abdulloh, Islomning ilk elchisi",
        "lineage": "Qurayshning eng boy va obro‘li xonadonlaridan birida ulg‘aygan yosh sahoba.",
        "family": "Onalari Xunos bint Molik. Makkaning eng ko‘rkam, eng chiroyli kiyingan va erka yigiti bo‘lgan.",
        "summary": "Islomni qabul qilgach, butun dabdabali hayotdan voz kechib ilm va da’vat yo‘lini tanlagan. Rasululloh (s.a.v.) u kishini hijratdan oldin Madinaga Qur’on o‘rgatish uchun ilk elchi («Al-Muqri’») qilib yuborganlar.",
        "keyFact": "Madina ahlining ommaviy Islomga kirishiga sababchi bo‘lgan, Badr va Uhud janglarida bayroqdorlik qilib, Uhudda shahid bo‘lgan."
      },
      "stories": {
        "storyTitle": "Dabdabadan fidoyilik cho‘qqisiga",
        "storyText": "Mus’ab ibn Umayr (r.a.) Makkada eng qimmat liboslar va eng xushbo‘y atirlarni ishlatadigan badavlat yigit edilar. Islom uchun barcha boylikdan kechdilar. Uhud jangida musulmonlar bayrog‘ini mahkam tutib shahid bo‘lganlarida, kafanlash uchun bittagina kalta chopondan boshqa hech narsalari yo‘q edi: boshlarini yopsalar oyoqlari, oyoqlarini yopsalar boshlari ochilib qolardi.",
        "quoteLabel": "Sahih voqea (Buxoriy)",
        "quoteText": "Makkada eng badavlat yigit bo‘lgani holda, Uhudda shahid bo‘lganda kafanlashga kiyimi yetmay, boshini yopsalar oyog‘i ochilib qolgan. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Insonning haqiqiy ulug‘ligi qimmat kiyim va boylikda emas, balki olijanob maqsad, ilm tarqatish va sadoqatdadir."
      },
      "quiz": [
        {
          "q": "Islomning ilk elchisi sifatida Madinaga yuborilgan va Uhudda shahid bo‘lganda kafanlashga kiyimi yetmagan sahoba kim?",
          "options": [
            "Mus’ab ibn Umayr (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Ubay ibn Ka’b (r.a.)",
            "Muoz ibn Jabal (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyat qilgan ushbu ibratli voqea Islomning ilk elchisi Mus’ab ibn Umayr (r.a.) haqidadir."
        }
      ]
    },
    {
      "id": "abdulloh_masud",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Abdulloh ibn Mas’ud (r.a.)",
      "kunyaLaqab": "Abu Abdurahmon, Ibn Ummi Abd, Kufa fiqh maktabi asoschisi",
      "shortRole": "Ibn Ummi Abd • Kufa fiqh maktabi asoschisi",
      "hijri": "Vafoti: 32-h.",
      "lifespan": "60 yoshdan oshgan",
      "rankBadge": "Buyuk faqih va qori",
      "bio": {
        "fullName": "Abdulloh ibn Mas’ud ibn G‘ofil al-Huzaliy",
        "kunya": "Abu Abdurahmon, Ibn Ummi Abd, Kufa fiqh maktabi asoschisi",
        "lineage": "Huzayl qabilasidan. Islomni eng avval qabul qilgan olti kishidan biri.",
        "family": "Onalariga nisbat berilib «Ibn Ummi Abd» deb atalganlar. Rasululloh (s.a.v.)ning doimiy xizmatlarida bo‘lganlar.",
        "summary": "Makkada Ka’ba yonida Qur’onni ilk bor ovoz chiqarib tilovat qilgan sahoba. Yetmishdan ortiq surani bevosita Rasululloh (s.a.v.) og‘izlaridan yod olganlar. Umar (r.a.) u kishini Kufaga muallim qilib yuborganlar va bu maktabdan keyinchalik Hanafiy fiqhi yetishib chiqqan.",
        "keyFact": "Rasululloh (s.a.v.) Qur’onni o‘rganishni tavsiya qilgan to‘rt buyuk qorining birinchisidirlar."
      },
      "stories": {
        "storyTitle": "Mezonda Uhud tog‘idan og‘ir oyoqlar",
        "storyText": "Bir kuni Abdulloh ibn Mas’ud (r.a.) Rasululloh (s.a.v.) uchun misvok uzish maqsadida daraxtga chiqdilar. Shamol esib kiyimlari ko‘tarilganda, boldirlari juda ingichka ekani ko‘rinib, ba’zi kishilar kulib yuborishdi. Shunda Rasululloh (s.a.v.) ularning kulgisini to‘xtatib, Ibn Mas’udning Alloh huzuridagi buyuk vaznini bayon qildilar.",
        "quoteLabel": "Sahih hadis (Ahmad)",
        "quoteText": "Oyoqlari ingichkaligiga kulgan sahobalarga Rasululloh: «Uning ikki oyog‘i mezonda Uhud tog‘idan og‘irdir», deganlar. (Ahmad)",
        "source": "Ahmad",
        "lesson": "Hech qachon birovning tashqi ko‘rinishi ustidan kulmang — insonning qadri qalbidagi iymoni, ilmi va yaxshi amallari bilan o‘lchanadi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Uning ikki oyog‘i mezonda Uhud tog‘idan og‘irdir», deb qaysi buyuk qori va faqih sahobani aytganlar?",
          "options": [
            "Abdulloh ibn Mas’ud (r.a.)",
            "Ubay ibn Ka’b (r.a.)",
            "Zayd ibn Sobit (r.a.)",
            "Abu Dardo (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Ahmad rivoyat qilgan hadisda Rasululloh (s.a.v.) Abdulloh ibn Mas’ud (r.a.) haqida shunday marhamat qilganlar."
        }
      ]
    },
    {
      "id": "ubay_kab",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Ubay ibn Ka’b (r.a.)",
      "kunyaLaqab": "Sayyidul qurro (Qorilar sayyidi), Abul Munzir",
      "shortRole": "Sayyidul qurro • Qorilar sayyidi • Abul Munzir",
      "hijri": "Vafoti: 30-h.",
      "lifespan": "60 yosh atrofida",
      "rankBadge": "Qorilar sayyidi",
      "bio": {
        "fullName": "Ubay ibn Ka’b ibn Qays al-Ansoriy al-Xazrajiy",
        "kunya": "Sayyidul qurro (Qorilar sayyidi), Abul Munzir",
        "lineage": "Madinaning Xazraj qabilasidan, Ikkinchi Aqaba bay’ati va Badr g‘azoti ishtirokchisi.",
        "family": "Rasululloh (s.a.v.)ning Madinadagi eng birinchi vahiy kotiblaridan biri bo‘lganlar.",
        "summary": "Sahobalar orasida Qur’oni karimni eng go‘zal va mukammal biluvchi qori. Umar ibn Xattob (r.a.) u kishini «Qorilar sayyidi» deb ulug‘laganlar. Qur’onni o‘rganish tavsiya qilingan to‘rt buyuk sahobadan biri.",
        "keyFact": "Alloh taolo Payg‘ambarimiz (s.a.v.)ga «Bayyina» surasini aynan Ubay ibn Ka’b (r.a.)ga o‘qib berishni buyurgan."
      },
      "stories": {
        "storyTitle": "«U Zot mening ismimni aytdimi?»",
        "storyText": "Bir kuni Rasululloh (s.a.v.) Ubay ibn Ka’b (r.a.)ga: «Alloh menga senga «Bayyina» surasini o‘qib berishimni buyurdi», dedilar. Ubay (r.a.) hayrat va cheksiz hayajon bilan: «Yo Rasululloh, U Zot mening ismimni aytdimi?» deb so‘radilar. Payg‘ambarimiz (s.a.v.): «Ha!» deganlarida, Ubay ibn Ka’b (r.a.) quvonch va shukronadan ko‘z yosh to‘kib yig‘lab yubordilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh: «Alloh menga senga «Bayyina» surasini o‘qib berishimni buyurdi», deganlarida, «U Zot mening ismimni aytdimi?» deb quvonchdan yig‘lagan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Qur’onni sevish, uni chiroyli o‘qish va hayotga tatbiq etish insonni Alloh huzurida ulug‘ darajaga ko‘taradi."
      },
      "quiz": [
        {
          "q": "Alloh taolo Rasululloh (s.a.v.)ga «Bayyina» surasini qaysi sahobaga o‘qib berishni buyurgan?",
          "options": [
            "Ubay ibn Ka’b (r.a.)",
            "Zayd ibn Sobit (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Salmon Forsiy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, «Sayyidul qurro» Ubay ibn Ka’b (r.a.) ushbu buyuk sharafga muyassar bo‘lganlar."
        }
      ]
    },
    {
      "id": "muoz_jabal",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Muoz ibn Jabal (r.a.)",
      "kunyaLaqab": "Abu Abdurahmon, halol va haromni eng yaxshi biluvchi",
      "shortRole": "Abu Abdurahmon • Halol va haromni eng yaxshi biluvchi",
      "hijri": "Vafoti: 18-h.",
      "lifespan": "33 yosh atrofida",
      "rankBadge": "Fiqh peshvosi",
      "bio": {
        "fullName": "Muoz ibn Jabal ibn Amr al-Ansoriy al-Xazrajiy",
        "kunya": "Abu Abdurahmon, halol va haromni eng yaxshi biluvchi",
        "lineage": "Madinaning Xazraj qabilasidan. 18 yoshida Islomni qabul qilib, Aqaba bay’ati va Badr g‘azotida qatnashgan.",
        "family": "Juda yosh bo‘lishiga qaramay, ilm va zakovati tufayli ummatning eng buyuk faqihlaridan biri bo‘lganlar.",
        "summary": "Rasululloh (s.a.v.) u kishini «Ummatim ichida halol va haromni eng yaxshi biluvchi» deb ta’riflaganlar hamda Yamanga muallim va qozi qilib yuborganlar. Hijriy 18-yilda Shomda vafot etganlar.",
        "keyFact": "Rasululloh (s.a.v.) u kishiga «Ey Muoz, Allohga qasamki, men seni yaxshi ko‘raman», deb har namozdan so‘ng zikr qilishni o‘rgatganlar."
      },
      "stories": {
        "storyTitle": "Payg‘ambarimiz (s.a.v.)ning samimiy muhabbati",
        "storyText": "Bir kuni Rasululloh (s.a.v.) Muoz ibn Jabal (r.a.)ning qo‘llaridan tutib: «Ey Muoz, Allohga qasamki, men seni yaxshi ko‘raman! Har bir namoz so‘ngida: «Allohim, Seni zikr qilishda, Senga shukr aytishda va Senga go‘zal ibodat qilishda menga madad bergin», deyishni tark etma», deb nasihat qildilar. Shuningdek, u kishini Yamanga qozi qilib yuborib, adolat va osonlashtirishni vasiyat qildilar.",
        "quoteLabel": "Sahih hadis (Abu Dovud)",
        "quoteText": "Rasululloh unga: «Ey Muoz, Allohga qasamki, men seni yaxshi ko‘raman», deganlar (Abu Dovud) va Yamanga qozi qilib yuborganlar.",
        "source": "Abu Dovud",
        "lesson": "Yoshlik paytidayoq chuqur ilm egallash, adolatli hukm chiqarish va Allohga doimiy shukr qilish insonni el-yurtga foydali qiladi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Allohga qasamki, men seni yaxshi ko‘raman», degan va Yamanga qozi qilib yuborgan sahoba kim?",
          "options": [
            "Muoz ibn Jabal (r.a.)",
            "Huzayfa ibn Yamon (r.a.)",
            "Abu Zar G‘iforiy (r.a.)",
            "Solim Mavlo Abu Huzayfa (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Abu Dovud rivoyat qilgan ushbu hadis «halol va haromni eng yaxshi biluvchi» Muoz ibn Jabal (r.a.) haqidadir."
        }
      ]
    },
    {
      "id": "zayd_sobit",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Zayd ibn Sobit (r.a.)",
      "kunyaLaqab": "Abu Sa’id, vahiy kotibi, meros ilmi peshvosi",
      "shortRole": "Abu Sa’id • Vahiy kotibi • Meros ilmi peshvosi",
      "hijri": "Vafoti: 45-h.",
      "lifespan": "56 yosh atrofida",
      "rankBadge": "Vahiy kotibi",
      "bio": {
        "fullName": "Zayd ibn Sobit ibn az-Zahhoq al-Ansoriy al-Xazrajiy",
        "kunya": "Abu Sa’id, vahiy kotibi, meros ilmi peshvosi",
        "lineage": "Madinaning Banu Najjor urug‘idan. Rasululloh (s.a.v.) Madinaga hijrat qilganlarida 11 yoshli zakiy bola bo‘lgan.",
        "family": "Yoshligidan Qur’on suralarini tez yod olib, Payg‘ambarimiz (s.a.v.)ning bosh vahiy kotibiga aylanganlar.",
        "summary": "Abu Bakr (r.a.) va Usmon (r.a.) xalifaliklari davrida Qur’oni karimni jamlash va nusxalash hay’atiga rahbarlik qilgan ulug‘ olim. Meros (faroiz) ilmida barcha sahobalarning peshvosi bo‘lganlar.",
        "keyFact": "Rasululloh (s.a.v.)ning buyruqlari bilan atigi 15 kun ichida yangi yozuv va tilni mukammal o‘rganib olganlar."
      },
      "stories": {
        "storyTitle": "15 kunda o‘rganilgan yozuv va Qur’on omonati",
        "storyText": "Rasululloh (s.a.v.) maktublarni ishonchli tarjima qilish uchun Zayd ibn Sobit (r.a.)ga yahudiylarning (suryoniy) yozuvini o‘rganishni buyurdilar. Zayd (r.a.) katta ishtiyoq bilan kirishib, atigi o‘n besh kun ichida uni mukammal egalladilar. Keyinchalik Abu Bakr (r.a.) va Usmon (r.a.) Qur’onni yagona mushafga jamlashdek eng ulkan vazifani aynan Zayd ibn Sobitga ishonib topshirdilar.",
        "quoteLabel": "Sahih voqea (Buxoriy)",
        "quoteText": "Rasulullohning buyrug‘i bilan 15 kun ichida suryoniy (yahudiy) yozuvini o‘rgangan (Buxoriy) hamda Qur’onni jamlash ishiga boshchilik qilgan.",
        "source": "Buxoriy",
        "lesson": "Chet tillarni va yozuvlarni yoshlikda qunt bilan o‘rganish insonni ummat va jamiyat uchun nihoyatda kerakli mutaxassisga aylantiradi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.)ning buyrug‘i bilan 15 kunda suryoniy (yahudiy) yozuvini o‘rgangan va Qur’onni jamlashga boshchilik qilgan sahoba kim?",
          "options": [
            "Zayd ibn Sobit (r.a.)",
            "Abdulloh ibn Mas’ud (r.a.)",
            "Abdulloh ibn Amr ibn Os (r.a.)",
            "Ubay ibn Ka’b (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyatiga ko‘ra, bu zakiy vahiy kotibi Zayd ibn Sobit (r.a.)dir."
        }
      ]
    },
    {
      "id": "solim_mavlo",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Solim Mavlo Abu Huzayfa (r.a.)",
      "kunyaLaqab": "To‘rt buyuk qoridan biri, Yamoma bayroqdori",
      "shortRole": "To‘rt buyuk qoridan biri • Yamoma bayroqdori",
      "hijri": "Vafoti: 12-h.",
      "lifespan": "40 yosh atrofida",
      "rankBadge": "Buyuk qori",
      "bio": {
        "fullName": "Solim ibn Ma’qil (Mavlo Abu Huzayfa) (r.a.)",
        "kunya": "To‘rt buyuk qoridan biri, Yamoma bayroqdori",
        "lineage": "Asli forslik bo‘lib, Abu Huzayfa (r.a.)ning ozod qilgan mavlolari va suyukli birodarlari.",
        "family": "Qur’onni mukammal yod olgani uchun hijratdan avvaloq Qubo masjidida muhojir sahobalarga (hatto Umar r.a.ga ham) imomlik qilganlar.",
        "summary": "Rasululloh (s.a.v.) «Qur’onni o‘rganinglar» deya tavsiya qilgan to‘rt ulug‘ qoridan biri. Abu Bakr (r.a.) davrida hijriy 12-yilda Yamoma jangida muhojirlar bayrog‘ini tutib shahid bo‘lganlar.",
        "keyFact": "Umar (r.a.) xalifalik masalasida: «Agar Solim Mavlo Abu Huzayfa tirik bo‘lganida, u kishini tayinlagan bo‘lardim», deya yuksak ehtirom bildirganlar."
      },
      "stories": {
        "storyTitle": "«Men Qur’onni ko‘targan yomon qori bo‘lib qolmay!»",
        "storyText": "Rasululloh (s.a.v.) ummatga Qur’onni to‘rt buyuk sahobadan — Ibn Mas’ud, Solim, Muoz va Ubay ibn Ka’bdan o‘rganishni tavsiya qilganlar. Yamoma jangida muhojirlar bayroqni Solimga topshirishganida: «Agar bayroqni qo‘ldan chiqarsam, Qur’on ahli uchun yomon namuna bo‘laman», deya bayroqni oxirgi nafasigacha mahkam tutib shahid bo‘ldilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "«Qur’onni to‘rt kishidan o‘rganinglar: Ibn Mas’ud, Solim, Muoz va Ubay ibn Ka’b.» (Buxoriy, Muslim). Yamoma jangida bayroqni mahkam tutib shahid bo‘lgan.",
        "source": "Buxoriy, Muslim",
        "lesson": "Islomda insonning millati yoki ijtimoiy kelib chiqishi emas, balki Qur’onga muhabbati, ilmi va sadoqati uni ulug‘laydi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) Qur’onni o‘rganishni tavsiya qilgan to‘rt qori qaysilar?",
          "options": [
            "Ibn Mas’ud, Solim, Muoz va Ubay ibn Ka’b",
            "Abu Hurayra, Anas, Jobir va Ibn Umar",
            "Xolid, Hamza, Ja’far va Zubayr",
            "Bilol, Salmon, Abu Zar va Huzayfa"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan sahih hadisda aynan Ibn Mas’ud, Solim, Muoz va Ubay ibn Ka’b (r.a.) tilga olingan."
        }
      ]
    },
    {
      "id": "bilol_raboh",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Bilol ibn Raboh (r.a.)",
      "kunyaLaqab": "Abu Abdulloh, Islomning ilk muazzini",
      "shortRole": "Abu Abdulloh • Islomning ilk muazzini",
      "hijri": "Vafoti: 20-h.",
      "lifespan": "60 yoshdan oshgan",
      "rankBadge": "Ilk muazzin",
      "bio": {
        "fullName": "Bilol ibn Raboh al-Habashiy (r.a.)",
        "kunya": "Abu Abdulloh, Islomning ilk muazzini",
        "lineage": "Asli habashistonlik bo‘lib, Makkada Islomni eng avval qabul qilgan yetti sahobadan biri.",
        "family": "Onalari Hamoma. Qattiq qiynoqlar ostida «Ahad, Ahad!» deb sobit turganlarida Abu Bakr Siddiq (r.a.) sotib olib ozod qilganlar.",
        "summary": "Badr va barcha g‘azotlar ishtirokchisi. Shirinzabon va jarangdor ovozlari tufayli Islom tarixidagi birinchi muazzin bo‘lganlar. Makka fathida Ka’ba tomida ilk bor azon aytganlar. Damashqda vafot etganlar.",
        "keyFact": "Har tahorat olganlaridan so‘ng ikki rakat nafl namoz o‘qish odatlari tufayli jannatda kavushlarining tovushi eshitilgan."
      },
      "stories": {
        "storyTitle": "Jannatda eshitilgan qadam tovushlari",
        "storyText": "Bir kuni bomdod namozida Rasululloh (s.a.v.) Bilol (r.a.)dan so‘radilar: «Ey Bilol, Islomda qilgan eng umidli amalingni aytgin, chunki men jannatda oldimda sening kavushing tovushini eshitdim». Bilol (r.a.): «Kechasi yo kunduzi qachon tahorat olsam, albatta Alloh nasib etganicha namoz o‘qiyman», deb javob berdilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh: «Ey Bilol, jannatda oldimda sening kavushing tovushini eshitdim», deganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Doimiy pokizalik, sabr va kichik ko‘rinsa-da muntazam bajariladigan ezgu odatlar insonga eng buyuk mukofot keltiradi."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Jannatda oldimda sening kavushing tovushini eshitdim», deb qaysi sahobaga xushxabar berganlar?",
          "options": [
            "Bilol ibn Raboh (r.a.)",
            "Salmon Forsiy (r.a.)",
            "Abu Zar G‘iforiy (r.a.)",
            "Abu Muso al-Ash’ariy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Rasululloh (s.a.v.) Islomning ilk muazzini Bilol ibn Raboh (r.a.)ga ushbu xushxabarni berganlar."
        }
      ]
    },
    {
      "id": "abu_zar_giforiy",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Abu Zar G‘iforiy (r.a.)",
      "kunyaLaqab": "Jundub ibn Junoda, eng rostgo‘y sahoba",
      "shortRole": "Jundub ibn Junoda • Eng rostgo‘y sahoba",
      "hijri": "Vafoti: 32-h.",
      "lifespan": "65 yosh atrofida",
      "rankBadge": "Rostgo‘ylik timsoli",
      "bio": {
        "fullName": "Jundub ibn Junoda al-G‘iforiy (Abu Zar)",
        "kunya": "Jundub ibn Junoda, eng rostgo‘y sahoba",
        "lineage": "G‘ifor qabilasidan. Makkaga o‘zi izlab kelib, Islomni eng avval qabul qilgan to‘rtinchi yoki beshinchi sahoba.",
        "family": "Butun G‘ifor qabilasining Islomga kirishiga sababchi bo‘lgan da’vatchi sahoba.",
        "summary": "Zuhd, qanoat va har qanday holatda haq so‘zni tap tortmay aytishda barchaga o‘rnak bo‘lgan ulug‘ sahoba. Madina yaqinidagi Rabaza mavzesida hijriy 32-yilda vafot etganlar.",
        "keyFact": "Rostgo‘yligi shunchalik yuksak ediki, Rasululloh (s.a.v.) u kishini yer yuzidagi eng rostgo‘y inson deb guvohlik berganlar."
      },
      "stories": {
        "storyTitle": "Eng rostgo‘y inson guvohnomasi",
        "storyText": "Abu Zar G‘iforiy (r.a.) Islomni qabul qilgan kuniyoq qo‘rqmasdan Masjidul Haromga chiqib shahodat kalimasini baland ovozda aytgan edilar. Butun umrlari davomida rostgo‘ylikdan chekinmadilar, hashamatga berilmadilar va Rasululloh (s.a.v.)ning oliy maqtovlariga sazovor bo‘ldilar.",
        "quoteLabel": "Sahih hadis (Termiziy)",
        "quoteText": "«Osmon ostida va yer ustida Abu Zardan ko‘ra rostgo‘yroq inson yo‘q.» (Termiziy)",
        "source": "Termiziy",
        "lesson": "Har qanday vaziyatda faqat rost so‘zlash va qanoatli yashash inson qalbini xotirjam, obro‘sini esa baland qiladi."
      },
      "quiz": [
        {
          "q": "«Osmon ostida va yer ustida undan ko‘ra rostgo‘yroq inson yo‘q» degan hadis qaysi sahoba haqida aytilgan?",
          "options": [
            "Abu Zar G‘iforiy (r.a.)",
            "Abu Dardo (r.a.)",
            "Huzayfa ibn Yamon (r.a.)",
            "Abu Muso al-Ash’ariy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Termiziy rivoyat qilgan ushbu hadis Abu Zar G‘iforiy (Jundub ibn Junoda) (r.a.) fazilati haqidadir."
        }
      ]
    },
    {
      "id": "salmon_forsiy",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Salmon Forsiy (r.a.)",
      "kunyaLaqab": "Abu Abdulloh, Salmonul xayr, haqiqat izlovchi",
      "shortRole": "Salmonul xayr • Haqiqat izlovchi",
      "hijri": "Vafoti: 36-h.",
      "lifespan": "Uzoq umr ko‘rgan",
      "rankBadge": "Haqiqat izlovchi",
      "bio": {
        "fullName": "Salmon al-Forsiy (Abu Abdulloh, Salmonul xayr)",
        "kunya": "Abu Abdulloh, Salmonul xayr, haqiqat izlovchi",
        "lineage": "Asli Isfahondan bo‘lib, haq dinni izlab Shom, Musul va Ammuriya shaharlarini kezgan.",
        "family": "Oxirgi payg‘ambar belgilarini eshitib Madinaga yo‘l olgan va yo‘lda qullikka sotilgan. Rasululloh (s.a.v.) va sahobalar yordamida ozod bo‘lganlar.",
        "summary": "Ilm, hikmat va harbiy zakovat sohibi. Xandaq g‘azotida Madinani himoya qilish uchun xandaq qazish g‘oyasini berganlar. Madoin shahrida hokimlik qilganlarida ham o‘z qo‘l mehnatlari (savat to‘qish) bilan kun kechirganlar.",
        "keyFact": "Rasululloh (s.a.v.) Xandaq kunida «Salmon bizning ahli baytimizdandir», deb u kishini ulug‘laganlar."
      },
      "stories": {
        "storyTitle": "Haqiqat sari uzoq safar va Xandaq g‘oyasi",
        "storyText": "Salmon Forsiy (r.a.) haqiqatni topish yo‘lida ota uyi, boylik va rohatdan voz kechib, ko‘p yillar mashaqqat va qullik azobini boshdan kechirdilar. Nihoyat Madinada Rasululloh (s.a.v.)ni topib iymon keltirdilar. Xandaq g‘azotida dushman ko‘p sonli qo‘shin bilan kelganida, Salmon (r.a.) Madina atrofida chuqur xandaq qazish taklifini berdilar va bu zukko tadbir musulmonlarni g‘alabaga olib keldi.",
        "quoteLabel": "Mashhur tarixiy voqea",
        "quoteText": "Haqiqat izlab qullik mashaqqatlarini boshdan kechirgan; Xandaq g‘azotida Madina atrofida xandaq qazish g‘oyasini bergan.",
        "source": "Sahih siyrat va hadis manbalari",
        "lesson": "Haqiqat va ilm izlashda charchamang; foydali tajriba va zukko g‘oyalar butun jamiyatni katta xavfdan asrab qolishi mumkin."
      },
      "quiz": [
        {
          "q": "Xandaq g‘azotida Madina atrofida xandaq qazish g‘oyasini qaysi sahoba bergan?",
          "options": [
            "Salmon Forsiy (r.a.)",
            "Huzayfa ibn Yamon (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Abu Ubayda ibn Jarroh (r.a.)"
          ],
          "correct": 0,
          "explanation": "Salmon Forsiy (r.a.) ushbu mudofaa usulini taklif qilganlar va Rasululloh (s.a.v.) uni ma’qullaganlar."
        }
      ]
    },
    {
      "id": "huzayfa_yamon",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Huzayfa ibn Yamon (r.a.)",
      "kunyaLaqab": "Abu Abdulloh, Sohibus-sir (Rasulullohning sirdoshi)",
      "shortRole": "Sohibus-sir • Rasulullohning sirdoshi",
      "hijri": "Vafoti: 36-h.",
      "lifespan": "70 yosh atrofida",
      "rankBadge": "Sohibus-sir",
      "bio": {
        "fullName": "Huzayfa ibn al-Yamon (Hisil ibn Jobir) al-Absiy",
        "kunya": "Abu Abdulloh, Sohibus-sir (Rasulullohning sirdoshi)",
        "lineage": "G‘atafonning Abs urug‘idan, Madina ansorlari bilan ittifoqchi bo‘lib yashaganlar.",
        "family": "Otalari Yamon ham sahoba bo‘lib, Uhud g‘azotida shahid bo‘lganlar.",
        "summary": "Rasululloh (s.a.v.)ning sirlarini omonat saqlagan «Sohibus-sir» sahoba. Fitnalar va ulardan saqlanish yo‘llari haqida eng ko‘p hadis so‘rab o‘rganganlar. Usmon (r.a.)ga Qur’on qiroatini bir xil mushafga jamlash zarurligi haqida maslahat berganlar.",
        "keyFact": "Munofiqlarning ro‘yxatini bilgan yagona sahoba bo‘lib, bu sirni umrining oxirigacha qat’iy omonat saqlaganlar."
      },
      "stories": {
        "storyTitle": "Xandaq tunidagi jasoratli vazifa",
        "storyText": "Xandaq g‘azotining sovuq va shamolli tunida Rasululloh (s.a.v.) dushman qarorgohidan xabar olib kelish uchun Huzayfa ibn Yamon (r.a.)ni tanlab yubordilar. Huzayfa (r.a.) dushmanlar orasiga sezdirmay kirib, hatto Abu Sufyonning yonida o‘tirib ularning rejasini eshitdilar va Rasululloh (s.a.v.)ning buyruqlariga to‘liq amal qilib, salomat qaytib xabar yetkazdilar.",
        "quoteLabel": "Sahih voqea (Muslim)",
        "quoteText": "Xandaq tunida dushman qarorgohiga kirib, Abu Sufyonning yonida o‘tirib xabar olib kelgan (Muslim); munofiqlar ro‘yxatini bilgan yagona sahoba.",
        "source": "Muslim",
        "lesson": "Sir saqlay bilish, berilgan topshiriqni aniq bajarish va qiyin paytda vahimaga tushmaslik ishonchli insonning belgisidir."
      },
      "quiz": [
        {
          "q": "«Sohibus-sir» (Rasulullohning sirdoshi) unvoni bilan tanilgan va Xandaq tunida dushman qarorgohidan xabar olib kelgan sahoba kim?",
          "options": [
            "Huzayfa ibn Yamon (r.a.)",
            "Salmon Forsiy (r.a.)",
            "Zubayr ibn Avvom (r.a.)",
            "Abu Zar G‘iforiy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Muslim rivoyat qilgan ushbu jasoratli voqea Huzayfa ibn Yamon (r.a.) haqidadir."
        }
      ]
    },
    {
      "id": "abu_dardo",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Abu Dardo (r.a.)",
      "kunyaLaqab": "Uvaymir ibn Zayd, Hakimul umma (Ummat hakimi)",
      "shortRole": "Uvaymir ibn Zayd • Hakimul umma",
      "hijri": "Vafoti: 32-h.",
      "lifespan": "70 yosh atrofida",
      "rankBadge": "Ummat hakimi",
      "bio": {
        "fullName": "Uvaymir ibn Zayd (yoki Omir) al-Ansoriy al-Xazrajiy (Abu Dardo)",
        "kunya": "Uvaymir ibn Zayd, Hakimul umma (Ummat hakimi)",
        "lineage": "Madinaning Xazraj qabilasidan. Islomga kirgach, butun qalbini ilm, hikmat va ibodatga bag‘ishlagan.",
        "family": "Zavjalari Ummu Dardo ham mashhur faqiha va muhaddisa bo‘lgan. Shom (Damashq)ning birinchi qozisi va Qur’on muallimi bo‘lganlar.",
        "summary": "Chuqur hikmatli so‘zlari va taqvosi sababli «Hakimul umma» (Ummat hakimi) unvonini olgan ulug‘ sahoba. Damashq masjidida minglab tolibi ilmlarga Qur’on o‘rgatganlar.",
        "keyFact": "Rasululloh (s.a.v.) u kishini Salmon Forsiy (r.a.) bilan birodar qilganlar va bu do‘stlik muvozanatli hayot maktabiga aylangan."
      },
      "stories": {
        "storyTitle": "Har bir haq egasiga haqqini berish hikmati",
        "storyText": "Abu Dardo (r.a.) kechalari uxlamay namoz o‘qir, kunduzlari esa har kuni ro‘za tutib, o‘zlarini nihoyatda qiynar edilar. Birodarlari Salmon Forsiy (r.a.) ziyoratga kelib buni ko‘rgach: «Albatta Rabbingning senda haqqi bor, o‘z nafsingning ham haqqi bor, ahli-oilangning ham haqqi bor — har bir haq egasiga o‘z haqqini bergin!» deb nasihat qildilar. Bu gap Rasululloh (s.a.v.)ga yetkazilganda, Payg‘ambarimiz: «Salmon to‘g‘ri aytdi», deb tasdiqladilar.",
        "quoteLabel": "Sahih hadis (Buxoriy)",
        "quoteText": "Ibodatda o‘zini qiynaganida birodari Salmon Forsiy unga ahli-oilasi va nafsining ham haqqi borligini aytgan, Rasululloh esa: «Salmon to‘g‘ri aytdi», deb tasdiqlaganlar. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Hayotda muvozanat juda muhim: ibodat, o‘qish, dam olish va oilaga mehr ko‘rsatish — barchasining o‘z vaqti va haqqi bor."
      },
      "quiz": [
        {
          "q": "«Hakimul umma» (Ummat hakimi) unvoniga ega bo‘lgan va birodari Salmon Forsiy bilan muvozanatli hayot haqida ibratli voqeasi Buxoriyda kelgan sahoba kim?",
          "options": [
            "Abu Dardo (r.a.)",
            "Abu Muso al-Ash’ariy (r.a.)",
            "Muoz ibn Jabal (r.a.)",
            "Abu Zar G‘iforiy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyat qilgan ushbu mashhur voqea Abu Dardo (Uvaymir ibn Zayd) (r.a.) va Salmon Forsiy (r.a.) o‘rtasida bo‘lib o‘tgan."
        }
      ]
    },
    {
      "id": "abu_muso_ashariy",
      "categoryId": "sahobalar",
      "subgroupId": "badr_qorilar_fiqh",
      "name": "Abu Muso al-Ash’ariy (r.a.)",
      "kunyaLaqab": "Abdulloh ibn Qays, go‘zal qiroat sohibi",
      "shortRole": "Abdulloh ibn Qays • Go‘zal qiroat sohibi",
      "hijri": "Vafoti: 44-h.",
      "lifespan": "63 yosh atrofida",
      "rankBadge": "Go‘zal qiroat sohibi",
      "bio": {
        "fullName": "Abdulloh ibn Qays ibn Sulaym al-Ash’ariy (Abu Muso)",
        "kunya": "Abdulloh ibn Qays, go‘zal qiroat sohibi",
        "lineage": "Yamanning Ash’ariylar qabilasidan. Makkada Islomni qabul qilib, Habashistonga hijrat qilgan va Xaybar fathida Madinaga yetib kelganlar.",
        "family": "Rasululloh (s.a.v.) u kishini Muoz ibn Jabal (r.a.) bilan birga Yamanga muallim va voliy qilib yuborganlar.",
        "summary": "Sahobalar ichida eng ta’sirli va yoqimli ovoz bilan Qur’on tilovat qiluvchi buyuk qori va faqih. Basra hamda Kufa shaharlarida voliy va ustoz sifatida xizmat qilganlar.",
        "keyFact": "Umar ibn Xattob (r.a.) ko‘pincha u kishiga: «Ey Abu Muso, bizga Rabbimizni eslatgin!» der va u kishining Qur’on qiroatini tinglab ko‘z yosh to‘kardilar."
      },
      "stories": {
        "storyTitle": "Dovud (a.s.) oilasining go‘zal ovozidan nasiba",
        "storyText": "Bir kecha Rasululloh (s.a.v.) Abu Muso al-Ash’ariy (r.a.)ning nihoyatda mayin va ta’sirli ovoz bilan Qur’on tilovat qilayotganlarini tinglab to‘xtab qoldilar. Ertasi kuni u kishiga: «Kecha sening qiroatingni tinglaganimni ko‘rganingda edi! Darhaqiqat, senga Dovud (a.s.) oilasining naylaridan bir nay (go‘zal ovoz) berilgan», deya maqtadilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh uning qiroatini eshitib: «Darhaqiqat, senga Dovud (a.s.) oilasining naylaridan bir nay (go‘zal ovoz) berilgan», deganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Alloh bergan chiroyli ovoz va iste’dodni Qur’on tilovati va ezgu so‘zlar yo‘lida ishlatish eng go‘zal shukrdir."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) «Senga Dovud (a.s.) oilasining naylaridan bir nay (go‘zal ovoz) berilgan», deb qaysi sahobaning qiroatini maqtaganlar?",
          "options": [
            "Abu Muso al-Ash’ariy (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Ubay ibn Ka’b (r.a.)",
            "Hasson ibn Sobit (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Rasululloh (s.a.v.) ushbu maqtovni Abu Muso al-Ash’ariy (Abdulloh ibn Qays) (r.a.)ga aytganlar."
        }
      ]
    },

    /* ==================== 5-TOIFA: ENG KO‘P HADIS RIVOYAT QILGANLAR (MUKSIRUN) VA ILM HOFIZLARI (29–35) ==================== */
    {
      "id": "abdulloh_umar",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Abdulloh ibn Umar (r.a.)",
      "kunyaLaqab": "Abu Abdurahmon, sunnatga ergashish timsoli (2630 hadis)",
      "shortRole": "Abu Abdurahmon • Sunnatga ergashish timsoli (2630 hadis)",
      "hijri": "Vafoti: 73-h.",
      "lifespan": "84 yosh",
      "rankBadge": "Muksirun • 2630 hadis",
      "bio": {
        "fullName": "Abu Abdurahmon Abdulloh ibn Umar ibn al-Xattob al-Qurashiy",
        "kunya": "Abu Abdurahmon, sunnatga ergashish timsoli (2630 hadis)",
        "lineage": "Ikkinchi xalifa Umar ibn Xattob (r.a.)ning o‘g‘illari, mo‘minlar onasi Hafsa (r.a.)ning inilari.",
        "family": "Bolalik chog‘ida otalari bilan Islomni qabul qilib Madinaga hijrat qilgan. Badr va Uhudda yoshligi tufayli qaytarilib, Xandaqdan boshlab barcha g‘azotlarda qatnashganlar.",
        "summary": "Abu Hurayra (r.a.)dan keyin eng ko‘p hadis (2630 ta) rivoyat qilgan ulug‘ sahoba. Payg‘ambarimiz (s.a.v.)ning har bir sunnatlariga o‘ta sinchkovlik va muhabbat bilan ergashishi bilan mashhur.",
        "keyFact": "Madinada 60 yil davomida odamlarga fatvo berib, ilm va odob tarqatgan buyuk faqih va muhaddis."
      },
      "stories": {
        "storyTitle": "Tungi namozni tark etmagan yigit",
        "storyText": "Yosh Abdulloh ibn Umar (r.a.) tush ko‘rib, opasi Hafsa (r.a.) orqali Rasululloh (s.a.v.)ga aytib berdi. Shunda Payg‘ambarimiz (s.a.v.): «Abdulloh naqadar yaxshi yigit, qaniydi tungi namozni o‘qisa», dedilar. Shu birgina tavsiyadan so‘ng Abdulloh ibn Umar (r.a.) butun umri davomida kechasi kam uxlab, tahajjud namozini kanda qilmadi.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh: «Abdulloh naqadar yaxshi yigit, qaniydi tungi namozni o‘qisa», deganlaridan so‘ng umri davomida kechasi kam uxlagan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Ustoz va ulug‘larning bitta ezgu nasihatini darhol hayotga tatbiq etish insonni umrbod barakali qiladi."
      },
      "quiz": [
        {
          "q": "2630 ta hadis rivoyat qilgan va Rasulullohning «Qaniydi tungi namozni o‘qisa» degan so‘zlaridan keyin kechasi kam uxlagan sahoba kim?",
          "options": [
            "Abdulloh ibn Umar (r.a.)",
            "Abdulloh ibn Abbos (r.a.)",
            "Abdulloh ibn Amr ibn Os (r.a.)",
            "Anas ibn Molik (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, bu sunnatga ergashish timsoli Abdulloh ibn Umar (r.a.)dir."
        }
      ]
    },
    {
      "id": "abdulloh_abbos",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Abdulloh ibn Abbos (r.a.)",
      "kunyaLaqab": "Abul Abbos, Hibrul umma, Tarjumonul Qur’on",
      "shortRole": "Hibrul umma • Tarjumonul Qur’on",
      "hijri": "Vafoti: 68-h.",
      "lifespan": "71 yosh",
      "rankBadge": "Tarjumonul Qur’on",
      "bio": {
        "fullName": "Abul Abbos Abdulloh ibn al-Abbos ibn Abdulmuttalib al-Hoshimiy",
        "kunya": "Abul Abbos, Hibrul umma, Tarjumonul Qur’on",
        "lineage": "Rasululloh (s.a.v.)ning amakivachchalari. Hijratdan uch yil avval Makkada tug‘ilganlar.",
        "family": "Rasululloh (s.a.v.) vafot etganlarida hali o‘smir yoshida bo‘lsalar-da, tinimsiz ilm olib katta sahobalardan 1660 ta hadis va Qur’on tafsirini o‘rganganlar.",
        "summary": "«Hibrul umma» (Ummatning dengizdek olimi) va «Tarjumonul Qur’on» (Qur’on tarjimoni — mufassiri) unvonlari sohibi. Umar ibn Xattob (r.a.) yosh bo‘lishiga qaramay u kishini Badr ahli qatorida maslahat majlisiga o‘tqazardilar.",
        "keyFact": "Rasululloh (s.a.v.)ning hikmat va Qur’on ta’vilini o‘rganish haqidagi maxsus duolariga sazovor bo‘lganlar."
      },
      "stories": {
        "storyTitle": "Payg‘ambarimiz (s.a.v.)ning ilm duosi",
        "storyText": "Yosh Abdulloh ibn Abbos (r.a.) Rasululloh (s.a.v.)ga xizmat qilishga va ilm o‘rganishga juda oshiq edi. Bir kuni Payg‘ambarimiz (s.a.v.) uni mehr bilan bag‘irlariga bosib: «Allohim, unga hikmatni (va Qur’on ta’vilini) o‘rgatgin!» deb duo qildilar. Shu barakali duo va o‘zining tinimsiz intilishi tufayli Ibn Abbos (r.a.) ummatning eng buyuk mufassiriga aylandi.",
        "quoteLabel": "Sahih hadis (Buxoriy)",
        "quoteText": "Rasululloh uni bag‘rilariga bosib: «Allohim, unga hikmatni (va Qur’on ta’vilini) o‘rgatgin!» deb duo qilganlar. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Yoshlikda ilm izlashda g‘ayratli bo‘ling: ota-ona va ustozlar duosi hamda tinimsiz mehnat insonni ilm dengiziga aylantiradi."
      },
      "quiz": [
        {
          "q": "«Hibrul umma» va «Tarjumonul Qur’on» unvonlari qaysi ulug‘ sahobaga tegishli?",
          "options": [
            "Abdulloh ibn Abbos (r.a.)",
            "Abdulloh ibn Mas’ud (r.a.)",
            "Abdulloh ibn Umar (r.a.)",
            "Jobir ibn Abdulloh (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyat qilgan duo barakasidan Abdulloh ibn Abbos (r.a.) «Hibrul umma» va «Tarjumonul Qur’on» deb ulug‘langanlar."
        }
      ]
    },
    {
      "id": "abu_hurayra",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Abu Hurayra (r.a.)",
      "kunyaLaqab": "Abdurahmon ibn Saxr, eng ko‘p hadis roviysi (5374 hadis)",
      "shortRole": "Abdurahmon ibn Saxr • 5374 hadis roviysi",
      "hijri": "Vafoti: 59-h.",
      "lifespan": "78 yosh atrofida",
      "rankBadge": "Muksirun • 5374 hadis",
      "bio": {
        "fullName": "Abdurahmon ibn Saxr ad-Davsiy al-Yamaniy (Abu Hurayra)",
        "kunya": "Abdurahmon ibn Saxr, eng ko‘p hadis roviysi (5374 hadis)",
        "lineage": "Yamanning Davs qabilasidan. Hijriy 7-yili Xaybar g‘azoti vaqtida Islomni qabul qilib Madinaga kelganlar.",
        "family": "Mushukchalarga mehribon bo‘lganlari uchun «Abu Hurayra» kunyasi bilan mashhur bo‘lganlar. Onalariga nihoyatda yaxshilik qiluvchi farzand edilar.",
        "summary": "Atigi to‘rt yilga yaqin Rasululloh (s.a.v.) bilan birga yashagan bo‘lsalar-da, Ahli Suffa safida doimo Payg‘ambarimiz yonlarida yurib, barcha sahobalar ichida eng ko‘p — 5374 ta hadis rivoyat qilganlar.",
        "keyFact": "Sakkiz yuzdan ortiq sahoba va tobeinlar u kishidan hadis eshitib rivoyat qilganlar."
      },
      "stories": {
        "storyTitle": "Unutilmas xotira mo‘jizasi",
        "storyText": "Abu Hurayra (r.a.) bir kuni: «Yo Rasululloh, sizdan ko‘p hadis eshitaman, lekin ba’zilarini unutib qo‘yaman», deb shikoyat qildilar. Shunda Payg‘ambarimiz (s.a.v.): «Ridoingni (ustki kiyimingni) yoygin», dedilar. Abu Hurayra ridolarini yoydilar, Rasululloh (s.a.v.) qo‘llari bilan go‘yo nimadir solgandek harakat qilib duo qildilar va: «Endi uni ko‘ksingga bos!» dedilar. Abu Hurayra (r.a.) aytadilar: «O‘shandan keyin birorta ham hadisni unutmaganman!»",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Hadislarni unutib qo‘yishidan shikoyat qilganida, Rasululloh ridosini yoydirib duo qilganlar; shundan so‘ng biror hadisni unutmagan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Ilmga chin dildan bog‘lanish, darsni qoldirmaslik va Allohdan o‘tkir xotira so‘rab duo qilish katta yutuqqa olib boradi."
      },
      "quiz": [
        {
          "q": "Eng ko‘p hadis (5374 ta) rivoyat qilgan sahoba kim va u kishining asl ismi nima?",
          "options": [
            "Abu Hurayra (r.a.) — Abdurahmon ibn Saxr",
            "Anas ibn Molik (r.a.) — Abu Hamza",
            "Abu Sa’id al-Xudriy (r.a.) — Sa’d ibn Molik",
            "Abu Zar G‘iforiy (r.a.) — Jundub ibn Junoda"
          ],
          "correct": 0,
          "explanation": "Abu Hurayra (Abdurahmon ibn Saxr) (r.a.) 5374 ta hadis bilan eng ko‘p hadis rivoyat qilgan sahobadir."
        }
      ]
    },
    {
      "id": "anas_molik",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Anas ibn Molik (r.a.)",
      "kunyaLaqab": "Abu Hamza, Xodimu Rasulilloh (2286 hadis)",
      "shortRole": "Abu Hamza • Xodimu Rasulilloh (2286 hadis)",
      "hijri": "Vafoti: 93-h.",
      "lifespan": "103 yosh atrofida",
      "rankBadge": "Muksirun • 2286 hadis",
      "bio": {
        "fullName": "Abu Hamza Anas ibn Molik ibn an-Nazr al-Ansoriy al-Xazrajiy",
        "kunya": "Abu Hamza, Xodimu Rasulilloh (2286 hadis)",
        "lineage": "Madinaning Banu Najjor urug‘idan. Rasululloh (s.a.v.) Madinaga kelganlarida 10 yoshli bola edilar.",
        "family": "Onalari Ummu Sulaym (r.a.) u kishini Payg‘ambarimiz (s.a.v.) xizmatlariga topshirganlar. O‘n yil davomida Rasululloh (s.a.v.)ning yonlarida xizmat qilganlar.",
        "summary": "2286 ta hadis rivoyat qilgan uchinchi eng ko‘p hadis roviysi. Payg‘ambarimiz (s.a.v.)ning go‘zal xulqlari haqida: «O‘n yil xizmat qildim, biror marta ham «uf» demadilar», deb guvohlik berganlar. Basrada vafot etgan eng oxirgi sahobalardan.",
        "keyFact": "Rasululloh (s.a.v.)ning duolari barakasidan umri uzoq, farzandlari ko‘p va bog‘lari yiliga ikki marta hosil beradigan barakali bo‘lgan."
      },
      "stories": {
        "storyTitle": "Ona iltimosi va baraka duosi",
        "storyText": "Anas (r.a.)ning onalari Ummu Sulaym (r.a.) Payg‘ambarimiz (s.a.v.)dan: «Yo Rasululloh, xodimingiz Anasning haqqiga duo qiling!» deb iltimos qildi. Rasululloh (s.a.v.) u kishiga uzoq umr, ko‘p farzand, mo‘l rizq va baraka tilab duo qildilar. Bu duo to‘liq ijobat bo‘lib, Anas (r.a.) yuz yoshdan oshib, yuzlab nabira-chevaralar ko‘rib yashadilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh: «Allohim, uning moli va farzandlarini ko‘paytir va bergan narsalaringga baraka ber», deb duo qilganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Yoshlikdan kattalar va ustozlar xizmatida odobli bo‘lish, ota-onaning duosini olish hayotga bitmas-tuganmas baraka olib kiradi."
      },
      "quiz": [
        {
          "q": "10 yil davomida Rasululloh (s.a.v.)ga xizmat qilgan «Xodimu Rasulilloh» (2286 hadis roviysi) kim?",
          "options": [
            "Anas ibn Molik (r.a.)",
            "Jobir ibn Abdulloh (r.a.)",
            "Zayd ibn Sobit (r.a.)",
            "Abu Hurayra (r.a.)"
          ],
          "correct": 0,
          "explanation": "Anas ibn Molik (r.a.) 10 yoshlaridan boshlab 10 yil Payg‘ambarimiz (s.a.v.)ga xizmat qilganlar va 2286 hadis rivoyat qilganlar."
        }
      ]
    },
    {
      "id": "jobir_abdulloh",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Jobir ibn Abdulloh (r.a.)",
      "kunyaLaqab": "Abu Abdulloh, Madina muftiysi (1540 hadis)",
      "shortRole": "Abu Abdulloh • Madina muftiysi (1540 hadis)",
      "hijri": "Vafoti: 78-h.",
      "lifespan": "94 yosh",
      "rankBadge": "Muksirun • 1540 hadis",
      "bio": {
        "fullName": "Abu Abdulloh Jobir ibn Abdulloh ibn Amr al-Ansoriy as-Salamiy",
        "kunya": "Abu Abdulloh, Madina muftiysi (1540 hadis)",
        "lineage": "Madinaning Xazraj qabilasidan. Otalari Abdulloh (r.a.) bilan Ikkinchi Aqaba bay’atida qatnashgan.",
        "family": "Otalari Uhudda shahid bo‘lgach, yetti (yoki to‘qqiz) singlisining tarbiyasini o‘z zimmasiga olib g‘amxo‘rlik qilgan fidoyi aka.",
        "summary": "1540 ta hadis rivoyat qilgan, umrining oxirlarida Masjidun Nabaviyda ilm halqasi yuritgan Madina muftiysi. Rasululloh (s.a.v.) bilan 19 ta g‘azotda ishtirok etganlar.",
        "keyFact": "Bitta hadisni eshitish va tekshirish uchun Madinadan Misrga (Abdulloh ibn Unays huzuriga) bir oylik tuya safariga chiqqanlar."
      },
      "stories": {
        "storyTitle": "Xandaq kunidagi barakali taom",
        "storyText": "Xandaq qazilayotgan ocharchilik kunlarida Jobir (r.a.) Rasululloh (s.a.v.)ning qattiq och qolganlarini ko‘rib, uyida bor ozgina arpa va bitta uloqchadan taom tayyorlatdi va Payg‘ambarimizni bir necha kishi bilan mehmonga chaqirdi. Rasululloh (s.a.v.) esa butun Xandaq ahlini — ming kishilik qo‘shinni chaqirdilar. Payg‘ambarimizning duolari va barakalari bilan o‘sha ozgina taom ming kishining barchasini to‘ydirib, hatto qozon to‘la ortib qoldi.",
        "quoteLabel": "Sahih voqea (Buxoriy, Muslim)",
        "quoteText": "Xandaq g‘azotida u tayyorlagan ozgina taom Rasulullohning barakasi bilan ming kishilik qo‘shinga yetib, ortib qolgan. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Mezbonlik va baham ko‘rishda qalb kengligi bo‘lsa, Alloh oz narsaga ham cheksiz baraka ato etadi."
      },
      "quiz": [
        {
          "q": "Xandaq g‘azotida tayyorlagan ozgina taomi Rasululloh (s.a.v.)ning barakasi bilan ming kishilik qo‘shinga yetgan Madina muftiysi kim?",
          "options": [
            "Jobir ibn Abdulloh (r.a.)",
            "Abu Sa’id al-Xudriy (r.a.)",
            "Anas ibn Molik (r.a.)",
            "Abdulloh ibn Umar (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan ushbu mashhur baraka voqeasi Jobir ibn Abdulloh (r.a.)ning xonadonida sodir bo‘lgan."
        }
      ]
    },
    {
      "id": "abu_said_xudriy",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Abu Sa’id al-Xudriy (r.a.)",
      "kunyaLaqab": "Sa’d ibn Molik al-Xudriy, Madina faqihi (1170 hadis)",
      "shortRole": "Sa’d ibn Molik • Madina faqihi (1170 hadis)",
      "hijri": "Vafoti: 74-h.",
      "lifespan": "84 yosh atrofida",
      "rankBadge": "Muksirun • 1170 hadis",
      "bio": {
        "fullName": "Sa’d ibn Molik ibn Sinon al-Ansoriy al-Xudriy (Abu Sa’id)",
        "kunya": "Sa’d ibn Molik al-Xudriy, Madina faqihi (1170 hadis)",
        "lineage": "Madinaning Xazraj qabilasidan. Otalari Molik ibn Sinon Uhud g‘azotida shahid bo‘lgan.",
        "family": "Uhudda 13 yoshli bo‘lgani uchun jangga qo‘yilmagan, Xandaq va undan keyingi o‘n ikki g‘azotda ishtirok etgan.",
        "summary": "1170 ta hadis rivoyat qilgan Muksirun sahobalaridan biri va Madinaning yetuk yosh faqihlaridan. O‘tkir fahm va haqgo‘yligi bilan ko‘plab shogirdlar yetishtirganlar.",
        "keyFact": "Fotiha surasining shifo (ruqya) ekani haqidagi mashhur sahih hadisni rivoyat qilgan sahobadirlar."
      },
      "stories": {
        "storyTitle": "Fotiha surasi bilan shifo",
        "storyText": "Abu Sa’id al-Xudriy (r.a.) va bir guruh sahobalar safarda bir qabila yoniga qo‘nishdi. O‘sha qabila boshlig‘ini ilon (chayon) chaqib oldi va hech bir muolaja foyda bermadi. Sahobalardan biri Fotiha surasini o‘qib dam solganida, qabila boshlig‘i darhol tuzalib o‘rnidan turdi. Madinaga qaytib buni Rasululloh (s.a.v.)ga aytganlarida, Payg‘ambarimiz tabassum qilib: «Uning ruqya (shifo) ekanini qayerdan bilding?» deb buni ma’qulladilar.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Safarda ilon chaqqan qabila boshlig‘iga Fotiha surasi bilan ruqya qilib tuzatgani va Rasululloh buni ma’qullaganlari. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Qur’oni karim suralarini, ayniqsa Fotiha surasini ma’nosi bilan yodlash qalbga ham, tanga ham shifo va tinchlik beradi."
      },
      "quiz": [
        {
          "q": "Safarda ilon chaqqan qabila boshlig‘iga Fotiha surasi bilan ruqya qilingani haqidagi mashhur voqea qaysi Madina faqihi bilan bog‘liq?",
          "options": [
            "Abu Sa’id al-Xudriy (r.a.)",
            "Abu Hurayra (r.a.)",
            "Abdulloh ibn Abbos (r.a.)",
            "Abu Dardo (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyat qilgan bu voqea 1170 hadis roviysi Abu Sa’id al-Xudriy (Sa’d ibn Molik) (r.a.) tomonidan yetkazilgan."
        }
      ]
    },
    {
      "id": "abdulloh_amr_os",
      "categoryId": "sahobalar",
      "subgroupId": "muksirun_hofizlar",
      "name": "Abdulloh ibn Amr ibn Os (r.a.)",
      "kunyaLaqab": "Abu Muhammad, «As-Sodiqa» sahifasi muallifi",
      "shortRole": "Abu Muhammad • «As-Sodiqa» sahifasi muallifi",
      "hijri": "Vafoti: 65-h.",
      "lifespan": "72 yosh",
      "rankBadge": "Hadis kotibi",
      "bio": {
        "fullName": "Abu Muhammad Abdulloh ibn Amr ibn al-Os as-Sahmiy al-Qurashiy",
        "kunya": "Abu Muhammad, «As-Sodiqa» sahifasi muallifi",
        "lineage": "Qurayshning Banu Sahm urug‘idan. Otalari Amr ibn Os (r.a.)dan oldinroq Islomni qabul qilgan.",
        "family": "Ilmga, kitobatga va tungi ibodatga nihoyatda berilgan olim sahoba bo‘lgan.",
        "summary": "Rasululloh (s.a.v.)dan maxsus ruxsat olib, eshitgan hadislarini bevosita yozib borgan sahoba. U kishining yozgan hadis to‘plami tarixda «As-Sodiqa» sahifasi nomi bilan mashhur.",
        "keyFact": "Abu Hurayra (r.a.) ham u kishining hadislarni yozib borgani tufayli ko‘proq hadis bilishini ochiq e’tirof etgan."
      },
      "stories": {
        "storyTitle": "Ilmni yozib saqlash fazilati",
        "storyText": "Abdulloh ibn Amr ibn Os (r.a.) Rasululloh (s.a.v.)dan eshitgan har bir hadisni yodlab qolish uchun yozib borardilar. Payg‘ambarimiz (s.a.v.) o‘z og‘izlariga ishora qilib: «Yozaver! Jonim qo‘lida bo‘lgan Zotga qasamki, undan faqat haq chiqadi», deb ruxsat berdilar. Natijada «As-Sodiqa» nomli qimmatli hadis sahifasi jamlandi.",
        "quoteLabel": "Sahih hadis (Buxoriy)",
        "quoteText": "Abu Hurayra: «Mendan ko‘ra ko‘p hadis biladigan kishi yo‘q, faqat Abdulloh ibn Amr bundan mustasno, chunki u yozar edi, men yozmas edim», degan. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "O‘rgangan foydali bilimlaringizni daftarga tartibli yozib borish — xotirani saqlashning eng ishonchli usulidir."
      },
      "quiz": [
        {
          "q": "«As-Sodiqa» hadis sahifasining muallifi kim?",
          "options": [
            "Abdulloh ibn Amr ibn Os (r.a.)",
            "Abdulloh ibn Umar (r.a.)",
            "Abdulloh ibn Abbos (r.a.)",
            "Zayd ibn Sobit (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyatiga ko‘ra, Abdulloh ibn Amr ibn Os (r.a.) hadislarni yozib borgan va «As-Sodiqa» sahifasini tuzganlar."
        }
      ]
    },

    /* ==================== 6-TOIFA: ISLOM LASHKARBOSHISI VA SHOIRI (36–37) ==================== */
    {
      "id": "xolid_valid",
      "categoryId": "sahobalar",
      "subgroupId": "lashkarboshi_shoir",
      "name": "Xolid ibn Valid (r.a.)",
      "kunyaLaqab": "Abu Sulaymon, Sayfulloh (Allohning qilichi)",
      "shortRole": "Abu Sulaymon • Sayfulloh (Allohning qilichi)",
      "hijri": "Vafoti: 21-h.",
      "lifespan": "60 yosh atrofida",
      "rankBadge": "Sayfulloh",
      "bio": {
        "fullName": "Abu Sulaymon Xolid ibn al-Valid ibn al-Mug‘ira al-Maxzumiy al-Qurashiy",
        "kunya": "Abu Sulaymon, Sayfulloh (Allohning qilichi)",
        "lineage": "Qurayshning Banu Maxzum urug‘idan. Hijriy 8-yili Makka fathidan oldin Islomni qabul qilganlar.",
        "family": "Islom tarixida biror jangda mag‘lub bo‘lmagan buyuk harbiy sarkarda.",
        "summary": "Islomga kirganlaridan uch oy o‘tiboq Mu’ta jangida musulmon qo‘shinini qutqarib qolganlar. Abu Bakr (r.a.) va Umar (r.a.) davrlarida Iroq va Shom (jumladan, Yarmuk) fathlarida yuksak mahorat ko‘rsatganlar. Hims shahrida hijriy 21-yilda vafot etganlar.",
        "keyFact": "Rasululloh (s.a.v.) u kishiga «Sayfulloh» (Allohning qilichi) degan sharafli unvonni berganlar."
      },
      "stories": {
        "storyTitle": "Mu’tada singan to‘qqiz qilich",
        "storyText": "Mu’ta g‘azotida uch qo‘mondon — Zayd, Ja’far va Abdulloh ibn Ravoha (r.a.) ketma-ket shahid bo‘lgach, musulmonlar bayrog‘ini Xolid ibn Valid (r.a.) qo‘lga oldilar. U kishi nihoyatda shiddatli jang qilib, qo‘shinni oqilona harbiy tadbir bilan omon saqlab qoldilar. O‘sha kuni qo‘llarida to‘qqizta qilich sinib, faqat keng yamanlik qilichlarigina omon qoldi. Madinada turib bu voqeani bayon qilgan Rasululloh (s.a.v.) u kishini «Allohning qilichi» deb atadilar.",
        "quoteLabel": "Sahih hadis (Buxoriy)",
        "quoteText": "Mu’ta jangida qo‘lida to‘qqizta qilich sinib, faqat yamanlik keng qilichi qolgan; Rasululloh uni «Allohning qilichi» deb ataganlar. (Buxoriy)",
        "source": "Buxoriy",
        "lesson": "Kuchli iroda bilan birga oqilona reja va tadbirkorlik har qanday murakkab vaziyatdan g‘alaba bilan chiqishga yordam beradi."
      },
      "quiz": [
        {
          "q": "Mu’ta jangida qo‘lida to‘qqizta qilich sinib, Rasululloh (s.a.v.) tomonidan «Sayfulloh» (Allohning qilichi) deb atalgan sahoba kim?",
          "options": [
            "Xolid ibn Valid (r.a.)",
            "Hamza ibn Abdulmuttalib (r.a.)",
            "Sa’d ibn Abu Vaqqos (r.a.)",
            "Zubayr ibn Avvom (r.a.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy rivoyatiga ko‘ra, Rasululloh (s.a.v.) Xolid ibn Valid (r.a.)ni «Sayfulloh» (Allohning qilichi) deb ulug‘laganlar."
        }
      ]
    },
    {
      "id": "hasson_sobit",
      "categoryId": "sahobalar",
      "subgroupId": "lashkarboshi_shoir",
      "name": "Hasson ibn Sobit (r.a.)",
      "kunyaLaqab": "Abul Valid, Shoiru Rasulilloh (Rasulullohning shoiri)",
      "shortRole": "Abul Valid • Shoiru Rasulilloh",
      "hijri": "Vafoti: 54-h.",
      "lifespan": "120 yosh atrofida",
      "rankBadge": "Shoiru Rasulilloh",
      "bio": {
        "fullName": "Abul Valid Hasson ibn Sobit ibn al-Munzir al-Ansoriy al-Xazrajiy",
        "kunya": "Abul Valid, Shoiru Rasulilloh (Rasulullohning shoiri)",
        "lineage": "Madinaning Banu Najjor urug‘idan. Johiliyatda ham, Islomda ham mashhur bo‘lgan ulug‘ arab shoiri.",
        "family": "Umrining 60 yilini johiliyatda, 60 yilini esa Islomda yashab o‘tgani rivoyat qilinadi.",
        "summary": "Islom va Rasululloh (s.a.v.)ni she’riyat va so‘z qudrati bilan himoya qilgan «Shoiru Rasulilloh». Masjidun Nabaviyda u kishi uchun maxsus minbar qo‘yilib, o‘sha yerdan she’r o‘qir edilar.",
        "keyFact": "Rasululloh (s.a.v.) u kishining Islom himoyasidagi she’rlarini Jabroil (a.s.) qo‘llab-quvvatlab turishi haqida duo qilganlar."
      },
      "stories": {
        "storyTitle": "Jabroil (a.s.) qo‘llab-quvvatlagan so‘z qudrati",
        "storyText": "Makka mushriklari Rasululloh (s.a.v.) va musulmonlarga qarshi haqoratomuz hajviy she’rlar to‘qib tarqatganlarida, Payg‘ambarimiz (s.a.v.) Hasson ibn Sobit (r.a.)ga ularning bo‘htonlariga munosib adabiy raddiya berishni topshirdilar va u kishining haqqiga maxsus duo qildilar. Hassonning ta’sirli she’rlari mushriklarning so‘z hujumini butunlay sindirdi.",
        "quoteLabel": "Sahih hadis (Buxoriy, Muslim)",
        "quoteText": "Rasululloh unga: «Mushriklarni hajv qil, Jabroil sen bilandir», deb duo qilganlar. (Buxoriy, Muslim)",
        "source": "Buxoriy, Muslim",
        "lesson": "Go‘zal so‘z, qalam va she’riyat — ulkan kuch; o‘z ijodiy iste’dodingizni doimo haqiqat va ezgulik himoyasiga yo‘naltiring."
      },
      "quiz": [
        {
          "q": "«Shoiru Rasulilloh» (Rasulullohning shoiri) unvoniga ega bo‘lgan sahoba kim?",
          "options": [
            "Hasson ibn Sobit (r.a.)",
            "Zayd ibn Sobit (r.a.)",
            "Xolid ibn Valid (r.a.)",
            "Abu Muso al-Ash’ariy (r.a.)"
          ],
          "correct": 0,
          "explanation": "Buxoriy va Muslim rivoyatiga ko‘ra, Rasululloh (s.a.v.) Hasson ibn Sobit (r.a.)ga «Jabroil sen bilandir» deb duo qilganlar."
        }
      ]
    },

    /* ==================== TOBEINLAR (HIJRIY TARTIBDA) ==================== */
    {
      "id": "said_musayyib",
      "categoryId": "tobeinlar",
      "subgroupId": null,
      "name": "Said ibn Musayyib (r.h.)",
      "kunyaLaqab": "Abu Muhammad, Tobeinlar sayyidi, Madina faqihi",
      "shortRole": "Tobeinlar sayyidi • Madina faqihi",
      "hijri": "15–94-h.",
      "lifespan": "79 yosh",
      "rankBadge": "Tobeinlar peshvosi",
      "bio": {
        "fullName": "Abu Muhammad Said ibn al-Musayyib ibn Hazn al-Qurashiy",
        "kunya": "Abu Muhammad, Tobeinlar sayyidi, Madina faqihi",
        "lineage": "Umar ibn Xattob (r.a.) xalifaligining ikkinchi yilida (15-h.) Madinada tug‘ilganlar.",
        "family": "Mashhur sahoba Abu Hurayra (r.a.)ning kuyovlari bo‘lib, u kishidan eng ko‘p hadis va fiqh olganlar.",
        "summary": "Madinadagi yetti buyuk faqihning eng peshqadami. Usmon, Ali, Oisha, Zayd ibn Sobit va Abu Hurayra (r.a.) kabi ulug‘ sahobalardan ilm olib, butun umrini sunnat xizmatiga bag‘ishlaganlar.",
        "keyFact": "Qirq yil davomida Masjidun Nabaviyda jamoat namozining birinchi takbirini biror marta ham o‘tkazib yubormaganlar."
      },
      "stories": {
        "storyTitle": "Bir hadis uchun tunu kun safar",
        "storyText": "Said ibn Musayyib (r.h.) bitta hadisni aniq bilish uchun kecha-kunduz yo‘l bosib safar qilardilar. Zaytun yog‘i savdosi bilan halol rizq topib, hech qachon hokimlardan hadya olmaganlar. Hattoki qizlarini boy xalifaning o‘g‘liga emas, balki kambag‘al, ammo ilmli va taqvodor shogirdlariga turmushga berganlar.",
        "quoteLabel": "Mashhur so‘zlaridan",
        "quoteText": "«Bitta hadisni o‘rganish uchun tunu kun yo‘l yurgan paytlarim bo‘lgan.»",
        "source": "Tobeinlar tarixi va Siyar",
        "lesson": "Ilmga chin muhabbat, jamoatga tartib bilan borish va halol mehnat insonni haqiqiy hurmatli shaxsga aylantiradi."
      },
      "quiz": [
        {
          "q": "«Tobeinlar sayyidi» Said ibn Musayyib (r.h.) qaysi mashhur sahobaning kuyovi va shogirdi bo‘lganlar?",
          "options": [
            "Abu Hurayra (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Xolid ibn Valid (r.a.)"
          ],
          "correct": 0,
          "explanation": "Said ibn Musayyib (r.h.) Abu Hurayra (r.a.)ning qizlariga uylanganlar va eng yaqin shogirdlaridan bo‘lganlar."
        }
      ]
    },
    {
      "id": "hasan_basriy",
      "categoryId": "tobeinlar",
      "subgroupId": null,
      "name": "Hasan Basriy (r.h.)",
      "kunyaLaqab": "Abu Sa’id, Basra olimi va zohidi",
      "shortRole": "Abu Sa’id • Basra olimi va zohidi",
      "hijri": "21–110-h.",
      "lifespan": "89 yosh",
      "rankBadge": "Buyuk tobein",
      "bio": {
        "fullName": "Abu Sa’id al-Hasan ibn Yasar al-Basriy",
        "kunya": "Abu Sa’id, Basra olimi va zohidi",
        "lineage": "Hijriy 21-yilda Madinada tug‘ilganlar. Onalari Xayra mo‘minlar onasi Ummu Salama (r.a.)ning xizmatlarida bo‘lganlar.",
        "family": "Bolaliklari Madinada sahobalar davrasida o‘tgan; keyinchalik Basra shahrida buyuk ilm va tarbiya maktabiga asos solganlar.",
        "summary": "O‘z davrining eng fasohatli voizi, faqihi va zohidi. Yetmishdan ortiq Badr ishtirokchisi bo‘lgan sahobalarni ko‘rganlar va ko‘plab ulamolarga ustozlik qilganlar.",
        "keyFact": "U kishining qisqa, ammo chuqur ma’noli hikmatlari asrlar davomida yoshlar tarbiyasida o‘rnak bo‘lib kelmoqda."
      },
      "stories": {
        "storyTitle": "Vaqtning qadri haqida hikmat",
        "storyText": "Hasan Basriy (r.h.) shogirdlariga har bir kunning qadrini chuqur uqtirar edilar: «Ey Odam farzandi! Sen aslida kunlardan iboratsan. Har bir kun o‘tgani sayin sening bir bo‘laging ketadi!» Shuning uchun har bir tongni foydali ilm va ezgu amal bilan boshlashga chorlardilar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Yoshlikda o‘rganilgan ilm — toshga o‘yilgan naqsh kabidir.»",
        "source": "Tobeinlar hikmatlari",
        "lesson": "Vaqtingizni behuda o‘tkazmang: yoshlikda egallangan bilim toshdagi naqshdek umrbod xotirada qoladi."
      },
      "quiz": [
        {
          "q": "«Ey Odam farzandi! Sen aslida kunlardan iboratsan» degan mashhur hikmat qaysi tobeinga tegishli?",
          "options": [
            "Hasan Basriy (r.h.)",
            "Said ibn Musayyib (r.h.)",
            "Umar ibn Abdulaziz (r.h.)",
            "Sufyon Savriy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Bu vaqt qadri haqidagi mashhur hikmat Basra olimi Hasan Basriy (r.h.)ga tegishlidir."
        }
      ]
    },
    {
      "id": "umar_abdulaziz",
      "categoryId": "tobeinlar",
      "subgroupId": null,
      "name": "Umar ibn Abdulaziz (r.h.)",
      "kunyaLaqab": "Abu Hafs, Adolatli xalifa, 5-roshid xalifa",
      "shortRole": "Adolatli xalifa • 5-roshid xalifa",
      "hijri": "61–101-h.",
      "lifespan": "40 yosh",
      "rankBadge": "Adolat timsoli",
      "bio": {
        "fullName": "Abu Hafs Umar ibn Abdulaziz ibn Marvon al-Umaviy",
        "kunya": "Abu Hafs, Adolatli xalifa, 5-roshid xalifa",
        "lineage": "Onalari Ummu Osim — ikkinchi xalifa Umar ibn Xattob (r.a.)ning nabiralari.",
        "family": "Madinada ulamolar davrasida tarbiya topgan. Ikki yarim yillik xalifalik davrida beqiyos adolat o‘rnatganlar.",
        "summary": "Tarixchilar yuksak adolati sababli u kishini «beshinchi roshid xalifa» deb ataydilar. Payg‘ambarimiz (s.a.v.) hadislarini rasman yozib to‘plash (tadvin) haqida ilk davlat farmonini berganlar.",
        "keyFact": "U kishining adolatli boshqaruvi tufayli mamlakatda zakot oladigan muhtoj topilmay qolgan."
      },
      "stories": {
        "storyTitle": "Ikki sham va omonatdorlik",
        "storyText": "Umar ibn Abdulaziz (r.h.) kechasi davlat ishlarini yuritib o‘tirganlarida bir mehmon kirib shaxsiy mavzuda gap boshladi. Xalifa darhol stoldagi shamni o‘chirib, boshqa shamni yoqdilar. Mehmon sababini so‘raganida: «Avvalgi sham davlat mulki edi, shaxsiy suhbatimizda xalq haqqini yoqishga haqqim yo‘q. Bunisi esa o‘z mablag‘imga olingan sham», deb javob berdilar.",
        "quoteLabel": "Olimlarga yuborgan farmonlaridan",
        "quoteText": "«Rasululloh (s.a.v.)ning hadislarini izlab topinglar va yozib olinglar, chunki men ilmning yo‘qolib ketishidan qo‘rqaman.» (Buxoriy)",
        "source": "Buxoriy (Ilm kitobi)",
        "lesson": "Omonatdorlik va xalq mulkini asrash eng kichik narsada ham halol bo‘lishdan boshlanadi."
      },
      "quiz": [
        {
          "q": "Hadislarni rasman yozib to‘plash (tadvin) haqida ilk davlat farmonini bergan «5-roshid xalifa» kim?",
          "options": [
            "Umar ibn Abdulaziz (r.h.)",
            "Said ibn Musayyib (r.h.)",
            "Hasan Basriy (r.h.)",
            "Abdulloh ibn Muborak (r.h.)"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy zikr qilganidek, Umar ibn Abdulaziz (r.h.) hadislarni rasman yozib jamlashga farmon berganlar."
        }
      ]
    },

    /* ==================== TABAA TOBEINLAR (HIJRIY TARTIBDA) ==================== */
    {
      "id": "sufyon_savriy",
      "categoryId": "tabaa_tobeinlar",
      "subgroupId": null,
      "name": "Sufyon Savriy (r.h.)",
      "kunyaLaqab": "Abu Abdulloh, Hadisda amirul mo‘minin",
      "shortRole": "Abu Abdulloh • Hadisda amirul mo‘minin",
      "hijri": "97–161-h.",
      "lifespan": "64 yosh",
      "rankBadge": "Buyuk tabaa tobein",
      "bio": {
        "fullName": "Abu Abdulloh Sufyon ibn Said as-Savriy al-Kufiy",
        "kunya": "Abu Abdulloh, Hadisda amirul mo‘minin",
        "lineage": "Hijriy 97-yilda Kufa shahrida ilmli oilada tug‘ilganlar.",
        "family": "Otalari Said ibn Masruq ham ishonchli muhaddis bo‘lgan; onalari ilm olishlarida doimiy madadkor bo‘lganlar.",
        "summary": "O‘z davrining eng mashhur hofiz muhaddisi, faqihi va zohidi. O‘tkir xotirasi va taqvosi sababli zamondoshlari u kishini «hadisda amirul mo‘minin» deb ulug‘lashgan.",
        "keyFact": "Onalari u kishiga: «O‘g‘lim, sen ilm ol, ro‘zg‘orni men ip yigirib tebrataman; faqat o‘rgangan ilming xulqingda aks etsin», deb nasihat qilganlar."
      },
      "stories": {
        "storyTitle": "Ilmning to‘rt bosqichi",
        "storyText": "Sufyon Savriy (r.h.) onalarining duosi va tarbiyasi bilan yoshligidan buyuk olim bo‘lib yetishdilar. U kishi ilmning haqiqiy samarasini faqat kitob yodlashda emas, balki unga amal qilib go‘zal xulqli bo‘lishda ko‘rardilar.",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Ilm avval tinglanadi, so‘ng yodlanadi, keyin unga amal qilinadi va nihoyat boshqalarga tarqatiladi.»",
        "source": "Siyar A’lom an-Nubalo",
        "lesson": "O‘rgangan har bir bilimingizni avvalo o‘z odobingiz va amalingizda qo‘llang."
      },
      "quiz": [
        {
          "q": "«Hadisda amirul mo‘minin» unvoniga sazovor bo‘lgan buyuk Kufa tabaa tobeini kim?",
          "options": [
            "Sufyon Savriy (r.h.)",
            "Abdulloh ibn Muborak (r.h.)",
            "Imom Molik (r.h.)",
            "Imom Tabariy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Sufyon Savriy (r.h.) (97–161-h.) zamondoshlari tomonidan «hadisda amirul mo‘minin» deb ulug‘langanlar."
        }
      ]
    },
    {
      "id": "abdulloh_muborak",
      "categoryId": "tabaa_tobeinlar",
      "subgroupId": null,
      "name": "Abdulloh ibn Muborak (r.h.)",
      "kunyaLaqab": "Abu Abdurahmon, Xuroson allomasi, Ilm va saxovat sohibi",
      "shortRole": "Xuroson allomasi • Ilm va saxovat sohibi",
      "hijri": "118–181-h.",
      "lifespan": "63 yosh",
      "rankBadge": "Buyuk tabaa tobein",
      "bio": {
        "fullName": "Abu Abdurahmon Abdulloh ibn al-Muborak al-Marvaziy",
        "kunya": "Abu Abdurahmon, Xuroson allomasi, Ilm va saxovat sohibi",
        "lineage": "Hijriy 118-yilda Marv (Markaziy Osiyo) shahrida tug‘ilganlar. Otalari turkiy, onalari xorazmlik bo‘lgan.",
        "family": "Halol tijorat bilan shug‘ullangan badavlat savdogar, shu bilan birga buyuk muhaddis, faqih va adib bo‘lganlar.",
        "summary": "Imom Abu Hanifa va Imom Molik kabi buyuk imomlardan ta’lim olganlar. Tijoratdan topgan daromadlarini tolibi ilmlarga, faqirlarga va ilm yo‘liga saxovat bilan sarflaganlar.",
        "keyFact": "«Kitobuz-zuhd» va «Kitobul-birr vas-sila» (Ota-onaga yaxshilik) kabi mo‘tabar asarlar muallifi."
      },
      "stories": {
        "storyTitle": "Ko‘p ilmdan avval go‘zal odob",
        "storyText": "Abdulloh ibn Muborak (r.h.)dan «Qachongacha ilm o‘rganasiz?» deb so‘rashganida: «Menga foyda beradigan so‘zni hali eshitmagan bo‘lsam-chi? O‘lgunimcha o‘rganaman!» deb javob berdilar. U kishi umrlarining 30 yilini odob o‘rganishga, 20 yilini esa ilm o‘rganishga bag‘ishlaganlarini ta’kidlaganlar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Biz ko‘p ilmdan ko‘ra ozgina odobga ko‘proq muhtojmiz.»",
        "source": "Siyar A’lom an-Nubalo",
        "lesson": "Ilm bilan birga go‘zal odobni o‘rganing — odob ilmning eng qimmatli bezagidir."
      },
      "quiz": [
        {
          "q": "«Biz ko‘p ilmdan ko‘ra ozgina odobga ko‘proq muhtojmiz» degan Marvlik buyuk alloma kim?",
          "options": [
            "Abdulloh ibn Muborak (r.h.)",
            "Sufyon Savriy (r.h.)",
            "Imom Moturidiy (r.h.)",
            "Imom Navaviy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Bu mashhur hikmat Xuroson allomasi Abdulloh ibn Muborak (r.h.)ga (118–181-h.) tegishlidir."
        }
      ]
    },

    /* ==================== MUJTAHID IMOMLAR (TO‘RT MAZHAB IMOMI) ==================== */
    {
      "id": "imom_abu_hanifa",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Abu Hanifa (r.h.)",
      "kunyaLaqab": "Imomi A’zam, Nu’mon ibn Sobit, Hanafiy mazhabi asoschisi",
      "shortRole": "Imomi A’zam • Hanafiy mazhabi asoschisi",
      "hijri": "80–150-h.",
      "lifespan": "70 yosh",
      "rankBadge": "1-mazhab imomi",
      "bio": {
        "fullName": "Nu’mon ibn Sobit ibn Zuto al-Kufiy (Imomi A’zam)",
        "kunya": "Imomi A’zam, Abu Hanifa, Hanafiy mazhabi asoschisi",
        "lineage": "Hijriy 80-yili Kufa shahrida tug‘ilganlar, hijriy 150-yili Bag‘dodda vafot etganlar. Anas ibn Molik (r.a.) kabi ayrim sahobalarni ko‘rganliklari rivoyat qilinadi.",
        "family": "Ipak matolar savdosi bilan shug‘ullangan halol va badavlat oiladan. O‘g‘illari Hammod ham olim bo‘lgan.",
        "summary": "Hanafiy mazhabining asoschisi, «Imomi A’zam» (Eng ulug‘ imom). Ustozlari Hammod ibn Abu Sulaymondan 18 yil fiqh o‘rganganlar. Imom Abu Yusuf va Imom Muhammad ash-Shayboniy kabi buyuk shogirdlar yetishtirib, fiqh ilmini mukammal tizimga solganlar.",
        "keyFact": "O‘zbekiston va Markaziy Osiyo musulmonlari asrlar davomida Imom Abu Hanifa (r.h.) asos solgan Hanafiy mazhabiga amal qilib keladilar."
      },
      "stories": {
        "storyTitle": "Tijoratdagi yuksak halollik",
        "storyText": "Imom Abu Hanifa (r.h.) mato savdosi bilan shug‘ullanardilar. Bir kuni sheriklari aybi bor matoni xaridorga aybini aytmasdan sotib yuboribdi. Bundan xabar topgan Imom Abu Hanifa o‘sha xaridorni topa olmagach, uylariga birorta shubhali dirham kirmasligi uchun o‘sha kunlik butun savdo pulini faqirlarga sadaqa qilib yubordilar.",
        "quoteLabel": "Mashhur ta’riflaridan",
        "quoteText": "«Fiqh — insonning o‘z foydasiga va zarariga bo‘lgan narsalarni anglab yetishidir.»",
        "source": "Manoqibu Abi Hanifa",
        "lesson": "Halol kasb, omonatdorlik va birovning haqqidan qo‘rqish — buyuklikning eng muhim poydevoridir."
      },
      "quiz": [
        {
          "q": "Imom Abu Hanifa (r.h.)ning asl ismlari va yashagan hijriy yillari qaysi javobda to‘g‘ri berilgan?",
          "options": [
            "Nu’mon ibn Sobit; 80–150-h.",
            "Molik ibn Anas; 93–179-h.",
            "Muhammad ibn Idris; 150–204-h.",
            "Ahmad ibn Hanbal; 164–241-h."
          ],
          "correct": 0,
          "explanation": "Imomi A’zam Abu Hanifaning asl ismlari Nu’mon ibn Sobit bo‘lib, hijriy 80–150-yillarda yashaganlar."
        },
        {
          "q": "Imom Abu Hanifa (r.h.) qaysi kasb bilan halol rizq topganlar?",
          "options": [
            "Ipak va matolar tijorati",
            "Temirchilik",
            "Me’morchilik",
            "Kemachilik"
          ],
          "correct": 0,
          "explanation": "Imom Abu Hanifa (r.h.) Kufada ipak va matolar savdosi bilan shug‘ullanganlar."
        }
      ]
    },
    {
      "id": "imom_molik",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Molik ibn Anas (r.h.)",
      "kunyaLaqab": "Abu Abdulloh, Imomu Doril-hijra, Molikiy mazhabi asoschisi",
      "shortRole": "Dorul hijra imomi • Molikiy mazhabi asoschisi",
      "hijri": "93–179-h.",
      "lifespan": "86 yosh",
      "rankBadge": "2-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Molik ibn Anas ibn Molik al-Asbahiy al-Madaniy",
        "kunya": "Abu Abdulloh, Imomu Doril-hijra (Madina imomi), Molikiy mazhabi asoschisi",
        "lineage": "Hijriy 93-yili Madinai munavvarada tug‘ilib, hijriy 179-yilgacha butun umrini shu muborak shaharda o‘tkazganlar.",
        "family": "Bobolari Molik ibn Abu Omir katta tobeinlardan bo‘lgan. Onalari u kishini ilm majlislariga odob va viqor bilan tayyorlab kuzatardilar.",
        "summary": "Molikiy mazhabi asoschisi. Hadis va fiqhga oid eng qadimiy mo‘tabar to‘plamlardan biri — «Al-Muvatto» kitobini qirq yil davomida saralab yozganlar.",
        "keyFact": "Rasululloh (s.a.v.)ning qabrlari borligi hurmatidan Madina ko‘chalarida hech qachon ot yoki tuyaga minmasdan piyoda yurganlar."
      },
      "stories": {
        "storyTitle": "Hadisga beqiyos ehtirom",
        "storyText": "Imom Molik (r.h.) Rasululloh (s.a.v.)ning hadislaridan dars berishdan oldin albatta tahorat olar, eng toza liboslarini kiyar, xushbo‘ylik surtib, chuqur viqor bilan o‘tirardilar. «Nega bunday qilasiz?» deb so‘rashganda: «Rasululloh (s.a.v.)ning hadislarini ulug‘lashni yaxshi ko‘raman», deb javob berardilar.",
        "quoteLabel": "Olimlik odobi",
        "quoteText": "«Bilmayman» deyish — olimning qalqonidir. Biror masalaning javobiga ishonchlari komil bo‘lmasa, ochiqchasiga «bilmayman» derdilar.",
        "source": "Tartibul Madorik va Siyar",
        "lesson": "Ilm va ustozlarga hurmat ko‘rsating, bilmagan narsangizda taxmin qilmasdan «bilmayman» deyishdan uyalmang."
      },
      "quiz": [
        {
          "q": "Imom Molik ibn Anas (r.h.)ning (93–179-h.) eng mashhur hadis va fiqh asari qaysi?",
          "options": [
            "Al-Muvatto",
            "Al-Hidoya",
            "Ar-Risola",
            "Musnad"
          ],
          "correct": 0,
          "explanation": "«Al-Muvatto» Imom Molik ibn Anas (r.h.) tomonidan Madinada yozilgan shoh asardir."
        }
      ]
    },
    {
      "id": "imom_shofeiy",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Shofe’iy (r.h.)",
      "kunyaLaqab": "Abu Abdulloh, Usulul fiqh asoschisi, Shofe’iy mazhabi imomi",
      "shortRole": "Usulul fiqh asoschisi • Shofe’iy mazhabi imomi",
      "hijri": "150–204-h.",
      "lifespan": "54 yosh",
      "rankBadge": "3-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Muhammad ibn Idris ash-Shofe’iy al-Qurashiy",
        "kunya": "Abu Abdulloh, Nosirus-sunna, Usulul fiqh asoschisi",
        "lineage": "Hijriy 150-yili (Imom Abu Hanifa vafot etgan yili) G‘azzada tug‘ilganlar. Nasablari Abdumanofda Rasululloh (s.a.v.) bilan tutashadi. Hijriy 204-yili Misrda vafot etganlar.",
        "family": "Yoshligida otasidan yetim qolib, onalari tarbiyasida Makkada ulg‘ayganlar.",
        "summary": "Shofe’iy mazhabi asoschisi. 7 yoshda Qur’onni, 10 yoshda esa Imom Molikning «Al-Muvatto» asarini to‘liq yod olganlar. Usulul fiqh (islom huquqi asoslari) faniga bag‘ishlangan ilk mustaqil kitob — «Ar-Risola» asarini yozganlar.",
        "keyFact": "Madinada Imom Molikdan, Bag‘dodda esa Imom Abu Hanifaning shogirdi Imom Muhammad ash-Shayboniydan ta’lim olib, ikki buyuk maktab ilmini jamlaganlar."
      },
      "stories": {
        "storyTitle": "Ilm egallashning olti sharti",
        "storyText": "Imom Shofe’iy (r.h.) yetim va kambag‘al ulg‘aygan bo‘lsalar-da, qog‘ozga pullari yetmaganida sopol parchalari va eski qog‘ozlarning bo‘sh joylariga dars yozib o‘qiganlar. Yoshlarga ilm olishning olti shartini she’r qilib qoldirganlar: zakovat, ishtiyoq, mehnat, ozgina mablag‘, ustoz suhbati va uzoq vaqt sabr.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Ilm — yod olingan narsa emas, balki insonga foyda beradigan narsadir.»",
        "source": "Manoqibush-Shofe’iy",
        "lesson": "Moddiy qiyinchiliklar ilmga to‘siq bo‘lolmaydi: kuchli ishtiyoq, sabr va ustoz etagini tutish har qanday cho‘qqini zabt etdiradi."
      },
      "quiz": [
        {
          "q": "Usulul fiqh fanidagi ilk mustaqil asar — «Ar-Risola» muallifi va hijriy 150–204-yillarda yashagan imom kim?",
          "options": [
            "Imom Shofe’iy (r.h.)",
            "Imom Abu Hanifa (r.h.)",
            "Imom Molik (r.h.)",
            "Imom Ahmad (r.h.)"
          ],
          "correct": 0,
          "explanation": "Imom Shofe’iy (r.h.) (150–204-h.) «Ar-Risola» asari bilan usulul fiqh faniga asos solganlar."
        }
      ]
    },
    {
      "id": "imom_ahmad",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Ahmad ibn Hanbal (r.h.)",
      "kunyaLaqab": "Abu Abdulloh, Ahli sunna imomi, Hanbaliy mazhabi asoschisi",
      "shortRole": "Ahli sunna imomi • Hanbaliy mazhabi asoschisi",
      "hijri": "164–241-h.",
      "lifespan": "77 yosh",
      "rankBadge": "4-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Ahmad ibn Muhammad ibn Hanbal ash-Shayboniy",
        "kunya": "Abu Abdulloh, Imomu Ahlis-sunna, Hanbaliy mazhabi asoschisi",
        "lineage": "Hijriy 164-yili Bag‘dodda tug‘ilib, hijriy 241-yili shu shaharda vafot etganlar. Ota-onalari asli Marvdan ko‘chib borganlar.",
        "family": "Yetim qolib, onalari tarbiyasida o‘sganlar. O‘g‘illari Solih va Abdulloh otalarining ilmini davom ettirganlar.",
        "summary": "Hanbaliy mazhabi asoschisi va buyuk muhaddis. Imom Shofe’iyning eng yaqin shogirdlaridan biri. 30 mingga yaqin hadisni jamlagan ulkan «Musnad» asari muallifi.",
        "keyFact": "Ustozlari Imom Shofe’iy: «Bag‘doddan chiqib ketar ekanman, u yerda Ahmad ibn Hanbaldan ko‘ra taqvodorroq va faqihroq kishini qoldirmadim», deganlar."
      },
      "stories": {
        "storyTitle": "«Siyohdon bilan qabrgacha»",
        "storyText": "Imom Ahmad (r.h.) yoshlari ulug‘ bo‘lib butun dunyoga mashhur imomga aylangan paytlarida ham qo‘llarida siyohdon va daftar ko‘tarib hadis darslariga shoshilib borardilar. Bir kishi: «Ey imom, sizdek buyuk olim ham haliyam siyohdon ko‘tarib yurasizmi?» deb so‘raganida: «Ha, siyohdon bilan to qabrgacha!» (umrimning oxirigacha o‘rganaman), deb javob berdilar.",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Insonlar ilmga taom va ichimlikdan ko‘ra ko‘proq muhtojdirlar.»",
        "source": "Manoqibul Imom Ahmad",
        "lesson": "Inson qanchalik katta martabaga erishmasin, ilm o‘rganishdan to‘xtamasligi va kamtar bo‘lib qolishi lozim."
      },
      "quiz": [
        {
          "q": "Hijriy 164–241-yillarda yashagan va 30 mingga yaqin hadisni jamlagan «Musnad» asarining muallifi kim?",
          "options": [
            "Imom Ahmad ibn Hanbal (r.h.)",
            "Imom Buxoriy (r.h.)",
            "Imom Molik (r.h.)",
            "Imom Muslim (r.h.)"
          ],
          "correct": 0,
          "explanation": "Hanbaliy mazhabi asoschisi Imom Ahmad ibn Hanbal (r.h.) mashhur «Musnad» asarining muallifidirlar."
        }
      ]
    },

    /* ==================== MUHADDISLAR ==================== */
    {
      "id": "imom_buxoriy",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Buxoriy (r.h.)",
      "kunyaLaqab": "Abu Abdulloh, Muhaddislar sultoni, «Sahihul Buxoriy» muallifi",
      "shortRole": "Muhaddislar sultoni • «Sahihul Buxoriy» muallifi",
      "hijri": "194–256-h.",
      "lifespan": "62 yosh",
      "rankBadge": "Muhaddislar sultoni",
      "bio": {
        "fullName": "Abu Abdulloh Muhammad ibn Ismoil al-Buxoriy",
        "kunya": "Abu Abdulloh, Muhaddislar sultoni, Amirul mo‘minin fil-hadis",
        "lineage": "Hijriy 194-yili Buxoro shahrida tug‘ilganlar. Samarqand yaqinidagi Hartang qishlog‘ida hijriy 256-yili vafot etganlar.",
        "family": "Otalari Ismoil ham ilmli va halol kishi bo‘lgan. Yoshlikda otasiz qolib, duogo‘y onalari tarbiyasida ulg‘ayganlar.",
        "summary": "16 yoshlarida hajga borib, Makka, Madina, Bag‘dod, Shom va Misrda mingdan ortiq ustozlardan hadis o‘rganganlar. 16 yil davomida «Al-Jome’ as-Sahih» (Sahihul Buxoriy) shoh asarini yaratganlar.",
        "keyFact": "«Sahihul Buxoriy» Qur’oni karimdan keyingi eng sahih va ishonchli kitob sifatida butun islom olamida e’tirof etiladi."
      },
      "stories": {
        "storyTitle": "Bag‘doddagi 100 hadis sinovi",
        "storyText": "Imom Buxoriy (r.h.) Bag‘dodga borganlarida, mahalliy olimlar u kishining xotirasini sinash uchun 100 ta hadisning matni va roviylarini ataylab aralashtirib o‘qib berishdi. Har birini tinglab «Bilmayman» degan Imom Buxoriy yakunda o‘sha 100 ta hadisning avval xato o‘qilganini, so‘ngra asl to‘g‘ri matni va roviysini bitta ham adashmay aytib berdilar. Bag‘dod olimlari u kishining beqiyos zakovatiga tan berishdi.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Dunyoda ilmdan boshqa najot yo‘q va bo‘lmagay.»",
        "source": "Tarixi Bag‘dod va Siyar",
        "lesson": "Kuchli xotira va dunyoga mashhur yutuq tinimsiz mehnat, qat’iy tartib va xolis niyat mahsulidir."
      },
      "quiz": [
        {
          "q": "Imom Buxoriy (r.h.) «Al-Jome’ as-Sahih» asarini necha yil davomida yozganlar?",
          "options": [
            "16 yil",
            "5 yil",
            "3 yil",
            "30 yil"
          ],
          "correct": 0,
          "explanation": "Imom Buxoriy (r.h.) ushbu shoh asarni 16 yil davomida ulkan aniqlik bilan saralab yozganlar."
        }
      ]
    },
    {
      "id": "imom_muslim",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Muslim (r.h.)",
      "kunyaLaqab": "Abul Husayn, «Sahihi Muslim» muallifi",
      "shortRole": "Abul Husayn • «Sahihi Muslim» muallifi",
      "hijri": "204–261-h.",
      "lifespan": "57 yosh",
      "rankBadge": "Buyuk muhaddis",
      "bio": {
        "fullName": "Abul Husayn Muslim ibn al-Hajjoj al-Qushayriy an-Naysoburiy",
        "kunya": "Abul Husayn, Imom Muslim, «Sahihayn» sohiblaridan biri",
        "lineage": "Hijriy 204-yili Nishopur shahrida tug‘ilganlar va hijriy 261-yili shu shaharda vafot etganlar.",
        "family": "Ilm-ma’rifatli va o‘ziga to‘q oilada ulg‘ayib, halol savdo bilan kun kechirganlar.",
        "summary": "Imom Buxoriyning eng mashhur shogirdlaridan biri. 300 ming eshitilgan hadis ichidan eng sahihlarini saralab, 15 yil davomida «Sahihi Muslim» to‘plamini tartibli ravishda tuzganlar.",
        "keyFact": "Imom Buxoriy va Imom Muslimning asarlari birgalikda «Sahihayn» (Ikki sahih kitob) deb ataladi."
      },
      "stories": {
        "storyTitle": "Ustozga beqiyos hurmat",
        "storyText": "Imom Buxoriy Nishopurga kelganlarida, o‘zi ham buyuk olim bo‘lgan Imom Muslim u kishining huzurlariga kelib peshonalaridan o‘pdilar va: «Ey ustozlar ustozi, ey muhaddislar sayyidi, ruxsat bering, oyoqlaringizdan ham o‘pay!» dedilar. Bu kamtarlik va ustozga ehtirom ilm ahliga abadiy o‘rnak bo‘lib qoldi.",
        "quoteLabel": "Ilmiy mezonlari",
        "quoteText": "«Men bu kitobimni uch yuz ming eshitilgan hadis ichidan saralab tuzdim.»",
        "source": "Siyar A’lom an-Nubalo",
        "lesson": "Qanchalik bilimli bo‘lmang, ustozingizni e’zozlash va kamtarlik sizni yanada yuksak darajaga ko‘taradi."
      },
      "quiz": [
        {
          "q": "«Sahihayn» (Ikki sahih kitob) deganda qaysi ikki buyuk muhaddisning to‘plamlari nazarda tutiladi?",
          "options": [
            "Imom Buxoriy va Imom Muslim",
            "Imom Termiziy va Imom Ahmad",
            "Imom Abu Hanifa va Imom Molik",
            "Imom Tabariy va Imom Moturidiy"
          ],
          "correct": 0,
          "explanation": "«Sahihayn» — Imom Buxoriy va Imom Muslim (r.h.)ning sahih hadis to‘plamlaridir."
        }
      ]
    },
    {
      "id": "imom_termiziy",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Termiziy (r.h.)",
      "kunyaLaqab": "Abu Iso, «Sunani Termiziy» va «Shamoil» muallifi",
      "shortRole": "Abu Iso • «Sunani Termiziy» va «Shamoil» muallifi",
      "hijri": "209–279-h.",
      "lifespan": "70 yosh",
      "rankBadge": "Buyuk muhaddis",
      "bio": {
        "fullName": "Abu Iso Muhammad ibn Iso at-Termiziy",
        "kunya": "Abu Iso, Imom Termiziy, Hojatbaror muhaddis",
        "lineage": "Hijriy 209-yili Termiz yaqinidagi Bug‘ (hozirgi Sherobod tumani) qishlog‘ida tug‘ilib, hijriy 279-yili shu yerda vafot etganlar.",
        "family": "Ilmga chanqoq oilada ulg‘ayib, Xuroson, Iroq va Hijoz shaharlarida buyuk muhaddislardan ta’lim olganlar.",
        "summary": "Olti mo‘tabar hadis to‘plamidan biri — «Sunani Termiziy» hamda Payg‘ambarimiz (s.a.v.)ning go‘zal xulq va siyratlariga bag‘ishlangan «Ash-Shamoil al-Muhammadiyya» asari muallifi.",
        "keyFact": "Ustozlari Imom Buxoriy u kishiga: «Sen mendan olgan foydangdan ko‘ra, men sendan ko‘proq foyda oldim», deb yuksak baho berganlar."
      },
      "stories": {
        "storyTitle": "Bir eshitishda 40 hadisni yodlash",
        "storyText": "Imom Termiziy (r.h.) Makka yo‘lida bir mashhur shayx bilan uchrashib qoldilar. Shayx 40 ta hadisni yoddan o‘qib bergach, Imom Termiziy ularning barchasini bitta harfini ham o‘zgartirmay aynan takrorlab berdilar. Shayx hayratda qolib u kishining o‘tkir zehnini alqadi.",
        "quoteLabel": "Asarlari haqida",
        "quoteText": "«Kimning uyida bu kitob («Sunani Termiziy») bo‘lsa, go‘yo uyida so‘zlab turgan payg‘ambar bordekdir.»",
        "source": "Siyar A’lom an-Nubalo",
        "lesson": "Diqqat bilan tinglash va o‘rganganlarni tez-tez takrorlash xotirani favqulodda mustahkamlaydi."
      },
      "quiz": [
        {
          "q": "Payg‘ambarimiz (s.a.v.)ning go‘zal xulqlari haqidagi «Ash-Shamoil al-Muhammadiyya» asarini kim yozgan?",
          "options": [
            "Imom Termiziy (r.h.)",
            "Imom Muslim (r.h.)",
            "Imom Buxoriy (r.h.)",
            "Imom Navaviy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Bu go‘zal asarni buyuk vatandoshimiz Abu Iso Muhammad ibn Iso at-Termiziy (r.h.) yozganlar."
        }
      ]
    },

    /* ==================== MUFASSIRLAR ==================== */
    {
      "id": "imom_tabariy",
      "categoryId": "mufassirlar",
      "subgroupId": null,
      "name": "Imom Tabariy (r.h.)",
      "kunyaLaqab": "Abu Ja’far, Mufassirlar imomi, «Jome’ul bayon» muallifi",
      "shortRole": "Mufassirlar imomi • Buyuk tarixchi",
      "hijri": "224–310-h.",
      "lifespan": "86 yosh",
      "rankBadge": "Mufassirlar imomi",
      "bio": {
        "fullName": "Abu Ja’far Muhammad ibn Jarir at-Tabariy",
        "kunya": "Abu Ja’far, Mufassirlar imomi, Shayxul mufassirin",
        "lineage": "Hijriy 224-yili Tabaristonning Omul shahrida tug‘ilganlar. Bag‘dodda yashab ijod qilib, hijriy 310-yili vafot etganlar.",
        "family": "Otalari o‘g‘illarining ilmga ishtiyoqini ko‘rib, ilm safarlarida moddiy va ma’naviy qo‘llab-quvvatlab turganlar.",
        "summary": "7 yoshda Qur’onni yod olgan, 9 yoshidan hadis yozishni boshlagan alloma. Eng mo‘tabar tafsir kitoblaridan biri — «Jome’ul bayon» (Tafsiri Tabariy) va mashhur tarix asari muallifi.",
        "keyFact": "Qirq yil davomida har kuni muntazam ravishda o‘nlab sahifadan ilmiy asar yozib borganlar."
      },
      "stories": {
        "storyTitle": "Vafot oldidan ham ilm yozib olish",
        "storyText": "Imom Tabariy (r.h.) biror daqiqalarini ham behuda sarflamasdilar. Shogirdlari u kishining yozgan kitoblarini umr kunlariga bo‘lib ko‘rishganida, har bir kunga o‘nlab sahifa to‘g‘ri kelganini ko‘rib hayratga tushishgan. Hatto vafotlaridan biroz avval ham yangi bir foydali duo eshitib, qog‘oz-qalam so‘rab yozib olganlar.",
        "quoteLabel": "Vaqtni qadrlash namunasi",
        "quoteText": "«Inson o‘limigacha ilm o‘rganishni to‘xtatmasligi kerak.»",
        "source": "Tarixi Bag‘dod",
        "lesson": "Har kuni oz-ozdan, ammo muntazam o‘qish va yozish insonni asrlar o‘tsa ham qadrlanadigan yutuqlarga olib boradi."
      },
      "quiz": [
        {
          "q": "«Jome’ul bayon» (Tafsiri Tabariy) nomli mashhur tafsir kitobining muallifi kim?",
          "options": [
            "Imom Tabariy (r.h.)",
            "Imom Moturidiy (r.h.)",
            "Imom Buxoriy (r.h.)",
            "Burhoniddin Marg‘inoniy (r.h.)"
          ],
          "correct": 0,
          "explanation": "«Jome’ul bayon» asarini Mufassirlar imomi Abu Ja’far Muhammad ibn Jarir at-Tabariy (r.h.) yozganlar."
        }
      ]
    },
    {
      "id": "imom_moturidiy",
      "categoryId": "mufassirlar",
      "subgroupId": null,
      "name": "Imom Moturidiy (r.h.)",
      "kunyaLaqab": "Abu Mansur, Imomul Hudo, «Ta’vilotul Qur’on» muallifi",
      "shortRole": "Imomul Hudo • «Ta’vilotul Qur’on» muallifi",
      "hijri": "238–333-h.",
      "lifespan": "95 yosh",
      "rankBadge": "Buyuk mufassir",
      "bio": {
        "fullName": "Abu Mansur Muhammad ibn Muhammad al-Moturidiy as-Samarqandiy",
        "kunya": "Abu Mansur, Imomul Hudo (Hidoyat imomi), Musahhihu aqoidil muslimin",
        "lineage": "Samarqand yaqinidagi Moturid qishlog‘ida tug‘ilib, shu yerda yashab ijod qilganlar va Samarqandda dafn etilganlar.",
        "family": "Samarqanddagi Hanafiy ilmiy maktabining eng yirik namoyandasi.",
        "summary": "Ahli sunna val jamoa aqidasining himoyachisi hamda Qur’oni karimga bag‘ishlangan ulkan «Ta’vilotul Qur’on» tafsirining muallifi.",
        "keyFact": "«Kitobut-tavhid» va «Ta’vilotul Qur’on» asarlari orqali sog‘lom aql va sahih naql uyg‘unligini isbotlab berganlar."
      },
      "stories": {
        "storyTitle": "Aql va naql uyg‘unligi maktabi",
        "storyText": "Imom Moturidiy (r.h.) o‘z tafsir va aqida asarlarida insonlarni ko‘r-ko‘rona ergashmaslikka, balki Qur’on oyatlarini sog‘lom aql va tafakkur bilan chuqur anglashga chaqirganlar. Shu sababli u kishining Samarqand maktabi asrlar davomida bag‘rikenglik va ilm-fan taraqqiyotiga beqiyos hissa qo‘shgan.",
        "quoteLabel": "Ilmiy tamoyillari",
        "quoteText": "Sog‘lom aql va sahih vahiy hech qachon bir-biriga zid kelmaydi.",
        "source": "Ta’vilotul Qur’on",
        "lesson": "Har bir bilimni chuqur fikrlab va tushunib o‘rganish insonni adashishdan asraydi."
      },
      "quiz": [
        {
          "q": "Samarqandlik buyuk alloma Imom Moturidiy (r.h.)ning mashhur tafsir kitobi qanday nomlanadi?",
          "options": [
            "Ta’vilotul Qur’on",
            "Jome’ul bayon",
            "Al-Hidoya",
            "Al-Muvatto"
          ],
          "correct": 0,
          "explanation": "Imom Moturidiy (r.h.) «Ta’vilotul Qur’on» nomli mashhur tafsir asarini yozganlar."
        }
      ]
    },

    /* ==================== FAQIHLLAR ==================== */
    {
      "id": "burhoniddin_marginoniy",
      "categoryId": "faqihlar",
      "subgroupId": null,
      "name": "Burhoniddin Marg‘inoniy (r.h.)",
      "kunyaLaqab": "Abul Hasan, «Al-Hidoya» muallifi, Farg‘ona allomasi",
      "shortRole": "«Al-Hidoya» muallifi • Farg‘ona allomasi",
      "hijri": "517–593-h.",
      "lifespan": "76 yosh",
      "rankBadge": "Buyuk faqih",
      "bio": {
        "fullName": "Abul Hasan Ali ibn Abu Bakr al-Farg‘oniy al-Marg‘inoniy",
        "kunya": "Burhoniddin, Abul Hasan, Sohibul Hidoya",
        "lineage": "Hijriy 517-yili Farg‘ona vodiysining Rishton (Marg‘ilon) hududida tug‘ilganlar. Samarqandda hijriy 593-yili vafot etganlar.",
        "family": "O‘g‘illari va nabiralari ham yirik faqihlar bo‘lib yetishgan.",
        "summary": "Hanafiy fiqhining eng mashhur va mo‘tabar darsligi — «Al-Hidoya» asarining muallifi. Bu asar sakkiz asrdan buyon dunyoning nufuzli madrasa va universitetlarida o‘rganib kelinmoqda.",
        "keyFact": "«Al-Hidoya» asarini 13 yil davomida ulkan sabr va xolis mehnat bilan yozib tugatganlar."
      },
      "stories": {
        "storyTitle": "13 yillik xolis mehnat samarasi",
        "storyText": "Burhoniddin Marg‘inoniy (r.h.) «Al-Hidoya» kitobini yozish davomida 13 yil mobaynida deyarli har kuni ro‘za tutib, xolis niyat bilan qalam tebratganlari rivoyat qilinadi. Shon-shuhrat uchun emas, balki insonlarga adolat va foyda yetkazish uchun yozilgani bois bu asar butun dunyoda e’tirof topdi.",
        "quoteLabel": "Allomaning merosi",
        "quoteText": "«Al-Hidoya» — adolat, inson huquqlari va go‘zal muomala qoidalarini jamlagan benazir fiqhiy xazinadir.",
        "source": "Hanafiy tabaqot kitoblari",
        "lesson": "Xolis niyat va sabr-toqat bilan qilingan mehnat asrlar o‘tsa ham odamlarga foyda keltirib turadi."
      },
      "quiz": [
        {
          "q": "Burhoniddin Marg‘inoniy (r.h.)ning 13 yil davomida yozgan mashhur fiqh asari qaysi?",
          "options": [
            "Al-Hidoya",
            "Riyozus solihin",
            "Ar-Risola",
            "Al-Muvatto"
          ],
          "correct": 0,
          "explanation": "Farg‘ona allomasi Burhoniddin Marg‘inoniy (r.h.) «Al-Hidoya» asarining muallifidirlar."
        }
      ]
    },
    {
      "id": "imom_navaviy",
      "categoryId": "faqihlar",
      "subgroupId": null,
      "name": "Imom Navaviy (r.h.)",
      "kunyaLaqab": "Abu Zakariyo, «Riyozus solihin» va «Arba’in» muallifi",
      "shortRole": "«Riyozus solihin» va «Arba’in» muallifi",
      "hijri": "631–676-h.",
      "lifespan": "45 yosh",
      "rankBadge": "Buyuk faqih va muhaddis",
      "bio": {
        "fullName": "Abu Zakariyo Yahyo ibn Sharaf an-Navaviy ad-Dimashqiy",
        "kunya": "Abu Zakariyo, Muhyiddin, Imom Navaviy",
        "lineage": "Hijriy 631-yili Shomning Navo qishlog‘ida tug‘ilib, Damashqda ta’lim olganlar va hijriy 676-yili vafot etganlar.",
        "family": "Otalari kamtarin do‘kondor bo‘lib, o‘g‘illarining ilmga oshiqligini ko‘rib Damashqqa o‘qishga yuborganlar.",
        "summary": "45 yillik qisqa umrlari davomida «Riyozus solihin», «Qirq hadis» (Arba’in), «Al-Azkor» va «Sahihi Muslim sharhi» kabi o‘nlab barakali asarlar bitgan buyuk faqih va muhaddis.",
        "keyFact": "Bolaliklarida tengdoshlari o‘ynashga chaqirganida, Qur’on o‘qishni afzal ko‘rib ilmga berilganlar."
      },
      "stories": {
        "storyTitle": "Kuniga o‘n ikki dars",
        "storyText": "Imom Navaviy (r.h.) Damashqda tahsil olayotgan yillarida har kuni ustozlaridan 12 ta turli dars olardilar: fiqh, hadis, arab tili va usuldan. Yo‘lda ketayotib ham vaqtni zoye qilmasdan dars takrorlab yurardilar. Shu qisqa umrlarida yozgan kitoblari bugun dunyoning deyarli har bir musulmon xonadonida o‘qiladi.",
        "quoteLabel": "Mashhur kitoblari",
        "quoteText": "«Riyozus solihin» va «Qirq hadis» (Arba’in) — go‘zal axloq va odob o‘rganish uchun eng mo‘tabar hadis to‘plamlaridir.",
        "source": "Tabaqotush-Shofe’iyya",
        "lesson": "Umrning qadri yillarning soni bilan emas, balki unda qilingan foydali ilm va ezgu ishlar bilan o‘lchanadi."
      },
      "quiz": [
        {
          "q": "«Riyozus solihin» va «Qirq hadis» (Arba’in) asarlarining muallifi qaysi buyuk faqih va muhaddis?",
          "options": [
            "Imom Navaviy (r.h.)",
            "Burhoniddin Marg‘inoniy (r.h.)",
            "Imom Tabariy (r.h.)",
            "Imom Termiziy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Imom Navaviy (r.h.) (631–676-h.) «Riyozus solihin» va «Qirq hadis» (Arba’in) asarlarining muallifidirlar."
        }
      ]
    }
  ],
  "leaderboardSamples": [
    {
      "name": "Abdulloh M.",
      "points": 380,
      "badge": "Peshqadamlar vorisi",
      "read": 32
    },
    {
      "name": "Muhammadali",
      "points": 295,
      "badge": "Peshqadamlar vorisi",
      "read": 24
    },
    {
      "name": "Zaynabbonu",
      "points": 230,
      "badge": "Peshqadamlar vorisi",
      "read": 19
    },
    {
      "name": "Bilolbek",
      "points": 165,
      "badge": "Oltin qalam",
      "read": 14
    },
    {
      "name": "Soliha",
      "points": 115,
      "badge": "Ilm chirog‘i",
      "read": 9
    },
    {
      "name": "Yusufjon",
      "points": 65,
      "badge": "Ilm chirog‘i",
      "read": 5
    }
  ]
};
