// Peshqadamlar hayoti — Ma'lumotlar bazasi (v2.0 — Rishton sopoli va Moviy osmon)
const APP_DATA = {
  "categories": [
    {
      "id": "sahobalar",
      "title": "Sahobalar",
      "subtitle": "Asharai Mubashshara va Badr ahli",
      "description": "Rasululloh (s.a.v.)ni iymon bilan ko‘rgan va islomda vafot etgan ulug‘ zotlar.",
      "icon": "arch",
      "color": "#0E8A8A",
      "hasSubgroups": true,
      "subgroups": [
        {
          "id": "asharai_mubashshara",
          "title": "1. Asharai Mubashshara",
          "subtitle": "Jannat bashorati berilgan buyuk sahobalar",
          "badge": "Jannat bashorati"
        },
        {
          "id": "badr_ahli",
          "title": "2. Badr ahli va fidoyi sahobalar",
          "subtitle": "Islomning ilk davridagi qahramon sahobalar",
          "badge": "Badr ishtirokchilari"
        }
      ]
    },
    {
      "id": "tobeinlar",
      "title": "Tobeinlar",
      "subtitle": "Ulug‘ tobeinlar hayoti",
      "description": "Sahobalarni ko‘rib, ulardan ilm va odob olgan ikkinchi avlod peshqadamlari.",
      "icon": "lamp",
      "color": "#4F46E5",
      "hasSubgroups": false
    },
    {
      "id": "tabaa_tobeinlar",
      "title": "Tabaa tobeinlar",
      "subtitle": "Ilm zanjiri vorislari",
      "description": "Tobeinlardan ta’lim olib, sunnat va ilmni keyingi avlodga yetkazgan uchinchi avlod.",
      "icon": "compass",
      "color": "#0284C7",
      "hasSubgroups": false
    },
    {
      "id": "mujtahid_imomlar",
      "title": "Mujtahid imomlar",
      "subtitle": "To‘rt buyuk mazhab imomlari",
      "description": "Qur’on va Sunnat asosida islom fiqhini tizimga solgan to‘rt ulug‘ mujtahid imom.",
      "icon": "dome",
      "color": "#1B3B6F",
      "hasSubgroups": false
    },
    {
      "id": "muhaddislar",
      "title": "Muhaddislar",
      "subtitle": "Hadis peshqadamlari",
      "description": "Payg‘ambarimiz (s.a.v.) hadislarini to‘plab, sahihini ajratib bergan buyuk imomlar.",
      "icon": "quill",
      "color": "#0D9488",
      "hasSubgroups": false
    },
    {
      "id": "mufassirlar",
      "title": "Mufassirlar",
      "subtitle": "Tafsir va bayon ulamolari",
      "description": "Qur’oni karim oyatlarining ma’nolarini sharhlab bergan buyuk olimlar.",
      "icon": "book",
      "color": "#2563EB",
      "hasSubgroups": false
    },
    {
      "id": "faqihlar",
      "title": "Faqihlar",
      "subtitle": "Fiqh va fatvo olimlari",
      "description": "Islom huquqi va odobiga oid mo‘tabar asarlar bitgan buyuk allomalar.",
      "icon": "scales",
      "color": "#1D4ED8",
      "hasSubgroups": false
    }
  ],
  "scholars": [
    {
      "id": "abu_bakr",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara",
      "name": "Abu Bakr Siddiq (r.a.)",
      "shortRole": "Islomning 1-xalifasi",
      "hijri": "Hijriy 13-yil vafot etgan",
      "lifespan": "63 yosh",
      "rankBadge": "Asharai Mubashshara",
      "bio": {
        "fullName": "Abdulloh ibn Usmon (Abu Quhofa) at-Taymiy al-Qurashiy",
        "lineage": "Quraysh qabilasining Banu Taym urug‘idan. Rasululloh (s.a.v.) bilan nasablari Murra ibn Ka’bda tutashadi.",
        "family": "Otalari Abu Quhofa, onalari Ummul Xayr. Farzandlari: Abdulloh, Abdurahmon, Muhammad, Asmo, Oisha (mo‘minlar onasi) va Ummu Kulsum.",
        "summary": "Erkaklardan birinchi bo‘lib iymon keltirgan, Rasululloh (s.a.v.)ning eng yaqin do‘stlari va hijratdagi hamrohlari. Payg‘ambarimiz (s.a.v.) vafotlaridan so‘ng musulmonlarning birinchi xalifasi bo‘lib, Qur’oni karimni bir mushafga jamlash ishiga boshchilik qilganlar.",
        "keyFact": "Isro va Me’roj voqeasini hech ikkilanmay tasdiqlaganlari uchun Rasululloh (s.a.v.) u kishiga «Siddiq» (eng rostgo‘y, tasdiqlovchi) unvonini berganlar."
      },
      "stories": {
        "storyTitle": "Savr g‘oridagi sadoqat",
        "storyText": "Hijrat kechasi Rasululloh (s.a.v.) bilan Savr g‘origa yashiringanlarida, mushriklar g‘or og‘zigacha kelib qolishadi. Abu Bakr (r.a.) o‘zlari uchun emas, Payg‘ambarimiz (s.a.v.) uchun xavotirlanib: «Yo Rasululloh, agar ulardan biri oyog‘i ostiga qarasa, bizni ko‘rib qoladi», dedilar. Shunda Rasululloh (s.a.v.): «Ey Abu Bakr, uchinchi sherigi Alloh bo‘lgan ikki kishi haqida nima deb o‘ylaysan? G‘am chekma, albatta Alloh biz bilan birgadir», deb tasalli berdilar.",
        "quoteLabel": "Rivoyat qilgan hadislaridan",
        "quoteText": "«Allohdan afv va ofiyatni so‘ranglar. Chunki iymondan so‘ng ofiyatdan ko‘ra yaxshiroq ne’mat berilmagan.» (Imom Termiziy va Imom Ahmad rivoyati)",
        "lesson": "Haqiqiy do‘stlik — qiyin kunda sodiq qolish va har qanday holatda Allohga tavakkul qilishdir."
      },
      "quiz": [
        {
          "q": "Abu Bakr (r.a.)ga «Siddiq» unvoni qaysi voqeadan so‘ng berilgan?",
          "options": [
            "Badr g‘azotidan so‘ng",
            "Isro va Me’rojni darhol tasdiqlaganlaridan so‘ng",
            "Xalifa bo‘lganlaridan so‘ng",
            "Madinaga yetib borganlaridan so‘ng"
          ],
          "correct": 1,
          "explanation": "Isro va Me’roj voqeasini eshitgan zahoti hech ikkilanmay tasdiqlaganlari uchun «Siddiq» deb atalganlar."
        },
        {
          "q": "Abu Bakr Siddiq (r.a.)ning xalifalik davridagi eng ulkan xizmatlaridan biri nima?",
          "options": [
            "Qur’oni karimni ilk bor bir kitob (mushaf) holiga jamlash",
            "Hijriy taqvimni joriy qilish",
            "Quddusni fath qilish",
            "Samarqandga elchi yuborish"
          ],
          "correct": 0,
          "explanation": "Umar (r.a.)ning maslahatlari bilan Zayd ibn Sobit (r.a.) boshchiligida Qur’oni karim ilk bor bir mushafga jamlangan."
        }
      ]
    },
    {
      "id": "umar_xattob",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara",
      "name": "Umar ibn Xattob (r.a.)",
      "shortRole": "Islomning 2-xalifasi • Al-Foruq",
      "hijri": "Hijriy 23-yil shahid bo‘lgan",
      "lifespan": "63 yosh",
      "rankBadge": "Asharai Mubashshara",
      "bio": {
        "fullName": "Umar ibn Xattob ibn Nufayl al-Adaviy al-Qurashiy",
        "lineage": "Quraysh qabilasining Banu Adiy urug‘idan. Kunyalari Abu Hafs, laqablari «Al-Foruq» (haq bilan botilni ajratuvchi).",
        "family": "Otalari Xattob ibn Nufayl, onalari Hantama. Mashhur farzandlari: Abdulloh ibn Umar (ulug‘ olim sahoba) va Hafsa (mo‘minlar onasi).",
        "summary": "U kishining Islomga kirishlari musulmonlar uchun ulkan quvvat bo‘ldi. O‘n yillik xalifalik davrlarida adolatli boshqaruv, hijriy taqvim, devonlar (davlat boshqaruvi) va shaharsozlik tizimlarini yo‘lga qo‘ydilar.",
        "keyFact": "Musulmonlar tarixida ilk bor «Amirul mo‘minin» (mo‘minlar amiri) unvoni bilan atalgan zot."
      },
      "stories": {
        "storyTitle": "Tungi nazorat va och qolgan bolalar",
        "storyText": "Xalifa Umar (r.a.) kechalari xalq ahvolidan xabar olish uchun Madina ko‘chalarini aylanardilar. Bir kecha bir ayol qozonda tosh qaynatib, ochlikdan yig‘layotgan bolalarini ovutayotganini ko‘rdilar. Umar (r.a.) darhol baytulmoldan bir qop un va yog‘ni o‘z yelkalari bilan ko‘tarib keldilar. Xizmatchilari: «Men ko‘taray», deganida: «Qiyomat kuni mening gunohlarimni sen ko‘tarasanmi?» deb javob berdilar va o‘zlari taom pishirib bolalarni to‘ydirdilar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Hisob-kitob qilinishingizdan oldin o‘zingizni hisob-kitob qilinglar.»",
        "lesson": "Mas’uliyat — faqat buyruq berish emas, balki muhtojlarga shaxsan yordam qo‘lini cho‘zish va adolatli bo‘lishdir."
      },
      "quiz": [
        {
          "q": "Umar ibn Xattob (r.a.)ning «Al-Foruq» laqabi qanday ma’noni anglatadi?",
          "options": [
            "Eng saxiy",
            "Haq bilan botilni ajratuvchi",
            "Ikki nur sohibi",
            "Allohning qilichi"
          ],
          "correct": 1,
          "explanation": "«Al-Foruq» — haq bilan botilning orasini ajratuvchi degan ma’noni bildiradi."
        },
        {
          "q": "Hijriy yil hisobi (taqvimi) qaysi xalifa davrida rasman joriy etilgan?",
          "options": [
            "Abu Bakr Siddiq (r.a.)",
            "Umar ibn Xattob (r.a.)",
            "Usmon ibn Affon (r.a.)",
            "Ali ibn Abu Tolib (r.a.)"
          ],
          "correct": 1,
          "explanation": "Hijriy taqvim Umar ibn Xattob (r.a.) davrida sahobalar kengashi bilan rasman joriy qilingan."
        }
      ]
    },
    {
      "id": "usmon_affon",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara",
      "name": "Usmon ibn Affon (r.a.)",
      "shortRole": "Islomning 3-xalifasi • Zunnurayn",
      "hijri": "Hijriy 35-yil shahid bo‘lgan",
      "lifespan": "82 yosh",
      "rankBadge": "Asharai Mubashshara",
      "bio": {
        "fullName": "Usmon ibn Affon ibn Abul Os al-Umaviy al-Qurashiy",
        "lineage": "Qurayshning Banu Umayya urug‘idan. Rasululloh (s.a.v.) bilan nasablari Abdumanofda tutashadi.",
        "family": "Rasululloh (s.a.v.)ning ikki qizlari — avval Ruqayya (r.a.), u kishi vafotlaridan so‘ng Ummu Kulsum (r.a.)ga uylanganlar.",
        "summary": "O‘ta hayoli, yumshoq tabiatli va saxovatpesha sahoba. Habashiston va Madinaga hijrat qilganlar. Xalifalik davrlarida Qur’oni karim nusxalarini ko‘paytirib, yirik islom shaharlariga yuborganlar.",
        "keyFact": "Payg‘ambarimiz (s.a.v.)ning ikki qizlariga uylanganlari uchun «Zunnurayn» (ikki nur sohibi) deb atalganlar."
      },
      "stories": {
        "storyTitle": "Ruma qudug‘i va saxovat",
        "storyText": "Musulmonlar Madinaga hijrat qilganlarida ichimlik suvi tanqis edi. Faqat «Ruma» nomli quduqda chuchuk suv bor bo‘lib, uning egasi suvni qimmatga sotardi. Rasululloh (s.a.v.): «Kim Ruma qudug‘ini sotib olib, musulmonlarga vaqf qilsa, unga jannatda undan yaxshiroq buloq beriladi», dedilar. Usmon (r.a.) darhol o‘sha quduqni o‘z mablag‘lariga sotib olib, barcha musulmonlar uchun bepul vaqf qildilar.",
        "quoteLabel": "Rivoyat qilgan mashhur hadislari",
        "quoteText": "«Sizlarning eng yaxshingiz — Qur’onni o‘rgangan va uni boshqalarga o‘rgatganingizdir.» (Imom Buxoriy rivoyati)",
        "lesson": "Haqiqiy boylik — to‘plagan molingiz emas, balki insonlar manfaatiga sarflagan xayr-ehsoningizdir."
      },
      "quiz": [
        {
          "q": "Usmon ibn Affon (r.a.) nima sababdan «Zunnurayn» deb atalganlar?",
          "options": [
            "Ikki marta hijrat qilganlari uchun",
            "Rasululloh (s.a.v.)ning ikki qizlariga uylanganlari uchun",
            "Ikki quduq sotib olganlari uchun",
            "Ikki marta xalifa bo‘lganlari uchun"
          ],
          "correct": 1,
          "explanation": "Ruqayya va Ummu Kulsum (r.a.) onalarimizga uylanganlari uchun «Ikki nur sohibi» — Zunnurayn deb atalganlar."
        },
        {
          "q": "«Sizlarning eng yaxshingiz — Qur’onni o‘rgangan va o‘rgatganingizdir» hadisini kim rivoyat qilgan?",
          "options": [
            "Usmon ibn Affon (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Said ibn Musayyib"
          ],
          "correct": 0,
          "explanation": "Ushbu mashhur hadisni Usmon ibn Affon (r.a.) rivoyat qilganlar va Imom Buxoriy «Sahih»larida keltirganlar."
        }
      ]
    },
    {
      "id": "ali_abu_tolib",
      "categoryId": "sahobalar",
      "subgroupId": "asharai_mubashshara",
      "name": "Ali ibn Abu Tolib (r.a.)",
      "shortRole": "Islomning 4-xalifasi • Asadulloh",
      "hijri": "Hijriy 40-yil shahid bo‘lgan",
      "lifespan": "63 yosh",
      "rankBadge": "Asharai Mubashshara",
      "bio": {
        "fullName": "Ali ibn Abu Tolib ibn Abdulmuttalib al-Hoshimiy",
        "lineage": "Rasululloh (s.a.v.)ning amakivachchalari va kuyovlari. Kunyalari Abul Hasan va Abu Turob.",
        "family": "Rasululloh (s.a.v.)ning qizlari Fotima (r.a.)ga uylanganlar. Farzandlari: Hasan, Husayn, Zaynab va Ummu Kulsum.",
        "summary": "Yosh bolalar orasida birinchi bo‘lib Islomni qabul qilganlar. Payg‘ambarimiz (s.a.v.) xonadonlarida tarbiya topgan, beqiyos shijoat, chuqur ilm, fasohat va qozilik (adolatli hukm chiqarish) salohiyati bilan mashhur bo‘lganlar.",
        "keyFact": "Hijrat kechasi Rasululloh (s.a.v.)ning o‘rinlariga yotib, Makkadagi omonatlarni egalariga topshirish vazifasini jasorat bilan ado etganlar."
      },
      "stories": {
        "storyTitle": "Ilm va molning farqi",
        "storyText": "Bir kuni Ali (r.a.)dan so‘rashdi: «Ilm afzalmi yoki mol-dunyo?» U kishi ajoyib javob berdilar: «Ilm afzaldir! Chunki ilm — payg‘ambarlarning merosi, mol esa boylarning merosi. Ilm seni qo‘riqlaydi, molni esa sen qo‘riqlaysan. Mol sarflagan sari kamayadi, ilm esa tarqatgan sari ko‘payadi!»",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Kim menga birgina harf o‘rgatsa, uning hurmatini umrbod saqlayman.»",
        "lesson": "Ilm olishga intiling — chunki ilm insonni hamisha himoya qiladi va ulashgan sari ko‘payib boradi."
      },
      "quiz": [
        {
          "q": "Yosh bolalar orasida birinchi bo‘lib Islomni qabul qilgan sahoba kim?",
          "options": [
            "Usmon ibn Affon (r.a.)",
            "Ali ibn Abu Tolib (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Umar ibn Xattob (r.a.)"
          ],
          "correct": 1,
          "explanation": "Ali ibn Abu Tolib (r.a.) o‘n yoshlarida yosh bolalar ichida birinchi bo‘lib iymon keltirganlar."
        },
        {
          "q": "Ali (r.a.)ning ta’kidlashicha, sarflagan sari ko‘payadigan narsa nima?",
          "options": [
            "Oltin-kumush",
            "Ilm",
            "Mansab",
            "Sayohat"
          ],
          "correct": 1,
          "explanation": "Ali (r.a.) «Mol sarflagan sari kamayadi, ilm esa tarqatgan sari ko‘payadi», deganlar."
        }
      ]
    },
    {
      "id": "bilol_raboh",
      "categoryId": "sahobalar",
      "subgroupId": "badr_ahli",
      "name": "Bilol ibn Raboh (r.a.)",
      "shortRole": "Islomning ilk muazzini",
      "hijri": "Hijriy 20-yil vafot etgan",
      "lifespan": "60 yoshdan oshgan",
      "rankBadge": "Badr ishtirokchisi",
      "bio": {
        "fullName": "Bilol ibn Raboh al-Habashiy (r.a.)",
        "lineage": "Asli habashistonlik bo‘lib, Makkada qul holida Islomni qabul qilgan ilk yetti sahobadan biri.",
        "family": "Onalari Hamoma. Abu Bakr Siddiq (r.a.) u kishini qullikdan sotib olib ozod qilganlar.",
        "summary": "Badr va barcha asosiy g‘azotlarda qatnashganlar. Madinada azon joriy etilganda, shirinzabon va jarangdor ovozlari tufayli Islom tarixidagi birinchi muazzin bo‘lganlar.",
        "keyFact": "Makka fath qilingan kuni Ka’ba tomiga chiqib ilk bor azon aytish sharafiga muyassar bo‘lganlar."
      },
      "stories": {
        "storyTitle": "«Ahad, Ahad!» — metin iymon",
        "storyText": "Makkada mushriklar Bilol (r.a.)ni qizigan qumga yotqizib, ko‘ksilariga og‘ir xarsangtosh qo‘yishardi va dinlaridan qaytishni talab qilishardi. Shunday og‘ir azob ostida ham Bilol (r.a.) faqat: «Ahad! Ahad!» (Alloh yagonadir!) deya takrorlardilar. Oxiri Abu Bakr Siddiq (r.a.) u kishini katta mablag‘ evaziga ozod qildilar.",
        "quoteLabel": "Rasululloh (s.a.v.)ning so‘zlari",
        "quoteText": "«Ey Bilol, turib azon ayt, namoz bilan bizni rohatlantir!» (Abu Dovud rivoyati)",
        "lesson": "Insonning qadri uning nasl-nasabi yoki boyligida emas, balki iymoni, sabri va sadoqatidadir."
      },
      "quiz": [
        {
          "q": "Islom tarixidagi birinchi muazzin kim?",
          "options": [
            "Mus’ab ibn Umayr (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Abdulloh ibn Umar (r.a.)",
            "Zayd ibn Sobit (r.a.)"
          ],
          "correct": 1,
          "explanation": "Bilol ibn Raboh (r.a.) Madinada ilk bor azon aytgan sahobadir."
        }
      ]
    },
    {
      "id": "musab_umayr",
      "categoryId": "sahobalar",
      "subgroupId": "badr_ahli",
      "name": "Mus’ab ibn Umayr (r.a.)",
      "shortRole": "Islomning ilk muallimi (elchisi)",
      "hijri": "Hijriy 3-yil Uhudda shahid bo‘lgan",
      "lifespan": "40 yosh atrofida",
      "rankBadge": "Badr ishtirokchisi",
      "bio": {
        "fullName": "Mus’ab ibn Umayr ibn Hoshim al-Abdariy al-Qurashiy",
        "lineage": "Qurayshning eng boy va obro‘li xonadonlaridan birida ulg‘aygan yosh sahoba.",
        "family": "Onalari Xunos bint Molik. Makkaning eng ko‘rkam va yaxshi kiyingan yigitlaridan biri bo‘lgan.",
        "summary": "Islomni qabul qilgach, butun dabdabali hayotdan voz kechib ilm va da’vat yo‘lini tanladi. Rasululloh (s.a.v.) u kishini hijratdan oldin Madinaga Qur’on va Islom ta’limini o‘rgatish uchun ilk elchi qilib yuborganlar.",
        "keyFact": "Madina ahli u kishining chiroyli odobi va ta’limi sababli ommaviy ravishda Islomni qabul qilgan va u kishini «Al-Muqri’» (Qur’on muallimi) deb ataganlar."
      },
      "stories": {
        "storyTitle": "Yumshoq so‘z bilan qalblarni fath etish",
        "storyText": "Mus’ab (r.a.) Madinada odamlarga Qur’on o‘rgatib turganida, qabila boshliqlaridan biri g‘azab bilan nayzasini ko‘tarib keldi. Mus’ab (r.a.) qo‘rqmasdan, muloyimlik bilan: «Avval o‘tirib tinglang, yoqsa qabul qilasiz, yoqmasa ketamiz», dedilar va Qur’on tilovat qildilar. Bu go‘zal odob va tilovatdan ta’sirlangan qabila boshlig‘i o‘sha yerning o‘zida iymon keltirdi.",
        "quoteLabel": "Hayotiy shiorlari",
        "quoteText": "Go‘zal muomala, sabr va ilm har qanday qattiq qalbni yumshatadi.",
        "lesson": "Yoshlik — ilm olish, foydali inson bo‘lish va go‘zal axloq bilan o‘rnak ko‘rsatish uchun eng qimmatli davrdir."
      },
      "quiz": [
        {
          "q": "Rasululloh (s.a.v.) hijratdan oldin Madinaga ilk muallim qilib kimni yuborganlar?",
          "options": [
            "Bilol ibn Raboh (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Umar ibn Xattob (r.a.)",
            "Ali ibn Abu Tolib (r.a.)"
          ],
          "correct": 1,
          "explanation": "Mus’ab ibn Umayr (r.a.) Madinaga yuborilgan birinchi muallim va elchi bo‘lganlar."
        }
      ]
    },
    {
      "id": "said_musayyib",
      "categoryId": "tobeinlar",
      "subgroupId": null,
      "name": "Said ibn Musayyib (r.h.)",
      "shortRole": "Tobeinlar sayyidi • Madina faqihi",
      "hijri": "Hijriy 15–94-yillar",
      "lifespan": "79 yosh",
      "rankBadge": "Tobeinlar peshvosi",
      "bio": {
        "fullName": "Abu Muhammad Said ibn al-Musayyib ibn Hazn al-Qurashiy",
        "lineage": "Umar ibn Xattob (r.a.) xalifaligining ikkinchi yilida Madinada tug‘ilganlar.",
        "family": "Mashhur sahoba Abu Hurayra (r.a.)ning kuyovlari bo‘lganlar va u kishidan ko‘plab hadislar rivoyat qilganlar.",
        "summary": "Madinadagi yetti buyuk faqihning eng peshqadami. Usmon, Ali, Oisha va Abu Hurayra (r.a.) kabi ulug‘ sahobalardan ilm olganlar.",
        "keyFact": "Qirq yil davomida Masjidun Nabaviyda jamoat namozining birinchi takbirini biror marta ham o‘tkazib yubormaganlar."
      },
      "stories": {
        "storyTitle": "Ilm uchun safar va qanoat",
        "storyText": "Said ibn Musayyib (r.h.) bitta hadisni eshitish va tekshirish uchun kecha-kunduz yo‘l bosib safar qilardilar. Zaytun yog‘i savdosi bilan halol rizq topib, hech qachon hokimlardan hadya olmaganlar. Hattoki qizlarini boy xalifaning o‘g‘liga emas, balki kambag‘al, ammo ilmli va taqvodor shogirdlariga turmushga berganlar.",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Bitta hadisni o‘rganish uchun tunu kun yo‘l yurgan paytlarim bo‘lgan.»",
        "lesson": "Ilmga muhabbat va halol mehnat insonni haqiqiy mustaqil va hurmatli shaxsga aylantiradi."
      },
      "quiz": [
        {
          "q": "Said ibn Musayyib (r.h.) qaysi mashhur sahobaning kuyovi va shogirdi bo‘lganlar?",
          "options": [
            "Abu Hurayra (r.a.)",
            "Bilol ibn Raboh (r.a.)",
            "Mus’ab ibn Umayr (r.a.)",
            "Umar ibn Abdulaziz"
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
      "shortRole": "Basra olimi va zohidi",
      "hijri": "Hijriy 21–110-yillar",
      "lifespan": "89 yosh",
      "rankBadge": "Buyuk tobein",
      "bio": {
        "fullName": "Abu Said al-Hasan ibn Yasar al-Basriy",
        "lineage": "Madinada tug‘ilganlar. Onalari Xayra Rasululloh (s.a.v.)ning zavjalari Ummu Salama (r.a.)ning xizmatlarida bo‘lganlar.",
        "family": "Bolaliklari Madinada, sahobalar davrasida o‘tgan; keyinchalik Basra shahrida yashab, buyuk ilm maktabiga asos solganlar.",
        "summary": "O‘z davrining eng fasohatli voizi, faqihi va tarbiyachisi. U kishining so‘zlari payg‘ambarona hikmatga yaqinligi bilan mashhur bo‘lgan.",
        "keyFact": "Ummu Salama (r.a.)ning tarbiyalarini olganlar va yetmishdan ortiq Badr ishtirokchisi bo‘lgan sahobalarni ko‘rganlar."
      },
      "stories": {
        "storyTitle": "Vaqtning qadri haqida ibrat",
        "storyText": "Hasan Basriy (r.h.) shogirdlariga doimo vaqtni behuda sarflamaslikni uqtirardilar: «Ey Odam farzandi! Sen aslida kunlardan iboratsan. Har bir kun o‘tgani sayin sening bir bo‘laging ketadi!» Shuning uchun har bir tongni foydali ilm va ezgu amal bilan qarshi olishga chaqirardilar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Yoshlikda o‘rganilgan ilm — toshga o‘yilgan naqsh kabidir.»",
        "lesson": "Har bir kuningizni qadrlang: yoshlikda egallangan bilim umrbod xotirada qoladi."
      },
      "quiz": [
        {
          "q": "«Ey Odam farzandi! Sen aslida kunlardan iboratsan» degan mashhur hikmat kimga tegishli?",
          "options": [
            "Hasan Basriy (r.h.)",
            "Imom Buxoriy",
            "Imom Shofe’iy",
            "Burhoniddin Marg‘inoniy"
          ],
          "correct": 0,
          "explanation": "Bu vaqt qadri haqidagi mashhur hikmat buyuk tobein Hasan Basriy (r.h.)ga tegishlidir."
        }
      ]
    },
    {
      "id": "umar_abdulaziz",
      "categoryId": "tobeinlar",
      "subgroupId": null,
      "name": "Umar ibn Abdulaziz (r.h.)",
      "shortRole": "Adolatli xalifa • 5-roshid xalifa",
      "hijri": "Hijriy 61–101-yillar",
      "lifespan": "40 yosh",
      "rankBadge": "Adolat timsoli",
      "bio": {
        "fullName": "Umar ibn Abdulaziz ibn Marvon al-Umaviy",
        "lineage": "Onalari Ummu Osim — xalifa Umar ibn Xattob (r.a.)ning nabiralari.",
        "family": "Madinada ulamolar davrasida tarbiya topgan. Ikki yarim yillik xalifalik davrida beqiyos adolat o‘rnatgan.",
        "summary": "Tarixchilar adolati sababli u kishini «beshinchi roshid xalifa» deb atashadi. Hadislarni rasman yozib to‘plash (tadvin) haqida ilk davlat farmonini berganlar.",
        "keyFact": "U kishining qisqa, ammo adolatli boshqaruvi natijasida mamlakatda zakot oladigan faqir kishi topilmay qolgan."
      },
      "stories": {
        "storyTitle": "Ikki sham voqeasi",
        "storyText": "Umar ibn Abdulaziz (r.h.) kechasi davlat ishlarini yuritib o‘tirganlarida bir mehmon kirib, shaxsiy mavzuda gap boshladi. Xalifa darhol stoldagi shamni o‘chirib, boshqa shamni yoqdilar. Mehmon hayron bo‘lib sababini so‘raganida: «Avvalgi sham davlat mulki edi, shaxsiy suhbatimizda xalq haqini yoqishga haqqim yo‘q. Bu ikkinchisi o‘z pulimga olingan sham», deb javob berdilar.",
        "quoteLabel": "Olimlarga yuborgan farmonlaridan",
        "quoteText": "«Rasululloh (s.a.v.)ning hadislarini izlab topinglar va yozib olinglar, chunki men ilmning yo‘qolib ketishidan qo‘rqaman.»",
        "lesson": "Omonatdorlik va birovning haqqidan qo‘rqish — eng kichik narsada ham halol bo‘lishdan boshlanadi."
      },
      "quiz": [
        {
          "q": "Hadislarni rasman yozib to‘plashga ilk bor davlat miqyosida buyruq bergan rahbar kim?",
          "options": [
            "Umar ibn Abdulaziz (r.h.)",
            "Imom Molik",
            "Hasan Basriy",
            "Sufyon Savriy"
          ],
          "correct": 0,
          "explanation": "Umar ibn Abdulaziz (r.h.) hijriy 100-yillar atrofida hadislarni rasman to‘plashga farmon berganlar."
        }
      ]
    },
    {
      "id": "sufyon_savriy",
      "categoryId": "tabaa_tobeinlar",
      "subgroupId": null,
      "name": "Sufyon Savriy (r.h.)",
      "shortRole": "Hadisda amirul mo‘minin",
      "hijri": "Hijriy 97–161-yillar",
      "lifespan": "64 yosh",
      "rankBadge": "Buyuk tabaa tobein",
      "bio": {
        "fullName": "Abu Abdulloh Sufyon ibn Said as-Savriy al-Kufiy",
        "lineage": "Kufa shahrida ilmli oilada tug‘ilganlar. Onalari ilm olishlari uchun barcha sharoitni yaratib berganlar.",
        "family": "Otalari Said ibn Masruq ham ishonchli muhaddis bo‘lgan.",
        "summary": "O‘z davrining eng kuchli hofiz muhaddisi va faqihlaridan biri. O‘tkir xotirasi va taqvosi sababli zamondoshlari u kishini «hadisda amirul mo‘minin» deb ulug‘lashgan.",
        "keyFact": "Onalari u kishiga: «O‘g‘lim, sen ilm ol, ro‘zg‘orimizni men ip yigirib tebrataman. Faqat o‘rgangan har o‘nta harfing amalingda aks etsin», deb nasihat qilganlar."
      },
      "stories": {
        "storyTitle": "Ona duosi va ilmga amal",
        "storyText": "Sufyon Savriy (r.h.) yoshliklaridan o‘ta zakiy edilar. Onalari u kishiga: «Agar o‘rgangan ilming seni yanada kamtar, odobli va halol qilayotganini sezsang, o‘qishda davom et», derdilar. Shu tarbiya tufayli Sufyon Savriy nafaqat buyuk olim, balki beqiyos odob sohibi bo‘lib yetishdilar.",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Ilm avval tinglanadi, so‘ng yodlanadi, keyin unga amal qilinadi va nihoyat boshqalarga tarqatiladi.»",
        "lesson": "Haqiqiy ilm — faqat daftar to‘ldirish emas, balki xulqimizni go‘zallashtirishdir."
      },
      "quiz": [
        {
          "q": "Sufyon Savriy (r.h.)ga ko‘ra, ilm o‘rganishning to‘g‘ri tartibi qanday?",
          "options": [
            "Tinglash, yodlash, amal qilish va tarqatish",
            "Faqat kitob yig‘ish",
            "Faqat bahslashish",
            "Tez o‘qib unutish"
          ],
          "correct": 0,
          "explanation": "Sufyon Savriy (r.h.) ilmning samarasi amal qilish va uni boshqalarga o‘rgatishda ekanini ta’kidlaganlar."
        }
      ]
    },
    {
      "id": "abdulloh_muborak",
      "categoryId": "tabaa_tobeinlar",
      "subgroupId": null,
      "name": "Abdulloh ibn Muborak (r.h.)",
      "shortRole": "Xuroson allomasi • Ilm va saxovat sohibi",
      "hijri": "Hijriy 118–181-yillar",
      "lifespan": "63 yosh",
      "rankBadge": "Buyuk tabaa tobein",
      "bio": {
        "fullName": "Abu Abdurahmon Abdulloh ibn Muborak al-Marvaziy",
        "lineage": "Marv (Markaziy Osiyo) shahrida tug‘ilganlar. Otalari turkiy, onalari xorazmlik bo‘lgan.",
        "family": "Halol tijorat bilan shug‘ullangan badavlat savdogar, ayni paytda buyuk muhaddis va faqih bo‘lganlar.",
        "summary": "Imom Abu Hanifa va Imom Molik kabi buyuk ustozlardan ta’lim olganlar. Tijoratdan topgan daromadlarini tolibi ilmlarga, faqirlarga va ilm yo‘liga sarflaganlar.",
        "keyFact": "«Kitobuz-zuhd» va «Kitobul-birr vas-sila» (Ota-onaga yaxshilik) kabi mashhur asarlar muallifi."
      },
      "stories": {
        "storyTitle": "Ilm avvalida odob",
        "storyText": "Abdulloh ibn Muborak (r.h.)dan so‘rashdi: «Qachongacha ilm o‘rganasiz?» U kishi: «Menga foyda beradigan so‘zni hali eshitmagan bo‘lsam-chi? O‘lgunimcha o‘rganaman!» dedilar. U kishi umrlarining 30 yilini odob o‘rganishga, 20 yilini esa ilm o‘rganishga sarflaganlarini aytganlar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Biz ko‘p ilmdan ko‘ra ozgina odobga ko‘proq muhtojmiz.»",
        "lesson": "Ilm bilan birga go‘zal odobni o‘rganing — odobsiz ilm o‘z egasiga bezak bo‘lolmaydi."
      },
      "quiz": [
        {
          "q": "«Biz ko‘p ilmdan ko‘ra ozgina odobga ko‘proq muhtojmiz» degan alloma kim?",
          "options": [
            "Abdulloh ibn Muborak (r.h.)",
            "Imom Tabariy",
            "Imom Muslim",
            "Umar ibn Abdulaziz"
          ],
          "correct": 0,
          "explanation": "Bu mashhur hikmat Marvlik buyuk alloma Abdulloh ibn Muborak (r.h.)ga tegishlidir."
        }
      ]
    },
    {
      "id": "imom_abu_hanifa",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Abu Hanifa (r.h.)",
      "shortRole": "Imomi A’zam • Hanafiy mazhabi asoschisi",
      "hijri": "Hijriy 80–150-yillar",
      "lifespan": "70 yosh",
      "rankBadge": "1-mazhab imomi",
      "bio": {
        "fullName": "Nu’mon ibn Sobit ibn Zuto al-Kufiy (Imomi A’zam)",
        "lineage": "Hijriy 80-yili Kufa shahrida tug‘ilganlar. Ayrim sahobalarni (jumladan, Anas ibn Molik r.a.ni) ko‘rganliklari rivoyat qilinadi.",
        "family": "Ipak matolar savdosi bilan shug‘ullangan halol, badavlat oiladan. O‘g‘illari Hammod ham olim bo‘lgan.",
        "summary": "Hanafiy mazhabining asoschisi, «Imomi A’zam» (Eng ulug‘ imom) unvoni sohibi. Ustozlari Hammod ibn Abu Sulaymondan 18 yil fiqh o‘rganganlar. Imom Abu Yusuf va Imom Muhammad kabi buyuk shogirdlar yetishtirib, fiqh ilmini mukammal tizimga solganlar.",
        "keyFact": "O‘zbekiston va Markaziy Osiyo xalqlari asrlar davomida aynan Imom Abu Hanifa (r.h.) asos solgan Hanafiy mazhabiga amal qilib keladilar."
      },
      "stories": {
        "storyTitle": "Tijoratdagi yuksak halollik",
        "storyText": "Imom Abu Hanifa (r.h.)ning mato do‘konlari bor edi. Bir kuni sheriklari aybi bor matoni xaridorga aybini aytmasdan sotib yuboribdi. Bundan xabar topgan Imom Abu Hanifa nihoyatda xafa bo‘ldilar va o‘sha xaridorni topa olmagach, o‘sha kunlik butun savdo pulini (katta mablag‘ni) faqirlarga sadaqa qilib yubordilar — shubhali bir dirham ham uylariga kirishini istamadilar.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Fiqh — insonning o‘z foydasiga va zarariga bo‘lgan narsalarni anglab yetishidir.»",
        "lesson": "Halollik va birovning haqqidan qo‘rqish — buyuklikning eng birinchi shartidir."
      },
      "quiz": [
        {
          "q": "Imom Abu Hanifa (r.h.)ning asl ismlari nima?",
          "options": [
            "Nu’mon ibn Sobit",
            "Muhammad ibn Idris",
            "Molik ibn Anas",
            "Ahmad ibn Hanbal"
          ],
          "correct": 0,
          "explanation": "Imomi A’zamning asl ismlari Nu’mon ibn Sobit (hijriy 80–150) dir."
        },
        {
          "q": "Imom Abu Hanifa (r.h.) qaysi kasb bilan halol rizq topganlar?",
          "options": [
            "Matolar tijorati",
            "Temirchilik",
            "Dehqonchilik",
            "Me’morchilik"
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
      "shortRole": "Dorul hijra imomi • Molikiy mazhabi asoschisi",
      "hijri": "Hijriy 93–179-yillar",
      "lifespan": "86 yosh",
      "rankBadge": "2-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Molik ibn Anas ibn Molik al-Asbahiy al-Madaniy",
        "lineage": "Hijriy 93-yili Madinai munavvarada tug‘ilib, butun umrlarini shu muborak shaharda o‘tkazganlar.",
        "family": "Bobolari Molik ibn Abu Omir katta tobeinlardan bo‘lgan. Onalari u kishini ilm majlislariga eng chiroyli liboslarda kuzatardilar.",
        "summary": "Molikiy mazhabi asoschisi, «Madina imomi» (Imomu Doril-hijra). Hadis va fiqhga oid eng qadimiy mo‘tabar to‘plamlardan biri — «Al-Muvatto» kitobini qirq yil davomida saralab yozganlar.",
        "keyFact": "Rasululloh (s.a.v.)ning qabrlari borligi hurmatidan Madina ko‘chalarida hech qachon ot yoki tuyaga minmasdan piyoda yurganlar."
      },
      "stories": {
        "storyTitle": "Hadisga beqiyos ehtirom",
        "storyText": "Imom Molik (r.h.) Rasululloh (s.a.v.)ning hadislarini dars berishdan oldin albatta tahorat olar, eng toza liboslarini kiyar, xushbo‘ylik surtib, viqor bilan o‘tirardilar. «Nega bunday qilasiz?» deb so‘rashganda: «Rasululloh (s.a.v.)ning hadislarini ulug‘lashni yaxshi ko‘raman», deb javob berardilar.",
        "quoteLabel": "Ustozlaridan olgan saboq",
        "quoteText": "«Bilmayman» deyish — olimning qalqonidir. Biror savolning javobini aniq bilmasalar, bemalol «bilmayman» derdilar.",
        "lesson": "Ilmga va ustozlarga hurmat ko‘rsating, bilmagan narsangizni «bilmayman» deyishdan uyalmang."
      },
      "quiz": [
        {
          "q": "Imom Molik (r.h.)ning eng mashhur hadis va fiqh kitobi qaysi?",
          "options": [
            "Al-Muvatto",
            "Al-Hidoya",
            "Sahihul Buxoriy",
            "Musnad"
          ],
          "correct": 0,
          "explanation": "«Al-Muvatto» Imom Molik (r.h.)ning eng mashhur shoh asaridir."
        },
        {
          "q": "Imom Molik (r.h.) qaysi shaharda tug‘ilib, butun umr dars berganlar?",
          "options": [
            "Madina",
            "Bag‘dod",
            "Samarqand",
            "Qohira"
          ],
          "correct": 0,
          "explanation": "Imom Molik (r.h.) Madinai munavvarada yashab ijod qilganlar va «Madina imomi» deb atalganlar."
        }
      ]
    },
    {
      "id": "imom_shofeiy",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Shofe’iy (r.h.)",
      "shortRole": "Usulul fiqh asoschisi • Shofe’iy mazhabi imomi",
      "hijri": "Hijriy 150–204-yillar",
      "lifespan": "54 yosh",
      "rankBadge": "3-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Muhammad ibn Idris ash-Shofe’iy al-Qurashiy",
        "lineage": "Hijriy 150-yili (Imom Abu Hanifa vafot etgan yili) G‘azzada tug‘ilganlar. Nasablari Rasululloh (s.a.v.)ning bobolari Abdumanofga borib taqaladi.",
        "family": "Yoshliklarida otalaridan yetim qolib, onalari bilan Makkaga ko‘chib o‘tganlar.",
        "summary": "Shofe’iy mazhabi asoschisi. 7 yoshlarida Qur’onni, 10 yoshlarida esa Imom Molikning «Al-Muvatto» asarini to‘liq yod olganlar. Usulul fiqh (islom huquqi asoslari) faniga bag‘ishlangan ilk kitob — «Ar-Risola» asarini yozganlar.",
        "keyFact": "Imom Molikdan Madinada, Imom Abu Hanifaning shogirdi Imom Muhammad ash-Shayboniydan esa Bag‘dodda ta’lim olib, ikki buyuk maktab ilmini jamlaganlar."
      },
      "stories": {
        "storyTitle": "Ilm olishning 6 ta sharti",
        "storyText": "Imom Shofe’iy (r.h.) yetim va kambag‘al o‘sgan bo‘lsalar-da, qog‘ozga pullari yetmaganida sopol parchalari va eski qog‘ozlarning bo‘sh joylariga dars yozib o‘qiganlar. U kishi ilm talab qiluvchi yoshlar uchun oltita oltin qoidani she’r qilib qoldirganlar: zakovat, ishtiyoq, mehnat, ozgina mablag‘, ustoz suhbati va uzoq vaqt sabr qilish.",
        "quoteLabel": "Mashhur hikmatlaridan",
        "quoteText": "«Ilm — yod olingan narsa emas, balki insonga foyda beradigan narsadir.»",
        "lesson": "Qiyinchiliklar ilm olishga to‘siq bo‘la olmaydi: kuchli ishtiyoq, sabr va mehnat bilan yuksak cho‘qqilarni zabt etish mumkin."
      },
      "quiz": [
        {
          "q": "Usulul fiqh fanida yozilgan birinchi mustaqil kitob («Ar-Risola») muallifi kim?",
          "options": [
            "Imom Shofe’iy (r.h.)",
            "Imom Ahmad",
            "Imom Buxoriy",
            "Imom Termiziy"
          ],
          "correct": 0,
          "explanation": "Imom Shofe’iy (r.h.) «Ar-Risola» asari bilan usulul fiqh fanini mustaqil ilm sifatida yozib berganlar."
        },
        {
          "q": "Imom Shofe’iy (r.h.) necha yoshlarida Qur’oni karimni to‘liq yod olganlar?",
          "options": [
            "7 yoshda",
            "15 yoshda",
            "20 yoshda",
            "25 yoshda"
          ],
          "correct": 0,
          "explanation": "Imom Shofe’iy (r.h.) 7 yoshda Qur’oni karimni, 10 yoshda esa «Al-Muvatto»ni yod olganlar."
        }
      ]
    },
    {
      "id": "imom_ahmad",
      "categoryId": "mujtahid_imomlar",
      "subgroupId": null,
      "name": "Imom Ahmad ibn Hanbal (r.h.)",
      "shortRole": "Ahli sunna imomi • Hanbaliy mazhabi asoschisi",
      "hijri": "Hijriy 164–241-yillar",
      "lifespan": "77 yosh",
      "rankBadge": "4-mazhab imomi",
      "bio": {
        "fullName": "Abu Abdulloh Ahmad ibn Muhammad ibn Hanbal ash-Shayboniy",
        "lineage": "Hijriy 164-yili Bag‘dodda tug‘ilganlar. Ota-onalari asli Marvdan Bag‘dodga ko‘chib borganlar.",
        "family": "Yetim qolib, onalari tarbiyasida ulg‘ayganlar. O‘g‘illari Solih va Abdulloh otalarining ilmini davom ettirganlar.",
        "summary": "Hanbaliy mazhabi asoschisi va buyuk muhaddis. Imom Shofe’iyning eng yaqin shogirdlaridan biri. 30 mingga yaqin hadisni jamlagan ulkan «Musnad» asarining muallifi.",
        "keyFact": "Ustozlari Imom Shofe’iy: «Bag‘doddan chiqib ketar ekanman, u yerda Ahmad ibn Hanbaldan ko‘ra taqvodorroq va faqihroq kishini qoldirmadim», deya e’tirof etganlar."
      },
      "stories": {
        "storyTitle": "«Siyohdon bilan qabrgacha»",
        "storyText": "Imom Ahmad (r.h.) yoshlari ulug‘ bo‘lib, butun islom olamida mashhur imomga aylangan paytlarida ham qo‘llarida siyohdon va daftar ko‘tarib hadis darslariga shoshilib ketayotganlarini ko‘rgan bir kishi: «Ey imom, sizdek buyuk olim ham haliyam siyohdon ko‘tarib yurasizmi?» deb so‘radi. Imom Ahmad (r.h.): «Ha, siyohdon bilan to qabrgacha!» (ya’ni umrning oxirigacha ilm izlayman), deb javob berdilar.",
        "quoteLabel": "Hikmatli so‘zlaridan",
        "quoteText": "«Insonlar ilmga taom va ichimlikdan ko‘ra ko‘proq muhtojdirlar.»",
        "lesson": "Inson qanchalik katta yutuqqa erishmasin, o‘rganishdan to‘xtamasligi va kamtar bo‘lishi kerak."
      },
      "quiz": [
        {
          "q": "Imom Ahmad ibn Hanbal (r.h.)ning mashhur hadis to‘plami qanday nomlanadi?",
          "options": [
            "Musnad",
            "Al-Muvatto",
            "Al-Hidoya",
            "Riyozus solihin"
          ],
          "correct": 0,
          "explanation": "Imom Ahmadning 30 mingga yaqin hadisni jamlagan eng mashhur asari «Musnad» deb ataladi."
        }
      ]
    },
    {
      "id": "imom_buxoriy",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Buxoriy (r.h.)",
      "shortRole": "Muhaddislar sultoni • «Sahihul Buxoriy» muallifi",
      "hijri": "Hijriy 194–256-yillar",
      "lifespan": "62 yosh",
      "rankBadge": "Muhaddislar sultoni",
      "bio": {
        "fullName": "Abu Abdulloh Muhammad ibn Ismoil al-Buxoriy",
        "lineage": "Hijriy 194-yili Buxoro shahrida tug‘ilganlar. Samarqand yaqinidagi Hartang qishlog‘ida vafot etganlar.",
        "family": "Otalari Ismoil ham ilmli va halol kishi bo‘lgan. Yoshlikda otasiz qolib, duogo‘y onalari tarbiyasida ulg‘ayganlar.",
        "summary": "16 yoshlarida onalari va akalari bilan hajga borib, Makka, Madina, Bag‘dod, Shom va Misrda mingdan ortiq ustozlardan hadis o‘rganganlar. 16 yil davomida «Al-Jome’ as-Sahih» (Sahihul Buxoriy) asarini yozganlar.",
        "keyFact": "«Sahihul Buxoriy» asari Qur’oni karimdan keyingi eng ishonchli kitob sifatida butun islom olamida e’tirof etiladi."
      },
      "stories": {
        "storyTitle": "Bag‘doddagi 100 hadis sinovi",
        "storyText": "Imom Buxoriy (r.h.) Bag‘dodga borganlarida, mahalliy olimlar u kishining xotirasini sinash uchun 100 ta hadisning matni va roviylarini ataylab aralashtirib o‘qib berishdi. Har birini eshitgach, Imom Buxoriy: «Bunday hadisni bilmayman», dedilar. Hamma tugagach, Imom Buxoriy o‘sha 100 ta hadisning avval xato o‘qilgan shaklini, so‘ngra to‘g‘ri roviysi va matnini bitta ham adashmay aytib berdilar. Bag‘dod olimlari u kishining beqiyos zakovatiga tan berishdi.",
        "quoteLabel": "Mashhur so‘zlaridan",
        "quoteText": "«Dunyoda ilmdan boshqa najot yo‘q va bo‘lmagay.»",
        "lesson": "Kuchli xotira va ulkan yutuq — tinimsiz mehnat, tartib va halol niyat bilan qo‘lga kiritiladi."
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
          "explanation": "Imom Buxoriy (r.h.) ushbu shoh asarni 16 yil davomida saralab yozganlar."
        }
      ]
    },
    {
      "id": "imom_muslim",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Muslim (r.h.)",
      "shortRole": "«Sahihi Muslim» muallifi",
      "hijri": "Hijriy 204–261-yillar",
      "lifespan": "57 yosh",
      "rankBadge": "Buyuk muhaddis",
      "bio": {
        "fullName": "Abul Husayn Muslim ibn al-Hajjoj al-Qushayriy an-Naysoburiy",
        "lineage": "Hijriy 204-yili Nishopur shahrida tug‘ilganlar.",
        "family": "Ilm-ma’rifatli va o‘ziga to‘q oilada ulg‘ayganlar, savdo bilan shug‘ullanib halol hayot kechirganlar.",
        "summary": "Imom Buxoriyning eng mashhur shogirdlaridan biri. 300 ming hadis ichidan eng sahihlarini saralab, 15 yil davomida «Sahihi Muslim» to‘plamini tuzganlar.",
        "keyFact": "Imom Buxoriy va Imom Muslimning hadis to‘plamlari birgalikda «Sahihayn» (Ikki sahih kitob) deb ataladi."
      },
      "stories": {
        "storyTitle": "Ustozga bo‘lgan cheksiz hurmat",
        "storyText": "Imom Buxoriy Nishopurga kelganlarida, Imom Muslim u kishining oldilariga kelib peshonalaridan o‘pdilar va: «Ey ustozlar ustozi, ey muhaddislar sayyidi, ruxsat bering, oyoqlaringizdan ham o‘pay!» dedilar. Bu buyuk olimning o‘z ustoziga bo‘lgan kamtarligi va hurmati tarixda o‘rnak bo‘lib qoldi.",
        "quoteLabel": "Ilmiy mezonlari",
        "quoteText": "«Men bu kitobimni uch yuz ming eshitilgan hadis ichidan saralab tuzdim.»",
        "lesson": "Qanchalik bilimli bo‘lsangiz ham, ustozlaringizni hurmat qilish va kamtar bo‘lish sizni yanada yuksaltiradi."
      },
      "quiz": [
        {
          "q": "«Sahihayn» (Ikki sahih kitob) deganda qaysi ikki imomning asarlari nazarda tutiladi?",
          "options": [
            "Imom Buxoriy va Imom Muslim",
            "Imom Abu Hanifa va Imom Molik",
            "Imom Tabariy va Imom Moturidiy",
            "Imom Navaviy va Marg‘inoniy"
          ],
          "correct": 0,
          "explanation": "«Sahihayn» — Imom Buxoriy va Imom Muslimning «Sahih» to‘plamlaridir."
        }
      ]
    },
    {
      "id": "imom_termiziy",
      "categoryId": "muhaddislar",
      "subgroupId": null,
      "name": "Imom Termiziy (r.h.)",
      "shortRole": "«Sunani Termiziy» va «Shamoil» muallifi",
      "hijri": "Hijriy 209–279-yillar",
      "lifespan": "70 yosh",
      "rankBadge": "Buyuk muhaddis",
      "bio": {
        "fullName": "Abu Iso Muhammad ibn Iso at-Termiziy",
        "lineage": "Hijriy 209-yili Termiz yaqinidagi Bug‘ (hozirgi Sherobod tumani) qishlog‘ida tug‘ilganlar.",
        "family": "Ilmga chanqoq oilada ulg‘ayib, Xuroson, Iroq va Hijoz shaharlarida ta’lim olganlar.",
        "summary": "Olti mo‘tabar hadis to‘plamidan biri — «Sunani Termiziy» hamda Payg‘ambarimiz (s.a.v.)ning go‘zal xulq va siyratlariga bag‘ishlangan «Ash-Shamoil al-Muhammadiyya» asari muallifi.",
        "keyFact": "Ustozlari Imom Buxoriy u kishiga: «Sen mendan olgan foydangdan ko‘ra, men sendan ko‘proq foyda oldim», deya yuksak baho berganlar."
      },
      "stories": {
        "storyTitle": "Bir marta eshitib yodlab olish",
        "storyText": "Imom Termiziy (r.h.) Makka yo‘lida bir mashhur ustoz bilan uchrashib qoldilar. Ustozning kitoblari yonida yo‘q edi, ammo Imom Termiziy undan hadis aytib berishini so‘radilar. Ustoz 40 ta hadisni yoddan o‘qib bergach, Imom Termiziy ularning barchasini birorta harfini o‘zgartirmay aynan takrorlab berdilar. Ustoz hayratda qolib: «Sendek o‘tkir zehnli kishini ko‘rmagan edim», dedilar.",
        "quoteLabel": "Asarlari haqida",
        "quoteText": "«Kimning uyida bu kitob («Sunani Termiziy») bo‘lsa, go‘yo uyida so‘zlab turgan payg‘ambar bordekdir.»",
        "lesson": "Diqqat bilan tinglash va o‘rganganlarni takrorlash xotirani nihoyatda kuchaytiradi."
      },
      "quiz": [
        {
          "q": "Payg‘ambarimiz (s.a.v.)ning go‘zal xulq va sifatlariga bag‘ishlangan «Ash-Shamoil al-Muhammadiyya» kitobini kim yozgan?",
          "options": [
            "Imom Termiziy (r.h.)",
            "Imom Muslim (r.h.)",
            "Imom Molik (r.h.)",
            "Imom Ahmad (r.h.)"
          ],
          "correct": 0,
          "explanation": "«Ash-Shamoil al-Muhammadiyya» asarini buyuk vatandoshimiz Imom Termiziy (r.h.) yozganlar."
        }
      ]
    },
    {
      "id": "imom_tabariy",
      "categoryId": "mufassirlar",
      "subgroupId": null,
      "name": "Imom Tabariy (r.h.)",
      "shortRole": "Mufassirlar imomi va buyuk tarixchi",
      "hijri": "Hijriy 224–310-yillar",
      "lifespan": "86 yosh",
      "rankBadge": "Mufassirlar imomi",
      "bio": {
        "fullName": "Abu Ja’far Muhammad ibn Jarir at-Tabariy",
        "lineage": "Hijriy 224-yili Tabaristonning Omul shahrida tug‘ilganlar. Bag‘dodda yashab ijod qilganlar.",
        "family": "Otalari o‘g‘illarining iqtidorini ko‘rib, ilm safarlarida doimiy qo‘llab-quvvatlab turganlar.",
        "summary": "7 yoshda Qur’onni yod olgan, 9 yoshidan hadis yozishni boshlagan alloma. Eng mo‘tabar tafsir kitoblaridan biri — «Jome’ul bayon» (Tafsiri Tabariy) va mashhur tarix asari muallifi.",
        "keyFact": "Rivoyat qilinishicha, qirq yil davomida har kuni o‘rtacha 40 sahifadan ilmiy asar yozib borganlar."
      },
      "stories": {
        "storyTitle": "Kundalik tartib va mehnat samarasi",
        "storyText": "Imom Tabariy (r.h.) biror daqiqalarini ham behuda o‘tkazmasdilar. Shogirdlari u kishining yozgan kitoblarini umrlaridagi kunlarga bo‘lib hisoblab ko‘rishganida, tug‘ilganlaridan vafotlarigacha har bir kunga o‘nlab sahifa to‘g‘ri kelganini ko‘rib hayratga tushishgan.",
        "quoteLabel": "Vaqtni qadrlash haqida",
        "quoteText": "Hatto vafotlaridan biroz oldin ham yangi bir foydali duo eshitib, qog‘oz-qalam so‘rab yozib olganlar.",
        "lesson": "Har kuni oz-ozdan, ammo muntazam o‘qish va yozish insonni ulkan natijalarga olib boradi."
      },
      "quiz": [
        {
          "q": "«Jome’ul bayon» nomli mashhur tafsir kitobining muallifi kim?",
          "options": [
            "Imom Tabariy (r.h.)",
            "Imom Buxoriy (r.h.)",
            "Imom Shofe’iy (r.h.)",
            "Burhoniddin Marg‘inoniy"
          ],
          "correct": 0,
          "explanation": "«Jome’ul bayon» (Tafsiri Tabariy) Imom Tabariy (r.h.)ning shoh asaridir."
        }
      ]
    },
    {
      "id": "imom_moturidiy",
      "categoryId": "mufassirlar",
      "subgroupId": null,
      "name": "Imom Moturidiy (r.h.)",
      "shortRole": "Imomul Hudo • «Ta’vilotul Qur’on» muallifi",
      "hijri": "Hijriy 238–333-yillar",
      "lifespan": "95 yosh",
      "rankBadge": "Buyuk mufassir",
      "bio": {
        "fullName": "Abu Mansur Muhammad ibn Muhammad al-Moturidiy as-Samarqandiy",
        "lineage": "Samarqand yaqinidagi Moturid qishlog‘ida tug‘ilib, shu yerda yashab ijod qilganlar.",
        "family": "Samarqanddagi Hanafiy maktabining eng buyuk vakillaridan biri.",
        "summary": "Ahli sunna val jamoa aqidasining himoyachisi hamda Qur’oni karimga yozilgan ulkan «Ta’vilotul Qur’on» tafsirining muallifi.",
        "keyFact": "«Imomul Hudo» (Hidoyat imomi) va «Musahhihu aqoidil muslimin» (Musulmonlar aqidasini to‘g‘rilovchi) unvonlariga sazovor bo‘lganlar."
      },
      "stories": {
        "storyTitle": "Aql va naql uyg‘unligi",
        "storyText": "Imom Moturidiy (r.h.) o‘z tafsir va aqida kitoblarida insonlarni ko‘r-ko‘rona ergashmaslikka, balki Qur’on oyatlarini sog‘lom aql va tafakkur bilan chuqur anglashga chaqirganlar. Shu sababli u kishining maktabi asrlar davomida bag‘rikenglik va ilm-fan rivojiga katta hissa qo‘shgan.",
        "quoteLabel": "Asosiy tamoyillari",
        "quoteText": "Sog‘lom aql va sahih vahiy hech qachon bir-biriga zid kelmaydi.",
        "lesson": "Har bir bilimni chuqur tushunib, tafakkur qilib o‘rganish insonni to‘g‘ri yo‘lda sobit qiladi."
      },
      "quiz": [
        {
          "q": "Samarqandlik buyuk alloma Imom Moturidiy (r.h.)ning mashhur tafsir kitobi qaysi?",
          "options": [
            "Ta’vilotul Qur’on",
            "Al-Muvatto",
            "Al-Hidoya",
            "Sahihi Muslim"
          ],
          "correct": 0,
          "explanation": "Imom Moturidiy (r.h.) «Ta’vilotul Qur’on» nomli mashhur tafsir asarini yozganlar."
        }
      ]
    },
    {
      "id": "burhoniddin_marginoniy",
      "categoryId": "faqihlar",
      "subgroupId": null,
      "name": "Burhoniddin Marg‘inoniy (r.h.)",
      "shortRole": "«Al-Hidoya» muallifi • Farg‘ona allomasi",
      "hijri": "Hijriy 517–593-yillar",
      "lifespan": "76 yosh",
      "rankBadge": "Buyuk faqih",
      "bio": {
        "fullName": "Abul Hasan Ali ibn Abu Bakr al-Farg‘oniy al-Marg‘inoniy",
        "lineage": "Hijriy 517-yili Farg‘ona vodiysining Rishton (Marg‘ilon) hududida tug‘ilganlar. Samarqandda dafn etilganlar.",
        "family": "O‘g‘illari va nabiralari ham yirik faqihlar bo‘lib yetishgan.",
        "summary": "Hanafiy fiqhining eng mashhur va mo‘tabar darsligi — «Al-Hidoya» asarining muallifi. Bu asar sakkiz asrdan buyon dunyoning nufuzli madrasa va universitetlarida o‘qitib kelinmoqda.",
        "keyFact": "«Al-Hidoya» asarini 13 yil davomida yozib tugatganlar."
      },
      "stories": {
        "storyTitle": "13 yillik xolis mehnat",
        "storyText": "Burhoniddin Marg‘inoniy (r.h.) «Al-Hidoya» kitobini yozish jarayonida 13 yil davomida deyarli har kuni ro‘za tutib, xolis niyat bilan qalam tebratganlari rivoyat qilinadi. Birov maqtashi uchun emas, balki odamlarga foyda yetishi uchun yozilgani bois bu kitob butun dunyoda mashhur bo‘lib ketdi.",
        "quoteLabel": "Allomaning merosi",
        "quoteText": "«Al-Hidoya» — adolat, inson huquqlari va go‘zal muomala qoidalarini jamlagan benazir xazinadir.",
        "lesson": "Xolis niyat va sabr bilan qilingan mehnat asrlar o‘tsa ham odamlarga foyda berib turadi."
      },
      "quiz": [
        {
          "q": "Burhoniddin Marg‘inoniy (r.h.)ning butun dunyoga mashhur fiqh asari qaysi?",
          "options": [
            "Al-Hidoya",
            "Ar-Risola",
            "Jome’ul bayon",
            "Musnad"
          ],
          "correct": 0,
          "explanation": "«Al-Hidoya» asari Burhoniddin Marg‘inoniy (r.h.) tomonidan 13 yil davomida yozilgan."
        }
      ]
    },
    {
      "id": "imom_navaviy",
      "categoryId": "faqihlar",
      "subgroupId": null,
      "name": "Imom Navaviy (r.h.)",
      "shortRole": "«Riyozus solihin» va «Arba’in» muallifi",
      "hijri": "Hijriy 631–676-yillar",
      "lifespan": "45 yosh",
      "rankBadge": "Buyuk faqih va muhaddis",
      "bio": {
        "fullName": "Abu Zakariyo Yahyo ibn Sharaf an-Navaviy ad-Dimashqiy",
        "lineage": "Hijriy 631-yili Shomning Navo qishlog‘ida tug‘ilganlar. Damashqda ta’lim olib, dars berganlar.",
        "family": "Otalari kamtarin do‘kondor bo‘lib, o‘g‘illarining ilmga bo‘lgan muhabbatini ko‘rib Damashqqa o‘qishga yuborganlar.",
        "summary": "Qisqa (45 yillik) umrlari davomida hadis, fiqh va odobga oid o‘nlab barakali kitoblar — «Riyozus solihin», «Qirq hadis» (Arba’in), «Al-Azkor» va «Irshod tullob al-haqoiq» asarlarini yozganlar.",
        "keyFact": "Bolaliklarida tengdoshlari o‘ynashga chaqirganida, Qur’on o‘qishni afzal ko‘rib ko‘z yosh to‘kkanlari rivoyat qilinadi."
      },
      "stories": {
        "storyTitle": "Kuniga 12 dars",
        "storyText": "Imom Navaviy (r.h.) Damashqda tahsil olayotgan yillarida har kuni ustozlaridan 12 ta turli dars olardilar: fiqh, hadis, arab tili va usuldan. Yo‘lda ketayotib ham vaqtni zoye qilmasdan dars takrorlab yurardilar. Shu qisqa umrlarida yozgan kitoblari bugun deyarli har bir musulmon xonadonida o‘qiladi.",
        "quoteLabel": "Mashhur kitoblari",
        "quoteText": "«Riyozus solihin» va «Qirq hadis» — har bir yosh o‘qishi tavsiya etiladigan go‘zal axloq kitoblaridir.",
        "lesson": "Umrning qadr-qimmati yillarning soni bilan emas, balki unda qilingan foydali ishlar bilan o‘lchanadi."
      },
      "quiz": [
        {
          "q": "«Riyozus solihin» va «Qirq hadis» (Arba’in) kitoblarining muallifi kim?",
          "options": [
            "Imom Navaviy (r.h.)",
            "Imom Tabariy (r.h.)",
            "Imom Molik (r.h.)",
            "Hasan Basriy (r.h.)"
          ],
          "correct": 0,
          "explanation": "Imom Navaviy (r.h.) ushbu mashhur asarlarning muallifidir."
        }
      ]
    }
  ],
  "leaderboardSamples": [
    {
      "name": "Abdulloh M.",
      "points": 245,
      "badge": "Peshqadamlar vorisi",
      "read": 14
    },
    {
      "name": "Muhammadali",
      "points": 195,
      "badge": "Oltin qalam",
      "read": 11
    },
    {
      "name": "Zaynabbonu",
      "points": 170,
      "badge": "Oltin qalam",
      "read": 10
    },
    {
      "name": "Bilolbek",
      "points": 135,
      "badge": "Ilm chirog‘i",
      "read": 8
    },
    {
      "name": "Soliha",
      "points": 95,
      "badge": "Ilm chirog‘i",
      "read": 6
    },
    {
      "name": "Yusufjon",
      "points": 60,
      "badge": "Tolibi ilm",
      "read": 4
    }
  ]
};
