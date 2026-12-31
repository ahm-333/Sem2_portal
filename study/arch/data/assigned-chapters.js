/* Assigned COA chapters. Student-visible chapter numbers are distinct from stable course lecture IDs. */
window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['3'] = {
  "id": "3",
  "chapterId": "4",
  "title": "Chapter 4 · Cache Memory",
  "courseId": "computer-architecture",
  "subtitle": "Cache Memory",
  "subtitleAr": "ذاكرة الكاش",
  "scope": "Sections 4.1–4.3 only",
  "scopeNote": "من أول 4.1 لآخر 4.3. نقف قبل Pentium 4 Cache Organization في 4.4. سلايدات الدكتور لحد 52 مرتبطة بالمقرر.",
  "pdfPath": "materials/arch/Arch_Ch04_Slides.pdf",
  "bookPath": "materials/arch/Arch_Ch04_Book.pdf",
  "bookOnly": false,
  "bookOffset": 119,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "memory-basics",
      "section": "4.1",
      "title": "Memory Characteristics and Access",
      "enTitle": "Memory Characteristics and Access",
      "titleAr": "خصائص الذاكرة وطرق الوصول",
      "openingQuestion": "الزمن اللي بنقيسه هو لحد أول قيمة، ولا الزمن قبل ما نبدأ طلب تاني؟",
      "intro": "الـCapacity بتقول عندنا كام مكان، والـWord Length طول الوحدة. وحدة النقل ممكن تبقى Word أو Block، ومش لازم تساوي أصغر وحدة ليها Address. فرّق بين النوع الفيزيائي للـMemory ومكانها وطريقة الوصول ليها.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "في المقارنة اسأل: لازم أعدّي على اللي قبل المطلوب؟ والوقت بيعتمد على مكاني الحالي؟ وميّز **access time** عن **transfer rate**.",
      "termTitle": "Memory Characteristics and Access in detail",
      "termTitleAr": "خصائص الذاكرة وطرق الوصول بالتفصيل",
      "terms": [
        {
          "term": "Sequential / direct / random access",
          "titleAr": "بالترتيب أو بالانتقال لمنطقة أو بعنوان مستقل",
          "ar": "Sequential زي الشريط: تعدّي على وحدات لحد المطلوب. Direct زي القرص: تختار منطقة بعنوان ثم توصل للعنصر جوّاها؛ الوقت ممكن يتغيّر. Random زي RAM: كل مكان عنوانه مستقل وزمن الوصول ليه لا يعتمد على مكان آخر طلب تقريبًا.",
          "en": "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time.",
          "keys": [
            "Sequential"
          ]
        },
        {
          "term": "Associative access",
          "titleAr": "ندور بالمحتوى مش بعنوان ثابت",
          "ar": "هنا معيار الاختيار جزء من المحتوى زي الـTag. المقارنة ممكن تحصل بالتوازي، وده مختلف عن معنى Random Access بالعنوان. هنستخدم الفكرة دي في الـFully Associative Cache.",
          "en": "Associative access selects an item by matching its contents rather than by a unique location address.",
          "keys": []
        },
        {
          "term": "Access time, cycle time and transfer rate",
          "titleAr": "وقت الوصول، دورة الذاكرة، ومعدل النقل",
          "ar": "Access time من بدء الطلب لظهور البيانات أو إتمام الكتابة. Cycle time ممكن يشمل وقت استعادة قبل ما نبدأ عملية تانية، فمش لازم يساوي Access time. Transfer rate كمية البيانات اللي توصل في وحدة الزمن.",
          "en": "Access time is the delay for an operation; cycle time includes any recovery interval; transfer rate is data per unit time.",
          "keys": []
        },
        {
          "term": "Location and physical characteristics",
          "titleAr": "مكان التخزين وطبيعته",
          "ar": "الـRegisters والـCache والـMain Memory مستويات داخلية؛ Disk وTape تخزين خارجي. الـVolatile بيفقد المحتوى من غير كهربا، والـNonvolatile يفضّل محتفظ بيه. اختار الخاصية اللي السؤال طالبها، مش اسم تكنولوجيا وخلاص.",
          "en": "Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: في المقارنة اسأل: لازم أعدّي على اللي قبل المطلوب؟ والوقت بيعتمد على مكاني الحالي؟ وميّز **access time** عن **transfer rate**.",
      "deeper": [
        {
          "label": "Original source · 120–124",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            1
          ]
        }
      ],
      "practice": [
        "c4-dr-1",
        "c4-pr-1",
        "bank-mid-2026-q6",
        "bank-final-dec-2025-q4-a-iv"
      ],
      "memory": [
        {
          "label": "Sequential / direct / random access",
          "titleAr": "بالترتيب أو بالانتقال لمنطقة أو بعنوان مستقل",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Sequential زي الشريط: تعدّي على وحدات لحد المطلوب. Direct زي القرص: تختار منطقة بعنوان ثم توصل للعنصر جوّاها؛ الوقت ممكن يتغيّر. Random زي RAM: كل مكان عنوانه مستقل وزمن الوصول ليه لا يعتمد على مكان آخر طلب تقريبًا.",
          "cues": [
            "Sequential / direct / random access"
          ],
          "answer": "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time."
        },
        {
          "label": "Associative access",
          "titleAr": "ندور بالمحتوى مش بعنوان ثابت",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: هنا معيار الاختيار جزء من المحتوى زي الـTag. المقارنة ممكن تحصل بالتوازي، وده مختلف عن معنى Random Access بالعنوان. هنستخدم الفكرة دي في الـFully Associative Cache.",
          "cues": [
            "Associative access"
          ],
          "answer": "Associative access selects an item by matching its contents rather than by a unique location address."
        },
        {
          "label": "Access time, cycle time and transfer rate",
          "titleAr": "وقت الوصول، دورة الذاكرة، ومعدل النقل",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Access time من بدء الطلب لظهور البيانات أو إتمام الكتابة. Cycle time ممكن يشمل وقت استعادة قبل ما نبدأ عملية تانية، فمش لازم يساوي Access time. Transfer rate كمية البيانات اللي توصل في وحدة الزمن.",
          "cues": [
            "Access time, cycle time and transfer rate"
          ],
          "answer": "Access time is the delay for an operation; cycle time includes any recovery interval; transfer rate is data per unit time."
        },
        {
          "label": "Location and physical characteristics",
          "titleAr": "مكان التخزين وطبيعته",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـRegisters والـCache والـMain Memory مستويات داخلية؛ Disk وTape تخزين خارجي. الـVolatile بيفقد المحتوى من غير كهربا، والـNonvolatile يفضّل محتفظ بيه. اختار الخاصية اللي السؤال طالبها، مش اسم تكنولوجيا وخلاص.",
          "cues": [
            "Location and physical characteristics"
          ],
          "answer": "Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system."
        }
      ],
      "examFocus": "الزمن اللي بنقيسه هو لحد أول قيمة، ولا الزمن قبل ما نبدأ طلب تاني؟",
      "examTip": "في المقارنة اسأل: لازم أعدّي على اللي قبل المطلوب؟ والوقت بيعتمد على مكاني الحالي؟ وميّز **access time** عن **transfer rate**.",
      "walk": {
        "ref": "c4-pr-1",
        "cue": "",
        "reason": "Rate كمية مقسومة على زمن، مش فترة بين حدثين.",
        "contrast": "Location and physical characteristics — explain its role.",
        "tip": "الـRegisters والـCache والـMain Memory مستويات داخلية؛ Disk وTape تخزين خارجي. الـVolatile بيفقد المحتوى من غير كهربا، والـNonvolatile يفضّل محتفظ بيه. اختار الخاصية اللي السؤال طالبها، مش اسم تكنولوجيا وخلاص.",
        "contrastResult": "Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system."
      },
      "pastRefs": [
        "mid-2026-q6",
        "final-dec-2025-q4-a-iv"
      ]
    },
    {
      "id": "cache-locality",
      "section": "4.1–4.2",
      "title": "Hierarchy, Locality and Cache Reads",
      "enTitle": "Hierarchy, Locality and Cache Reads",
      "titleAr": "مستويات الذاكرة وليه الكاش بينفع",
      "openingQuestion": "ليه Cache صغيرة ممكن تخدم طلبات كتير؟",
      "intro": "البرنامج مش بيزور كل العناوين بنفس التوزيع. في فترة قصيرة بيشتغل غالبًا على مجموعة محدودة من الأوامر والبيانات؛ المجموعة ممكن تتغيّر مع تقدم التنفيذ.",
      "bridge": "بعد مقاييس الزمن والسعة، نقدر نسأل ليه نختار أكتر من مستوى بدل Memory واحدة.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "Temporal يعني نفس المكان قريب في الزمن. Spatial يعني أماكن قريبة من بعض في العنوان.",
      "termTitle": "Hierarchy, Locality and Cache Reads in detail",
      "termTitleAr": "مستويات الذاكرة وليه الكاش بينفع بالتفصيل",
      "terms": [
        {
          "term": "The memory hierarchy",
          "titleAr": "المقايضة بين السرعة والسعة والتكلفة",
          "ar": "قريب من الـCPU غالبًا السعة أقل، زمن الوصول أقصر، والتكلفة لكل Bit أعلى. وإنت نازل للمستويات الأكبر غالبًا العكس. المقصود تكلفة الـBit مش تمن الجهاز كله.",
          "en": "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit.",
          "keys": []
        },
        {
          "term": "Temporal and spatial locality",
          "titleAr": "نفس القيمة قريب، ولا قيم جنب بعض؟",
          "ar": "الرجوع لأمر في Loop قريب مثال Temporal. المرور على عناصر Array متجاورة مثال Spatial. الاحتفاظ ببلوك استخدمناه يستغل الأولى، وجلب كلمات مجاورة مع Word المطلوبة يستغل التانية.",
          "en": "Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations.",
          "keys": []
        },
        {
          "term": "A cache hit and a miss",
          "titleAr": "لقينا نسخة صالحة ولا محتاجين بلوك؟",
          "ar": "الـCPU يطلب عنوان. نختار المرشحين، نراجع Valid Bit ونقارن الـTag. لو فيه Hit ناخد الـWord بالـOffset. في Miss نجيب Block من Main Memory، نحطّه في Line مناسبة، وبعدين نكمّل الطلب. Valid صفر معناه ما ينفعش نثق بالـTag حتى لو البتات متطابقة.",
          "en": "A hit requires a valid matching tag. On a miss, fetch the block, fill a cache line and supply the requested word.",
          "keys": []
        },
        {
          "term": "Words and blocks",
          "titleAr": "النقلة من المعالج غير ملء الكاش",
          "ar": "بين CPU وCache الشكل بيتعامل مع طلب Word. بين Cache وMain Memory بيتنقل Block كامل، وده يفسّر ليه الطلبات اللي بعدها ممكن تعمل Hits. مش كل Miss معناها مسح الكاش كلها.",
          "en": "The CPU requests a word; main memory and cache typically exchange an entire block.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: Temporal يعني نفس المكان قريب في الزمن. Spatial يعني أماكن قريبة من بعض في العنوان.",
      "deeper": [
        {
          "label": "Original source · 124–131",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            2
          ]
        }
      ],
      "practice": [
        "c4-dr-2",
        "c4-dr-3",
        "c4-dr-8",
        "c4-pr-2",
        "bank-final-dec-2025-q1-11"
      ],
      "memory": [
        {
          "label": "The memory hierarchy",
          "titleAr": "المقايضة بين السرعة والسعة والتكلفة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: قريب من الـCPU غالبًا السعة أقل، زمن الوصول أقصر، والتكلفة لكل Bit أعلى. وإنت نازل للمستويات الأكبر غالبًا العكس. المقصود تكلفة الـBit مش تمن الجهاز كله.",
          "cues": [
            "The memory hierarchy"
          ],
          "answer": "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit."
        },
        {
          "label": "Temporal and spatial locality",
          "titleAr": "نفس القيمة قريب، ولا قيم جنب بعض؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الرجوع لأمر في Loop قريب مثال Temporal. المرور على عناصر Array متجاورة مثال Spatial. الاحتفاظ ببلوك استخدمناه يستغل الأولى، وجلب كلمات مجاورة مع Word المطلوبة يستغل التانية.",
          "cues": [
            "Temporal and spatial locality"
          ],
          "answer": "Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations."
        },
        {
          "label": "A cache hit and a miss",
          "titleAr": "لقينا نسخة صالحة ولا محتاجين بلوك؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـCPU يطلب عنوان. نختار المرشحين، نراجع Valid Bit ونقارن الـTag. لو فيه Hit ناخد الـWord بالـOffset. في Miss نجيب Block من Main Memory، نحطّه في Line مناسبة، وبعدين نكمّل الطلب. Valid صفر معناه ما ينفعش نثق بالـTag حتى لو البتات متطابقة.",
          "cues": [
            "A cache hit and a miss"
          ],
          "answer": "A hit requires a valid matching tag. On a miss, fetch the block, fill a cache line and supply the requested word."
        },
        {
          "label": "Words and blocks",
          "titleAr": "النقلة من المعالج غير ملء الكاش",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: بين CPU وCache الشكل بيتعامل مع طلب Word. بين Cache وMain Memory بيتنقل Block كامل، وده يفسّر ليه الطلبات اللي بعدها ممكن تعمل Hits. مش كل Miss معناها مسح الكاش كلها.",
          "cues": [
            "Words and blocks"
          ],
          "answer": "The CPU requests a word; main memory and cache typically exchange an entire block."
        }
      ],
      "examFocus": "ليه Cache صغيرة ممكن تخدم طلبات كتير؟",
      "examTip": "Temporal يعني نفس المكان قريب في الزمن. Spatial يعني أماكن قريبة من بعض في العنوان.",
      "walk": {
        "ref": "c4-pr-2",
        "cue": "",
        "reason": "العناوين قريبة من بعض، مش شرط نعيد نفس العنوان.",
        "contrast": "Words and blocks — explain its role.",
        "tip": "بين CPU وCache الشكل بيتعامل مع طلب Word. بين Cache وMain Memory بيتنقل Block كامل، وده يفسّر ليه الطلبات اللي بعدها ممكن تعمل Hits. مش كل Miss معناها مسح الكاش كلها.",
        "contrastResult": "The CPU requests a word; main memory and cache typically exchange an entire block."
      },
      "leadFigure": "4.5",
      "pastRefs": [
        "final-dec-2025-q1-11"
      ]
    },
    {
      "id": "cache-mapping",
      "section": "4.3",
      "title": "Mapping and Address Fields",
      "enTitle": "Mapping and Address Fields",
      "titleAr": "طرق وضع البلوكات وتقسيم العنوان",
      "openingQuestion": "لو عرفت عنوان البلوك، الكاش هتدوّر عليه فين؟",
      "intro": "الـBlock جزء من Main Memory، والـLine مكان في الـCache يشيله. الـOffset يختار عنصر جوّه البلوك؛ الـIndex يضيّق الأماكن اللي هندور فيها؛ والـTag يثبت أن اللي لقيناه هو البلوك المطلوب.",
      "bridge": "شفنا إن الـHit محتاج مطابقة Tag؛ عدد الـTags اللي بنقارنها بيتحدد بطريقة الـMapping.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "Direct: مكان واحد. Fully associative: أي Line. Set-associative: أي Line جوّه Set واحدة.",
      "termTitle": "Mapping and Address Fields in detail",
      "termTitleAr": "طرق وضع البلوكات وتقسيم العنوان بالتفصيل",
      "terms": [
        {
          "term": "Direct mapping",
          "titleAr": "لكل بلوك خط واحد مسموح",
          "ar": "رقم الـLine هو باقي قسمة رقم البلوك على عدد الـLines. كذا Block ممكن يتنافسوا على نفس الـLine حتى لو باقي الكاش فاضي. العنوان Tag ثم Line Index ثم Word/Byte Offset. المقارنة بسيطة لكن Conflict Misses ممكن تكتر.",
          "en": "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset.",
          "keys": [
            "Direct mapping"
          ]
        },
        {
          "term": "Fully associative mapping",
          "titleAr": "أي بلوك ينفع في أي خط",
          "ar": "مفيش Line Index في العنوان لأن مفيش خانة ثابتة. نطابق Tag البلوك مع الـTags المؤهلة، والـOffset ما بيتغيّرش. الميزة مرونة المكان، والتكلفة مقارنات أكتر وسياسة لاختيار ضحية عند الامتلاء.",
          "en": "Fully associative mapping permits any line. Fields: block tag and offset.",
          "keys": [
            "Fully associative mapping permits any line. Fields"
          ]
        },
        {
          "term": "Set-associative mapping",
          "titleAr": "نختار مجموعة وبعدين خط جوّاها",
          "ar": "في k-way كل Set فيها k Lines. عدد المجموعات هو عدد الخطوط مقسوم على عدد الطرق. رقم البلوك يحدد Set واحدة؛ نقارن بالـTags داخلها بس. حقول العنوان Tag ثم Set Index ثم Offset.",
          "en": "Set = block number modulo number of sets. A block can occupy any way of that set. Fields: tag, set, offset.",
          "keys": [
            "Set = block number modulo number of sets. A block can occupy any way of that set. Fields"
          ]
        },
        {
          "term": "Address and cache size",
          "titleAr": "العنوان الظاهري والفعلي وحجم الكاش",
          "ar": "Virtual Cache تتعامل مع العنوان الظاهري قبل الترجمة، Physical Cache تستخدم العنوان الفعلي بعدها. كبر الحجم ممكن يقلّل Misses، لكن مش بلا حدود: المقارنة والربط لمساحة أكبر ممكن يزودوا زمن الـHit. Victim Cache صغيرة تحتفظ ببلوكات اتشالت قريب لتخفيف تعارض الـDirect Cache.",
          "en": "A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: Direct: مكان واحد. Fully associative: أي Line. Set-associative: أي Line جوّه Set واحدة.",
      "deeper": [
        {
          "label": "Original source · 131–145",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            3
          ]
        }
      ],
      "practice": [
        "c4-dr-4",
        "c4-dr-5",
        "c4-dr-6",
        "c4-dr-7",
        "c4-pr-3",
        "bank-mid-2026-q13",
        "bank-final-dec-2025-q1-10",
        "bank-final-dec-2025-q3-b"
      ],
      "memory": [
        {
          "label": "Direct mapping",
          "titleAr": "لكل بلوك خط واحد مسموح",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: رقم الـLine هو باقي قسمة رقم البلوك على عدد الـLines. كذا Block ممكن يتنافسوا على نفس الـLine حتى لو باقي الكاش فاضي. العنوان Tag ثم Line Index ثم Word/Byte Offset. المقارنة بسيطة لكن Conflict Misses ممكن تكتر.",
          "cues": [
            "Direct mapping"
          ],
          "answer": "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset."
        },
        {
          "label": "Fully associative mapping",
          "titleAr": "أي بلوك ينفع في أي خط",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: مفيش Line Index في العنوان لأن مفيش خانة ثابتة. نطابق Tag البلوك مع الـTags المؤهلة، والـOffset ما بيتغيّرش. الميزة مرونة المكان، والتكلفة مقارنات أكتر وسياسة لاختيار ضحية عند الامتلاء.",
          "cues": [
            "Fully associative mapping"
          ],
          "answer": "Fully associative mapping permits any line. Fields: block tag and offset."
        },
        {
          "label": "Set-associative mapping",
          "titleAr": "نختار مجموعة وبعدين خط جوّاها",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في k-way كل Set فيها k Lines. عدد المجموعات هو عدد الخطوط مقسوم على عدد الطرق. رقم البلوك يحدد Set واحدة؛ نقارن بالـTags داخلها بس. حقول العنوان Tag ثم Set Index ثم Offset.",
          "cues": [
            "Set-associative mapping"
          ],
          "answer": "Set = block number modulo number of sets. A block can occupy any way of that set. Fields: tag, set, offset."
        },
        {
          "label": "Address and cache size",
          "titleAr": "العنوان الظاهري والفعلي وحجم الكاش",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Virtual Cache تتعامل مع العنوان الظاهري قبل الترجمة، Physical Cache تستخدم العنوان الفعلي بعدها. كبر الحجم ممكن يقلّل Misses، لكن مش بلا حدود: المقارنة والربط لمساحة أكبر ممكن يزودوا زمن الـHit. Victim Cache صغيرة تحتفظ ببلوكات اتشالت قريب لتخفيف تعارض الـDirect Cache.",
          "cues": [
            "Address and cache size"
          ],
          "answer": "A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks."
        }
      ],
      "examFocus": "لو عرفت عنوان البلوك، الكاش هتدوّر عليه فين؟",
      "examTip": "Direct: مكان واحد. Fully associative: أي Line. Set-associative: أي Line جوّه Set واحدة.",
      "walk": {
        "ref": "c4-pr-3",
        "cue": "",
        "reason": "اقسم رقم البلوك على 64 وخد الباقي: 963 ناقص 960 يساوي 3.",
        "contrast": "Address and cache size — explain its role.",
        "tip": "Virtual Cache تتعامل مع العنوان الظاهري قبل الترجمة، Physical Cache تستخدم العنوان الفعلي بعدها. كبر الحجم ممكن يقلّل Misses، لكن مش بلا حدود: المقارنة والربط لمساحة أكبر ممكن يزودوا زمن الـHit. Victim Cache صغيرة تحتفظ ببلوكات اتشالت قريب لتخفيف تعارض الـDirect Cache.",
        "contrastResult": "A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks."
      },
      "leadFigure": "4.8",
      "pastRefs": [
        "mid-2026-q13",
        "final-dec-2025-q1-10",
        "final-dec-2025-q3-b"
      ]
    },
    {
      "id": "cache-policies",
      "section": "4.3",
      "title": "Replacement, Writes and Cache Levels",
      "enTitle": "Replacement, Writes and Cache Levels",
      "titleAr": "اختيار الضحية والكتابة ومستويات الكاش",
      "openingQuestion": "لو الـSet مليانة، مين يمشي؟ ولو عدّلنا كلمة، إمتى الـMemory تعرف؟",
      "intro": "الاختيار الأول عن المكان، والتاني عن اتساق نسخ القيمة. الاتنين بيتقابلوا لو البلوك المرشّح للخروج اتعدّل.",
      "bridge": "بعد ما الـMapping يحدد الأماكن المسموحة، الـReplacement تختار منها؛ مش من كل الكاش في كل مرة.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "LRU عن آخر وقت استخدام؛ LFU عن عدد مرات الاستخدام؛ Dirty معناه النسخة اتعدلت.",
      "termTitle": "Replacement, Writes and Cache Levels in detail",
      "termTitleAr": "اختيار الضحية والكتابة ومستويات الكاش بالتفصيل",
      "terms": [
        {
          "term": "LRU, FIFO, LFU and random",
          "titleAr": "هنستبدل أنهي بلوك؟",
          "ar": "LRU يخرج الأبعد في آخر استخدام؛ FIFO يخرج الأقدم دخولًا حتى لو استخدم دلوقتي؛ LFU يخرج الأقل عدد مراجع؛ Random يختار من المرشحين. في Direct Mapping مفيش اختيار ضحية تانية.",
          "en": "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly.",
          "keys": [
            "LRU"
          ]
        },
        {
          "term": "Write-through and write-back",
          "titleAr": "نكتب في النسختين فورًا ولا نأجّل؟",
          "ar": "Write-through يحدّث Cache وMemory مع كل كتابة فحالة الذاكرة أبسط، لكن حركة الـBus أعلى. Write-back يعدّل الكاش ويعلّم Dirty؛ عند استبدال البلوك المتعدل يرجّعه للـMemory. مع DMA أو كذا معالج لازم نراعي إن طرف تاني ممكن يشوف نسخة قديمة.",
          "en": "Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required.",
          "keys": []
        },
        {
          "term": "Line size and number of caches",
          "titleAr": "بلوك أكبر ومستوى تاني مش دايمًا أحسن",
          "ar": "خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة.",
          "en": "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: LRU عن آخر وقت استخدام؛ LFU عن عدد مرات الاستخدام؛ Dirty معناه النسخة اتعدلت.",
      "deeper": [
        {
          "label": "Original source · 144–149",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            4
          ]
        }
      ],
      "practice": [
        "c4-pr-4",
        "bank-final-dec-2025-q1-14",
        "check-4-cache-policies"
      ],
      "memory": [
        {
          "label": "LRU, FIFO, LFU and random",
          "titleAr": "هنستبدل أنهي بلوك؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: LRU يخرج الأبعد في آخر استخدام؛ FIFO يخرج الأقدم دخولًا حتى لو استخدم دلوقتي؛ LFU يخرج الأقل عدد مراجع؛ Random يختار من المرشحين. في Direct Mapping مفيش اختيار ضحية تانية.",
          "cues": [
            "LRU, FIFO, LFU and random"
          ],
          "answer": "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly."
        },
        {
          "label": "Write-through and write-back",
          "titleAr": "نكتب في النسختين فورًا ولا نأجّل؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Write-through يحدّث Cache وMemory مع كل كتابة فحالة الذاكرة أبسط، لكن حركة الـBus أعلى. Write-back يعدّل الكاش ويعلّم Dirty؛ عند استبدال البلوك المتعدل يرجّعه للـMemory. مع DMA أو كذا معالج لازم نراعي إن طرف تاني ممكن يشوف نسخة قديمة.",
          "cues": [
            "Write-through and write-back"
          ],
          "answer": "Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required."
        },
        {
          "label": "Line size and number of caches",
          "titleAr": "بلوك أكبر ومستوى تاني مش دايمًا أحسن",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة.",
          "cues": [
            "Line size and number of caches"
          ],
          "answer": "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data."
        }
      ],
      "examFocus": "لو الـSet مليانة، مين يمشي؟ ولو عدّلنا كلمة، إمتى الـMemory تعرف؟",
      "examTip": "LRU عن آخر وقت استخدام؛ LFU عن عدد مرات الاستخدام؛ Dirty معناه النسخة اتعدلت.",
      "walk": {
        "ref": "c4-pr-4",
        "cue": "",
        "reason": "Dirty معناها النسخة اتعدّلت؛ في Write-back نأجل الكتابة لحد الحاجة.",
        "contrast": "Line size and number of caches — explain its role.",
        "tip": "خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة.",
        "contrastResult": "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data."
      },
      "pastRefs": [
        "final-dec-2025-q1-14"
      ]
    },
    {
      "id": "cache-workshop",
      "section": "4.3",
      "title": "Worked Cache Problems",
      "enTitle": "Worked Cache Problems",
      "titleAr": "مسائل الكاش من السلايدات والفاينل",
      "openingQuestion": "أبدأ من الـAddress ولا من حجم البلوك؟",
      "intro": "ابدأ بوحدة العنونة، ثم البلوك، ثم عدد الـLines والـSets، وبعدها قسّم العنوان. لو ماحددتش Byte-addressed ولا Word-addressed هتطلع Offset غلط.",
      "bridge": "الـMapping يحدد وجود الـIndex وحجمه، لكن حجم البلوك هو اللي يحدد الـOffset.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "راجِع إن عدد Tag وIndex وOffset يرجع لطول العنوان الأصلي.",
      "termTitle": "Worked Cache Problems in detail",
      "termTitleAr": "مسائل الكاش من السلايدات والفاينل بالتفصيل",
      "terms": [
        {
          "term": "Address-field recipe",
          "titleAr": "وصفة تقسيم العنوان",
          "ar": "لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag.",
          "en": "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits.",
          "keys": [
            "Offset"
          ]
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: راجِع إن عدد Tag وIndex وOffset يرجع لطول العنوان الأصلي.",
      "deeper": [
        {
          "label": "Original source · 135–144",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            5
          ]
        }
      ],
      "practice": [
        "c4-pr-5",
        "bank-final-dec-2025-q4-b-1",
        "bank-final-dec-2025-q4-b-2",
        "bank-final-dec-2025-q4-b-3"
      ],
      "memory": [
        {
          "label": "Address-field recipe",
          "titleAr": "وصفة تقسيم العنوان",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag.",
          "cues": [
            "Address-field recipe"
          ],
          "answer": "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits."
        }
      ],
      "examFocus": "أبدأ من الـAddress ولا من حجم البلوك؟",
      "examTip": "راجِع إن عدد Tag وIndex وOffset يرجع لطول العنوان الأصلي.",
      "walk": {
        "ref": "c4-pr-5",
        "cue": "",
        "reason": "مفيش Set Index نختاره؛ البحث بيتم بين كل الخطوط المؤهلة.",
        "contrast": "Address-field recipe — explain its role.",
        "tip": "لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag.",
        "contrastResult": "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits."
      },
      "cases": [
        {
          "id": "cache-tiny",
          "title": "Slide 15 · Direct cache",
          "titleAr": "الحل من المعطيات للحقول",
          "source": "Supplied Chapter 4 slides",
          "link": null,
          "given": "16 B memory; 4 B cache; one byte per line.",
          "question": "Map address 4.",
          "read": "اكتب الوحدات جنب كل قيمة. الحجم بالـBytes مش هو عدد Bits في عنوانه. ترتيب الثلاثيات هنا Tag / Index / Offset.",
          "steps": [
            {
              "label": "1 · Address width",
              "titleAr": "نبدأ من سعة الذاكرة",
              "en": "16 byte locations need four address bits.",
              "ar": "من 0 لحد 15 يبقى 16 عنوان. أصغر وحدة معنونة Byte."
            },
            {
              "label": "2 · Index and offset",
              "titleAr": "نحدد الجزء اللي يختار الخط",
              "en": "Four one-byte lines need two index bits and zero byte-offset bits.",
              "ar": "الخط بيشيل Byte واحدة، فمفيش اختيار داخلي للـByte. فاضل خانتين من الأربعة للـTag."
            },
            {
              "label": "3 · Example address",
              "titleAr": "نحط عنوان 4 في مكانه",
              "en": "Address 4 = 0100₂ → tag 01, line 00.",
              "ar": "العنوان 0 برضه يستخدم Line 0، بس Tag بتاعه 00. الـIndex لوحده ما يثبتش إن البيانات المطلوبة موجودة."
            }
          ],
          "tables": [],
          "check": "Address 0 and address 4 share line 0 but have different tags."
        },
        {
          "id": "cache-ways",
          "title": "Slides 17–20 · Three mappings",
          "titleAr": "الحل من المعطيات للحقول",
          "source": "Supplied Chapter 4 slides",
          "link": null,
          "given": "32-bit byte addresses; 32 KiB cache; 64-byte line.",
          "question": "Compare tag/index/offset.",
          "read": "اكتب الوحدات جنب كل قيمة. الحجم بالـBytes مش هو عدد Bits في عنوانه. ترتيب الثلاثيات هنا Tag / Index / Offset.",
          "steps": [
            {
              "label": "1 · Block and lines",
              "titleAr": "كام خط وكام إزاحة؟",
              "en": "64-byte blocks need six offset bits; 32 KiB holds 512 lines.",
              "ar": "احسب 32768 Byte على 64. العدد 512 هو عدد الخطوط، مش عدد الـIndex Bits."
            },
            {
              "label": "2 · Direct placement",
              "titleAr": "كل بلوك له خط واحد",
              "en": "512 lines → 9 index bits. Tag = 32 − 9 − 6 = 17 bits.",
              "ar": "الـDirect لازم يحدد Line بعينها قبل المقارنة. في مثال Modulo المصغّر المنفصل، 963 modulo 64 يساوي 3."
            },
            {
              "label": "3 · Four-way placement",
              "titleAr": "نجمع كل أربع خطوط في Set",
              "en": "512 lines / 4 = 128 sets → 7 set bits; tag = 19 bits.",
              "ar": "مفيش Way Bits في العنوان؛ الـTags داخل المجموعة هي اللي تحدد إذا فيه Hit وفي أنهي Way."
            },
            {
              "label": "4 · Fully associative",
              "titleAr": "مفيش Set Index",
              "en": "Address split: tag 26, index 0, offset 6.",
              "ar": "الـ32 Address Bits لسه زي ما هم؛ اللي اتشال من الـIndex بقى جزء من الـTag."
            }
          ],
          "tables": [],
          "check": "Fully associative: 26/0/6. Block 963 maps to line 3 with 64 lines in the separate modulo example."
        },
        {
          "id": "cache-i7",
          "title": "Slide 21 · 64-bit address",
          "titleAr": "الحل من المعطيات للحقول",
          "source": "Supplied Chapter 4 slides",
          "link": null,
          "given": "64-bit byte addresses; 8 MiB cache; 64-byte lines.",
          "question": "Find tag, index and offset.",
          "read": "اكتب الوحدات جنب كل قيمة. الحجم بالـBytes مش هو عدد Bits في عنوانه. ترتيب الثلاثيات هنا Tag / Index / Offset.",
          "steps": [
            {
              "label": "1 · Geometry",
              "titleAr": "نعرف عدد الخطوط",
              "en": "8 MiB / 64 B = 131,072 lines. Offset = 6 bits.",
              "ar": "حوّل الـMiB لـBytes عشان البسط والمقام يبقوا بنفس الوحدة."
            },
            {
              "label": "2 · Direct",
              "titleAr": "نستخدم كل الخطوط كاختيارات للفهرس",
              "en": "17 index bits; 64 − 17 − 6 = 41 tag bits.",
              "ar": "طول العنوان مدّيهولك 64 bits؛ ما تستنتجوش من حجم الكاش."
            },
            {
              "label": "3 · Eight-way",
              "titleAr": "نعدّ المجموعات مش الخطوط",
              "en": "16,384 sets need 14 bits; the tag is 44 bits.",
              "ar": "تقسيم الخطوط على 8 قلّل عدد الـIndex Bits بثلاثة."
            },
            {
              "label": "4 · Fully associative",
              "titleAr": "كل الأماكن مرشّحة",
              "en": "Tag/index/offset = 58/0/6.",
              "ar": "قارن التلات حالات؛ الـOffset ثابت لأننا ما غيّرناش حجم البلوك."
            }
          ],
          "tables": [],
          "check": "Fully associative: 58/0/6."
        },
        {
          "id": "cache-64k",
          "title": "Slide 21 · 64 KiB cache",
          "titleAr": "الحل من المعطيات للحقول",
          "source": "Supplied Chapter 4 slides",
          "link": null,
          "given": "4 GiB byte-addressable memory; 64 KiB cache; 64-byte lines.",
          "question": "Find fields for direct, four-way and fully associative.",
          "read": "اكتب الوحدات جنب كل قيمة. الحجم بالـBytes مش هو عدد Bits في عنوانه. ترتيب الثلاثيات هنا Tag / Index / Offset.",
          "steps": [
            {
              "label": "1 · Convert units",
              "titleAr": "نجهّز شكل الذاكرة",
              "en": "4 GiB → 32 address bits; 64 KiB / 64 B = 1024 lines; offset = 6.",
              "ar": "السعة الأولى تخص الـMain Memory، والتانية تخص الكاش. ما تبدّلهمش."
            },
            {
              "label": "2 · Direct",
              "titleAr": "نختار من 1024 خط",
              "en": "Tag/index/offset = 16/10/6.",
              "ar": "10 bits تكفي 1024 Line، فاضل من الـ32 ستاشر للـTag."
            },
            {
              "label": "3 · Four-way",
              "titleAr": "نقسم الخطوط على أربعة",
              "en": "256 sets → eight set bits; tag/index/offset = 18/8/6.",
              "ar": "لو السؤال طلب أربع Ways يبقى 256 Set. السلايد بيذكر حالة Two-way كمان؛ دي مختلفة: 512 Set و17/9/6."
            },
            {
              "label": "4 · Fully associative",
              "titleAr": "نراجع آخر حالة",
              "en": "Tag/index/offset = 26/0/6.",
              "ar": "مفيش اختيار Set، فكل بتات رقم البلوك تبقى Tag."
            }
          ],
          "tables": [],
          "check": "Fully associative: 26/0/6. If the associativity is two-way instead, the split is 17/9/6."
        },
        {
          "id": "cache-final",
          "title": "Final · 31 Dec 2025 · Q4.b",
          "titleAr": "الحل من المعطيات للحقول",
          "source": "Past paper",
          "link": null,
          "given": "8192 B main memory; 512 main-memory blocks; 1024 B cache.",
          "question": "Find block size, cache lines and direct-mapped tag length.",
          "read": "اكتب الوحدات جنب كل قيمة. الحجم بالـBytes مش هو عدد Bits في عنوانه. ترتيب الثلاثيات هنا Tag / Index / Offset.",
          "steps": [
            {
              "label": "1 · Main memory",
              "titleAr": "حجم البلوك",
              "en": "8192 B / 512 blocks = 16 B per block.",
              "ar": "قسّم سعة الـMain Memory على عدد بلوكات الـMain Memory. الـCache لسه ما استخدمناش حجمها."
            },
            {
              "label": "2 · Cache",
              "titleAr": "عدد الخطوط",
              "en": "1024 B / 16 B = 64 cache lines.",
              "ar": "كل Line فيها مساحة Data لبلوك واحد؛ ما نطرحش تكلفة الـTag من السعة المعطاة للبيانات."
            },
            {
              "label": "3 · Address fields",
              "titleAr": "العنوان بيتوزع إزاي؟",
              "en": "8192 byte addresses → 13 bits; 16 bytes → 4 offset bits; 64 lines → 6 index bits.",
              "ar": "اهتم بالسؤال عن Bits: مش 16 بت للـOffset لمجرد إن البلوك 16 Bytes."
            },
            {
              "label": "4 · Tag check",
              "titleAr": "الإجابة النهائية ومراجعتها",
              "en": "Tag = 13 − 6 − 4 = 3 bits. Equivalent check: 512 blocks / 64 lines = 8 competing blocks per line.",
              "ar": "تمان بلوكات ممكن ييجوا على نفس الـLine و3 Bits تميّز بينهم. دي مراجعة مستقلة لنفس الإجابة."
            }
          ],
          "tables": [],
          "check": "Address width = 13 bits. Tag = 13 − 6 − 4 = 3 bits."
        }
      ],
      "pastRefs": [
        "final-dec-2025-q4-b-1",
        "final-dec-2025-q4-b-2",
        "final-dec-2025-q4-b-3"
      ]
    }
  ],
  "slides": [
    {
      "num": 1,
      "sourcePage": 1,
      "sourceEnd": 9,
      "nbPages": [
        1,
        2,
        3,
        4,
        5
      ],
      "topicId": "memory-basics",
      "title": "Memory Characteristics and Access",
      "points": [
        {
          "term": "Memory Characteristics and Access",
          "desc": "الـCapacity بتقول عندنا كام مكان، والـWord Length طول الوحدة. وحدة النقل ممكن تبقى Word أو Block، ومش لازم تساوي أصغر وحدة ليها Address. فرّق بين النوع الفيزيائي للـMemory ومكانها وطريقة الوصول ليها."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time.",
            "ar": "Sequential زي الشريط: تعدّي على وحدات لحد المطلوب. Direct زي القرص: تختار منطقة بعنوان ثم توصل للعنصر جوّاها؛ الوقت ممكن يتغيّر. Random زي RAM: كل مكان عنوانه مستقل وزمن الوصول ليه لا يعتمد على مكان آخر طلب تقريبًا."
          },
          {
            "en": "Associative access selects an item by matching its contents rather than by a unique location address.",
            "ar": "هنا معيار الاختيار جزء من المحتوى زي الـTag. المقارنة ممكن تحصل بالتوازي، وده مختلف عن معنى Random Access بالعنوان. هنستخدم الفكرة دي في الـFully Associative Cache."
          }
        ]
      }
    },
    {
      "num": 2,
      "sourcePage": 10,
      "sourceEnd": 14,
      "nbPages": [
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      "topicId": "cache-locality",
      "title": "Hierarchy, Locality and Cache Reads",
      "points": [
        {
          "term": "Hierarchy, Locality and Cache Reads",
          "desc": "البرنامج مش بيزور كل العناوين بنفس التوزيع. في فترة قصيرة بيشتغل غالبًا على مجموعة محدودة من الأوامر والبيانات؛ المجموعة ممكن تتغيّر مع تقدم التنفيذ."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit.",
            "ar": "قريب من الـCPU غالبًا السعة أقل، زمن الوصول أقصر، والتكلفة لكل Bit أعلى. وإنت نازل للمستويات الأكبر غالبًا العكس. المقصود تكلفة الـBit مش تمن الجهاز كله."
          },
          {
            "en": "Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations.",
            "ar": "الرجوع لأمر في Loop قريب مثال Temporal. المرور على عناصر Array متجاورة مثال Spatial. الاحتفاظ ببلوك استخدمناه يستغل الأولى، وجلب كلمات مجاورة مع Word المطلوبة يستغل التانية."
          }
        ]
      }
    },
    {
      "num": 3,
      "sourcePage": 15,
      "sourceEnd": 44,
      "nbPages": [
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26
      ],
      "topicId": "cache-mapping",
      "title": "Mapping and Address Fields",
      "points": [
        {
          "term": "Mapping and Address Fields",
          "desc": "الـBlock جزء من Main Memory، والـLine مكان في الـCache يشيله. الـOffset يختار عنصر جوّه البلوك؛ الـIndex يضيّق الأماكن اللي هندور فيها؛ والـTag يثبت أن اللي لقيناه هو البلوك المطلوب."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset.",
            "ar": "رقم الـLine هو باقي قسمة رقم البلوك على عدد الـLines. كذا Block ممكن يتنافسوا على نفس الـLine حتى لو باقي الكاش فاضي. العنوان Tag ثم Line Index ثم Word/Byte Offset. المقارنة بسيطة لكن Conflict Misses ممكن تكتر."
          },
          {
            "en": "Fully associative mapping permits any line. Fields: block tag and offset.",
            "ar": "مفيش Line Index في العنوان لأن مفيش خانة ثابتة. نطابق Tag البلوك مع الـTags المؤهلة، والـOffset ما بيتغيّرش. الميزة مرونة المكان، والتكلفة مقارنات أكتر وسياسة لاختيار ضحية عند الامتلاء."
          }
        ]
      }
    },
    {
      "num": 4,
      "sourcePage": 45,
      "sourceEnd": 52,
      "nbPages": [
        25,
        26,
        27,
        28,
        29,
        30
      ],
      "topicId": "cache-policies",
      "title": "Replacement, Writes and Cache Levels",
      "points": [
        {
          "term": "Replacement, Writes and Cache Levels",
          "desc": "الاختيار الأول عن المكان، والتاني عن اتساق نسخ القيمة. الاتنين بيتقابلوا لو البلوك المرشّح للخروج اتعدّل."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly.",
            "ar": "LRU يخرج الأبعد في آخر استخدام؛ FIFO يخرج الأقدم دخولًا حتى لو استخدم دلوقتي؛ LFU يخرج الأقل عدد مراجع؛ Random يختار من المرشحين. في Direct Mapping مفيش اختيار ضحية تانية."
          },
          {
            "en": "Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required.",
            "ar": "Write-through يحدّث Cache وMemory مع كل كتابة فحالة الذاكرة أبسط، لكن حركة الـBus أعلى. Write-back يعدّل الكاش ويعلّم Dirty؛ عند استبدال البلوك المتعدل يرجّعه للـMemory. مع DMA أو كذا معالج لازم نراعي إن طرف تاني ممكن يشوف نسخة قديمة."
          }
        ]
      }
    },
    {
      "num": 5,
      "sourcePage": 17,
      "sourceEnd": 21,
      "nbPages": [
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25
      ],
      "topicId": "cache-workshop",
      "title": "Worked Cache Problems",
      "points": [
        {
          "term": "Worked Cache Problems",
          "desc": "ابدأ بوحدة العنونة، ثم البلوك، ثم عدد الـLines والـSets، وبعدها قسّم العنوان. لو ماحددتش Byte-addressed ولا Word-addressed هتطلع Offset غلط."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits.",
            "ar": "لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Memory Characteristics and Access",
      "في المقارنة اسأل: لازم أعدّي على اللي قبل المطلوب؟ والوقت بيعتمد على مكاني الحالي؟ وميّز **access time** عن **transfer rate**.",
      "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time."
    ],
    [
      "Hierarchy, Locality and Cache Reads",
      "Temporal يعني نفس المكان قريب في الزمن. Spatial يعني أماكن قريبة من بعض في العنوان.",
      "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit."
    ],
    [
      "Mapping and Address Fields",
      "Direct: مكان واحد. Fully associative: أي Line. Set-associative: أي Line جوّه Set واحدة.",
      "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset."
    ],
    [
      "Replacement, Writes and Cache Levels",
      "LRU عن آخر وقت استخدام؛ LFU عن عدد مرات الاستخدام؛ Dirty معناه النسخة اتعدلت.",
      "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly."
    ],
    [
      "Worked Cache Problems",
      "راجِع إن عدد Tag وIndex وOffset يرجع لطول العنوان الأصلي.",
      "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits."
    ]
  ],
  "overview": {
    "title": "What ties this chapter together?",
    "arTitle": "إيه الفكرة اللي بتربط أجزاء الفصل؟",
    "paragraphs": [
      "الـCPU محتاج البيانات بسرعة، لكن تخزين كل حاجة في أسرع نوع Memory مكلف. فكرة الكاش إننا نحتفظ قريب من الـCPU بنسخة صغيرة من الأماكن اللي غالبًا هنحتاجها قريب.",
      "هنبدأ بطرق الوصول ومواصفات الذاكرة، وبعدها نمشي على طلب قراءة واحد: مين يحدّد Line، إزاي نعرف إن النسخة المطلوبة موجودة، وإيه اللي يحصل لو مش موجودة أو اتغيّرت."
    ],
    "english": "Connect access methods and locality to cache placement, lookup, replacement and writing.",
    "route": [
      [
        "4.1",
        "Memory Characteristics and Access",
        "خصائص الذاكرة وطرق الوصول",
        "memory-basics",
        "الزمن اللي بنقيسه هو لحد أول قيمة، ولا الزمن قبل ما نبدأ طلب تاني؟"
      ],
      [
        "4.1–4.2",
        "Hierarchy, Locality and Cache Reads",
        "مستويات الذاكرة وليه الكاش بينفع",
        "cache-locality",
        "ليه Cache صغيرة ممكن تخدم طلبات كتير؟"
      ],
      [
        "4.3",
        "Mapping and Address Fields",
        "طرق وضع البلوكات وتقسيم العنوان",
        "cache-mapping",
        "لو عرفت عنوان البلوك، الكاش هتدوّر عليه فين؟"
      ],
      [
        "4.3",
        "Replacement, Writes and Cache Levels",
        "اختيار الضحية والكتابة ومستويات الكاش",
        "cache-policies",
        "لو الـSet مليانة، مين يمشي؟ ولو عدّلنا كلمة، إمتى الـMemory تعرف؟"
      ],
      [
        "4.3",
        "Worked Cache Problems",
        "مسائل الكاش من السلايدات والفاينل",
        "cache-workshop",
        "أبدأ من الـAddress ولا من حجم البلوك؟"
      ]
    ]
  },
  "problemsId": "cache-workshop",
  "figureAtlas": {
    "src": "../../materials/arch/COA_Assigned_Figures.webp",
    "width": 3072,
    "height": 2240
  },
  "figures": {
    "4.5": {
      "number": "4.5",
      "title": "Cache read operation",
      "captionAr": "اتبع قرار الـHit. لو الـTag مش مطابق، هنحتاج نملأ Line من Main Memory قبل ما نستخدم الـWord.",
      "source": "../../materials/arch/Arch_Ch04_Slides.pdf#page=24",
      "rect": [
        0,
        0,
        864,
        880
      ]
    },
    "4.8": {
      "number": "4.8",
      "title": "Block placement by mapping",
      "captionAr": "الرسم بيفرق بين البلوك اللي له مكان واحد والبلوك اللي ينفع يدخل في أي Line.",
      "source": "../../materials/arch/Arch_Ch04_Slides.pdf#page=31",
      "rect": [
        1024,
        0,
        882,
        880
      ]
    }
  },
  "videoCoverage": {
    "note": "المقاطع بتغطّي الهرم والـMapping والـReplacement والـWrite Policies. أمثلة عناوين سلايد 21 وسؤال الفاينل ليهم حل منفصل هنا؛ راجع كمان Line Size وSplit/Unified.",
    "videos": [
      {
        "title": "Chapter 4 · Memory hierarchy → speed, capacity and cost",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 01 | Memory Hierarchy  بالعربي",
        "scopeLabel": "Memory hierarchy → speed, capacity and cost",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "24:32",
        "url": "https://www.youtube.com/watch?v=tM76zNo98SE"
      },
      {
        "title": "Chapter 4 · Cache principles → hits and misses",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 03 | Cache Principles  بالعربي",
        "scopeLabel": "Cache principles → hits and misses",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "16:16",
        "url": "https://www.youtube.com/watch?v=H4trvE-YiJY"
      },
      {
        "title": "Chapter 4 · Block placement → direct-mapped address fields",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 05 | Direct Mapping  بالعربي",
        "scopeLabel": "Block placement → direct-mapped address fields",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "46:13",
        "url": "https://www.youtube.com/watch?v=Y9MP_K-JkdA"
      },
      {
        "title": "Chapter 4 · Free placement → associative tag lookup",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 06 | Associative Mapping  بالعربي",
        "scopeLabel": "Free placement → associative tag lookup",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "30:06",
        "url": "https://www.youtube.com/watch?v=uxCwjzqmuXY"
      },
      {
        "title": "Chapter 4 · Set selection → choosing a way",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 07 | Set Associative Mapping  بالعربي",
        "scopeLabel": "Set selection → choosing a way",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "19:11",
        "url": "https://www.youtube.com/watch?v=6jh__PTsX6s"
      },
      {
        "title": "Chapter 4 · Replacement choice → write policy",
        "originalTitle": "COA |Chapter 04  Cache Memory Part 08 | Replacement Algorithms Write Policy  بالعربي",
        "scopeLabel": "Replacement choice → write policy",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "21:43",
        "url": "https://www.youtube.com/watch?v=KNkJu82ldVg"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['4'] = {
  "id": "4",
  "lectureId": "3",
  "title": "Chapter 4 · Cache Memory",
  "shortTitle": "Chapter 4 · Cache Memory",
  "shortTab": "Chapter 4",
  "kicker": "CS221 · Sections 4.1–4.3 only",
  "lessonUrl": "lesson.html?lecture=3",
  "summaryUrl": "summary.html?lecture=3",
  "questions": [
    {
      "id": "c4-dr-1",
      "num": "4.1",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "What are the differences among sequential access, direct access, and random access?",
      "modelAnswerEn": [
        "Sequential: visit records in order; time depends on current position.",
        "Direct: jump to the block or vicinity, then search locally; time can vary.",
        "Random: address a location directly with approximately equal access time."
      ],
      "whyPoints": [
        "ميزة Direct مش إنه بزمن ثابت. فرّق بين القفزة لمنطقة والوصول المستقل لمكان محدد."
      ],
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · §4.1: Memory Characteristics and Access",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-2",
      "num": "4.2",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "What is the general relationship among access time, memory cost, and capacity?",
      "modelAnswerEn": [
        "Faster memory generally has shorter access time, higher cost per bit, and smaller capacity. Larger, cheaper-per-bit levels generally have longer access times."
      ],
      "whyPoints": [
        "قول cost per bit مش إجمالي تمن الوحدة. العلاقة اتجاه عام خلال الهرم."
      ],
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · §4.1–4.2: Hierarchy, Locality and Cache Reads",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-3",
      "num": "4.3",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "How does locality support the use of multiple memory levels?",
      "modelAnswerEn": [
        "Keep recently used items and nearby blocks in a small fast level. Locality makes many requests hit there while most capacity remains in a larger, slower level."
      ],
      "whyPoints": [
        "اربط السلوك بالتصميم: استخدام متقارب، ثم نسخ الجزء النشط في المستوى الأسرع."
      ],
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · §4.1–4.2: Hierarchy, Locality and Cache Reads",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-4",
      "num": "4.4",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "Distinguish direct, associative, and set-associative cache mapping.",
      "modelAnswerEn": [
        "Direct: one predetermined line per block.",
        "Fully associative: any cache line.",
        "Set-associative: one selected set; any line within that set."
      ],
      "whyPoints": [
        "ابدأ بالسؤال فين ينفع أحط البلوك. تكلفة البحث والصراعات تيجي بعد القاعدة."
      ],
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · §4.3: Mapping and Address Fields",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-5",
      "num": "4.5",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "List and define the three fields of a direct-mapped cache address.",
      "modelAnswerEn": [
        "Tag identifies the memory block among those eligible for the indexed line.",
        "Line index selects the unique cache line.",
        "Word/byte offset selects the item within the block."
      ],
      "whyPoints": [
        "الـTag لوحده مش عنوان البلوك بالكامل في Direct: الـIndex معاه بيميز البلوك."
      ],
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · §4.3: Mapping and Address Fields",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-6",
      "num": "4.6",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "List and define the two fields of a fully associative cache address.",
      "modelAnswerEn": [
        "Tag identifies the main-memory block and is compared against valid cache tags.",
        "Word/byte offset selects an item in the block. There is no line index."
      ],
      "whyPoints": [
        "مفيش خانة Lines ثابتة يتاخد رقمها من العنوان."
      ],
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · §4.3: Mapping and Address Fields",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-7",
      "num": "4.7",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "List and define the three fields of a set-associative cache address.",
      "modelAnswerEn": [
        "Tag identifies the block among candidates in the selected set.",
        "Set index selects the set whose ways are searched.",
        "Offset selects the desired word or byte within the block."
      ],
      "whyPoints": [
        "الـSet Index مش بيحدد الـWay؛ بنعرف الـWay اللي فيها Hit من مطابقة الـTag."
      ],
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · §4.3: Mapping and Address Fields",
      "lectureId": "3"
    },
    {
      "id": "c4-dr-8",
      "num": "4.8",
      "section": "Sheet 4",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 4",
      "type": "essay",
      "q": "Distinguish spatial locality from temporal locality.",
      "modelAnswerEn": [
        "Spatial: addresses near a referenced address are likely to be referenced soon.",
        "Temporal: the same referenced item is likely to be referenced again soon."
      ],
      "whyPoints": [
        "قريب في المكان غير نفس المكان بيتكرر في الزمن."
      ],
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · §4.1–4.2: Hierarchy, Locality and Cache Reads",
      "lectureId": "3"
    },
    {
      "id": "c4-pr-1",
      "num": "1",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which measure describes data units moved per unit time?",
      "options": [
        "Capacity",
        "Transfer rate",
        "Cycle time",
        "Access time"
      ],
      "correct": 1,
      "whyPoints": [
        "Rate كمية مقسومة على زمن، مش فترة بين حدثين."
      ],
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · Memory Characteristics and Access",
      "lectureId": "3"
    },
    {
      "id": "c4-pr-2",
      "num": "2",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Reading adjacent elements of an array mainly exploits which locality?",
      "options": [
        "Temporal only",
        "Spatial",
        "Neither",
        "Interrupt locality"
      ],
      "correct": 1,
      "whyPoints": [
        "العناوين قريبة من بعض، مش شرط نعيد نفس العنوان."
      ],
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · Hierarchy, Locality and Cache Reads",
      "lectureId": "3"
    },
    {
      "id": "c4-pr-3",
      "num": "3",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "A direct-mapped cache has 64 lines. Where can main-memory block 963 go?",
      "options": [
        "Line 3",
        "Line 15",
        "Any line",
        "Set 963 only"
      ],
      "correct": 0,
      "whyPoints": [
        "اقسم رقم البلوك على 64 وخد الباقي: 963 ناقص 960 يساوي 3."
      ],
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · Mapping and Address Fields",
      "lectureId": "3"
    },
    {
      "id": "c4-pr-4",
      "num": "4",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which policy postpones a main-memory update and tracks a dirty line?",
      "options": [
        "Write-through",
        "Write-back",
        "FIFO",
        "Split cache"
      ],
      "correct": 1,
      "whyPoints": [
        "Dirty معناها النسخة اتعدّلت؛ في Write-back نأجل الكتابة لحد الحاجة."
      ],
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · Replacement, Writes and Cache Levels",
      "lectureId": "3"
    },
    {
      "id": "c4-pr-5",
      "num": "5",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "How many index bits does a fully associative cache use?",
      "options": [
        "One per line",
        "Zero",
        "One per word",
        "Same as the offset"
      ],
      "correct": 1,
      "whyPoints": [
        "مفيش Set Index نختاره؛ البحث بيتم بين كل الخطوط المؤهلة."
      ],
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · Worked Cache Problems",
      "lectureId": "3"
    },
    {
      "id": "bank-mid-2026-q6",
      "num": "Q6",
      "q": "In direct access (such as a magnetic disk), individual blocks have unique addresses, and access involves a direct jump to a general vicinity followed by a sequential search.",
      "origin": "Chapter 4 · §4.1",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: ده وصف Direct Access: نحدّد البلوك أو المنطقة وبعدين نوصل للموضع المطلوب فيها.",
        "B · مش الإجابة: مش Random Access بزمن وصول مستقل عن المكان، ومش Sequential Access من الأول لكل طلب."
      ],
      "group": "mid",
      "topicId": "memory-basics",
      "lectureId": "3",
      "slide": 1,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q6"
    },
    {
      "id": "bank-mid-2026-q13",
      "num": "Q13",
      "q": "Write one key rule or trade-off for each cache mapping method shown: direct mapping and associative mapping. (4 pts)",
      "origin": "Chapter 4 · §4.3 · Sheet 4.4",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "essay",
      "modelAnswerEn": [
        "Direct mapping: each main-memory block can use exactly one cache line; implementation is simple, but competing blocks can conflict.",
        "Fully associative mapping: a block may use any cache line; this reduces placement conflicts but requires a more expensive tag search."
      ],
      "whyPoints": [
        "السطرين الظاهرين هما Direct وAssociative. ماضفناش Set-associative على إنه مطلب مكتوب هنا.",
        "One line معناه مكان واحد مسموح للبلوك، مش إن الـCache كلها فيها Line واحدة. Any line مش معناه إن نفس البلوك لازم يتكرّر في كل الخطوط."
      ],
      "group": "mid",
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q13"
    },
    {
      "id": "bank-final-dec-2025-q1-10",
      "num": "Q1.10",
      "q": "Cache memory is divided into _____.",
      "origin": "Chapter 4 · §4.2 · Cache and main memory",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Pages",
        "Blocks",
        "Bytes",
        "Lines"
      ],
      "correct": 3,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Page هو المصطلح المستخدم في Virtual Memory، مش وحدة وضع البلوك في سؤال الكاش.",
        "B · مش الإجابة: في تمييز Stallings هنا بنسمّي جزء Main Memory بلوك، والمكان المقابل في Cache اسمه Line، حتى لو مراجع تانية بتستعمل الكلمتين بالتبادل.",
        "C · مش الإجابة: Byte وحدة حجم، لكن مش اسم خانة الكاش اللي البلوك بيتحمّل فيها.",
        "D · صح: Cache Lines هي الأماكن اللي كل واحد منها يشيل البلوك وبيانات التعرّف المرتبطة بيه."
      ],
      "group": "archive",
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-10"
    },
    {
      "id": "bank-final-dec-2025-q1-11",
      "num": "Q1.11",
      "q": "The unit of data transfer between the cache and main memory is a _____.",
      "origin": "Chapter 4 · §4.2 · Figure 4.3",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Byte",
        "Page",
        "Block",
        "Word"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Byte صغيرة مقارنة بوحدة ملء الـCache Line في النموذج.",
        "B · مش الإجابة: Page وحدة مستخدمة في Virtual Memory.",
        "C · صح: الـCache بتتملأ ببلوك من الـMain Memory، ومجموعة الـWords دي تشغل Line واحدة.",
        "D · مش الإجابة: Word هو التمييز المعتاد في النقل بين CPU وCache، مش بين Cache وMain Memory في شكل الكتاب."
      ],
      "group": "archive",
      "topicId": "cache-locality",
      "lectureId": "3",
      "slide": 2,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-11"
    },
    {
      "id": "bank-final-dec-2025-q1-14",
      "num": "Q1.14",
      "q": "Which replacement algorithm replaces the block in the set that has experienced the fewest references?",
      "origin": "Chapter 4 · §4.3 · Replacement algorithms",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Least frequently used (LFU)",
        "First-in first-out (FIFO)",
        "Least recently used (LRU)",
        "Random"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: Fewest references معناها أقل عدد من الاستخدامات؛ ده معيار Frequency في LFU.",
        "B · مش الإجابة: FIFO يبص على مين دخل الأول، مش على عدد المرات.",
        "C · مش الإجابة: LRU يبص على أقدم وقت استخدام، مش أقل عدد استخدام.",
        "D · مش الإجابة: Random مش بيستعمل عدد أو ترتيب الاستخدام كمعيار."
      ],
      "group": "archive",
      "topicId": "cache-policies",
      "lectureId": "3",
      "slide": 4,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-14"
    },
    {
      "id": "bank-final-dec-2025-q3-b",
      "num": "Q3.b",
      "q": "What are the advantages and disadvantages of the different cache mapping functions?",
      "origin": "Chapter 4 · §4.3 · Sheet 4.4",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "Direct: one eligible line; simple and inexpensive, but prone to conflicts.",
        "Fully associative: any line; flexible placement with fewer conflicts, but an expensive associative search.",
        "Set-associative: one set, any line in that set; a compromise in cost and conflicts."
      ],
      "whyPoints": [
        "لكل طريقة قول فين مسموح نحط البلوك وده بيريّحنا أو يكلّفنا إيه.",
        "Set-associative مش اختيار أي Line في الـCache كلها؛ لازم الأول تحدد الـSet."
      ],
      "group": "archive",
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q3-b"
    },
    {
      "id": "bank-final-dec-2025-q4-a-iv",
      "num": "Q4.a.iv",
      "q": "Distinguish between Sequential access and direct access.",
      "origin": "Chapter 4 · §4.1 · Sheet 4.1",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "Sequential access processes records in order; access time depends on the current position.",
        "Direct access selects a block or vicinity by address, then locates the item within it; access time can still vary."
      ],
      "whyPoints": [
        "قارن طريقة الوصول والزمن. Direct مش نفس Random Access اللي زمن الوصول فيه مستقل تقريبًا عن المكان."
      ],
      "group": "archive",
      "topicId": "memory-basics",
      "lectureId": "3",
      "slide": 1,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q4-a-iv"
    },
    {
      "id": "bank-final-dec-2025-q4-b-1",
      "num": "Q4.b.1",
      "q": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping. What is the size of each main-memory block in bytes?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "type": "essay",
      "modelAnswerEn": [
        "8192 bytes / 512 blocks = 16 bytes per block."
      ],
      "whyPoints": [
        "اقسم سعة الـMain Memory على بلوكاتها، مش سعة الكاش على البلوكات.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ],
      "group": "archive",
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q4-b-1"
    },
    {
      "id": "bank-final-dec-2025-q4-b-2",
      "num": "Q4.b.2",
      "q": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping. How many lines are in the cache?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "type": "essay",
      "modelAnswerEn": [
        "1024 bytes / 16 bytes per line = 64 cache lines."
      ],
      "whyPoints": [
        "كل Cache Line تشيل بلوك واحد بنفس حجمه. 512 عدد الـMain Memory Blocks مش عدد Lines.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ],
      "group": "archive",
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q4-b-2"
    },
    {
      "id": "bank-final-dec-2025-q4-b-3",
      "num": "Q4.b.3",
      "q": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping. Using direct mapping, what is the tag size in bits?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "type": "essay",
      "modelAnswerEn": [
        "13 address bits − 6 line-index bits − 4 byte-offset bits = 3 tag bits."
      ],
      "whyPoints": [
        "8192 عنوان محتاجين 13 bits. الـ16 Byte جوّه البلوك يحتاجوا 4، والـ64 Line تحتاج 6. راجع إن مجموع الحقول راجع لـ13.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ],
      "group": "archive",
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q4-b-3"
    },
    {
      "id": "check-4-cache-policies",
      "num": "cache-policies",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Line size and number of caches in the context of Replacement, Writes and Cache Levels.",
      "type": "essay",
      "modelAnswerEn": [
        "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data."
      ],
      "whyPoints": [
        "خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة."
      ],
      "slide": 4,
      "topicId": "cache-policies",
      "origin": "Sections 4.1–4.3 only",
      "lectureId": "3"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['3'] = {
  "title": "Cache Memory",
  "badgeCode": "CS221 · CH 4",
  "shortTitle": "Chapter 4 · Cache Memory",
  "lessonUrl": "lesson.html?lecture=3",
  "masteryUrl": "quiz.html?chapter=4&set=doctor",
  "questionHeading": "Professor’s Sheet · Suggested Short Answers",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Compare the terms",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "Memory Characteristics and Access",
      "tag": "§4.1",
      "enPoints": [
        "Sequential / direct / random access: Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time.",
        "Associative access: Associative access selects an item by matching its contents rather than by a unique location address.",
        "Access time, cycle time and transfer rate: Access time is the delay for an operation; cycle time includes any recovery interval; transfer rate is data per unit time.",
        "Location and physical characteristics: Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system."
      ],
      "arPoints": [
        "Sequential زي الشريط: تعدّي على وحدات لحد المطلوب. Direct زي القرص: تختار منطقة بعنوان ثم توصل للعنصر جوّاها؛ الوقت ممكن يتغيّر. Random زي RAM: كل مكان عنوانه مستقل وزمن الوصول ليه لا يعتمد على مكان آخر طلب تقريبًا.",
        "هنا معيار الاختيار جزء من المحتوى زي الـTag. المقارنة ممكن تحصل بالتوازي، وده مختلف عن معنى Random Access بالعنوان. هنستخدم الفكرة دي في الـFully Associative Cache.",
        "Access time من بدء الطلب لظهور البيانات أو إتمام الكتابة. Cycle time ممكن يشمل وقت استعادة قبل ما نبدأ عملية تانية، فمش لازم يساوي Access time. Transfer rate كمية البيانات اللي توصل في وحدة الزمن.",
        "الـRegisters والـCache والـMain Memory مستويات داخلية؛ Disk وTape تخزين خارجي. الـVolatile بيفقد المحتوى من غير كهربا، والـNonvolatile يفضّل محتفظ بيه. اختار الخاصية اللي السؤال طالبها، مش اسم تكنولوجيا وخلاص."
      ]
    },
    {
      "term": "Hierarchy, Locality and Cache Reads",
      "tag": "§4.1–4.2",
      "enPoints": [
        "The memory hierarchy: Moving down the hierarchy generally increases capacity and access time and decreases cost per bit.",
        "Temporal and spatial locality: Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations.",
        "A cache hit and a miss: A hit requires a valid matching tag. On a miss, fetch the block, fill a cache line and supply the requested word.",
        "Words and blocks: The CPU requests a word; main memory and cache typically exchange an entire block."
      ],
      "arPoints": [
        "قريب من الـCPU غالبًا السعة أقل، زمن الوصول أقصر، والتكلفة لكل Bit أعلى. وإنت نازل للمستويات الأكبر غالبًا العكس. المقصود تكلفة الـBit مش تمن الجهاز كله.",
        "الرجوع لأمر في Loop قريب مثال Temporal. المرور على عناصر Array متجاورة مثال Spatial. الاحتفاظ ببلوك استخدمناه يستغل الأولى، وجلب كلمات مجاورة مع Word المطلوبة يستغل التانية.",
        "الـCPU يطلب عنوان. نختار المرشحين، نراجع Valid Bit ونقارن الـTag. لو فيه Hit ناخد الـWord بالـOffset. في Miss نجيب Block من Main Memory، نحطّه في Line مناسبة، وبعدين نكمّل الطلب. Valid صفر معناه ما ينفعش نثق بالـTag حتى لو البتات متطابقة.",
        "بين CPU وCache الشكل بيتعامل مع طلب Word. بين Cache وMain Memory بيتنقل Block كامل، وده يفسّر ليه الطلبات اللي بعدها ممكن تعمل Hits. مش كل Miss معناها مسح الكاش كلها."
      ]
    },
    {
      "term": "Mapping and Address Fields",
      "tag": "§4.3",
      "enPoints": [
        "Direct mapping: Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset.",
        "Fully associative mapping: Fully associative mapping permits any line. Fields: block tag and offset.",
        "Set-associative mapping: Set = block number modulo number of sets. A block can occupy any way of that set. Fields: tag, set, offset.",
        "Address and cache size: A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks."
      ],
      "arPoints": [
        "رقم الـLine هو باقي قسمة رقم البلوك على عدد الـLines. كذا Block ممكن يتنافسوا على نفس الـLine حتى لو باقي الكاش فاضي. العنوان Tag ثم Line Index ثم Word/Byte Offset. المقارنة بسيطة لكن Conflict Misses ممكن تكتر.",
        "مفيش Line Index في العنوان لأن مفيش خانة ثابتة. نطابق Tag البلوك مع الـTags المؤهلة، والـOffset ما بيتغيّرش. الميزة مرونة المكان، والتكلفة مقارنات أكتر وسياسة لاختيار ضحية عند الامتلاء.",
        "في k-way كل Set فيها k Lines. عدد المجموعات هو عدد الخطوط مقسوم على عدد الطرق. رقم البلوك يحدد Set واحدة؛ نقارن بالـTags داخلها بس. حقول العنوان Tag ثم Set Index ثم Offset.",
        "Virtual Cache تتعامل مع العنوان الظاهري قبل الترجمة، Physical Cache تستخدم العنوان الفعلي بعدها. كبر الحجم ممكن يقلّل Misses، لكن مش بلا حدود: المقارنة والربط لمساحة أكبر ممكن يزودوا زمن الـHit. Victim Cache صغيرة تحتفظ ببلوكات اتشالت قريب لتخفيف تعارض الـDirect Cache."
      ]
    },
    {
      "term": "Replacement, Writes and Cache Levels",
      "tag": "§4.3",
      "enPoints": [
        "LRU, FIFO, LFU and random: LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly.",
        "Write-through and write-back: Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required.",
        "Line size and number of caches: Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data."
      ],
      "arPoints": [
        "LRU يخرج الأبعد في آخر استخدام؛ FIFO يخرج الأقدم دخولًا حتى لو استخدم دلوقتي؛ LFU يخرج الأقل عدد مراجع؛ Random يختار من المرشحين. في Direct Mapping مفيش اختيار ضحية تانية.",
        "Write-through يحدّث Cache وMemory مع كل كتابة فحالة الذاكرة أبسط، لكن حركة الـBus أعلى. Write-back يعدّل الكاش ويعلّم Dirty؛ عند استبدال البلوك المتعدل يرجّعه للـMemory. مع DMA أو كذا معالج لازم نراعي إن طرف تاني ممكن يشوف نسخة قديمة.",
        "خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة."
      ]
    },
    {
      "term": "Worked Cache Problems",
      "tag": "§4.3",
      "enPoints": [
        "Address-field recipe: Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits."
      ],
      "arPoints": [
        "لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "Memory Characteristics and Access",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Sequential / direct / random access",
          "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time."
        ],
        [
          "Associative access",
          "Associative access selects an item by matching its contents rather than by a unique location address."
        ],
        [
          "Access time, cycle time and transfer rate",
          "Access time is the delay for an operation; cycle time includes any recovery interval; transfer rate is data per unit time."
        ],
        [
          "Location and physical characteristics",
          "Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system."
        ]
      ]
    },
    {
      "title": "Hierarchy, Locality and Cache Reads",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "The memory hierarchy",
          "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit."
        ],
        [
          "Temporal and spatial locality",
          "Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations."
        ],
        [
          "A cache hit and a miss",
          "A hit requires a valid matching tag. On a miss, fetch the block, fill a cache line and supply the requested word."
        ],
        [
          "Words and blocks",
          "The CPU requests a word; main memory and cache typically exchange an entire block."
        ]
      ]
    },
    {
      "title": "Mapping and Address Fields",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Direct mapping",
          "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset."
        ],
        [
          "Fully associative mapping",
          "Fully associative mapping permits any line. Fields: block tag and offset."
        ],
        [
          "Set-associative mapping",
          "Set = block number modulo number of sets. A block can occupy any way of that set. Fields: tag, set, offset."
        ],
        [
          "Address and cache size",
          "A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks."
        ]
      ]
    },
    {
      "title": "Replacement, Writes and Cache Levels",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "LRU, FIFO, LFU and random",
          "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly."
        ],
        [
          "Write-through and write-back",
          "Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required."
        ],
        [
          "Line size and number of caches",
          "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Slide 15 · Direct cache",
      "lines": [
        "16 B memory; 4 B cache; one byte per line.",
        "Address 0 and address 4 share line 0 but have different tags."
      ],
      "steps": [
        "من 0 لحد 15 يبقى 16 عنوان. أصغر وحدة معنونة Byte.",
        "الخط بيشيل Byte واحدة، فمفيش اختيار داخلي للـByte. فاضل خانتين من الأربعة للـTag.",
        "العنوان 0 برضه يستخدم Line 0، بس Tag بتاعه 00. الـIndex لوحده ما يثبتش إن البيانات المطلوبة موجودة."
      ]
    },
    {
      "title": "Slides 17–20 · Three mappings",
      "lines": [
        "32-bit byte addresses; 32 KiB cache; 64-byte line.",
        "Fully associative: 26/0/6. Block 963 maps to line 3 with 64 lines in the separate modulo example."
      ],
      "steps": [
        "احسب 32768 Byte على 64. العدد 512 هو عدد الخطوط، مش عدد الـIndex Bits.",
        "الـDirect لازم يحدد Line بعينها قبل المقارنة. في مثال Modulo المصغّر المنفصل، 963 modulo 64 يساوي 3.",
        "مفيش Way Bits في العنوان؛ الـTags داخل المجموعة هي اللي تحدد إذا فيه Hit وفي أنهي Way.",
        "الـ32 Address Bits لسه زي ما هم؛ اللي اتشال من الـIndex بقى جزء من الـTag."
      ]
    },
    {
      "title": "Slide 21 · 64-bit address",
      "lines": [
        "64-bit byte addresses; 8 MiB cache; 64-byte lines.",
        "Fully associative: 58/0/6."
      ],
      "steps": [
        "حوّل الـMiB لـBytes عشان البسط والمقام يبقوا بنفس الوحدة.",
        "طول العنوان مدّيهولك 64 bits؛ ما تستنتجوش من حجم الكاش.",
        "تقسيم الخطوط على 8 قلّل عدد الـIndex Bits بثلاثة.",
        "قارن التلات حالات؛ الـOffset ثابت لأننا ما غيّرناش حجم البلوك."
      ]
    },
    {
      "title": "Slide 21 · 64 KiB cache",
      "lines": [
        "4 GiB byte-addressable memory; 64 KiB cache; 64-byte lines.",
        "Fully associative: 26/0/6. If the associativity is two-way instead, the split is 17/9/6."
      ],
      "steps": [
        "السعة الأولى تخص الـMain Memory، والتانية تخص الكاش. ما تبدّلهمش.",
        "10 bits تكفي 1024 Line، فاضل من الـ32 ستاشر للـTag.",
        "لو السؤال طلب أربع Ways يبقى 256 Set. السلايد بيذكر حالة Two-way كمان؛ دي مختلفة: 512 Set و17/9/6.",
        "مفيش اختيار Set، فكل بتات رقم البلوك تبقى Tag."
      ]
    },
    {
      "title": "Final · 31 Dec 2025 · Q4.b",
      "lines": [
        "8192 B main memory; 512 main-memory blocks; 1024 B cache.",
        "Address width = 13 bits. Tag = 13 − 6 − 4 = 3 bits."
      ],
      "steps": [
        "قسّم سعة الـMain Memory على عدد بلوكات الـMain Memory. الـCache لسه ما استخدمناش حجمها.",
        "كل Line فيها مساحة Data لبلوك واحد؛ ما نطرحش تكلفة الـTag من السعة المعطاة للبيانات.",
        "اهتم بالسؤال عن Bits: مش 16 بت للـOffset لمجرد إن البلوك 16 Bytes.",
        "تمان بلوكات ممكن ييجوا على نفس الـLine و3 Bits تميّز بينهم. دي مراجعة مستقلة لنفس الإجابة."
      ]
    }
  ],
  "traps": [
    {
      "title": "Memory Characteristics and Access",
      "points": [
        "في المقارنة اسأل: لازم أعدّي على اللي قبل المطلوب؟ والوقت بيعتمد على مكاني الحالي؟ وميّز **access time** عن **transfer rate**."
      ],
      "english": "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time.",
      "badge": "§4.1"
    },
    {
      "title": "Hierarchy, Locality and Cache Reads",
      "points": [
        "Temporal يعني نفس المكان قريب في الزمن. Spatial يعني أماكن قريبة من بعض في العنوان."
      ],
      "english": "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit.",
      "badge": "§4.1–4.2"
    },
    {
      "title": "Mapping and Address Fields",
      "points": [
        "Direct: مكان واحد. Fully associative: أي Line. Set-associative: أي Line جوّه Set واحدة."
      ],
      "english": "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset.",
      "badge": "§4.3"
    },
    {
      "title": "Replacement, Writes and Cache Levels",
      "points": [
        "LRU عن آخر وقت استخدام؛ LFU عن عدد مرات الاستخدام؛ Dirty معناه النسخة اتعدلت."
      ],
      "english": "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly.",
      "badge": "§4.3"
    },
    {
      "title": "Worked Cache Problems",
      "points": [
        "راجِع إن عدد Tag وIndex وOffset يرجع لطول العنوان الأصلي."
      ],
      "english": "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits.",
      "badge": "§4.3"
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.1",
      "q": "What are the differences among sequential access, direct access, and random access?",
      "answer": "Sequential: visit records in order; time depends on current position.\nDirect: jump to the block or vicinity, then search locally; time can vary.\nRandom: address a location directly with approximately equal access time.",
      "whyPoints": [
        "ميزة Direct مش إنه بزمن ثابت. فرّق بين القفزة لمنطقة والوصول المستقل لمكان محدد."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.2",
      "q": "What is the general relationship among access time, memory cost, and capacity?",
      "answer": "Faster memory generally has shorter access time, higher cost per bit, and smaller capacity. Larger, cheaper-per-bit levels generally have longer access times.",
      "whyPoints": [
        "قول cost per bit مش إجمالي تمن الوحدة. العلاقة اتجاه عام خلال الهرم."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.3",
      "q": "How does locality support the use of multiple memory levels?",
      "answer": "Keep recently used items and nearby blocks in a small fast level. Locality makes many requests hit there while most capacity remains in a larger, slower level.",
      "whyPoints": [
        "اربط السلوك بالتصميم: استخدام متقارب، ثم نسخ الجزء النشط في المستوى الأسرع."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.4",
      "q": "Distinguish direct, associative, and set-associative cache mapping.",
      "answer": "Direct: one predetermined line per block.\nFully associative: any cache line.\nSet-associative: one selected set; any line within that set.",
      "whyPoints": [
        "ابدأ بالسؤال فين ينفع أحط البلوك. تكلفة البحث والصراعات تيجي بعد القاعدة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.5",
      "q": "List and define the three fields of a direct-mapped cache address.",
      "answer": "Tag identifies the memory block among those eligible for the indexed line.\nLine index selects the unique cache line.\nWord/byte offset selects the item within the block.",
      "whyPoints": [
        "الـTag لوحده مش عنوان البلوك بالكامل في Direct: الـIndex معاه بيميز البلوك."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.6",
      "q": "List and define the two fields of a fully associative cache address.",
      "answer": "Tag identifies the main-memory block and is compared against valid cache tags.\nWord/byte offset selects an item in the block. There is no line index.",
      "whyPoints": [
        "مفيش خانة Lines ثابتة يتاخد رقمها من العنوان."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.7",
      "q": "List and define the three fields of a set-associative cache address.",
      "answer": "Tag identifies the block among candidates in the selected set.\nSet index selects the set whose ways are searched.\nOffset selects the desired word or byte within the block.",
      "whyPoints": [
        "الـSet Index مش بيحدد الـWay؛ بنعرف الـWay اللي فيها Hit من مطابقة الـTag."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 4 · 4.8",
      "q": "Distinguish spatial locality from temporal locality.",
      "answer": "Spatial: addresses near a referenced address are likely to be referenced soon.\nTemporal: the same referenced item is likely to be referenced again soon.",
      "whyPoints": [
        "قريب في المكان غير نفس المكان بيتكرر في الزمن."
      ]
    }
  ],
  "quick": [
    [
      "Memory Characteristics and Access",
      "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time."
    ],
    [
      "Hierarchy, Locality and Cache Reads",
      "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit."
    ],
    [
      "Mapping and Address Fields",
      "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset."
    ],
    [
      "Replacement, Writes and Cache Levels",
      "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly."
    ],
    [
      "Worked Cache Problems",
      "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits."
    ],
    [
      "Slide 15 · Direct cache",
      "Address 0 and address 4 share line 0 but have different tags."
    ],
    [
      "Slides 17–20 · Three mappings",
      "Fully associative: 26/0/6. Block 963 maps to line 3 with 64 lines in the separate modulo example."
    ],
    [
      "Slide 21 · 64-bit address",
      "Fully associative: 58/0/6."
    ],
    [
      "Slide 21 · 64 KiB cache",
      "Fully associative: 26/0/6. If the associativity is two-way instead, the split is 17/9/6."
    ],
    [
      "Final · 31 Dec 2025 · Q4.b",
      "Address width = 13 bits. Tag = 13 − 6 − 4 = 3 bits."
    ]
  ],
  "glossary": [
    [
      "Sequential / direct / random access",
      1,
      "Sequential: traverse in order. Direct: jump to a region, then search. Random: access an individually addressed location in approximately location-independent time.",
      "Sequential زي الشريط: تعدّي على وحدات لحد المطلوب. Direct زي القرص: تختار منطقة بعنوان ثم توصل للعنصر جوّاها؛ الوقت ممكن يتغيّر. Random زي RAM: كل مكان عنوانه مستقل وزمن الوصول ليه لا يعتمد على مكان آخر طلب تقريبًا."
    ],
    [
      "Associative access",
      1,
      "Associative access selects an item by matching its contents rather than by a unique location address.",
      "هنا معيار الاختيار جزء من المحتوى زي الـTag. المقارنة ممكن تحصل بالتوازي، وده مختلف عن معنى Random Access بالعنوان. هنستخدم الفكرة دي في الـFully Associative Cache."
    ],
    [
      "Access time, cycle time and transfer rate",
      1,
      "Access time is the delay for an operation; cycle time includes any recovery interval; transfer rate is data per unit time.",
      "Access time من بدء الطلب لظهور البيانات أو إتمام الكتابة. Cycle time ممكن يشمل وقت استعادة قبل ما نبدأ عملية تانية، فمش لازم يساوي Access time. Transfer rate كمية البيانات اللي توصل في وحدة الزمن."
    ],
    [
      "Location and physical characteristics",
      1,
      "Location, capacity, unit of transfer, access method, performance, physical type, physical characteristics and organization describe a memory system.",
      "الـRegisters والـCache والـMain Memory مستويات داخلية؛ Disk وTape تخزين خارجي. الـVolatile بيفقد المحتوى من غير كهربا، والـNonvolatile يفضّل محتفظ بيه. اختار الخاصية اللي السؤال طالبها، مش اسم تكنولوجيا وخلاص."
    ],
    [
      "The memory hierarchy",
      2,
      "Moving down the hierarchy generally increases capacity and access time and decreases cost per bit.",
      "قريب من الـCPU غالبًا السعة أقل، زمن الوصول أقصر، والتكلفة لكل Bit أعلى. وإنت نازل للمستويات الأكبر غالبًا العكس. المقصود تكلفة الـBit مش تمن الجهاز كله."
    ],
    [
      "Temporal and spatial locality",
      2,
      "Temporal locality is reuse of a recently accessed item. Spatial locality is access to nearby locations.",
      "الرجوع لأمر في Loop قريب مثال Temporal. المرور على عناصر Array متجاورة مثال Spatial. الاحتفاظ ببلوك استخدمناه يستغل الأولى، وجلب كلمات مجاورة مع Word المطلوبة يستغل التانية."
    ],
    [
      "A cache hit and a miss",
      2,
      "A hit requires a valid matching tag. On a miss, fetch the block, fill a cache line and supply the requested word.",
      "الـCPU يطلب عنوان. نختار المرشحين، نراجع Valid Bit ونقارن الـTag. لو فيه Hit ناخد الـWord بالـOffset. في Miss نجيب Block من Main Memory، نحطّه في Line مناسبة، وبعدين نكمّل الطلب. Valid صفر معناه ما ينفعش نثق بالـTag حتى لو البتات متطابقة."
    ],
    [
      "Words and blocks",
      2,
      "The CPU requests a word; main memory and cache typically exchange an entire block.",
      "بين CPU وCache الشكل بيتعامل مع طلب Word. بين Cache وMain Memory بيتنقل Block كامل، وده يفسّر ليه الطلبات اللي بعدها ممكن تعمل Hits. مش كل Miss معناها مسح الكاش كلها."
    ],
    [
      "Direct mapping",
      3,
      "Direct mapping: line = block number modulo number of lines. Fields: tag, line, offset.",
      "رقم الـLine هو باقي قسمة رقم البلوك على عدد الـLines. كذا Block ممكن يتنافسوا على نفس الـLine حتى لو باقي الكاش فاضي. العنوان Tag ثم Line Index ثم Word/Byte Offset. المقارنة بسيطة لكن Conflict Misses ممكن تكتر."
    ],
    [
      "Fully associative mapping",
      3,
      "Fully associative mapping permits any line. Fields: block tag and offset.",
      "مفيش Line Index في العنوان لأن مفيش خانة ثابتة. نطابق Tag البلوك مع الـTags المؤهلة، والـOffset ما بيتغيّرش. الميزة مرونة المكان، والتكلفة مقارنات أكتر وسياسة لاختيار ضحية عند الامتلاء."
    ],
    [
      "Set-associative mapping",
      3,
      "Set = block number modulo number of sets. A block can occupy any way of that set. Fields: tag, set, offset.",
      "في k-way كل Set فيها k Lines. عدد المجموعات هو عدد الخطوط مقسوم على عدد الطرق. رقم البلوك يحدد Set واحدة؛ نقارن بالـTags داخلها بس. حقول العنوان Tag ثم Set Index ثم Offset."
    ],
    [
      "Address and cache size",
      3,
      "A larger cache can reduce misses but may increase hit time. A small victim cache can retain recently displaced blocks.",
      "Virtual Cache تتعامل مع العنوان الظاهري قبل الترجمة، Physical Cache تستخدم العنوان الفعلي بعدها. كبر الحجم ممكن يقلّل Misses، لكن مش بلا حدود: المقارنة والربط لمساحة أكبر ممكن يزودوا زمن الـHit. Victim Cache صغيرة تحتفظ ببلوكات اتشالت قريب لتخفيف تعارض الـDirect Cache."
    ],
    [
      "LRU, FIFO, LFU and random",
      4,
      "LRU: least recent reference. FIFO: earliest arrival. LFU: fewest references. Random: select an eligible line randomly.",
      "LRU يخرج الأبعد في آخر استخدام؛ FIFO يخرج الأقدم دخولًا حتى لو استخدم دلوقتي؛ LFU يخرج الأقل عدد مراجع؛ Random يختار من المرشحين. في Direct Mapping مفيش اختيار ضحية تانية."
    ],
    [
      "Write-through and write-back",
      4,
      "Write-through updates main memory on every write. Write-back marks a modified line dirty and writes it back when required.",
      "Write-through يحدّث Cache وMemory مع كل كتابة فحالة الذاكرة أبسط، لكن حركة الـBus أعلى. Write-back يعدّل الكاش ويعلّم Dirty؛ عند استبدال البلوك المتعدل يرجّعه للـMemory. مع DMA أو كذا معالج لازم نراعي إن طرف تاني ممكن يشوف نسخة قديمة."
    ],
    [
      "Line size and number of caches",
      4,
      "Line size trades locality against fill cost and line count. Multilevel caches trade hit time against capacity; split caches separate instructions and data.",
      "خط أكبر يستفيد من Spatial Locality، لكن بيسحب بيانات أكتر في الـMiss وبيسيب خطوط أقل عند نفس السعة. L1 صغيرة وسريعة وL2 أكبر تساعد في Misses الأولى. Split بيفصل Instruction Cache عن Data Cache عشان يقل التنافس؛ Unified بيشارك السعة بمرونة."
    ],
    [
      "Address-field recipe",
      5,
      "Offset: log₂(bytes per block). Index: log₂(sets). Tag: address bits minus index and offset bits.",
      "لو الـAddress بالـBytes، عدد بتات الـOffset هو عدد البتات اللي تميّز كل Byte جوّه البلوك. في Direct عدّ الخطوط؛ في Set-associative عدّ المجموعات؛ في Fully Associative مفيش Index. اللي فاضل من العنوان يبقى Tag."
    ]
  ]
};

window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['4'] = {
  "id": "4",
  "chapterId": "5",
  "title": "Chapter 5 · Internal Memory",
  "courseId": "computer-architecture",
  "subtitle": "Internal Memory",
  "subtitleAr": "الذاكرة الداخلية",
  "scope": "Section 5.1 only",
  "scopeNote": "المقرر 5.1 بس، بما فيه شكل 5.3 والـChip Packaging والـInterleaving. بنقف قبل Error Correction. مش هندخل على DDR أو تفاصيل Flash في 5.4.",
  "pdfPath": "materials/arch/Arch_Ch05_Slides.pdf",
  "bookPath": "materials/arch/Arch_Ch05_Book.pdf",
  "bookOnly": false,
  "bookOffset": 164,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "cell",
      "section": "5.1",
      "title": "Semiconductor Cells and RAM",
      "enTitle": "Semiconductor Cells and RAM",
      "titleAr": "خلايا الذاكرة ومعنى RAM",
      "openingQuestion": "إيه اللي يخلي دائرة تنفع تخزّن Bit؟",
      "intro": "الـCell محتاجة حالتين نعرف نفرّق بينهم، وتسمح نضبط الحالة ونقراها. المعلومة ممكن تبقى Charge أو حالة دائرة إلكترونية. كونها Semiconductor مش معناه إنها كلها نفس السرعة أو إنها كلها Volatile.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "Random access وصف طريقة وصول؛ وRAM كاسم متداول نوع Read/write memory.",
      "termTitle": "Semiconductor Cells and RAM in detail",
      "termTitleAr": "خلايا الذاكرة ومعنى RAM بالتفصيل",
      "terms": [
        {
          "term": "Select, control, sense/write",
          "titleAr": "اختيار الخلية وتحديد العملية",
          "ar": "إشارة Select تحدد إن الخلية دي هي المطلوبة، وControl تحدد Read ولا Write. في الـWrite ندخل القيمة اللي عايزينها، وفي الـRead نحسّ بالحالة ونرجّع Bit. العنوان بيتم فكّه عشان يختار الخلايا المطلوبة، مش بيتخزن كجزء من القيمة.",
          "en": "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction.",
          "keys": []
        },
        {
          "term": "Two meanings of random-access memory",
          "titleAr": "اسم لطريقة الوصول واسم لفئة ذاكرة",
          "ar": "المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile.",
          "en": "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: Random access وصف طريقة وصول؛ وRAM كاسم متداول نوع Read/write memory.",
      "deeper": [
        {
          "label": "Original source · 165–168",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            1
          ]
        }
      ],
      "practice": [
        "c5-dr-1",
        "c5-dr-2",
        "c5-pr-1"
      ],
      "memory": [
        {
          "label": "Select, control, sense/write",
          "titleAr": "اختيار الخلية وتحديد العملية",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: إشارة Select تحدد إن الخلية دي هي المطلوبة، وControl تحدد Read ولا Write. في الـWrite ندخل القيمة اللي عايزينها، وفي الـRead نحسّ بالحالة ونرجّع Bit. العنوان بيتم فكّه عشان يختار الخلايا المطلوبة، مش بيتخزن كجزء من القيمة.",
          "cues": [
            "Select, control, sense/write"
          ],
          "answer": "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction."
        },
        {
          "label": "Two meanings of random-access memory",
          "titleAr": "اسم لطريقة الوصول واسم لفئة ذاكرة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile.",
          "cues": [
            "Two meanings of random-access memory"
          ],
          "answer": "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory."
        }
      ],
      "examFocus": "إيه اللي يخلي دائرة تنفع تخزّن Bit؟",
      "examTip": "Random access وصف طريقة وصول؛ وRAM كاسم متداول نوع Read/write memory.",
      "walk": {
        "ref": "c5-pr-1",
        "cue": "",
        "reason": "لا؛ طريقة الوصول والاحتفاظ بالطاقة والقدرة على الكتابة خصائص مختلفة.",
        "contrast": "Two meanings of random-access memory — explain its role.",
        "tip": "المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile.",
        "contrastResult": "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory."
      },
      "pastRefs": []
    },
    {
      "id": "ram-types",
      "section": "5.1",
      "title": "DRAM and SRAM",
      "enTitle": "DRAM and SRAM",
      "titleAr": "الذاكرة الديناميكية والثابتة",
      "openingQuestion": "لو الاتنين بيخزّنوا صفر وواحد، ليه في نوع محتاج Refresh؟",
      "intro": "الاختلاف في اللي بيمثّل الـBit جوّه الخلية، مش في إن الكمبيوتر بيقرا Bits مختلفة. التكوين ده هو اللي يفسّر السرعة والمساحة والتكلفة والتطبيق.",
      "bridge": "بعد ما عرفنا وظائف الـCell، غيّر طريقة حفظ الحالة وشوف النتيجة على النظام كله.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "الاتنين محتاجين كهربا. Static معناها مش محتاجة Refresh دوري، مش إن محتواها دايم.",
      "termTitle": "DRAM and SRAM in detail",
      "termTitleAr": "الذاكرة الديناميكية والثابتة بالتفصيل",
      "terms": [
        {
          "term": "Dynamic RAM",
          "titleAr": "شحنة بتسرّب مع الوقت",
          "ar": "الـBit بتمثّلها شحنة على Capacitor. الـSense Circuit تميّز الشحنة مقارنة بحد معيّن وتحوّلها لواحد أو صفر. الشحنة بتتسرّب فبنعمل Refresh حتى من غير قراءة. القراءة التقليدية بتستدعي استعادة الشحنة كمان. الخلية صغيرة وكثافتها عالية؛ مناسبة للـMain Memory.",
          "en": "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory.",
          "keys": []
        },
        {
          "term": "Static RAM",
          "titleAr": "دائرة مستقرة في واحدة من حالتين",
          "ar": "تغذية راجعة جوّه الخلية بتحافظ على واحدة من حالتين طول ما فيه كهربا. مش محتاجة Refresh، والوصول ليها سريع. الخلية محتاجة عناصر أكتر، فمساحتها أكبر وتكلفة الـBit أعلى. عشان كده بنشوفها في الـCache الصغيرة السريعة.",
          "en": "SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM.",
          "keys": []
        },
        {
          "term": "Analog storage vs. digital state",
          "titleAr": "فرق فيزيائي مش اختلاف في نوع البيانات",
          "ar": "لما السؤال يقول DRAM analog، المقصود كمية الشحنة نفسها مستمرة. الإلكترونيات تقرر منها 0 أو 1. SRAM digital لأن التخزين نفسه حالة من حالتين ثابتتين. مش معنى الكلام إن DRAM بتسلّم رقم عشري للـCPU.",
          "en": "Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: الاتنين محتاجين كهربا. Static معناها مش محتاجة Refresh دوري، مش إن محتواها دايم.",
      "deeper": [
        {
          "label": "Original source · 167–169",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            2
          ]
        }
      ],
      "practice": [
        "c5-dr-3",
        "c5-dr-4",
        "c5-dr-5",
        "c5-pr-2"
      ],
      "memory": [
        {
          "label": "Dynamic RAM",
          "titleAr": "شحنة بتسرّب مع الوقت",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـBit بتمثّلها شحنة على Capacitor. الـSense Circuit تميّز الشحنة مقارنة بحد معيّن وتحوّلها لواحد أو صفر. الشحنة بتتسرّب فبنعمل Refresh حتى من غير قراءة. القراءة التقليدية بتستدعي استعادة الشحنة كمان. الخلية صغيرة وكثافتها عالية؛ مناسبة للـMain Memory.",
          "cues": [
            "Dynamic RAM"
          ],
          "answer": "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory."
        },
        {
          "label": "Static RAM",
          "titleAr": "دائرة مستقرة في واحدة من حالتين",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: تغذية راجعة جوّه الخلية بتحافظ على واحدة من حالتين طول ما فيه كهربا. مش محتاجة Refresh، والوصول ليها سريع. الخلية محتاجة عناصر أكتر، فمساحتها أكبر وتكلفة الـBit أعلى. عشان كده بنشوفها في الـCache الصغيرة السريعة.",
          "cues": [
            "Static RAM"
          ],
          "answer": "SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM."
        },
        {
          "label": "Analog storage vs. digital state",
          "titleAr": "فرق فيزيائي مش اختلاف في نوع البيانات",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لما السؤال يقول DRAM analog، المقصود كمية الشحنة نفسها مستمرة. الإلكترونيات تقرر منها 0 أو 1. SRAM digital لأن التخزين نفسه حالة من حالتين ثابتتين. مش معنى الكلام إن DRAM بتسلّم رقم عشري للـCPU.",
          "cues": [
            "Analog storage vs. digital state"
          ],
          "answer": "Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable."
        }
      ],
      "examFocus": "لو الاتنين بيخزّنوا صفر وواحد، ليه في نوع محتاج Refresh؟",
      "examTip": "الاتنين محتاجين كهربا. Static معناها مش محتاجة Refresh دوري، مش إن محتواها دايم.",
      "walk": {
        "ref": "c5-pr-2",
        "cue": "",
        "reason": "SRAM ثابتة طول وجود الكهرباء، مش بعد قطعها.",
        "contrast": "Analog storage vs. digital state — explain its role.",
        "tip": "لما السؤال يقول DRAM analog، المقصود كمية الشحنة نفسها مستمرة. الإلكترونيات تقرر منها 0 أو 1. SRAM digital لأن التخزين نفسه حالة من حالتين ثابتتين. مش معنى الكلام إن DRAM بتسلّم رقم عشري للـCPU.",
        "contrastResult": "Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable."
      },
      "pastRefs": []
    },
    {
      "id": "rom",
      "section": "5.1",
      "title": "ROM and Read-mostly Memory",
      "enTitle": "ROM and Read-mostly Memory",
      "titleAr": "الذاكرة الدائمة وطرق مسحها",
      "openingQuestion": "لو الـPower اتقطعت، البرنامج اللي هيبدأ الجهاز جاي منين؟",
      "intro": "الـROM Family غير متطايرة. الميزة إن السوفتوير أو البيانات الثابتة موجودة من أول التشغيل. الاختيار بين الأنواع بيتحدد بوقت وطريقة البرمجة والمسح وحجم الجزء اللي يتغيّر.",
      "bridge": "RAM مناسبة للشغل اللي بيتحدّث باستمرار. هنا المطلوب محتوى ثابت أو بيتغيّر على فترات.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "قارن EPROM وEEPROM وFlash بطريقة المسح ووحدته، مش بالاسم بس.",
      "termTitle": "ROM and Read-mostly Memory in detail",
      "termTitleAr": "الذاكرة الدائمة وطرق مسحها بالتفصيل",
      "terms": [
        {
          "term": "ROM and PROM",
          "titleAr": "تصنيع ثابت ولا برمجة مرة واحدة؟",
          "ar": "Mask ROM النمط بيتحدد وقت التصنيع؛ مفيد للكميات الكبيرة بس الغلطة مكلفة. PROM تتبرمج كهربائيًا مرة بعد التصنيع. أمثلة الكتاب: Firmware أو Microprograms، برامج ووظائف مكتبية دائمة، وجداول ثابتة.",
          "en": "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing.",
          "keys": []
        },
        {
          "term": "EPROM",
          "titleAr": "مسح بالضوء قبل إعادة الكتابة",
          "ar": "لإعادة برمجتها نستخدم UV يمسح محتوى الشريحة كلها وبعدين نبرمج من جديد. مش مناسبة لتغيير Byte صغيرة وهي شغّالة من غير إجراءات مسح.",
          "en": "EPROM is erased by ultraviolet light as a whole chip and then reprogrammed.",
          "keys": []
        },
        {
          "term": "EEPROM and flash",
          "titleAr": "مسح كهربائي بوحدات مختلفة",
          "ar": "EEPROM بتسمح بتحديث أجزاء صغيرة كهربائيًا حسب الجهاز، التقليدي على مستوى Byte. Flash برضه كهربائي لكن المسح بيحصل عادة في Blocks، مش Byte منفردة. ده يسمح بكثافة وسرعة مسح كتلي أحسن.",
          "en": "EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: قارن EPROM وEEPROM وFlash بطريقة المسح ووحدته، مش بالاسم بس.",
      "deeper": [
        {
          "label": "Original source · 169–171",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            3
          ]
        }
      ],
      "practice": [
        "c5-dr-6",
        "c5-dr-7",
        "c5-pr-3"
      ],
      "memory": [
        {
          "label": "ROM and PROM",
          "titleAr": "تصنيع ثابت ولا برمجة مرة واحدة؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Mask ROM النمط بيتحدد وقت التصنيع؛ مفيد للكميات الكبيرة بس الغلطة مكلفة. PROM تتبرمج كهربائيًا مرة بعد التصنيع. أمثلة الكتاب: Firmware أو Microprograms، برامج ووظائف مكتبية دائمة، وجداول ثابتة.",
          "cues": [
            "ROM and PROM"
          ],
          "answer": "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing."
        },
        {
          "label": "EPROM",
          "titleAr": "مسح بالضوء قبل إعادة الكتابة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لإعادة برمجتها نستخدم UV يمسح محتوى الشريحة كلها وبعدين نبرمج من جديد. مش مناسبة لتغيير Byte صغيرة وهي شغّالة من غير إجراءات مسح.",
          "cues": [
            "EPROM"
          ],
          "answer": "EPROM is erased by ultraviolet light as a whole chip and then reprogrammed."
        },
        {
          "label": "EEPROM and flash",
          "titleAr": "مسح كهربائي بوحدات مختلفة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: EEPROM بتسمح بتحديث أجزاء صغيرة كهربائيًا حسب الجهاز، التقليدي على مستوى Byte. Flash برضه كهربائي لكن المسح بيحصل عادة في Blocks، مش Byte منفردة. ده يسمح بكثافة وسرعة مسح كتلي أحسن.",
          "cues": [
            "EEPROM and flash"
          ],
          "answer": "EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks."
        }
      ],
      "examFocus": "لو الـPower اتقطعت، البرنامج اللي هيبدأ الجهاز جاي منين؟",
      "examTip": "قارن EPROM وEEPROM وFlash بطريقة المسح ووحدته، مش بالاسم بس.",
      "walk": {
        "ref": "c5-pr-3",
        "cue": "",
        "reason": "Flash تمسح Block؛ PROM مرة واحدة وEPROM بالـUV.",
        "contrast": "EEPROM and flash — explain its role.",
        "tip": "EEPROM بتسمح بتحديث أجزاء صغيرة كهربائيًا حسب الجهاز، التقليدي على مستوى Byte. Flash برضه كهربائي لكن المسح بيحصل عادة في Blocks، مش Byte منفردة. ده يسمح بكثافة وسرعة مسح كتلي أحسن.",
        "contrastResult": "EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks."
      },
      "pastRefs": []
    },
    {
      "id": "chip-layout",
      "section": "5.1",
      "title": "Chip Logic, Pins and Modules",
      "enTitle": "Chip Logic, Pins and Modules",
      "titleAr": "تنظيم الشريحة والأطراف وبناء الذاكرة",
      "openingQuestion": "إزاي 11 خط عنوان يختاروا من أكتر من أربعة مليون مكان؟",
      "intro": "شكل 5.3 لشريحة 16 Mbit منظّمة أربع مليون Word، كل Word أربع Bits. السر إن نفس أطراف العنوان بتتستخدم في وقتين مختلفين، مرة للـRow ومرة للـColumn.",
      "bridge": "عرفنا الخلية من جوّه؛ دلوقتي هنشوف إزاي متحكم الذاكرة يوصلها من برّه.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "فرّق بين عدد الإشارات المختلفة وعدد الـPins الفعلية. الصف والعمود بيتبعتوا على نفس الخطوط.",
      "termTitle": "Chip Logic, Pins and Modules in detail",
      "termTitleAr": "تنظيم الشريحة والأطراف وبناء الذاكرة بالتفصيل",
      "terms": [
        {
          "term": "A0–A10, RAS and CAS",
          "titleAr": "العنوان على مرحلتين",
          "ar": "الـ11 Address Pins تشيل رقم الصف وتتمسّك مع RAS، وبعدها تشيل رقم العمود وتتمسّك مع CAS. كل مجموعة 11 Bits بتختار من 2048 إمكانية، فالتوليفتين مع بعض بيدّوا 22 Address Bits منطقيين.",
          "en": "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column.",
          "keys": []
        },
        {
          "term": "D1–D4, WE and OE",
          "titleAr": "القيمة واتجاه حركة البيانات",
          "ar": "D1–D4 تنقل الأربع Bits مع بعض: مدخل في الكتابة ومخرج في القراءة. WE بيمكّن الكتابة، وOE بيمكّن إخراج البيانات. في المصدر Vcc للتغذية وVss للأرضي مذكورين في النص مش مرسومين في شكل 5.3. Refresh Counter وDecoders أجزاء داخلية، مش Pins.",
          "en": "D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground.",
          "keys": []
        },
        {
          "term": "Packaging, chip select and expansion",
          "titleAr": "تركيب الشرائح مع بعض",
          "ar": "في رسومات الـPackage الـPin ممكن يبقى تغذية أو Address أو Data أو Control أو NC من غير توصيل. في الـModule، شرائح متوازية على نفس العنوان تزود عرض الكلمة، ومجموعات تتختار بـChip Select تزود عدد الأماكن. ماتضربش العرض والعمق من غير ما تعرف محتاج تزود أنهي بُعد.",
          "en": "Parallel chips increase word width; decoded chip selection expands address depth. NC denotes a pin not connected internally.",
          "keys": [],
          "sourceFigure": "5.4"
        },
        {
          "term": "Interleaved banks",
          "titleAr": "بنوك مستقلة تسمح بتداخل الوصول",
          "ar": "وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها.",
          "en": "Interleaving distributes accesses across independently operating banks to increase sustained throughput.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: فرّق بين عدد الإشارات المختلفة وعدد الـPins الفعلية. الصف والعمود بيتبعتوا على نفس الخطوط.",
      "deeper": [
        {
          "label": "Original source · 171–174",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            4
          ]
        }
      ],
      "practice": [
        "c5-dr-8",
        "c5-pr-4",
        "check-5-chip-layout"
      ],
      "memory": [
        {
          "label": "A0–A10, RAS and CAS",
          "titleAr": "العنوان على مرحلتين",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـ11 Address Pins تشيل رقم الصف وتتمسّك مع RAS، وبعدها تشيل رقم العمود وتتمسّك مع CAS. كل مجموعة 11 Bits بتختار من 2048 إمكانية، فالتوليفتين مع بعض بيدّوا 22 Address Bits منطقيين.",
          "cues": [
            "A0–A10, RAS and CAS"
          ],
          "answer": "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column."
        },
        {
          "label": "D1–D4, WE and OE",
          "titleAr": "القيمة واتجاه حركة البيانات",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: D1–D4 تنقل الأربع Bits مع بعض: مدخل في الكتابة ومخرج في القراءة. WE بيمكّن الكتابة، وOE بيمكّن إخراج البيانات. في المصدر Vcc للتغذية وVss للأرضي مذكورين في النص مش مرسومين في شكل 5.3. Refresh Counter وDecoders أجزاء داخلية، مش Pins.",
          "cues": [
            "D1–D4, WE and OE"
          ],
          "answer": "D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground."
        },
        {
          "label": "Packaging, chip select and expansion",
          "titleAr": "تركيب الشرائح مع بعض",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في رسومات الـPackage الـPin ممكن يبقى تغذية أو Address أو Data أو Control أو NC من غير توصيل. في الـModule، شرائح متوازية على نفس العنوان تزود عرض الكلمة، ومجموعات تتختار بـChip Select تزود عدد الأماكن. ماتضربش العرض والعمق من غير ما تعرف محتاج تزود أنهي بُعد.",
          "cues": [
            "Packaging, chip select and expansion"
          ],
          "answer": "Parallel chips increase word width; decoded chip selection expands address depth. NC denotes a pin not connected internally."
        },
        {
          "label": "Interleaved banks",
          "titleAr": "بنوك مستقلة تسمح بتداخل الوصول",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها.",
          "cues": [
            "Interleaved banks"
          ],
          "answer": "Interleaving distributes accesses across independently operating banks to increase sustained throughput."
        }
      ],
      "examFocus": "إزاي 11 خط عنوان يختاروا من أكتر من أربعة مليون مكان؟",
      "examTip": "فرّق بين عدد الإشارات المختلفة وعدد الـPins الفعلية. الصف والعمود بيتبعتوا على نفس الخطوط.",
      "walk": {
        "ref": "c5-pr-4",
        "cue": "",
        "reason": "CAS للعمود. WE للكتابة وOE لتمكين الخرج وD4 خط Data.",
        "contrast": "Interleaved banks — explain its role.",
        "tip": "وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها.",
        "contrastResult": "Interleaving distributes accesses across independently operating banks to increase sustained throughput."
      },
      "cases": [
        {
          "id": "chip-worked",
          "title": "Figure 5.3 · DRAM organization",
          "titleAr": "مثال المحاضرة: نحسب السعة وعدد الأطراف",
          "source": "Supplied book · Figure 5.3",
          "link": null,
          "given": "2048 rows, 2048 columns, four data bits per addressed location.",
          "question": "Find logical address width, physical address pins and capacity.",
          "read": "ابدأ بعدد الأماكن مش بعدد البتات الكلي. بعدين اضرب في عرض كل مكان.",
          "steps": [
            {
              "label": "1 · Locations",
              "titleAr": "كام مكان؟",
              "en": "2048 × 2048 = 4,194,304 addressed locations.",
              "ar": "كل صف ممكن يتقاطع مع أي عمود."
            },
            {
              "label": "2 · Pins",
              "titleAr": "كام خط؟",
              "en": "22 logical address bits; 11 multiplexed address pins.",
              "ar": "نبعت 11 للصف ثم 11 للعمود. RAS وCAS بيميزوا التوقيتين."
            },
            {
              "label": "3 · Capacity",
              "titleAr": "نحوّل من أماكن لسعة",
              "en": "4,194,304 × 4 bits = 16 Mibit = 2 MiB.",
              "ar": "كل مكان أربع Bits، مش أربع Bytes. اقسم عدد البتات على 8 عشان تطلع Bytes."
            }
          ],
          "tables": [],
          "check": "Four data pins, eleven address pins; control and power pins are additional.",
          "figure": "5.3"
        }
      ],
      "leadFigure": "5.3",
      "pastRefs": []
    }
  ],
  "slides": [
    {
      "num": 1,
      "sourcePage": 1,
      "sourceEnd": 4,
      "nbPages": [
        1,
        2,
        3,
        4
      ],
      "topicId": "cell",
      "title": "Semiconductor Cells and RAM",
      "points": [
        {
          "term": "Semiconductor Cells and RAM",
          "desc": "الـCell محتاجة حالتين نعرف نفرّق بينهم، وتسمح نضبط الحالة ونقراها. المعلومة ممكن تبقى Charge أو حالة دائرة إلكترونية. كونها Semiconductor مش معناه إنها كلها نفس السرعة أو إنها كلها Volatile."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction.",
            "ar": "إشارة Select تحدد إن الخلية دي هي المطلوبة، وControl تحدد Read ولا Write. في الـWrite ندخل القيمة اللي عايزينها، وفي الـRead نحسّ بالحالة ونرجّع Bit. العنوان بيتم فكّه عشان يختار الخلايا المطلوبة، مش بيتخزن كجزء من القيمة."
          },
          {
            "en": "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory.",
            "ar": "المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile."
          }
        ]
      }
    },
    {
      "num": 2,
      "sourcePage": 5,
      "sourceEnd": 8,
      "nbPages": [
        3,
        4,
        5
      ],
      "topicId": "ram-types",
      "title": "DRAM and SRAM",
      "points": [
        {
          "term": "DRAM and SRAM",
          "desc": "الاختلاف في اللي بيمثّل الـBit جوّه الخلية، مش في إن الكمبيوتر بيقرا Bits مختلفة. التكوين ده هو اللي يفسّر السرعة والمساحة والتكلفة والتطبيق."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory.",
            "ar": "الـBit بتمثّلها شحنة على Capacitor. الـSense Circuit تميّز الشحنة مقارنة بحد معيّن وتحوّلها لواحد أو صفر. الشحنة بتتسرّب فبنعمل Refresh حتى من غير قراءة. القراءة التقليدية بتستدعي استعادة الشحنة كمان. الخلية صغيرة وكثافتها عالية؛ مناسبة للـMain Memory."
          },
          {
            "en": "SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM.",
            "ar": "تغذية راجعة جوّه الخلية بتحافظ على واحدة من حالتين طول ما فيه كهربا. مش محتاجة Refresh، والوصول ليها سريع. الخلية محتاجة عناصر أكتر، فمساحتها أكبر وتكلفة الـBit أعلى. عشان كده بنشوفها في الـCache الصغيرة السريعة."
          }
        ]
      }
    },
    {
      "num": 3,
      "sourcePage": 9,
      "sourceEnd": 11,
      "nbPages": [
        5,
        6,
        7
      ],
      "topicId": "rom",
      "title": "ROM and Read-mostly Memory",
      "points": [
        {
          "term": "ROM and Read-mostly Memory",
          "desc": "الـROM Family غير متطايرة. الميزة إن السوفتوير أو البيانات الثابتة موجودة من أول التشغيل. الاختيار بين الأنواع بيتحدد بوقت وطريقة البرمجة والمسح وحجم الجزء اللي يتغيّر."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing.",
            "ar": "Mask ROM النمط بيتحدد وقت التصنيع؛ مفيد للكميات الكبيرة بس الغلطة مكلفة. PROM تتبرمج كهربائيًا مرة بعد التصنيع. أمثلة الكتاب: Firmware أو Microprograms، برامج ووظائف مكتبية دائمة، وجداول ثابتة."
          },
          {
            "en": "EPROM is erased by ultraviolet light as a whole chip and then reprogrammed.",
            "ar": "لإعادة برمجتها نستخدم UV يمسح محتوى الشريحة كلها وبعدين نبرمج من جديد. مش مناسبة لتغيير Byte صغيرة وهي شغّالة من غير إجراءات مسح."
          }
        ]
      }
    },
    {
      "num": 4,
      "sourcePage": 12,
      "sourceEnd": 16,
      "nbPages": [
        7,
        8,
        9,
        10
      ],
      "topicId": "chip-layout",
      "title": "Chip Logic, Pins and Modules",
      "points": [
        {
          "term": "Chip Logic, Pins and Modules",
          "desc": "شكل 5.3 لشريحة 16 Mbit منظّمة أربع مليون Word، كل Word أربع Bits. السر إن نفس أطراف العنوان بتتستخدم في وقتين مختلفين، مرة للـRow ومرة للـColumn."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column.",
            "ar": "الـ11 Address Pins تشيل رقم الصف وتتمسّك مع RAS، وبعدها تشيل رقم العمود وتتمسّك مع CAS. كل مجموعة 11 Bits بتختار من 2048 إمكانية، فالتوليفتين مع بعض بيدّوا 22 Address Bits منطقيين."
          },
          {
            "en": "D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground.",
            "ar": "D1–D4 تنقل الأربع Bits مع بعض: مدخل في الكتابة ومخرج في القراءة. WE بيمكّن الكتابة، وOE بيمكّن إخراج البيانات. في المصدر Vcc للتغذية وVss للأرضي مذكورين في النص مش مرسومين في شكل 5.3. Refresh Counter وDecoders أجزاء داخلية، مش Pins."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Semiconductor Cells and RAM",
      "Random access وصف طريقة وصول؛ وRAM كاسم متداول نوع Read/write memory.",
      "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction."
    ],
    [
      "DRAM and SRAM",
      "الاتنين محتاجين كهربا. Static معناها مش محتاجة Refresh دوري، مش إن محتواها دايم.",
      "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory."
    ],
    [
      "ROM and Read-mostly Memory",
      "قارن EPROM وEEPROM وFlash بطريقة المسح ووحدته، مش بالاسم بس.",
      "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing."
    ],
    [
      "Chip Logic, Pins and Modules",
      "فرّق بين عدد الإشارات المختلفة وعدد الـPins الفعلية. الصف والعمود بيتبعتوا على نفس الخطوط.",
      "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column."
    ]
  ],
  "overview": {
    "title": "What ties this chapter together?",
    "arTitle": "إيه الفكرة اللي بتربط أجزاء الفصل؟",
    "paragraphs": [
      "الذاكرة مش مجرد أرقام ليها عناوين. عشان Bit واحدة تفضل موجودة لازم يبقى فيه Cell ليها حالتين، وطريقة نختارها، وطريق نقرا منها أو نكتب فيها.",
      "هنبدأ بالخلية، وبعدها نشوف ليه DRAM مناسبة للسعة الكبيرة وSRAM للكاش، وإزاي آلاف الصفوف والأعمدة بتتوصّل بعدد محدود من الـPins."
    ],
    "english": "Follow a bit from its storage cell to an addressed word and then to a memory module.",
    "route": [
      [
        "5.1",
        "Semiconductor Cells and RAM",
        "خلايا الذاكرة ومعنى RAM",
        "cell",
        "إيه اللي يخلي دائرة تنفع تخزّن Bit؟"
      ],
      [
        "5.1",
        "DRAM and SRAM",
        "الذاكرة الديناميكية والثابتة",
        "ram-types",
        "لو الاتنين بيخزّنوا صفر وواحد، ليه في نوع محتاج Refresh؟"
      ],
      [
        "5.1",
        "ROM and Read-mostly Memory",
        "الذاكرة الدائمة وطرق مسحها",
        "rom",
        "لو الـPower اتقطعت، البرنامج اللي هيبدأ الجهاز جاي منين؟"
      ],
      [
        "5.1",
        "Chip Logic, Pins and Modules",
        "تنظيم الشريحة والأطراف وبناء الذاكرة",
        "chip-layout",
        "إزاي 11 خط عنوان يختاروا من أكتر من أربعة مليون مكان؟"
      ]
    ]
  },
  "problemsId": "chip-layout",
  "figureAtlas": {
    "src": "../../materials/arch/COA_Assigned_Figures.webp",
    "width": 3072,
    "height": 2240
  },
  "figures": {
    "5.3": {
      "number": "5.3",
      "title": "Typical 16-Mbit DRAM",
      "captionAr": "الـAddress Pins على الشمال بتتشارك بين الصف والعمود. فوق إشارات التوقيت والتحكم، وعلى اليمين D1–D4 للمحتوى.",
      "source": "../../materials/arch/Arch_Ch05_Slides.pdf#page=12",
      "rect": [
        2048,
        0,
        1000,
        750
      ]
    },
    "5.4": {
      "number": "5.4",
      "title": "Memory chip pin packages",
      "captionAr": "دي رسمة أطراف الـPackage، غير شكل 5.3 اللي بيرسم المنطق الداخلي. راجع اتجاه خطوط العنوان والـData وأطراف التغذية.",
      "source": "../../materials/arch/Arch_Ch05_Slides.pdf#page=13",
      "rect": [
        0,
        890,
        1000,
        579
      ]
    }
  },
  "videoCoverage": {
    "note": "المقاطع تساعد في الـRAM والـROM وتنظيم الذاكرة. راجع بنفسك أسماء ووظائف أطراف شكل 5.3 والـInterleaving؛ ماتعتمدش على الفيديو وحده.",
    "videos": [
      {
        "title": "Chapter 5 · Memory organization → semiconductor cells",
        "originalTitle": "COA |Chapter 05 Internal Memory Part 01 | Organization  بالعربي",
        "scopeLabel": "Memory organization → semiconductor cells",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "39:57",
        "url": "https://www.youtube.com/watch?v=yrxLtLj8sJQ"
      },
      {
        "title": "Chapter 5 · DRAM storage and refresh → SRAM comparison",
        "originalTitle": "COA |Chapter 05 Internal Memory Part 03 | DRAM - SRAM  بالعربي",
        "scopeLabel": "DRAM storage and refresh → SRAM comparison",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "20:12",
        "url": "https://www.youtube.com/watch?v=PAeflaO2_xQ"
      },
      {
        "title": "Chapter 5 · ROM → rewritable nonvolatile families",
        "originalTitle": "COA |Chapter 05 Internal Memory Part 04 | ROM Family  بالعربي",
        "scopeLabel": "ROM → rewritable nonvolatile families",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "20:56",
        "url": "https://www.youtube.com/watch?v=FIQ8Zkyb8v0"
      },
      {
        "title": "Chapter 5 · Chip capacity → module expansion",
        "originalTitle": "COA |Chapter 05 Internal Memory Part 05 | Memory Expansion  بالعربي",
        "scopeLabel": "Chip capacity → module expansion",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "42:56",
        "url": "https://www.youtube.com/watch?v=LgrENuq2-do"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['5'] = {
  "id": "5",
  "lectureId": "4",
  "title": "Chapter 5 · Internal Memory",
  "shortTitle": "Chapter 5 · Internal Memory",
  "shortTab": "Chapter 5",
  "kicker": "CS221 · Section 5.1 only",
  "lessonUrl": "lesson.html?lecture=4",
  "summaryUrl": "summary.html?lecture=4",
  "questions": [
    {
      "id": "c5-dr-1",
      "num": "5.1",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "What are the key properties of a semiconductor memory cell?",
      "modelAnswerEn": [
        "Two distinguishable states represent 0 and 1. The cell can be set to a state and sensed to read that state."
      ],
      "whyPoints": [
        "ابدأ بالحالتين ثم الكتابة والقراية. القدرة على الـRefresh مش صفة لازمة لكل الأنواع."
      ],
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · §5.1: Semiconductor Cells and RAM",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-2",
      "num": "5.2",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "What are two interpretations of random-access memory?",
      "modelAnswerEn": [
        "An access method: an address selects a location with approximately independent access time.",
        "A conventional device term: readily readable/writable, usually volatile semiconductor memory (RAM)."
      ],
      "whyPoints": [
        "ROM ممكن تتقري Random Access بمعنى طريقة الوصول، لكن مش RAM بمعنى الذاكرة القابلة للكتابة بسهولة."
      ],
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · §5.1: Semiconductor Cells and RAM",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-3",
      "num": "5.3",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "How do DRAM and SRAM differ in application?",
      "modelAnswerEn": [
        "High-density, lower-cost DRAM is normally used for main memory. Faster, costlier SRAM is normally used for cache."
      ],
      "whyPoints": [
        "اربط الاستخدام بسبب واضح: سعة وتكلفة مقابل زمن وصول."
      ],
      "topicId": "ram-types",
      "slide": 2,
      "origin": "Chapter 5 · §5.1: DRAM and SRAM",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-4",
      "num": "5.4",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "Compare the speed, size, and cost of DRAM and SRAM.",
      "modelAnswerEn": [
        "DRAM: slower, smaller cell/higher density, lower cost per bit, requires refresh.",
        "SRAM: faster, larger cell/lower density, higher cost per bit, no periodic refresh. Both are volatile."
      ],
      "whyPoints": [
        "Size هنا وضّح إنك بتتكلم عن مساحة الـCell أو الكثافة، مش إن كل شريحة DRAM أبعاد جسمها أكبر."
      ],
      "topicId": "ram-types",
      "slide": 2,
      "origin": "Chapter 5 · §5.1: DRAM and SRAM",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-5",
      "num": "5.5",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "Why is one type of RAM considered analog and the other digital?",
      "modelAnswerEn": [
        "A DRAM cell stores a continuous amount of charge that is sensed as a bit. An SRAM cell stores a bit in one of two stable circuit states."
      ],
      "whyPoints": [
        "الاختلاف في التخزين الفيزيائي، والاتنين بيقدّموا Digital Data."
      ],
      "topicId": "ram-types",
      "slide": 2,
      "origin": "Chapter 5 · §5.1: DRAM and SRAM",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-6",
      "num": "5.6",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "What are some applications of ROM?",
      "modelAnswerEn": [
        "Firmware/boot code, microprograms, fixed library routines, and permanent lookup tables."
      ],
      "whyPoints": [
        "اختار أمثلة يكون فيها المحتوى محتاج يفضل موجود بعد فصل الكهرباء."
      ],
      "topicId": "rom",
      "slide": 3,
      "origin": "Chapter 5 · §5.1: ROM and Read-mostly Memory",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-7",
      "num": "5.7",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "What are the differences among EPROM, EEPROM, and flash memory?",
      "modelAnswerEn": [
        "EPROM: ultraviolet whole-chip erasure, then reprogramming.",
        "EEPROM: electrically erasable and rewritable in small units, traditionally bytes.",
        "Flash: electrical block erasure; well suited to dense nonvolatile storage."
      ],
      "whyPoints": [
        "Flash مش متطايرة ومش UV. قارن أداة المسح وحجم الجزء اللي بيتمسح."
      ],
      "topicId": "rom",
      "slide": 3,
      "origin": "Chapter 5 · §5.1: ROM and Read-mostly Memory",
      "lectureId": "4"
    },
    {
      "id": "c5-dr-8",
      "num": "5.8",
      "section": "Sheet 5",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 5",
      "type": "essay",
      "q": "Explain the function of each pin in Figure 5.3.",
      "modelAnswerEn": [
        "A0–A10: multiplexed row and column address inputs.",
        "RAS and CAS: capture/select the row and column respectively.",
        "WE: enable a write. OE: enable the data output for a read.",
        "D1–D4: four bidirectional data bits. Vcc/Vss supply power/ground (mentioned in the text, not drawn in the figure)."
      ],
      "whyPoints": [
        "ما تعدّش Refresh Counter وDecoder كـPins. اتبع الأسهم اللي داخلة وخارجة من حدود الشريحة."
      ],
      "topicId": "chip-layout",
      "slide": 4,
      "origin": "Chapter 5 · §5.1: Chip Logic, Pins and Modules",
      "lectureId": "4"
    },
    {
      "id": "c5-pr-1",
      "num": "1",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "tf",
      "q": "Does random access always mean volatile writable RAM?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "whyPoints": [
        "لا؛ طريقة الوصول والاحتفاظ بالطاقة والقدرة على الكتابة خصائص مختلفة."
      ],
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · Semiconductor Cells and RAM",
      "lectureId": "4"
    },
    {
      "id": "c5-pr-2",
      "num": "2",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which statement is correct about powered SRAM?",
      "options": [
        "Periodic refresh is needed",
        "It retains the stored state without periodic refresh",
        "Its data is permanent after power-off",
        "It stores each bit as capacitor charge"
      ],
      "correct": 1,
      "whyPoints": [
        "SRAM ثابتة طول وجود الكهرباء، مش بعد قطعها."
      ],
      "topicId": "ram-types",
      "slide": 2,
      "origin": "Chapter 5 · DRAM and SRAM",
      "lectureId": "4"
    },
    {
      "id": "c5-pr-3",
      "num": "3",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which family normally erases electrically in blocks?",
      "options": [
        "EPROM",
        "Mask ROM",
        "Flash",
        "PROM"
      ],
      "correct": 2,
      "whyPoints": [
        "Flash تمسح Block؛ PROM مرة واحدة وEPROM بالـUV."
      ],
      "topicId": "rom",
      "slide": 3,
      "origin": "Chapter 5 · ROM and Read-mostly Memory",
      "lectureId": "4"
    },
    {
      "id": "c5-pr-4",
      "num": "4",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "In Figure 5.3, which signal selects the column-address phase?",
      "options": [
        "WE",
        "CAS",
        "OE",
        "D4"
      ],
      "correct": 1,
      "whyPoints": [
        "CAS للعمود. WE للكتابة وOE لتمكين الخرج وD4 خط Data."
      ],
      "topicId": "chip-layout",
      "slide": 4,
      "origin": "Chapter 5 · Chip Logic, Pins and Modules",
      "lectureId": "4"
    },
    {
      "id": "check-5-chip-layout",
      "num": "chip-layout",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Interleaved banks in the context of Chip Logic, Pins and Modules.",
      "type": "essay",
      "modelAnswerEn": [
        "Interleaving distributes accesses across independently operating banks to increase sustained throughput."
      ],
      "whyPoints": [
        "وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها."
      ],
      "slide": 4,
      "topicId": "chip-layout",
      "origin": "Section 5.1 only",
      "lectureId": "4"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['4'] = {
  "title": "Internal Memory",
  "badgeCode": "CS221 · CH 5",
  "shortTitle": "Chapter 5 · Internal Memory",
  "lessonUrl": "lesson.html?lecture=4",
  "masteryUrl": "quiz.html?chapter=5&set=doctor",
  "questionHeading": "Professor’s Sheet · Suggested Short Answers",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Compare the terms",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "Semiconductor Cells and RAM",
      "tag": "§5.1",
      "enPoints": [
        "Select, control, sense/write: A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction.",
        "Two meanings of random-access memory: Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory."
      ],
      "arPoints": [
        "إشارة Select تحدد إن الخلية دي هي المطلوبة، وControl تحدد Read ولا Write. في الـWrite ندخل القيمة اللي عايزينها، وفي الـRead نحسّ بالحالة ونرجّع Bit. العنوان بيتم فكّه عشان يختار الخلايا المطلوبة، مش بيتخزن كجزء من القيمة.",
        "المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile."
      ]
    },
    {
      "term": "DRAM and SRAM",
      "tag": "§5.1",
      "enPoints": [
        "Dynamic RAM: DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory.",
        "Static RAM: SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM.",
        "Analog storage vs. digital state: Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable."
      ],
      "arPoints": [
        "الـBit بتمثّلها شحنة على Capacitor. الـSense Circuit تميّز الشحنة مقارنة بحد معيّن وتحوّلها لواحد أو صفر. الشحنة بتتسرّب فبنعمل Refresh حتى من غير قراءة. القراءة التقليدية بتستدعي استعادة الشحنة كمان. الخلية صغيرة وكثافتها عالية؛ مناسبة للـMain Memory.",
        "تغذية راجعة جوّه الخلية بتحافظ على واحدة من حالتين طول ما فيه كهربا. مش محتاجة Refresh، والوصول ليها سريع. الخلية محتاجة عناصر أكتر، فمساحتها أكبر وتكلفة الـBit أعلى. عشان كده بنشوفها في الـCache الصغيرة السريعة.",
        "لما السؤال يقول DRAM analog، المقصود كمية الشحنة نفسها مستمرة. الإلكترونيات تقرر منها 0 أو 1. SRAM digital لأن التخزين نفسه حالة من حالتين ثابتتين. مش معنى الكلام إن DRAM بتسلّم رقم عشري للـCPU."
      ]
    },
    {
      "term": "ROM and Read-mostly Memory",
      "tag": "§5.1",
      "enPoints": [
        "ROM and PROM: ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing.",
        "EPROM: EPROM is erased by ultraviolet light as a whole chip and then reprogrammed.",
        "EEPROM and flash: EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks."
      ],
      "arPoints": [
        "Mask ROM النمط بيتحدد وقت التصنيع؛ مفيد للكميات الكبيرة بس الغلطة مكلفة. PROM تتبرمج كهربائيًا مرة بعد التصنيع. أمثلة الكتاب: Firmware أو Microprograms، برامج ووظائف مكتبية دائمة، وجداول ثابتة.",
        "لإعادة برمجتها نستخدم UV يمسح محتوى الشريحة كلها وبعدين نبرمج من جديد. مش مناسبة لتغيير Byte صغيرة وهي شغّالة من غير إجراءات مسح.",
        "EEPROM بتسمح بتحديث أجزاء صغيرة كهربائيًا حسب الجهاز، التقليدي على مستوى Byte. Flash برضه كهربائي لكن المسح بيحصل عادة في Blocks، مش Byte منفردة. ده يسمح بكثافة وسرعة مسح كتلي أحسن."
      ]
    },
    {
      "term": "Chip Logic, Pins and Modules",
      "tag": "§5.1",
      "enPoints": [
        "A0–A10, RAS and CAS: A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column.",
        "D1–D4, WE and OE: D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground.",
        "Packaging, chip select and expansion: Parallel chips increase word width; decoded chip selection expands address depth. NC denotes a pin not connected internally.",
        "Interleaved banks: Interleaving distributes accesses across independently operating banks to increase sustained throughput."
      ],
      "arPoints": [
        "الـ11 Address Pins تشيل رقم الصف وتتمسّك مع RAS، وبعدها تشيل رقم العمود وتتمسّك مع CAS. كل مجموعة 11 Bits بتختار من 2048 إمكانية، فالتوليفتين مع بعض بيدّوا 22 Address Bits منطقيين.",
        "D1–D4 تنقل الأربع Bits مع بعض: مدخل في الكتابة ومخرج في القراءة. WE بيمكّن الكتابة، وOE بيمكّن إخراج البيانات. في المصدر Vcc للتغذية وVss للأرضي مذكورين في النص مش مرسومين في شكل 5.3. Refresh Counter وDecoders أجزاء داخلية، مش Pins.",
        "في رسومات الـPackage الـPin ممكن يبقى تغذية أو Address أو Data أو Control أو NC من غير توصيل. في الـModule، شرائح متوازية على نفس العنوان تزود عرض الكلمة، ومجموعات تتختار بـChip Select تزود عدد الأماكن. ماتضربش العرض والعمق من غير ما تعرف محتاج تزود أنهي بُعد.",
        "وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "Semiconductor Cells and RAM",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Select, control, sense/write",
          "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction."
        ],
        [
          "Two meanings of random-access memory",
          "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory."
        ]
      ]
    },
    {
      "title": "DRAM and SRAM",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Dynamic RAM",
          "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory."
        ],
        [
          "Static RAM",
          "SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM."
        ],
        [
          "Analog storage vs. digital state",
          "Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable."
        ]
      ]
    },
    {
      "title": "ROM and Read-mostly Memory",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "ROM and PROM",
          "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing."
        ],
        [
          "EPROM",
          "EPROM is erased by ultraviolet light as a whole chip and then reprogrammed."
        ],
        [
          "EEPROM and flash",
          "EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks."
        ]
      ]
    },
    {
      "title": "Chip Logic, Pins and Modules",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "A0–A10, RAS and CAS",
          "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column."
        ],
        [
          "D1–D4, WE and OE",
          "D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground."
        ],
        [
          "Packaging, chip select and expansion",
          "Parallel chips increase word width; decoded chip selection expands address depth. NC denotes a pin not connected internally."
        ],
        [
          "Interleaved banks",
          "Interleaving distributes accesses across independently operating banks to increase sustained throughput."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Figure 5.3 · DRAM organization",
      "lines": [
        "2048 rows, 2048 columns, four data bits per addressed location.",
        "Four data pins, eleven address pins; control and power pins are additional."
      ],
      "steps": [
        "كل صف ممكن يتقاطع مع أي عمود.",
        "نبعت 11 للصف ثم 11 للعمود. RAS وCAS بيميزوا التوقيتين.",
        "كل مكان أربع Bits، مش أربع Bytes. اقسم عدد البتات على 8 عشان تطلع Bytes."
      ]
    }
  ],
  "traps": [
    {
      "title": "Semiconductor Cells and RAM",
      "points": [
        "Random access وصف طريقة وصول؛ وRAM كاسم متداول نوع Read/write memory."
      ],
      "english": "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction.",
      "badge": "§5.1"
    },
    {
      "title": "DRAM and SRAM",
      "points": [
        "الاتنين محتاجين كهربا. Static معناها مش محتاجة Refresh دوري، مش إن محتواها دايم."
      ],
      "english": "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory.",
      "badge": "§5.1"
    },
    {
      "title": "ROM and Read-mostly Memory",
      "points": [
        "قارن EPROM وEEPROM وFlash بطريقة المسح ووحدته، مش بالاسم بس."
      ],
      "english": "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing.",
      "badge": "§5.1"
    },
    {
      "title": "Chip Logic, Pins and Modules",
      "points": [
        "فرّق بين عدد الإشارات المختلفة وعدد الـPins الفعلية. الصف والعمود بيتبعتوا على نفس الخطوط."
      ],
      "english": "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column.",
      "badge": "§5.1"
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.1",
      "q": "What are the key properties of a semiconductor memory cell?",
      "answer": "Two distinguishable states represent 0 and 1. The cell can be set to a state and sensed to read that state.",
      "whyPoints": [
        "ابدأ بالحالتين ثم الكتابة والقراية. القدرة على الـRefresh مش صفة لازمة لكل الأنواع."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.2",
      "q": "What are two interpretations of random-access memory?",
      "answer": "An access method: an address selects a location with approximately independent access time.\nA conventional device term: readily readable/writable, usually volatile semiconductor memory (RAM).",
      "whyPoints": [
        "ROM ممكن تتقري Random Access بمعنى طريقة الوصول، لكن مش RAM بمعنى الذاكرة القابلة للكتابة بسهولة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.3",
      "q": "How do DRAM and SRAM differ in application?",
      "answer": "High-density, lower-cost DRAM is normally used for main memory. Faster, costlier SRAM is normally used for cache.",
      "whyPoints": [
        "اربط الاستخدام بسبب واضح: سعة وتكلفة مقابل زمن وصول."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.4",
      "q": "Compare the speed, size, and cost of DRAM and SRAM.",
      "answer": "DRAM: slower, smaller cell/higher density, lower cost per bit, requires refresh.\nSRAM: faster, larger cell/lower density, higher cost per bit, no periodic refresh. Both are volatile.",
      "whyPoints": [
        "Size هنا وضّح إنك بتتكلم عن مساحة الـCell أو الكثافة، مش إن كل شريحة DRAM أبعاد جسمها أكبر."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.5",
      "q": "Why is one type of RAM considered analog and the other digital?",
      "answer": "A DRAM cell stores a continuous amount of charge that is sensed as a bit. An SRAM cell stores a bit in one of two stable circuit states.",
      "whyPoints": [
        "الاختلاف في التخزين الفيزيائي، والاتنين بيقدّموا Digital Data."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.6",
      "q": "What are some applications of ROM?",
      "answer": "Firmware/boot code, microprograms, fixed library routines, and permanent lookup tables.",
      "whyPoints": [
        "اختار أمثلة يكون فيها المحتوى محتاج يفضل موجود بعد فصل الكهرباء."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.7",
      "q": "What are the differences among EPROM, EEPROM, and flash memory?",
      "answer": "EPROM: ultraviolet whole-chip erasure, then reprogramming.\nEEPROM: electrically erasable and rewritable in small units, traditionally bytes.\nFlash: electrical block erasure; well suited to dense nonvolatile storage.",
      "whyPoints": [
        "Flash مش متطايرة ومش UV. قارن أداة المسح وحجم الجزء اللي بيتمسح."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 5 · 5.8",
      "q": "Explain the function of each pin in Figure 5.3.",
      "answer": "A0–A10: multiplexed row and column address inputs.\nRAS and CAS: capture/select the row and column respectively.\nWE: enable a write. OE: enable the data output for a read.\nD1–D4: four bidirectional data bits. Vcc/Vss supply power/ground (mentioned in the text, not drawn in the figure).",
      "whyPoints": [
        "ما تعدّش Refresh Counter وDecoder كـPins. اتبع الأسهم اللي داخلة وخارجة من حدود الشريحة."
      ]
    }
  ],
  "quick": [
    [
      "Semiconductor Cells and RAM",
      "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction."
    ],
    [
      "DRAM and SRAM",
      "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory."
    ],
    [
      "ROM and Read-mostly Memory",
      "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing."
    ],
    [
      "Chip Logic, Pins and Modules",
      "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column."
    ],
    [
      "Figure 5.3 · DRAM organization",
      "Four data pins, eleven address pins; control and power pins are additional."
    ]
  ],
  "glossary": [
    [
      "Select, control, sense/write",
      1,
      "A cell has two distinguishable states, can be set to a state, and can be sensed. Select and control signals determine access and direction.",
      "إشارة Select تحدد إن الخلية دي هي المطلوبة، وControl تحدد Read ولا Write. في الـWrite ندخل القيمة اللي عايزينها، وفي الـRead نحسّ بالحالة ونرجّع Bit. العنوان بيتم فكّه عشان يختار الخلايا المطلوبة، مش بيتخزن كجزء من القيمة."
    ],
    [
      "Two meanings of random-access memory",
      1,
      "Random access describes location-independent addressing; RAM conventionally means readily writable, volatile semiconductor memory.",
      "المعنى الواسع: نقدر نعنون أي مكان مباشرة بزمن شبه مستقل عن العنوان؛ حتى ROM ينفع تكون Random-access بالمعنى ده. المعنى الشائع RAM هو ذاكرة Semiconductor نقرا ونكتب فيها كهربائيًا بسهولة، والأنواع DRAM وSRAM اللي بندرسها Volatile."
    ],
    [
      "Dynamic RAM",
      2,
      "DRAM stores charge, must be refreshed, has high density and low cost per bit, and is typically used for main memory.",
      "الـBit بتمثّلها شحنة على Capacitor. الـSense Circuit تميّز الشحنة مقارنة بحد معيّن وتحوّلها لواحد أو صفر. الشحنة بتتسرّب فبنعمل Refresh حتى من غير قراءة. القراءة التقليدية بتستدعي استعادة الشحنة كمان. الخلية صغيرة وكثافتها عالية؛ مناسبة للـMain Memory."
    ],
    [
      "Static RAM",
      2,
      "SRAM uses a bistable circuit. It needs power but no periodic refresh; it is faster, larger per bit and more costly than DRAM.",
      "تغذية راجعة جوّه الخلية بتحافظ على واحدة من حالتين طول ما فيه كهربا. مش محتاجة Refresh، والوصول ليها سريع. الخلية محتاجة عناصر أكتر، فمساحتها أكبر وتكلفة الـBit أعلى. عشان كده بنشوفها في الـCache الصغيرة السريعة."
    ],
    [
      "Analog storage vs. digital state",
      2,
      "Both deliver digital bits; the physical DRAM charge is analog, while the SRAM storage circuit is bistable.",
      "لما السؤال يقول DRAM analog، المقصود كمية الشحنة نفسها مستمرة. الإلكترونيات تقرر منها 0 أو 1. SRAM digital لأن التخزين نفسه حالة من حالتين ثابتتين. مش معنى الكلام إن DRAM بتسلّم رقم عشري للـCPU."
    ],
    [
      "ROM and PROM",
      3,
      "ROM stores permanent programs or tables. PROM is nonvolatile and may be programmed once after manufacturing.",
      "Mask ROM النمط بيتحدد وقت التصنيع؛ مفيد للكميات الكبيرة بس الغلطة مكلفة. PROM تتبرمج كهربائيًا مرة بعد التصنيع. أمثلة الكتاب: Firmware أو Microprograms، برامج ووظائف مكتبية دائمة، وجداول ثابتة."
    ],
    [
      "EPROM",
      3,
      "EPROM is erased by ultraviolet light as a whole chip and then reprogrammed.",
      "لإعادة برمجتها نستخدم UV يمسح محتوى الشريحة كلها وبعدين نبرمج من جديد. مش مناسبة لتغيير Byte صغيرة وهي شغّالة من غير إجراءات مسح."
    ],
    [
      "EEPROM and flash",
      3,
      "EEPROM supports electrical erasure of small units; flash typically erases electrically in blocks.",
      "EEPROM بتسمح بتحديث أجزاء صغيرة كهربائيًا حسب الجهاز، التقليدي على مستوى Byte. Flash برضه كهربائي لكن المسح بيحصل عادة في Blocks، مش Byte منفردة. ده يسمح بكثافة وسرعة مسح كتلي أحسن."
    ],
    [
      "A0–A10, RAS and CAS",
      4,
      "A0–A10 are multiplexed row/column inputs. RAS latches the row and CAS latches the column.",
      "الـ11 Address Pins تشيل رقم الصف وتتمسّك مع RAS، وبعدها تشيل رقم العمود وتتمسّك مع CAS. كل مجموعة 11 Bits بتختار من 2048 إمكانية، فالتوليفتين مع بعض بيدّوا 22 Address Bits منطقيين."
    ],
    [
      "D1–D4, WE and OE",
      4,
      "D1–D4 carry four data bits. WE enables writing; OE enables the output driver. Vcc and Vss supply power and ground.",
      "D1–D4 تنقل الأربع Bits مع بعض: مدخل في الكتابة ومخرج في القراءة. WE بيمكّن الكتابة، وOE بيمكّن إخراج البيانات. في المصدر Vcc للتغذية وVss للأرضي مذكورين في النص مش مرسومين في شكل 5.3. Refresh Counter وDecoders أجزاء داخلية، مش Pins."
    ],
    [
      "Packaging, chip select and expansion",
      4,
      "Parallel chips increase word width; decoded chip selection expands address depth. NC denotes a pin not connected internally.",
      "في رسومات الـPackage الـPin ممكن يبقى تغذية أو Address أو Data أو Control أو NC من غير توصيل. في الـModule، شرائح متوازية على نفس العنوان تزود عرض الكلمة، ومجموعات تتختار بـChip Select تزود عدد الأماكن. ماتضربش العرض والعمق من غير ما تعرف محتاج تزود أنهي بُعد."
    ],
    [
      "Interleaved banks",
      4,
      "Interleaving distributes accesses across independently operating banks to increase sustained throughput.",
      "وزّع العناوين المتتالية على بنوك مختلفة. بنك يقدر يبدأ الطلب اللي بعده بينما بنك تاني بيكمّل طلب سابق، لو النظام بيسمح. ده يحسّن معدل خدمة سلسلة طلبات؛ مش بيغيّر زمن الخلية نفسها."
    ]
  ]
};

window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['5'] = {
  "id": "5",
  "chapterId": "7",
  "title": "Chapter 7 · Input/Output",
  "courseId": "computer-architecture",
  "subtitle": "Input/Output",
  "subtitleAr": "الإدخال والإخراج",
  "scope": "Sections 7.1–7.5 only",
  "scopeNote": "من External Devices لحد نهاية DMA في 7.5، بما فيه مثال 8237A. بنقف قبل 7.6 Direct Cache Access؛ السلايدات 1–31 هي نطاق الشرح.",
  "pdfPath": "materials/arch/Arch_Ch07_Slides.pdf",
  "bookPath": "materials/arch/Arch_Ch07_Book.pdf",
  "bookOnly": false,
  "bookOffset": 227,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "devices",
      "section": "7.1",
      "title": "External Devices and Character Codes",
      "enTitle": "External Devices and Character Codes",
      "titleAr": "الأجهزة الخارجية وتمثيل الحروف",
      "openingQuestion": "إيه اللي بيعدّي بين الجهاز ووحدة الـI/O غير البيانات؟",
      "intro": "فيه Data فعلية، وControl يطلب عملية، وStatus يقول جاهز أو مشغول أو حصل Error. الجهاز غالبًا فيه Buffer مؤقت وControl Logic، وممكن Transducer يحوّل بين شكل الإشارات الفيزيائي والرقمي.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة.",
      "termTitle": "External Devices and Character Codes in detail",
      "termTitleAr": "الأجهزة الخارجية وتمثيل الحروف بالتفصيل",
      "terms": [
        {
          "term": "Three peripheral classes",
          "titleAr": "تلات فئات للأجهزة",
          "ar": "Human-readable زي Keyboard وMonitor للتعامل مع الإنسان. Machine-readable زي Sensor أو Disk للتعامل مع معدات. Communication Devices بتنقل البيانات لأنظمة بعيدة. الـDisk بيحتاج أوامر اختيار وقراءة/كتابة؛ مش مجرد Array جوّه المعالج.",
          "en": "Peripheral categories: human-readable, machine-readable, and communication devices.",
          "keys": [
            "Peripheral categories"
          ]
        },
        {
          "term": "International Reference Alphabet",
          "titleAr": "ترميز الحروف وإشارات التحكم",
          "ar": "الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر.",
          "en": "IRA is a 7-bit character code with 128 values for printable characters and control functions.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة.",
      "deeper": [
        {
          "label": "Original source · 228–232",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            1
          ]
        }
      ],
      "practice": [
        "c7-dr-1",
        "c7-dr-2",
        "c7-pr-1"
      ],
      "memory": [
        {
          "label": "Three peripheral classes",
          "titleAr": "تلات فئات للأجهزة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Human-readable زي Keyboard وMonitor للتعامل مع الإنسان. Machine-readable زي Sensor أو Disk للتعامل مع معدات. Communication Devices بتنقل البيانات لأنظمة بعيدة. الـDisk بيحتاج أوامر اختيار وقراءة/كتابة؛ مش مجرد Array جوّه المعالج.",
          "cues": [
            "Three peripheral classes"
          ],
          "answer": "Peripheral categories: human-readable, machine-readable, and communication devices."
        },
        {
          "label": "International Reference Alphabet",
          "titleAr": "ترميز الحروف وإشارات التحكم",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر.",
          "cues": [
            "International Reference Alphabet"
          ],
          "answer": "IRA is a 7-bit character code with 128 values for printable characters and control functions."
        }
      ],
      "examFocus": "إيه اللي بيعدّي بين الجهاز ووحدة الـI/O غير البيانات؟",
      "examTip": "صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة.",
      "walk": {
        "ref": "c7-pr-1",
        "cue": "",
        "reason": "الطرف الخارجي آلة بتنتج إشارة مش مستخدم بيقرا شاشة.",
        "contrast": "International Reference Alphabet — explain its role.",
        "tip": "الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر.",
        "contrastResult": "IRA is a 7-bit character code with 128 values for printable characters and control functions."
      },
      "pastRefs": []
    },
    {
      "id": "io-modules",
      "section": "7.2",
      "title": "I/O Module Functions",
      "enTitle": "I/O Module Functions",
      "titleAr": "الوسيط بين الجهاز والمعالج",
      "openingQuestion": "ليه مانحطش كل تفاصيل الجهاز جوه الـCPU؟",
      "intro": "الـModule ليها واجهة ناحية النظام وواجهة ناحية الجهاز. بتعرض Data وStatus وControl Registers بعنوان، وتحوّل أوامر عامة لخطوات مناسبة للجهاز. كده اختلاف السرعة والتوقيت ما يوقفش تصميم المعالج عند نوع Peripheral معيّن.",
      "bridge": "شفنا الإشارات الخاصة بالجهاز. دلوقتي محتاجين حد ينظّمها من الناحيتين.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف.",
      "termTitle": "I/O Module Functions in detail",
      "termTitleAr": "الوسيط بين الجهاز والمعالج بالتفصيل",
      "terms": [
        {
          "term": "Control and timing",
          "titleAr": "نرتّب الخطوات في وقتها",
          "ar": "نسأل عن الجاهزية، نختار الجهاز، نبدأ النقل، وبعدها نؤكد الاكتمال. الـModule ينسّق العمليات دي مع الـCPU والـDevice بدل ما الإشارات توصل في وقت غير صالح.",
          "en": "Control and timing coordinate the sequence of operations between internal and external resources.",
          "keys": []
        },
        {
          "term": "Processor and device communication",
          "titleAr": "ناحية المعالج غير ناحية الجهاز",
          "ar": "ناحية الـCPU: قبول الأوامر وفك العنوان، تبادل البيانات، وإبلاغ الحالة. ناحية الـDevice: إرسال إشارات تحكّم مناسبة لحدوده وقراءة بياناته وحالته. ممكن Module واحدة تخدم أكتر من جهاز.",
          "en": "Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control.",
          "keys": []
        },
        {
          "term": "Buffering and error detection",
          "titleAr": "السرعة المختلفة والأخطاء",
          "ar": "Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا.",
          "en": "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف.",
      "deeper": [
        {
          "label": "Original source · 232–235",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            2
          ]
        }
      ],
      "practice": [
        "c7-dr-3",
        "c7-pr-2",
        "check-7-io-modules"
      ],
      "memory": [
        {
          "label": "Control and timing",
          "titleAr": "نرتّب الخطوات في وقتها",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: نسأل عن الجاهزية، نختار الجهاز، نبدأ النقل، وبعدها نؤكد الاكتمال. الـModule ينسّق العمليات دي مع الـCPU والـDevice بدل ما الإشارات توصل في وقت غير صالح.",
          "cues": [
            "Control and timing"
          ],
          "answer": "Control and timing coordinate the sequence of operations between internal and external resources."
        },
        {
          "label": "Processor and device communication",
          "titleAr": "ناحية المعالج غير ناحية الجهاز",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: ناحية الـCPU: قبول الأوامر وفك العنوان، تبادل البيانات، وإبلاغ الحالة. ناحية الـDevice: إرسال إشارات تحكّم مناسبة لحدوده وقراءة بياناته وحالته. ممكن Module واحدة تخدم أكتر من جهاز.",
          "cues": [
            "Processor and device communication"
          ],
          "answer": "Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control."
        },
        {
          "label": "Buffering and error detection",
          "titleAr": "السرعة المختلفة والأخطاء",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا.",
          "cues": [
            "Buffering and error detection"
          ],
          "answer": "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors."
        }
      ],
      "examFocus": "ليه مانحطش كل تفاصيل الجهاز جوه الـCPU؟",
      "examTip": "في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف.",
      "walk": {
        "ref": "c7-pr-2",
        "cue": "",
        "reason": "الـBuffer يمسك القيمة لحد ما الطرف التاني يبقى جاهز.",
        "contrast": "Buffering and error detection — explain its role.",
        "tip": "Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا.",
        "contrastResult": "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors."
      },
      "leadFigure": "7.3",
      "pastRefs": []
    },
    {
      "id": "io-programmed",
      "section": "7.3",
      "title": "Programmed I/O and Addressing",
      "enTitle": "Programmed I/O and Addressing",
      "titleAr": "لما المعالج يتابع وينقل بنفسه",
      "openingQuestion": "لما الـCPU يعمل Polling، كل مرة بيبص على قيمة ولا بينقل الملف كله؟",
      "intro": "الـCPU يبعت أمر، ثم يقرا Status لحد ما الجهاز يبقى جاهز. بعدها ينقل عنصر Data. طول الانتظار في الـPolling، المعالج مشغول بفحص الجاهزية بدل شغل تاني مفيد.",
      "bridge": "بعد معرفة واجهة الـModule نقدر نفصل طريقة انتظار الجاهزية عن طريقة عنونة الـRegisters.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data.",
      "termTitle": "Programmed I/O and Addressing in detail",
      "termTitleAr": "لما المعالج يتابع وينقل بنفسه بالتفصيل",
      "terms": [
        {
          "term": "Control, test, read and write",
          "titleAr": "أنواع أوامر وحدة الإدخال والإخراج",
          "ar": "Control يشغّل وظيفة للجهاز. Test يفحص حالة أو جاهزية. Read ينقل البيانات من الجهاز عبر الـModule للـCPU. Write يطلع بيانات من الـCPU للجهاز. المعالج يكرر أوامر النقل بعدد العناصر المطلوبة.",
          "en": "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
          "keys": []
        },
        {
          "term": "Memory-mapped vs. isolated I/O",
          "titleAr": "عناوين مشتركة ولا مساحة منفصلة؟",
          "ar": "Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية.",
          "en": "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data.",
      "deeper": [
        {
          "label": "Original source · 235–239",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            3
          ]
        }
      ],
      "practice": [
        "c7-dr-4",
        "c7-dr-5",
        "c7-pr-3",
        "bank-mid-2026-q15"
      ],
      "memory": [
        {
          "label": "Control, test, read and write",
          "titleAr": "أنواع أوامر وحدة الإدخال والإخراج",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Control يشغّل وظيفة للجهاز. Test يفحص حالة أو جاهزية. Read ينقل البيانات من الجهاز عبر الـModule للـCPU. Write يطلع بيانات من الـCPU للجهاز. المعالج يكرر أوامر النقل بعدد العناصر المطلوبة.",
          "cues": [
            "Control, test, read and write"
          ],
          "answer": "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data."
        },
        {
          "label": "Memory-mapped vs. isolated I/O",
          "titleAr": "عناوين مشتركة ولا مساحة منفصلة؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية.",
          "cues": [
            "Memory-mapped vs. isolated I/O"
          ],
          "answer": "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions."
        }
      ],
      "examFocus": "لما الـCPU يعمل Polling، كل مرة بيبص على قيمة ولا بينقل الملف كله؟",
      "examTip": "فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data.",
      "walk": {
        "ref": "c7-pr-3",
        "cue": "",
        "reason": "الـCPU يعمل Test لحدّ ما الجاهزية تتغير.",
        "contrast": "Memory-mapped vs. isolated I/O — explain its role.",
        "tip": "Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية.",
        "contrastResult": "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions."
      },
      "pastRefs": [
        "mid-2026-q15"
      ]
    },
    {
      "id": "io-interrupt",
      "section": "7.4",
      "title": "Interrupt-driven I/O and Identification",
      "enTitle": "Interrupt-driven I/O and Identification",
      "titleAr": "لما الجهاز ينبّه المعالج وتعرف مين ناداه",
      "openingQuestion": "لو فيه أجهزة كتير بتطلب خدمة، إزاي الـCPU يعرف يروح لأنهي Handler؟",
      "intro": "بعد ما يبدأ النقل، الـCPU يكمل شغل تاني. عند الجاهزية الجهاز يطلب Interrupt؛ الـCPU يحفظ المطلوب ويخدمه ويرجع. ده شال انتظار الـPolling، لكن الـCPU عادة لسه مسؤول عن نقل كل عنصر في Interrupt-driven I/O.",
      "bridge": "بدّل طريقة الانتظار، لكن خليك مركز إن نقل الـData نفسه ما انتقلش تلقائيًا لـDMA.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب.",
      "termTitle": "Interrupt-driven I/O and Identification in detail",
      "termTitleAr": "لما الجهاز ينبّه المعالج وتعرف مين ناداه بالتفصيل",
      "terms": [
        {
          "term": "Multiple lines and software polling",
          "titleAr": "خطوط منفصلة أو سؤال الوحدات واحدة واحدة",
          "ar": "ممكن خط Interrupt منفصل يميز مصدر أو مجموعة، لكن عدد الخطوط محدود. في Software Polling الـHandler يقرأ حالة الأجهزة لحدّ ما يعثر على صاحب الطلب؛ أبسط في الـHardware، لكنه بياخد زمن والمسح نفسه ممكن يفرض ترتيب أولوية.",
          "en": "Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
          "keys": []
        },
        {
          "term": "Daisy chain and bus arbitration",
          "titleAr": "اختيار الجهاز بالهاردوير",
          "ar": "في Daisy Chain إشارة الاعتراف تمر على الأجهزة بالترتيب؛ الجهاز الطالب يلتقطها ويضع Vector أو ID. في Bus Arbitration الوحدة تكسب استخدام الـBus وبعدين تحدد نفسها. قارن ده بالـSoftware Polling اللي بيستهلك Instructions من الـCPU.",
          "en": "Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification.",
          "keys": []
        },
        {
          "term": "8259A and 8255A examples",
          "titleAr": "متحكّم مقاطعات مش هو واجهة المنافذ",
          "ar": "8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين.",
          "en": "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب.",
      "deeper": [
        {
          "label": "Original source · 239–248",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            4
          ]
        }
      ],
      "practice": [
        "c7-dr-6",
        "c7-pr-4",
        "check-7-io-interrupt"
      ],
      "memory": [
        {
          "label": "Multiple lines and software polling",
          "titleAr": "خطوط منفصلة أو سؤال الوحدات واحدة واحدة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: ممكن خط Interrupt منفصل يميز مصدر أو مجموعة، لكن عدد الخطوط محدود. في Software Polling الـHandler يقرأ حالة الأجهزة لحدّ ما يعثر على صاحب الطلب؛ أبسط في الـHardware، لكنه بياخد زمن والمسح نفسه ممكن يفرض ترتيب أولوية.",
          "cues": [
            "Multiple lines and software polling"
          ],
          "answer": "Identify the source by dedicated/multiple interrupt lines or by software polling of device status."
        },
        {
          "label": "Daisy chain and bus arbitration",
          "titleAr": "اختيار الجهاز بالهاردوير",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في Daisy Chain إشارة الاعتراف تمر على الأجهزة بالترتيب؛ الجهاز الطالب يلتقطها ويضع Vector أو ID. في Bus Arbitration الوحدة تكسب استخدام الـBus وبعدين تحدد نفسها. قارن ده بالـSoftware Polling اللي بيستهلك Instructions من الـCPU.",
          "cues": [
            "Daisy chain and bus arbitration"
          ],
          "answer": "Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification."
        },
        {
          "label": "8259A and 8255A examples",
          "titleAr": "متحكّم مقاطعات مش هو واجهة المنافذ",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: 8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين.",
          "cues": [
            "8259A and 8255A examples"
          ],
          "answer": "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes."
        }
      ],
      "examFocus": "لو فيه أجهزة كتير بتطلب خدمة، إزاي الـCPU يعرف يروح لأنهي Handler؟",
      "examTip": "الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب.",
      "walk": {
        "ref": "c7-pr-4",
        "cue": "",
        "reason": "الطلب بيتعرف لما الجهاز الطالب ياخد الـAcknowledge ويدي هويته.",
        "contrast": "8259A and 8255A examples — explain its role.",
        "tip": "8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين.",
        "contrastResult": "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes."
      },
      "pastRefs": []
    },
    {
      "id": "io-dma",
      "section": "7.5",
      "title": "Direct Memory Access",
      "enTitle": "Direct Memory Access",
      "titleAr": "النقل المباشر بين الجهاز والذاكرة",
      "openingQuestion": "لو عايزين ننقل Block كامل، لازم الـCPU يشيل كل Word؟",
      "intro": "في Programmed وInterrupt-driven I/O، الـCPU لسه في مسار النقل. DMA يخلّي وحدة متخصصة تنقل بلوك بين I/O وMemory، والـCPU يفضل مسؤول عن البدء والمتابعة النهائية.",
      "bridge": "الـInterrupt وفّر انتظار الجاهزية. الـDMA كمان يشيل عبء النسخ عنصر بعنصر.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني.",
      "termTitle": "Direct Memory Access in detail",
      "termTitleAr": "النقل المباشر بين الجهاز والذاكرة بالتفصيل",
      "terms": [
        {
          "term": "Initialization and completion",
          "titleAr": "مين يجهّز ومين يبلّغ في الآخر؟",
          "ar": "الـCPU يدي الـDMA الاتجاه، عنوان الجهاز، بداية منطقة الـMemory وعدد العناصر. الـDMA يدير Address وCount مع كل نقل، ولما يخلص غالبًا يبعث Interrupt بدل طلب واحد لكل Word.",
          "en": "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion.",
          "keys": []
        },
        {
          "term": "Bus ownership and cycle stealing",
          "titleAr": "ليه المعالج ممكن يتأخر رغم إنه مش بينسخ؟",
          "ar": "لو الاتنين محتاجين نفس الـBus، الـDMA يطلب حق الاستخدام. أثناء دورة مُستعارة المعالج ممكن يستنى الـBus، لكن ما بيعملش دخول ISR لكل كلمة. تجميع الـDMA مع I/O Module أو وجود I/O Bus منفصلة يغيّر عدد مرات استخدام الـSystem Bus.",
          "en": "Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word.",
          "keys": []
        },
        {
          "term": "Intel 8237A fly-by example",
          "titleAr": "مسار القيمة غير مسار إشارات التحكم",
          "ar": "الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص.",
          "en": "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني.",
      "deeper": [
        {
          "label": "Original source · 248–254",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            5
          ]
        }
      ],
      "practice": [
        "c7-pr-5",
        "check-7-io-dma"
      ],
      "memory": [
        {
          "label": "Initialization and completion",
          "titleAr": "مين يجهّز ومين يبلّغ في الآخر؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـCPU يدي الـDMA الاتجاه، عنوان الجهاز، بداية منطقة الـMemory وعدد العناصر. الـDMA يدير Address وCount مع كل نقل، ولما يخلص غالبًا يبعث Interrupt بدل طلب واحد لكل Word.",
          "cues": [
            "Initialization and completion"
          ],
          "answer": "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion."
        },
        {
          "label": "Bus ownership and cycle stealing",
          "titleAr": "ليه المعالج ممكن يتأخر رغم إنه مش بينسخ؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لو الاتنين محتاجين نفس الـBus، الـDMA يطلب حق الاستخدام. أثناء دورة مُستعارة المعالج ممكن يستنى الـBus، لكن ما بيعملش دخول ISR لكل كلمة. تجميع الـDMA مع I/O Module أو وجود I/O Bus منفصلة يغيّر عدد مرات استخدام الـSystem Bus.",
          "cues": [
            "Bus ownership and cycle stealing"
          ],
          "answer": "Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word."
        },
        {
          "label": "Intel 8237A fly-by example",
          "titleAr": "مسار القيمة غير مسار إشارات التحكم",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص.",
          "cues": [
            "Intel 8237A fly-by example"
          ],
          "answer": "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral."
        }
      ],
      "examFocus": "لو عايزين ننقل Block كامل، لازم الـCPU يشيل كل Word؟",
      "examTip": "الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني.",
      "walk": {
        "ref": "c7-pr-5",
        "cue": "",
        "reason": "الـController يدير العنوان والإشارات؛ الـPayload مش لازم يعدّي جوّه الشريحة.",
        "contrast": "Intel 8237A fly-by example — explain its role.",
        "tip": "الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص.",
        "contrastResult": "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral."
      },
      "leadFigure": "7.13",
      "pastRefs": []
    }
  ],
  "slides": [
    {
      "num": 1,
      "sourcePage": 1,
      "sourceEnd": 6,
      "nbPages": [
        1,
        2,
        3,
        4,
        5
      ],
      "topicId": "devices",
      "title": "External Devices and Character Codes",
      "points": [
        {
          "term": "External Devices and Character Codes",
          "desc": "فيه Data فعلية، وControl يطلب عملية، وStatus يقول جاهز أو مشغول أو حصل Error. الجهاز غالبًا فيه Buffer مؤقت وControl Logic، وممكن Transducer يحوّل بين شكل الإشارات الفيزيائي والرقمي."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Peripheral categories: human-readable, machine-readable, and communication devices.",
            "ar": "Human-readable زي Keyboard وMonitor للتعامل مع الإنسان. Machine-readable زي Sensor أو Disk للتعامل مع معدات. Communication Devices بتنقل البيانات لأنظمة بعيدة. الـDisk بيحتاج أوامر اختيار وقراءة/كتابة؛ مش مجرد Array جوّه المعالج."
          },
          {
            "en": "IRA is a 7-bit character code with 128 values for printable characters and control functions.",
            "ar": "الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر."
          }
        ]
      }
    },
    {
      "num": 2,
      "sourcePage": 7,
      "sourceEnd": 8,
      "nbPages": [
        5,
        6,
        7,
        8
      ],
      "topicId": "io-modules",
      "title": "I/O Module Functions",
      "points": [
        {
          "term": "I/O Module Functions",
          "desc": "الـModule ليها واجهة ناحية النظام وواجهة ناحية الجهاز. بتعرض Data وStatus وControl Registers بعنوان، وتحوّل أوامر عامة لخطوات مناسبة للجهاز. كده اختلاف السرعة والتوقيت ما يوقفش تصميم المعالج عند نوع Peripheral معيّن."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Control and timing coordinate the sequence of operations between internal and external resources.",
            "ar": "نسأل عن الجاهزية، نختار الجهاز، نبدأ النقل، وبعدها نؤكد الاكتمال. الـModule ينسّق العمليات دي مع الـCPU والـDevice بدل ما الإشارات توصل في وقت غير صالح."
          },
          {
            "en": "Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control.",
            "ar": "ناحية الـCPU: قبول الأوامر وفك العنوان، تبادل البيانات، وإبلاغ الحالة. ناحية الـDevice: إرسال إشارات تحكّم مناسبة لحدوده وقراءة بياناته وحالته. ممكن Module واحدة تخدم أكتر من جهاز."
          }
        ]
      }
    },
    {
      "num": 3,
      "sourcePage": 9,
      "sourceEnd": 15,
      "nbPages": [
        8,
        9,
        10,
        11,
        12
      ],
      "topicId": "io-programmed",
      "title": "Programmed I/O and Addressing",
      "points": [
        {
          "term": "Programmed I/O and Addressing",
          "desc": "الـCPU يبعت أمر، ثم يقرا Status لحد ما الجهاز يبقى جاهز. بعدها ينقل عنصر Data. طول الانتظار في الـPolling، المعالج مشغول بفحص الجاهزية بدل شغل تاني مفيد."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
            "ar": "Control يشغّل وظيفة للجهاز. Test يفحص حالة أو جاهزية. Read ينقل البيانات من الجهاز عبر الـModule للـCPU. Write يطلع بيانات من الـCPU للجهاز. المعالج يكرر أوامر النقل بعدد العناصر المطلوبة."
          },
          {
            "en": "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions.",
            "ar": "Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية."
          }
        ]
      }
    },
    {
      "num": 4,
      "sourcePage": 16,
      "sourceEnd": 24,
      "nbPages": [
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21
      ],
      "topicId": "io-interrupt",
      "title": "Interrupt-driven I/O and Identification",
      "points": [
        {
          "term": "Interrupt-driven I/O and Identification",
          "desc": "بعد ما يبدأ النقل، الـCPU يكمل شغل تاني. عند الجاهزية الجهاز يطلب Interrupt؛ الـCPU يحفظ المطلوب ويخدمه ويرجع. ده شال انتظار الـPolling، لكن الـCPU عادة لسه مسؤول عن نقل كل عنصر في Interrupt-driven I/O."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
            "ar": "ممكن خط Interrupt منفصل يميز مصدر أو مجموعة، لكن عدد الخطوط محدود. في Software Polling الـHandler يقرأ حالة الأجهزة لحدّ ما يعثر على صاحب الطلب؛ أبسط في الـHardware، لكنه بياخد زمن والمسح نفسه ممكن يفرض ترتيب أولوية."
          },
          {
            "en": "Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification.",
            "ar": "في Daisy Chain إشارة الاعتراف تمر على الأجهزة بالترتيب؛ الجهاز الطالب يلتقطها ويضع Vector أو ID. في Bus Arbitration الوحدة تكسب استخدام الـBus وبعدين تحدد نفسها. قارن ده بالـSoftware Polling اللي بيستهلك Instructions من الـCPU."
          }
        ]
      }
    },
    {
      "num": 5,
      "sourcePage": 25,
      "sourceEnd": 31,
      "nbPages": [
        21,
        22,
        23,
        24,
        25,
        26,
        27
      ],
      "topicId": "io-dma",
      "title": "Direct Memory Access",
      "points": [
        {
          "term": "Direct Memory Access",
          "desc": "في Programmed وInterrupt-driven I/O، الـCPU لسه في مسار النقل. DMA يخلّي وحدة متخصصة تنقل بلوك بين I/O وMemory، والـCPU يفضل مسؤول عن البدء والمتابعة النهائية."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion.",
            "ar": "الـCPU يدي الـDMA الاتجاه، عنوان الجهاز، بداية منطقة الـMemory وعدد العناصر. الـDMA يدير Address وCount مع كل نقل، ولما يخلص غالبًا يبعث Interrupt بدل طلب واحد لكل Word."
          },
          {
            "en": "Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word.",
            "ar": "لو الاتنين محتاجين نفس الـBus، الـDMA يطلب حق الاستخدام. أثناء دورة مُستعارة المعالج ممكن يستنى الـBus، لكن ما بيعملش دخول ISR لكل كلمة. تجميع الـDMA مع I/O Module أو وجود I/O Bus منفصلة يغيّر عدد مرات استخدام الـSystem Bus."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "External Devices and Character Codes",
      "صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة.",
      "Peripheral categories: human-readable, machine-readable, and communication devices."
    ],
    [
      "I/O Module Functions",
      "في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف.",
      "Control and timing coordinate the sequence of operations between internal and external resources."
    ],
    [
      "Programmed I/O and Addressing",
      "فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data.",
      "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data."
    ],
    [
      "Interrupt-driven I/O and Identification",
      "الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب.",
      "Identify the source by dedicated/multiple interrupt lines or by software polling of device status."
    ],
    [
      "Direct Memory Access",
      "الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني.",
      "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion."
    ]
  ],
  "overview": {
    "title": "What ties this chapter together?",
    "arTitle": "إيه الفكرة اللي بتربط أجزاء الفصل؟",
    "paragraphs": [
      "الجهاز الخارجي والـCPU مختلفين في السرعة وطريقة تمثيل البيانات. الـI/O Module بتخلي المعالج يطلب عملية مفهومة بدل ما يتعامل بنفسه مع كل إشارة في الجهاز.",
      "وأنت بتقارن الطرق التلاتة اسأل سؤالين منفصلين: مين يعرف إن الجهاز جاهز؟ ومين بينقل البيانات؟"
    ],
    "english": "Separate device identification, transfer control and the data path.",
    "route": [
      [
        "7.1",
        "External Devices and Character Codes",
        "الأجهزة الخارجية وتمثيل الحروف",
        "devices",
        "إيه اللي بيعدّي بين الجهاز ووحدة الـI/O غير البيانات؟"
      ],
      [
        "7.2",
        "I/O Module Functions",
        "الوسيط بين الجهاز والمعالج",
        "io-modules",
        "ليه مانحطش كل تفاصيل الجهاز جوه الـCPU؟"
      ],
      [
        "7.3",
        "Programmed I/O and Addressing",
        "لما المعالج يتابع وينقل بنفسه",
        "io-programmed",
        "لما الـCPU يعمل Polling، كل مرة بيبص على قيمة ولا بينقل الملف كله؟"
      ],
      [
        "7.4",
        "Interrupt-driven I/O and Identification",
        "لما الجهاز ينبّه المعالج وتعرف مين ناداه",
        "io-interrupt",
        "لو فيه أجهزة كتير بتطلب خدمة، إزاي الـCPU يعرف يروح لأنهي Handler؟"
      ],
      [
        "7.5",
        "Direct Memory Access",
        "النقل المباشر بين الجهاز والذاكرة",
        "io-dma",
        "لو عايزين ننقل Block كامل، لازم الـCPU يشيل كل Word؟"
      ]
    ]
  },
  "figureAtlas": {
    "src": "../../materials/arch/COA_Assigned_Figures.webp",
    "width": 3072,
    "height": 2240
  },
  "figures": {
    "7.3": {
      "number": "7.3",
      "title": "I/O module structure",
      "captionAr": "ناحية System Bus فيها مسارات Address/Data/Control. الناحية التانية فيها واجهة منفصلة مع الجهاز.",
      "source": "../../materials/arch/Arch_Ch07_Slides.pdf#page=8",
      "rect": [
        1024,
        890,
        1000,
        610
      ]
    },
    "7.13": {
      "number": "7.13",
      "title": "DMA and interrupt breakpoints",
      "captionAr": "DMA ممكن ياخد دورة Bus أثناء تنفيذ الأمر. أما فحص الـInterrupt في النموذج فبيكون عند الحد بين الأوامر.",
      "source": "../../materials/arch/Arch_Ch07_Slides.pdf#page=27",
      "rect": [
        2048,
        890,
        1000,
        644
      ]
    }
  },
  "videoCoverage": {
    "note": "بتغطي الطرق التلاتة ومثالين للواجهات. راجع IRA ووظائف الـModule وطرق تحديد مصدر الـInterrupt من شيت 7. DCA والمعايير الخارجية برّه النطاق.",
    "videos": [
      {
        "title": "Chapter 7 · I/O devices → module organization",
        "originalTitle": "COA |Chapter 07 Input Output Module Part 01 |  بالعربي",
        "scopeLabel": "I/O devices → module organization",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "19:50",
        "url": "https://www.youtube.com/watch?v=lQ4DoNQnSdk"
      },
      {
        "title": "Chapter 7 · Device status → programmed I/O",
        "originalTitle": "COA |Chapter 07 Input Output Module Part 02 |  Programmed I O بالعربي",
        "scopeLabel": "Device status → programmed I/O",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "18:13",
        "url": "https://www.youtube.com/watch?v=sOdNUU8OPOU"
      },
      {
        "title": "Chapter 7 · Device readiness → interrupt-driven transfer",
        "originalTitle": "COA |Chapter 07 Input Output Module Part 03 |  Interrupt I O module بالعربي",
        "scopeLabel": "Device readiness → interrupt-driven transfer",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "20:07",
        "url": "https://www.youtube.com/watch?v=PsbWLjCtRHY"
      },
      {
        "title": "Chapter 7 · Interrupt controller → peripheral interface examples",
        "originalTitle": "COA |Chapter 07 Input Output Module Part 04 |  INTEL 82C59A 82C55A بالعربي",
        "scopeLabel": "Interrupt controller → peripheral interface examples",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "11:02",
        "url": "https://www.youtube.com/watch?v=162q3z8RXDE"
      },
      {
        "title": "Chapter 7 · DMA setup → device/memory transfer",
        "originalTitle": "COA |Chapter 07 Input Output Module Part 05 |  DMA  بالعربي",
        "scopeLabel": "DMA setup → device/memory transfer",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "15:08",
        "url": "https://www.youtube.com/watch?v=DSYGu1iMQUY"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['7'] = {
  "id": "7",
  "lectureId": "5",
  "title": "Chapter 7 · Input/Output",
  "shortTitle": "Chapter 7 · Input/Output",
  "shortTab": "Chapter 7",
  "kicker": "CS221 · Sections 7.1–7.5 only",
  "lessonUrl": "lesson.html?lecture=5",
  "summaryUrl": "summary.html?lecture=5",
  "questions": [
    {
      "id": "c7-dr-1",
      "num": "7.1",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "List the three broad classifications of external devices.",
      "modelAnswerEn": [
        "Human-readable, machine-readable, and communication devices."
      ],
      "whyPoints": [
        "التقسيم مبني على الطرف الخارجي، مش سرعة الجهاز."
      ],
      "topicId": "devices",
      "slide": 1,
      "origin": "Chapter 7 · §7.1: External Devices and Character Codes",
      "lectureId": "5"
    },
    {
      "id": "c7-dr-2",
      "num": "7.2",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "What is the International Reference Alphabet?",
      "modelAnswerEn": [
        "IRA is a 7-bit character code with 128 code values for printable characters and control functions."
      ],
      "whyPoints": [
        "مش كل قيمة حرف بيتطبع؛ فيه أكواد تحكّم."
      ],
      "topicId": "devices",
      "slide": 1,
      "origin": "Chapter 7 · §7.1: External Devices and Character Codes",
      "lectureId": "5"
    },
    {
      "id": "c7-dr-3",
      "num": "7.3",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "What are the major functions of an I/O module?",
      "modelAnswerEn": [
        "Control and timing; processor communication; device communication; data buffering; error detection."
      ],
      "whyPoints": [
        "قول ناحيتي التواصل منفصلين. الـBuffer يعالج فرق السرعة مش أخطاء النقل."
      ],
      "topicId": "io-modules",
      "slide": 2,
      "origin": "Chapter 7 · §7.2: I/O Module Functions",
      "lectureId": "5"
    },
    {
      "id": "c7-dr-4",
      "num": "7.4",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "List and briefly define three techniques for performing I/O.",
      "modelAnswerEn": [
        "Programmed I/O: the CPU polls status and transfers each item.",
        "Interrupt-driven I/O: the device interrupts when ready; CPU/handler transfers data.",
        "DMA: the CPU initializes a controller that transfers data between the I/O module and memory."
      ],
      "whyPoints": [
        "ميّز مين بينتظر ومين بينقل؛ عدم الـPolling مش بالضرورة DMA."
      ],
      "topicId": "io-programmed",
      "slide": 3,
      "origin": "Chapter 7 · §7.3: Programmed I/O and Addressing",
      "lectureId": "5"
    },
    {
      "id": "c7-dr-5",
      "num": "7.5",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "Distinguish memory-mapped I/O from isolated I/O.",
      "modelAnswerEn": [
        "Memory-mapped I/O shares the memory address space and uses memory-access instructions.",
        "Isolated I/O uses a separate address space and I/O-specific instructions."
      ],
      "whyPoints": [
        "وجود عنوان للـDevice في نفس المساحة مش معناه إن الـPort خلية RAM."
      ],
      "topicId": "io-programmed",
      "slide": 3,
      "origin": "Chapter 7 · §7.3: Programmed I/O and Addressing",
      "lectureId": "5"
    },
    {
      "id": "c7-dr-6",
      "num": "7.6",
      "section": "Sheet 7",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 7",
      "type": "essay",
      "q": "How does the processor determine which device issued an interrupt?",
      "modelAnswerEn": [
        "Use multiple interrupt lines, software polling, daisy-chain identification (hardware polling), or bus arbitration with device identification/vectoring."
      ],
      "whyPoints": [
        "قول إزاي الأسلوب يعرّف المصدر؛ كون فيه Request بس ما يحدّدش صاحبه لو الخط مشترك."
      ],
      "topicId": "io-interrupt",
      "slide": 4,
      "origin": "Chapter 7 · §7.4: Interrupt-driven I/O and Identification",
      "lectureId": "5"
    },
    {
      "id": "c7-pr-1",
      "num": "1",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "A sensor exchanging measurements belongs to which external-device category?",
      "options": [
        "Human-readable",
        "Machine-readable",
        "Program status",
        "Storage hierarchy"
      ],
      "correct": 1,
      "whyPoints": [
        "الطرف الخارجي آلة بتنتج إشارة مش مستخدم بيقرا شاشة."
      ],
      "topicId": "devices",
      "slide": 1,
      "origin": "Chapter 7 · External Devices and Character Codes",
      "lectureId": "5"
    },
    {
      "id": "c7-pr-2",
      "num": "2",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which function compensates for a speed mismatch?",
      "options": [
        "Data buffering",
        "Opcode decoding only",
        "Branch prediction",
        "Address translation"
      ],
      "correct": 0,
      "whyPoints": [
        "الـBuffer يمسك القيمة لحد ما الطرف التاني يبقى جاهز."
      ],
      "topicId": "io-modules",
      "slide": 2,
      "origin": "Chapter 7 · I/O Module Functions",
      "lectureId": "5"
    },
    {
      "id": "c7-pr-3",
      "num": "3",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which technique repeatedly polls a status register?",
      "options": [
        "DMA completion",
        "Programmed I/O",
        "An indirect fetch",
        "Cache mapping"
      ],
      "correct": 1,
      "whyPoints": [
        "الـCPU يعمل Test لحدّ ما الجاهزية تتغير."
      ],
      "topicId": "io-programmed",
      "slide": 3,
      "origin": "Chapter 7 · Programmed I/O and Addressing",
      "lectureId": "5"
    },
    {
      "id": "c7-pr-4",
      "num": "4",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "What is passed along a daisy chain to identify an interrupt source?",
      "options": [
        "A cache tag",
        "An interrupt acknowledge",
        "A virtual address",
        "A page frame"
      ],
      "correct": 1,
      "whyPoints": [
        "الطلب بيتعرف لما الجهاز الطالب ياخد الـAcknowledge ويدي هويته."
      ],
      "topicId": "io-interrupt",
      "slide": 4,
      "origin": "Chapter 7 · Interrupt-driven I/O and Identification",
      "lectureId": "5"
    },
    {
      "id": "c7-pr-5",
      "num": "5",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "In a fly-by DMA transfer, where is the payload?",
      "options": [
        "Always inside the CPU accumulator",
        "Directly on the memory–I/O data path",
        "Inside the clock generator",
        "Stored in the DMA chip for every word"
      ],
      "correct": 1,
      "whyPoints": [
        "الـController يدير العنوان والإشارات؛ الـPayload مش لازم يعدّي جوّه الشريحة."
      ],
      "topicId": "io-dma",
      "slide": 5,
      "origin": "Chapter 7 · Direct Memory Access",
      "lectureId": "5"
    },
    {
      "id": "bank-mid-2026-q15",
      "num": "Q15",
      "q": "Define the differences between programmed I/O, interrupt-driven I/O, and DMA, including the CPU role in each. (6 pts)",
      "origin": "Chapter 7 · §§7.3–7.5 · Sheet 7.4",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "essay",
      "modelAnswerEn": [
        "Programmed I/O: the CPU polls device status and transfers each item itself.",
        "Interrupt-driven I/O: the device signals readiness; the CPU can do other work while waiting, then the handler transfers the data.",
        "DMA: the CPU configures the transfer; the DMA controller moves the block directly between I/O and memory, normally signalling completion to the CPU."
      ],
      "whyPoints": [
        "جاوب عن سؤالين في كل سطر: مين بيعرف إن الجهاز جاهز؟ ومين بينقل الـData؟",
        "Interrupt-driven مش زي DMA. في الأول الـCPU لسه بينقل، حتى لو مش بيفضل يعمل Polling. في DMA ما تقولش إن الـCPU غايب تمامًا؛ لسه بيجهّز العملية."
      ],
      "group": "mid",
      "topicId": "io-programmed",
      "lectureId": "5",
      "slide": 3,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q15"
    },
    {
      "id": "check-7-io-modules",
      "num": "io-modules",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Buffering and error detection in the context of I/O Module Functions.",
      "type": "essay",
      "modelAnswerEn": [
        "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors."
      ],
      "whyPoints": [
        "Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا."
      ],
      "slide": 2,
      "topicId": "io-modules",
      "origin": "Sections 7.1–7.5 only",
      "lectureId": "5"
    },
    {
      "id": "check-7-io-interrupt",
      "num": "io-interrupt",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain 8259A and 8255A examples in the context of Interrupt-driven I/O and Identification.",
      "type": "essay",
      "modelAnswerEn": [
        "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes."
      ],
      "whyPoints": [
        "8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين."
      ],
      "slide": 4,
      "topicId": "io-interrupt",
      "origin": "Sections 7.1–7.5 only",
      "lectureId": "5"
    },
    {
      "id": "check-7-io-dma",
      "num": "io-dma",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Intel 8237A fly-by example in the context of Direct Memory Access.",
      "type": "essay",
      "modelAnswerEn": [
        "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral."
      ],
      "whyPoints": [
        "الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص."
      ],
      "slide": 5,
      "topicId": "io-dma",
      "origin": "Sections 7.1–7.5 only",
      "lectureId": "5"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['5'] = {
  "title": "Input/Output",
  "badgeCode": "CS221 · CH 7",
  "shortTitle": "Chapter 7 · Input/Output",
  "lessonUrl": "lesson.html?lecture=5",
  "masteryUrl": "quiz.html?chapter=7&set=doctor",
  "questionHeading": "Professor’s Sheet · Suggested Short Answers",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Compare the terms",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "External Devices and Character Codes",
      "tag": "§7.1",
      "enPoints": [
        "Three peripheral classes: Peripheral categories: human-readable, machine-readable, and communication devices.",
        "International Reference Alphabet: IRA is a 7-bit character code with 128 values for printable characters and control functions."
      ],
      "arPoints": [
        "Human-readable زي Keyboard وMonitor للتعامل مع الإنسان. Machine-readable زي Sensor أو Disk للتعامل مع معدات. Communication Devices بتنقل البيانات لأنظمة بعيدة. الـDisk بيحتاج أوامر اختيار وقراءة/كتابة؛ مش مجرد Array جوّه المعالج.",
        "الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر."
      ]
    },
    {
      "term": "I/O Module Functions",
      "tag": "§7.2",
      "enPoints": [
        "Control and timing: Control and timing coordinate the sequence of operations between internal and external resources.",
        "Processor and device communication: Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control.",
        "Buffering and error detection: Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors."
      ],
      "arPoints": [
        "نسأل عن الجاهزية، نختار الجهاز، نبدأ النقل، وبعدها نؤكد الاكتمال. الـModule ينسّق العمليات دي مع الـCPU والـDevice بدل ما الإشارات توصل في وقت غير صالح.",
        "ناحية الـCPU: قبول الأوامر وفك العنوان، تبادل البيانات، وإبلاغ الحالة. ناحية الـDevice: إرسال إشارات تحكّم مناسبة لحدوده وقراءة بياناته وحالته. ممكن Module واحدة تخدم أكتر من جهاز.",
        "Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا."
      ]
    },
    {
      "term": "Programmed I/O and Addressing",
      "tag": "§7.3",
      "enPoints": [
        "Control, test, read and write: Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
        "Memory-mapped vs. isolated I/O: Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions."
      ],
      "arPoints": [
        "Control يشغّل وظيفة للجهاز. Test يفحص حالة أو جاهزية. Read ينقل البيانات من الجهاز عبر الـModule للـCPU. Write يطلع بيانات من الـCPU للجهاز. المعالج يكرر أوامر النقل بعدد العناصر المطلوبة.",
        "Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية."
      ]
    },
    {
      "term": "Interrupt-driven I/O and Identification",
      "tag": "§7.4",
      "enPoints": [
        "Multiple lines and software polling: Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
        "Daisy chain and bus arbitration: Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification.",
        "8259A and 8255A examples: 8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes."
      ],
      "arPoints": [
        "ممكن خط Interrupt منفصل يميز مصدر أو مجموعة، لكن عدد الخطوط محدود. في Software Polling الـHandler يقرأ حالة الأجهزة لحدّ ما يعثر على صاحب الطلب؛ أبسط في الـHardware، لكنه بياخد زمن والمسح نفسه ممكن يفرض ترتيب أولوية.",
        "في Daisy Chain إشارة الاعتراف تمر على الأجهزة بالترتيب؛ الجهاز الطالب يلتقطها ويضع Vector أو ID. في Bus Arbitration الوحدة تكسب استخدام الـBus وبعدين تحدد نفسها. قارن ده بالـSoftware Polling اللي بيستهلك Instructions من الـCPU.",
        "8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين."
      ]
    },
    {
      "term": "Direct Memory Access",
      "tag": "§7.5",
      "enPoints": [
        "Initialization and completion: The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion.",
        "Bus ownership and cycle stealing: Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word.",
        "Intel 8237A fly-by example: The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral."
      ],
      "arPoints": [
        "الـCPU يدي الـDMA الاتجاه، عنوان الجهاز، بداية منطقة الـMemory وعدد العناصر. الـDMA يدير Address وCount مع كل نقل، ولما يخلص غالبًا يبعث Interrupt بدل طلب واحد لكل Word.",
        "لو الاتنين محتاجين نفس الـBus، الـDMA يطلب حق الاستخدام. أثناء دورة مُستعارة المعالج ممكن يستنى الـBus، لكن ما بيعملش دخول ISR لكل كلمة. تجميع الـDMA مع I/O Module أو وجود I/O Bus منفصلة يغيّر عدد مرات استخدام الـSystem Bus.",
        "الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "External Devices and Character Codes",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Three peripheral classes",
          "Peripheral categories: human-readable, machine-readable, and communication devices."
        ],
        [
          "International Reference Alphabet",
          "IRA is a 7-bit character code with 128 values for printable characters and control functions."
        ]
      ]
    },
    {
      "title": "I/O Module Functions",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Control and timing",
          "Control and timing coordinate the sequence of operations between internal and external resources."
        ],
        [
          "Processor and device communication",
          "Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control."
        ],
        [
          "Buffering and error detection",
          "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors."
        ]
      ]
    },
    {
      "title": "Programmed I/O and Addressing",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Control, test, read and write",
          "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data."
        ],
        [
          "Memory-mapped vs. isolated I/O",
          "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions."
        ]
      ]
    },
    {
      "title": "Interrupt-driven I/O and Identification",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Multiple lines and software polling",
          "Identify the source by dedicated/multiple interrupt lines or by software polling of device status."
        ],
        [
          "Daisy chain and bus arbitration",
          "Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification."
        ],
        [
          "8259A and 8255A examples",
          "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes."
        ]
      ]
    },
    {
      "title": "Direct Memory Access",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Initialization and completion",
          "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion."
        ],
        [
          "Bus ownership and cycle stealing",
          "Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word."
        ],
        [
          "Intel 8237A fly-by example",
          "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Follow the operation",
      "lines": [
        "Peripheral categories: human-readable, machine-readable, and communication devices.",
        "Control and timing coordinate the sequence of operations between internal and external resources.",
        "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
        "Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
        "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion."
      ],
      "steps": [
        "صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة.",
        "في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف.",
        "فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data.",
        "الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب.",
        "الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني."
      ]
    }
  ],
  "traps": [
    {
      "title": "External Devices and Character Codes",
      "points": [
        "صنّف الجهاز حسب اللي بيتواصل معاه، وميّز شفرة الحرف عن شكل الحرف على الشاشة."
      ],
      "english": "Peripheral categories: human-readable, machine-readable, and communication devices.",
      "badge": "§7.1"
    },
    {
      "title": "I/O Module Functions",
      "points": [
        "في سؤال الوظائف اكتب الخمسة، وماتكرّرش نقل البيانات تحت اسمين من غير تمييز الطرف."
      ],
      "english": "Control and timing coordinate the sequence of operations between internal and external resources.",
      "badge": "§7.2"
    },
    {
      "title": "Programmed I/O and Addressing",
      "points": [
        "فرّق بين Test وRead: الأول بيسأل عن الحالة، والتاني بينقل Data."
      ],
      "english": "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
      "badge": "§7.3"
    },
    {
      "title": "Interrupt-driven I/O and Identification",
      "points": [
        "الـVector يحدد خدمة الجهاز؛ Priority ترتّب الطلبات لو أكتر من واحد طلب."
      ],
      "english": "Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
      "badge": "§7.4"
    },
    {
      "title": "Direct Memory Access",
      "points": [
        "الـCPU مش بينسخ كل Word، لكن الـBus ممكن يبقى مشغول بالنقل فترة؛ DMA مش مجاني."
      ],
      "english": "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion.",
      "badge": "§7.5"
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.1",
      "q": "List the three broad classifications of external devices.",
      "answer": "Human-readable, machine-readable, and communication devices.",
      "whyPoints": [
        "التقسيم مبني على الطرف الخارجي، مش سرعة الجهاز."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.2",
      "q": "What is the International Reference Alphabet?",
      "answer": "IRA is a 7-bit character code with 128 code values for printable characters and control functions.",
      "whyPoints": [
        "مش كل قيمة حرف بيتطبع؛ فيه أكواد تحكّم."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.3",
      "q": "What are the major functions of an I/O module?",
      "answer": "Control and timing; processor communication; device communication; data buffering; error detection.",
      "whyPoints": [
        "قول ناحيتي التواصل منفصلين. الـBuffer يعالج فرق السرعة مش أخطاء النقل."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.4",
      "q": "List and briefly define three techniques for performing I/O.",
      "answer": "Programmed I/O: the CPU polls status and transfers each item.\nInterrupt-driven I/O: the device interrupts when ready; CPU/handler transfers data.\nDMA: the CPU initializes a controller that transfers data between the I/O module and memory.",
      "whyPoints": [
        "ميّز مين بينتظر ومين بينقل؛ عدم الـPolling مش بالضرورة DMA."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.5",
      "q": "Distinguish memory-mapped I/O from isolated I/O.",
      "answer": "Memory-mapped I/O shares the memory address space and uses memory-access instructions.\nIsolated I/O uses a separate address space and I/O-specific instructions.",
      "whyPoints": [
        "وجود عنوان للـDevice في نفس المساحة مش معناه إن الـPort خلية RAM."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 7 · 7.6",
      "q": "How does the processor determine which device issued an interrupt?",
      "answer": "Use multiple interrupt lines, software polling, daisy-chain identification (hardware polling), or bus arbitration with device identification/vectoring.",
      "whyPoints": [
        "قول إزاي الأسلوب يعرّف المصدر؛ كون فيه Request بس ما يحدّدش صاحبه لو الخط مشترك."
      ]
    }
  ],
  "quick": [
    [
      "External Devices and Character Codes",
      "Peripheral categories: human-readable, machine-readable, and communication devices."
    ],
    [
      "I/O Module Functions",
      "Control and timing coordinate the sequence of operations between internal and external resources."
    ],
    [
      "Programmed I/O and Addressing",
      "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data."
    ],
    [
      "Interrupt-driven I/O and Identification",
      "Identify the source by dedicated/multiple interrupt lines or by software polling of device status."
    ],
    [
      "Direct Memory Access",
      "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion."
    ]
  ],
  "glossary": [
    [
      "Three peripheral classes",
      1,
      "Peripheral categories: human-readable, machine-readable, and communication devices.",
      "Human-readable زي Keyboard وMonitor للتعامل مع الإنسان. Machine-readable زي Sensor أو Disk للتعامل مع معدات. Communication Devices بتنقل البيانات لأنظمة بعيدة. الـDisk بيحتاج أوامر اختيار وقراءة/كتابة؛ مش مجرد Array جوّه المعالج."
    ],
    [
      "International Reference Alphabet",
      1,
      "IRA is a 7-bit character code with 128 values for printable characters and control functions.",
      "الـIRA ترميز 7-bit فيه 128 نمط للحروف والأرقام وعلامات الترقيم وControl Characters. ضغطة المفتاح بتتحوّل لكود؛ والطرف المستقبل يفسّره حسب الترميز. مش كل كود لازم يرسم رمز ظاهر."
    ],
    [
      "Control and timing",
      2,
      "Control and timing coordinate the sequence of operations between internal and external resources.",
      "نسأل عن الجاهزية، نختار الجهاز، نبدأ النقل، وبعدها نؤكد الاكتمال. الـModule ينسّق العمليات دي مع الـCPU والـDevice بدل ما الإشارات توصل في وقت غير صالح."
    ],
    [
      "Processor and device communication",
      2,
      "Processor communication includes command decoding, data, status and address recognition; device communication exchanges device-specific data, status and control.",
      "ناحية الـCPU: قبول الأوامر وفك العنوان، تبادل البيانات، وإبلاغ الحالة. ناحية الـDevice: إرسال إشارات تحكّم مناسبة لحدوده وقراءة بياناته وحالته. ممكن Module واحدة تخدم أكتر من جهاز."
    ],
    [
      "Buffering and error detection",
      2,
      "Buffering absorbs speed differences. Error detection identifies and reports device or transfer errors.",
      "Buffer يمسك البيانات مؤقتًا عشان اختلاف سرعة الطرفين. Error Detection يكتشف مشكلة زي خطأ نقل أو عطل جهاز ويبلّغ الحالة؛ مش معناه إن أي خطأ اتصلّح تلقائيًا."
    ],
    [
      "Control, test, read and write",
      3,
      "Programmed I/O uses control, test, read and write commands; the processor checks status and transfers data.",
      "Control يشغّل وظيفة للجهاز. Test يفحص حالة أو جاهزية. Read ينقل البيانات من الجهاز عبر الـModule للـCPU. Write يطلع بيانات من الـCPU للجهاز. المعالج يكرر أوامر النقل بعدد العناصر المطلوبة."
    ],
    [
      "Memory-mapped vs. isolated I/O",
      3,
      "Memory-mapped I/O shares memory address space and memory-access instructions. Isolated I/O uses separate I/O addressing and instructions.",
      "Memory-mapped بيحط I/O Registers في نفس Address Space بتاع الـMemory، فنستخدم أوامر Load/Store المناسبة. ده مش معناه إن المنفذ نفسه RAM. Isolated I/O عنده Address Space منفصلة وأوامر I/O مميزة؛ نفس الرقم ممكن يكون عنوان Memory أو Port حسب نوع العملية."
    ],
    [
      "Multiple lines and software polling",
      4,
      "Identify the source by dedicated/multiple interrupt lines or by software polling of device status.",
      "ممكن خط Interrupt منفصل يميز مصدر أو مجموعة، لكن عدد الخطوط محدود. في Software Polling الـHandler يقرأ حالة الأجهزة لحدّ ما يعثر على صاحب الطلب؛ أبسط في الـHardware، لكنه بياخد زمن والمسح نفسه ممكن يفرض ترتيب أولوية."
    ],
    [
      "Daisy chain and bus arbitration",
      4,
      "Daisy chaining passes an acknowledge along a priority chain; bus arbitration lets the requesting module gain the bus and supply identification.",
      "في Daisy Chain إشارة الاعتراف تمر على الأجهزة بالترتيب؛ الجهاز الطالب يلتقطها ويضع Vector أو ID. في Bus Arbitration الوحدة تكسب استخدام الـBus وبعدين تحدد نفسها. قارن ده بالـSoftware Polling اللي بيستهلك Instructions من الـCPU."
    ],
    [
      "8259A and 8255A examples",
      4,
      "8259A is an interrupt controller; 8255A is a programmable peripheral interface with data ports and configurable modes.",
      "8259A يجمع طلبات ويدير Mask وأولوية ويقدّم معلومة تساعد على اختيار الـISR. أما 8255A فهي Programmable Peripheral Interface للمنافذ A وB وC؛ الـControl Word يحدد أنماط واتجاهات، وHandshake لو النمط محتاجه. متبدّلش وظيفة الشريحتين."
    ],
    [
      "Initialization and completion",
      5,
      "The CPU specifies transfer direction, device, memory start and count. The DMA controller performs the transfer and typically interrupts on completion.",
      "الـCPU يدي الـDMA الاتجاه، عنوان الجهاز، بداية منطقة الـMemory وعدد العناصر. الـDMA يدير Address وCount مع كل نقل، ولما يخلص غالبًا يبعث Interrupt بدل طلب واحد لكل Word."
    ],
    [
      "Bus ownership and cycle stealing",
      5,
      "Cycle stealing lets DMA use a bus cycle that the CPU might otherwise need. It is not an interrupt for every word.",
      "لو الاتنين محتاجين نفس الـBus، الـDMA يطلب حق الاستخدام. أثناء دورة مُستعارة المعالج ممكن يستنى الـBus، لكن ما بيعملش دخول ISR لكل كلمة. تجميع الـDMA مع I/O Module أو وجود I/O Bus منفصلة يغيّر عدد مرات استخدام الـSystem Bus."
    ],
    [
      "Intel 8237A fly-by example",
      5,
      "The 8237A supplies transfer addresses, counts and control signals. In a fly-by transfer the data path is directly between memory and the peripheral.",
      "الجهاز يطلب DMA؛ المتحكم يطلب الـBus من المعالج، وبعد الإذن يحدد العنوان واتجاه النقل. في Fly-by الـData تعدّي على الـBus بين Memory والجهاز من غير تخزينها في الشريحة نفسها. لازم Addresses وCount يتحدّثوا لحد ما الطلب يخلص."
    ]
  ]
};

window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['6'] = {
  "id": "6",
  "chapterId": "14",
  "title": "Chapter 14 · Processor Structure and Function",
  "courseId": "computer-architecture",
  "subtitle": "Processor Structure and Function",
  "subtitleAr": "تركيب المعالج وطريقة شغله",
  "scope": "Sections 14.1–14.4 · pp. 489–514",
  "scopeNote": "اقرأ من صفحة 489 لحد 514 من الجزء المرفق. أسئلة شيت 14 كلها موجودة، بما فيها طرق التعامل مع الـBranch ومسألة 14.7. مش بنفتح باقي الفصل كأنه مقرر.",
  "pdfPath": "materials/arch/Arch_Ch14_Book.pdf",
  "bookPath": "materials/arch/Arch_Ch14_Book.pdf",
  "bookOnly": true,
  "bookOffset": 487,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "processor-registers",
      "section": "14.1–14.2",
      "title": "Processor Organization and Registers",
      "enTitle": "Processor Organization and Registers",
      "titleAr": "تنظيم المعالج وأدوار التخزين السريع",
      "openingQuestion": "ليه محتاجين Registers جوّه الـCPU مع إن فيه Main Memory؟",
      "intro": "الـCPU لازم يجيب ويفهم Instructions، يجيب Operands، يعالجها ويرجّع نتايج. الرجوع للـMemory في كل خطوة يزود النقل والوقت؛ الـRegisters توفر أماكن قريبة للبيانات والتحكّم. الـInternal Bus بيربط الـRegisters والـALU، والـControl Unit تنظم مسار كل نقلة.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "فرّق بين User-visible Registers اللي البرنامج يقدر يستخدمها، وControl/Status Registers اللي بتدير التنفيذ.",
      "termTitle": "Processor Organization and Registers in detail",
      "termTitleAr": "تنظيم المعالج وأدوار التخزين السريع بالتفصيل",
      "terms": [
        {
          "term": "User-visible registers",
          "titleAr": "المتاح للبرنامج",
          "ar": "General-purpose ممكن يشيل Operands أو عناوين حسب الـISA. Data Registers للقيم، وAddress Registers للعناوين زي Stack Pointer وIndex. وجود عدد كبير يقلل الرجوع للذاكرة، لكن لازم ترميز الأوامر يقدر يحددهم. المستخدم هنا معناه برنامج على مستوى الآلة، مش واجهة الشخص.",
          "en": "User-visible registers reduce main-memory references by holding data, addresses and intermediate results.",
          "keys": []
        },
        {
          "term": "Condition codes and PSW",
          "titleAr": "النتيجة معرفتنا إيه غير القيمة؟",
          "ar": "بعد عملية حساب الـCPU ممكن يحدّث Flags: Zero لو الناتج صفر، Sign لإشارته، Carry للخروج من عرض الجمع غير الموقّع، Overflow لمشكلة المدى الموقّع. Branch يقدر يعتمد على Flag من غير ما يعيد الحساب. الـPSW بيجمع الحالة مع Bits تحكّم زي Interrupt Enable أو وضع التشغيل حسب المعالج.",
          "en": "Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information.",
          "keys": []
        },
        {
          "term": "Control and status registers",
          "titleAr": "متابعة عنوان التنفيذ وحالته",
          "ar": "PC وIR بيحددوا مجرى تنفيذ الأوامر. MAR وMBR بينظموا انتقال عنوان وقيمة مع الـMemory. مش كل Register داخلي لازم يبقى ظاهر كاسم ينفع المبرمج يستخدمه. وقت المقاطعة لازم نحافظ على سياق يكفي للرجوع.",
          "en": "Control/status registers guide execution and preserve processor state; PC, IR, MAR and MBR have distinct roles.",
          "keys": []
        },
        {
          "term": "8086 and other organizations",
          "titleAr": "أسماء مرتبطة بمعمارية معيّنة",
          "ar": "شكل 14.3 يقارن تنظيمات مختلفة. 8086 عنده AX وBX وCX وDX كـData Registers طولهم 16 bits وقابلين لاستخدامات عامة وخاصّة. DL هو النصف الأقل من DX. الـ68000 مفصول فيه Data وAddress Registers؛ مفيش لستة أسماء واحدة لكل الـCPUs.",
          "en": "In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: فرّق بين User-visible Registers اللي البرنامج يقدر يستخدمها، وControl/Status Registers اللي بتدير التنفيذ.",
      "deeper": [
        {
          "label": "Original source · 489–496",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            1
          ]
        }
      ],
      "practice": [
        "c14-dr-1",
        "c14-dr-2",
        "c14-dr-3",
        "c14-pr-1",
        "bank-mid-2026-q5",
        "bank-final-dec-2025-q1-8",
        "bank-final-dec-2025-q2-a"
      ],
      "memory": [
        {
          "label": "User-visible registers",
          "titleAr": "المتاح للبرنامج",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: General-purpose ممكن يشيل Operands أو عناوين حسب الـISA. Data Registers للقيم، وAddress Registers للعناوين زي Stack Pointer وIndex. وجود عدد كبير يقلل الرجوع للذاكرة، لكن لازم ترميز الأوامر يقدر يحددهم. المستخدم هنا معناه برنامج على مستوى الآلة، مش واجهة الشخص.",
          "cues": [
            "User-visible registers"
          ],
          "answer": "User-visible registers reduce main-memory references by holding data, addresses and intermediate results."
        },
        {
          "label": "Condition codes and PSW",
          "titleAr": "النتيجة معرفتنا إيه غير القيمة؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: بعد عملية حساب الـCPU ممكن يحدّث Flags: Zero لو الناتج صفر، Sign لإشارته، Carry للخروج من عرض الجمع غير الموقّع، Overflow لمشكلة المدى الموقّع. Branch يقدر يعتمد على Flag من غير ما يعيد الحساب. الـPSW بيجمع الحالة مع Bits تحكّم زي Interrupt Enable أو وضع التشغيل حسب المعالج.",
          "cues": [
            "Condition codes and PSW"
          ],
          "answer": "Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information."
        },
        {
          "label": "Control and status registers",
          "titleAr": "متابعة عنوان التنفيذ وحالته",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: PC وIR بيحددوا مجرى تنفيذ الأوامر. MAR وMBR بينظموا انتقال عنوان وقيمة مع الـMemory. مش كل Register داخلي لازم يبقى ظاهر كاسم ينفع المبرمج يستخدمه. وقت المقاطعة لازم نحافظ على سياق يكفي للرجوع.",
          "cues": [
            "Control and status registers"
          ],
          "answer": "Control/status registers guide execution and preserve processor state; PC, IR, MAR and MBR have distinct roles."
        },
        {
          "label": "8086 and other organizations",
          "titleAr": "أسماء مرتبطة بمعمارية معيّنة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: شكل 14.3 يقارن تنظيمات مختلفة. 8086 عنده AX وBX وCX وDX كـData Registers طولهم 16 bits وقابلين لاستخدامات عامة وخاصّة. DL هو النصف الأقل من DX. الـ68000 مفصول فيه Data وAddress Registers؛ مفيش لستة أسماء واحدة لكل الـCPUs.",
          "cues": [
            "8086 and other organizations"
          ],
          "answer": "In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently."
        }
      ],
      "examFocus": "ليه محتاجين Registers جوّه الـCPU مع إن فيه Main Memory؟",
      "examTip": "فرّق بين User-visible Registers اللي البرنامج يقدر يستخدمها، وControl/Status Registers اللي بتدير التنفيذ.",
      "walk": {
        "ref": "c14-pr-1",
        "cue": "",
        "reason": "Zero عن قيمة الناتج، بينما Interrupt Enable قرار تحكم.",
        "contrast": "8086 and other organizations — explain its role.",
        "tip": "شكل 14.3 يقارن تنظيمات مختلفة. 8086 عنده AX وBX وCX وDX كـData Registers طولهم 16 bits وقابلين لاستخدامات عامة وخاصّة. DL هو النصف الأقل من DX. الـ68000 مفصول فيه Data وAddress Registers؛ مفيش لستة أسماء واحدة لكل الـCPUs.",
        "contrastResult": "In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently."
      },
      "pastRefs": [
        "mid-2026-q5",
        "final-dec-2025-q1-8",
        "final-dec-2025-q2-a"
      ]
    },
    {
      "id": "subcycles",
      "section": "14.3",
      "title": "Fetch, Indirect and Interrupt Data Flow",
      "enTitle": "Fetch, Indirect and Interrupt Data Flow",
      "titleAr": "مسار العنوان والمحتوى في كل دورة",
      "openingQuestion": "بعد ما الـIR يمسك الكود، عنوان الـOperand جاهز ولا لسه محتاجين نجيبه؟",
      "intro": "الـIndirect Addressing بيخلّي العنوان المكتوب في الـInstruction يشاور على مكان فيه العنوان الفعلي. عشان كده ممكن يبقى فيه قراية زيادة قبل التنفيذ. أمّا الـInterrupt Cycle فاللي بيتحفظ فيها عنوان هنرجع له مش Operand.",
      "bridge": "شفنا كل Register وظيفته إيه؛ دلوقتي نتتبّع نفس القيم وهي بتعدّي من مكان لمكان.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "في الـFetch بنجيب Instruction، في الـIndirect بنجيب Address، وفي الـInterrupt بنحفظ مكان الرجوع.",
      "termTitle": "Fetch, Indirect and Interrupt Data Flow in detail",
      "termTitleAr": "مسار العنوان والمحتوى في كل دورة بالتفصيل",
      "terms": [
        {
          "term": "Fetch data flow",
          "titleAr": "جلب الأمر",
          "ar": "انسخ PC للـMAR عشان تختار مكان في الـMemory. ابعت Read، استقبل الـWord في الـMBR وانقلها للـIR. الـPC يتقدّم للجاي. نقل القيمة مش بيمسح مصدرها.",
          "en": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
          "keys": []
        },
        {
          "term": "Indirect data flow",
          "titleAr": "جلب العنوان الفعلي",
          "ar": "ناخد حقل العنوان من IR للـMAR. نقرأ الـMemory في MBR، ونستخدم حقل العنوان اللي رجع كـEffective Address. دلوقتي بس يقدر الـExecute يتعامل مع الـOperand المطلوب. ما تحطش الـOperand نفسه في الإجابة بدل عنوانه.",
          "en": "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address.",
          "keys": []
        },
        {
          "term": "Interrupt data flow",
          "titleAr": "حفظ الرجوع قبل التحويل",
          "ar": "في نموذج الكتاب المعالج يحط عنوان الرجوع في MBR، وMAR يختار مكان الحفظ، ثم يحصل Write. الـPC يتجه لبداية الـHandler. أنظمة فعلية ممكن تستخدم Stack وتحفظ PSW كمان، لكن ما تفترضش مكان حفظ ثابت لكل Architectures.",
          "en": "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: في الـFetch بنجيب Instruction، في الـIndirect بنجيب Address، وفي الـInterrupt بنحفظ مكان الرجوع.",
      "deeper": [
        {
          "label": "Original source · 497–499",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            2
          ]
        }
      ],
      "practice": [
        "c14-dr-4",
        "c14-pr-2",
        "bank-mid-2026-q7",
        "bank-mid-2026-q12"
      ],
      "memory": [
        {
          "label": "Fetch data flow",
          "titleAr": "جلب الأمر",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: انسخ PC للـMAR عشان تختار مكان في الـMemory. ابعت Read، استقبل الـWord في الـMBR وانقلها للـIR. الـPC يتقدّم للجاي. نقل القيمة مش بيمسح مصدرها.",
          "cues": [
            "Fetch data flow"
          ],
          "answer": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction."
        },
        {
          "label": "Indirect data flow",
          "titleAr": "جلب العنوان الفعلي",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: ناخد حقل العنوان من IR للـMAR. نقرأ الـMemory في MBR، ونستخدم حقل العنوان اللي رجع كـEffective Address. دلوقتي بس يقدر الـExecute يتعامل مع الـOperand المطلوب. ما تحطش الـOperand نفسه في الإجابة بدل عنوانه.",
          "cues": [
            "Indirect data flow"
          ],
          "answer": "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address."
        },
        {
          "label": "Interrupt data flow",
          "titleAr": "حفظ الرجوع قبل التحويل",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في نموذج الكتاب المعالج يحط عنوان الرجوع في MBR، وMAR يختار مكان الحفظ، ثم يحصل Write. الـPC يتجه لبداية الـHandler. أنظمة فعلية ممكن تستخدم Stack وتحفظ PSW كمان، لكن ما تفترضش مكان حفظ ثابت لكل Architectures.",
          "cues": [
            "Interrupt data flow"
          ],
          "answer": "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction."
        }
      ],
      "examFocus": "بعد ما الـIR يمسك الكود، عنوان الـOperand جاهز ولا لسه محتاجين نجيبه؟",
      "examTip": "في الـFetch بنجيب Instruction، في الـIndirect بنجيب Address، وفي الـInterrupt بنحفظ مكان الرجوع.",
      "walk": {
        "ref": "c14-pr-2",
        "cue": "",
        "reason": "السؤال عن العنوان الوسيط قبل جلب القيمة.",
        "contrast": "Interrupt data flow — explain its role.",
        "tip": "في نموذج الكتاب المعالج يحط عنوان الرجوع في MBR، وMAR يختار مكان الحفظ، ثم يحصل Write. الـPC يتجه لبداية الـHandler. أنظمة فعلية ممكن تستخدم Stack وتحفظ PSW كمان، لكن ما تفترضش مكان حفظ ثابت لكل Architectures.",
        "contrastResult": "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction."
      },
      "pastRefs": [
        "mid-2026-q7",
        "mid-2026-q12"
      ]
    },
    {
      "id": "pipeline",
      "section": "14.4",
      "title": "Pipelining and Hazards",
      "enTitle": "Pipelining and Hazards",
      "titleAr": "تداخل الأوامر وإيه اللي ممكن يعطّله",
      "openingQuestion": "لو أول Instruction أخدت خمس Steps، إزاي بعد كده يطلع ناتج كل Cycle؟",
      "intro": "بنقسّم التنفيذ لمراحل، وكل مرحلة تشتغل على Instruction مختلفة في نفس الوقت. أول نتيجة تستنى ملء المراحل. بعد الملء، في الحالة المثالية، كل Tick يطلع ناتج. ده تحسين للـThroughput، مش اختصار زمن كل Instruction للنُطق بمرحلة واحدة.",
      "bridge": "الـFetch والـExecute في الشرح اللي فات كانوا لنفس الأمر. في Pipeline ممكن Fetch الجاي يحصل أثناء شغل أمر أقدم.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "ميّز مدة Instruction واحدة عن معدل اكتمال Instructions كتير؛ Stall أو Flush ينقصوا المكسب.",
      "termTitle": "Pipelining and Hazards in detail",
      "termTitleAr": "تداخل الأوامر وإيه اللي ممكن يعطّله بالتفصيل",
      "terms": [
        {
          "term": "Stage timing and overlap",
          "titleAr": "زمن المرحلة والتداخل",
          "ar": "مثال الكتاب يقسّم الشغل لـFI وDI وCO وFO وEI وWO: جلب الأمر، فكّه، حساب عناوين Operands، جلبهم، تنفيذ، ثم كتابة النتيجة. مش كل Instruction تستخدم كل الموارد بنفس الدرجة. زمن الـClock لازم يكفي أبطأ مرحلة مع تكلفة الفصل بين المراحل.",
          "en": "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead.",
          "keys": []
        },
        {
          "term": "Structural hazard",
          "titleAr": "اتنين محتاجين نفس المورد",
          "ar": "لو Instruction بتجيب Data من Memory أحادية المنفذ في نفس اللحظة اللي الجاية عايزة Fetch من نفس المنفذ، مينفعش الاتنين يستخدموه سوا. نوقف واحدة أو نوفر مورد منفصل. ده مش اعتماد على نتيجة.",
          "en": "A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port.",
          "keys": []
        },
        {
          "term": "Data hazard",
          "titleAr": "قيمة مطلوبة لسه مش جاهزة",
          "ar": "لو الأولى بتكتب R1 والتانية بتحاول تقرا R1 قبل ما النتيجة تجهز، دي RAW. ممكن نعمل Stall أو Forwarding لو المسار والتوقيت يسمحوا. WAR وWAW بيظهروا في تنظيمات تسمح بترتيب قراءة/كتابة مختلف. وجود اعتماد مش معناه بالضرورة Stall لو القيمة بتتوصل في الوقت.",
          "en": "A data hazard arises when overlapping instructions would use a value in the wrong order. RAW is a read of a result not yet available.",
          "keys": []
        },
        {
          "term": "Control hazard",
          "titleAr": "مش عارفين عنوان الجاي",
          "ar": "لو Conditional Branch لسه ما اتحسمش، الجلب المتتابع ممكن يجيب طريق مش هيتنفّذ. لو التوقع غلط بنتخلّص من الشغل على الطريق الغلط ونجيب من العنوان الصح. ده غير مشكلة إن الـALU مشغولة.",
          "en": "A control hazard arises when the next fetch address depends on an unresolved control transfer.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: ميّز مدة Instruction واحدة عن معدل اكتمال Instructions كتير؛ Stall أو Flush ينقصوا المكسب.",
      "deeper": [
        {
          "label": "Original source · 500–509",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            3
          ]
        }
      ],
      "practice": [
        "c14-dr-5",
        "c14-pr-3",
        "bank-mid-2026-q9",
        "bank-mid-2026-q14"
      ],
      "memory": [
        {
          "label": "Stage timing and overlap",
          "titleAr": "زمن المرحلة والتداخل",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: مثال الكتاب يقسّم الشغل لـFI وDI وCO وFO وEI وWO: جلب الأمر، فكّه، حساب عناوين Operands، جلبهم، تنفيذ، ثم كتابة النتيجة. مش كل Instruction تستخدم كل الموارد بنفس الدرجة. زمن الـClock لازم يكفي أبطأ مرحلة مع تكلفة الفصل بين المراحل.",
          "cues": [
            "Stage timing and overlap"
          ],
          "answer": "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead."
        },
        {
          "label": "Structural hazard",
          "titleAr": "اتنين محتاجين نفس المورد",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لو Instruction بتجيب Data من Memory أحادية المنفذ في نفس اللحظة اللي الجاية عايزة Fetch من نفس المنفذ، مينفعش الاتنين يستخدموه سوا. نوقف واحدة أو نوفر مورد منفصل. ده مش اعتماد على نتيجة.",
          "cues": [
            "Structural hazard"
          ],
          "answer": "A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port."
        },
        {
          "label": "Data hazard",
          "titleAr": "قيمة مطلوبة لسه مش جاهزة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لو الأولى بتكتب R1 والتانية بتحاول تقرا R1 قبل ما النتيجة تجهز، دي RAW. ممكن نعمل Stall أو Forwarding لو المسار والتوقيت يسمحوا. WAR وWAW بيظهروا في تنظيمات تسمح بترتيب قراءة/كتابة مختلف. وجود اعتماد مش معناه بالضرورة Stall لو القيمة بتتوصل في الوقت.",
          "cues": [
            "Data hazard"
          ],
          "answer": "A data hazard arises when overlapping instructions would use a value in the wrong order. RAW is a read of a result not yet available."
        },
        {
          "label": "Control hazard",
          "titleAr": "مش عارفين عنوان الجاي",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: لو Conditional Branch لسه ما اتحسمش، الجلب المتتابع ممكن يجيب طريق مش هيتنفّذ. لو التوقع غلط بنتخلّص من الشغل على الطريق الغلط ونجيب من العنوان الصح. ده غير مشكلة إن الـALU مشغولة.",
          "cues": [
            "Control hazard"
          ],
          "answer": "A control hazard arises when the next fetch address depends on an unresolved control transfer."
        }
      ],
      "examFocus": "لو أول Instruction أخدت خمس Steps، إزاي بعد كده يطلع ناتج كل Cycle؟",
      "examTip": "ميّز مدة Instruction واحدة عن معدل اكتمال Instructions كتير؛ Stall أو Flush ينقصوا المكسب.",
      "walk": {
        "ref": "c14-pr-3",
        "cue": "",
        "reason": "المشكلة على المورد، مش ناتجة عن قيمة لسه ماطلعتش.",
        "contrast": "Control hazard — explain its role.",
        "tip": "لو Conditional Branch لسه ما اتحسمش، الجلب المتتابع ممكن يجيب طريق مش هيتنفّذ. لو التوقع غلط بنتخلّص من الشغل على الطريق الغلط ونجيب من العنوان الصح. ده غير مشكلة إن الـALU مشغولة.",
        "contrastResult": "A control hazard arises when the next fetch address depends on an unresolved control transfer."
      },
      "leadFigure": "14.10",
      "pastRefs": [
        "mid-2026-q9",
        "mid-2026-q14"
      ]
    },
    {
      "id": "branch-handling",
      "section": "14.4",
      "title": "Conditional Branches",
      "enTitle": "Conditional Branches",
      "titleAr": "المعالج يتعامل مع الفرع الشرطي إزاي؟",
      "openingQuestion": "ينفع نستفيد من وقت انتظار قرار الـBranch من غير ما نكتب نتيجة غلط؟",
      "intro": "الهدف نقلّل الفقاعات في الـPipeline مع الحفاظ على نتيجة الـProgram. بعض الطرق بتجهّز Instructions من مسارات بديلة، وبعضها بيختار طريق متوقع. لو خمنّا غلط، الشغل على الطريق الغلط لازم ما يظهرش كأنه نتيجة صحيحة.",
      "bridge": "بعد ما عرفنا Control Hazard، نختار طريقة نقلّل تكلفتها؛ مش كل طريقة اسمها Prediction.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "لو قال List and briefly explain اكتب اسم كل طريقة ومعاه جملة تبين هي بتقلّل الانتظار إزاي.",
      "termTitle": "Conditional Branches in detail",
      "termTitleAr": "المعالج يتعامل مع الفرع الشرطي إزاي؟ بالتفصيل",
      "terms": [
        {
          "term": "Multiple streams and prefetch target",
          "titleAr": "نجهّز مسار إضافي أو هدف القفزة",
          "ar": "Multiple streams يجلب من المسارين لكن يستهلك موارد وقد يتعقد مع Branch إضافي. Prefetch branch target يجهّز هدف القفزة بجانب المسار المتتابع؛ لو اتاخدت القفزة يبقى الهدف جاهز أقرب.",
          "en": "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved.",
          "keys": []
        },
        {
          "term": "Loop buffer",
          "titleAr": "نحتفظ بأوامر الحلقة قريب",
          "ar": "Buffer سريع يحتفظ بمجموعة أوامر متتابعة اتجابت قريب. لو Branch رجع لمكان جوّه الـBuffer نقدر نجيبه من هناك بدل Memory أبطأ. مش بيحل كل Branch لأن الهدف ممكن يبقى برّه النطاق.",
          "en": "A loop buffer supplies recent instructions when the target lies within the buffered range.",
          "keys": []
        },
        {
          "term": "Static and dynamic prediction",
          "titleAr": "توقّع ثابت أو مبني على تاريخ",
          "ar": "Static زي predict taken أو not taken. Dynamic يتعلم من نتائج سابقة؛ نموذج 2-bit يحتاج أكتر من نتيجة مخالفة عشان يقلب من توقع قوي للعكس. مع توقع صحيح نستمر، ومُخالفة التوقع تتطلب Recovery.",
          "en": "Branch prediction selects a likely path. Dynamic schemes use execution history; a misprediction discards wrong-path work.",
          "keys": []
        },
        {
          "term": "Delayed branch",
          "titleAr": "نستغل خانة بعد الـBranch",
          "ar": "في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط.",
          "en": "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: لو قال List and briefly explain اكتب اسم كل طريقة ومعاه جملة تبين هي بتقلّل الانتظار إزاي.",
      "deeper": [
        {
          "label": "Original source · 509–514",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            4
          ]
        }
      ],
      "practice": [
        "c14-dr-6",
        "c14-pr-4",
        "check-14-branch-handling"
      ],
      "memory": [
        {
          "label": "Multiple streams and prefetch target",
          "titleAr": "نجهّز مسار إضافي أو هدف القفزة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Multiple streams يجلب من المسارين لكن يستهلك موارد وقد يتعقد مع Branch إضافي. Prefetch branch target يجهّز هدف القفزة بجانب المسار المتتابع؛ لو اتاخدت القفزة يبقى الهدف جاهز أقرب.",
          "cues": [
            "Multiple streams and prefetch target"
          ],
          "answer": "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved."
        },
        {
          "label": "Loop buffer",
          "titleAr": "نحتفظ بأوامر الحلقة قريب",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Buffer سريع يحتفظ بمجموعة أوامر متتابعة اتجابت قريب. لو Branch رجع لمكان جوّه الـBuffer نقدر نجيبه من هناك بدل Memory أبطأ. مش بيحل كل Branch لأن الهدف ممكن يبقى برّه النطاق.",
          "cues": [
            "Loop buffer"
          ],
          "answer": "A loop buffer supplies recent instructions when the target lies within the buffered range."
        },
        {
          "label": "Static and dynamic prediction",
          "titleAr": "توقّع ثابت أو مبني على تاريخ",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Static زي predict taken أو not taken. Dynamic يتعلم من نتائج سابقة؛ نموذج 2-bit يحتاج أكتر من نتيجة مخالفة عشان يقلب من توقع قوي للعكس. مع توقع صحيح نستمر، ومُخالفة التوقع تتطلب Recovery.",
          "cues": [
            "Static and dynamic prediction"
          ],
          "answer": "Branch prediction selects a likely path. Dynamic schemes use execution history; a misprediction discards wrong-path work."
        },
        {
          "label": "Delayed branch",
          "titleAr": "نستغل خانة بعد الـBranch",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط.",
          "cues": [
            "Delayed branch"
          ],
          "answer": "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question."
        }
      ],
      "examFocus": "ينفع نستفيد من وقت انتظار قرار الـBranch من غير ما نكتب نتيجة غلط؟",
      "examTip": "لو قال List and briefly explain اكتب اسم كل طريقة ومعاه جملة تبين هي بتقلّل الانتظار إزاي.",
      "walk": {
        "ref": "c14-pr-4",
        "cue": "",
        "reason": "Dynamic بيتأثر بتاريخ نتائج الـBranches.",
        "contrast": "Delayed branch — explain its role.",
        "tip": "في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط.",
        "contrastResult": "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question."
      },
      "pastRefs": []
    },
    {
      "id": "pipeline-workshop",
      "section": "14.4",
      "title": "Worked Pipeline Speedup",
      "enTitle": "Worked Pipeline Speedup",
      "titleAr": "حل مسألة تسريع خط الأنابيب",
      "openingQuestion": "نحسب عدد الدورات الأول ولا نضرب التردد في عدد الأوامر؟",
      "intro": "حدّد طول الـPipeline وعدد الـInstructions وفترة الـClock. المقارنة لازم تستخدم نفس الشغل ونفس افتراض إن المراحل متساوية ومفيش Stalls أو Branch Penalties.",
      "bridge": "عرفنا إيه اللي بيعطل الـPipeline؛ دلوقتي المسألة بتقول نهمله عشان نحسب الحد المثالي.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "في برنامج محدود الطول، زمن الملء يخلي الـSpeedup أقل شوية من عدد المراحل.",
      "termTitle": "Worked Pipeline Speedup in detail",
      "termTitleAr": "حل مسألة تسريع خط الأنابيب بالتفصيل",
      "terms": [
        {
          "term": "Finite-program speedup",
          "titleAr": "المقارنة لنفس البرنامج",
          "ar": "من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس.",
          "en": "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program.",
          "keys": [
            "Nonpipelined cycles"
          ]
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: في برنامج محدود الطول، زمن الملء يخلي الـSpeedup أقل شوية من عدد المراحل.",
      "deeper": [
        {
          "label": "Original source · 505–507",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            5
          ]
        }
      ],
      "practice": [
        "c14-dr-7",
        "c14-pr-5",
        "bank-mid-2026-q11"
      ],
      "memory": [
        {
          "label": "Finite-program speedup",
          "titleAr": "المقارنة لنفس البرنامج",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس.",
          "cues": [
            "Finite-program speedup"
          ],
          "answer": "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program."
        }
      ],
      "examFocus": "نحسب عدد الدورات الأول ولا نضرب التردد في عدد الأوامر؟",
      "examTip": "في برنامج محدود الطول، زمن الملء يخلي الـSpeedup أقل شوية من عدد المراحل.",
      "walk": {
        "ref": "c14-pr-5",
        "cue": "",
        "reason": "أول نتيجة محتاجة خمس دورات مش واحدة، فهناك أربع دورات إضافية على عدد الأوامر.",
        "contrast": "Finite-program speedup — explain its role.",
        "tip": "من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس.",
        "contrastResult": "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program."
      },
      "cases": [
        {
          "id": "sheet-147",
          "title": "Sheet Q14.7 · Current midterm Q11",
          "titleAr": "نفس أرقام الدكتور: الحالة المثالية",
          "source": "Dr. Nabil · Sheet 14 / Midterm Q11",
          "link": null,
          "given": "2.5 GHz; 1,500,000 instructions; 5 equal stages; no stalls or branch penalties.",
          "question": "Find the speedup compared with nonpipelined execution.",
          "read": "ابدأ بوحدة الزمن؛ 1 GHz معناها مليار دورة في الثانية. الإخراج بواحدة كل Cycle بعد الملء، مش من أول Cycle.",
          "steps": [
            {
              "label": "1 · Clock",
              "titleAr": "زمن الدورة",
              "en": "Clock period = 0.4 ns.",
              "ar": "اقلب التردد عشان تجيب الفترة. ماتخلطش النانوثانية بالميلي ثانية."
            },
            {
              "label": "2 · Baseline",
              "titleAr": "زمن التنفيذ العادي",
              "en": "7,500,000 cycles = 3 ms.",
              "ar": "كل واحدة من المليون ونص محتاجة خمس مراحل من غير تداخل."
            },
            {
              "label": "3 · Pipeline",
              "titleAr": "تداخل مع احتساب الملء",
              "en": "1,500,004 cycles = 0.6000016 ms.",
              "ar": "أول نتيجة بعد خمس دورات، ثم 1,499,999 نتيجة إضافية. كده ماحسبناش أول أمر مرتين."
            },
            {
              "label": "4 · Ratio",
              "titleAr": "نحسب التسريع",
              "en": "Speedup ≈ 4.999987, approximately 5×.",
              "ar": "اقسم 3 على 0.6000016. عامل التسريع نسبة من غير وحدة؛ التردد بيتلغى لو قارنت الدورات مباشرة."
            }
          ],
          "tables": [
            {
              "title": "Time check",
              "headers": [
                "Mode",
                "Cycles",
                "Time"
              ],
              "rows": [
                [
                  "Nonpipelined",
                  "7,500,000",
                  "3 ms"
                ],
                [
                  "Pipelined",
                  "1,500,004",
                  "0.6000016 ms"
                ]
              ]
            }
          ],
          "check": "Approximately fivefold, slightly less than five for this finite program."
        }
      ],
      "pastRefs": [
        "mid-2026-q11"
      ]
    }
  ],
  "slides": [
    {
      "num": 1,
      "sourcePage": 2,
      "sourceEnd": 9,
      "nbPages": [
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "topicId": "processor-registers",
      "title": "Processor Organization and Registers",
      "points": [
        {
          "term": "Processor Organization and Registers",
          "desc": "الـCPU لازم يجيب ويفهم Instructions، يجيب Operands، يعالجها ويرجّع نتايج. الرجوع للـMemory في كل خطوة يزود النقل والوقت؛ الـRegisters توفر أماكن قريبة للبيانات والتحكّم. الـInternal Bus بيربط الـRegisters والـALU، والـControl Unit تنظم مسار كل نقلة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "User-visible registers reduce main-memory references by holding data, addresses and intermediate results.",
            "ar": "General-purpose ممكن يشيل Operands أو عناوين حسب الـISA. Data Registers للقيم، وAddress Registers للعناوين زي Stack Pointer وIndex. وجود عدد كبير يقلل الرجوع للذاكرة، لكن لازم ترميز الأوامر يقدر يحددهم. المستخدم هنا معناه برنامج على مستوى الآلة، مش واجهة الشخص."
          },
          {
            "en": "Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information.",
            "ar": "بعد عملية حساب الـCPU ممكن يحدّث Flags: Zero لو الناتج صفر، Sign لإشارته، Carry للخروج من عرض الجمع غير الموقّع، Overflow لمشكلة المدى الموقّع. Branch يقدر يعتمد على Flag من غير ما يعيد الحساب. الـPSW بيجمع الحالة مع Bits تحكّم زي Interrupt Enable أو وضع التشغيل حسب المعالج."
          }
        ]
      }
    },
    {
      "num": 2,
      "sourcePage": 10,
      "sourceEnd": 12,
      "nbPages": [
        10,
        11,
        12
      ],
      "topicId": "subcycles",
      "title": "Fetch, Indirect and Interrupt Data Flow",
      "points": [
        {
          "term": "Fetch, Indirect and Interrupt Data Flow",
          "desc": "الـIndirect Addressing بيخلّي العنوان المكتوب في الـInstruction يشاور على مكان فيه العنوان الفعلي. عشان كده ممكن يبقى فيه قراية زيادة قبل التنفيذ. أمّا الـInterrupt Cycle فاللي بيتحفظ فيها عنوان هنرجع له مش Operand."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
            "ar": "انسخ PC للـMAR عشان تختار مكان في الـMemory. ابعت Read، استقبل الـWord في الـMBR وانقلها للـIR. الـPC يتقدّم للجاي. نقل القيمة مش بيمسح مصدرها."
          },
          {
            "en": "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address.",
            "ar": "ناخد حقل العنوان من IR للـMAR. نقرأ الـMemory في MBR، ونستخدم حقل العنوان اللي رجع كـEffective Address. دلوقتي بس يقدر الـExecute يتعامل مع الـOperand المطلوب. ما تحطش الـOperand نفسه في الإجابة بدل عنوانه."
          }
        ]
      }
    },
    {
      "num": 3,
      "sourcePage": 13,
      "sourceEnd": 22,
      "nbPages": [
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22
      ],
      "topicId": "pipeline",
      "title": "Pipelining and Hazards",
      "points": [
        {
          "term": "Pipelining and Hazards",
          "desc": "بنقسّم التنفيذ لمراحل، وكل مرحلة تشتغل على Instruction مختلفة في نفس الوقت. أول نتيجة تستنى ملء المراحل. بعد الملء، في الحالة المثالية، كل Tick يطلع ناتج. ده تحسين للـThroughput، مش اختصار زمن كل Instruction للنُطق بمرحلة واحدة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead.",
            "ar": "مثال الكتاب يقسّم الشغل لـFI وDI وCO وFO وEI وWO: جلب الأمر، فكّه، حساب عناوين Operands، جلبهم، تنفيذ، ثم كتابة النتيجة. مش كل Instruction تستخدم كل الموارد بنفس الدرجة. زمن الـClock لازم يكفي أبطأ مرحلة مع تكلفة الفصل بين المراحل."
          },
          {
            "en": "A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port.",
            "ar": "لو Instruction بتجيب Data من Memory أحادية المنفذ في نفس اللحظة اللي الجاية عايزة Fetch من نفس المنفذ، مينفعش الاتنين يستخدموه سوا. نوقف واحدة أو نوفر مورد منفصل. ده مش اعتماد على نتيجة."
          }
        ]
      }
    },
    {
      "num": 4,
      "sourcePage": 22,
      "sourceEnd": 27,
      "nbPages": [
        22,
        23,
        24,
        25,
        26,
        27
      ],
      "topicId": "branch-handling",
      "title": "Conditional Branches",
      "points": [
        {
          "term": "Conditional Branches",
          "desc": "الهدف نقلّل الفقاعات في الـPipeline مع الحفاظ على نتيجة الـProgram. بعض الطرق بتجهّز Instructions من مسارات بديلة، وبعضها بيختار طريق متوقع. لو خمنّا غلط، الشغل على الطريق الغلط لازم ما يظهرش كأنه نتيجة صحيحة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved.",
            "ar": "Multiple streams يجلب من المسارين لكن يستهلك موارد وقد يتعقد مع Branch إضافي. Prefetch branch target يجهّز هدف القفزة بجانب المسار المتتابع؛ لو اتاخدت القفزة يبقى الهدف جاهز أقرب."
          },
          {
            "en": "A loop buffer supplies recent instructions when the target lies within the buffered range.",
            "ar": "Buffer سريع يحتفظ بمجموعة أوامر متتابعة اتجابت قريب. لو Branch رجع لمكان جوّه الـBuffer نقدر نجيبه من هناك بدل Memory أبطأ. مش بيحل كل Branch لأن الهدف ممكن يبقى برّه النطاق."
          }
        ]
      }
    },
    {
      "num": 5,
      "sourcePage": 18,
      "sourceEnd": 20,
      "nbPages": [
        18,
        19,
        20
      ],
      "topicId": "pipeline-workshop",
      "title": "Worked Pipeline Speedup",
      "points": [
        {
          "term": "Worked Pipeline Speedup",
          "desc": "حدّد طول الـPipeline وعدد الـInstructions وفترة الـClock. المقارنة لازم تستخدم نفس الشغل ونفس افتراض إن المراحل متساوية ومفيش Stalls أو Branch Penalties."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program.",
            "ar": "من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Processor Organization and Registers",
      "فرّق بين User-visible Registers اللي البرنامج يقدر يستخدمها، وControl/Status Registers اللي بتدير التنفيذ.",
      "User-visible registers reduce main-memory references by holding data, addresses and intermediate results."
    ],
    [
      "Fetch, Indirect and Interrupt Data Flow",
      "في الـFetch بنجيب Instruction، في الـIndirect بنجيب Address، وفي الـInterrupt بنحفظ مكان الرجوع.",
      "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction."
    ],
    [
      "Pipelining and Hazards",
      "ميّز مدة Instruction واحدة عن معدل اكتمال Instructions كتير؛ Stall أو Flush ينقصوا المكسب.",
      "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead."
    ],
    [
      "Conditional Branches",
      "لو قال List and briefly explain اكتب اسم كل طريقة ومعاه جملة تبين هي بتقلّل الانتظار إزاي.",
      "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved."
    ],
    [
      "Worked Pipeline Speedup",
      "في برنامج محدود الطول، زمن الملء يخلي الـSpeedup أقل شوية من عدد المراحل.",
      "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program."
    ]
  ],
  "overview": {
    "title": "What ties this chapter together?",
    "arTitle": "إيه الفكرة اللي بتربط أجزاء الفصل؟",
    "paragraphs": [
      "في شابتر 3 شفنا الـCPU من برّه. هنا هنفتحه من جوّه: إيه اللي محتاج يتخزّن مؤقتًا؟ وإزاي نقل البيانات بين الـRegisters ينفّذ مرحلة كاملة؟",
      "بعدها هنفصل بين زمن تنفيذ Instruction واحدة ومعدل خروج Instructions كتير من Pipeline. ده الفرق اللي عليه مسألة الـSpeedup."
    ],
    "english": "Connect register roles and instruction data flow to pipelined throughput, hazards and branch handling.",
    "route": [
      [
        "14.1–14.2",
        "Processor Organization and Registers",
        "تنظيم المعالج وأدوار التخزين السريع",
        "processor-registers",
        "ليه محتاجين Registers جوّه الـCPU مع إن فيه Main Memory؟"
      ],
      [
        "14.3",
        "Fetch, Indirect and Interrupt Data Flow",
        "مسار العنوان والمحتوى في كل دورة",
        "subcycles",
        "بعد ما الـIR يمسك الكود، عنوان الـOperand جاهز ولا لسه محتاجين نجيبه؟"
      ],
      [
        "14.4",
        "Pipelining and Hazards",
        "تداخل الأوامر وإيه اللي ممكن يعطّله",
        "pipeline",
        "لو أول Instruction أخدت خمس Steps، إزاي بعد كده يطلع ناتج كل Cycle؟"
      ],
      [
        "14.4",
        "Conditional Branches",
        "المعالج يتعامل مع الفرع الشرطي إزاي؟",
        "branch-handling",
        "ينفع نستفيد من وقت انتظار قرار الـBranch من غير ما نكتب نتيجة غلط؟"
      ],
      [
        "14.4",
        "Worked Pipeline Speedup",
        "حل مسألة تسريع خط الأنابيب",
        "pipeline-workshop",
        "نحسب عدد الدورات الأول ولا نضرب التردد في عدد الأوامر؟"
      ]
    ]
  },
  "problemsId": "pipeline-workshop",
  "figureAtlas": {
    "src": "../../materials/arch/COA_Assigned_Figures.webp",
    "width": 3072,
    "height": 2240
  },
  "figures": {
    "14.10": {
      "number": "14.10",
      "title": "Timing diagram for a pipeline",
      "captionAr": "كل صف لـInstruction وكل عمود وقت. نفس العمود ممكن تلاقي فيه كذا Instruction في مراحل مختلفة، مش كذا واحدة في نفس المرحلة.",
      "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=15",
      "rect": [
        0,
        1544,
        835,
        657
      ]
    }
  },
  "videoCoverage": {
    "note": "الفيديو العربي عن PSW، والإنجليزي عن Hazards. مش بديل لمسارات Fetch/Indirect/Interrupt ولا حل Speedup بأرقام الدكتور، ولا قائمة طرق التعامل مع الـBranch.",
    "videos": [
      {
        "title": "Chapter 14 · Condition flags → program status word",
        "originalTitle": "COA | Flag Register (Program Status Word PSW)  بالعربي",
        "scopeLabel": "Condition flags → program status word",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "24:22",
        "url": "https://www.youtube.com/watch?v=ffgBw1Q2BJw"
      },
      {
        "title": "Chapter 14 · Instruction pipelining → pipeline hazards",
        "originalTitle": "Mod-05 Lec-22 Pipeline hazards",
        "scopeLabel": "Instruction pipelining → pipeline hazards",
        "author": "NPTEL",
        "language": "English",
        "duration": "",
        "url": "https://www.youtube.com/watch?v=pbY2D_0GwGE"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['14'] = {
  "id": "14",
  "lectureId": "6",
  "title": "Chapter 14 · Processor Structure and Function",
  "shortTitle": "Chapter 14 · Processor Structure and Function",
  "shortTab": "Chapter 14",
  "kicker": "CS221 · Sections 14.1–14.4 · pp. 489–514",
  "lessonUrl": "lesson.html?lecture=6",
  "summaryUrl": "summary.html?lecture=6",
  "questions": [
    {
      "id": "c14-dr-1",
      "num": "14.1",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "What general roles are performed by processor registers?",
      "modelAnswerEn": [
        "User-visible registers hold data, addresses and intermediate results, reducing memory references.",
        "Control and status registers direct execution and hold processor state for the CPU and operating system."
      ],
      "whyPoints": [
        "الدكتور بيسأل roles، مش لستة اختصارات من غير وظيفة."
      ],
      "topicId": "processor-registers",
      "slide": 1,
      "origin": "Chapter 14 · §14.1–14.2: Processor Organization and Registers",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-2",
      "num": "14.2",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "What is the function of condition codes?",
      "modelAnswerEn": [
        "Condition codes record properties of an operation result, such as zero, sign, carry or overflow, for conditional decisions."
      ],
      "whyPoints": [
        "قول إيه اللي بيتسجّل وإزاي Branch يستفيد منه. Carry مش هو Signed Overflow."
      ],
      "topicId": "processor-registers",
      "slide": 1,
      "origin": "Chapter 14 · §14.1–14.2: Processor Organization and Registers",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-3",
      "num": "14.3",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "What is a program status word (PSW)?",
      "modelAnswerEn": [
        "A register or register field set containing processor status and control information, including condition codes and, depending on the machine, interrupt-enable and mode bits."
      ],
      "whyPoints": [
        "مش Register للـInstruction الحالية، ده IR."
      ],
      "topicId": "processor-registers",
      "slide": 1,
      "origin": "Chapter 14 · §14.1–14.2: Processor Organization and Registers",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-4",
      "num": "14.4",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "Describe the data flow during the fetch, interrupt, and indirect cycles.",
      "modelAnswerEn": [
        "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
        "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction.",
        "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address."
      ],
      "whyPoints": [
        "في كل سطر اكتب المصدر ثم الوجهة، وما تخلطش عنوان الـOperand بقيمته."
      ],
      "topicId": "subcycles",
      "slide": 2,
      "origin": "Chapter 14 · §14.3: Fetch, Indirect and Interrupt Data Flow",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-5",
      "num": "14.5",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "What are data hazards and structural hazards? Give examples.",
      "modelAnswerEn": [
        "Data: a later instruction needs a result not yet available (e.g., reading R1 before a preceding update is ready).",
        "Structural: concurrent stages need one resource (e.g., fetch and load compete for a single memory port)."
      ],
      "whyPoints": [
        "مثال Data لازم يبيّن الاعتماد؛ مثال Structural لازم يسمي المورد المتنازع عليه."
      ],
      "topicId": "pipeline",
      "slide": 3,
      "origin": "Chapter 14 · §14.4: Pipelining and Hazards",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-6",
      "num": "14.6",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "List and briefly explain ways to handle conditional branches in an instruction pipeline.",
      "modelAnswerEn": [
        "Multiple streams: fetch both possible paths.",
        "Prefetch branch target: prepare target instructions early.",
        "Loop buffer: reuse buffered instructions for nearby repeated targets.",
        "Branch prediction: choose a likely path and recover on a miss.",
        "Delayed branch: schedule a safe instruction in the defined delay slot."
      ],
      "whyPoints": [
        "الجمل القصيرة أوضح من سرد خمس أسامي من غير توضيح الفكرة."
      ],
      "topicId": "branch-handling",
      "slide": 4,
      "origin": "Chapter 14 · §14.4: Conditional Branches",
      "lectureId": "6"
    },
    {
      "id": "c14-dr-7",
      "num": "14.7",
      "section": "Sheet 14",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 14",
      "type": "essay",
      "q": "A 2.5 GHz processor uses a five-stage ideal pipeline for 1.5 million instructions, one issued per cycle. Compared with the equivalent nonpipelined processor, what is the speedup?",
      "modelAnswerEn": [
        "1. Clock period: 0.4 ns. The nonpipelined case takes 7,500,000 cycles, or 3 ms.",
        "2. Ideal pipeline: 1,500,004 cycles including fill, or 0.6000016 ms.",
        "3. Speedup: 7,500,000 / 1,500,004 ≈ 4.999987, approximately 5×."
      ],
      "whyPoints": [
        "اكتب افتراضات السؤال: مراحل متساوية، مفيش Stalls، ومقارنة لنفس البرنامج. خطوات الحل كاملة في قسم المسائل."
      ],
      "topicId": "pipeline-workshop",
      "slide": 5,
      "origin": "Chapter 14 · §14.4: Worked Pipeline Speedup",
      "lectureId": "6"
    },
    {
      "id": "c14-pr-1",
      "num": "1",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which flag normally indicates an all-zero result?",
      "options": [
        "Carry",
        "Sign",
        "Zero",
        "Interrupt enable"
      ],
      "correct": 2,
      "whyPoints": [
        "Zero عن قيمة الناتج، بينما Interrupt Enable قرار تحكم."
      ],
      "topicId": "processor-registers",
      "slide": 1,
      "origin": "Chapter 14 · Processor Organization and Registers",
      "lectureId": "6"
    },
    {
      "id": "c14-pr-2",
      "num": "2",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "An indirect cycle fetches which item?",
      "options": [
        "The final operand value in all cases",
        "An effective address",
        "The next ISR only",
        "The clock rate"
      ],
      "correct": 1,
      "whyPoints": [
        "السؤال عن العنوان الوسيط قبل جلب القيمة."
      ],
      "topicId": "subcycles",
      "slide": 2,
      "origin": "Chapter 14 · Fetch, Indirect and Interrupt Data Flow",
      "lectureId": "6"
    },
    {
      "id": "c14-pr-3",
      "num": "3",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Two stages require the same memory port in the same cycle. Which hazard is this?",
      "options": [
        "Data",
        "Structural",
        "Control",
        "No hazard"
      ],
      "correct": 1,
      "whyPoints": [
        "المشكلة على المورد، مش ناتجة عن قيمة لسه ماطلعتش."
      ],
      "topicId": "pipeline",
      "slide": 3,
      "origin": "Chapter 14 · Pipelining and Hazards",
      "lectureId": "6"
    },
    {
      "id": "c14-pr-4",
      "num": "4",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which scheme uses recent branch outcomes?",
      "options": [
        "Dynamic branch prediction",
        "Direct memory access",
        "Write-through",
        "Programmed I/O"
      ],
      "correct": 0,
      "whyPoints": [
        "Dynamic بيتأثر بتاريخ نتائج الـBranches."
      ],
      "topicId": "branch-handling",
      "slide": 4,
      "origin": "Chapter 14 · Conditional Branches",
      "lectureId": "6"
    },
    {
      "id": "c14-pr-5",
      "num": "5",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Why is the speedup slightly below five in Sheet 14.7?",
      "options": [
        "The clock is broken",
        "Pipeline fill time",
        "There are no stages",
        "The nonpipelined core overlaps all instructions"
      ],
      "correct": 1,
      "whyPoints": [
        "أول نتيجة محتاجة خمس دورات مش واحدة، فهناك أربع دورات إضافية على عدد الأوامر."
      ],
      "topicId": "pipeline-workshop",
      "slide": 5,
      "origin": "Chapter 14 · Worked Pipeline Speedup",
      "lectureId": "6"
    },
    {
      "id": "bank-mid-2026-q5",
      "num": "Q5",
      "q": "Which CPU component stores condition codes (flags like Zero, Carry, Overflow) and interrupt-enable bits?",
      "origin": "Chapter 14 · §14.2",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "mcq",
      "options": [
        "Program Status Word (PSW)",
        "Memory Address Register (MAR)",
        "Stack Pointer (SP)",
        "Arithmetic Logic Unit (ALU)"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: الـPSW بيجمع الـCondition Codes ومعلومات تحكّم وحالة زي تمكين المقاطعات، حسب المعمارية.",
        "B · مش الإجابة: الـMAR عنوان الـMemory Access الحالي.",
        "C · مش الإجابة: الـSP بيشاور على قمة الـStack؛ ممكن الحالة تتحفظ على Stack لكن ده مش دور الـSP.",
        "D · مش الإجابة: الـALU بتحسب النتيجة وممكن تولّد Flags، لكن السؤال عن مكان حفظ الحالة."
      ],
      "group": "mid",
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q5"
    },
    {
      "id": "bank-mid-2026-q7",
      "num": "Q7",
      "q": "During an indirect cycle, the CPU fetches the effective address of an operand from memory before executing the instruction.",
      "origin": "Chapter 14 · §14.3",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: في Indirect Addressing، المحتوى اللي هنقراه في الخطوة الإضافية بيدينا عنوان الـOperand الفعلي.",
        "B · مش الإجابة: الخلط هنا إن القراية الإضافية تجيب قيمة الـOperand النهائية مباشرة؛ في الـIndirect Cycle بنجيب العنوان الأول."
      ],
      "group": "mid",
      "topicId": "subcycles",
      "lectureId": "6",
      "slide": 2,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q7"
    },
    {
      "id": "bank-mid-2026-q9",
      "num": "Q9",
      "q": "A data hazard occurs when an instruction depends on the result of a previous instruction still in the pipeline.",
      "origin": "Chapter 14 · §14.4",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: في حالة الاعتماد دي، الـInstruction التانية ممكن تحتاج قيمة قبل ما الأولى تجهّزها؛ ده مثال Read-after-write hazard.",
        "B · مش الإجابة: لو المشكلة إن الاتنين محتاجين نفس قطعة Hardware في نفس الوقت يبقى Structural Hazard؛ ده مش اللي الجملة وصفته."
      ],
      "group": "mid",
      "topicId": "pipeline",
      "lectureId": "6",
      "slide": 3,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q9"
    },
    {
      "id": "bank-mid-2026-q11",
      "num": "Q11",
      "q": "Instruction pipelining speedup calculation (2 pts): 2.5 GHz clock, 5 stages, 1,500,000 instructions, one issued per cycle and no branch/stall penalties. Find the speedup.",
      "origin": "Chapter 14 · §14.4 · Sheet 14.7",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "essay",
      "modelAnswerEn": [
        "1. Clock period: 0.4 ns. The nonpipelined case takes 7,500,000 cycles, or 3 ms.",
        "2. Ideal pipeline: 1,500,004 cycles including fill, or 0.6000016 ms.",
        "3. Speedup: 7,500,000 / 1,500,004 ≈ 4.999987, approximately 5×."
      ],
      "whyPoints": [
        "المعطيات والعنوان ظاهرين، لكن خانات الخطوات الثلاث مقطوعة في الصورة. الترتيب هنا حلّ مقترح مش نقل لنص الخانات.",
        "أول Instruction محتاجة خمس مراحل، وبعدها يطلع ناتج واحد في كل Cycle. عشان كده بنضيف أربع دورات ملء، مش خمس لكل Instruction.",
        "بنقسم الزمن الأبطأ على الأسرع. النتيجة قريبة من خمسة، مش خمسة بالضبط لو حسبنا الملء."
      ],
      "group": "mid",
      "topicId": "pipeline-workshop",
      "lectureId": "6",
      "slide": 5,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q11"
    },
    {
      "id": "bank-mid-2026-q12",
      "num": "Q12",
      "q": "Describe the data flow during the fetch cycle and the interrupt cycle. (4 pts)",
      "origin": "Chapter 14 · §14.3; Chapter 3 · §3.2",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "essay",
      "modelAnswerEn": [
        "Fetch: PC → MAR; read the instruction from memory into MBR; advance PC; MBR → IR.",
        "Interrupt: save the return PC and required status; load PC with the handler address and fetch the handler’s first instruction. In the textbook memory-save model, the return PC passes through MBR to a save location selected by MAR."
      ],
      "whyPoints": [
        "في الـFetch السؤال عن اتجاه الـAddress والـWord؛ مش كفاية تقول إننا قرينا حاجة.",
        "في الـInterrupt لو غيّرت الـPC قبل ما تأمّن عنوان الرجوع هتضيّع مكان استكمال البرنامج. قول Save وبعدين Transfer."
      ],
      "group": "mid",
      "topicId": "subcycles",
      "lectureId": "6",
      "slide": 2,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q12"
    },
    {
      "id": "bank-mid-2026-q14",
      "num": "Q14",
      "q": "Pipeline Hazards & I/O Module Functions (4 pts). Give a brief example or definition for each item. Visible prompts: Data Hazard (example); Structural Hazard (example).",
      "origin": "Chapters 14 and 7 · Sheet 14.5 / 7.3",
      "source": "Mid · Nov 2026",
      "examKind": "midterm",
      "type": "essay",
      "modelAnswerEn": [
        "Data hazard: a second instruction needs a register result before the previous instruction has made it available.",
        "Structural hazard: instruction fetch and a data access need the same single-ported memory at the same time."
      ],
      "whyPoints": [
        "الجزء السفلي مش ظاهر؛ عنوان السؤال بيذكر I/O Module Functions لكننا ما نعرفش أيّ بنود اتكتبت تحته بالظبط. بنقيّم اللي ظاهر بس.",
        "في الأول فيه اعتماد على قيمة، وفي التاني تنافس على Resource. لو كتبت نفس مثال الاعتماد للاتنين هتضيّع الفرق.",
        "مراجعة مرتبطة بالعنوان، مش تكملة مفترضة للسؤال: من وظائف الـI/O Module تنسيق النقل، التواصل مع الـCPU والجهاز، الاحتفاظ المؤقت بالـData، ورصد الأخطاء."
      ],
      "group": "mid",
      "topicId": "pipeline",
      "lectureId": "6",
      "slide": 3,
      "examLink": "quiz.html?exam=mid-2026&q=mid-2026-q14"
    },
    {
      "id": "bank-final-dec-2025-q1-8",
      "num": "Q1.8",
      "q": "What is the name of the lowest 8 bits of the DX register?",
      "origin": "Chapter 14 · §14.2 · 8086 register organization؛ مثال على تسمية النصف الأقل من الـData Register.",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "DL",
        "DH",
        "DX",
        "DI"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: L اختصار Low. في الـ8086، DL هو الـLow Byte من DX.",
        "B · مش الإجابة: H اختصار High؛ DH هو النصف العلوي.",
        "C · مش الإجابة: DX اسم الـ16 Bits كاملين مش أقل 8 لوحدهم.",
        "D · مش الإجابة: DI هو Destination Index؛ مش جزء من DX."
      ],
      "group": "archive",
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-8"
    },
    {
      "id": "bank-final-dec-2025-q2-a",
      "num": "Q2.a",
      "q": "List the general-purpose registers in a CPU and show their functions.",
      "origin": "Chapter 14 · §14.2 · Figure 14.3",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "There is no architecture-independent list of register names. In the 8086 example: AX (accumulator) is used for arithmetic and some implicit operands; BX (base) holds data or a base offset; CX (count) is used by loop/repeat and count operations; DX (data) holds data, an extended arithmetic result, or an I/O port address."
      ],
      "whyPoints": [
        "السؤال ما سمّاش معالج هنا. وضّح افتراضك: هنستخدم مثال 8086 اللي ظاهر في نفس الورقة وفي شكل 14.3.",
        "الـGeneral-purpose Registers ينفع تمسك Operands أو نتائج مؤقتة حتى لو ليها استخدامات خاصة. PC وMAR وIR مش بديل لقائمة الـGeneral Registers."
      ],
      "group": "archive",
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q2-a"
    },
    {
      "id": "check-14-branch-handling",
      "num": "branch-handling",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Delayed branch in the context of Conditional Branches.",
      "type": "essay",
      "modelAnswerEn": [
        "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question."
      ],
      "whyPoints": [
        "في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط."
      ],
      "slide": 4,
      "topicId": "branch-handling",
      "origin": "Sections 14.1–14.4 · pp. 489–514",
      "lectureId": "6"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['6'] = {
  "title": "Processor Structure and Function",
  "badgeCode": "CS221 · CH 14",
  "shortTitle": "Chapter 14 · Processor Structure and Function",
  "lessonUrl": "lesson.html?lecture=6",
  "masteryUrl": "quiz.html?chapter=14&set=doctor",
  "questionHeading": "Professor’s Sheet · Suggested Short Answers",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Compare the terms",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "Processor Organization and Registers",
      "tag": "§14.1–14.2",
      "enPoints": [
        "User-visible registers: User-visible registers reduce main-memory references by holding data, addresses and intermediate results.",
        "Condition codes and PSW: Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information.",
        "Control and status registers: Control/status registers guide execution and preserve processor state; PC, IR, MAR and MBR have distinct roles.",
        "8086 and other organizations: In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently."
      ],
      "arPoints": [
        "General-purpose ممكن يشيل Operands أو عناوين حسب الـISA. Data Registers للقيم، وAddress Registers للعناوين زي Stack Pointer وIndex. وجود عدد كبير يقلل الرجوع للذاكرة، لكن لازم ترميز الأوامر يقدر يحددهم. المستخدم هنا معناه برنامج على مستوى الآلة، مش واجهة الشخص.",
        "بعد عملية حساب الـCPU ممكن يحدّث Flags: Zero لو الناتج صفر، Sign لإشارته، Carry للخروج من عرض الجمع غير الموقّع، Overflow لمشكلة المدى الموقّع. Branch يقدر يعتمد على Flag من غير ما يعيد الحساب. الـPSW بيجمع الحالة مع Bits تحكّم زي Interrupt Enable أو وضع التشغيل حسب المعالج.",
        "PC وIR بيحددوا مجرى تنفيذ الأوامر. MAR وMBR بينظموا انتقال عنوان وقيمة مع الـMemory. مش كل Register داخلي لازم يبقى ظاهر كاسم ينفع المبرمج يستخدمه. وقت المقاطعة لازم نحافظ على سياق يكفي للرجوع.",
        "شكل 14.3 يقارن تنظيمات مختلفة. 8086 عنده AX وBX وCX وDX كـData Registers طولهم 16 bits وقابلين لاستخدامات عامة وخاصّة. DL هو النصف الأقل من DX. الـ68000 مفصول فيه Data وAddress Registers؛ مفيش لستة أسماء واحدة لكل الـCPUs."
      ]
    },
    {
      "term": "Fetch, Indirect and Interrupt Data Flow",
      "tag": "§14.3",
      "enPoints": [
        "Fetch data flow: PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
        "Indirect data flow: Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address.",
        "Interrupt data flow: Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction."
      ],
      "arPoints": [
        "انسخ PC للـMAR عشان تختار مكان في الـMemory. ابعت Read، استقبل الـWord في الـMBR وانقلها للـIR. الـPC يتقدّم للجاي. نقل القيمة مش بيمسح مصدرها.",
        "ناخد حقل العنوان من IR للـMAR. نقرأ الـMemory في MBR، ونستخدم حقل العنوان اللي رجع كـEffective Address. دلوقتي بس يقدر الـExecute يتعامل مع الـOperand المطلوب. ما تحطش الـOperand نفسه في الإجابة بدل عنوانه.",
        "في نموذج الكتاب المعالج يحط عنوان الرجوع في MBR، وMAR يختار مكان الحفظ، ثم يحصل Write. الـPC يتجه لبداية الـHandler. أنظمة فعلية ممكن تستخدم Stack وتحفظ PSW كمان، لكن ما تفترضش مكان حفظ ثابت لكل Architectures."
      ]
    },
    {
      "term": "Pipelining and Hazards",
      "tag": "§14.4",
      "enPoints": [
        "Stage timing and overlap: An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead.",
        "Structural hazard: A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port.",
        "Data hazard: A data hazard arises when overlapping instructions would use a value in the wrong order. RAW is a read of a result not yet available.",
        "Control hazard: A control hazard arises when the next fetch address depends on an unresolved control transfer."
      ],
      "arPoints": [
        "مثال الكتاب يقسّم الشغل لـFI وDI وCO وFO وEI وWO: جلب الأمر، فكّه، حساب عناوين Operands، جلبهم، تنفيذ، ثم كتابة النتيجة. مش كل Instruction تستخدم كل الموارد بنفس الدرجة. زمن الـClock لازم يكفي أبطأ مرحلة مع تكلفة الفصل بين المراحل.",
        "لو Instruction بتجيب Data من Memory أحادية المنفذ في نفس اللحظة اللي الجاية عايزة Fetch من نفس المنفذ، مينفعش الاتنين يستخدموه سوا. نوقف واحدة أو نوفر مورد منفصل. ده مش اعتماد على نتيجة.",
        "لو الأولى بتكتب R1 والتانية بتحاول تقرا R1 قبل ما النتيجة تجهز، دي RAW. ممكن نعمل Stall أو Forwarding لو المسار والتوقيت يسمحوا. WAR وWAW بيظهروا في تنظيمات تسمح بترتيب قراءة/كتابة مختلف. وجود اعتماد مش معناه بالضرورة Stall لو القيمة بتتوصل في الوقت.",
        "لو Conditional Branch لسه ما اتحسمش، الجلب المتتابع ممكن يجيب طريق مش هيتنفّذ. لو التوقع غلط بنتخلّص من الشغل على الطريق الغلط ونجيب من العنوان الصح. ده غير مشكلة إن الـALU مشغولة."
      ]
    },
    {
      "term": "Conditional Branches",
      "tag": "§14.4",
      "enPoints": [
        "Multiple streams and prefetch target: Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved.",
        "Loop buffer: A loop buffer supplies recent instructions when the target lies within the buffered range.",
        "Static and dynamic prediction: Branch prediction selects a likely path. Dynamic schemes use execution history; a misprediction discards wrong-path work.",
        "Delayed branch: Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question."
      ],
      "arPoints": [
        "Multiple streams يجلب من المسارين لكن يستهلك موارد وقد يتعقد مع Branch إضافي. Prefetch branch target يجهّز هدف القفزة بجانب المسار المتتابع؛ لو اتاخدت القفزة يبقى الهدف جاهز أقرب.",
        "Buffer سريع يحتفظ بمجموعة أوامر متتابعة اتجابت قريب. لو Branch رجع لمكان جوّه الـBuffer نقدر نجيبه من هناك بدل Memory أبطأ. مش بيحل كل Branch لأن الهدف ممكن يبقى برّه النطاق.",
        "Static زي predict taken أو not taken. Dynamic يتعلم من نتائج سابقة؛ نموذج 2-bit يحتاج أكتر من نتيجة مخالفة عشان يقلب من توقع قوي للعكس. مع توقع صحيح نستمر، ومُخالفة التوقع تتطلب Recovery.",
        "في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط."
      ]
    },
    {
      "term": "Worked Pipeline Speedup",
      "tag": "§14.4",
      "enPoints": [
        "Finite-program speedup: Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program."
      ],
      "arPoints": [
        "من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "Processor Organization and Registers",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "User-visible registers",
          "User-visible registers reduce main-memory references by holding data, addresses and intermediate results."
        ],
        [
          "Condition codes and PSW",
          "Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information."
        ],
        [
          "Control and status registers",
          "Control/status registers guide execution and preserve processor state; PC, IR, MAR and MBR have distinct roles."
        ],
        [
          "8086 and other organizations",
          "In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently."
        ]
      ]
    },
    {
      "title": "Fetch, Indirect and Interrupt Data Flow",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Fetch data flow",
          "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction."
        ],
        [
          "Indirect data flow",
          "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address."
        ],
        [
          "Interrupt data flow",
          "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction."
        ]
      ]
    },
    {
      "title": "Pipelining and Hazards",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Stage timing and overlap",
          "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead."
        ],
        [
          "Structural hazard",
          "A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port."
        ],
        [
          "Data hazard",
          "A data hazard arises when overlapping instructions would use a value in the wrong order. RAW is a read of a result not yet available."
        ],
        [
          "Control hazard",
          "A control hazard arises when the next fetch address depends on an unresolved control transfer."
        ]
      ]
    },
    {
      "title": "Conditional Branches",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Multiple streams and prefetch target",
          "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved."
        ],
        [
          "Loop buffer",
          "A loop buffer supplies recent instructions when the target lies within the buffered range."
        ],
        [
          "Static and dynamic prediction",
          "Branch prediction selects a likely path. Dynamic schemes use execution history; a misprediction discards wrong-path work."
        ],
        [
          "Delayed branch",
          "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Sheet Q14.7 · Current midterm Q11",
      "lines": [
        "2.5 GHz; 1,500,000 instructions; 5 equal stages; no stalls or branch penalties.",
        "Approximately fivefold, slightly less than five for this finite program."
      ],
      "steps": [
        "اقلب التردد عشان تجيب الفترة. ماتخلطش النانوثانية بالميلي ثانية.",
        "كل واحدة من المليون ونص محتاجة خمس مراحل من غير تداخل.",
        "أول نتيجة بعد خمس دورات، ثم 1,499,999 نتيجة إضافية. كده ماحسبناش أول أمر مرتين.",
        "اقسم 3 على 0.6000016. عامل التسريع نسبة من غير وحدة؛ التردد بيتلغى لو قارنت الدورات مباشرة."
      ]
    }
  ],
  "traps": [
    {
      "title": "Processor Organization and Registers",
      "points": [
        "فرّق بين User-visible Registers اللي البرنامج يقدر يستخدمها، وControl/Status Registers اللي بتدير التنفيذ."
      ],
      "english": "User-visible registers reduce main-memory references by holding data, addresses and intermediate results.",
      "badge": "§14.1–14.2"
    },
    {
      "title": "Fetch, Indirect and Interrupt Data Flow",
      "points": [
        "في الـFetch بنجيب Instruction، في الـIndirect بنجيب Address، وفي الـInterrupt بنحفظ مكان الرجوع."
      ],
      "english": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
      "badge": "§14.3"
    },
    {
      "title": "Pipelining and Hazards",
      "points": [
        "ميّز مدة Instruction واحدة عن معدل اكتمال Instructions كتير؛ Stall أو Flush ينقصوا المكسب."
      ],
      "english": "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead.",
      "badge": "§14.4"
    },
    {
      "title": "Conditional Branches",
      "points": [
        "لو قال List and briefly explain اكتب اسم كل طريقة ومعاه جملة تبين هي بتقلّل الانتظار إزاي."
      ],
      "english": "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved.",
      "badge": "§14.4"
    },
    {
      "title": "Worked Pipeline Speedup",
      "points": [
        "في برنامج محدود الطول، زمن الملء يخلي الـSpeedup أقل شوية من عدد المراحل."
      ],
      "english": "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program.",
      "badge": "§14.4"
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.1",
      "q": "What general roles are performed by processor registers?",
      "answer": "User-visible registers hold data, addresses and intermediate results, reducing memory references.\nControl and status registers direct execution and hold processor state for the CPU and operating system.",
      "whyPoints": [
        "الدكتور بيسأل roles، مش لستة اختصارات من غير وظيفة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.2",
      "q": "What is the function of condition codes?",
      "answer": "Condition codes record properties of an operation result, such as zero, sign, carry or overflow, for conditional decisions.",
      "whyPoints": [
        "قول إيه اللي بيتسجّل وإزاي Branch يستفيد منه. Carry مش هو Signed Overflow."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.3",
      "q": "What is a program status word (PSW)?",
      "answer": "A register or register field set containing processor status and control information, including condition codes and, depending on the machine, interrupt-enable and mode bits.",
      "whyPoints": [
        "مش Register للـInstruction الحالية، ده IR."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.4",
      "q": "Describe the data flow during the fetch, interrupt, and indirect cycles.",
      "answer": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.\nSave the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction.\nInstruction address field → MAR; read memory → MBR; use the fetched address as the effective address.",
      "whyPoints": [
        "في كل سطر اكتب المصدر ثم الوجهة، وما تخلطش عنوان الـOperand بقيمته."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.5",
      "q": "What are data hazards and structural hazards? Give examples.",
      "answer": "Data: a later instruction needs a result not yet available (e.g., reading R1 before a preceding update is ready).\nStructural: concurrent stages need one resource (e.g., fetch and load compete for a single memory port).",
      "whyPoints": [
        "مثال Data لازم يبيّن الاعتماد؛ مثال Structural لازم يسمي المورد المتنازع عليه."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.6",
      "q": "List and briefly explain ways to handle conditional branches in an instruction pipeline.",
      "answer": "Multiple streams: fetch both possible paths.\nPrefetch branch target: prepare target instructions early.\nLoop buffer: reuse buffered instructions for nearby repeated targets.\nBranch prediction: choose a likely path and recover on a miss.\nDelayed branch: schedule a safe instruction in the defined delay slot.",
      "whyPoints": [
        "الجمل القصيرة أوضح من سرد خمس أسامي من غير توضيح الفكرة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 14 · 14.7",
      "q": "A 2.5 GHz processor uses a five-stage ideal pipeline for 1.5 million instructions, one issued per cycle. Compared with the equivalent nonpipelined processor, what is the speedup?",
      "answer": "1. Clock period: 0.4 ns. The nonpipelined case takes 7,500,000 cycles, or 3 ms.\n2. Ideal pipeline: 1,500,004 cycles including fill, or 0.6000016 ms.\n3. Speedup: 7,500,000 / 1,500,004 ≈ 4.999987, approximately 5×.",
      "whyPoints": [
        "اكتب افتراضات السؤال: مراحل متساوية، مفيش Stalls، ومقارنة لنفس البرنامج. خطوات الحل كاملة في قسم المسائل."
      ]
    }
  ],
  "quick": [
    [
      "Processor Organization and Registers",
      "User-visible registers reduce main-memory references by holding data, addresses and intermediate results."
    ],
    [
      "Fetch, Indirect and Interrupt Data Flow",
      "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction."
    ],
    [
      "Pipelining and Hazards",
      "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead."
    ],
    [
      "Conditional Branches",
      "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved."
    ],
    [
      "Worked Pipeline Speedup",
      "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program."
    ],
    [
      "Sheet Q14.7 · Current midterm Q11",
      "Approximately fivefold, slightly less than five for this finite program."
    ]
  ],
  "glossary": [
    [
      "User-visible registers",
      1,
      "User-visible registers reduce main-memory references by holding data, addresses and intermediate results.",
      "General-purpose ممكن يشيل Operands أو عناوين حسب الـISA. Data Registers للقيم، وAddress Registers للعناوين زي Stack Pointer وIndex. وجود عدد كبير يقلل الرجوع للذاكرة، لكن لازم ترميز الأوامر يقدر يحددهم. المستخدم هنا معناه برنامج على مستوى الآلة، مش واجهة الشخص."
    ],
    [
      "Condition codes and PSW",
      1,
      "Condition codes record properties of results for later decisions. A program status word includes condition codes and control/status information.",
      "بعد عملية حساب الـCPU ممكن يحدّث Flags: Zero لو الناتج صفر، Sign لإشارته، Carry للخروج من عرض الجمع غير الموقّع، Overflow لمشكلة المدى الموقّع. Branch يقدر يعتمد على Flag من غير ما يعيد الحساب. الـPSW بيجمع الحالة مع Bits تحكّم زي Interrupt Enable أو وضع التشغيل حسب المعالج."
    ],
    [
      "Control and status registers",
      1,
      "Control/status registers guide execution and preserve processor state; PC, IR, MAR and MBR have distinct roles.",
      "PC وIR بيحددوا مجرى تنفيذ الأوامر. MAR وMBR بينظموا انتقال عنوان وقيمة مع الـMemory. مش كل Register داخلي لازم يبقى ظاهر كاسم ينفع المبرمج يستخدمه. وقت المقاطعة لازم نحافظ على سياق يكفي للرجوع."
    ],
    [
      "8086 and other organizations",
      1,
      "In the 8086 example AX, BX, CX and DX are 16-bit data registers usable for several purposes. Other architectures organize registers differently.",
      "شكل 14.3 يقارن تنظيمات مختلفة. 8086 عنده AX وBX وCX وDX كـData Registers طولهم 16 bits وقابلين لاستخدامات عامة وخاصّة. DL هو النصف الأقل من DX. الـ68000 مفصول فيه Data وAddress Registers؛ مفيش لستة أسماء واحدة لكل الـCPUs."
    ],
    [
      "Fetch data flow",
      2,
      "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
      "انسخ PC للـMAR عشان تختار مكان في الـMemory. ابعت Read، استقبل الـWord في الـMBR وانقلها للـIR. الـPC يتقدّم للجاي. نقل القيمة مش بيمسح مصدرها."
    ],
    [
      "Indirect data flow",
      2,
      "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address.",
      "ناخد حقل العنوان من IR للـMAR. نقرأ الـMemory في MBR، ونستخدم حقل العنوان اللي رجع كـEffective Address. دلوقتي بس يقدر الـExecute يتعامل مع الـOperand المطلوب. ما تحطش الـOperand نفسه في الإجابة بدل عنوانه."
    ],
    [
      "Interrupt data flow",
      2,
      "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction.",
      "في نموذج الكتاب المعالج يحط عنوان الرجوع في MBR، وMAR يختار مكان الحفظ، ثم يحصل Write. الـPC يتجه لبداية الـHandler. أنظمة فعلية ممكن تستخدم Stack وتحفظ PSW كمان، لكن ما تفترضش مكان حفظ ثابت لكل Architectures."
    ],
    [
      "Stage timing and overlap",
      3,
      "An ideal pipeline overlaps stages of different instructions; its clock period is limited by the slowest stage and register overhead.",
      "مثال الكتاب يقسّم الشغل لـFI وDI وCO وFO وEI وWO: جلب الأمر، فكّه، حساب عناوين Operands، جلبهم، تنفيذ، ثم كتابة النتيجة. مش كل Instruction تستخدم كل الموارد بنفس الدرجة. زمن الـClock لازم يكفي أبطأ مرحلة مع تكلفة الفصل بين المراحل."
    ],
    [
      "Structural hazard",
      3,
      "A structural hazard is a resource conflict, such as instruction fetch and a data access competing for a single memory port.",
      "لو Instruction بتجيب Data من Memory أحادية المنفذ في نفس اللحظة اللي الجاية عايزة Fetch من نفس المنفذ، مينفعش الاتنين يستخدموه سوا. نوقف واحدة أو نوفر مورد منفصل. ده مش اعتماد على نتيجة."
    ],
    [
      "Data hazard",
      3,
      "A data hazard arises when overlapping instructions would use a value in the wrong order. RAW is a read of a result not yet available.",
      "لو الأولى بتكتب R1 والتانية بتحاول تقرا R1 قبل ما النتيجة تجهز، دي RAW. ممكن نعمل Stall أو Forwarding لو المسار والتوقيت يسمحوا. WAR وWAW بيظهروا في تنظيمات تسمح بترتيب قراءة/كتابة مختلف. وجود اعتماد مش معناه بالضرورة Stall لو القيمة بتتوصل في الوقت."
    ],
    [
      "Control hazard",
      3,
      "A control hazard arises when the next fetch address depends on an unresolved control transfer.",
      "لو Conditional Branch لسه ما اتحسمش، الجلب المتتابع ممكن يجيب طريق مش هيتنفّذ. لو التوقع غلط بنتخلّص من الشغل على الطريق الغلط ونجيب من العنوان الصح. ده غير مشكلة إن الـALU مشغولة."
    ],
    [
      "Multiple streams and prefetch target",
      4,
      "Multiple streams fetch both possibilities. Prefetching the branch target prepares it before the branch is resolved.",
      "Multiple streams يجلب من المسارين لكن يستهلك موارد وقد يتعقد مع Branch إضافي. Prefetch branch target يجهّز هدف القفزة بجانب المسار المتتابع؛ لو اتاخدت القفزة يبقى الهدف جاهز أقرب."
    ],
    [
      "Loop buffer",
      4,
      "A loop buffer supplies recent instructions when the target lies within the buffered range.",
      "Buffer سريع يحتفظ بمجموعة أوامر متتابعة اتجابت قريب. لو Branch رجع لمكان جوّه الـBuffer نقدر نجيبه من هناك بدل Memory أبطأ. مش بيحل كل Branch لأن الهدف ممكن يبقى برّه النطاق."
    ],
    [
      "Static and dynamic prediction",
      4,
      "Branch prediction selects a likely path. Dynamic schemes use execution history; a misprediction discards wrong-path work.",
      "Static زي predict taken أو not taken. Dynamic يتعلم من نتائج سابقة؛ نموذج 2-bit يحتاج أكتر من نتيجة مخالفة عشان يقلب من توقع قوي للعكس. مع توقع صحيح نستمر، ومُخالفة التوقع تتطلب Recovery."
    ],
    [
      "Delayed branch",
      4,
      "Delayed branching defines a delay slot and schedules a safe instruction in it when possible. Included for the professor’s branch-handling question.",
      "في معمارية عندها Delay Slot، أمر بعد الـBranch يتنفّذ حسب قواعد الـISA قبل سريان النقل. الـCompiler يحاول يحط فيه شغل آمن في المسارين. مش معناه ننفّذ كلام عشوائي من المسار الغلط."
    ],
    [
      "Finite-program speedup",
      5,
      "Nonpipelined cycles: n × k. Ideal pipelined cycles: k + n − 1. Compare times for the same program.",
      "من غير Pipeline كل Instruction تستهلك k أزمنة مراحل. مع Pipeline أول واحدة تستهلك k، وبعدها باقي n−1 يطلعوا بواحدة لكل Tick. اقسم الزمن غير المتداخل على المتداخل، مش العكس."
    ]
  ]
};

window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['7'] = {
  "id": "7",
  "chapterId": "20",
  "title": "Chapter 20 · Control Unit Operation",
  "courseId": "computer-architecture",
  "subtitle": "Control Unit Operation",
  "subtitleAr": "إزاي وحدة التحكّم بتشغّل المعالج",
  "scope": "Assigned pp. 708–720 + Sheet 20",
  "scopeNote": "المقرر من صفحة 708 لحد 720. أضفنا تعريف Hardwired Control المطلوب صراحة في شيت 20.8؛ ده مش معناه إن بقية الفصل كلها مطلوبة.",
  "pdfPath": "materials/arch/Arch_Ch20_Book.pdf",
  "bookPath": "materials/arch/Arch_Ch20_Book.pdf",
  "bookOnly": true,
  "bookOffset": 706,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "micro-ops",
      "section": "20.1",
      "title": "Micro-operations and Timing",
      "enTitle": "Micro-operations and Timing",
      "titleAr": "الخطوات الصغيرة وتوقيت تنفيذها",
      "openingQuestion": "هل نقل PC للـMAR هو نفس فعل قراءة الـMemory؟",
      "intro": "الأول نقل قيمة بين Registerين. التاني استخدام عنوانها عشان نجيب Word. الاتنين يخدموا Fetch، لكن كل خطوة ليها مدخلات وموارد مختلفة. لو خطوة محتاجة نتيجة اللي قبلها لازم تحترم الترتيب.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "الـMicro-operation فعل صغير على البيانات. الـControl Signal هو اللي يسمح بتنفيذ الفعل في الوقت الصح.",
      "termTitle": "Micro-operations and Timing in detail",
      "termTitleAr": "الخطوات الصغيرة وتوقيت تنفيذها بالتفصيل",
      "terms": [
        {
          "term": "Program → instruction → micro-operations",
          "titleAr": "من البرنامج للخطوة الصغيرة",
          "ar": "برنامج يتكوّن من Instructions. كل Instruction تمر بدورات فرعية زي Fetch وExecute، والدورة الفرعية تتجزأ لـMicro-operations بسيطة زي نقل أو جمع أو كتابة. تنفيذ خطوتين في نفس الـTick ينفع لو مفيش اعتماد على نتيجة لسه ماطلعتش ولا تعارض على المورد.",
          "en": "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit.",
          "keys": []
        },
        {
          "term": "Fetch, indirect and interrupt",
          "titleAr": "كل دورة بياناتها رايحة فين؟",
          "ar": "في Fetch نوصل الـWord من Memory للـIR. في Indirect ناخد عنوان من حقل IR ونقرا Effective Address، ثم نحدّث حقل العنوان. في Interrupt نحفظ Return PC ونحمّل PC بعنوان الـHandler. الاتنين الأخيرين مش لازم يحصلوا لكل Instruction.",
          "en": "Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution.",
          "keys": []
        },
        {
          "term": "Execute and instruction-cycle state",
          "titleAr": "التنفيذ حسب العملية والحالة",
          "ar": "ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة.",
          "en": "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: الـMicro-operation فعل صغير على البيانات. الـControl Signal هو اللي يسمح بتنفيذ الفعل في الوقت الصح.",
      "deeper": [
        {
          "label": "Original source · 708–714",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            1
          ]
        }
      ],
      "practice": [
        "c20-dr-2",
        "c20-pr-1",
        "check-20-micro-ops"
      ],
      "memory": [
        {
          "label": "Program → instruction → micro-operations",
          "titleAr": "من البرنامج للخطوة الصغيرة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: برنامج يتكوّن من Instructions. كل Instruction تمر بدورات فرعية زي Fetch وExecute، والدورة الفرعية تتجزأ لـMicro-operations بسيطة زي نقل أو جمع أو كتابة. تنفيذ خطوتين في نفس الـTick ينفع لو مفيش اعتماد على نتيجة لسه ماطلعتش ولا تعارض على المورد.",
          "cues": [
            "Program → instruction → micro-operations"
          ],
          "answer": "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit."
        },
        {
          "label": "Fetch, indirect and interrupt",
          "titleAr": "كل دورة بياناتها رايحة فين؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في Fetch نوصل الـWord من Memory للـIR. في Indirect ناخد عنوان من حقل IR ونقرا Effective Address، ثم نحدّث حقل العنوان. في Interrupt نحفظ Return PC ونحمّل PC بعنوان الـHandler. الاتنين الأخيرين مش لازم يحصلوا لكل Instruction.",
          "cues": [
            "Fetch, indirect and interrupt"
          ],
          "answer": "Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution."
        },
        {
          "label": "Execute and instruction-cycle state",
          "titleAr": "التنفيذ حسب العملية والحالة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة.",
          "cues": [
            "Execute and instruction-cycle state"
          ],
          "answer": "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths."
        }
      ],
      "examFocus": "هل نقل PC للـMAR هو نفس فعل قراءة الـMemory؟",
      "examTip": "الـMicro-operation فعل صغير على البيانات. الـControl Signal هو اللي يسمح بتنفيذ الفعل في الوقت الصح.",
      "walk": {
        "ref": "c20-pr-1",
        "cue": "",
        "reason": "الـMemory محتاجة عنوان صالح قبل ما ترجع الـWord.",
        "contrast": "Execute and instruction-cycle state — explain its role.",
        "tip": "ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة.",
        "contrastResult": "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths."
      },
      "cases": [
        {
          "id": "cu-fetch-example",
          "title": "Fetch cycle · Table 20.1",
          "titleAr": "مثال الكتاب: نفك الـFetch على ثلاث نبضات",
          "source": "Book · pp. 710–711, 719",
          "link": null,
          "given": "Use the PC, MAR, MBR and IR with the textbook datapath. Assume a memory read fits the indicated time unit.",
          "question": "Sequence the micro-operations for fetch and distinguish timing from signal names.",
          "read": "السهم نقل محتوى، مش تغيير اسم Register. C2 وC5 أسامي في الرسم ده بس.",
          "steps": [
            {
              "label": "t1 · Address",
              "titleAr": "نجهّز مكان القراية",
              "en": "MAR ← PC.",
              "ar": "لازم الـAddress يكون معروف قبل ما الـMemory ترجع بياناته. في جدول 20.1 المسار ده بيتفعّل بإشارة C2."
            },
            {
              "label": "t2 · Read and advance",
              "titleAr": "قراية وزيادة مستقلة",
              "en": "MBR ← M[MAR]; PC ← PC + instruction increment.",
              "ar": "العنوان محفوظ بالفعل في MAR، فممكن نجهّز PC للجاي وإحنا بنقرا في النموذج. ماينفعش تنقل MBR للـIR قبل ما القيمة الجديدة تبقى جاهزة."
            },
            {
              "label": "t3 · Load instruction",
              "titleAr": "نثبت الأمر الحالي",
              "en": "IR ← MBR.",
              "ar": "الـIR دلوقتي فيه الكود اللي الـCU هتفكّه. لو فيه Indirect Addressing اختار دورة Indirect؛ وإلا كمّل Execute."
            }
          ],
          "tables": [],
          "check": "Do not read using an old MAR or decode an old IR. Parallel micro-operations require independent data and available paths."
        },
        {
          "id": "cu-isz",
          "title": "Execute · ISZ X",
          "titleAr": "مثال الكتاب: نزود القيمة ونتخطى أمر بشرط",
          "source": "Book · p. 713",
          "link": null,
          "given": "ISZ X increments memory location X and skips the next instruction only if the updated value is zero.",
          "question": "Trace the read, update, write-back and conditional PC change.",
          "read": "الشرط بيتفحص على القيمة الجديدة بعد الزيادة، مش القيمة القديمة.",
          "steps": [
            {
              "label": "t1 · Address",
              "titleAr": "اختار المكان",
              "en": "MAR ← IR(address).",
              "ar": "حقل العنوان في الـInstruction هو مكان القيمة اللي هتتحدّث."
            },
            {
              "label": "t2 · Read",
              "titleAr": "هات القيمة",
              "en": "MBR ← M[MAR].",
              "ar": "الـMBR دلوقتي فيه القيمة، مش عنوانها."
            },
            {
              "label": "t3 · Increment",
              "titleAr": "زود القيمة",
              "en": "MBR ← MBR + 1.",
              "ar": "النتيجة لسه جوّه MBR. الـMemory ما اتغيرتش غير لما نكتب."
            },
            {
              "label": "t4 · Store and test",
              "titleAr": "اهتم بالشرط",
              "en": "M[MAR] ← MBR; if MBR = 0, advance PC one additional instruction.",
              "ar": "الكتابة تحصل في الحالتين. تخطّي الأمر الجاي يحصل بس لو الناتج صفر."
            }
          ],
          "tables": [],
          "check": "Use the updated MBR for the zero test. A nonzero result still gets written back."
        },
        {
          "id": "cu-bsa",
          "title": "Execute · BSA X",
          "titleAr": "مثال الكتاب: نحفظ الرجوع ونقفز",
          "source": "Book · p. 713",
          "link": null,
          "given": "BSA X saves the return instruction address at X and begins execution immediately after the save location.",
          "question": "Explain why the old PC must be preserved before the branch.",
          "read": "في بداية Execute، الـPC فيه عنوان الأمر التالي بعد BSA؛ ده اللي هنحتاج نرجعله.",
          "steps": [
            {
              "label": "t1 · Prepare",
              "titleAr": "حضّر البيانات والعنوان",
              "en": "MAR ← X; MBR ← PC.",
              "ar": "نجهّز X كوجهة للكتابة ونسخة من عنوان الرجوع."
            },
            {
              "label": "t2 · Save",
              "titleAr": "احفظ عنوان الرجوع",
              "en": "M[X] ← MBR; PC ← X.",
              "ar": "هنا اتأمّن مكان الرجوع قبل ما نتحرك لبداية الروتين."
            },
            {
              "label": "t3 · Enter",
              "titleAr": "ادخل الروتين",
              "en": "PC ← X + instruction increment.",
              "ar": "أول أمر في الروتين بعد مكان الحفظ، مش في خانة عنوان الرجوع ذاتها."
            }
          ],
          "tables": [],
          "check": "M[X] holds the return address, not the first instruction of the subroutine."
        }
      ],
      "pastRefs": []
    },
    {
      "id": "control-signals",
      "section": "20.2",
      "title": "Sequencing and Control Signals",
      "enTitle": "Sequencing and Control Signals",
      "titleAr": "ترتيب الخطوات وتفعيل المسارات",
      "openingQuestion": "مين بيقرر الخطوة الجاية، ومين يفتح المسار اللي هتمشي عليه القيمة؟",
      "intro": "دول وظيفتين لنفس الـCU: تختار تسلسل الـMicro-operations، وتطلع الإشارات اللي تحقق كل خطوة. الـALU تحسب نتيجة، لكن قرار إمتى نستخدمها وإيه اللي يتخزّن بييجي من الـControl.",
      "bridge": "بعد ما كتبنا Micro-operations، حوّل كل سهم لفعل Hardware محدد في Tick مناسبة.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "Inputs تدي معلومة للـCU. Outputs بتختار مسار أو عملية أو أمر خارجي.",
      "termTitle": "Sequencing and Control Signals in detail",
      "termTitleAr": "ترتيب الخطوات وتفعيل المسارات بالتفصيل",
      "terms": [
        {
          "term": "Control unit inputs",
          "titleAr": "إيه اللي الـCU بتبص عليه؟",
          "ar": "Clock يحدد التوقيت، IR يدي نوع العملية، Flags تصف نتائج وحالة، وإشارات من Control Bus زي Interrupt Request أو استجابة من Module تغيّر القرار. نفس Opcode في Fetch وExecute مش معناه نفس الإشارات.",
          "en": "Typical inputs: clock, instruction register, flags, and control signals from the system bus.",
          "keys": [
            "Typical inputs"
          ]
        },
        {
          "term": "Control unit outputs",
          "titleAr": "إيه اللي الـCU بتأمر بيه؟",
          "ar": "داخليًا تمكّن نقل بين Registers وتختار وظيفة ALU. خارجيًا تفعّل إشارات زي Memory Read أو I/O Write على الـControl Bus. الـCU مش بتمرّر الـData نفسها في سلك الإشارة؛ الإشارة بتفتح الطريق للـData.",
          "en": "Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface.",
          "keys": []
        },
        {
          "term": "Three types of signal",
          "titleAr": "تلات فئات حسب الوظيفة",
          "ar": "الإشارة إمّا تفعّل وظيفة في ALU، أو تفتح Data Path بين أجزاء داخلية، أو تروح على External System Bus. التصنيف الداخلي والخارجي أوسع؛ سؤال 20.7 عايز التلات أنواع تحديدًا.",
          "en": "Activate an ALU function; activate a data path; signal the external system bus or another external interface.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: Inputs تدي معلومة للـCU. Outputs بتختار مسار أو عملية أو أمر خارجي.",
      "deeper": [
        {
          "label": "Original source · 715–719",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            2
          ]
        }
      ],
      "practice": [
        "c20-dr-3",
        "c20-dr-5",
        "c20-dr-6",
        "c20-dr-7",
        "c20-pr-2",
        "bank-final-dec-2025-q1-3"
      ],
      "memory": [
        {
          "label": "Control unit inputs",
          "titleAr": "إيه اللي الـCU بتبص عليه؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: Clock يحدد التوقيت، IR يدي نوع العملية، Flags تصف نتائج وحالة، وإشارات من Control Bus زي Interrupt Request أو استجابة من Module تغيّر القرار. نفس Opcode في Fetch وExecute مش معناه نفس الإشارات.",
          "cues": [
            "Control unit inputs"
          ],
          "answer": "Typical inputs: clock, instruction register, flags, and control signals from the system bus."
        },
        {
          "label": "Control unit outputs",
          "titleAr": "إيه اللي الـCU بتأمر بيه؟",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: داخليًا تمكّن نقل بين Registers وتختار وظيفة ALU. خارجيًا تفعّل إشارات زي Memory Read أو I/O Write على الـControl Bus. الـCU مش بتمرّر الـData نفسها في سلك الإشارة؛ الإشارة بتفتح الطريق للـData.",
          "cues": [
            "Control unit outputs"
          ],
          "answer": "Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface."
        },
        {
          "label": "Three types of signal",
          "titleAr": "تلات فئات حسب الوظيفة",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الإشارة إمّا تفعّل وظيفة في ALU، أو تفتح Data Path بين أجزاء داخلية، أو تروح على External System Bus. التصنيف الداخلي والخارجي أوسع؛ سؤال 20.7 عايز التلات أنواع تحديدًا.",
          "cues": [
            "Three types of signal"
          ],
          "answer": "Activate an ALU function; activate a data path; signal the external system bus or another external interface."
        }
      ],
      "examFocus": "مين بيقرر الخطوة الجاية، ومين يفتح المسار اللي هتمشي عليه القيمة؟",
      "examTip": "Inputs تدي معلومة للـCU. Outputs بتختار مسار أو عملية أو أمر خارجي.",
      "walk": {
        "ref": "c20-pr-2",
        "cue": "",
        "reason": "الـFlags بتدخل للـCU تساعدها في القرار. الباقي أمثلة لمخارج.",
        "contrast": "Three types of signal — explain its role.",
        "tip": "الإشارة إمّا تفعّل وظيفة في ALU، أو تفتح Data Path بين أجزاء داخلية، أو تروح على External System Bus. التصنيف الداخلي والخارجي أوسع؛ سؤال 20.7 عايز التلات أنواع تحديدًا.",
        "contrastResult": "Activate an ALU function; activate a data path; signal the external system bus or another external interface."
      },
      "leadFigure": "20.4",
      "pastRefs": [
        "final-dec-2025-q1-3"
      ]
    },
    {
      "id": "control-hardware",
      "section": "20.2 + Sheet 20.8",
      "title": "Datapath and Hardwired Control",
      "enTitle": "Datapath and Hardwired Control",
      "titleAr": "تنظيم المسارات والتنفيذ بالدوائر",
      "openingQuestion": "ليه ما نوصلش كل Register بكل حاجة ونتخلص من التوقيت؟",
      "intro": "وصلات منفصلة كتير بتستهلك مساحة وبتعقّد التحكم. Internal Bus مشتركة تبسّط التوصيل، لكن لازم وحدة واحدة بس تسوق نفس المسار في اللحظة الواحدة. تصميم الـDatapath يحدد إيه اللي ممكن يتم بالتوازي.",
      "bridge": "نفس الـMicro-operation تتنفّذ بإشارات مختلفة لو غيرنا المسار الداخلي. عشان كده نفرّق المواصفة عن طريقة بنائها.",
      "subheading": "How it works",
      "subheadingAr": "إيه اللي بيحصل وليه؟",
      "idea": "Hardwired Control مش معناه إن الـPrograms ما تتغيّرش. اللي ثابت هو منطق توليد إشارات التحكم.",
      "termTitle": "Datapath and Hardwired Control in detail",
      "termTitleAr": "تنظيم المسارات والتنفيذ بالدوائر بالتفصيل",
      "terms": [
        {
          "term": "Shared internal bus and temporary registers",
          "titleAr": "ناقل مشترك وتخزين مؤقت",
          "ar": "في مثال الـInternal Bus، Register مؤقت زي Y يثبت Operand بينما التانية توصل للـALU، وZ يمسك الناتج قبل كتابته. ده يمنع طلب مسارين متعارضين من نفس الـBus في اللحظة نفسها.",
          "en": "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once.",
          "keys": []
        },
        {
          "term": "8085 example within the assigned pages",
          "titleAr": "مثال 8085 جوّه الجزء المحدد",
          "ar": "الـAddress Latch مع Increment/Decrement يساعد في تعديل PC أو SP من غير ما يحتل الـALU طول الوقت. Interrupt Control ينظم الطلبات، وSerial I/O Control يتعامل مع نقل Bit في المرة. دي أمثلة على توزيع الشغل جوه المعالج، مش مطلوب نحفظ إشارات بعد صفحة 720 لمجرد إن الشابتر مستمر.",
          "en": "The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization.",
          "keys": []
        },
        {
          "term": "Hardwired implementation",
          "titleAr": "منطق ثابت لتوليد الإشارات",
          "ar": "الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware.",
          "en": "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram.",
          "keys": []
        }
      ],
      "takeaway": "راجع الفرق اللي في السؤال: Hardwired Control مش معناه إن الـPrograms ما تتغيّرش. اللي ثابت هو منطق توليد إشارات التحكم.",
      "deeper": [
        {
          "label": "Original source · 718–720",
          "titleAr": "مكان الفكرة في الكتاب",
          "refs": [
            3
          ]
        }
      ],
      "practice": [
        "c20-dr-8",
        "c20-pr-3",
        "check-20-control-hardware"
      ],
      "memory": [
        {
          "label": "Shared internal bus and temporary registers",
          "titleAr": "ناقل مشترك وتخزين مؤقت",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: في مثال الـInternal Bus، Register مؤقت زي Y يثبت Operand بينما التانية توصل للـALU، وZ يمسك الناتج قبل كتابته. ده يمنع طلب مسارين متعارضين من نفس الـBus في اللحظة نفسها.",
          "cues": [
            "Shared internal bus and temporary registers"
          ],
          "answer": "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once."
        },
        {
          "label": "8085 example within the assigned pages",
          "titleAr": "مثال 8085 جوّه الجزء المحدد",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـAddress Latch مع Increment/Decrement يساعد في تعديل PC أو SP من غير ما يحتل الـALU طول الوقت. Interrupt Control ينظم الطلبات، وSerial I/O Control يتعامل مع نقل Bit في المرة. دي أمثلة على توزيع الشغل جوه المعالج، مش مطلوب نحفظ إشارات بعد صفحة 720 لمجرد إن الشابتر مستمر.",
          "cues": [
            "8085 example within the assigned pages"
          ],
          "answer": "The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization."
        },
        {
          "label": "Hardwired implementation",
          "titleAr": "منطق ثابت لتوليد الإشارات",
          "how": "ابدأ بالاسم الإنجليزي، واشرح دوره من غير ما تبص: الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware.",
          "cues": [
            "Hardwired implementation"
          ],
          "answer": "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram."
        }
      ],
      "examFocus": "ليه ما نوصلش كل Register بكل حاجة ونتخلص من التوقيت؟",
      "examTip": "Hardwired Control مش معناه إن الـPrograms ما تتغيّرش. اللي ثابت هو منطق توليد إشارات التحكم.",
      "walk": {
        "ref": "c20-pr-3",
        "cue": "",
        "reason": "الـProgram يتغيّر؛ المنطق اللي يولّد الإشارات من الكود هو الثابت.",
        "contrast": "Hardwired implementation — explain its role.",
        "tip": "الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware.",
        "contrastResult": "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram."
      },
      "leadFigure": "20.5",
      "pastRefs": []
    }
  ],
  "slides": [
    {
      "num": 1,
      "sourcePage": 2,
      "sourceEnd": 8,
      "nbPages": [
        2,
        3,
        4,
        5,
        6,
        7,
        8
      ],
      "topicId": "micro-ops",
      "title": "Micro-operations and Timing",
      "points": [
        {
          "term": "Micro-operations and Timing",
          "desc": "الأول نقل قيمة بين Registerين. التاني استخدام عنوانها عشان نجيب Word. الاتنين يخدموا Fetch، لكن كل خطوة ليها مدخلات وموارد مختلفة. لو خطوة محتاجة نتيجة اللي قبلها لازم تحترم الترتيب."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit.",
            "ar": "برنامج يتكوّن من Instructions. كل Instruction تمر بدورات فرعية زي Fetch وExecute، والدورة الفرعية تتجزأ لـMicro-operations بسيطة زي نقل أو جمع أو كتابة. تنفيذ خطوتين في نفس الـTick ينفع لو مفيش اعتماد على نتيجة لسه ماطلعتش ولا تعارض على المورد."
          },
          {
            "en": "Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution.",
            "ar": "في Fetch نوصل الـWord من Memory للـIR. في Indirect ناخد عنوان من حقل IR ونقرا Effective Address، ثم نحدّث حقل العنوان. في Interrupt نحفظ Return PC ونحمّل PC بعنوان الـHandler. الاتنين الأخيرين مش لازم يحصلوا لكل Instruction."
          }
        ]
      }
    },
    {
      "num": 2,
      "sourcePage": 9,
      "sourceEnd": 13,
      "nbPages": [
        9,
        10,
        11,
        12,
        13
      ],
      "topicId": "control-signals",
      "title": "Sequencing and Control Signals",
      "points": [
        {
          "term": "Sequencing and Control Signals",
          "desc": "دول وظيفتين لنفس الـCU: تختار تسلسل الـMicro-operations، وتطلع الإشارات اللي تحقق كل خطوة. الـALU تحسب نتيجة، لكن قرار إمتى نستخدمها وإيه اللي يتخزّن بييجي من الـControl."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Typical inputs: clock, instruction register, flags, and control signals from the system bus.",
            "ar": "Clock يحدد التوقيت، IR يدي نوع العملية، Flags تصف نتائج وحالة، وإشارات من Control Bus زي Interrupt Request أو استجابة من Module تغيّر القرار. نفس Opcode في Fetch وExecute مش معناه نفس الإشارات."
          },
          {
            "en": "Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface.",
            "ar": "داخليًا تمكّن نقل بين Registers وتختار وظيفة ALU. خارجيًا تفعّل إشارات زي Memory Read أو I/O Write على الـControl Bus. الـCU مش بتمرّر الـData نفسها في سلك الإشارة؛ الإشارة بتفتح الطريق للـData."
          }
        ]
      }
    },
    {
      "num": 3,
      "sourcePage": 12,
      "sourceEnd": 14,
      "nbPages": [
        12,
        13,
        14
      ],
      "topicId": "control-hardware",
      "title": "Datapath and Hardwired Control",
      "points": [
        {
          "term": "Datapath and Hardwired Control",
          "desc": "وصلات منفصلة كتير بتستهلك مساحة وبتعقّد التحكم. Internal Bus مشتركة تبسّط التوصيل، لكن لازم وحدة واحدة بس تسوق نفس المسار في اللحظة الواحدة. تصميم الـDatapath يحدد إيه اللي ممكن يتم بالتوازي."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once.",
            "ar": "في مثال الـInternal Bus، Register مؤقت زي Y يثبت Operand بينما التانية توصل للـALU، وZ يمسك الناتج قبل كتابته. ده يمنع طلب مسارين متعارضين من نفس الـBus في اللحظة نفسها."
          },
          {
            "en": "The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization.",
            "ar": "الـAddress Latch مع Increment/Decrement يساعد في تعديل PC أو SP من غير ما يحتل الـALU طول الوقت. Interrupt Control ينظم الطلبات، وSerial I/O Control يتعامل مع نقل Bit في المرة. دي أمثلة على توزيع الشغل جوه المعالج، مش مطلوب نحفظ إشارات بعد صفحة 720 لمجرد إن الشابتر مستمر."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Micro-operations and Timing",
      "الـMicro-operation فعل صغير على البيانات. الـControl Signal هو اللي يسمح بتنفيذ الفعل في الوقت الصح.",
      "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit."
    ],
    [
      "Sequencing and Control Signals",
      "Inputs تدي معلومة للـCU. Outputs بتختار مسار أو عملية أو أمر خارجي.",
      "Typical inputs: clock, instruction register, flags, and control signals from the system bus."
    ],
    [
      "Datapath and Hardwired Control",
      "Hardwired Control مش معناه إن الـPrograms ما تتغيّرش. اللي ثابت هو منطق توليد إشارات التحكم.",
      "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once."
    ]
  ],
  "overview": {
    "title": "What ties this chapter together?",
    "arTitle": "إيه الفكرة اللي بتربط أجزاء الفصل؟",
    "paragraphs": [
      "لما نقول إن الـCPU عمل Fetch، الجملة دي مخبية خطوات صغيرة: عنوان ينتقل، Read تتفعّل، وقيمة تدخل IR. الفصل ده بيشرح مين يرتب الخطوات ومين يخليها تحصل فعلًا.",
      "هننزل من معنى Instruction لمستوى Micro-operation ثم Control Signal. الفرق ده يفسّر ليه الـOpcode لوحده مش الأسلاك ولا الإشارات اللي بتتحرك عليها البيانات."
    ],
    "english": "An instruction is realized by ordered micro-operations. The control unit sequences them and generates the signals that activate the datapath.",
    "route": [
      [
        "20.1",
        "Micro-operations and Timing",
        "الخطوات الصغيرة وتوقيت تنفيذها",
        "micro-ops",
        "هل نقل PC للـMAR هو نفس فعل قراءة الـMemory؟"
      ],
      [
        "20.2",
        "Sequencing and Control Signals",
        "ترتيب الخطوات وتفعيل المسارات",
        "control-signals",
        "مين بيقرر الخطوة الجاية، ومين يفتح المسار اللي هتمشي عليه القيمة؟"
      ],
      [
        "20.2 + Sheet 20.8",
        "Datapath and Hardwired Control",
        "تنظيم المسارات والتنفيذ بالدوائر",
        "control-hardware",
        "ليه ما نوصلش كل Register بكل حاجة ونتخلص من التوقيت؟"
      ]
    ]
  },
  "problemsId": "micro-ops",
  "figureAtlas": {
    "src": "../../materials/arch/COA_Assigned_Figures.webp",
    "width": 3072,
    "height": 2240
  },
  "figures": {
    "20.4": {
      "number": "20.4",
      "title": "Control unit inputs and outputs",
      "captionAr": "اتبع اتجاه السهم: Clock وFlags وIR وإشارات الباص داخلة، وإشارات التحكم رايحة للداخل أو للباص الخارجي.",
      "source": "../../materials/arch/Arch_Ch20_Book.pdf#page=10",
      "rect": [
        1024,
        1544,
        818,
        485
      ]
    },
    "20.5": {
      "number": "20.5",
      "title": "Internal datapath and control signals",
      "captionAr": "الخطوط اللي عليها C بتحدد تفعيل المسارات. السهم اللي شايل قيمة غير إشارة الفتح اللي بتسمح بمرورها.",
      "source": "../../materials/arch/Arch_Ch20_Book.pdf#page=12",
      "rect": [
        2048,
        1544,
        852,
        686
      ]
    }
  },
  "videoCoverage": {
    "note": "الفيديو العربي مثال Datapath من شرح بمعيار ترقيم مختلف. الفيديو الإنجليزي فيه Microprogramming خارج النطاق؛ خُد المقارنة وتعريف Hardwired بس، وراجع تسلسل الـMicro-operations من الكتاب.",
    "videos": [
      {
        "title": "Chapter 20 · Processor datapath → control signals (supporting example, not the Stallings chapter number)",
        "originalTitle": "From Datapath to Control  | Building a Real CPU (Chapter 4 – Lecture 4)",
        "scopeLabel": "Processor datapath → control signals (supporting example, not the Stallings chapter number)",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "1:00:38",
        "url": "https://www.youtube.com/watch?v=HJZh_YtrYm0"
      },
      {
        "title": "Chapter 20 · Controller design → hardwired vs. microprogrammed control",
        "originalTitle": "Lecture - 9 Controller Design: Microprogrammed and Hardwired",
        "scopeLabel": "Controller design → hardwired vs. microprogrammed control",
        "author": "NPTEL",
        "language": "English",
        "duration": "",
        "url": "https://www.youtube.com/watch?v=6CCwWCstDGc"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['20'] = {
  "id": "20",
  "lectureId": "7",
  "title": "Chapter 20 · Control Unit Operation",
  "shortTitle": "Chapter 20 · Control Unit Operation",
  "shortTab": "Chapter 20",
  "kicker": "CS221 · Assigned pp. 708–720 + Sheet 20",
  "lessonUrl": "lesson.html?lecture=7",
  "summaryUrl": "summary.html?lecture=7",
  "questions": [
    {
      "id": "c20-dr-2",
      "num": "20.2",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "What is the relationship between instructions and micro-operations?",
      "modelAnswerEn": [
        "An instruction is implemented by a sequence of elementary operations on registers, data paths, memory or the ALU. These elementary actions are micro-operations."
      ],
      "whyPoints": [
        "Instruction واحدة مش بالضرورة Micro-operation واحدة ولا Clock Cycle واحدة."
      ],
      "topicId": "micro-ops",
      "slide": 1,
      "origin": "Chapter 20 · §20.1: Micro-operations and Timing",
      "lectureId": "7"
    },
    {
      "id": "c20-dr-3",
      "num": "20.3",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "What is the overall function of a processor’s control unit?",
      "modelAnswerEn": [
        "It directs the execution of instructions by sequencing micro-operations and generating the control signals that make them occur."
      ],
      "whyPoints": [
        "الـCU بتنظم الشغل، مش هي اللي بتحسب الناتج بدل الـALU."
      ],
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · §20.2: Sequencing and Control Signals",
      "lectureId": "7"
    },
    {
      "id": "c20-dr-5",
      "num": "20.5",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "What basic tasks does a control unit perform?",
      "modelAnswerEn": [
        "Sequencing: select the correct order of micro-operations.",
        "Execution: issue the control signals needed to perform each selected micro-operation."
      ],
      "whyPoints": [
        "فرّق اختيار ترتيب الخطوات عن تفعيل المسار فعلًا."
      ],
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · §20.2: Sequencing and Control Signals",
      "lectureId": "7"
    },
    {
      "id": "c20-dr-6",
      "num": "20.6",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "Provide a typical list of the inputs and outputs of a control unit.",
      "modelAnswerEn": [
        "Inputs: clock, IR, flags, and control signals from the external bus.",
        "Outputs: control signals for internal processor operations and for external memory/I/O operations."
      ],
      "whyPoints": [
        "الـClock دخل، والـMemory Read خرج من الـCU للـBus."
      ],
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · §20.2: Sequencing and Control Signals",
      "lectureId": "7"
    },
    {
      "id": "c20-dr-7",
      "num": "20.7",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "List three types of control signals.",
      "modelAnswerEn": [
        "Signals activating ALU functions; signals activating data paths; signals on the external bus or other external interface."
      ],
      "whyPoints": [
        "دي ثلاث فئات وظيفية. Data وAddress وControl أنواع Bus Lines مش إجابة السؤال ده."
      ],
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · §20.2: Sequencing and Control Signals",
      "lectureId": "7"
    },
    {
      "id": "c20-dr-8",
      "num": "20.8",
      "section": "Sheet 20",
      "group": "doctor",
      "source": "Dr. Nabil Lashin · Sheet 20",
      "type": "essay",
      "q": "Briefly explain a hardwired implementation of a control unit.",
      "modelAnswerEn": [
        "Fixed logic circuits generate the required control signals from instruction bits, timing and current state/flags, instead of fetching a microprogram."
      ],
      "whyPoints": [
        "السؤال داخل لأنه في الشيت حتى لو تفاصيل تصميم الدواير بعد ص720. فرّق Hardwired Control Unit عن Hardwired Program."
      ],
      "topicId": "control-hardware",
      "slide": 3,
      "origin": "Chapter 20 · §20.2 + Sheet 20.8: Datapath and Hardwired Control",
      "lectureId": "7"
    },
    {
      "id": "c20-pr-1",
      "num": "1",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which operation must precede a memory read in the textbook fetch example?",
      "options": [
        "Load MAR with the instruction address",
        "Overwrite IR with zero",
        "Set all flags",
        "Store the operand"
      ],
      "correct": 0,
      "whyPoints": [
        "الـMemory محتاجة عنوان صالح قبل ما ترجع الـWord."
      ],
      "topicId": "micro-ops",
      "slide": 1,
      "origin": "Chapter 20 · Micro-operations and Timing",
      "lectureId": "7"
    },
    {
      "id": "c20-pr-2",
      "num": "2",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "mcq",
      "q": "Which of these is an input to the control unit?",
      "options": [
        "Memory write command it issues",
        "Condition flags",
        "An ALU-enable output",
        "Data-bus drive enable from the CU"
      ],
      "correct": 1,
      "whyPoints": [
        "الـFlags بتدخل للـCU تساعدها في القرار. الباقي أمثلة لمخارج."
      ],
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · Sequencing and Control Signals",
      "lectureId": "7"
    },
    {
      "id": "c20-pr-3",
      "num": "3",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "type": "tf",
      "q": "Does hardwired control mean the user program itself cannot be changed?",
      "options": [
        "Yes",
        "No"
      ],
      "correct": 1,
      "whyPoints": [
        "الـProgram يتغيّر؛ المنطق اللي يولّد الإشارات من الكود هو الثابت."
      ],
      "topicId": "control-hardware",
      "slide": 3,
      "origin": "Chapter 20 · Datapath and Hardwired Control",
      "lectureId": "7"
    },
    {
      "id": "bank-final-dec-2025-q1-3",
      "num": "Q1.3",
      "q": "All circuits in this system change their state at certain precisely defined instants. What kind of system is it?",
      "origin": "صلة بالمقرر: Chapter 20 · Clock and timing؛ المقصود فكرة التزامن، مش تصميم دائرة.",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Asynchronous",
        "Sequential",
        "Synchronous",
        "Combinational"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الـAsynchronous مش محتاج حافة Clock مشتركة تغيّر عندها كل الحالات.",
        "B · مش الإجابة: Sequential معناها فيه State بتأثر على الناتج؛ مش كل Sequential System لازم يبقى Synchronous.",
        "C · صح: في الـSynchronous System تغييرات الحالة بتحصل عند لحظات مرجعية محددة بالـClock.",
        "D · مش الإجابة: الـCombinational ناتجه بيعتمد على الدخل الحالي، ومفيش حالة محفوظة حسب التعريف."
      ],
      "group": "archive",
      "topicId": "control-signals",
      "lectureId": "7",
      "slide": 2,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-3"
    },
    {
      "id": "check-20-micro-ops",
      "num": "micro-ops",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Execute and instruction-cycle state in the context of Micro-operations and Timing.",
      "type": "essay",
      "modelAnswerEn": [
        "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths."
      ],
      "whyPoints": [
        "ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة."
      ],
      "slide": 1,
      "topicId": "micro-ops",
      "origin": "Assigned pp. 708–720 + Sheet 20",
      "lectureId": "7"
    },
    {
      "id": "check-20-control-hardware",
      "num": "control-hardware",
      "source": "Practice · authored, not a past exam",
      "group": "practice",
      "q": "Explain Hardwired implementation in the context of Datapath and Hardwired Control.",
      "type": "essay",
      "modelAnswerEn": [
        "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram."
      ],
      "whyPoints": [
        "الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware."
      ],
      "slide": 3,
      "topicId": "control-hardware",
      "origin": "Assigned pp. 708–720 + Sheet 20",
      "lectureId": "7"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['7'] = {
  "title": "Control Unit Operation",
  "badgeCode": "CS221 · CH 20",
  "shortTitle": "Chapter 20 · Control Unit Operation",
  "lessonUrl": "lesson.html?lecture=7",
  "masteryUrl": "quiz.html?chapter=20&set=doctor",
  "questionHeading": "Professor’s Sheet · Suggested Short Answers",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Compare the terms",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "Micro-operations and Timing",
      "tag": "§20.1",
      "enPoints": [
        "Program → instruction → micro-operations: Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit.",
        "Fetch, indirect and interrupt: Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution.",
        "Execute and instruction-cycle state: Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths."
      ],
      "arPoints": [
        "برنامج يتكوّن من Instructions. كل Instruction تمر بدورات فرعية زي Fetch وExecute، والدورة الفرعية تتجزأ لـMicro-operations بسيطة زي نقل أو جمع أو كتابة. تنفيذ خطوتين في نفس الـTick ينفع لو مفيش اعتماد على نتيجة لسه ماطلعتش ولا تعارض على المورد.",
        "في Fetch نوصل الـWord من Memory للـIR. في Indirect ناخد عنوان من حقل IR ونقرا Effective Address، ثم نحدّث حقل العنوان. في Interrupt نحفظ Return PC ونحمّل PC بعنوان الـHandler. الاتنين الأخيرين مش لازم يحصلوا لكل Instruction.",
        "ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة."
      ]
    },
    {
      "term": "Sequencing and Control Signals",
      "tag": "§20.2",
      "enPoints": [
        "Control unit inputs: Typical inputs: clock, instruction register, flags, and control signals from the system bus.",
        "Control unit outputs: Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface.",
        "Three types of signal: Activate an ALU function; activate a data path; signal the external system bus or another external interface."
      ],
      "arPoints": [
        "Clock يحدد التوقيت، IR يدي نوع العملية، Flags تصف نتائج وحالة، وإشارات من Control Bus زي Interrupt Request أو استجابة من Module تغيّر القرار. نفس Opcode في Fetch وExecute مش معناه نفس الإشارات.",
        "داخليًا تمكّن نقل بين Registers وتختار وظيفة ALU. خارجيًا تفعّل إشارات زي Memory Read أو I/O Write على الـControl Bus. الـCU مش بتمرّر الـData نفسها في سلك الإشارة؛ الإشارة بتفتح الطريق للـData.",
        "الإشارة إمّا تفعّل وظيفة في ALU، أو تفتح Data Path بين أجزاء داخلية، أو تروح على External System Bus. التصنيف الداخلي والخارجي أوسع؛ سؤال 20.7 عايز التلات أنواع تحديدًا."
      ]
    },
    {
      "term": "Datapath and Hardwired Control",
      "tag": "§20.2 + Sheet 20.8",
      "enPoints": [
        "Shared internal bus and temporary registers: Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once.",
        "8085 example within the assigned pages: The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization.",
        "Hardwired implementation: A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram."
      ],
      "arPoints": [
        "في مثال الـInternal Bus، Register مؤقت زي Y يثبت Operand بينما التانية توصل للـALU، وZ يمسك الناتج قبل كتابته. ده يمنع طلب مسارين متعارضين من نفس الـBus في اللحظة نفسها.",
        "الـAddress Latch مع Increment/Decrement يساعد في تعديل PC أو SP من غير ما يحتل الـALU طول الوقت. Interrupt Control ينظم الطلبات، وSerial I/O Control يتعامل مع نقل Bit في المرة. دي أمثلة على توزيع الشغل جوه المعالج، مش مطلوب نحفظ إشارات بعد صفحة 720 لمجرد إن الشابتر مستمر.",
        "الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "Micro-operations and Timing",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Program → instruction → micro-operations",
          "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit."
        ],
        [
          "Fetch, indirect and interrupt",
          "Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution."
        ],
        [
          "Execute and instruction-cycle state",
          "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths."
        ]
      ]
    },
    {
      "title": "Sequencing and Control Signals",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Control unit inputs",
          "Typical inputs: clock, instruction register, flags, and control signals from the system bus."
        ],
        [
          "Control unit outputs",
          "Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface."
        ],
        [
          "Three types of signal",
          "Activate an ALU function; activate a data path; signal the external system bus or another external interface."
        ]
      ]
    },
    {
      "title": "Datapath and Hardwired Control",
      "headers": [
        "Concept",
        "Role or distinction"
      ],
      "rows": [
        [
          "Shared internal bus and temporary registers",
          "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once."
        ],
        [
          "8085 example within the assigned pages",
          "The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization."
        ],
        [
          "Hardwired implementation",
          "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Fetch cycle · Table 20.1",
      "lines": [
        "Use the PC, MAR, MBR and IR with the textbook datapath. Assume a memory read fits the indicated time unit.",
        "Do not read using an old MAR or decode an old IR. Parallel micro-operations require independent data and available paths."
      ],
      "steps": [
        "لازم الـAddress يكون معروف قبل ما الـMemory ترجع بياناته. في جدول 20.1 المسار ده بيتفعّل بإشارة C2.",
        "العنوان محفوظ بالفعل في MAR، فممكن نجهّز PC للجاي وإحنا بنقرا في النموذج. ماينفعش تنقل MBR للـIR قبل ما القيمة الجديدة تبقى جاهزة.",
        "الـIR دلوقتي فيه الكود اللي الـCU هتفكّه. لو فيه Indirect Addressing اختار دورة Indirect؛ وإلا كمّل Execute."
      ]
    },
    {
      "title": "Execute · ISZ X",
      "lines": [
        "ISZ X increments memory location X and skips the next instruction only if the updated value is zero.",
        "Use the updated MBR for the zero test. A nonzero result still gets written back."
      ],
      "steps": [
        "حقل العنوان في الـInstruction هو مكان القيمة اللي هتتحدّث.",
        "الـMBR دلوقتي فيه القيمة، مش عنوانها.",
        "النتيجة لسه جوّه MBR. الـMemory ما اتغيرتش غير لما نكتب.",
        "الكتابة تحصل في الحالتين. تخطّي الأمر الجاي يحصل بس لو الناتج صفر."
      ]
    },
    {
      "title": "Execute · BSA X",
      "lines": [
        "BSA X saves the return instruction address at X and begins execution immediately after the save location.",
        "M[X] holds the return address, not the first instruction of the subroutine."
      ],
      "steps": [
        "نجهّز X كوجهة للكتابة ونسخة من عنوان الرجوع.",
        "هنا اتأمّن مكان الرجوع قبل ما نتحرك لبداية الروتين.",
        "أول أمر في الروتين بعد مكان الحفظ، مش في خانة عنوان الرجوع ذاتها."
      ]
    }
  ],
  "traps": [
    {
      "title": "Micro-operations and Timing",
      "points": [
        "الـMicro-operation فعل صغير على البيانات. الـControl Signal هو اللي يسمح بتنفيذ الفعل في الوقت الصح."
      ],
      "english": "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit.",
      "badge": "§20.1"
    },
    {
      "title": "Sequencing and Control Signals",
      "points": [
        "Inputs تدي معلومة للـCU. Outputs بتختار مسار أو عملية أو أمر خارجي."
      ],
      "english": "Typical inputs: clock, instruction register, flags, and control signals from the system bus.",
      "badge": "§20.2"
    },
    {
      "title": "Datapath and Hardwired Control",
      "points": [
        "Hardwired Control مش معناه إن الـPrograms ما تتغيّرش. اللي ثابت هو منطق توليد إشارات التحكم."
      ],
      "english": "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once.",
      "badge": "§20.2 + Sheet 20.8"
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.2",
      "q": "What is the relationship between instructions and micro-operations?",
      "answer": "An instruction is implemented by a sequence of elementary operations on registers, data paths, memory or the ALU. These elementary actions are micro-operations.",
      "whyPoints": [
        "Instruction واحدة مش بالضرورة Micro-operation واحدة ولا Clock Cycle واحدة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.3",
      "q": "What is the overall function of a processor’s control unit?",
      "answer": "It directs the execution of instructions by sequencing micro-operations and generating the control signals that make them occur.",
      "whyPoints": [
        "الـCU بتنظم الشغل، مش هي اللي بتحسب الناتج بدل الـALU."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.5",
      "q": "What basic tasks does a control unit perform?",
      "answer": "Sequencing: select the correct order of micro-operations.\nExecution: issue the control signals needed to perform each selected micro-operation.",
      "whyPoints": [
        "فرّق اختيار ترتيب الخطوات عن تفعيل المسار فعلًا."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.6",
      "q": "Provide a typical list of the inputs and outputs of a control unit.",
      "answer": "Inputs: clock, IR, flags, and control signals from the external bus.\nOutputs: control signals for internal processor operations and for external memory/I/O operations.",
      "whyPoints": [
        "الـClock دخل، والـMemory Read خرج من الـCU للـBus."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.7",
      "q": "List three types of control signals.",
      "answer": "Signals activating ALU functions; signals activating data paths; signals on the external bus or other external interface.",
      "whyPoints": [
        "دي ثلاث فئات وظيفية. Data وAddress وControl أنواع Bus Lines مش إجابة السؤال ده."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 20 · 20.8",
      "q": "Briefly explain a hardwired implementation of a control unit.",
      "answer": "Fixed logic circuits generate the required control signals from instruction bits, timing and current state/flags, instead of fetching a microprogram.",
      "whyPoints": [
        "السؤال داخل لأنه في الشيت حتى لو تفاصيل تصميم الدواير بعد ص720. فرّق Hardwired Control Unit عن Hardwired Program."
      ]
    }
  ],
  "quick": [
    [
      "Micro-operations and Timing",
      "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit."
    ],
    [
      "Sequencing and Control Signals",
      "Typical inputs: clock, instruction register, flags, and control signals from the system bus."
    ],
    [
      "Datapath and Hardwired Control",
      "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once."
    ],
    [
      "Fetch cycle · Table 20.1",
      "Do not read using an old MAR or decode an old IR. Parallel micro-operations require independent data and available paths."
    ],
    [
      "Execute · ISZ X",
      "Use the updated MBR for the zero test. A nonzero result still gets written back."
    ],
    [
      "Execute · BSA X",
      "M[X] holds the return address, not the first instruction of the subroutine."
    ]
  ],
  "glossary": [
    [
      "Program → instruction → micro-operations",
      1,
      "Each instruction is implemented by an ordered sequence of elementary micro-operations; independent operations may overlap if resources permit.",
      "برنامج يتكوّن من Instructions. كل Instruction تمر بدورات فرعية زي Fetch وExecute، والدورة الفرعية تتجزأ لـMicro-operations بسيطة زي نقل أو جمع أو كتابة. تنفيذ خطوتين في نفس الـTick ينفع لو مفيش اعتماد على نتيجة لسه ماطلعتش ولا تعارض على المورد."
    ],
    [
      "Fetch, indirect and interrupt",
      1,
      "Fetch obtains the instruction; indirect obtains an effective address; interrupt saves a return address and redirects execution.",
      "في Fetch نوصل الـWord من Memory للـIR. في Indirect ناخد عنوان من حقل IR ونقرا Effective Address، ثم نحدّث حقل العنوان. في Interrupt نحفظ Return PC ونحمّل PC بعنوان الـHandler. الاتنين الأخيرين مش لازم يحصلوا لكل Instruction."
    ],
    [
      "Execute and instruction-cycle state",
      1,
      "Execution micro-operations depend on the opcode and operands. A cycle-state code distinguishes fetch, indirect, execute and interrupt paths.",
      "ADD محتاجة Operand وALU وحفظ Result. الكتاب كمان بيشرح Increment-and-skip وBranch-and-save: زيادة قيمة ممكن تتبعها زيادة PC لو الشرط اتحقق، والقفز للاستدعاء لازم يحفظ مكان الرجوع. الـInstruction Cycle Code في نموذج الكتاب يميّز Fetch وIndirect وExecute وInterrupt عشان الـCU تختار السلسلة المناسبة."
    ],
    [
      "Control unit inputs",
      2,
      "Typical inputs: clock, instruction register, flags, and control signals from the system bus.",
      "Clock يحدد التوقيت، IR يدي نوع العملية، Flags تصف نتائج وحالة، وإشارات من Control Bus زي Interrupt Request أو استجابة من Module تغيّر القرار. نفس Opcode في Fetch وExecute مش معناه نفس الإشارات."
    ],
    [
      "Control unit outputs",
      2,
      "Outputs control internal register transfers and ALU functions, and send control signals to memory and I/O via the external interface.",
      "داخليًا تمكّن نقل بين Registers وتختار وظيفة ALU. خارجيًا تفعّل إشارات زي Memory Read أو I/O Write على الـControl Bus. الـCU مش بتمرّر الـData نفسها في سلك الإشارة؛ الإشارة بتفتح الطريق للـData."
    ],
    [
      "Three types of signal",
      2,
      "Activate an ALU function; activate a data path; signal the external system bus or another external interface.",
      "الإشارة إمّا تفعّل وظيفة في ALU، أو تفتح Data Path بين أجزاء داخلية، أو تروح على External System Bus. التصنيف الداخلي والخارجي أوسع؛ سؤال 20.7 عايز التلات أنواع تحديدًا."
    ],
    [
      "Shared internal bus and temporary registers",
      3,
      "Temporary registers stage ALU operands and results when a shared bus cannot carry several independent values at once.",
      "في مثال الـInternal Bus، Register مؤقت زي Y يثبت Operand بينما التانية توصل للـALU، وZ يمسك الناتج قبل كتابته. ده يمنع طلب مسارين متعارضين من نفس الـBus في اللحظة نفسها."
    ],
    [
      "8085 example within the assigned pages",
      3,
      "The 8085 illustrates dedicated increment/decrement, interrupt control and serial I/O support within a processor organization.",
      "الـAddress Latch مع Increment/Decrement يساعد في تعديل PC أو SP من غير ما يحتل الـALU طول الوقت. Interrupt Control ينظم الطلبات، وSerial I/O Control يتعامل مع نقل Bit في المرة. دي أمثلة على توزيع الشغل جوه المعالج، مش مطلوب نحفظ إشارات بعد صفحة 720 لمجرد إن الشابتر مستمر."
    ],
    [
      "Hardwired implementation",
      3,
      "A hardwired control unit generates control signals with fixed logic based on instruction fields, timing and processor state, rather than reading a microprogram.",
      "الـCU تستخدم دوائر وفكّ ترميز وتوقيت وحالة عشان تولّد نمط الإشارات المطلوب. الـProgram لسه يقدر يختار Instructions مختلفة. الثابت هو طريقة الترجمة من Opcode وحالة وتوقيت لإشارات، مش ترتيب برنامج المستخدم. تغيير تصميم الـCU غالبًا يحتاج تغيير منطق الـHardware."
    ]
  ]
};
