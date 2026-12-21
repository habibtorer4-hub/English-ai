'use strict';
const extendedLessons=[
  {
    "level": "A1",
    "title": "العائلة والملكية",
    "en": "Family & possession",
    "rule": "my/your/his/her قبل الاسم، و have/has للتعبير عن الملكية.",
    "words": [
      [
        "This is my brother.",
        "هذا أخي."
      ],
      [
        "She has two sisters.",
        "لديها أختان."
      ],
      [
        "His name is Ali.",
        "اسمه علي."
      ],
      [
        "Their house is small.",
        "منزلهم صغير."
      ]
    ],
    "q": "She ___ two sisters.",
    "a": [
      "have",
      "has",
      "having"
    ],
    "correct": 1
  },
  {
    "level": "A1",
    "title": "الوقت والمواعيد",
    "en": "Time & appointments",
    "rule": "at للساعة، on للأيام، in للأشهر.",
    "words": [
      [
        "The lesson starts at nine.",
        "يبدأ الدرس الساعة التاسعة."
      ],
      [
        "We meet on Monday.",
        "نلتقي يوم الاثنين."
      ],
      [
        "I travel in March.",
        "أسافر في مارس."
      ],
      [
        "What time is it?",
        "كم الساعة؟"
      ]
    ],
    "q": "We meet ___ Monday.",
    "a": [
      "at",
      "on",
      "in"
    ],
    "correct": 1
  },
  {
    "level": "A1",
    "title": "المكان والاتجاهات",
    "en": "Places & directions",
    "rule": "there is للمفرد و there are للجمع.",
    "words": [
      [
        "There is a shop near here.",
        "يوجد متجر بالقرب من هنا."
      ],
      [
        "Turn left at the bank.",
        "انعطف يساراً عند البنك."
      ],
      [
        "There are two buses.",
        "توجد حافلتان."
      ],
      [
        "The school is opposite the park.",
        "المدرسة مقابل الحديقة."
      ]
    ],
    "q": "There ___ two buses.",
    "a": [
      "is",
      "are",
      "be"
    ],
    "correct": 1
  },
  {
    "level": "A1",
    "title": "الأنشطة الآن",
    "en": "Present continuous",
    "rule": "am/is/are + verb-ing لحدث يجري الآن.",
    "words": [
      [
        "I am studying now.",
        "أنا أدرس الآن."
      ],
      [
        "She is reading a book.",
        "هي تقرأ كتاباً."
      ],
      [
        "They are playing outside.",
        "هم يلعبون في الخارج."
      ],
      [
        "What are you doing?",
        "ماذا تفعل الآن؟"
      ]
    ],
    "q": "She ___ reading.",
    "a": [
      "am",
      "is",
      "are"
    ],
    "correct": 1
  },
  {
    "level": "A1",
    "title": "القدرات والطلبات",
    "en": "Abilities & requests",
    "rule": "can + الفعل الأساسي، و can't للنفي.",
    "words": [
      [
        "I can swim.",
        "أستطيع السباحة."
      ],
      [
        "He can't drive.",
        "لا يستطيع القيادة."
      ],
      [
        "Can you speak slowly?",
        "هل يمكنك التحدث ببطء؟"
      ],
      [
        "Can I open the window?",
        "هل يمكنني فتح النافذة؟"
      ]
    ],
    "q": "Can you ___ slowly?",
    "a": [
      "speaking",
      "speak",
      "speaks"
    ],
    "correct": 1
  },
  {
    "level": "A2",
    "title": "التجارب الماضية",
    "en": "Past experiences",
    "rule": "did + الفعل الأساسي في الأسئلة والنفي.",
    "words": [
      [
        "Did you enjoy the trip?",
        "هل استمتعت بالرحلة؟"
      ],
      [
        "I didn't buy anything.",
        "لم أشتر شيئاً."
      ],
      [
        "We arrived late.",
        "وصلنا متأخرين."
      ],
      [
        "She took the train.",
        "استقلت القطار."
      ]
    ],
    "q": "Did you ___ the trip?",
    "a": [
      "enjoyed",
      "enjoy",
      "enjoying"
    ],
    "correct": 1
  },
  {
    "level": "A2",
    "title": "المقارنة والتفضيل",
    "en": "Comparisons",
    "rule": "-er أو more للمقارنة، و than بعدها.",
    "words": [
      [
        "This room is bigger than mine.",
        "هذه الغرفة أكبر من غرفتي."
      ],
      [
        "The bus is cheaper.",
        "الحافلة أرخص."
      ],
      [
        "Which is more comfortable?",
        "أيهما أكثر راحة؟"
      ],
      [
        "It is the best option.",
        "إنه الخيار الأفضل."
      ]
    ],
    "q": "The bus is ___ than the taxi.",
    "a": [
      "cheap",
      "cheaper",
      "cheapest"
    ],
    "correct": 1
  },
  {
    "level": "A2",
    "title": "الخطط المستقبلية",
    "en": "Future plans",
    "rule": "be going to لخطة موجودة، will للقرار أو التوقع.",
    "words": [
      [
        "I'm going to study tonight.",
        "سأدرس الليلة."
      ],
      [
        "We'll help you.",
        "سنساعدك."
      ],
      [
        "Are you going to travel?",
        "هل ستسافر؟"
      ],
      [
        "I think it will rain.",
        "أظن أنها ستمطر."
      ]
    ],
    "q": "I'm going to ___ tonight.",
    "a": [
      "studied",
      "study",
      "studying"
    ],
    "correct": 1
  },
  {
    "level": "A2",
    "title": "الصحة والنصيحة",
    "en": "Health & advice",
    "rule": "should + الفعل الأساسي للنصيحة.",
    "words": [
      [
        "You should get some rest.",
        "ينبغي أن ترتاح."
      ],
      [
        "I have a headache.",
        "أعاني صداعاً."
      ],
      [
        "You should drink water.",
        "ينبغي أن تشرب الماء."
      ],
      [
        "How long have you felt like this?",
        "منذ متى تشعر هكذا؟"
      ]
    ],
    "q": "You should ___ some rest.",
    "a": [
      "get",
      "gets",
      "getting"
    ],
    "correct": 0
  },
  {
    "level": "A2",
    "title": "الكمية والطعام",
    "en": "Quantities",
    "rule": "much لغير المعدود و many للمعدود.",
    "words": [
      [
        "We need some rice.",
        "نحتاج بعض الأرز."
      ],
      [
        "There isn't much milk.",
        "لا يوجد حليب كثير."
      ],
      [
        "How many apples do you want?",
        "كم تفاحة تريد؟"
      ],
      [
        "I have a few questions.",
        "لدي بضعة أسئلة."
      ]
    ],
    "q": "How ___ apples?",
    "a": [
      "much",
      "many",
      "little"
    ],
    "correct": 1
  },
  {
    "level": "A2",
    "title": "الخبرات حتى الآن",
    "en": "Present perfect",
    "rule": "have/has + التصريف الثالث لتجربة مرتبطة بالحاضر.",
    "words": [
      [
        "I have visited Dakar.",
        "لقد زرت داكار."
      ],
      [
        "Have you ever tried this?",
        "هل جربت هذا من قبل؟"
      ],
      [
        "She has just arrived.",
        "لقد وصلت للتو."
      ],
      [
        "We haven't finished yet.",
        "لم ننته بعد."
      ]
    ],
    "q": "She has just ___.",
    "a": [
      "arrive",
      "arrived",
      "arriving"
    ],
    "correct": 1
  },
  {
    "level": "B1",
    "title": "القصص والأحداث",
    "en": "Narrating events",
    "rule": "past continuous للخلفية و past simple للحدث.",
    "words": [
      [
        "I was walking when it started to rain.",
        "كنت أمشي حين بدأ المطر."
      ],
      [
        "While we were eating, the phone rang.",
        "بينما كنا نأكل رن الهاتف."
      ],
      [
        "Eventually, we found the hotel.",
        "في النهاية وجدنا الفندق."
      ],
      [
        "At first, I felt nervous.",
        "في البداية شعرت بالتوتر."
      ]
    ],
    "q": "I was walking when it ___ to rain.",
    "a": [
      "started",
      "starts",
      "starting"
    ],
    "correct": 0
  },
  {
    "level": "B1",
    "title": "الشرط والنتيجة",
    "en": "First conditional",
    "rule": "if + present simple، ثم will + فعل.",
    "words": [
      [
        "If I practice, I'll improve.",
        "إذا تدربت فسأتحسن."
      ],
      [
        "If it rains, we'll stay inside.",
        "إذا أمطرت سنبقى في الداخل."
      ],
      [
        "You'll miss the bus if you leave late.",
        "ستفوتك الحافلة إن تأخرت."
      ],
      [
        "If you need help, call me.",
        "إذا احتجت المساعدة اتصل بي."
      ]
    ],
    "q": "If I practice, I ___ improve.",
    "a": [
      "would",
      "will",
      "am"
    ],
    "correct": 1
  },
  {
    "level": "B1",
    "title": "المقابلة والعمل",
    "en": "Job interviews",
    "rule": "استخدم present perfect للخبرة و past simple للأحداث المؤرخة.",
    "words": [
      [
        "I've worked with customers before.",
        "سبق لي العمل مع الزبائن."
      ],
      [
        "I managed a small team last year.",
        "أدرت فريقاً صغيراً العام الماضي."
      ],
      [
        "I'm interested in this position.",
        "أنا مهتم بهذا المنصب."
      ],
      [
        "My main strength is communication.",
        "نقطة قوتي الرئيسية هي التواصل."
      ]
    ],
    "q": "I ___ a team last year.",
    "a": [
      "have managed",
      "managed",
      "manage"
    ],
    "correct": 1
  },
  {
    "level": "B1",
    "title": "التعبير عن الرأي",
    "en": "Opinions & reasons",
    "rule": "because للسبب، although للتباين، therefore للنتيجة.",
    "words": [
      [
        "I agree because it's practical.",
        "أوافق لأنه عملي."
      ],
      [
        "Although it is expensive, it is useful.",
        "رغم غلائه فهو مفيد."
      ],
      [
        "In my opinion, we should wait.",
        "في رأيي ينبغي أن ننتظر."
      ],
      [
        "I see your point, but I disagree.",
        "أتفهم وجهة نظرك لكنني أخالفك."
      ]
    ],
    "q": "___ it is expensive, it is useful.",
    "a": [
      "Because",
      "Although",
      "Therefore"
    ],
    "correct": 1
  },
  {
    "level": "B1",
    "title": "نقل الكلام",
    "en": "Reported speech",
    "rule": "في النقل الماضي غالباً تتحول will إلى would.",
    "words": [
      [
        "He said he would call.",
        "قال إنه سيتصل."
      ],
      [
        "She told me she was tired.",
        "أخبرتني أنها متعبة."
      ],
      [
        "They asked where I lived.",
        "سألوا أين أسكن."
      ],
      [
        "He said that he needed help.",
        "قال إنه يحتاج المساعدة."
      ]
    ],
    "q": "He said he ___ call.",
    "a": [
      "will",
      "would",
      "can"
    ],
    "correct": 1
  },
  {
    "level": "B2",
    "title": "الافتراضات",
    "en": "Second conditional",
    "rule": "if + past simple، ثم would + فعل للافتراض.",
    "words": [
      [
        "If I had more time, I would study abroad.",
        "لو كان لدي وقت أكثر لدرست في الخارج."
      ],
      [
        "If I were you, I'd ask for advice.",
        "لو كنت مكانك لطلبت النصيحة."
      ],
      [
        "What would you do in my position?",
        "ماذا ستفعل لو كنت مكاني؟"
      ],
      [
        "We could succeed if we worked together.",
        "يمكن أن ننجح لو عملنا معاً."
      ]
    ],
    "q": "If I had more time, I ___ study abroad.",
    "a": [
      "will",
      "would",
      "did"
    ],
    "correct": 1
  },
  {
    "level": "B2",
    "title": "الأسباب والأدلة",
    "en": "Evidence & argument",
    "rule": "however للتباين و consequently للنتيجة.",
    "words": [
      [
        "The evidence suggests a different conclusion.",
        "تشير الأدلة إلى استنتاج مختلف."
      ],
      [
        "However, the data are incomplete.",
        "لكن البيانات غير مكتملة."
      ],
      [
        "This claim needs further evidence.",
        "يحتاج هذا الادعاء إلى مزيد من الأدلة."
      ],
      [
        "Consequently, we revised our plan.",
        "وبالتالي عدلنا خطتنا."
      ]
    ],
    "q": "The data were incomplete; ___, we repeated the test.",
    "a": [
      "consequently",
      "although",
      "unless"
    ],
    "correct": 0
  },
  {
    "level": "B2",
    "title": "المبني للمجهول",
    "en": "Passive voice",
    "rule": "be + past participle عندما يكون الفعل أهم من الفاعل.",
    "words": [
      [
        "The report was published yesterday.",
        "نُشر التقرير أمس."
      ],
      [
        "The goods are inspected before shipping.",
        "تُفحص البضائع قبل الشحن."
      ],
      [
        "The issue has been resolved.",
        "حُلّت المشكلة."
      ],
      [
        "The decision will be announced tomorrow.",
        "سيُعلن القرار غداً."
      ]
    ],
    "q": "The report was ___ yesterday.",
    "a": [
      "publish",
      "published",
      "publishing"
    ],
    "correct": 1
  },
  {
    "level": "B2",
    "title": "التفاوض وحل الخلاف",
    "en": "Negotiation",
    "rule": "استخدم صيغاً مهذبة وتنازلات مشروطة.",
    "words": [
      [
        "Would you be willing to reconsider the price?",
        "هل تقبل إعادة النظر في السعر؟"
      ],
      [
        "We can agree provided that delivery is guaranteed.",
        "يمكننا الاتفاق بشرط ضمان التسليم."
      ],
      [
        "Let's find a compromise.",
        "لنجد حلاً وسطاً."
      ],
      [
        "I appreciate your concern.",
        "أقدّر قلقك."
      ]
    ],
    "q": "We can agree ___ delivery is guaranteed.",
    "a": [
      "provided that",
      "even though",
      "instead of"
    ],
    "correct": 0
  },
  {
    "level": "C1",
    "title": "التحفظ والدقة",
    "en": "Hedging & nuance",
    "rule": "may, appears to, tends to لتقييد درجة اليقين.",
    "words": [
      [
        "The findings appear to support the hypothesis.",
        "يبدو أن النتائج تؤيد الفرضية."
      ],
      [
        "This approach may not apply universally.",
        "قد لا يصلح هذا النهج في كل الحالات."
      ],
      [
        "The evidence remains inconclusive.",
        "لا تزال الأدلة غير حاسمة."
      ],
      [
        "There is a tendency to overestimate demand.",
        "يوجد ميل للمبالغة في تقدير الطلب."
      ]
    ],
    "q": "The findings ___ to support the hypothesis.",
    "a": [
      "appear",
      "appears",
      "appearing"
    ],
    "correct": 0
  },
  {
    "level": "C1",
    "title": "الكتابة الأكاديمية",
    "en": "Academic synthesis",
    "rule": "اربط الأدلة وأعد صياغتها دون تحريف.",
    "words": [
      [
        "Taken together, the studies suggest a pattern.",
        "تشير الدراسات مجتمعة إلى نمط."
      ],
      [
        "The author challenges a common assumption.",
        "يتحدى الكاتب افتراضاً شائعاً."
      ],
      [
        "It is worth noting that the sample was small.",
        "يجدر التنبيه إلى صغر العينة."
      ],
      [
        "Further research is warranted.",
        "هناك ما يبرر إجراء مزيد من البحث."
      ]
    ],
    "q": "It is worth ___ that the sample was small.",
    "a": [
      "note",
      "noting",
      "to note"
    ],
    "correct": 1
  },
  {
    "level": "C2",
    "title": "الدلالة والأسلوب",
    "en": "Register & implication",
    "rule": "ميّز بين المعنى الحرفي والضمني والأسلوب الرسمي وغير الرسمي.",
    "words": [
      [
        "His response was rather noncommittal.",
        "كان رده غير حاسم إلى حد ما."
      ],
      [
        "That is an understatement.",
        "هذا وصف أقل من الواقع."
      ],
      [
        "The proposal leaves much to be desired.",
        "المقترح لا يرقى إلى المطلوب."
      ],
      [
        "She conveyed her reservations tactfully.",
        "عبّرت عن تحفظاتها بلباقة."
      ]
    ],
    "q": "An understatement makes something sound ___ than it is.",
    "a": [
      "less serious",
      "more certain",
      "more formal"
    ],
    "correct": 0
  },
  {
    "level": "C2",
    "title": "الجدل المتقدم",
    "en": "Advanced rhetoric",
    "rule": "وازن الحجج والاعتراضات وحدد افتراضاتها بدقة.",
    "words": [
      [
        "The argument rests on a questionable premise.",
        "تستند الحجة إلى مقدمة مشكوك فيها."
      ],
      [
        "This distinction is subtle but consequential.",
        "هذا الفرق دقيق لكنه مؤثر."
      ],
      [
        "Granted, the alternative has its limitations.",
        "صحيح أن البديل له قيوده."
      ],
      [
        "The implications extend beyond the immediate context.",
        "تتجاوز الآثار السياق المباشر."
      ]
    ],
    "q": "The argument rests ___ a questionable premise.",
    "a": [
      "at",
      "on",
      "by"
    ],
    "correct": 1
  }
];
