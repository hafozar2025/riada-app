// =========================================================================
// DONNÉES DU COURS : 6e Année Primaire — Palier 3 — Semaine 1 (Séances 1–6)
// Extraites fidèlement des présentations PPTX (NE_FR_N6_P3_SEM1_S1..S6)
// Enrichies de traductions arabes précises pour les élèves arabophones.
// =========================================================================

window.COURSE_DATA = {
  meta: {
    levelFr: "6e année primaire",
    levelAr: "السنة السادسة ابتدائي",
    unitFr: "Palier 3 · Semaine 1",
    unitAr: "المرحلة 3 · الأسبوع 1",
    themeFr: "Les jeux vidéo et les activités après l'école",
    themeAr: "ألعاب الفيديو والأنشطة بعد المدرسة"
  },

  sessions: [
    { num: 1, titleFr: "Vocabulaire", descFr: "Présentation, exploitation & livret (p. 34)", descAr: "المفردات وتوظيفها", target: "vocab" },
    { num: 2, titleFr: "Oral 1 · Langue 1 · Lecture", descFr: "Est-ce que tu aimes ? · Verbe aimer · Fluidité", descAr: "فعل aimer والقراءة السلسة", target: "langue" },
    { num: 3, titleFr: "Oral 2 · Langue 2 · Lecture", descFr: "Pourquoi ? · Parce que · Compréhension 1", descAr: "التعبير عن السبب والفهم 1", target: "lecture" },
    { num: 4, titleFr: "Dialogue · Lecture · Sciences", descFr: "Nada & Majd · Compréhension 2 · Maths", descAr: "الحوار والرياضيات بالفرنسية", target: "oral" },
    { num: 5, titleFr: "Prise de parole · Écriture", descFr: "Parler des loisirs · Dictée · Paragraphe", descAr: "التعبير الشفهي والكتابي", target: "ecrit" },
    { num: 6, titleFr: "Révision · Lecture offerte", descFr: "Jeux · Rafales · Firasse le fantôme", descAr: "مراجعة وقصة فراس الشبح", target: "lecture", sub: "histoire" }
  ],

  // -----------------------------------------------------------------------
  // 1) VOCABULAIRE (Séance 1 + Séance 6) — Les 12 mots officiels
  // -----------------------------------------------------------------------
  vocabWords: [
    {
      id: "utile",
      group: 1,
      word: "Utile",
      typeFr: "adjectif",
      typeAr: "صفة",
      ar: "مُفيد",
      img: "assets/images/vocab-utile.png",
      exampleFr: "Ce livre est utile.",
      exampleAr: "هذا الكتاب مُفيد.",
      extraSentenceFr: "La concentration est utile pour apprendre.",
      extraSentenceAr: "التركيز مفيد للتعلّم.",
      tipAr: "نقول: un livre utile (كتاب مفيد) / une activité utile (نشاط مفيد).",
      antonymId: null
    },
    {
      id: "concentration",
      group: 1,
      word: "La concentration",
      typeFr: "nom féminin",
      typeAr: "اسم مؤنث",
      ar: "التَّركيز",
      img: "assets/images/vocab-concentration.png",
      exampleFr: "La concentration est utile.",
      exampleAr: "التركيز مُفيد.",
      extraSentenceFr: "Certains jeux développent la concentration.",
      extraSentenceAr: "بعض الألعاب تُنمّي التركيز.",
      tipAr: "ينتهي بـ -tion، وغالباً ما تكون الكلمات المنتهية بـ -tion مؤنثة (la).",
      antonymId: null
    },
    {
      id: "bon",
      group: 1,
      word: "Bon",
      typeFr: "adjectif",
      typeAr: "صفة",
      ar: "جَيِّد / نافِع",
      img: "assets/images/vocab-bon.png",
      exampleFr: "Faire du sport est bon pour la santé.",
      exampleAr: "ممارسة الرياضة جيدة للصحة.",
      extraSentenceFr: "Je préfère lire un bon livre.",
      extraSentenceAr: "أُفضّل قراءة كتاب جيد.",
      tipAr: "المؤنث: bonne (مثل: une bonne idée). وضدّها: mauvais (سيّئ).",
      antonymId: "mauvais"
    },
    {
      id: "mauvais",
      group: 1,
      word: "Mauvais",
      typeFr: "adjectif",
      typeAr: "صفة",
      ar: "سَيِّئ / ضارّ",
      img: "assets/images/vocab-mauvais.png",
      exampleFr: "Mauvais est le contraire de bon.",
      exampleAr: "«سيّئ» هو ضد «جيّد».",
      extraSentenceFr: "Trop jouer aux jeux vidéo est mauvais pour la santé.",
      extraSentenceAr: "اللعب المفرط بألعاب الفيديو ضار بالصحة.",
      tipAr: "حرف s في آخر mauvais لا يُنطق. المؤنث: mauvaise.",
      antonymId: "bon"
    },
    {
      id: "violent",
      group: 1,
      word: "Violent",
      typeFr: "adjectif",
      typeAr: "صفة",
      ar: "عَنيف",
      img: "assets/images/vocab-violent.png",
      exampleFr: "Ce garçon est violent.",
      exampleAr: "هذا الولد عنيف.",
      extraSentenceFr: "Je n'aime pas ce jeu parce qu'il est violent.",
      extraSentenceAr: "لا أحب هذه اللعبة لأنها عنيفة.",
      tipAr: "المؤنث: violente (يُنطق حرف t في المؤنث، ولا يُنطق في المذكر).",
      antonymId: null
    },
    {
      id: "trop",
      group: 1,
      word: "Trop",
      typeFr: "adverbe",
      typeAr: "ظرف كمية",
      ar: "أكثر من اللازم / كثيراً جداً",
      img: "assets/images/vocab-trop.png",
      exampleFr: "Il joue trop aux jeux vidéo.",
      exampleAr: "إنه يلعب بألعاب الفيديو أكثر من اللازم.",
      extraSentenceFr: "Il ne faut pas rester trop longtemps devant les écrans.",
      extraSentenceAr: "لا يجب البقاء طويلاً جداً أمام الشاشات.",
      tipAr: "حرف p في آخر trop صامت (لا يُنطق).",
      antonymId: null
    },
    {
      id: "en-ligne",
      group: 2,
      word: "En ligne",
      typeFr: "expression",
      typeAr: "عبارة",
      ar: "عَبْر الإنترنت",
      img: "assets/images/vocab-en-ligne.png",
      exampleFr: "Je joue en ligne avec mes amis.",
      exampleAr: "ألعب عبر الإنترنت مع أصدقائي.",
      extraSentenceFr: "Il parle en ligne avec sa grand-mère.",
      extraSentenceAr: "يتحدث عبر الإنترنت مع جدته.",
      tipAr: "تُستعمل مع الألعاب أو المحادثة: jouer en ligne / parler en ligne.",
      antonymId: null
    },
    {
      id: "fatiguer",
      group: 2,
      word: "Fatiguer",
      typeFr: "verbe (1er groupe)",
      typeAr: "فعل (مجموعة 1)",
      ar: "يُتعِب / يُرهِق",
      img: "assets/images/vocab-fatiguer.png",
      exampleFr: "Les écrans fatiguent les yeux.",
      exampleAr: "الشاشات تُتعِب العينين.",
      extraSentenceFr: "Trop jouer fatigue et empêche de se concentrer.",
      extraSentenceAr: "كثرة اللعب تُتعب وتمنع من التركيز.",
      tipAr: "فعل من المجموعة الأولى: il fatigue / ils fatiguent (حرف u صامت بعد g).",
      antonymId: null
    },
    {
      id: "amusant",
      group: 2,
      word: "Amusant",
      typeFr: "adjectif",
      typeAr: "صفة",
      ar: "مُمتِع / مُسلٍّ",
      img: "assets/images/vocab-amusant.png",
      exampleFr: "Les jeux vidéo sont amusants.",
      exampleAr: "ألعاب الفيديو ممتعة.",
      extraSentenceFr: "Jouer avec mes amis au parc est amusant.",
      extraSentenceAr: "اللعب مع أصدقائي في الحديقة ممتع.",
      tipAr: "حرف s يُنطق /z/. المؤنث: amusante.",
      antonymId: null
    },
    {
      id: "developper",
      group: 2,
      word: "Développer",
      typeFr: "verbe (1er groupe)",
      typeAr: "فعل (مجموعة 1)",
      ar: "يُطوّر / يُنمّي",
      img: "assets/images/vocab-developper.png",
      exampleFr: "Les jeux vidéo développent la concentration.",
      exampleAr: "ألعاب الفيديو تُنمّي التركيز.",
      extraSentenceFr: "Le sport développe la rapidité et la santé.",
      extraSentenceAr: "الرياضة تُنمّي السرعة والصحة.",
      tipAr: "انتبه لحرفي p (pp) في كتابة تطوير: développer.",
      antonymId: null
    },
    {
      id: "jeux-video",
      group: 2,
      word: "Les jeux vidéo",
      typeFr: "nom masculin pluriel",
      typeAr: "اسم مذكر جمع",
      ar: "ألعاب الفيديو",
      img: "assets/images/vocab-jeux-video.png",
      exampleFr: "Karim joue aux jeux vidéo.",
      exampleAr: "كريم يلعب بألعاب الفيديو.",
      extraSentenceFr: "Certains jeux vidéo sont bons et d'autres mauvais.",
      extraSentenceAr: "بعض ألعاب الفيديو جيد وبعضها سيّئ.",
      tipAr: "ملاحظة مهمة: كلمة vidéo لا تأخذ s في الجمع في العادة!",
      antonymId: null
    },
    {
      id: "oublier",
      group: 2,
      word: "Oublier",
      typeFr: "verbe (1er groupe)",
      typeAr: "فعل (مجموعة 1)",
      ar: "يَنْسى",
      img: "assets/images/vocab-oublier.png",
      exampleFr: "Il ne faut pas oublier ses devoirs.",
      exampleAr: "لا يجب أن ننسى واجباتنا المدرسية.",
      extraSentenceFr: "Tu joues trop et tu oublies la concentration.",
      extraSentenceAr: "أنت تلعب أكثر من اللازم وتنسى التركيز.",
      tipAr: "يُصرف كالمجموعة الأولى: j'oublie, tu oublies, il oublie.",
      antonymId: null
    }
  ],

  vocabSentences: [
    {
      before: "Ce livre est très",
      after: "pour apprendre le français.",
      answer: "utile",
      options: ["utile", "violent", "trop", "oublier"],
      ar: "هذا الكتاب مفيد جداً لتعلّم الفرنسية."
    },
    {
      before: "Il joue",
      after: "aux jeux vidéo, il doit faire une pause !",
      answer: "trop",
      options: ["trop", "bon", "en ligne", "amusant"],
      ar: "إنه يلعب بألعاب الفيديو أكثر من اللازم، عليه أخذ استراحة!"
    },
    {
      before: "Faire du sport est",
      after: "pour la santé.",
      answer: "bon",
      options: ["bon", "mauvais", "violent", "fatiguer"],
      ar: "ممارسة الرياضة جيدة للصحة."
    },
    {
      before: "Je n'aime pas ce jeu de combat parce qu'il est",
      after: ".",
      answer: "violent",
      options: ["violent", "utile", "amusant", "concentration"],
      ar: "لا أحب لعبة القتال هذه لأنها عنيفة."
    },
    {
      before: "Les jeux vidéo",
      after: "la concentration et la rapidité.",
      answer: "développent",
      options: ["développent", "fatiguent", "oublient", "trop"],
      ar: "ألعاب الفيديو تُنمّي التركيز والسرعة."
    },
    {
      before: "Le week-end, Inès joue",
      after: "avec ses amis.",
      answer: "en ligne",
      options: ["en ligne", "mauvais", "oublier", "utile"],
      ar: "في نهاية الأسبوع، تلعب إيناس عبر الإنترنت مع أصدقائها."
    },
    {
      before: "Rester longtemps devant l'écran peut",
      after: "les yeux.",
      answer: "fatiguer",
      options: ["fatiguer", "développer", "bon", "amusant"],
      ar: "البقاء طويلاً أمام الشاشة قد يُتعِب العينين."
    },
    {
      before: "Il ne faut pas",
      after: "de faire ses devoirs avant de jouer.",
      answer: "oublier",
      options: ["oublier", "violent", "trop", "bon"],
      ar: "لا يجب أن ننسى إنجاز واجباتنا قبل اللعب."
    },
    {
      before: "Jouer au parc avec mes camarades est",
      after: "!",
      answer: "amusant",
      options: ["amusant", "mauvais", "violent", "oublier"],
      ar: "اللعب في الحديقة مع أصدقائي ممتع!"
    },
    {
      before: "Manger trop de bonbons est",
      after: "pour la santé.",
      answer: "mauvais",
      options: ["mauvais", "utile", "bon", "concentration"],
      ar: "أكل الكثير من الحلوى ضار بالصحة."
    }
  ],

  sceneKarimSalma: {
    img: "assets/images/scene-karim-salma.png",
    titleFr: "Décrire la scène : Karim et Salma",
    titleAr: "وصف المشهد: كريم وسلمى",
    questions: [
      {
        qFr: "Qui est-ce ?",
        qAr: "من هذان؟",
        aFr: "C'est Karim et Salma dans le salon.",
        aAr: "إنهما كريم وسلمى في غرفة الجلوس.",
        keywords: ["karim", "salma"]
      },
      {
        qFr: "Que fait Karim ?",
        qAr: "ماذا يفعل كريم؟",
        aFr: "Karim joue aux jeux vidéo devant la télévision.",
        aAr: "كريم يلعب بألعاب الفيديو أمام التلفاز.",
        keywords: ["jeux vidéo", "joue", "télévision"]
      },
      {
        qFr: "Comment est Karim ?",
        qAr: "كيف يبدو كريم؟",
        aFr: "Karim est fatigué parce qu'il joue trop longtemps.",
        aAr: "كريم متعب لأنه يلعب لفترة طويلة جداً.",
        keywords: ["fatigué", "trop"]
      },
      {
        qFr: "Comment sont les jeux vidéo de Karim ?",
        qAr: "كيف هي ألعاب الفيديو التي يلعبها كريم؟",
        aFr: "Les jeux vidéo de Karim sont violents (des robots qui se battent).",
        aAr: "ألعاب الفيديو عند كريم عنيفة (روبوتات تتقاتل).",
        keywords: ["violent", "robots"]
      }
    ],
    hotspots: [
      { x: 28, y: 55, labelFr: "Karim est fatigué", labelAr: "كريم متعب" },
      { x: 56, y: 34, labelFr: "Un jeu vidéo violent", labelAr: "لعبة فيديو عنيفة" },
      { x: 76, y: 45, labelFr: "Salma lui donne un conseil", labelAr: "سلمى تنصحه" }
    ]
  },

  // -----------------------------------------------------------------------
  // 2) ACTIVITÉS ORALES (Séances 2, 3, 4, 5, 6)
  // -----------------------------------------------------------------------
  dialogueNadaMajd: [
    { speaker: "nada", text: "Bonjour !", ar: "صباح الخير!" },
    { speaker: "majd", text: "Salut !", ar: "أهلاً!" },
    { speaker: "nada", text: "Comment ça va ?", ar: "كيف حالك؟" },
    { speaker: "majd", text: "Ça va bien, merci. Et toi ?", ar: "بخير، شكراً. وأنتِ؟" },
    { speaker: "nada", text: "Ça va bien, merci.", ar: "بخير، شكراً." },
    { speaker: "majd", text: "Est-ce que tu aimes les jeux vidéo ?", ar: "هل تحبين ألعاب الفيديو؟" },
    { speaker: "nada", text: "Non, je n'aime pas les jeux vidéo.", ar: "لا، لا أحب ألعاب الفيديو." },
    { speaker: "majd", text: "Pourquoi tu n'aimes pas les jeux vidéo ?", ar: "لماذا لا تحبين ألعاب الفيديو؟" },
    {
      speaker: "nada",
      text: "Je n'aime pas les jeux vidéo parce que c'est mauvais pour la santé. Et toi, est-ce que tu aimes faire du sport ?",
      ar: "لا أحب ألعاب الفيديو لأنها ضارة بالصحة. وأنت، هل تحب ممارسة الرياضة؟"
    },
    { speaker: "majd", text: "Oui, j'aime faire du sport.", ar: "نعم، أحب ممارسة الرياضة." },
    { speaker: "nada", text: "Pourquoi tu aimes faire du sport ?", ar: "لماذا تحب ممارسة الرياضة؟" },
    { speaker: "majd", text: "J'aime faire du sport parce que c'est bon pour la santé.", ar: "أحب ممارسة الرياضة لأنها جيدة للصحة." },
    { speaker: "nada", text: "Merci Majd.", ar: "شكراً مجد." },
    { speaker: "majd", text: "Avec plaisir Nada.", ar: "بكل سرور ندى." }
  ],

  oralActivities: [
    {
      id: "sport",
      img: "assets/images/act-sport.png",
      labelFr: "faire du sport",
      labelAr: "ممارسة الرياضة",
      questionFr: "Est-ce que tu aimes faire du sport ?",
      whyPos: "c'est bon pour la santé",
      whyPosAr: "لأنها جيدة للصحة",
      whyNeg: "ça fatigue trop",
      whyNegAr: "لأنها تُتعب كثيراً"
    },
    {
      id: "tv",
      img: "assets/images/act-tv.png",
      labelFr: "regarder la télévision",
      labelAr: "مشاهدة التلفاز",
      questionFr: "Est-ce que tu aimes regarder la télévision ?",
      whyPos: "c'est amusant",
      whyPosAr: "لأنها ممتعة",
      whyNeg: "ça fatigue les yeux",
      whyNegAr: "لأنها تتعب العينين"
    },
    {
      id: "jeux-video",
      img: "assets/images/act-jeux-video.png",
      labelFr: "les jeux vidéo",
      labelAr: "ألعاب الفيديو",
      questionFr: "Est-ce que tu aimes les jeux vidéo ?",
      whyPos: "c'est amusant et ça développe la concentration",
      whyPosAr: "لأنها ممتعة وتنمّي التركيز",
      whyNeg: "c'est violent et mauvais pour la santé",
      whyNegAr: "لأنها عنيفة وضارة بالصحة"
    },
    {
      id: "voyage",
      img: "assets/images/act-voyage.png",
      labelFr: "voyager",
      labelAr: "السفر",
      questionFr: "Est-ce que tu aimes voyager ?",
      whyPos: "je découvre des endroits amusants",
      whyPosAr: "لأنني أكتشف أماكن ممتعة",
      whyNeg: "les longs trajets fatiguent",
      whyNegAr: "لأن السفر الطويل متعب"
    },
    {
      id: "cache-cache",
      img: "assets/images/act-cache-cache.png",
      labelFr: "jouer au parc avec tes amis",
      labelAr: "اللعب في الحديقة مع أصدقائك",
      questionFr: "Est-ce que tu aimes jouer au parc avec tes amis ?",
      whyPos: "on partage des moments amusants",
      whyPosAr: "لأننا نشارك لحظات ممتعة",
      whyNeg: "j'ai besoin de calme et de silence",
      whyNegAr: "لأنني أحتاج إلى الهدوء والصمت"
    },
    {
      id: "devoirs",
      img: "assets/images/act-devoirs.png",
      labelFr: "faire mes devoirs",
      labelAr: "إنجاز واجباتي",
      questionFr: "Est-ce que tu aimes faire tes devoirs ?",
      whyPos: "c'est utile pour réussir à l'école",
      whyPosAr: "لأن ذلك مفيد للنجاح في المدرسة",
      whyNeg: "parfois c'est difficile et fatiguant",
      whyNegAr: "لأنه أحياناً صعب ومتعب"
    }
  ],

  rapidQuestions: [
    { qFr: "Comment ça va ?", qAr: "كيف حالك؟", sample: "Ça va bien, merci !" },
    { qFr: "Comment tu t'appelles ?", qAr: "ما اسمك؟", sample: "Je m'appelle Youssef." },
    { qFr: "Tu as quel âge ?", qAr: "كم عمرك؟", sample: "J'ai onze ans." },
    { qFr: "Qu'est-ce que tu aimes faire après l'école ?", qAr: "ماذا تحب أن تفعل بعد المدرسة؟", sample: "Après l'école, j'aime faire du sport parce que c'est bon pour la santé." },
    { qFr: "Qu'est-ce que tu n'aimes pas faire ?", qAr: "ماذا لا تحب أن تفعل؟", sample: "Je n'aime pas regarder trop la télévision parce que ça fatigue les yeux." },
    { qFr: "Est-ce que tu aimes les jeux vidéo ? Pourquoi ?", qAr: "هل تحب ألعاب الفيديو؟ ولماذا؟", sample: "Oui, j'aime les jeux vidéo parce que c'est amusant, mais pas trop longtemps." }
  ],

  // -----------------------------------------------------------------------
  // 3) LECTURE & COMPRÉHENSION PROGRESSIVE (Séances 2, 3, 4, 6)
  // -----------------------------------------------------------------------
  readingText: {
    title: "Des activités après l'école",
    titleAr: "أنشطة بعد المدرسة",
    parts: [
      {
        id: 1,
        labelFr: "Partie 1",
        text: "Dans la cour, Inès et ses camarades discutent de leurs activités après l'école. Inès explique : « J'aime beaucoup les jeux vidéo. J'y joue beaucoup, surtout le week-end. Les jeux vidéo développent la concentration et la rapidité. Dans certains jeux, je dois trouver des solutions très vite. Dans d'autres, je vis de vraies aventures avec des héros courageux. Ce que j'aime aussi, c'est la possibilité de jouer en ligne avec mes amis. Cela me permet de partager des moments amusants avec eux. »"
      },
      {
        id: 2,
        labelFr: "Partie 2",
        text: "Sami, un camarade, secoue la tête et répond calmement : « Pour moi, les jeux vidéo ne sont pas très utiles. Je préfère lire un bon livre ou écouter de la musique. Quand on reste trop longtemps devant les écrans, on fatigue les yeux et on perd du temps. Moi, j'ai besoin de calme et de silence. »"
      },
      {
        id: 3,
        labelFr: "Partie 3",
        text: "Inès sourit : « Oui, chacun a ses goûts. Pour moi, l'essentiel est de jouer après mes devoirs et pas trop longtemps. »\nSami conclut : « Exactement ! L'important, c'est de trouver un équilibre entre toutes nos activités. »"
      }
    ],
    glossary: {
      "cour": { fr: "Espace extérieur de l'école", ar: "ساحة المدرسة" },
      "camarades": { fr: "Amis de classe", ar: "زملاء / أصدقاء القسم" },
      "discutent": { fr: "Parlent ensemble", ar: "يتناقشون / يتحدثون معاً" },
      "week-end": { fr: "Fin de semaine (samedi et dimanche)", ar: "عطلة نهاية الأسبوع" },
      "développent": { fr: "Font grandir, améliorent", ar: "يُنمّون / يُطوّرون" },
      "concentration": { fr: "Fait de bien faire attention", ar: "التَّركيز" },
      "rapidité": { fr: "Fait d'aller vite", ar: "السُّرعة" },
      "solutions": { fr: "Réponses à un problème", ar: "حُلول" },
      "aventures": { fr: "Histoires pleines d'actions", ar: "مُغامرات" },
      "héros": { fr: "Personnage très fort et brave", ar: "أبطال" },
      "courageux": { fr: "Qui n'a pas peur", ar: "شُجعان" },
      "en ligne": { fr: "Connecté sur Internet", ar: "عَبْر الإنترنت" },
      "partager": { fr: "Vivre ensemble", ar: "يُشارِك" },
      "amusants": { fr: "Qui font rire, agréables", ar: "مُمتِعة" },
      "secoue": { fr: "Bouge de gauche à droite (pour dire non)", ar: "يهزّ رأسه" },
      "calmement": { fr: "Doucement, sans s'énerver", ar: "بهدوء" },
      "utiles": { fr: "Qui servent à quelque chose", ar: "مُفيدة" },
      "écrans": { fr: "Télévision, tablette, ordinateur", ar: "الشاشات" },
      "fatigue": { fr: "Rend fatigué", ar: "يُتعِب" },
      "perd du temps": { fr: "Utilise son temps pour rien", ar: "يُضيّع الوقت" },
      "calme": { fr: "Tranquillité, pas de bruit", ar: "الهدوء" },
      "silence": { fr: "Absence de bruit", ar: "الصَّمت" },
      "goûts": { fr: "Ce que chacun préfère", ar: "أذواق" },
      "essentiel": { fr: "Le plus important", ar: "الأساسي / المهم جداً" },
      "conclut": { fr: "Termine la discussion", ar: "يَختِم الحديث" },
      "équilibre": { fr: "Juste milieu entre deux choses", ar: "تَوازُن" }
    }
  },

  readingLevels: [
    {
      level: 1,
      stars: "★",
      titleFr: "Facile : Repérer & Vrai/Faux",
      titleAr: "سهل: التحديد وصح/خطأ",
      items: [
        {
          type: "tf",
          qFr: "Inès et ses camarades discutent dans la cour de l'école.",
          qAr: "تتناقش إيناس وزملاؤها في ساحة المدرسة.",
          answer: true,
          clue: "Dans la cour, Inès et ses camarades discutent"
        },
        {
          type: "tf",
          qFr: "Sami adore jouer aux jeux vidéo toute la journée.",
          qAr: "سامي يعشق اللعب بألعاب الفيديو طوال اليوم.",
          answer: false,
          clue: "les jeux vidéo ne sont pas très utiles"
        },
        {
          type: "tf",
          qFr: "Inès joue aux jeux vidéo surtout le week-end.",
          qAr: "تلعب إيناس ألعاب الفيديو خاصة في نهاية الأسبوع.",
          answer: true,
          clue: "J'y joue beaucoup, surtout le week-end"
        },
        {
          type: "who",
          qFr: "Qui préfère lire un bon livre ou écouter de la musique ?",
          qAr: "من يُفضّل قراءة كتاب جيد أو الاستماع إلى الموسيقى؟",
          options: ["Inès", "Sami"],
          answer: "Sami",
          clue: "Je préfère lire un bon livre ou écouter de la musique"
        },
        {
          type: "who",
          qFr: "Qui aime jouer en ligne avec ses amis ?",
          qAr: "من يُحب اللعب عبر الإنترنت مع أصدقائه؟",
          options: ["Inès", "Sami"],
          answer: "Inès",
          clue: "la possibilité de jouer en ligne avec mes amis"
        }
      ]
    },
    {
      level: 2,
      stars: "★★",
      titleFr: "Moyen : Choix multiples (QCM)",
      titleAr: "متوسط: اختيار من متعدد",
      items: [
        {
          type: "mcq",
          qFr: "C'est quoi les jeux vidéo pour Inès ? (Séance 4)",
          qAr: "ما هي ألعاب الفيديو بالنسبة لإيناس؟",
          options: [
            "C'est un jeu ennuyeux.",
            "C'est un entraînement de la concentration et de la rapidité.",
            "C'est une perte de temps.",
            "C'est ennuyeux parce qu'on joue seul."
          ],
          answer: 1,
          clue: "Les jeux vidéo développent la concentration et la rapidité."
        },
        {
          type: "mcq",
          qFr: "Que se passe-t-il quand on reste trop longtemps devant les écrans ?",
          qAr: "ماذا يحدث عندما نبقى طويلاً جداً أمام الشاشات؟",
          options: [
            "On devient plus fort au football.",
            "On fait ses devoirs plus vite.",
            "On fatigue les yeux et on perd du temps.",
            "On trouve le calme et le silence."
          ],
          answer: 2,
          clue: "on fatigue les yeux et on perd du temps"
        },
        {
          type: "mcq",
          qFr: "Dans le texte, quel est le contraire du mot « silence » ? (Séance 4)",
          qAr: "في النص، ما هو ضد كلمة «صمت»؟",
          options: ["Le calme", "Le bruit", "L'école", "Le livre"],
          answer: 1,
          clue: "besoin de calme et de silence"
        },
        {
          type: "mcq",
          qFr: "Pour Inès, quel est le bon moment pour jouer ?",
          qAr: "بالنسبة لإيناس، متى يكون الوقت المناسب للعب؟",
          options: [
            "Pendant les cours à l'école",
            "Avant de dormir toute la nuit",
            "Après ses devoirs et pas trop longtemps",
            "Le matin avant le petit-déjeuner"
          ],
          answer: 2,
          clue: "l'essentiel est de jouer après mes devoirs et pas trop longtemps"
        }
      ]
    },
    {
      level: 3,
      stars: "★★★",
      titleFr: "Intermédiaire : Questions guidées (Séances 3 & 4)",
      titleAr: "متقدم: أسئلة فهم مع مساعدة من النص",
      items: [
        {
          type: "open",
          qFr: "Qu'est-ce qu'Inès aime faire après l'école ?",
          qAr: "ماذا تحب إيناس أن تفعل بعد المدرسة؟",
          clue: "J'aime beaucoup les jeux vidéo.",
          keywords: ["jeux vidéo", "jouer"],
          model: "Inès aime jouer aux jeux vidéo après l'école."
        },
        {
          type: "open",
          qFr: "Pourquoi Sami n'aime-t-il pas les jeux vidéo ?",
          qAr: "لماذا لا يحب سامي ألعاب الفيديو؟",
          clue: "on fatigue les yeux et on perd du temps",
          keywords: ["fatigue", "yeux", "temps", "utiles"],
          model: "Parce que ça fatigue les yeux et fait perdre du temps (et ce n'est pas très utile)."
        },
        {
          type: "open",
          qFr: "Quelles activités préfère Sami ?",
          qAr: "ما الأنشطة التي يُفضّلها سامي؟",
          clue: "Je préfère lire un bon livre ou écouter de la musique.",
          keywords: ["lire", "livre", "musique"],
          model: "Sami préfère lire un bon livre ou écouter de la musique."
        },
        {
          type: "open",
          qFr: "Quand Inès joue-t-elle aux jeux vidéo ?",
          qAr: "متى تلعب إيناس ألعاب الفيديو؟",
          clue: "surtout le week-end",
          keywords: ["week-end", "weekend", "devoirs"],
          model: "Inès joue aux jeux vidéo surtout le week-end (et après ses devoirs)."
        },
        {
          type: "open",
          qFr: "Qu'est-ce qui est « important » selon Sami ?",
          qAr: "ما الشيء «المهم» حسب رأي سامي؟",
          clue: "L'important, c'est de trouver un équilibre entre toutes nos activités.",
          keywords: ["équilibre", "activités"],
          model: "L'important, selon Sami, c'est de trouver un équilibre entre toutes nos activités."
        }
      ]
    },
    {
      level: 4,
      stars: "★★★★",
      titleFr: "Complexe : Synthèse & Opinion personnelle",
      titleAr: "مركّب: خلاصة ورأي شخصي",
      summaryGaps: {
        template: "Inès et Sami discutent de leurs activités après l'école. Inès aime les {0} parce qu'ils développent la {1}. Sami préfère lire un bon livre parce que les {2} fatiguent les yeux. À la fin, ils sont d'accord pour trouver un {3} entre toutes les activités.",
        answers: ["jeux vidéo", "concentration", "écrans", "équilibre"],
        wordBank: ["jeux vidéo", "concentration", "écrans", "équilibre", "violent", "bonbons"]
      },
      personalPromptFr: "Et toi, est-ce que tu aimes jouer aux jeux vidéo ? Explique pourquoi avec « parce que ».",
      personalPromptAr: "وأنت، هل تحب لعب ألعاب الفيديو؟ اشرح السبب باستعمال «parce que»."
    }
  ],

  yassineText: {
    title: "Révision — Au parc avec Yassine (Séance 6)",
    text: "Au parc, Yassine et ses camarades parlent de leurs activités après l'école. Yassine dit : « J'aime faire du sport parce qu'il développe la concentration. Dans certains sports, je dois agir vite. J'aime aussi jouer avec mes amis et partager des moments agréables avec eux. »",
    questions: [
      {
        qFr: "Où sont Yassine et ses camarades ?",
        qAr: "أين يوجد ياسين وزملاؤه؟",
        options: ["Dans la cour de l'école", "Au parc", "À la maison", "À la bibliothèque"],
        answer: 1,
        model: "Yassine et ses camarades sont au parc."
      },
      {
        qFr: "Pourquoi Yassine aime faire du sport ?",
        qAr: "لماذا يحب ياسين ممارسة الرياضة؟",
        options: [
          "Parce qu'il développe la concentration.",
          "Parce qu'il fatigue les yeux.",
          "Parce que c'est violent.",
          "Parce qu'il joue seul."
        ],
        answer: 0,
        model: "Yassine aime faire du sport parce qu'il développe la concentration."
      }
    ]
  },

  firasseStory: {
    title: "Firasse le fantôme",
    subtitleFr: "Lecture offerte — Séance 6 (Épisode 1)",
    subtitleAr: "قصة مشوقة: فراس الشبح",
    pages: [
      {
        img: "assets/images/story-1.jpg",
        captionFr: "Samir est assis à son bureau le soir. Il a du mal à faire ses devoirs...",
        captionAr: "سمير جالس على مكتبه في المساء. يجد صعوبة في إنجاز واجباته...",
        question: {
          qFr: "Pourquoi Samir n'arrive-t-il pas à bien se concentrer ?",
          qAr: "لماذا لا يستطيع سمير التركيز جيداً؟",
          options: [
            "Parce qu'il est fatigué, il a joué trop aux jeux vidéo.",
            "Parce qu'il a trop dormi.",
            "Parce qu'il est au parc."
          ],
          answer: 0,
          revealImg: "assets/images/story-1b.png"
        }
      },
      {
        img: "assets/images/story-2.jpg",
        captionFr: "Soudain, un petit fantôme souriant apparaît dans sa chambre !",
        captionAr: "فجأة، يظهر شبح صغير مبتسم في غرفته!",
        question: {
          qFr: "Qui apparaît devant Samir ?",
          qAr: "من ظهر أمام سمير؟",
          options: ["Un robot géant", "Un fantôme souriant", "Son camarade Sami"],
          answer: 1,
          revealImg: "assets/images/story-2.jpg"
        }
      },
      {
        img: "assets/images/story-3.jpg",
        captionFr: "Le fantôme parle à Samir de ses mauvaises habitudes...",
        captionAr: "يتحدث الشبح إلى سمير عن عاداته السيئة...",
        question: {
          qFr: "Pourquoi le fantôme dit-il que Samir développe de mauvaises habitudes ?",
          qAr: "لماذا يقول الشبح إن سمير يُنمّي عادات سيئة؟",
          options: [
            "Parce qu'il lit trop de livres.",
            "Parce qu'il joue trop et oublie la concentration.",
            "Parce qu'il fait trop de sport."
          ],
          answer: 1,
          revealImg: "assets/images/story-3b.jpg"
        }
      },
      {
        img: "assets/images/story-4.jpg",
        captionFr: "Que pense Firasse le fantôme des jeux vidéo ?",
        captionAr: "ما رأي الشبح فراس في ألعاب الفيديو؟",
        question: {
          qFr: "Que dit le fantôme à propos des jeux vidéo ?",
          qAr: "ماذا يقول الشبح عن ألعاب الفيديو؟",
          options: [
            "Il les déteste tous.",
            "Certains sont bons et d'autres mauvais.",
            "Il faut jouer toute la nuit."
          ],
          answer: 1,
          revealImg: "assets/images/story-4b.jpg"
        }
      },
      {
        img: "assets/images/story-5.jpg",
        captionFr: "Le fantôme veut aider Samir à réussir !",
        captionAr: "يريد الشبح أن يساعد سمير على النجاح!",
        question: {
          qFr: "Que demande le fantôme à Samir de lui montrer ?",
          qAr: "ماذا يطلب الشبح من سمير أن يُريَه؟",
          options: ["Son téléphone", "Son exercice", "Ses jouets"],
          answer: 1,
          revealImg: "assets/images/story-5b.jpg"
        }
      },
      {
        img: "assets/images/story-end.jpg",
        captionFr: "Fin de l'épisode 1 ! Bravo d'avoir lu l'histoire de Firasse le fantôme.",
        captionAr: "نهاية الحلقة الأولى! أحسنت لقراءتك قصة فراس الشبح.",
        question: null
      }
    ]
  },

  // -----------------------------------------------------------------------
  // 4) OUTILS DE LANGUE (Séances 2 & 3 + Bonus Sciences Séance 4)
  // -----------------------------------------------------------------------
  conjugationAimer: [
    { pronoun: "J’", displayPronoun: "J’", full: "J'aime", stem: "aim", ending: "e", ar: "أنا أُحِبّ", example: "J’aime lire des histoires.", exampleAr: "أحب قراءة القصص.", img: "assets/images/vocab-utile.png", silentEnding: true, note: "Élision : Je + aime → J’aime (حذف e قبل حرف متحرك a)" },
    { pronoun: "Tu", displayPronoun: "Tu", full: "Tu aimes", stem: "aim", ending: "es", ar: "أنتَ/أنتِ تُحِبّ", example: "Tu aimes faire des dessins.", exampleAr: "أنت تحب الرسم.", img: "assets/images/act-devoirs.png", silentEnding: true, note: "لا تنسَ حرف s في آخر aimes (لكن لا يُنطق!)" },
    { pronoun: "Il / Elle", displayPronoun: "Il / Elle", full: "Il aime", stem: "aim", ending: "e", ar: "هو يُحِبّ / هي تُحِبّ", example: "Elle aime jouer aux jeux vidéo.", exampleAr: "هي تحب لعب ألعاب الفيديو.", img: "assets/images/act-jeux-video.png", silentEnding: true, note: "نفس نهاية J' (-e)!" },
    { pronoun: "Nous", displayPronoun: "Nous", full: "Nous aimons", stem: "aim", ending: "ons", ar: "نحنُ نُحِبّ", example: "Nous aimons jouer au football.", exampleAr: "نحن نحب لعب كرة القدم.", img: "assets/images/act-sport.png", silentEnding: false, note: "النهاية -ons تُنطق /ɔ̃/!" },
    { pronoun: "Vous", displayPronoun: "Vous", full: "Vous aimez", stem: "aim", ending: "ez", ar: "أنتم تُحِبّون", example: "Vous aimez regarder les dessins animés.", exampleAr: "أنتم تحبون مشاهدة الرسوم المتحركة.", img: "assets/images/act-tv.png", silentEnding: false, note: "النهاية -ez تُنطق /e/!" },
    { pronoun: "Ils / Elles", displayPronoun: "Ils / Elles", full: "Ils aiment", stem: "aim", ending: "ent", ar: "هم يُحِبّون / هنّ يُحْبِبْنَ", example: "Ils aiment jouer au parc de jeux.", exampleAr: "هم يحبون اللعب في حديقة الألعاب.", img: "assets/images/act-cache-cache.png", silentEnding: true, note: "انتبه! -ent في آخر الفعل لا تُنطق أبداً!" }
  ],

  aimerExercises: [
    // Ardoises rapides (S2 slides 32-40)
    { tag: "Ardoise · S2", before: "Tu", after: "les jeux vidéo ?", answer: "aimes", ar: "هل تحب ألعاب الفيديو؟" },
    { tag: "Ardoise · S2", before: "Nous", after: "regarder la télévision.", answer: "aimons", ar: "نحن نحب مشاهدة التلفاز." },
    { tag: "Ardoise · S2", before: "Ils", after: "écouter de la musique.", answer: "aiment", ar: "هم يحبون الاستماع إلى الموسيقى." },
    // Activité officielle du livret p. 38 (S2 slides 43-44)
    { tag: "Livret p. 38", before: "J’", after: "lire des histoires.", answer: "aime", ar: "أنا أحب قراءة القصص." },
    { tag: "Livret p. 38", before: "Ils", after: "jouer au parc de jeux.", answer: "aiment", ar: "هم يحبون اللعب في حديقة الألعاب." },
    { tag: "Livret p. 38", before: "Nous", after: "jouer au football.", answer: "aimons", ar: "نحن نحب لعب كرة القدم." },
    { tag: "Livret p. 38", before: "Tu", after: "faire des dessins.", answer: "aimes", ar: "أنت تحب الرسم." },
    { tag: "Livret p. 38", before: "Elle", after: "jouer aux jeux vidéo.", answer: "aime", ar: "هي تحب اللعب بألعاب الفيديو." },
    { tag: "Livret p. 38", before: "Vous", after: "regarder les dessins animés.", answer: "aimez", ar: "أنتم تحبون مشاهدة الرسوم المتحركة." }
  ],

  parceQuePairs: [
    {
      id: "kamal",
      opinion: "Kamal aime regarder la télé.",
      cause: "C'est amusant.",
      joined: "Kamal aime regarder la télé parce que c'est amusant.",
      ar: "كمال يحب مشاهدة التلفاز لأنه ممتع.",
      img: "assets/images/act-tv.png"
    },
    {
      id: "anass",
      opinion: "Anass aime jouer au football.",
      cause: "C'est passionnant.",
      joined: "Anass aime jouer au football parce que c'est passionnant.",
      ar: "أنس يحب لعب كرة القدم لأنها مشوّقة.",
      img: "assets/images/act-sport.png"
    },
    {
      id: "nada-bonbons",
      opinion: "Nada n'aime pas les bonbons.",
      cause: "C'est mauvais pour la santé.",
      joined: "Nada n'aime pas les bonbons parce que c'est mauvais pour la santé.",
      ar: "ندى لا تحب الحلوى لأنها ضارة بالصحة.",
      img: "assets/images/vocab-mauvais.png"
    },
    {
      id: "salim",
      opinion: "Salim aime lire des livres.",
      cause: "C'est utile.",
      joined: "Salim aime lire des livres parce que c'est utile.",
      ar: "سليم يحب قراءة الكتب لأنها مفيدة.",
      img: "assets/images/vocab-utile.png"
    },
    {
      id: "maha",
      opinion: "Maha n'aime pas les jeux vidéo.",
      cause: "C'est mauvais pour la santé.",
      joined: "Maha n'aime pas les jeux vidéo parce que c'est mauvais pour la santé.",
      ar: "مها لا تحب ألعاب الفيديو لأنها ضارة بالصحة.",
      img: "assets/images/act-jeux-video.png"
    },
    {
      id: "sami-jeux",
      opinion: "Sami aime les jeux vidéo.",
      cause: "C'est amusant.",
      joined: "Sami aime les jeux vidéo parce que c'est amusant.",
      ar: "سامي يحب ألعاب الفيديو لأنها ممتعة.",
      img: "assets/images/vocab-amusant.png"
    }
  ],

  sciencesMaths: {
    vocab: [
      { fr: "cent", val: "100", ar: "مائة" },
      { fr: "deux cents", val: "200", ar: "مائتان" },
      { fr: "trois cents", val: "300", ar: "ثلاث مائة" },
      { fr: "quatre cents", val: "400", ar: "أربع مائة" },
      { fr: "cinq cents", val: "500", ar: "خمس مائة" },
      { fr: "six cents", val: "600", ar: "ست مائة" },
      { fr: "sept cents", val: "700", ar: "سبع مائة" },
      { fr: "huit cents", val: "800", ar: "ثماني مائة" },
      { fr: "neuf cents", val: "900", ar: "تسع مائة" },
      { fr: "deux fois", val: "× 2", ar: "مَرّتان" },
      { fr: "trois fois", val: "× 3", ar: "ثلاث مَرّات" },
      { fr: "une caisse", val: "📦", ar: "صندوق" },
      { fr: "une voiture-miniature", val: "🚗", ar: "سيارة مصغرة" },
      { fr: "une poupée", val: "🪆", ar: "دمية" },
      { fr: "un ballon", val: "⚽", ar: "كرة" }
    ],
    fruitsProblem: {
      text: "Un marchand de fruits a vendu 18 caisses de pommes. Le nombre de caisses d'oranges est égal à trois fois celui des caisses de pommes. Il a également vendu deux fois plus de caisses de bananes que de caisses d'oranges. Calcule le nombre total de caisses de fruits vendues.",
      ar: "باع تاجر فواكه 18 صندوقاً من التفاح. عدد صناديق البرتقال يساوي ثلاث مرات عدد صناديق التفاح. كما باع ضعف عدد صناديق البرتقال من الموز. احسب العدد الإجمالي لصناديق الفواكه المباعة.",
      unit: 18,
      bars: [
        { label: "Pommes", count: 1, color: "#E85D4A" },
        { label: "Oranges", count: 3, color: "#F59E0B" },
        { label: "Bananes", count: 6, color: "#10B981" }
      ],
      equation: "18 × 10 = 180",
      equationWords: "Dix-huit fois dix est égal à cent quatre-vingts.",
      answerSentence: "Le nombre total de caisses vendues est cent quatre-vingts (180).",
      gaps: [
        { before: "Le nombre de caisses de bananes est", after: "fois celui des oranges.", answer: "deux", options: ["deux", "trois", "dix-huit"] },
        { before: "Le marchand vend", after: "caisses de pommes.", answer: "dix-huit", options: ["deux", "trois", "dix-huit"] },
        { before: "Le nombre de caisses d'oranges est", after: "fois celui des pommes.", answer: "trois", options: ["deux", "trois", "dix-huit"] }
      ]
    },
    jouetsProblem: {
      text: "Un magasin de jouets a vendu vingt-deux voitures miniatures. Le nombre de poupées est égal à deux fois celui des voitures. Le nombre de ballons est égal à deux fois celui des poupées. Calcule le nombre total de jouets vendus.",
      ar: "باع متجر ألعاب 22 سيارة مصغرة. عدد الدمى يساوي مرتين عدد السيارات. عدد الكرات يساوي مرتين عدد الدمى. احسب العدد الإجمالي للألعاب المباعة.",
      unit: 22,
      bars: [
        { label: "Voitures", count: 1, color: "#3B82F6" },
        { label: "Poupées", count: 2, color: "#EC4899" },
        { label: "Ballons", count: 4, color: "#10B981" }
      ],
      equation: "22 × 7 = 154",
      equationWords: "Vingt-deux fois sept est égal à cent cinquante-quatre.",
      answerSentence: "Le nombre total des jouets vendus est cent cinquante-quatre jouets (154)."
    }
  },

  // -----------------------------------------------------------------------
  // 5) ACTIVITÉS ÉCRITES (Séance 5 + Séance 6)
  // -----------------------------------------------------------------------
  unscrambleSentences: [
    {
      level: 1,
      words: ["Ce", "livre", "est", "utile."],
      ar: "هذا الكتاب مفيد."
    },
    {
      level: 1,
      words: ["Les", "jeux", "vidéo", "sont", "amusants."],
      ar: "ألعاب الفيديو ممتعة."
    },
    {
      level: 1,
      words: ["La", "concentration", "est", "utile."],
      ar: "التركيز مفيد."
    },
    {
      level: 1,
      words: ["Il", "joue", "trop", "aux", "jeux", "vidéo."],
      ar: "إنه يلعب بألعاب الفيديو أكثر من اللازم."
    },
    {
      level: 2,
      words: ["Est-ce", "que", "tu", "aimes", "faire", "du", "sport ?"],
      ar: "هل تحب ممارسة الرياضة؟"
    },
    {
      level: 2,
      words: ["Nous", "aimons", "jouer", "au", "football."],
      ar: "نحن نحب لعب كرة القدم."
    },
    {
      level: 2,
      words: ["Je", "n'aime", "pas", "les", "jeux", "vidéo", "violents."],
      ar: "لا أحب ألعاب الفيديو العنيفة."
    },
    {
      level: 3,
      words: ["Salim", "aime", "lire", "des", "livres", "parce", "que", "c'est", "utile."],
      ar: "يحب سليم قراءة الكتب لأنها مفيدة."
    },
    {
      level: 3,
      words: ["J'aime", "faire", "du", "sport", "parce", "que", "c'est", "bon", "pour", "la", "santé."],
      ar: "أحب ممارسة الرياضة لأنها جيدة للصحة."
    },
    {
      level: 3,
      words: ["Je", "n'aime", "pas", "regarder", "la", "télévision", "parce", "que", "ça", "fatigue", "les", "yeux."],
      ar: "لا أحب مشاهدة التلفاز لأنها تُتعب العينين."
    }
  ],

  dictation: {
    audio: "assets/audio/dictee-s5.wav",
    text: "Après l'école, j'aime jouer avec mes amis dans le parc de jeux parce que c'est amusant. Je n'aime pas jouer aux jeux vidéo parce que c'est violent.",
    ar: "بعد المدرسة، أحب اللعب مع أصدقائي في حديقة الألعاب لأن ذلك ممتع. لا أحب اللعب بألعاب الفيديو لأنها عنيفة."
  },

  writingPrompts: [
    {
      id: "football-tv",
      titleFr: "Sujet 1 : Football & Télévision (Séance 5)",
      titleAr: "الموضوع 1: كرة القدم والتلفاز",
      wordBank: ["après l'école", "j'aime", "jouer au football", "parce que", "bon pour la santé", "je n'aime pas", "regarder la télévision", "ça fatigue les yeux"],
      model: "Après l'école, j'aime jouer au football parce que c'est bon pour la santé. Je n'aime pas regarder la télévision parce que ça fatigue les yeux.",
      modelAr: "بعد المدرسة، أحب لعب كرة القدم لأنها جيدة للصحة. لا أحب مشاهدة التلفاز لأنها تُتعب العينين."
    },
    {
      id: "livres-jeux",
      titleFr: "Sujet 2 : Livres & Jeux vidéo (Séance 5)",
      titleAr: "الموضوع 2: الكتب وألعاب الفيديو",
      wordBank: ["j'aime", "lire des livres", "parce que", "utile", "je n'aime pas", "jouer aux jeux vidéo", "mauvais pour la santé"],
      model: "J'aime lire des livres parce que c'est utile. Je n'aime pas jouer aux jeux vidéo parce que c'est mauvais pour la santé.",
      modelAr: "أحب قراءة الكتب لأنها مفيدة. لا أحب اللعب بألعاب الفيديو لأنها ضارة بالصحة."
    },
    {
      id: "libre",
      titleFr: "Sujet libre : Mes loisirs après l'école",
      titleAr: "موضوع حر: هواياتي بعد المدرسة",
      wordBank: ["après l'école", "j'aime", "parce que", "je n'aime pas", "amusant", "utile", "bon pour la santé", "violent", "fatigue les yeux", "concentration", "en ligne", "trop"],
      model: "Après l'école, j'aime faire du sport avec mes amis parce que c'est amusant et bon pour la santé. Je n'aime pas jouer trop longtemps aux jeux vidéo parce que ça fatigue les yeux.",
      modelAr: "بعد المدرسة، أحب ممارسة الرياضة مع أصدقائي لأنها ممتعة وجيدة للصحة. لا أحب اللعب طويلاً جداً بألعاب الفيديو لأن ذلك يُتعب العينين."
    }
  ]
};
