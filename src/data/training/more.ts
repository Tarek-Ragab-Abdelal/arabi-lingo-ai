import { TrainingParagraph } from "@/types/lesson";

export const moreParagraphs: TrainingParagraph[] = [
  // ---------- Level 1 ----------
  {
    id: "at-the-market",
    titleAr: "في السوق",
    titleEn: "At the Market",
    level: 1,
    englishText: "Every Friday, I go to the market with my mother. The market is near our house. We buy tomatoes, onions and potatoes. My mother likes fresh mangoes. The fruit seller is a friendly man. Fruit is cheap in summer. I carry the bags home.",
    arabicTranslation: "كل يوم جمعة، أذهب إلى السوق مع أمي. السوق قريب من بيتنا. نشتري الطماطم والبصل والبطاطس. تحب أمي المانجو الطازجة. بائع الفاكهة رجل ودود. الفاكهة رخيصة في الصيف. أحمل الأكياس إلى البيت.",
    transliteration: "Every Fryday, ay go to thee market with may mother. Thee market iz neer owr hows. Wee bay tomaytoz, anyonz and potaytoz. May mother layks fresh mangoz. Thee froot seler iz a frendly man. Froot iz cheep in samr. Ay kary thee bagz hom.",
    category: 'daily',
    quizzes: [
      {
        id: "q1",
        questionAr: "متى يذهب الكاتب إلى السوق؟",
        questionEn: "When does the writer go to the market?",
        options: ["Every Monday", "Every Friday", "Every Sunday", "Every day"],
        correctAnswer: "Every Friday",
        explanation: "النص يذكر 'Every Friday, I go to the market with my mother' أي كل يوم جمعة"
      },
      {
        id: "q2",
        questionAr: "أين يقع السوق؟",
        questionEn: "Where is the market?",
        options: ["Far from the house", "In the city center", "Next to the school", "Near the house"],
        correctAnswer: "Near the house",
        explanation: "النص يقول 'The market is near our house' أي أن السوق قريب من البيت"
      },
      {
        id: "q3",
        questionAr: "ماذا تحب الأم؟",
        questionEn: "What does the mother like?",
        options: ["Red meat", "Green apples", "Fresh mangoes", "Sweet cakes"],
        correctAnswer: "Fresh mangoes",
        explanation: "النص يذكر 'My mother likes fresh mangoes' أي أنها تحب المانجو الطازجة"
      },
      {
        id: "q4",
        questionAr: "كيف يوصف بائع الفاكهة؟",
        questionEn: "How is the fruit seller described?",
        options: ["Friendly", "Angry", "Old", "Quiet"],
        correctAnswer: "Friendly",
        explanation: "النص يقول 'The fruit seller is a friendly man' أي أنه رجل ودود"
      },
      {
        id: "q5",
        questionAr: "متى تكون الفاكهة رخيصة؟",
        questionEn: "When is fruit cheap?",
        options: ["In winter", "In spring", "In summer", "In autumn"],
        correctAnswer: "In summer",
        explanation: "النص يذكر 'Fruit is cheap in summer' أي أن الفاكهة رخيصة في الصيف"
      }
    ]
  },
  {
    id: "my-cat-mishmish",
    titleAr: "قطتي مشمش",
    titleEn: "My Cat Mishmish",
    level: 1,
    englishText: "I have a cat. Her name is Mishmish. She is small and orange. She has green eyes and a long tail. Mishmish sleeps on my bed. She drinks milk every morning. She does not like water. I love my cat very much.",
    arabicTranslation: "لدي قطة. اسمها مشمش. هي صغيرة ولونها برتقالي. لها عينان خضراوان وذيل طويل. تنام مشمش على سريري. تشرب الحليب كل صباح. لا تحب الماء. أحب قطتي كثيراً.",
    transliteration: "Ay hayv a kat. Her naym iz Mishmish. Shee iz smal and orinj. Shee haz green ayz and a long tayl. Mishmish sleeps on may bed. Shee drinks milk every morning. Shee daz not layk woter. Ay lav may kat very mach.",
    category: 'descriptive',
    quizzes: [
      {
        id: "q1",
        questionAr: "ما لون مشمش؟",
        questionEn: "What color is Mishmish?",
        options: ["Black", "White", "Gray", "Orange"],
        correctAnswer: "Orange",
        explanation: "النص يقول 'She is small and orange' أي أن لونها برتقالي"
      },
      {
        id: "q2",
        questionAr: "ما لون عينيها؟",
        questionEn: "What color are her eyes?",
        options: ["Green", "Blue", "Brown", "Yellow"],
        correctAnswer: "Green",
        explanation: "النص يذكر 'She has green eyes and a long tail' أي أن عينيها خضراوان"
      },
      {
        id: "q3",
        questionAr: "أين تنام مشمش؟",
        questionEn: "Where does Mishmish sleep?",
        options: ["On the sofa", "On my bed", "In the kitchen", "In a box"],
        correctAnswer: "On my bed",
        explanation: "النص يقول 'Mishmish sleeps on my bed' أي أنها تنام على سرير الكاتب"
      },
      {
        id: "q4",
        questionAr: "ماذا تشرب مشمش كل صباح؟",
        questionEn: "What does Mishmish drink every morning?",
        options: ["Water", "Juice", "Milk", "Tea"],
        correctAnswer: "Milk",
        explanation: "النص يذكر 'She drinks milk every morning' أي أنها تشرب الحليب كل صباح"
      },
      {
        id: "q5",
        questionAr: "ما الشيء الذي لا تحبه مشمش؟",
        questionEn: "What does Mishmish not like?",
        options: ["Milk", "Sleeping", "Water", "The bed"],
        correctAnswer: "Water",
        explanation: "النص يقول 'She does not like water' أي أنها لا تحب الماء"
      }
    ]
  },

  // ---------- Level 2 ----------
  {
    id: "phone-call-mona",
    titleAr: "مكالمة هاتفية مع منى",
    titleEn: "A Phone Call with Mona",
    level: 2,
    englishText: "Mona: Hello? Omar: Hi, Mona, it's Omar. Are you free on Thursday evening? Mona: Yes, I am. Omar: There is a new film at the cinema in Nasr City. Do you want to come? Mona: Sure. What time does it start? Omar: It starts at eight. Mona: See you there at half past seven.",
    arabicTranslation: "منى: ألو؟ عمر: مرحباً يا منى، أنا عمر. هل أنتِ متفرغة مساء الخميس؟ منى: نعم، أنا متفرغة. عمر: هناك فيلم جديد في السينما في مدينة نصر. هل تريدين المجيء؟ منى: بالتأكيد. متى يبدأ؟ عمر: يبدأ في الثامنة. منى: أراك هناك في السابعة والنصف.",
    transliteration: "Mona: Helo? Omar: Hay, Mona, its Omar. Ar yoo free on Thursday eevning? Mona: Yes, ay am. Omar: Ther iz a nyoo film at thee sinema in Nasr City. Doo yoo wont to kam? Mona: Shoor. Wot taym daz it start? Omar: It starts at ayt. Mona: See yoo ther at haf past seven.",
    category: 'dialogue',
    quizzes: [
      {
        id: "q1",
        questionAr: "في أي يوم سيذهبان إلى السينما؟",
        questionEn: "On which day are they going to the cinema?",
        options: ["Wednesday", "Thursday", "Friday", "Saturday"],
        correctAnswer: "Thursday",
        explanation: "عمر يسأل منى 'Are you free on Thursday evening?' أي مساء يوم الخميس"
      },
      {
        id: "q2",
        questionAr: "أين تقع السينما؟",
        questionEn: "Where is the cinema?",
        options: ["Maadi", "Zamalek", "Nasr City", "Heliopolis"],
        correctAnswer: "Nasr City",
        explanation: "عمر يقول 'There is a new film at the cinema in Nasr City' أي أن السينما في مدينة نصر"
      },
      {
        id: "q3",
        questionAr: "متى يبدأ الفيلم؟",
        questionEn: "What time does the film start?",
        options: ["At seven", "At half past seven", "At eight", "At nine"],
        correctAnswer: "At eight",
        explanation: "عمر يجيب 'It starts at eight' أي أن الفيلم يبدأ في الثامنة"
      },
      {
        id: "q4",
        questionAr: "متى سيلتقيان؟",
        questionEn: "When are they going to meet?",
        options: ["At seven", "At half past seven", "At eight", "At half past eight"],
        correctAnswer: "At half past seven",
        explanation: "منى تقول 'See you there at half past seven' أي في السابعة والنصف"
      },
      {
        id: "q5",
        questionAr: "من الذي اقترح مشاهدة الفيلم؟",
        questionEn: "Who suggests watching the film?",
        options: ["Omar", "Mona", "Mona's sister", "Omar's brother"],
        correctAnswer: "Omar",
        explanation: "عمر هو من يدعو منى ويسألها 'Do you want to come?' أي هل تريدين المجيء"
      }
    ]
  },
  {
    id: "alexandria-beach-day",
    titleAr: "يوم على الشاطئ في الإسكندرية",
    titleEn: "A Day at the Beach in Alexandria",
    level: 2,
    englishText: "Last summer, my family and I spent a day in Alexandria. We took the train from Cairo early in the morning. The weather was sunny and hot. We went to a beach near the Corniche. My brother and I swam in the sea for two hours. My parents sat under an umbrella and drank tea. For lunch, we ate grilled fish and salad in a small restaurant. In the evening, we walked to the Citadel of Qaitbay. We went back to Cairo tired but happy.",
    arabicTranslation: "في الصيف الماضي، قضيت أنا وعائلتي يوماً في الإسكندرية. ركبنا القطار من القاهرة في الصباح الباكر. كان الطقس مشمساً وحاراً. ذهبنا إلى شاطئ قريب من الكورنيش. سبحت أنا وأخي في البحر لمدة ساعتين. جلس والداي تحت مظلة وشربا الشاي. على الغداء، أكلنا سمكاً مشوياً وسلطة في مطعم صغير. في المساء، مشينا إلى قلعة قايتباي. عدنا إلى القاهرة متعبين لكن سعداء.",
    transliteration: "Last samr, may family and ay spent a day in Aleksandria. Wee took thee trayn from Kayro erly in thee morning. Thee wethr waz sany and hot. Wee went to a beech neer thee Kornish. May brothr and ay swam in thee see for too owrz. May payrents sat andr an ambrela and drank tee. For lanch, wee ayt grild fish and salad in a smal restaurant. In thee eevning, wee wokt to thee Sitadel of Qaitbay. Wee went bak to Kayro tayrd bat hapy.",
    category: 'travel',
    quizzes: [
      {
        id: "q1",
        questionAr: "كيف سافرت العائلة إلى الإسكندرية؟",
        questionEn: "How did the family travel to Alexandria?",
        options: ["By car", "By bus", "By plane", "By train"],
        correctAnswer: "By train",
        explanation: "النص يذكر 'We took the train from Cairo early in the morning' أي أنهم سافروا بالقطار"
      },
      {
        id: "q2",
        questionAr: "كيف كان الطقس؟",
        questionEn: "What was the weather like?",
        options: ["Rainy and cold", "Sunny and hot", "Cloudy and windy", "Cool and wet"],
        correctAnswer: "Sunny and hot",
        explanation: "النص يقول 'The weather was sunny and hot' أي أن الطقس كان مشمساً وحاراً"
      },
      {
        id: "q3",
        questionAr: "كم من الوقت سبح الكاتب وأخوه؟",
        questionEn: "How long did the writer and his brother swim?",
        options: ["One hour", "Two hours", "Three hours", "All day"],
        correctAnswer: "Two hours",
        explanation: "النص يذكر 'My brother and I swam in the sea for two hours' أي لمدة ساعتين"
      },
      {
        id: "q4",
        questionAr: "ماذا فعل الوالدان على الشاطئ؟",
        questionEn: "What did the parents do at the beach?",
        options: ["They swam in the sea", "They went shopping", "They sat under an umbrella", "They slept in a hotel"],
        correctAnswer: "They sat under an umbrella",
        explanation: "النص يقول 'My parents sat under an umbrella and drank tea' أي أنهما جلسا تحت مظلة وشربا الشاي"
      },
      {
        id: "q5",
        questionAr: "إلى أين ذهبوا في المساء؟",
        questionEn: "Where did they go in the evening?",
        options: ["The Citadel of Qaitbay", "The Library of Alexandria", "A shopping mall", "A football stadium"],
        correctAnswer: "The Citadel of Qaitbay",
        explanation: "النص يذكر 'In the evening, we walked to the Citadel of Qaitbay' أي أنهم مشوا إلى قلعة قايتباي"
      }
    ]
  },
  {
    id: "weekend-plans",
    titleAr: "خطط عطلة نهاية الأسبوع",
    titleEn: "Weekend Plans",
    level: 2,
    englishText: "Tomorrow is Friday, and I have a lot of plans. In the morning, I am going to clean my room. Then I am going to visit my grandmother in Giza. She always cooks molokhia for me. In the afternoon, I am going to play football with my friends at the club. My sister Nour is going to study for her exams. In the evening, we are going to watch a film at home. On Saturday, I am going to rest and read a book.",
    arabicTranslation: "غداً يوم الجمعة، ولدي خطط كثيرة. في الصباح، سأنظف غرفتي. ثم سأزور جدتي في الجيزة. هي تطبخ لي الملوخية دائماً. بعد الظهر، سألعب كرة القدم مع أصدقائي في النادي. ستدرس أختي نور استعداداً لامتحاناتها. في المساء، سنشاهد فيلماً في البيت. يوم السبت، سأرتاح وأقرأ كتاباً.",
    transliteration: "Tomoro iz Fryday, and ay hayv a lot of planz. In thee morning, ay am going to kleen may room. Then ay am going to vizit may grandmothr in Giza. Shee olwayz kooks molokhia for mee. In thee afternoon, ay am going to play football with may frendz at thee klab. May sistr Nour iz going to stady for her egzamz. In thee eevning, wee ar going to woch a film at hom. On Saturday, ay am going to rest and reed a book.",
    category: 'daily',
    quizzes: [
      {
        id: "q1",
        questionAr: "ماذا سيفعل الكاتب في الصباح؟",
        questionEn: "What is the writer going to do in the morning?",
        options: ["Play football", "Clean his room", "Go shopping", "Read a book"],
        correctAnswer: "Clean his room",
        explanation: "النص يذكر 'In the morning, I am going to clean my room' أي أنه سينظف غرفته"
      },
      {
        id: "q2",
        questionAr: "أين سيزور جدته؟",
        questionEn: "Where is he going to visit his grandmother?",
        options: ["Alexandria", "Aswan", "Tanta", "Giza"],
        correctAnswer: "Giza",
        explanation: "النص يقول 'Then I am going to visit my grandmother in Giza' أي في الجيزة"
      },
      {
        id: "q3",
        questionAr: "ماذا تطبخ الجدة دائماً؟",
        questionEn: "What does the grandmother always cook?",
        options: ["Koshari", "Molokhia", "Fish", "Pizza"],
        correctAnswer: "Molokhia",
        explanation: "النص يذكر 'She always cooks molokhia for me' أي أنها تطبخ الملوخية دائماً"
      },
      {
        id: "q4",
        questionAr: "ماذا ستفعل نور؟",
        questionEn: "What is Nour going to do?",
        options: ["Play football", "Cook dinner", "Study for her exams", "Clean her room"],
        correctAnswer: "Study for her exams",
        explanation: "النص يقول 'My sister Nour is going to study for her exams' أي أنها ستدرس لامتحاناتها"
      },
      {
        id: "q5",
        questionAr: "ماذا سيفعل الكاتب يوم السبت؟",
        questionEn: "What is the writer going to do on Saturday?",
        options: ["Visit his grandmother", "Watch a film", "Go to the club", "Rest and read a book"],
        correctAnswer: "Rest and read a book",
        explanation: "النص يذكر 'On Saturday, I am going to rest and read a book' أي أنه سيرتاح ويقرأ كتاباً"
      }
    ]
  },

  // ---------- Level 3 ----------
  {
    id: "moving-to-new-city",
    titleAr: "الانتقال إلى مدينة جديدة",
    titleEn: "Moving to a New City",
    level: 3,
    englishText: "Last year, Karim moved from Tanta to Cairo for a new job. At first, everything felt strange. The city was huge, the streets were noisy, and the traffic was terrible. He did not know anyone, so he spent his first weekends alone in his small apartment in Maadi. After a few weeks, things started to change. A neighbor invited him for dinner, and they became good friends. Karim also joined a gym near his building, where he met more people. Now he takes the metro to work every day, which is faster than driving. He still misses his family and his mother's cooking, but he calls them every evening. Karim says that moving to a new city is difficult at the beginning, but it teaches you to be independent.",
    arabicTranslation: "في العام الماضي، انتقل كريم من طنطا إلى القاهرة من أجل وظيفة جديدة. في البداية، بدا له كل شيء غريباً. كانت المدينة ضخمة، والشوارع صاخبة، وحركة المرور سيئة جداً. لم يكن يعرف أحداً، لذلك قضى عطلات نهاية الأسبوع الأولى وحيداً في شقته الصغيرة في المعادي. بعد بضعة أسابيع، بدأت الأمور تتغير. دعاه أحد الجيران إلى العشاء، وأصبحا صديقين جيدين. كما اشترك كريم في صالة رياضية قريبة من المبنى الذي يسكن فيه، وتعرّف هناك على المزيد من الناس. الآن يركب المترو إلى عمله كل يوم، وهو أسرع من قيادة السيارة. ما زال يشتاق إلى عائلته وإلى طبخ والدته، لكنه يتصل بهم كل مساء. يقول كريم إن الانتقال إلى مدينة جديدة صعب في البداية، لكنه يعلّمك أن تكون مستقلاً.",
    transliteration: "Last yeer, Karim moovd from Tanta to Kayro for a nyoo job. At forst, evrithing felt straynj. Thee sity waz hyooj, thee streets wer noyzy, and thee trafik waz terribl. Hee did not no enywan, so hee spent hiz forst weekendz alon in hiz smal apartment in Maadi.",
    category: 'daily',
    quizzes: [
      {
        id: "q1",
        questionAr: "لماذا انتقل كريم إلى القاهرة؟",
        questionEn: "Why did Karim move to Cairo?",
        options: ["To study at university", "To live with his family", "For a new job", "To get married"],
        correctAnswer: "For a new job",
        explanation: "النص يذكر 'Karim moved from Tanta to Cairo for a new job' أي من أجل وظيفة جديدة"
      },
      {
        id: "q2",
        questionAr: "أين تقع شقة كريم؟",
        questionEn: "Where is Karim's apartment?",
        options: ["In Maadi", "In Tanta", "In Giza", "Next to his office"],
        correctAnswer: "In Maadi",
        explanation: "النص يقول 'he spent his first weekends alone in his small apartment in Maadi' أي أن شقته في المعادي"
      },
      {
        id: "q3",
        questionAr: "من دعا كريم إلى العشاء؟",
        questionEn: "Who invited Karim for dinner?",
        options: ["His manager", "A colleague", "His cousin", "A neighbor"],
        correctAnswer: "A neighbor",
        explanation: "النص يذكر 'A neighbor invited him for dinner' أي أحد الجيران"
      },
      {
        id: "q4",
        questionAr: "كيف يذهب كريم إلى عمله الآن؟",
        questionEn: "How does Karim get to work now?",
        options: ["By car", "By metro", "By bus", "On foot"],
        correctAnswer: "By metro",
        explanation: "النص يقول 'Now he takes the metro to work every day' أي أنه يركب المترو"
      },
      {
        id: "q5",
        questionAr: "ما الذي يشتاق إليه كريم؟",
        questionEn: "What does Karim miss?",
        options: ["His old job", "The quiet streets of Cairo", "His family and his mother's cooking", "His car"],
        correctAnswer: "His family and his mother's cooking",
        explanation: "النص يذكر 'He still misses his family and his mother's cooking' أي أنه يشتاق إلى عائلته وطبخ والدته"
      }
    ]
  },
  {
    id: "the-job-interview",
    titleAr: "مقابلة العمل",
    titleEn: "The Job Interview",
    level: 3,
    englishText: "Mr. Samir: Good morning, Layla. Please have a seat. Layla: Good morning. Thank you for inviting me. Mr. Samir: Can you tell me a little about yourself? Layla: Of course. I studied accounting at Ain Shams University, and I have worked at a small bank in Cairo for three years. Mr. Samir: Why do you want to leave your current job? Layla: I enjoy my work, but I want new challenges. Your company works with clients in many countries, and I would like that experience. Mr. Samir: What is your biggest strength? Layla: I am very organized, and I always finish my work on time. Mr. Samir: And your weakness? Layla: Sometimes I find it hard to say no to extra tasks, but I am learning to plan my time better. Mr. Samir: Thank you, Layla. We will contact you by the end of next week.",
    arabicTranslation: "السيد سمير: صباح الخير يا ليلى. تفضلي بالجلوس. ليلى: صباح الخير. شكراً لدعوتي. السيد سمير: هل يمكنك أن تحدثيني قليلاً عن نفسك؟ ليلى: بالطبع. درست المحاسبة في جامعة عين شمس، وأعمل في بنك صغير في القاهرة منذ ثلاث سنوات. السيد سمير: لماذا تريدين ترك وظيفتك الحالية؟ ليلى: أنا أستمتع بعملي، لكنني أريد تحديات جديدة. شركتكم تعمل مع عملاء في بلدان كثيرة، وأود أن أكتسب هذه الخبرة. السيد سمير: ما أكبر نقاط قوتك؟ ليلى: أنا منظمة جداً، وأنهي عملي في الوقت المحدد دائماً. السيد سمير: وما نقطة ضعفك؟ ليلى: أحياناً أجد صعوبة في رفض المهام الإضافية، لكنني أتعلم أن أنظم وقتي بشكل أفضل. السيد سمير: شكراً يا ليلى. سنتواصل معك قبل نهاية الأسبوع القادم.",
    transliteration: "Mister Samir: Good morning, Layla. Pleez hayv a seet. Layla: Good morning. Thank yoo for invayting mee. Mister Samir: Kan yoo tel mee a litl abowt yorself? Layla: Of kors. Ay stadeed akownting at Ain Shams Yoonivorsity, and ay hayv workt at a smal bank in Kayro for three yeerz.",
    category: 'workplace',
    quizzes: [
      {
        id: "q1",
        questionAr: "ماذا درست ليلى؟",
        questionEn: "What did Layla study?",
        options: ["Engineering", "Accounting", "Marketing", "Law"],
        correctAnswer: "Accounting",
        explanation: "ليلى تقول 'I studied accounting at Ain Shams University' أي أنها درست المحاسبة"
      },
      {
        id: "q2",
        questionAr: "منذ متى تعمل ليلى في البنك؟",
        questionEn: "How long has Layla worked at the bank?",
        options: ["One year", "Two years", "Five years", "Three years"],
        correctAnswer: "Three years",
        explanation: "ليلى تقول 'I have worked at a small bank in Cairo for three years' أي منذ ثلاث سنوات"
      },
      {
        id: "q3",
        questionAr: "لماذا تريد ليلى ترك وظيفتها الحالية؟",
        questionEn: "Why does Layla want to leave her current job?",
        options: ["She does not like her manager", "The salary is low", "She wants new challenges", "The bank is far from her home"],
        correctAnswer: "She wants new challenges",
        explanation: "ليلى تقول 'I enjoy my work, but I want new challenges' أي أنها تريد تحديات جديدة"
      },
      {
        id: "q4",
        questionAr: "ما أكبر نقطة قوة لدى ليلى حسب كلامها؟",
        questionEn: "According to Layla, what is her biggest strength?",
        options: ["She is very organized", "She speaks three languages", "She works well under pressure", "She is good with computers"],
        correctAnswer: "She is very organized",
        explanation: "ليلى تقول 'I am very organized, and I always finish my work on time' أي أنها منظمة جداً"
      },
      {
        id: "q5",
        questionAr: "متى ستتواصل الشركة مع ليلى؟",
        questionEn: "When will the company contact Layla?",
        options: ["Tomorrow", "By the end of this week", "Next month", "By the end of next week"],
        correctAnswer: "By the end of next week",
        explanation: "السيد سمير يقول 'We will contact you by the end of next week' أي قبل نهاية الأسبوع القادم"
      }
    ]
  },

  // ---------- Level 4 ----------
  {
    id: "learning-online",
    titleAr: "التعلم عبر الإنترنت",
    titleEn: "Learning Online",
    level: 4,
    englishText: "Not long ago, most people learned new skills in a classroom. Today, millions of learners study online from their homes, offices, and even buses. With a smartphone and an internet connection, a student in Amman can take a course offered by a university in London or Tokyo. Online learning has several clear advantages. It is flexible, so learners can study at their own pace and fit lessons around work and family. Many courses are free or much cheaper than traditional programs, and recorded videos can be watched again and again until a difficult idea becomes clear. However, studying online also has its challenges. Without a teacher in the room, it is easy to lose motivation and postpone lessons. Some learners feel isolated because they rarely talk to classmates. A weak internet connection can also make live classes frustrating. Experts suggest a few simple habits to succeed: set a fixed time for study every day, take short notes, and join online discussion groups to stay connected with other learners. When it is used wisely, online learning can open doors that were closed to many people in the past.",
    arabicTranslation: "قبل وقت ليس ببعيد، كان معظم الناس يتعلمون المهارات الجديدة في الفصول الدراسية. أما اليوم، فيدرس ملايين المتعلمين عبر الإنترنت من منازلهم ومكاتبهم، بل وحتى من الحافلات. فبهاتف ذكي واتصال بالإنترنت، يستطيع طالب في عمّان أن يلتحق بدورة تقدمها جامعة في لندن أو طوكيو. للتعلم عبر الإنترنت مزايا واضحة عديدة. فهو مرن، إذ يمكن للمتعلمين أن يدرسوا وفق سرعتهم الخاصة وأن يوفّقوا بين الدروس والعمل والأسرة. كثير من الدورات مجانية أو أرخص بكثير من البرامج التقليدية، ويمكن مشاهدة مقاطع الفيديو المسجلة مرة بعد مرة حتى تتضح الفكرة الصعبة. ومع ذلك، فإن الدراسة عبر الإنترنت لها تحدياتها أيضاً. فمن دون معلم في الغرفة، يسهل أن يفقد المرء حماسه ويؤجل دروسه. ويشعر بعض المتعلمين بالعزلة لأنهم نادراً ما يتحدثون مع زملائهم. كما أن ضعف الاتصال بالإنترنت قد يجعل الحصص المباشرة محبطة. ويقترح الخبراء بعض العادات البسيطة للنجاح: حدد وقتاً ثابتاً للدراسة كل يوم، ودوّن ملاحظات قصيرة، وانضم إلى مجموعات النقاش على الإنترنت لتبقى على تواصل مع المتعلمين الآخرين. وعندما يُستخدم التعلم عبر الإنترنت بحكمة، فإنه يستطيع أن يفتح أبواباً كانت مغلقة أمام كثير من الناس في الماضي.",
    transliteration: "Not long ago, most peepl lernd nyoo skilz in a klasroom. Tooday, milyonz of lernrz stady onlayn from thayr homz, ofisiz, and eevn basiz. With a smartfon and an internet konekshn, a styoodnt in Amman kan tayk a kors oferd bay a yoonivorsity in London or Tokyo. Onlayn lerning haz sevral kleer advantijiz.",
    category: 'descriptive',
    quizzes: [
      {
        id: "q1",
        questionAr: "حسب النص، ماذا يحتاج الطالب ليلتحق بدورة عبر الإنترنت؟",
        questionEn: "According to the text, what does a student need to take an online course?",
        options: ["A university degree", "A smartphone and an internet connection", "A private teacher", "A trip to London"],
        correctAnswer: "A smartphone and an internet connection",
        explanation: "النص يذكر 'With a smartphone and an internet connection, a student in Amman can take a course' أي أن الهاتف الذكي والاتصال بالإنترنت يكفيان"
      },
      {
        id: "q2",
        questionAr: "لماذا يوصف التعلم عبر الإنترنت بأنه مرن؟",
        questionEn: "Why is online learning described as flexible?",
        options: ["Courses are always free", "Teachers are always available", "Learners can study at their own pace", "Classes are shorter"],
        correctAnswer: "Learners can study at their own pace",
        explanation: "النص يقول 'It is flexible, so learners can study at their own pace' أي أن المتعلم يدرس وفق سرعته الخاصة"
      },
      {
        id: "q3",
        questionAr: "أي مما يلي من تحديات التعلم عبر الإنترنت المذكورة في النص؟",
        questionEn: "Which of these is a challenge of online learning mentioned in the text?",
        options: ["It is easy to lose motivation", "Courses are too expensive", "Videos cannot be replayed", "There are too many classmates"],
        correctAnswer: "It is easy to lose motivation",
        explanation: "النص يذكر 'it is easy to lose motivation and postpone lessons' أي أنه يسهل فقدان الحماس وتأجيل الدروس"
      },
      {
        id: "q4",
        questionAr: "لماذا يشعر بعض المتعلمين بالعزلة؟",
        questionEn: "Why do some learners feel isolated?",
        options: ["They live far from cities", "Their teachers ignore them", "They study at night", "They rarely talk to classmates"],
        correctAnswer: "They rarely talk to classmates",
        explanation: "النص يقول 'Some learners feel isolated because they rarely talk to classmates' أي لأنهم نادراً ما يتحدثون مع زملائهم"
      },
      {
        id: "q5",
        questionAr: "أي عادة من العادات التالية لم يقترحها الخبراء؟",
        questionEn: "Which habit do the experts NOT suggest?",
        options: ["Setting a fixed study time", "Taking short notes", "Studying only at weekends", "Joining discussion groups"],
        correctAnswer: "Studying only at weekends",
        explanation: "الخبراء يقترحون 'set a fixed time for study every day, take short notes, and join online discussion groups' ولم يذكروا الدراسة في عطلة نهاية الأسبوع فقط"
      }
    ]
  },
  {
    id: "visit-to-luxor",
    titleAr: "زيارة إلى الأقصر",
    titleEn: "A Visit to Luxor",
    level: 4,
    englishText: "In February, Hana and two friends from university spent four days in Luxor, a city in southern Egypt that is often called the world's largest open-air museum. They chose winter because the weather is pleasant then; in summer, the heat can be extreme. On their first day, they explored Karnak Temple on the east bank of the Nile. Hana was amazed by the huge columns of the Great Hypostyle Hall and spent almost an hour taking photographs. In the evening, they walked along the Avenue of Sphinxes to Luxor Temple, which looks especially beautiful when it is lit up at night. The next morning, they woke up before sunrise for a hot-air balloon ride over the west bank. From the sky, they could see green fields, the river, and the desert hills. Later, they visited the Valley of the Kings, where ancient pharaohs were buried in tombs decorated with colorful paintings. On their last day, they crossed the Nile in a small boat and bought handmade souvenirs at a local market. Hana says she hopes to return one day and visit Aswan as well.",
    arabicTranslation: "في شهر فبراير، قضت هناء وصديقتان لها من الجامعة أربعة أيام في الأقصر، وهي مدينة في جنوب مصر كثيراً ما تُوصف بأنها أكبر متحف مفتوح في العالم. اخترن فصل الشتاء لأن الطقس يكون معتدلاً حينها، أما في الصيف فقد تكون الحرارة شديدة جداً. في يومهن الأول، استكشفن معبد الكرنك على الضفة الشرقية للنيل. انبهرت هناء بالأعمدة الضخمة في قاعة الأعمدة الكبرى، وقضت نحو ساعة في التقاط الصور. في المساء، مشين على طول طريق الكباش حتى معبد الأقصر، الذي يبدو جميلاً بشكل خاص حين يُضاء ليلاً. في صباح اليوم التالي، استيقظن قبل شروق الشمس لركوب منطاد الهواء الساخن فوق الضفة الغربية. ومن السماء، استطعن رؤية الحقول الخضراء والنهر وتلال الصحراء. بعد ذلك، زرن وادي الملوك، حيث دُفن الفراعنة القدماء في مقابر مزينة برسوم ملونة. في يومهن الأخير، عبرن النيل في قارب صغير واشترين تذكارات مصنوعة يدوياً من سوق محلي. تقول هناء إنها تأمل أن تعود يوماً ما وتزور أسوان أيضاً.",
    transliteration: "In Febrooary, Hana and too frendz from yoonivorsity spent for dayz in Luxor, a sity in sathern Eejipt that iz ofn kold thee worldz larjest opn-ayr myoozeeam. Thay chos wintr bekaws thee wethr iz plezant then; in samr, thee heet kan bee ekstreem. On thayr forst day, thay eksplord Karnak Templ on thee eest bank of thee Nayl. Hana waz amayzd bay thee hyooj kolamz of thee Grayt Haypostayl Hol and spent olmost an owr tayking fotografs.",
    category: 'travel',
    quizzes: [
      {
        id: "q1",
        questionAr: "لماذا اختارت هناء وصديقتاها زيارة الأقصر في الشتاء؟",
        questionEn: "Why did Hana and her friends visit Luxor in winter?",
        options: ["The weather is pleasant", "Tickets are cheaper", "The temples are less crowded", "Their university was closed"],
        correctAnswer: "The weather is pleasant",
        explanation: "النص يذكر 'They chose winter because the weather is pleasant then' أي لأن الطقس يكون معتدلاً في الشتاء"
      },
      {
        id: "q2",
        questionAr: "حسب النص، على أي ضفة من النيل يقع معبد الكرنك؟",
        questionEn: "According to the text, on which side of the Nile is Karnak Temple?",
        options: ["The west bank", "The east bank", "On an island", "In the desert"],
        correctAnswer: "The east bank",
        explanation: "النص يقول 'they explored Karnak Temple on the east bank of the Nile' أي على الضفة الشرقية"
      },
      {
        id: "q3",
        questionAr: "ماذا فعلن قبل شروق الشمس؟",
        questionEn: "What did they do before sunrise?",
        options: ["They visited Karnak Temple", "They crossed the Nile by boat", "They took a hot-air balloon ride", "They went to the market"],
        correctAnswer: "They took a hot-air balloon ride",
        explanation: "النص يذكر 'they woke up before sunrise for a hot-air balloon ride over the west bank' أي لركوب منطاد الهواء الساخن"
      },
      {
        id: "q4",
        questionAr: "ماذا يوجد في وادي الملوك حسب النص؟",
        questionEn: "According to the text, what is in the Valley of the Kings?",
        options: ["A large modern museum", "The Avenue of Sphinxes", "A local market", "Tombs decorated with colorful paintings"],
        correctAnswer: "Tombs decorated with colorful paintings",
        explanation: "النص يقول 'ancient pharaohs were buried in tombs decorated with colorful paintings' أي مقابر مزينة برسوم ملونة"
      },
      {
        id: "q5",
        questionAr: "أي مدينة تأمل هناء أن تزورها في المستقبل؟",
        questionEn: "Which city does Hana hope to visit in the future?",
        options: ["Alexandria", "Hurghada", "Aswan", "Cairo"],
        correctAnswer: "Aswan",
        explanation: "النص يذكر 'she hopes to return one day and visit Aswan as well' أي أنها تأمل زيارة أسوان"
      }
    ]
  },

  // ---------- Level 5 ----------
  {
    id: "starting-small-business",
    titleAr: "بدء مشروع صغير",
    titleEn: "Starting a Small Business",
    level: 5,
    englishText: "When Youssef lost his job at an advertising agency in Dubai, he decided to turn a weekend hobby into a business. For years, he had roasted coffee beans at home for friends, who often told him his coffee was better than anything they could buy. With modest savings and a small loan from his brother, he rented a tiny space in a busy neighborhood and opened a specialty coffee shop. The first six months were far harder than he had expected. The license took longer than planned, a supplier delivered damaged equipment, and on some days fewer than twenty customers came in. Youssef realized that making excellent coffee was only part of the job; he also had to manage cash flow, negotiate with suppliers, and market his shop. Rather than paying for expensive advertisements, he turned to social media, sharing short videos about where his beans came from and how he roasted them. Gradually, word spread. Two years later, the shop employs five people and sells roasted beans to several restaurants. His advice to new entrepreneurs is simple: start small, keep careful records, and listen closely to your customers, because their feedback is more valuable than any business plan.",
    arabicTranslation: "عندما فقد يوسف وظيفته في وكالة إعلانات في دبي، قرر أن يحوّل هواية يمارسها في عطلات نهاية الأسبوع إلى مشروع تجاري. فقد ظل لسنوات يحمّص حبوب القهوة في بيته لأصدقائه، الذين كانوا يقولون له كثيراً إن قهوته أفضل من أي قهوة يمكنهم شراؤها. وبمدخرات متواضعة وقرض صغير من أخيه، استأجر مساحة صغيرة جداً في حي مزدحم وافتتح مقهى متخصصاً. كانت الأشهر الستة الأولى أصعب بكثير مما توقع. فقد استغرق الترخيص وقتاً أطول من المخطط له، وسلّمه أحد الموردين معدات تالفة، وفي بعض الأيام دخل المقهى أقل من عشرين زبوناً. أدرك يوسف أن إعداد قهوة ممتازة ليس إلا جزءاً من العمل، إذ كان عليه أيضاً أن يدير التدفق النقدي، ويتفاوض مع الموردين، ويسوّق لمقهاه. وبدلاً من الإنفاق على إعلانات باهظة الثمن، لجأ إلى وسائل التواصل الاجتماعي، فنشر مقاطع فيديو قصيرة عن مصدر حبوبه وطريقة تحميصها. وشيئاً فشيئاً، انتشر صيت المقهى. وبعد عامين، أصبح المقهى يوظف خمسة أشخاص ويبيع البن المحمّص لعدة مطاعم. ونصيحته لرواد الأعمال الجدد بسيطة: ابدأ صغيراً، واحتفظ بسجلات دقيقة، واستمع جيداً إلى زبائنك، لأن آراءهم أثمن من أي خطة عمل.",
    transliteration: "Wen Youssef lost hiz job at an advertayzing ayjensy in Doobay, hee disayded to tern a weekend hobby intoo a bizns. For yeerz, hee had rostd kofy beenz at hom for frendz, hoo ofn told him hiz kofy waz betr than enithing thay kood bay. With modest sayvingz and a smal lon from hiz brothr, hee rentd a tayny spays in a bizy nayborhood and opend a speshalty kofy shop.",
    category: 'workplace',
    quizzes: [
      {
        id: "q1",
        questionAr: "أين كان يوسف يعمل قبل أن يبدأ مشروعه؟",
        questionEn: "Where did Youssef work before starting his business?",
        options: ["At a bank", "At a restaurant", "At an advertising agency", "At a coffee supplier"],
        correctAnswer: "At an advertising agency",
        explanation: "النص يذكر 'When Youssef lost his job at an advertising agency in Dubai' أي أنه كان يعمل في وكالة إعلانات"
      },
      {
        id: "q2",
        questionAr: "كيف موّل يوسف مقهاه؟",
        questionEn: "How did Youssef pay for his coffee shop?",
        options: ["With savings and a loan from his brother", "With a large bank loan", "With money from investors", "With a government grant"],
        correctAnswer: "With savings and a loan from his brother",
        explanation: "النص يقول 'With modest savings and a small loan from his brother, he rented a tiny space' أي بمدخراته وقرض من أخيه"
      },
      {
        id: "q3",
        questionAr: "أي مشكلة لم تُذكر في الأشهر الستة الأولى؟",
        questionEn: "Which problem is NOT mentioned in the first six months?",
        options: ["A delay with the license", "Damaged equipment", "A fire in the shop", "Very few customers on some days"],
        correctAnswer: "A fire in the shop",
        explanation: "النص يذكر تأخر الترخيص والمعدات التالفة وقلة الزبائن في 'The license took longer than planned, a supplier delivered damaged equipment, and on some days fewer than twenty customers came in' ولم يذكر حريقاً"
      },
      {
        id: "q4",
        questionAr: "كيف روّج يوسف لمقهاه؟",
        questionEn: "How did Youssef promote his shop?",
        options: ["Through expensive advertisements", "Through radio interviews", "Through free coffee on the street", "Through short videos on social media"],
        correctAnswer: "Through short videos on social media",
        explanation: "النص يقول 'he turned to social media, sharing short videos about where his beans came from' أي أنه نشر مقاطع فيديو قصيرة على وسائل التواصل الاجتماعي"
      },
      {
        id: "q5",
        questionAr: "حسب يوسف، ما الشيء الأثمن من أي خطة عمل؟",
        questionEn: "According to Youssef, what is more valuable than any business plan?",
        options: ["A large loan", "Customer feedback", "A good location", "Expensive equipment"],
        correctAnswer: "Customer feedback",
        explanation: "النص يذكر 'their feedback is more valuable than any business plan' أي أن آراء الزبائن أثمن من أي خطة عمل"
      }
    ]
  },
  {
    id: "cities-and-climate",
    titleAr: "المدن والمناخ",
    titleEn: "Cities and the Climate",
    level: 5,
    englishText: "More than half of the world's population now lives in cities, and urban areas are often where the effects of a warming climate are felt most strongly. One reason is the so-called urban heat island effect. Asphalt roads, concrete buildings, and dark rooftops absorb heat during the day and release it slowly at night, so city centers can remain several degrees warmer than the surrounding countryside. For residents of cities such as Cairo or Riyadh, this means longer periods of dangerous heat, higher electricity bills from air conditioning, and greater health risks for the elderly. Urban planners are responding in several ways. Planting trees along streets provides shade and cools the air through evaporation. Some buildings have green roofs covered with plants, while others use light-colored materials that reflect sunlight instead of absorbing it. Many of these ideas are not new: traditional Arab architecture, with its narrow shaded alleys, thick walls, courtyards, and wind towers, kept homes cool long before electricity existed. Expanding public transport is another priority, since fewer cars mean less pollution and less waste heat. Ultimately, the cities best prepared for the decades ahead may be those that combine modern technology with lessons from the past.",
    arabicTranslation: "يعيش اليوم أكثر من نصف سكان العالم في المدن، وكثيراً ما تكون المناطق الحضرية هي الأماكن التي تُحَس فيها آثار احترار المناخ بأشد صورها. ومن أسباب ذلك ما يُعرف بظاهرة الجزر الحرارية الحضرية. فالطرق الإسفلتية والمباني الخرسانية والأسطح الداكنة تمتص الحرارة خلال النهار وتطلقها ببطء في الليل، ولذلك قد تبقى مراكز المدن أدفأ بعدة درجات من الريف المحيط بها. وبالنسبة لسكان مدن مثل القاهرة أو الرياض، يعني ذلك فترات أطول من الحر الخطير، وفواتير كهرباء أعلى بسبب التكييف، ومخاطر صحية أكبر على كبار السن. ويستجيب مخططو المدن لذلك بطرق عدة. فزراعة الأشجار على جوانب الشوارع توفر الظل وتلطّف الهواء عن طريق التبخر. ولبعض المباني أسطح خضراء مغطاة بالنباتات، بينما تستخدم مبانٍ أخرى مواد فاتحة اللون تعكس أشعة الشمس بدلاً من امتصاصها. وكثير من هذه الأفكار ليس جديداً، فالعمارة العربية التقليدية، بأزقتها الضيقة المظللة وجدرانها السميكة وأفنيتها وملاقفها، حافظت على برودة البيوت قبل ظهور الكهرباء بزمن طويل. ويُعد توسيع النقل العام أولوية أخرى، لأن قلة السيارات تعني تلوثاً أقل وحرارة مهدرة أقل. وفي نهاية المطاف، قد تكون المدن الأكثر استعداداً للعقود القادمة هي تلك التي تجمع بين التكنولوجيا الحديثة ودروس الماضي.",
    transliteration: "Mor than haf of thee worldz popyoolayshn now livz in sitiz, and orbn ayreeaz ar ofn wer thee ifekts of a worming klaymt ar felt most strongly. Wan reezn iz thee so-kold orbn heet aylnd ifekt. Asfalt rodz, konkreet bildingz, and dark roofs absorb heet dooring thee day and reeleez it slowly at nayt, so sity sentrz kan remayn sevral digreez wormr than thee sarownding kantrysayd.",
    category: 'descriptive',
    quizzes: [
      {
        id: "q1",
        questionAr: "حسب النص، ما سبب ظاهرة الجزر الحرارية الحضرية؟",
        questionEn: "According to the text, what causes the urban heat island effect?",
        options: ["Too many trees in city centers", "Materials that absorb heat during the day", "Strong winds from the desert", "Rising sea levels"],
        correctAnswer: "Materials that absorb heat during the day",
        explanation: "النص يذكر 'Asphalt roads, concrete buildings, and dark rooftops absorb heat during the day and release it slowly at night' أي أن مواد البناء تمتص الحرارة نهاراً"
      },
      {
        id: "q2",
        questionAr: "من يواجه مخاطر صحية أكبر بسبب حرارة المدن؟",
        questionEn: "Who faces greater health risks from urban heat?",
        options: ["Office workers", "Tourists", "Children at school", "The elderly"],
        correctAnswer: "The elderly",
        explanation: "النص يقول 'greater health risks for the elderly' أي أن كبار السن يواجهون مخاطر صحية أكبر"
      },
      {
        id: "q3",
        questionAr: "كيف تساعد الأشجار على تبريد المدن؟",
        questionEn: "How do trees help to cool cities?",
        options: ["They block the wind", "They provide shade and cool the air through evaporation", "They lower electricity prices", "They absorb heat at night"],
        correctAnswer: "They provide shade and cool the air through evaporation",
        explanation: "النص يذكر 'Planting trees along streets provides shade and cools the air through evaporation' أي أنها توفر الظل وتلطف الهواء بالتبخر"
      },
      {
        id: "q4",
        questionAr: "أي عنصر من عناصر العمارة العربية التقليدية ذُكر في النص؟",
        questionEn: "Which feature of traditional Arab architecture is mentioned in the text?",
        options: ["Wind towers", "Glass walls", "Metal roofs", "Wide open streets"],
        correctAnswer: "Wind towers",
        explanation: "النص يذكر 'narrow shaded alleys, thick walls, courtyards, and wind towers' ومنها الملاقف أو أبراج الرياح"
      },
      {
        id: "q5",
        questionAr: "لماذا يُعد توسيع النقل العام أولوية؟",
        questionEn: "Why is expanding public transport a priority?",
        options: ["Buses are cheaper than trains", "Cities have too many roads", "Fewer cars mean less pollution and less waste heat", "Public transport creates jobs"],
        correctAnswer: "Fewer cars mean less pollution and less waste heat",
        explanation: "النص يقول 'fewer cars mean less pollution and less waste heat' أي أن قلة السيارات تعني تلوثاً وحرارة مهدرة أقل"
      }
    ]
  }
];
