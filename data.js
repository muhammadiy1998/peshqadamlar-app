const scholars = [
    {
        name: "Abu Bakr Siddiq (r.a.)",
        category: "Sahobalar",
        era: "573–634-yillar (vafoti: 13-hijriy)",
        bio: "Islomning birinchi xalifasi, Payg‘ambarimizning (s.a.v.) eng yaqin do‘stlari va hijrat hamrohlari. Qur’oni karimni ilk bor bir kitob (mushaf) holiga keltirish tashabbusini amalga oshirgan buyuk sahoba."
    },
    {
        name: "Umar ibn Xattob (r.a.)",
        category: "Sahobalar",
        era: "584–644-yillar (vafoti: 23-hijriy)",
        bio: "Ikkinchi xalifa, «Faruq» (haq bilan botilni ajratuvchi) unvoni sohibi. Davlat boshqaruvi, adolatli qozilik tizimi va hijriy taqvimni joriy etgan buyuk davlat arbobi."
    },
    {
        name: "Abu Hurayra (r.a.)",
        category: "Sahobalar",
        era: "603–681-yillar (vafoti: 59-hijriy)",
        bio: "Eng ko‘p hadis rivoyat qilgan sahoba (5374 ta hadis). Hayotining asosiy qismini Payg‘ambarimiz (s.a.v.) suhbatlarida o‘tkazib, sunnatni keyingi avlodlarga yetkazishga bag‘ishlagan."
    },
    {
        name: "Said ibn Musayyab (r.h.)",
        category: "Tobeinlar",
        era: "642–715-yillar (vafoti: 94-hijriy)",
        bio: "Madinadagi yetti mashhur faqihning (Fuqahoi sab’a) yetakchisi va tobeinlar sayyidi. Abu Hurayraning (r.a.) shogirdi bo‘lib, hadis va fiqh ilmida yuksak obro‘ga ega bo‘lgan."
    },
    {
        name: "Hasan Basriy (r.h.)",
        category: "Tobeinlar",
        era: "642–728-yillar (vafoti: 110-hijriy)",
        bio: "Tobeinlarning eng mashhur olimi, zohidlik, hikmat va tafsir ilmida peshqadam. Basra ilm maktabining asoschilaridan biri bo‘lib, ko‘plab buyuk ulamolarga ustozlik qilgan."
    },
    {
        name: "Imom Abu Hanifa (r.h.)",
        category: "Faqihlar",
        era: "699–767-yillar (80–150-hijriy)",
        bio: "Hanafiy mazhabi asoschisi, «Imomi A’zam» (Buyuk imom) unvoni sohibi. Kufa fiqh maktabini yuksaltirib, fiqhiy masalalarni tizimli tartibga solgan mujtahid olim."
    },
    {
        name: "Imom Molik ibn Anas (r.h.)",
        category: "Faqihlar",
        era: "711–795-yillar (93–179-hijriy)",
        bio: "Molikiy mazhabi asoschisi, «Madina imomi». Mashhur «Al-Muvatto» asari muallifi bo‘lib, hadis va fiqhni birlashtirgan ilk yirik to‘plamlardan birini yaratgan."
    },
    {
        name: "Imom Buxoriy (r.h.)",
        category: "Muhaddislar",
        era: "810–870-yillar (194–256-hijriy)",
        bio: "Hadis ilmida «Amirul mo‘minin» unvoniga sazovor bo‘lgan buyuk vatandoshimiz. Islom olamida Qur’ondan keyingi eng sahih manba sanalgan «Al-Jome’ as-sahih» («Sahihi Buxoriy») asari muallifi."
    },
    {
        name: "Imom Muslim ibn Hajjoj (r.h.)",
        category: "Muhaddislar",
        era: "821–875-yillar (206–261-hijriy)",
        bio: "Imom Buxoriyning shogirdi va eng yirik hadis hofizlaridan biri. «Sahihi Muslim» asari muallifi bo‘lib, hadislarni boblar va sanadlar bo‘yicha mukammal tartiblagan."
    },
    {
        name: "Imom Navaviy (r.h.)",
        category: "Muhaddislar",
        era: "1233–1277-yillar (631–676-hijriy)",
        bio: "Buyuk muhaddis va Shofe’iy mazhabi faqihi. «Riyozus solihin», «Arba’in» (Qirq hadis), «Al-Minhoj» (Sahihi Muslim sharhi) hamda hadis usuli bo‘yicha «Irshod» va «Taqrib» asarlari muallifi."
    }
];

const quizQuestions = [
    {
        question: "Qur’oni karimni ilk bor bir kitob (mushaf) holiga keltirish qaysi xalifa davrida amalga oshirilgan?",
        options: ["Abu Bakr Siddiq (r.a.)", "Umar ibn Xattob (r.a.)", "Abu Hurayra (r.a.)"],
        correct: 0
    },
    {
        question: "«Faruq» unvoni sohibi bo‘lgan va hijriy taqvimni joriy etgan sahoba kim?",
        options: ["Abu Bakr Siddiq (r.a.)", "Umar ibn Xattob (r.a.)", "Said ibn Musayyab (r.h.)"],
        correct: 1
    },
    {
        question: "Eng ko‘p hadis rivoyat qilgan sahoba (5374 ta hadis) kim?",
        options: ["Umar ibn Xattob (r.a.)", "Hasan Basriy (r.h.)", "Abu Hurayra (r.a.)"],
        correct: 2
    },
    {
        question: "Madinadagi yetti mashhur faqihning (Fuqahoi sab’a) yetakchisi va tobeinlar sayyidi kim?",
        options: ["Said ibn Musayyab (r.h.)", "Imom Abu Hanifa (r.h.)", "Imom Muslim (r.h.)"],
        correct: 0
    },
    {
        question: "Basra ilm maktabining asoschilaridan biri, zohidlik va hikmatda mashhur tobein kim?",
        options: ["Imom Molik (r.h.)", "Hasan Basriy (r.h.)", "Said ibn Musayyab (r.h.)"],
        correct: 1
    },
    {
        question: "«Imomi A’zam» unvoni bilan mashhur bo‘lgan Hanafiy mazhabi asoschisi kim?",
        options: ["Imom Molik ibn Anas (r.h.)", "Imom Navaviy (r.h.)", "Imom Abu Hanifa (r.h.)"],
        correct: 2
    },
    {
        question: "«Al-Muvatto» asari muallifi va «Madina imomi» deb tanilgan faqih kim?",
        options: ["Imom Molik ibn Anas (r.h.)", "Imom Buxoriy (r.h.)", "Imom Abu Hanifa (r.h.)"],
        correct: 0
    },
    {
        question: "Hadis ilmida «Amirul mo‘minin» unvoniga sazovor bo‘lgan «Al-Jome’ as-sahih» muallifi kim?",
        options: ["Imom Muslim (r.h.)", "Imom Buxoriy (r.h.)", "Imom Navaviy (r.h.)"],
        correct: 1
    },
    {
        question: "Imom Buxoriyning shogirdi va «Sahihi Muslim» asari muallifi kim?",
        options: ["Imom Navaviy (r.h.)", "Said ibn Musayyab (r.h.)", "Imom Muslim ibn Hajjoj (r.h.)"],
        correct: 2
    },
    {
        question: "«Riyozus solihin», «Arba’in» va «Irshod» asarlari muallifi bo‘lgan olim kim?",
        options: ["Imom Navaviy (r.h.)", "Imom Molik (r.h.)", "Hasan Basriy (r.h.)"],
        correct: 0
    }
];
