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
  "scopeNote": "من 4.1 لحد آخر 4.3 بس، يعني السلايدات لحد سلايد 52. الـPentium 4 Cache اللي في 4.4 مش معانا. الشيت عليه 8 أسئلة.",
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
      "titleAr": "أنواع الـMemory وطرق الوصول",
      "openingQuestion": "إزاي بنوصل للقيمة اللي عايزينها جوّه الـMemory؟",
      "intro": "مش كل أنواع الـMemory بتوصلك للقيمة بنفس الطريقة. في الشريط لازم تعدّي على كل اللي قبلها. وفي الـRAM بتقول العنوان وتوصل على طول.\nوالفرق ده بيبان في الوقت: ثابت كل مرة، ولا بيتغيّر حسب إنت واقف فين ورايح فين؟ ودي أهم حاجة في سؤال الدكتور.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "اسأل نفسك سؤالين",
      "idea": "هعدّي على حاجات قبل اللي أنا عايزها؟ والوقت هيفرق لو كنت واقف في مكان تاني؟ الـ**Sequential** إجابته أيوه في الاتنين. والـ**Random** إجابته لأ في الاتنين. والـ**Direct** في النص: بينط لأقرب حتة، وبعدها يدوّر شوية.",
      "termTitle": "Memory Characteristics and Access in detail",
      "termTitleAr": "خصائص الذاكرة وطرق الوصول بالتفصيل",
      "terms": [
        {
          "term": "Sequential / direct / random access",
          "titleAr": "بالترتيب، ولا نط، ولا على طول",
          "ar": "التلاتة بيوصلوك للـData، والفرق في الطريق والوقت. احفظ مثال لكل واحدة، والمثال هيفكّرك بالباقي.",
          "en": "Sequential: a specific linear sequence; highly variable time.\nDirect: go to the general vicinity, then search; variable time.\nRandom: a unique address for each location; constant time.",
          "keys": [
            "highly variable time",
            "general vicinity",
            "constant time"
          ],
          "rows": [
            [
              "Sequential access",
              "بالترتيب",
              "زي الشريط. بتبدأ من مكانك وتعدّي على كل اللي في السكة لحد ما توصل. لو اللي عايزه بعيد هتاخد وقت أطول.",
              "Access must be made in a specific linear sequence.\nAccess time is highly variable.\nExample: tape."
            ],
            [
              "Direct access",
              "نط وبعدها دوّر",
              "زي الـDisk. كل Block ليه عنوان، فبتنط للمنطقة القريبة منه، وبعدها تدوّر شوية لحد المكان بالظبط. والوقت برضه بيتغيّر.",
              "Each block has a unique address. Jump to the general vicinity, then search sequentially.\nAccess time is variable.\nExample: disk."
            ],
            [
              "Random access",
              "على طول",
              "زي الـMain Memory. كل مكان ليه عنوان لوحده، فبتوصله على طول. والوقت واحد مهما كان المكان، ومهما كنت فين قبلها.",
              "Each location has a unique addressing mechanism.\nAccess time is constant and independent of prior accesses.\nExample: main memory."
            ]
          ]
        },
        {
          "term": "Associative access",
          "titleAr": "ندوّر بالمحتوى",
          "ar": "هنا مش بتقول عنوان، بتقول حتة من المحتوى نفسه. الـMemory تقارنها بكل الأماكن في نفس اللحظة، وترجّع المكان اللي فيه نفس الحتة. الـCache بتستخدم الفكرة دي.",
          "en": "A word is retrieved based on a portion of its contents rather than its address. All words are compared simultaneously.",
          "keys": [
            "a portion of its contents rather than its address"
          ]
        },
        {
          "term": "Access time, cycle time and transfer rate",
          "titleAr": "مدتين ومعدل",
          "ar": "التلاتة عن السرعة، بس كل واحد بيقيس حاجة. أول اتنين مدة، والتالت كمية في الثانية.",
          "en": "Access time: from the request until the data are stored or available.\nCycle time: access time plus the time needed before a second access.\nTransfer rate: the rate at which data move into or out of memory.",
          "keys": [
            "stored or available",
            "before a second access",
            "rate"
          ],
          "rows": [
            [
              "Access time",
              "لحد ما القيمة توصل",
              "من لحظة ما تبعت العنوان، لحد ما القيمة تبقى جاهزة تستخدمها أو تتكتب.",
              "The time from presenting an address until the data have been stored or made available for use."
            ],
            [
              "Memory cycle time",
              "لحد ما تقدر تطلب تاني",
              "الـAccess Time، وفوقه وقت الراحة اللي الـMemory محتاجاه قبل الطلب الجاي. فمستحيل يبقى أقل منه.",
              "Access time plus any additional time required before a second access can commence."
            ],
            [
              "Transfer rate",
              "بتنقل قد إيه في الثانية",
              "دي مش مدة، دي سرعة نقل: كمية الـData اللي بتدخل أو بتخرج في الثانية.",
              "The rate at which data can be transferred into or out of a memory unit."
            ]
          ]
        },
        {
          "term": "Location and physical characteristics",
          "titleAr": "مكانها، وبتمسح ولا لأ",
          "ar": "فيه Memory جوّه الجهاز زي الـRegisters والـCache والـMain Memory، وفيه برّه زي الـDisk والـTape.\nولو الكهربا فصلت، الـ**Volatile** بيتمسح، والـ**Nonvolatile** بيفضل زي ما هو.",
          "en": "Volatile: information is lost when electrical power is switched off.\nNonvolatile: information remains, and no power is needed to retain it.",
          "keys": [
            "lost when electrical power is switched off",
            "remains"
          ]
        }
      ],
      "takeaway": "Sequential بيعدّي على كله. وDirect بينط وبعدها يدوّر. وRandom بيوصل على طول، والوقت ثابت.",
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
          "how": "شريط، وDisk، وRAM. من المثال هتفتكر الطريقة والوقت.",
          "cues": [
            "Tape",
            "Disk",
            "Main memory"
          ],
          "answer": "Sequential: a specific linear sequence; highly variable time.\nDirect: jump to the general vicinity, then search; variable time.\nRandom: a unique address for each location; constant time."
        },
        {
          "label": "Associative access",
          "titleAr": "ندور بالمحتوى مش بعنوان ثابت",
          "how": "مش بتسأل هو فين، بتسأل مين فيه الحتة دي؟",
          "cues": [
            "Associative access"
          ],
          "answer": "A word is retrieved based on a portion of its contents rather than its address."
        },
        {
          "label": "Access time, cycle time and transfer rate",
          "titleAr": "وقت الوصول، دورة الذاكرة، ومعدل النقل",
          "how": "الأول لحد ما القيمة توصل. والتاني لحد ما تقدر تطلب تاني. والتالت سرعة مش مدة.",
          "cues": [
            "First data",
            "Next access",
            "Data per second"
          ],
          "answer": "Access time: from the request until the data are stored or available.\nCycle time: access time plus the time needed before a second access.\nTransfer rate: the rate at which data move into or out of memory."
        },
        {
          "label": "Location and physical characteristics",
          "titleAr": "مكان التخزين وطبيعته",
          "how": "جوّه ولا برّه؟ وبيتمسح من غير كهربا ولا لأ؟",
          "cues": [
            "Internal or external",
            "Volatile or not"
          ],
          "answer": "Internal: registers, cache and main memory.\nExternal: disk and tape.\nVolatile: loses its contents without power.\nNonvolatile: keeps them."
        }
      ],
      "examFocus": "السؤال بييجي بكلمة differences أو distinguish. اكتب لكل نوع طريقة الوصول والوقت، ومعاهم مثال.",
      "examTip": "tape يعني Sequential، وdisk يعني Direct، وmain memory يعني Random.",
      "walk": {
        "ref": "c4-pr-1",
        "cue": "",
        "reason": "قال per unit time، يعني كمية على زمن، فالإجابة Transfer Rate. الـAccess Time والـCycle Time الاتنين مدة.",
        "contrast": "Which measure includes the time needed before a second access can begin?",
        "tip": "هنا داخل في الحساب وقت الراحة قبل الطلب الجاي، يبقى Cycle Time.",
        "contrastResult": "Memory cycle time"
      },
      "pastRefs": [
        "mid-2026-q6",
        "final-dec-2025-q4-a-iv"
      ],
      "groups": [
        {
          "title": "Access Methods",
          "titleAr": "طرق الوصول",
          "asks": [
            "c4-dr-1"
          ],
          "also": [
            "final-dec-2025-q4-a-iv"
          ],
          "hint": "لكل طريقة سطرين: بتوصل إزاي، والوقت ثابت ولا بيتغيّر. الفاينل طلب أول اتنين بس.",
          "terms": [
            "Sequential / direct / random access",
            "Associative access"
          ]
        },
        {
          "title": "Performance",
          "titleAr": "بنقيس السرعة إزاي؟",
          "terms": [
            "Access time, cycle time and transfer rate"
          ]
        },
        {
          "title": "Location and Power",
          "titleAr": "المكان والكهربا",
          "terms": [
            "Location and physical characteristics"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q6",
          "why": "direct jump to a general vicinity وبعدها sequential search، ده تعريف الـDirect Access بالحرف، فالجملة صح."
        }
      ]
    },
    {
      "id": "cache-locality",
      "section": "4.1–4.2",
      "title": "Hierarchy, Locality and Cache Reads",
      "enTitle": "Hierarchy, Locality and Cache Reads",
      "titleAr": "مستويات الـMemory وفايدة الـCache",
      "openingQuestion": "إزاي حتة Memory صغيرة تسرّع الجهاز كله؟",
      "intro": "الـMemory السريعة غالية وصغيرة، والكبيرة رخيصة وبطيئة. فبنستخدم الاتنين: Cache صغيرة وسريعة جنب الـCPU، ووراها Main Memory كبيرة.\nوالفكرة بتنجح لأن البرنامج في أي لحظة بيشتغل على حتة صغيرة من الأوامر والـData، مش عليهم كلهم. فلو الحتة دي موجودة في الـCache، معظم الطلبات هتخلص بسرعة. المبدأ ده اسمه **Locality of Reference**.",
      "bridge": "عرفنا إن فيه أنواع سريعة وأنواع بطيئة. هنا هنشوف ليه بنستخدمهم مع بعض بدل ما نختار نوع واحد.",
      "subheading": "How it works",
      "subheadingAr": "الـCPU طلب قيمة، إيه اللي بيحصل؟",
      "idea": "بنبص في الـCache الأول. لقيناها؟ ده **Hit**، وناخدها على طول. مش موجودة؟ ده **Miss**، فنجيب الـBlock كله من الـMain Memory ونحطه في الـCache، وندّي الـCPU القيمة اللي طلبها. ولما يطلب اللي جنبها بعد كده هيلاقيها.",
      "termTitle": "Hierarchy, Locality and Cache Reads in detail",
      "termTitleAr": "مستويات الذاكرة وليه الكاش بينفع بالتفصيل",
      "terms": [
        {
          "term": "The memory hierarchy",
          "titleAr": "السرعة والحجم والسعر",
          "ar": "كل ما تقرّب من الـCPU: أسرع، وأصغر، وأغلى. وكل ما تبعد: أبطأ، وأكبر، وأرخص. والسعر هنا يعني سعر الـBit الواحد، مش سعر الجهاز كله.",
          "en": "Faster access time, greater cost per bit.\nGreater capacity, smaller cost per bit.\nGreater capacity, slower access time.",
          "keys": [
            "greater cost per bit",
            "smaller cost per bit",
            "slower access time"
          ]
        },
        {
          "term": "Temporal and spatial locality",
          "titleAr": "قرب في الوقت وقرب في المكان",
          "ar": "الاتنين معناهم إن الطلب الجاي متوقّع. الفرق: هنطلب نفس المكان تاني، ولا المكان اللي جنبه؟",
          "en": "Temporal: a referenced item is likely to be referenced again soon.\nSpatial: addresses near a referenced address are likely to be referenced soon.",
          "keys": [
            "again soon",
            "near a referenced address"
          ],
          "rows": [
            [
              "Temporal locality",
              "نفس المكان تاني",
              "الحاجة اللي استخدمتها دلوقتي هتستخدمها تاني قريب. زي أمر جوّه Loop بيتنفّذ 100 مرة.",
              "An item referenced now is likely to be referenced again soon.\nExample: an instruction in a loop."
            ],
            [
              "Spatial locality",
              "المكان اللي جنبه",
              "لو استخدمت عنوان، غالبًا هتستخدم اللي جنبه بعده. زي ما بتمشي على Array عنصر عنصر.",
              "Addresses near a referenced address are likely to be referenced soon.\nExample: the elements of an array."
            ]
          ]
        },
        {
          "term": "A cache hit and a miss",
          "titleAr": "لقيناها ولا لأ؟",
          "ar": "كل مكان في الـCache معاه **Tag** بيقول النسخة دي بتاعة مين، ومعاه **Valid Bit** بيقول فيه Data حقيقية ولا فاضي. عشان نقول Hit لازم الـTag يطابق والـValid Bit يبقى بواحد. غير كده Miss.\nونسبة الطلبات اللي طلعت Hit اسمها **Hit Ratio**. كل ما تزيد، متوسط الوقت بيقل.",
          "en": "Hit: the requested word is in the cache. The line is valid and its tag matches.\nMiss: the block is read from main memory into the cache, then the word is delivered to the processor.",
          "keys": [
            "its tag matches",
            "read from main memory into the cache"
          ]
        },
        {
          "term": "Words and blocks",
          "titleAr": "مين بينقل Word ومين بينقل Block؟",
          "ar": "الـCPU بيطلب Word واحدة من الـCache. لكن الـCache لما بتجيب من الـMain Memory بتجيب Block كامل، يعني كذا Word جنب بعض. وده استغلال للـSpatial Locality.",
          "en": "Word transfer: between the CPU and the cache.\nBlock transfer: between the cache and main memory.",
          "keys": [
            "between the CPU and the cache",
            "between the cache and main memory"
          ]
        }
      ],
      "takeaway": "قرب في الوقت يعني Temporal، وقرب في المكان يعني Spatial. والـCache بتستفيد من الاتنين.",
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
          "how": "قريب من الـCPU: أسرع وأصغر وأغلى. والبعيد عكسه.",
          "cues": [
            "Speed",
            "Cost per bit",
            "Capacity"
          ],
          "answer": "Faster access time, greater cost per bit. Greater capacity, smaller cost per bit. Greater capacity, slower access time."
        },
        {
          "label": "Temporal and spatial locality",
          "titleAr": "نفس القيمة قريب، ولا قيم جنب بعض؟",
          "how": "Loop وArray. الأولى نفس المكان، والتانية المكان اللي جنبه.",
          "cues": [
            "Same item",
            "Nearby address"
          ],
          "answer": "Temporal: a referenced item is likely to be referenced again soon.\nSpatial: nearby addresses are likely to be referenced soon."
        },
        {
          "label": "A cache hit and a miss",
          "titleAr": "لقينا نسخة صالحة ولا محتاجين بلوك؟",
          "how": "الـTag مطابق والـValid بواحد يبقى Hit. غير كده هات الـBlock.",
          "cues": [
            "Valid",
            "Tag",
            "Block"
          ],
          "answer": "Hit: the line is valid and the tag matches.\nMiss: read the block into the cache, then deliver the word."
        },
        {
          "label": "Words and blocks",
          "titleAr": "النقلة من المعالج غير ملء الكاش",
          "how": "الـCPU ياخد Word، والـCache تاخد Block.",
          "cues": [
            "Words and blocks"
          ],
          "answer": "The CPU and the cache exchange words; the cache and main memory exchange blocks."
        }
      ],
      "examFocus": "فيه تلات أسئلة في الشيت على الجزء ده. فرّق بينهم: relationship يعني السرعة والحجم والسعر، وsupport يعني الفايدة، وdistinguish يعني مقارنة.",
      "examTip": "nearby addresses يعني Spatial. وreferenced again يعني Temporal.",
      "walk": {
        "ref": "c4-pr-2",
        "cue": "",
        "reason": "adjacent يعني عناصر جنب بعض في العنوان، فالإجابة Spatial.",
        "contrast": "Executing the same loop instruction many times exploits which locality?",
        "tip": "هنا نفس الأمر بيتكرر، يعني القرب في الوقت مش في المكان.",
        "contrastResult": "Temporal locality"
      },
      "leadFigure": "4.5",
      "pastRefs": [
        "final-dec-2025-q1-11"
      ],
      "groups": [
        {
          "title": "The Memory Hierarchy",
          "titleAr": "مستويات الـMemory",
          "asks": [
            "c4-dr-2"
          ],
          "hint": "تلات سطور: الأسرع أغلى، والأكبر أرخص، والأكبر أبطأ.",
          "terms": [
            "The memory hierarchy"
          ]
        },
        {
          "title": "Two Kinds of Locality",
          "titleAr": "نوعين من القرب",
          "asks": [
            "c4-dr-8"
          ],
          "hint": "سطر لكل نوع، ومعاه مثال: Loop للـTemporal، وArray للـSpatial.",
          "terms": [
            "Temporal and spatial locality"
          ]
        },
        {
          "title": "How Locality Supports Several Levels",
          "titleAr": "الـLocality بتفيد المستويات إزاي؟",
          "asks": [
            "c4-dr-3"
          ],
          "hint": "جملتين: بنحط إيه في المستوى السريع، والنتيجة إيه.",
          "rows": [
            [
              "The small fast level",
              "اللي شغّالين عليه دلوقتي",
              "بنحط فيه اللي استخدمناه قريب واللي جنبه. فمعظم الطلبات الجاية هنلاقيها فيه.",
              "Keep recently used items and nearby blocks here, so most accesses are satisfied by the fast level."
            ],
            [
              "The large slow level",
              "كل الباقي",
              "فيه الـData كلها، وبنروحله بس لو المطلوب مش في السريع. فبُطؤه مش بيأثر كتير.",
              "Most of the capacity stays here, and it is accessed less frequently."
            ]
          ]
        },
        {
          "title": "Reading Through the Cache",
          "titleAr": "القراية من الـCache",
          "terms": [
            "A cache hit and a miss",
            "Words and blocks"
          ]
        }
      ],
      "exam": [
        {
          "id": "final-dec-2025-q1-11",
          "why": "السؤال عن النقل بين الـCache والـMain Memory، وده بيبقى Block. لو قال بين الـCPU والـCache كانت هتبقى Word."
        }
      ]
    },
    {
      "id": "cache-mapping",
      "section": "4.3",
      "title": "Mapping and Address Fields",
      "enTitle": "Mapping and Address Fields",
      "titleAr": "أماكن الـBlocks وتقسيم العنوان",
      "openingQuestion": "الـBlock الجديد يتحط في أنهي مكان في الـCache؟",
      "intro": "الـMain Memory متقسّمة **Blocks**، والـCache متقسّمة **Lines**، وكل Line بتشيل Block واحد. والـBlocks أكتر من الـLines بكتير، فلازم قاعدة تقول كل Block مسموحله يقعد فين.\nعندنا تلات قواعد. الـDirect: كل Block ليه Line واحدة بس. والـAssociative: أي Block يقعد في أي Line. والـSet-associative: كل Block ليه Set محددة، ويقعد في أي Line جوّاها.",
      "bridge": "عرفنا إن الـMiss بيجيب Block من الـMain Memory. هنا هنشوف الـBlock ده يتحط فين، ونلاقيه إزاي بعد كده.",
      "subheading": "How it works",
      "subheadingAr": "نفس الـBlock بالتلات طرق",
      "idea": "عندك Cache فيها 64 Line، وعايز تحط Block رقم 963.\n**Direct**: اقسم 963 على 64 وخد الباقي، هيطلع 3. يبقى مكانه Line 3 بس.\n**Associative**: مفيش حساب. يقعد في أي Line من الـ64.\n**Set-associative** وكل Set فيها 4 Lines: عندنا 16 Set. باقي قسمة 963 على 16 هو 3، يبقى أي Line من الأربعة اللي في Set 3.",
      "termTitle": "Mapping and Address Fields in detail",
      "termTitleAr": "طرق وضع البلوكات وتقسيم العنوان بالتفصيل",
      "terms": [
        {
          "term": "Direct mapping",
          "titleAr": "مكان واحد بس",
          "ar": "كل Block ليه Line واحدة، ورقمها هو باقي قسمة رقم الـBlock على عدد الـLines. سهلة ورخيصة، لأننا بنقارن Tag واحد.\nالعيب: لو اتنين Blocks ليهم نفس الـLine والبرنامج محتاجهم مع بعض، كل واحد هيطرد التاني، حتى لو باقي الـCache فاضي.",
          "en": "Rule: each memory block maps into only one possible cache line.\nAdvantage: simple and inexpensive to implement.\nDisadvantage: blocks that share a line keep replacing each other, so the hit ratio is low.",
          "keys": [
            "only one possible cache line",
            "simple and inexpensive",
            "keep replacing each other"
          ]
        },
        {
          "term": "Fully associative mapping",
          "titleAr": "أي مكان",
          "ar": "الـBlock يقعد في أي Line، فمفيش خناقة على مكان معين. وهنا محدش بيطرد التاني إلا لو الـCache كلها مليانة.\nالعيب: عشان نلاقيه لازم نقارن الـTag بكل الـLines في نفس اللحظة، وده محتاج دواير كتير وغالية.",
          "en": "Rule: a memory block can be loaded into any line of the cache.\nAdvantage: flexible placement, so fewer conflicts.\nDisadvantage: complex circuitry is needed to examine the tags of all lines in parallel.",
          "keys": [
            "any line of the cache",
            "flexible placement",
            "complex circuitry"
          ]
        },
        {
          "term": "Set-associative mapping",
          "titleAr": "Set محددة، وأي Line جوّاها",
          "ar": "دي وسط بين الاتنين. الـCache متقسّمة Sets، ورقم الـSet هو باقي قسمة رقم الـBlock على عدد الـSets. وجوّه الـSet يقعد في أي Line، وبنقارن Tags الـSet دي بس.\nلو قال 4-way يبقى كل Set فيها 4 Lines.",
          "en": "Rule: a block maps into one set and can be loaded into any line of that set.\nAdvantage: a compromise; fewer conflicts than direct mapping and fewer comparisons than associative mapping.\nDisadvantage: more comparisons than direct mapping.",
          "keys": [
            "any line of that set",
            "a compromise",
            "more comparisons"
          ]
        },
        {
          "term": "Address and cache size",
          "titleAr": "أنواع تانية هتقابلك",
          "ar": "الـ**Logical Cache** بتستخدم العنوان الـVirtual قبل ما يتترجم، فبترد أسرع. والـ**Physical Cache** بتستخدم عنوان الـMain Memory نفسه بعد الترجمة.\nولو كبّرنا الـCache الـMisses هتقل، بس الـCache نفسها هتبقى أبطأ شوية. والـ**Victim Cache** حتة صغيرة بتشيل الـBlocks اللي لسه خارجة، لو احتجناها تاني.",
          "en": "Logical cache: stores data using virtual addresses.\nPhysical cache: stores data using main memory physical addresses.\nLarger cache: fewer misses, but slightly slower.\nVictim cache: a small cache that holds recently discarded blocks.",
          "keys": [
            "virtual addresses",
            "physical addresses",
            "slightly slower",
            "recently discarded blocks"
          ]
        }
      ],
      "takeaway": "الـDirect ليه Line واحدة. والـAssociative ينفع في أي Line. والـSet-associative في أي Line جوّه Set واحدة.",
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
          "how": "مكان واحد. سهلة ورخيصة، بس فيها خناقة على المكان.",
          "cues": [
            "One line",
            "Simple",
            "Conflicts"
          ],
          "answer": "Rule: each memory block maps into only one cache line.\nFields: tag, line, word."
        },
        {
          "label": "Fully associative mapping",
          "titleAr": "أي بلوك ينفع في أي خط",
          "how": "أي مكان. مرنة، بس بندوّر في كله.",
          "cues": [
            "Any line",
            "Flexible",
            "Search all tags"
          ],
          "answer": "Rule: a block can be loaded into any line.\nFields: tag, word."
        },
        {
          "label": "Set-associative mapping",
          "titleAr": "نختار مجموعة وبعدين خط جوّاها",
          "how": "Set واحدة وأي Line جوّاها. وسط بين الاتنين.",
          "cues": [
            "One set",
            "Any line in it",
            "Compromise"
          ],
          "answer": "Rule: a block maps into one set and can use any line in it.\nFields: tag, set, word."
        },
        {
          "label": "Address and cache size",
          "titleAr": "العنوان الظاهري والفعلي وحجم الكاش",
          "how": "Virtual قبل الترجمة، وPhysical بعدها. والأكبر أبطأ شوية.",
          "cues": [
            "Logical",
            "Physical",
            "Size"
          ],
          "answer": "A logical cache uses virtual addresses; a physical cache uses physical addresses. A larger cache has fewer misses but is slightly slower."
        }
      ],
      "examFocus": "دي أهم حتة في الفصل: أربع أسئلة في الشيت، وواحد في الميد، وواحد في الفاينل. احفظ لكل طريقة قاعدة وميزة وعيب.",
      "examTip": "لو طلب fields، بص على اللي في النص: Line ولا Set ولا مفيش.",
      "walk": {
        "ref": "c4-pr-3",
        "cue": "",
        "reason": "في الـDirect بنقسم رقم الـBlock على عدد الـLines وناخد الباقي. باقي قسمة 963 على 64 هو 3، فالإجابة Line 3.",
        "contrast": "Where can block 963 go in a fully associative cache with 64 lines?",
        "tip": "في الـAssociative مفيش مكان محدد، فمش محتاج تحسب حاجة.",
        "contrastResult": "Any line"
      },
      "leadFigure": "4.8",
      "pastRefs": [
        "mid-2026-q13",
        "final-dec-2025-q1-10",
        "final-dec-2025-q3-b"
      ],
      "groups": [
        {
          "title": "Three Mapping Functions",
          "titleAr": "التلات طرق",
          "asks": [
            "c4-dr-4"
          ],
          "also": [
            "mid-2026-q13",
            "final-dec-2025-q3-b"
          ],
          "hint": "لكل طريقة القاعدة في سطر. الميد طلب معاها ميزة أو عيب، والفاينل طلب المميزات والعيوب. يعني لو حافظ التلات سطور دول هتجاوب على التلاتة.",
          "terms": [
            "Direct mapping",
            "Fully associative mapping",
            "Set-associative mapping"
          ]
        },
        {
          "title": "The Address Fields",
          "titleAr": "العنوان بيتقسم لإيه؟",
          "asks": [
            "c4-dr-5",
            "c4-dr-6",
            "c4-dr-7"
          ],
          "hint": "التلات أسئلة إجابتهم واحدة تقريبًا. الـTag والـWord موجودين دايمًا، والفرق في اللي بينهم: Line، أو Set، أو مفيش.",
          "rows": [
            [
              "Direct",
              "تلات حقول",
              "الـBlock ليه Line واحدة، فالعنوان لازم يقول رقمها. وبعدها الـTag يأكد إن اللي قاعد فيها هو المطلوب.",
              "Tag: identifies which memory block is stored in the line.\nLine: identifies one line of the cache.\nWord: identifies a word or byte within the block."
            ],
            [
              "Fully associative",
              "حقلين بس",
              "مفيش مكان محدد، فمفيش حقل للمكان. الـTag لوحده هو اللي بيدلّك على الـBlock.",
              "Tag: uniquely identifies a block of main memory.\nWord: identifies a word or byte within the block."
            ],
            [
              "Set-associative",
              "تلات حقول",
              "العنوان بيقول رقم الـSet، وجوّاها بندوّر بالـTag على الـBlock.",
              "Tag: identifies which memory block is stored in the set.\nSet: identifies one set of the cache.\nWord: identifies a word or byte within the block."
            ]
          ]
        },
        {
          "title": "Cache Addresses and Size",
          "titleAr": "العنوان وحجم الـCache",
          "terms": [
            "Address and cache size"
          ]
        }
      ],
      "exam": [
        {
          "id": "final-dec-2025-q1-10",
          "why": "الـCache متقسّمة Lines. الـBlocks دي تقسيم الـMain Memory، والاتنين نفس الحجم، بس السؤال عن الـCache."
        }
      ]
    },
    {
      "id": "cache-policies",
      "section": "4.3",
      "title": "Replacement, Writes and Cache Levels",
      "enTitle": "Replacement, Writes and Cache Levels",
      "titleAr": "الاستبدال والكتابة وعدد الـCaches",
      "openingQuestion": "لو الـCache اتملت، مين يخرج؟",
      "intro": "لما نجيب Block جديد والمكان مليان، لازم واحد قديم يخرج. في الـDirect مفيش اختيار، لأن الـBlock ليه Line واحدة. لكن في الـAssociative والـSet-associative فيه كذا مرشّح، والـ**Replacement Algorithm** هو اللي بيختار.\nوفيه مشكلة تانية: لو الـCPU غيّر قيمة في الـCache، النسخة اللي في الـMain Memory بقت قديمة. نحدّثها إمتى؟ ده اسمه **Write Policy**.",
      "bridge": "عرفنا الـBlock مسموحله يقعد فين. طب لو الأماكن دي كلها مليانة؟ وطب لو غيّرنا قيمة وهي في الـCache؟",
      "subheading": "How it works",
      "subheadingAr": "نفس الـBlocks، وكل طريقة هتطلّع واحد",
      "idea": "عندك تلات Blocks في الـSet:\nA دخل الأول، واستخدمناه 5 مرات، وآخر مرة كانت دلوقتي.\nB دخل التاني، واستخدمناه 6 مرات، وآخر مرة كانت من زمان.\nC دخل الآخر، واستخدمناه مرتين، وآخر مرة كانت من شوية.\nالـ**LRU** هيطلّع B لأن آخر استخدام ليه هو الأبعد. والـ**FIFO** هيطلّع A لأنه أول واحد دخل. والـ**LFU** هيطلّع C لأنه أقل واحد اتطلب.",
      "termTitle": "Replacement, Writes and Cache Levels in detail",
      "termTitleAr": "اختيار الضحية والكتابة ومستويات الكاش بالتفصيل",
      "terms": [
        {
          "term": "LRU, FIFO, LFU and random",
          "titleAr": "أربع طرق للاختيار",
          "ar": "اربط كل واحدة بالحاجة اللي بتبص عليها: آخر وقت، ولا ترتيب الدخول، ولا عدد المرات، ولا ولا حاجة.",
          "en": "LRU: longest in the cache with no reference.\nFIFO: longest in the cache.\nLFU: fewest references.\nRandom: any candidate line.",
          "keys": [
            "no reference",
            "longest in the cache.",
            "fewest references",
            "any candidate line"
          ],
          "rows": [
            [
              "LRU — least recently used",
              "الأبعد استخدامًا",
              "يخرج اللي بقاله أطول وقت محدش طلبه. ده غالبًا أحسنهم، لأن اللي استخدمناه قريب هنحتاجه تاني.",
              "Replace the block that has been in the cache longest with no reference to it."
            ],
            [
              "FIFO — first in, first out",
              "الأقدم دخولًا",
              "أول واحد دخل هو أول واحد يخرج، حتى لو لسه بنستخدمه.",
              "Replace the block that has been in the cache longest."
            ],
            [
              "LFU — least frequently used",
              "الأقل عددًا",
              "يخرج اللي اتطلب أقل عدد مرات. وده محتاج عدّاد لكل Line.",
              "Replace the block that has experienced the fewest references."
            ],
            [
              "Random",
              "أي واحد",
              "يختار أي Line من المرشحين من غير ما يبص على الاستخدام. وأداؤه أقل بحاجة بسيطة.",
              "Pick a line at random from among the candidate lines."
            ]
          ]
        },
        {
          "term": "Write-through and write-back",
          "titleAr": "دلوقتي ولا بعدين؟",
          "ar": "الاتنين بيحلّوا مشكلة إن النسختين مش زي بعض. الفرق في الوقت اللي بنكتب فيه في الـMain Memory.",
          "en": "Write-through: write to main memory as well as to the cache.\nWrite-back: update only the cache, set the dirty bit, and write the block back when it is replaced.",
          "keys": [
            "as well as to the cache",
            "dirty bit"
          ],
          "rows": [
            [
              "Write-through",
              "في المكانين فورًا",
              "كل كتابة بتروح للـCache وللـMain Memory مع بعض. فالـMain Memory دايمًا مظبوطة، بس الـBus بيتزحم بكتابة كتير.",
              "Rule: all writes go to main memory as well as to the cache.\nAdvantage: main memory is always valid.\nDisadvantage: substantial memory traffic."
            ],
            [
              "Write-back",
              "في الـCache بس، وبعدين الباقي",
              "بنكتب في الـCache ونعلّم الـLine بالـ**Dirty Bit**. ولما الـBlock ييجي يخرج، لو عليه العلامة دي نكتبه في الـMain Memory. الكتابة أقل، بس الـMain Memory ممكن يبقى فيها قيمة قديمة.",
              "Rule: update only the cache and set the dirty bit; write the block back when it is replaced.\nAdvantage: minimizes memory writes.\nDisadvantage: portions of main memory are invalid."
            ]
          ]
        },
        {
          "term": "Line size and number of caches",
          "titleAr": "حجم الـLine، وكام Cache",
          "ar": "لو كبّرنا الـLine بنجيب جيران أكتر مع كل Miss، وده كويس. بس لو كبرت زيادة، عدد الـLines بيقل وبنجيب حاجات مش هنستخدمها.\nوبنعمل كذا مستوى: **L1** صغيرة وسريعة، و**L2** أكبر وأبطأ شوية. لو المطلوب مش في الأولى ندوّر في التانية قبل ما نروح للـMain Memory.\nوالـ**Unified** فيها الأوامر والـData مع بعض. والـ**Split** بتفصلهم عشان ميعطلوش بعض.",
          "en": "Larger line: the hit ratio increases at first, then decreases.\nMultilevel: L1 is smaller and faster; L2 is larger and slower.\nUnified: one cache for both instructions and data.\nSplit: one cache for instructions and one for data.",
          "keys": [
            "increases at first, then decreases",
            "smaller and faster",
            "both instructions and data",
            "one for data"
          ]
        }
      ],
      "takeaway": "LRU بيبص على الوقت، وLFU على العدد، وFIFO على ترتيب الدخول. وWrite-back بيستنى لحد ما الـBlock يخرج.",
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
          "how": "وقت، ودخول، وعدد، وحظ.",
          "cues": [
            "Last use",
            "Arrival",
            "Count",
            "Chance"
          ],
          "answer": "LRU: longest in the cache with no reference.\nFIFO: longest in the cache.\nLFU: fewest references.\nRandom: any candidate line."
        },
        {
          "label": "Write-through and write-back",
          "titleAr": "نكتب في النسختين فورًا ولا نأجّل؟",
          "how": "Through يعني بتعدّي للـMain Memory على طول. Back يعني بترجعلها بعدين.",
          "cues": [
            "Both now",
            "Dirty bit, later"
          ],
          "answer": "Write-through: write to main memory as well as to the cache.\nWrite-back: update only the cache, set the dirty bit, and write the block back when it is replaced."
        },
        {
          "label": "Line size and number of caches",
          "titleAr": "بلوك أكبر ومستوى تاني مش دايمًا أحسن",
          "how": "Line أكبر بتفيد لحد معين. ومستويات أكتر بتقلّل المشاوير للـMain Memory.",
          "cues": [
            "Line size",
            "L1 and L2",
            "Unified or split"
          ],
          "answer": "A larger line raises the hit ratio at first, then lowers it. L1 is small and fast; L2 is larger. A split cache separates instructions from data."
        }
      ],
      "examFocus": "الجزء ده مش في الشيت، بس جه اختيار في الفاينل. اعرف الكلمة اللي بتميّز كل واحد.",
      "examTip": "fewest references يعني LFU. وlongest with no reference يعني LRU. وdirty يعني Write-back.",
      "walk": {
        "ref": "c4-pr-4",
        "cue": "",
        "reason": "postpones يعني بيأجّل الكتابة، وdirty علامة إن النسخة اتغيّرت. الاتنين مع بعض يعني Write-back.",
        "contrast": "Which policy keeps main memory always valid?",
        "tip": "always valid يعني بنكتب في الـMain Memory كل مرة من غير تأجيل.",
        "contrastResult": "Write-through"
      },
      "pastRefs": [
        "final-dec-2025-q1-14"
      ],
      "groups": [
        {
          "title": "Replacement Algorithms",
          "titleAr": "مين يخرج؟",
          "terms": [
            "LRU, FIFO, LFU and random"
          ]
        },
        {
          "title": "Write Policy",
          "titleAr": "نكتب في الـMain Memory إمتى؟",
          "terms": [
            "Write-through and write-back"
          ]
        },
        {
          "title": "Line Size and Number of Caches",
          "titleAr": "الحجم والعدد",
          "terms": [
            "Line size and number of caches"
          ]
        }
      ],
      "exam": [
        {
          "id": "final-dec-2025-q1-14",
          "why": "fewest references يعني أقل عدد مرات، وده LFU. لو كان بيتكلم عن أبعد وقت كانت هتبقى LRU."
        }
      ]
    },
    {
      "id": "cache-workshop",
      "section": "4.3",
      "title": "Worked Cache Problems",
      "enTitle": "Worked Cache Problems",
      "titleAr": "مسائل السلايدات والفاينل",
      "openingQuestion": "أبدأ مسألة الـCache منين؟",
      "intro": "كل مسائل الـCache هنا بتتحل بنفس الخطوات. ابدأ دايمًا بحجم الـBlock، ومتبدأش بالـTag لأنه آخر حاجة بتطلع.\nحجم الـBlock بيديك الـ**Offset**. وعدد الـLines أو الـSets بيديك الـ**Index**. واللي يفضل من العنوان هو الـ**Tag**.",
      "bridge": "عرفنا كل حقل في العنوان بيعمل إيه. هنا هنحسب كل حقل فيه كام Bit، وده اللي جه في الفاينل.",
      "subheading": "How it works",
      "subheadingAr": "الخطوات بالترتيب",
      "idea": "1. طول العنوان: كام Bit تكفي كل أماكن الـMain Memory؟\n2. الـOffset: كام Bit تكفي الأماكن اللي جوّه الـBlock؟\n3. الـIndex: في الـDirect كام Bit تكفي الـLines؟ وفي الـSet-associative كام Bit تكفي الـSets؟ وفي الـAssociative صفر.\n4. الـTag: اطرح الـIndex والـOffset من طول العنوان.",
      "termTitle": "Worked Cache Problems in detail",
      "termTitleAr": "مسائل الكاش من السلايدات والفاينل بالتفصيل",
      "terms": [
        {
          "term": "Address-field recipe",
          "titleAr": "القوانين",
          "ar": "عشان تعرف كام Bit تكفي عدد معين، شوف 2 أس كام بتساويه. مثلًا 64 Line محتاجة 6 bits، لأن 2 أس 6 بـ64.\nوخد بالك: طول العنوان بييجي من حجم الـMain Memory، مش من حجم الـCache.",
          "en": "Offset bits = log₂(block size).\nIndex bits = log₂(lines) for direct, log₂(sets) for set-associative, 0 for fully associative.\nTag bits = address bits − index bits − offset bits.",
          "keys": [
            "log₂(block size)",
            "log₂(lines)",
            "log₂(sets)",
            "address bits − index bits − offset bits"
          ]
        }
      ],
      "takeaway": "Block، وبعده Offset، وبعده Index، والـTag هو الباقي. وفي الآخر اجمع التلاتة: لازم يطلعوا طول العنوان.",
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
          "how": "Block للـOffset، وLines أو Sets للـIndex، والباقي للـTag.",
          "cues": [
            "Block → offset",
            "Lines or sets → index",
            "The rest → tag"
          ],
          "answer": "Offset: log₂(block size).\nIndex: log₂(lines) for direct, or log₂(sets) for set-associative.\nTag: address bits − index bits − offset bits."
        }
      ],
      "examFocus": "المسألة دي جت في الفاينل بتلات مطلوبات ورا بعض، وكل إجابة بتستخدمها في اللي بعدها. فلو غلطت في حجم الـBlock الباقي كله هيغلط.",
      "examTip": "اجمع Tag وIndex وOffset. لو المجموع مش طول العنوان، يبقى فيه غلطة.",
      "walk": {
        "ref": "c4-pr-5",
        "cue": "",
        "reason": "الـIndex شغله يختار مكان، وهنا أي مكان مسموح، فمش محتاجينه: صفر bits.",
        "contrast": "How many index bits does a direct-mapped cache with 64 lines use?",
        "tip": "هنا لازم نختار Line من 64، و2 أس 6 بـ64.",
        "contrastResult": "6 bits"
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
      ],
      "groups": [
        {
          "title": "The Formulas",
          "titleAr": "اللي هتستخدمه في كل مسألة",
          "terms": [
            "Address-field recipe"
          ]
        }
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
      "**Sequential** بيعدّي على كله بالترتيب، و**Direct** بينط وبعدها يدوّر، و**Random** بيوصل على طول.\nالوقت ثابت في الـRandom بس.",
      "Only random access takes the same time for every location."
    ],
    [
      "Hierarchy, Locality and Cache Reads",
      "كل ما تقرّب من الـCPU: أسرع وأصغر وأغلى للـBit.\nوالـCache بتنجح لأن البرنامج بيرجع لنفس المكان، وده **Temporal**، أو للي جنبه، وده **Spatial**.",
      "Programs reuse the same items and their neighbours, so a small cache satisfies most requests."
    ],
    [
      "Mapping and Address Fields",
      "**Direct**: كل Block ليه Line واحدة. **Associative**: أي Line. **Set-associative**: أي Line جوّه Set واحدة.\nوالعنوان فيه Tag وWord دايمًا، وبينهم Line أو Set أو ولا حاجة.",
      "Direct: one line. Associative: any line. Set-associative: any line of one set."
    ],
    [
      "Replacement, Writes and Cache Levels",
      "لو المكان مليان: **LRU** يطلّع الأبعد استخدامًا، و**FIFO** الأقدم دخولًا، و**LFU** الأقل عددًا.\nوفي الكتابة: **Write-through** في المكانين فورًا، و**Write-back** لما الـBlock يخرج.",
      "Replacement chooses the block that leaves; the write policy decides when main memory is updated."
    ],
    [
      "Worked Cache Problems",
      "ابدأ بحجم الـBlock وطلّع منه الـ**Offset**. وبعدها الـ**Index** من عدد الـLines أو الـSets. واللي يفضل هو الـ**Tag**.",
      "The block size gives the offset, the lines or sets give the index, and the rest is the tag."
    ]
  ],
  "overview": {
    "title": "A small fast copy next to the CPU",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "الـCPU سريع جدًا، والـMain Memory أبطأ منه بكتير. ولو عملنا كل الـMemory من النوع السريع هتبقى غالية أوي. الحل حتة صغيرة وسريعة جنب الـCPU اسمها **Cache**، بنحط فيها نسخة من الحاجات اللي بنستخدمها دلوقتي.",
      "الفصل كله بيجاوب على تلات أسئلة: النسخة دي تتحط فين؟ ونلاقيها إزاي؟ ولو الـCache اتملت، مين يخرج؟ وفي الآخر مسائل تقسيم العنوان، ودي جت في الفاينل."
    ],
    "english": "A small fast cache keeps copies of the parts of main memory that are in use now."
  },
  "problemsId": "cache-workshop",
  "figures": {
    "4.5": {
      "number": "4.5",
      "title": "Cache read operation"
    },
    "4.8": {
      "number": "4.8",
      "title": "Block placement by mapping"
    }
  },
  "videoCoverage": {
    "note": "الفيديوهات بتشرح مستويات الـMemory والـMapping والـReplacement والـWrite Policy. مسألة سلايد 21 ومسألة الفاينل محلولين هنا، وكمان راجع الـLine Size والـSplit Cache من الشرح.",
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
  "scopeNote": "الجزء 5.1 بس. الـError Correction والـDDR وتفاصيل الـFlash اللي بعده مش معانا. الشيت عليه 8 أسئلة، وكلهم نظري.",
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
      "titleAr": "خلية الـMemory ومعنى RAM",
      "openingQuestion": "الـBit الواحدة بتتخزّن إزاي؟",
      "intro": "أصغر حتة في الـMemory اسمها **Memory Cell**، وكل Cell بتشيل Bit واحدة. وعشان تنفع، لازم يبقى ليها حالتين مختلفتين: واحدة نعتبرها 0 وواحدة نعتبرها 1.\nولازم نقدر نعمل معاها حاجتين: نحط فيها القيمة، ونقراها منها بعد كده. وده بالظبط أول سؤال في الشيت.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "بنكلّم الـCell إزاي؟",
      "idea": "كل Cell طالع منها تلات أطراف. الـ**Select** بيقولها إنتي المطلوبة. والـ**Control** بيقولها قراية ولا كتابة. والطرف التالت بتعدّي منه القيمة نفسها: داخلة في الكتابة، وخارجة في القراية.",
      "termTitle": "Semiconductor Cells and RAM in detail",
      "termTitleAr": "خلايا الذاكرة ومعنى RAM بالتفصيل",
      "terms": [
        {
          "term": "Select, control, sense/write",
          "titleAr": "التلات أطراف",
          "ar": "الـSelect بيختار الـCell، والـControl بيحدد العملية، والطرف التالت بينقل الـBit. ولو الـSelect مش شغّال، الـCell مش هترد على حد.",
          "en": "Select: selects the cell for a read or write operation.\nControl: indicates read or write.\nData in / sense: sets the state on a write, or outputs the state on a read.",
          "keys": [
            "selects the cell",
            "read or write",
            "outputs the state"
          ]
        },
        {
          "term": "Two meanings of random-access memory",
          "titleAr": "اسم واحد وحاجتين",
          "ar": "كلمة Random Access بتتقال على طريقة الوصول. وكلمة RAM بتتقال على نوع Memory معين. الدكتور عايز المعنيين مع بعض.",
          "en": "Access method: any location can be accessed directly by its address, in the same time.\nType of memory: a volatile memory that can be read and written easily and rapidly.",
          "keys": [
            "directly by its address",
            "read and written easily and rapidly"
          ],
          "rows": [
            [
              "An access method",
              "طريقة وصول",
              "أي مكان بتوصله بعنوانه على طول، والوقت واحد. وبالمعنى ده حتى الـROM تعتبر Random Access.",
              "Any location can be accessed directly by its address, in the same time. All semiconductor memories are random access in this sense."
            ],
            [
              "A type of memory",
              "نوع Memory",
              "الـMemory اللي بنقرا منها ونكتب فيها بسهولة وبسرعة، وبتتمسح لما الكهربا تفصل. ده اللي الناس بتقصده لما تقول RAM.",
              "A read-write memory: data can be read and written easily and rapidly. Traditional RAM is volatile."
            ]
          ]
        }
      ],
      "takeaway": "الـCell ليها حالتين، ونكتب فيها، ونقراها. وكلمة RAM ليها معنيين: طريقة وصول، ونوع بنقرا منه ونكتب فيه.",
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
          "how": "اختار الـCell، وحدد العملية، وانقل الـBit.",
          "cues": [
            "Select",
            "Control",
            "Data in / sense"
          ],
          "answer": "Select: selects the cell.\nControl: indicates read or write.\nData in / sense: sets the state on a write, or outputs it on a read."
        },
        {
          "label": "Two meanings of random-access memory",
          "titleAr": "اسم لطريقة الوصول واسم لفئة ذاكرة",
          "how": "مرة طريقة وصول، ومرة نوع Memory.",
          "cues": [
            "Access method",
            "Type of memory"
          ],
          "answer": "Access method: any location is accessed directly by its address, in the same time.\nType of memory: a volatile memory that is read and written easily and rapidly."
        }
      ],
      "examFocus": "السؤالين اللي هنا مباشرين من الكتاب. اكتب النقط على طول من غير شرح زيادة.",
      "examTip": "key properties يعني تلات نقط، وtwo interpretations يعني معنيين.",
      "walk": {
        "ref": "c5-pr-1",
        "cue": "",
        "reason": "لأ، لأن الـROM كمان بنوصلها بالعنوان على طول، ومع كده مش بنكتب فيها.",
        "contrast": "Is traditional RAM volatile?",
        "tip": "هنا بيسأل عن نوع الـMemory نفسه، والـRAM العادية بتتمسح من غير كهربا.",
        "contrastResult": "Yes, data are lost when power is interrupted."
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "Properties of a Memory Cell",
          "titleAr": "التلات شروط",
          "asks": [
            "c5-dr-1"
          ],
          "hint": "تلات نقط بس: حالتين، ونكتب فيها، ونقراها.",
          "rows": [
            [
              "Two stable states",
              "حالتين ثابتتين",
              "حالة بتمثّل 1 وحالة بتمثّل 0، وبتفضل على اللي حطيناها عليه.",
              "It exhibits two stable (or semistable) states, which represent binary 1 and 0."
            ],
            [
              "Can be written",
              "نقدر نكتب فيها",
              "إحنا اللي بنحدد الحالة. وكلمة at least once موجودة لأن فيه أنواع بتتكتب مرة واحدة بس.",
              "It can be written into (at least once) to set the state."
            ],
            [
              "Can be read",
              "نقدر نقراها",
              "نعرف هي على أنهي حالة، ونطلّع الـBit.",
              "It can be read to sense the state."
            ]
          ]
        },
        {
          "title": "The Cell Terminals",
          "titleAr": "بتتوصّل إزاي؟",
          "terms": [
            "Select, control, sense/write"
          ]
        },
        {
          "title": "Two Interpretations of Random Access",
          "titleAr": "معنيين لنفس الكلمة",
          "asks": [
            "c5-dr-2"
          ],
          "hint": "سطر لكل معنى: الأول طريقة وصول، والتاني نوع Memory.",
          "terms": [
            "Two meanings of random-access memory"
          ]
        }
      ]
    },
    {
      "id": "ram-types",
      "section": "5.1",
      "title": "DRAM and SRAM",
      "enTitle": "DRAM and SRAM",
      "titleAr": "الفرق بين الـDRAM والـSRAM",
      "openingQuestion": "ليه الـMain Memory نوع، والـCache نوع تاني؟",
      "intro": "الـ**DRAM** بتخزّن الـBit كشحنة في Capacitor صغير. فيه شحنة يبقى 1، ومفيش يبقى 0. المشكلة إن الشحنة بتسرّب لوحدها، فلازم نجددها كل شوية، وده اسمه **Refresh**.\nالـ**SRAM** بتخزّن الـBit في دايرة اسمها Flip-flop، بتفضل ثابتة على حالتها طول ما الكهربا موجودة. فمش محتاجة Refresh.",
      "bridge": "عرفنا إن الـCell محتاجة حالتين. فيه طريقتين نعمل بيهم الحالتين دول، ومن هنا جم الـDRAM والـSRAM.",
      "subheading": "How it works",
      "subheadingAr": "وباقي الفروق كلها جاية من هنا",
      "idea": "خلية الـDRAM بسيطة وصغيرة، فبنحط منها كتير في نفس المساحة وتطلع رخيصة. وخلية الـSRAM فيها دواير أكتر، فهي أكبر وأغلى، بس أسرع. عشان كده الـDRAM للـMain Memory، والـSRAM للـCache.",
      "termTitle": "DRAM and SRAM in detail",
      "termTitleAr": "الذاكرة الديناميكية والثابتة بالتفصيل",
      "terms": [
        {
          "term": "Dynamic RAM",
          "titleAr": "شحنة محتاجة تجديد",
          "ar": "الـBit عبارة عن شحنة في Capacitor. الشحنة بتسرّب حتى والكهربا شغّالة، فلازم Refresh كل فترة. وكمان لما بنقراها بتفضى، فبنرجّعها تاني.",
          "en": "Stores data as charge on capacitors. Capacitors tend to discharge, so periodic refreshing is required.",
          "keys": [
            "charge on capacitors",
            "periodic refreshing"
          ]
        },
        {
          "term": "Static RAM",
          "titleAr": "دايرة ثابتة",
          "ar": "الـBit متخزّنة في Flip-flop، يعني دايرة ليها حالتين ثابتتين. بتفضل زي ما هي طول ما فيه كهربا ومن غير Refresh. وأول ما الكهربا تفصل بتتمسح، زيها زي الـDRAM.",
          "en": "Stores binary values using flip-flops. It holds its data as long as power is supplied, and no refresh is needed.",
          "keys": [
            "flip-flops",
            "no refresh is needed"
          ]
        },
        {
          "term": "Analog storage vs. digital state",
          "titleAr": "كمية شحنة، ولا حالتين بس؟",
          "ar": "شحنة الـCapacitor ممكن تبقى أي كمية، مش لازم مليانة أو فاضية. فبنقارنها بحد معين: أعلى منه يبقى 1، وأقل منه يبقى 0. عشان كده الـDRAM تعتبر **Analog**.\nلكن الـFlip-flop عنده حالتين بس ومفيش حاجة بينهم، فالـSRAM تعتبر **Digital**.",
          "en": "DRAM: essentially analog. The capacitor can store any charge value within a range; a threshold determines whether it is 1 or 0.\nSRAM: digital. It uses flip-flops, the same logic elements used in the processor.",
          "keys": [
            "any charge value within a range",
            "threshold",
            "flip-flops"
          ]
        }
      ],
      "takeaway": "الـDRAM أرخص وسعتها أكبر ومحتاجة Refresh. والـSRAM أسرع وأغلى. والاتنين بيتمسحوا من غير كهربا.",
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
          "how": "شحنة بتسرّب، فمحتاجة Refresh. صغيرة ورخيصة، فبنعمل منها الـMain Memory.",
          "cues": [
            "Capacitor",
            "Refresh",
            "Main memory"
          ],
          "answer": "Stores data as charge on capacitors. It needs refreshing, is dense and less expensive, and is used for main memory."
        },
        {
          "label": "Static RAM",
          "titleAr": "دائرة مستقرة في واحدة من حالتين",
          "how": "Flip-flop ثابت. سريعة وغالية، فبنعمل منها الـCache.",
          "cues": [
            "Flip-flop",
            "No refresh",
            "Cache"
          ],
          "answer": "Stores data in flip-flops. It needs no refresh, is faster and more expensive, and is used for cache."
        },
        {
          "label": "Analog storage vs. digital state",
          "titleAr": "فرق فيزيائي مش اختلاف في نوع البيانات",
          "how": "كمية الشحنة ممكن تبقى أي حاجة. لكن الـFlip-flop حالتين بس.",
          "cues": [
            "Any charge value",
            "Two states"
          ],
          "answer": "DRAM: the capacitor can store any charge value within a range, and a threshold decides 1 or 0.\nSRAM: a flip-flop has two stable states."
        }
      ],
      "examFocus": "لو السؤال فيه speed وsize وcost، اكتب التلاتة بالترتيب لكل نوع. ولو فيه application، اكتب الاستخدام بس.",
      "examTip": "capacitor وrefresh يعني DRAM. وflip-flop وcache يعني SRAM.",
      "walk": {
        "ref": "c5-pr-2",
        "cue": "",
        "reason": "powered يعني الكهربا شغّالة، والـSRAM ساعتها بتفضل ثابتة من غير Refresh.",
        "contrast": "What happens to the data in SRAM when power is removed?",
        "tip": "كلمة Static معناها مش محتاجة Refresh، مش معناها إنها بتحفظ من غير كهربا.",
        "contrastResult": "The data are lost; SRAM is volatile."
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "DRAM vs. SRAM",
          "titleAr": "المقارنة كاملة",
          "asks": [
            "c5-dr-3",
            "c5-dr-4"
          ],
          "hint": "سؤالين من نفس الجدول. الأول عايز آخر سطر بس، والتاني عايز السرعة والحجم والسعر.",
          "table": true,
          "terms": [
            "Dynamic RAM",
            "Static RAM"
          ]
        },
        {
          "title": "Analog or Digital",
          "titleAr": "ليه واحدة كده والتانية كده؟",
          "asks": [
            "c5-dr-5"
          ],
          "hint": "سطر لكل نوع. المهم كلمتين: any charge value للـDRAM، وflip-flop للـSRAM.",
          "terms": [
            "Analog storage vs. digital state"
          ]
        }
      ],
      "referenceTable": {
        "title": "DRAM and SRAM",
        "titleAr": "الفرق في جدول",
        "headers": [
          "Property",
          "DRAM",
          "SRAM"
        ],
        "rows": [
          [
            "Storage",
            "Charge on a capacitor",
            "Flip-flop"
          ],
          [
            "Speed",
            "Slower",
            "Faster"
          ],
          [
            "Size",
            "Smaller cell, more dense",
            "Larger cell, less dense"
          ],
          [
            "Cost",
            "Less expensive",
            "More expensive"
          ],
          [
            "Refresh",
            "Required",
            "Not needed"
          ],
          [
            "Volatile",
            "Yes",
            "Yes"
          ],
          [
            "Application",
            "Main memory",
            "Cache memory"
          ]
        ]
      },
      "leadFigure": "5.2"
    },
    {
      "id": "rom",
      "section": "5.1",
      "title": "ROM and Read-mostly Memory",
      "enTitle": "ROM and Read-mostly Memory",
      "titleAr": "أنواع الـROM وطرق المسح",
      "openingQuestion": "أول ما الجهاز يفتح، البرنامج اللي بيشتغل الأول جاي منين؟",
      "intro": "مستحيل ييجي من الـRAM، لأنها لسه فاضية. لازم يبقى متخزّن في Memory بتحتفظ بالـData من غير كهربا، ودي الـ**ROM** وعيلتها.\nوالعيلة دي بتفرق في حاجة واحدة: نقدر نغيّر اللي جوّاها ولا لأ؟ ولو نقدر، بنمسح بإيه، وقد إيه في المرة؟",
      "bridge": "الـDRAM والـSRAM بيتمسحوا لما الكهربا تفصل. هنا الأنواع اللي بتفضل محتفظة باللي فيها.",
      "subheading": "How it works",
      "subheadingAr": "من الأصعب للأسهل في التغيير",
      "idea": "**ROM**: بتتكتب في المصنع، ومش بتتغيّر.\n**PROM**: بتكتبها إنت، بس مرة واحدة.\n**EPROM**: بتمسحها كلها بضوء UV، وتكتبها تاني.\n**Flash**: بتمسح Block كامل بالكهربا.\n**EEPROM**: بتغيّر Byte واحدة بالكهربا.",
      "termTitle": "ROM and Read-mostly Memory in detail",
      "termTitleAr": "الذاكرة الدائمة وطرق مسحها بالتفصيل",
      "terms": [
        {
          "term": "ROM and PROM",
          "titleAr": "كتابة مرة واحدة",
          "ar": "الاتنين بيتكتبوا مرة واحدة وبعدها قراية بس. الفرق: مين بيكتب، وإمتى.",
          "en": "ROM: data are wired into the chip during fabrication.\nPROM: nonvolatile and written into only once, electrically, after fabrication.",
          "keys": [
            "during fabrication",
            "only once"
          ],
          "rows": [
            [
              "ROM",
              "في المصنع",
              "الـData بتتعمل جوّه الـChip وقت التصنيع. كويسة للكميات الكبيرة، بس لو فيه Bit واحدة غلط الكمية كلها بتترمي.",
              "The data are wired into the chip during fabrication and cannot be changed."
            ],
            [
              "PROM",
              "إنت، ومرة واحدة",
              "بتشتريها فاضية وتكتبها بالكهربا بجهاز مخصوص. وبعدها خلاص، قراية بس. كويسة لو محتاج عدد قليل.",
              "Nonvolatile and may be written into only once. Writing is electrical and is done after fabrication."
            ]
          ]
        },
        {
          "term": "EPROM",
          "titleAr": "ضوء UV، والـChip كلها",
          "ar": "بتتكتب بالكهربا، لكن قبل ما تكتبها من جديد لازم تمسحها كلها بضوء **Ultraviolet**، والمسح ممكن ياخد لحد 20 دقيقة. بس تقدر تكرر ده كذا مرة، ودي ميزتها على الـPROM.",
          "en": "Erased by ultraviolet light, at chip level. All cells must be erased before a write operation.",
          "keys": [
            "ultraviolet light, at chip level"
          ]
        },
        {
          "term": "EEPROM and flash",
          "titleAr": "مسح بالكهربا",
          "ar": "الاتنين بيتمسحوا بالكهربا وهم في مكانهم. والفرق في أصغر حتة تقدر تغيّرها.",
          "en": "EEPROM: erased electrically, at byte level.\nFlash: erased electrically, at block level.",
          "keys": [
            "at byte level",
            "at block level"
          ],
          "rows": [
            [
              "EEPROM",
              "Byte واحدة",
              "بتغيّر الـByte اللي عايزها من غير ما تمسح الباقي. مرنة جدًا، بس أغلى وسعتها أقل.",
              "Erased electrically, at byte level. Only the bytes addressed are updated. More expensive and less dense."
            ],
            [
              "Flash memory",
              "Block كامل",
              "بتمسح Block مرة واحدة، ومينفعش Byte لوحدها. سريعة في المسح وسعتها كبيرة، وعشان كده منتشرة.",
              "Erased electrically, at block level. It does not provide byte-level erasure, but it has high density."
            ]
          ]
        }
      ],
      "takeaway": "EPROM بضوء UV والـChip كلها. وEEPROM بالكهربا وByte واحدة. وFlash بالكهربا وBlock كامل.",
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
          "how": "ROM المصنع بيكتبها. وPROM إنت بتكتبها، ومرة واحدة.",
          "cues": [
            "Factory",
            "Once"
          ],
          "answer": "ROM: data are wired in during fabrication.\nPROM: written electrically, only once, after fabrication."
        },
        {
          "label": "EPROM",
          "titleAr": "مسح بالضوء قبل إعادة الكتابة",
          "how": "أول حرف E يعني Erasable، والمسح بالضوء للـChip كلها.",
          "cues": [
            "Ultraviolet",
            "Whole chip"
          ],
          "answer": "Erased by ultraviolet light, at chip level."
        },
        {
          "label": "EEPROM and flash",
          "titleAr": "مسح كهربائي بوحدات مختلفة",
          "how": "الاتنين بالكهربا. واحدة Byte، والتانية Block.",
          "cues": [
            "Electrical",
            "Byte",
            "Block"
          ],
          "answer": "EEPROM: erased electrically, at byte level.\nFlash: erased electrically, at block level."
        }
      ],
      "examFocus": "سؤال 5.7 عايز الفرق بين التلاتة. اكتب لكل واحد طريقة المسح وحجم اللي بيتمسح.",
      "examTip": "ultraviolet يعني EPROM. وblock يعني Flash. وbyte يعني EEPROM.",
      "walk": {
        "ref": "c5-pr-3",
        "cue": "",
        "reason": "electrically بتستبعد الـEPROM، وin blocks بتستبعد الـEEPROM، يبقى Flash.",
        "contrast": "Which type is erased by ultraviolet light?",
        "tip": "كلمة ultraviolet لوحدها كفاية للإجابة.",
        "contrastResult": "EPROM"
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "Applications of ROM",
          "titleAr": "بنستخدمها في إيه؟",
          "asks": [
            "c5-dr-6"
          ],
          "hint": "أربع استخدامات، وكل واحد كلمتين. مش محتاج تشرح.",
          "rows": [
            [
              "Microprogramming",
              "كود الـCPU الداخلي",
              "كود ثابت جوّه الـCPU بيقوله ينفّذ كل أمر إزاي. هنشوفه في Chapter 20.",
              "Storing the microprograms of the control unit."
            ],
            [
              "Library subroutines",
              "وظايف جاهزة",
              "وظايف كل البرامج بتحتاجها، فبنخزّنها مرة واحدة ثابتة.",
              "Library subroutines for frequently wanted functions."
            ],
            [
              "System programs",
              "برامج النظام",
              "زي البرنامج اللي بيشتغل أول ما تفتح الجهاز.",
              "System programs, such as the program that starts the computer."
            ],
            [
              "Function tables",
              "جداول قيم جاهزة",
              "قيم محسوبة قبل كده، فبنبص عليها بدل ما نحسبها كل مرة.",
              "Function tables of fixed values."
            ]
          ]
        },
        {
          "title": "ROM and PROM",
          "titleAr": "بيتكتبوا مرة واحدة",
          "terms": [
            "ROM and PROM"
          ]
        },
        {
          "title": "EPROM, EEPROM and Flash",
          "titleAr": "بيتمسحوا ويتكتبوا تاني",
          "asks": [
            "c5-dr-7"
          ],
          "hint": "لكل نوع حاجتين بس: بيتمسح بإيه، وقد إيه في المرة. دول كفاية يفرّقوا التلاتة.",
          "terms": [
            "EPROM",
            "EEPROM and flash"
          ]
        }
      ]
    },
    {
      "id": "chip-layout",
      "section": "5.1",
      "title": "Chip Logic, Pins and Modules",
      "enTitle": "Chip Logic, Pins and Modules",
      "titleAr": "أطراف الـChip وتوسيع الـMemory",
      "openingQuestion": "إزاي 11 خط بس يختاروا مكان من 4 مليون؟",
      "intro": "الـChip اللي في الرسمة فيها 2048 صف و2048 عمود، وعند كل تقاطع فيه 4 bits. يعني أكتر من 4 مليون مكان.\nاختيار الصف محتاج 11 bits، واختيار العمود محتاج 11 كمان. وبدل ما نحط 22 طرف، بنبعت الصف الأول وبعده العمود على نفس الـ11 طرف. كده الـChip أصغر وأرخص.",
      "bridge": "عرفنا الـCell الواحدة من جوّه. هنا هنشوف ملايين منها في Chip واحدة، وبنوصلها من برّه إزاي.",
      "subheading": "How it works",
      "subheadingAr": "الـChip تعرف منين ده صف ولا عمود؟",
      "idea": "من إشارتين توقيت. الـ**RAS** بتقول إن اللي على الخطوط دلوقتي رقم الصف. وبعدها الـ**CAS** بتقول إن اللي على الخطوط بقى رقم العمود. والمكان اللي بيتقابلوا فيه هو المطلوب.",
      "termTitle": "Chip Logic, Pins and Modules in detail",
      "termTitleAr": "تنظيم الشريحة والأطراف وبناء الذاكرة بالتفصيل",
      "terms": [
        {
          "term": "A0–A10, RAS and CAS",
          "titleAr": "بنوصل للمكان إزاي؟",
          "ar": "الخطوط نفسها بتتستخدم مرتين، والإشارتين بيقولوا للـChip دي أنهي مرة.",
          "en": "A0–A10 are multiplexed address lines: the row address first, then the column address.\nRAS indicates the row address; CAS indicates the column address.",
          "keys": [
            "the row address first, then the column address",
            "RAS indicates the row address",
            "CAS indicates the column address"
          ],
          "rows": [
            [
              "A0–A10",
              "11 خط للعنوان",
              "بيشيلوا رقم الصف الأول، وبعده رقم العمود.",
              "11 address lines. They carry the row address, then the column address (multiplexed)."
            ],
            [
              "RAS",
              "خد الصف",
              "أول حرف يعني Row. بتشتغل والصف موجود على الخطوط.",
              "Row address select: indicates that the row address is on the address lines."
            ],
            [
              "CAS",
              "خد العمود",
              "أول حرف يعني Column. بتشتغل بعدها والعمود موجود على الخطوط.",
              "Column address select: indicates that the column address is on the address lines."
            ]
          ]
        },
        {
          "term": "D1–D4, WE and OE",
          "titleAr": "بننقل الـData إزاي؟",
          "ar": "أربع خطوط للـData، وإشارتين بيحددوا الاتجاه: داخلة ولا خارجة. وطرفين للكهربا.",
          "en": "D1–D4 are the four data lines.\nWE enables a write; OE enables the output for a read.\nVcc is the voltage source and Vss is ground.",
          "keys": [
            "four data lines",
            "enables a write",
            "enables the output for a read"
          ],
          "rows": [
            [
              "D1–D4",
              "4 خطوط للـData",
              "بينقلوا 4 bits مع بعض: داخلين في الكتابة، وخارجين في القراية.",
              "4 data lines for the input and output of 4 bits."
            ],
            [
              "WE",
              "كتابة",
              "اختصار Write Enable. بتقول للـChip إن دي عملية كتابة.",
              "Write enable: determines that a write operation is performed."
            ],
            [
              "OE",
              "قراية",
              "اختصار Output Enable. بتسمح للـData تخرج في القراية.",
              "Output enable: determines that a read operation is performed."
            ],
            [
              "Vcc and Vss",
              "الكهربا والأرضي",
              "مش مرسومين في الشكل، بس الكتاب ذكرهم، فاكتبهم لو سألك عن كل الأطراف.",
              "Vcc: the voltage source. Vss: ground. They are not shown in the figure."
            ]
          ]
        },
        {
          "term": "Packaging, chip select and expansion",
          "titleAr": "نجمع كذا Chip مع بعض",
          "ar": "عايز الـWord أعرض؟ شغّل Chips جنب بعض على نفس العنوان، وكل واحدة تدّي جزء من الـBits.\nعايز أماكن أكتر؟ زوّد مجموعات، وخلّي الـBits اللي فوق في العنوان تختار مجموعة واحدة عن طريق **Chip Enable**.\nوفي الرسمة هتلاقي طرف اسمه **NC**، ده مش متوصّل بحاجة.",
          "en": "Wider word: chips in parallel share the same address.\nMore words: the high-order address bits enable one group of chips.\nNC: no connection.",
          "keys": [
            "share the same address",
            "enable one group of chips"
          ],
          "sourceFigure": "5.4"
        },
        {
          "term": "Interleaved banks",
          "titleAr": "كذا Bank شغّالين مع بعض",
          "ar": "بنقسم الـMemory لـBanks، كل واحد بيشتغل لوحده، ونوزّع الـWords اللي ورا بعض عليهم. فلو Bank مشغول، التاني يخدم الطلب اللي بعده. ولو عندنا K من الـBanks، ممكن نخدم K طلبات في نفس الوقت.",
          "en": "Each bank can service a read or write request independently, so K banks can service K requests simultaneously.",
          "keys": [
            "independently",
            "K requests simultaneously"
          ]
        }
      ],
      "takeaway": "الصف مع RAS، وبعده العمود مع CAS، على نفس الـ11 خط. وWE للكتابة، وOE للقراية.",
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
          "how": "نفس الخطوط مرتين: صف، وبعده عمود.",
          "cues": [
            "Row",
            "Column",
            "Same lines"
          ],
          "answer": "A0–A10 carry the row address, then the column address. RAS indicates the row; CAS indicates the column."
        },
        {
          "label": "D1–D4, WE and OE",
          "titleAr": "القيمة واتجاه حركة البيانات",
          "how": "الـData، وبعدها كتابة ولا قراية.",
          "cues": [
            "4 bits",
            "Write",
            "Read"
          ],
          "answer": "D1–D4 carry four data bits. WE enables a write; OE enables the output for a read."
        },
        {
          "label": "Packaging, chip select and expansion",
          "titleAr": "تركيب الشرائح مع بعض",
          "how": "جنب بعض يعني Word أعرض. ومجموعات يعني أماكن أكتر.",
          "cues": [
            "Wider word",
            "More words"
          ],
          "answer": "Chips in parallel widen the word. The high-order address bits enable one group to add more words."
        },
        {
          "label": "Interleaved banks",
          "titleAr": "بنوك مستقلة تسمح بتداخل الوصول",
          "how": "واحد مشغول، والتاني يخدم اللي بعده.",
          "cues": [
            "Independent banks",
            "K requests"
          ],
          "answer": "Each bank can service a request independently, so K banks can service K requests simultaneously."
        }
      ],
      "examFocus": "سؤال 5.8 عايز الوظيفة مش الاسم بس. واكتب كلمة multiplexed مع خطوط العنوان.",
      "examTip": "الـRefresh Counter والـDecoder جوّه الـChip، فمتكتبهمش مع الـPins.",
      "walk": {
        "ref": "c5-pr-4",
        "cue": "",
        "reason": "أول حرف بيقولك: C يعني Column، يبقى CAS. وR يعني Row، يبقى RAS.",
        "contrast": "Which signal enables the data output during a read?",
        "tip": "أول حرف O يعني Output، والـOutput بيبقى في القراية.",
        "contrastResult": "OE"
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
      "pastRefs": [],
      "groups": [
        {
          "title": "The Pins in Figure 5.3",
          "titleAr": "كل Pin بتعمل إيه؟",
          "asks": [
            "c5-dr-8"
          ],
          "hint": "اكتب اسم كل Pin وجنبها وظيفتها. ابدأ بالعنوان والتوقيت، وبعدهم الـData والعملية.",
          "terms": [
            "A0–A10, RAS and CAS",
            "D1–D4, WE and OE"
          ]
        },
        {
          "title": "Building a Larger Memory",
          "titleAr": "نكبّر الـMemory إزاي؟",
          "terms": [
            "Packaging, chip select and expansion",
            "Interleaved banks"
          ]
        }
      ]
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
      "أي **Memory Cell** ليها حالتين، ونقدر نكتب فيها ونقراها.\nو**RAM** يا إما طريقة وصول بالعنوان على طول، يا إما Memory بنقرا منها ونكتب فيها وبتتمسح من غير كهربا.",
      "A memory cell has two states, can be set to one of them, and can be read."
    ],
    [
      "DRAM and SRAM",
      "**DRAM**: شحنة في Capacitor، محتاجة Refresh، ورخيصة وسعتها كبيرة، للـMain Memory.\n**SRAM**: Flip-flop من غير Refresh، وأسرع وأغلى، للـCache.",
      "DRAM: dense and cheap, for main memory. SRAM: fast and expensive, for cache."
    ],
    [
      "ROM and Read-mostly Memory",
      "كلهم بيحتفظوا بالـData من غير كهربا، والفرق في التغيير.\n**ROM** ولا مرة، و**PROM** مرة واحدة، و**EPROM** بضوء UV للـChip كلها، و**EEPROM** Byte بالكهربا، و**Flash** Block بالكهربا.",
      "All are nonvolatile; they differ in how they are erased and how much is erased at a time."
    ],
    [
      "Chip Logic, Pins and Modules",
      "الـ11 خط بيشيلوا الصف مع **RAS**، وبعده العمود مع **CAS**. و**WE** للكتابة، و**OE** للقراية، وفيه 4 خطوط للـData.",
      "The row and the column share 11 address pins, so 22 address bits need only 11 pins."
    ]
  ],
  "overview": {
    "title": "What is inside a memory chip",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "في الفصل اللي فات اتعاملنا مع الـMemory كأنها أماكن ليها عناوين وخلاص. هنا هنفتحها من جوّه: الـBit الواحدة متخزّنة إزاي؟ وليه فيه نوع سريع وغالي ونوع كبير ورخيص؟",
      "بعدها الأنواع اللي بتفضل محتفظة بالـData من غير كهربا. وفي الآخر الـChip نفسها: كل Pin فيها بتعمل إيه، وده سؤال 5.8 في الشيت."
    ],
    "english": "See how one bit is stored, why there are several kinds of memory, and what each pin of a chip does."
  },
  "problemsId": "chip-layout",
  "figures": {
    "5.3": {
      "number": "5.3",
      "title": "Typical 16-Mbit DRAM"
    },
    "5.4": {
      "number": "5.4",
      "title": "Memory chip pin packages"
    },
    "5.2": {
      "number": "5.2",
      "title": "Dynamic and static memory cells"
    }
  },
  "videoCoverage": {
    "note": "الفيديوهات بتشرح الـRAM والـROM وتنظيم الـMemory. وظايف الـPins في شكل 5.3 والـInterleaving خدهم من الشرح هنا.",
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
  "scopeNote": "من 7.1 لحد آخر 7.5، يعني السلايدات لحد سلايد 31. الـDirect Cache Access واللي بعده مش معانا. الشيت عليه 6 أسئلة، وواحد منهم جه في الميد.",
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
      "titleAr": "الأجهزة الخارجية وكود الحروف",
      "openingQuestion": "الجهاز اللي متوصّل بالكمبيوتر بيكلّم مين؟",
      "intro": "أي جهاز برّه الكمبيوتر اسمه **Peripheral**. وبنقسّم الأجهزة حسب الطرف التاني: جهاز بيتعامل مع إنسان، وجهاز بيتعامل مع معدات، وجهاز بيتكلم مع جهاز بعيد.\nوبين الجهاز والكمبيوتر فيه تلات أنواع إشارات. **Control** بتقول للجهاز يعمل إيه، و**Data** هي اللي بتتنقل، و**Status** بيرد بيها الجهاز ويقول أنا جاهز أو مشغول.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "الحرف اللي بتكتبه بيوصل إزاي؟",
      "idea": "لما تدوس على حرف، الكيبورد بيحوّله لكود من 7 bits، والكود ده هو اللي بيتبعت. والشاشة بتستقبل الكود وترسم الحرف. والجدول اللي بيقول كل حرف كوده كام اسمه **IRA**.",
      "termTitle": "External Devices and Character Codes in detail",
      "termTitleAr": "الأجهزة الخارجية وتمثيل الحروف بالتفصيل",
      "terms": [
        {
          "term": "Three peripheral classes",
          "titleAr": "بيكلّم مين؟",
          "ar": "التقسيم مبني على سؤال واحد: الجهاز ده بيكلّم مين؟ إنسان، ولا معدة، ولا جهاز بعيد؟",
          "en": "Human readable: the computer user.\nMachine readable: equipment.\nCommunication: remote devices.",
          "keys": [
            "the computer user",
            "equipment",
            "remote devices"
          ],
          "rows": [
            [
              "Human readable",
              "مع الإنسان",
              "بيطلّع حاجة إنسان يقدر يقراها، زي الشاشة والطابعة.",
              "Suitable for communicating with the computer user.\nExamples: video display terminals and printers."
            ],
            [
              "Machine readable",
              "مع معدات",
              "الـData بتاعته بتقراها الأجهزة مش الإنسان، زي الـDisk والـSensor.",
              "Suitable for communicating with equipment.\nExamples: magnetic disk and tape, sensors and actuators."
            ],
            [
              "Communication",
              "مع جهاز بعيد",
              "بيبعت ويستقبل Data من جهاز في مكان تاني، وممكن الجهاز ده يبقى كمبيوتر كمان.",
              "Suitable for communicating with remote devices.\nExample: exchanging data with another computer."
            ]
          ]
        },
        {
          "term": "International Reference Alphabet",
          "titleAr": "كود الحروف",
          "ar": "كل حرف ليه رقم من 7 bits، فعندنا 2 أس 7 يعني 128 حرف. والحروف دي نوعين: **Printable** زي الحروف والأرقام والعلامات، و**Control** بتدّي أمر، زي ارجع لأول السطر.\nوالنسخة الأمريكية من الـIRA هي **ASCII**.",
          "en": "A text code in which each character is represented by a unique 7-bit binary code, so 128 different characters can be represented. Characters are printable or control.",
          "keys": [
            "unique 7-bit binary code",
            "128 different characters"
          ]
        }
      ],
      "takeaway": "Human، وMachine، وCommunication. والـIRA كود 7 bits بيمثّل 128 حرف.",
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
          "how": "إنسان، ومعدات، وجهاز بعيد.",
          "cues": [
            "User",
            "Equipment",
            "Remote"
          ],
          "answer": "Human readable, machine readable and communication devices."
        },
        {
          "label": "International Reference Alphabet",
          "titleAr": "ترميز الحروف وإشارات التحكم",
          "how": "7 bits يعني 128 حرف، والنسخة الأمريكية ASCII.",
          "cues": [
            "7 bits",
            "128 characters",
            "Printable or control"
          ],
          "answer": "A text code that represents each character by a unique 7-bit binary code, giving 128 characters."
        }
      ],
      "examFocus": "السؤالين دول حفظ ومباشرين. الأول أسامي، والتاني تعريف في جملة واحدة.",
      "examTip": "disk وsensor يعني Machine readable. وprinter يعني Human readable.",
      "walk": {
        "ref": "c7-pr-1",
        "cue": "",
        "reason": "الـSensor قراياته بتروح لمعدات مش لإنسان، فالإجابة Machine-readable.",
        "contrast": "A printer belongs to which external-device category?",
        "tip": "الطابعة بتطلع ورق إنسان بيقراه.",
        "contrastResult": "Human-readable"
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "Classes of External Devices",
          "titleAr": "تلات أنواع",
          "asks": [
            "c7-dr-1"
          ],
          "hint": "قال list، يعني التلات أسامي. ولو زوّدت مثال لكل واحد يبقى أحسن.",
          "terms": [
            "Three peripheral classes"
          ]
        },
        {
          "title": "International Reference Alphabet (IRA)",
          "titleAr": "كود من 7 bits",
          "asks": [
            "c7-dr-2"
          ],
          "hint": "جملة واحدة فيها رقمين: 7-bit، و128 حرف.",
          "terms": [
            "International Reference Alphabet"
          ]
        }
      ]
    },
    {
      "id": "io-modules",
      "section": "7.2",
      "title": "I/O Module Functions",
      "enTitle": "I/O Module Functions",
      "titleAr": "الوسيط بين الجهاز والـCPU",
      "openingQuestion": "ليه مش بنوصّل الجهاز على الـBus على طول؟",
      "intro": "الأجهزة كتير ومختلفة، ومش منطقي الـCPU يعرف تفاصيل كل واحد فيهم. وكمان سرعتها أقل بكتير من الـBus. فبنحط **I/O Module** في النص: ناحية بتكلّم الـBus، وناحية بتكلّم الجهاز.\nوالـModule ده ليه خمس وظايف، وهم إجابة سؤال 7.3 في الشيت.",
      "bridge": "عرفنا إن كل جهاز ليه طريقته. هنا الوسيط اللي بيخلّي الـCPU يتعامل معاهم كلهم بنفس الشكل.",
      "subheading": "How it works",
      "subheadingAr": "امشي مع حرف واحد وهتفتكر الخمسة",
      "idea": "حرف جاي من الكيبورد، والـCPU عايزه:\nالـModule ينظّم الدور والتوقيت، وده **Control and timing**.\nالـCPU يسأله جاهز ولا لأ، وده **Processor communication**.\nالـModule ياخد الحرف من الكيبورد، وده **Device communication**.\nيحتفظ بيه لحد ما الـCPU ييجي ياخده، وده **Data buffering**.\nويتأكد إنه وصل سليم، وده **Error detection**.",
      "termTitle": "I/O Module Functions in detail",
      "termTitleAr": "الوسيط بين الجهاز والمعالج بالتفصيل",
      "terms": [
        {
          "term": "Control and timing",
          "titleAr": "ينظّم الدور",
          "ar": "الـMemory والـBus فيه كذا حاجة بتستخدمهم مع بعض. فالـModule بينظّم حركة الـData بين الجهاز وبين جوّه الكمبيوتر، عشان كل حاجة تحصل في وقتها.",
          "en": "Coordinates the flow of traffic between internal resources and external devices.",
          "keys": [
            "the flow of traffic"
          ]
        },
        {
          "term": "Processor and device communication",
          "titleAr": "يكلّم الناحيتين",
          "ar": "دول وظيفتين مش واحدة، لأن الـModule واقف في النص: مرة بيكلّم الـCPU، ومرة بيكلّم الجهاز.",
          "en": "Processor communication: command decoding, data, status reporting and address recognition.\nDevice communication: commands, status information and data.",
          "keys": [
            "command decoding, data, status reporting and address recognition",
            "commands, status information and data"
          ],
          "rows": [
            [
              "Processor communication",
              "ناحية الـCPU",
              "بياخد الأوامر ويفهمها، وينقل الـData، ويقول حالته، ويعرف عنوان كل جهاز متوصّل بيه.",
              "Command decoding, data exchange, status reporting and address recognition."
            ],
            [
              "Device communication",
              "ناحية الجهاز",
              "بيبعت أوامر للجهاز، وبياخد منه الحالة والـData.",
              "Exchanges commands, status information and data with the device."
            ]
          ]
        },
        {
          "term": "Buffering and error detection",
          "titleAr": "يحتفظ بالـData ويتأكد منها",
          "ar": "دول كمان وظيفتين: الأولى بتحل فرق السرعة، والتانية بتتأكد إن الـData وصلت سليمة.",
          "en": "Data buffering: holds data so that the module can operate at both device and memory speeds.\nError detection: detects errors and reports them to the processor.",
          "keys": [
            "both device and memory speeds",
            "reports them to the processor"
          ],
          "rows": [
            [
              "Data buffering",
              "يحتفظ بيها شوية",
              "الـMemory بتبعت بسرعة، والجهاز بيستقبل ببطء. فالـModule ياخد الـData مرة واحدة، ويدّيها للجهاز على مهله.",
              "Holds data temporarily, so that the module can operate at both device and memory speeds."
            ],
            [
              "Error detection",
              "يكتشف الغلط ويبلّغ",
              "زي إن الورق يحشر في الطابعة، أو Bit تتغيّر وهي ماشية. بيكتشف ويبلّغ الـCPU، مش بيصلّح.",
              "Detects errors and reports them to the processor.\nExamples: a paper jam, or a changed bit found by a parity bit."
            ]
          ]
        }
      ],
      "takeaway": "ينظّم التوقيت، ويكلّم الـCPU، ويكلّم الجهاز، ويحتفظ بالـData، ويكتشف الأخطاء.",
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
          "how": "مين ينقل، وإمتى؟",
          "cues": [
            "Control and timing"
          ],
          "answer": "Coordinates the flow of traffic between internal resources and external devices."
        },
        {
          "label": "Processor and device communication",
          "titleAr": "ناحية المعالج غير ناحية الجهاز",
          "how": "واقف في النص وبيكلّم الناحيتين.",
          "cues": [
            "CPU side",
            "Device side"
          ],
          "answer": "Processor communication: command decoding, data, status reporting and address recognition.\nDevice communication: commands, status information and data."
        },
        {
          "label": "Buffering and error detection",
          "titleAr": "السرعة المختلفة والأخطاء",
          "how": "فرق السرعة، وسلامة الـData.",
          "cues": [
            "Speed",
            "Errors"
          ],
          "answer": "Data buffering: absorbs the difference in speed.\nError detection: detects errors and reports them to the processor."
        }
      ],
      "examFocus": "major functions يعني الخمس أسامي دول. اكتبهم الأول، ولو فيه وقت زوّد سطر لكل واحد.",
      "examTip": "speed mismatch يعني Data buffering. وparity يعني Error detection.",
      "walk": {
        "ref": "c7-pr-2",
        "cue": "",
        "reason": "speed mismatch يعني طرف أسرع من التاني، واللي بيحلها هو الـData Buffering.",
        "contrast": "Which function reports a paper jam to the processor?",
        "tip": "الورق المحشور عطل في الجهاز، والـModule بيكتشفه ويبلّغ.",
        "contrastResult": "Error detection"
      },
      "leadFigure": "7.3",
      "pastRefs": [],
      "groups": [
        {
          "title": "Functions of an I/O Module",
          "titleAr": "الخمس وظايف",
          "asks": [
            "c7-dr-3"
          ],
          "hint": "الخمس أسامي بالظبط، وجنب كل واحد سطر صغير. تحت هتلاقيهم في تلات كروت، بس هم خمسة.",
          "terms": [
            "Control and timing",
            "Processor and device communication",
            "Buffering and error detection"
          ]
        }
      ]
    },
    {
      "id": "io-programmed",
      "section": "7.3",
      "title": "Programmed I/O and Addressing",
      "enTitle": "Programmed I/O and Addressing",
      "titleAr": "التلات طرق، وعناوين الأجهزة",
      "openingQuestion": "الـCPU يفضل مستنّي الجهاز، ولا يكمّل شغله؟",
      "intro": "فيه تلات طرق، وكل واحدة بتريّح الـCPU أكتر من اللي قبلها. في **Programmed I/O** الـCPU واقف يسأل الجهاز: خلصت؟ خلصت؟ ومش بيعمل حاجة تانية.\nفي **Interrupt-driven I/O** بيكمّل شغله، والجهاز يناديه لما يخلص، بس هو اللي بينقل الـData بنفسه. وفي **DMA** بيدّي المهمة لوحدة تانية تنقل كل حاجة، وتناديه في الآخر بس.",
      "bridge": "عرفنا الـModule بيعمل إيه. هنا أهم سؤال في الفصل: مين بينقل الـData، والـCPU بيعمل إيه في الوقت ده؟",
      "subheading": "How it works",
      "subheadingAr": "سؤالين بيفرّقوا بين التلاتة",
      "idea": "الأول: الـCPU بيستنى؟ لو أيوه، يبقى **Programmed I/O**.\nالتاني: الـData بتعدّي على الـCPU؟ لو لأ، يبقى **DMA**.\nولو مش بيستنى بس الـData بتعدّي عليه، يبقى **Interrupt-driven I/O**.",
      "termTitle": "Programmed I/O and Addressing in detail",
      "termTitleAr": "لما المعالج يتابع وينقل بنفسه بالتفصيل",
      "terms": [
        {
          "term": "Control, test, read and write",
          "titleAr": "أربع أوامر",
          "ar": "الـCPU بيبعت عنوان الجهاز، ومعاه واحد من الأربعة دول. أول اتنين عن الجهاز نفسه، والتانيين عن الـData.",
          "en": "Control: activates a peripheral and tells it what to do.\nTest: tests the status of the module and its peripherals.\nRead: gets an item of data from the peripheral.\nWrite: sends an item of data to the peripheral.",
          "keys": [
            "tells it what to do",
            "status",
            "from the peripheral",
            "to the peripheral"
          ],
          "rows": [
            [
              "Control",
              "اعمل كده",
              "بيشغّل الجهاز ويقوله يعمل إيه، زي إنه يلف الشريط للأول.",
              "Activates a peripheral and tells it what to do."
            ],
            [
              "Test",
              "عامل إيه؟",
              "بيسأل عن الحالة: شغّال؟ خلصت؟ حصل Error؟",
              "Tests various status conditions of the module and its peripherals."
            ],
            [
              "Read",
              "هات Data",
              "الـModule ياخد قيمة من الجهاز ويحطها في الـBuffer بتاعه، والـCPU ياخدها من هناك.",
              "The module obtains an item of data from the peripheral and places it in an internal buffer."
            ],
            [
              "Write",
              "خد Data",
              "الـModule ياخد قيمة من الـData Bus ويبعتها للجهاز.",
              "The module takes an item of data from the data bus and transmits it to the peripheral."
            ]
          ]
        },
        {
          "term": "Memory-mapped vs. isolated I/O",
          "titleAr": "مشتركة ولا منفصلة؟",
          "ar": "الفرق كله في سؤال: عنوان 5 ده مكان في الـMemory ولا جهاز؟ في الأولى كل عنوان ليه معنى واحد. وفي التانية العنوان ممكن يبقى الاتنين، والأمر هو اللي بيحدد.",
          "en": "Memory-mapped I/O: a single address space for memory and I/O; the same instructions access both.\nIsolated I/O: a separate address space for I/O, with special I/O instructions.",
          "keys": [
            "a single address space",
            "the same instructions",
            "a separate address space",
            "special I/O instructions"
          ],
          "rows": [
            [
              "Memory-mapped I/O",
              "عناوين مشتركة",
              "الجهاز واخد عنوان من عناوين الـMemory، فبنكلّمه بنفس أوامر الـMemory زي LOAD وSTORE. سهلة في البرمجة، بس بتاخد من عناوين الـMemory.",
              "A single address space for memory locations and I/O devices.\nThe same machine instructions access both."
            ],
            [
              "Isolated I/O",
              "عناوين منفصلة",
              "الأجهزة ليها عناوين لوحدها وأوامر لوحدها زي IN وOUT. فعناوين الـMemory بتفضل كلها للـMemory.",
              "The address space for I/O is isolated from that for memory.\nSpecial I/O instructions are used."
            ]
          ]
        }
      ],
      "takeaway": "Programmed I/O: الـCPU بيستنى، وبينقل.\nInterrupt-driven I/O: مش بيستنى، بس بينقل.\nDMA: لا بيستنى ولا بينقل.",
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
          "how": "اتنين للجهاز: شغّله واسأله. واتنين للـData: هات وخد.",
          "cues": [
            "Activate",
            "Status",
            "Get data",
            "Send data"
          ],
          "answer": "Control: activate the peripheral.\nTest: check its status.\nRead: get data from it.\nWrite: send data to it."
        },
        {
          "label": "Memory-mapped vs. isolated I/O",
          "titleAr": "عناوين مشتركة ولا مساحة منفصلة؟",
          "how": "الجهاز ساكن مع الـMemory، ولا ساكن لوحده؟",
          "cues": [
            "One address space",
            "Two address spaces"
          ],
          "answer": "Memory-mapped: a single address space and the same instructions for memory and I/O.\nIsolated: a separate I/O address space and special I/O instructions."
        }
      ],
      "examFocus": "دي أهم مقارنة في الفصل: جت في الميد بـ6 درجات، وفي الشيت 7.4. اكتب دور الـCPU مع كل طريقة.",
      "examTip": "polls أو checks status يعني Programmed I/O. وentire block without the processor يعني DMA.",
      "walk": {
        "ref": "c7-pr-3",
        "cue": "",
        "reason": "polls يعني بيفضل يسأل عن الحالة، وده Programmed I/O.",
        "contrast": "Which technique involves the processor only at the beginning and end of the transfer?",
        "tip": "الـCPU هنا بيجهّز النقل، وبيسمع في الآخر بس.",
        "contrastResult": "Direct memory access (DMA)"
      },
      "pastRefs": [
        "mid-2026-q15"
      ],
      "groups": [
        {
          "title": "Three I/O Techniques",
          "titleAr": "المقارنة اللي جت في الميد",
          "asks": [
            "c7-dr-4"
          ],
          "also": [
            "mid-2026-q15"
          ],
          "hint": "لكل طريقة سطرين: بتشتغل إزاي، ودور الـCPU فيها. الميد طلب دور الـCPU بالاسم.",
          "rows": [
            [
              "Programmed I/O",
              "الـCPU واقف يسأل",
              "بيبعت الأمر، ويفضل يسأل عن الحالة لحد ما الجهاز يبقى جاهز، وبعدها ينقل الـData بنفسه. بسيطة، بس وقته ضايع.",
              "Method: the processor issues a command, checks the status repeatedly, then transfers the data itself.\nCPU role: it waits, and it moves the data."
            ],
            [
              "Interrupt-driven I/O",
              "الجهاز بينادي",
              "بيبعت الأمر ويكمّل شغله. لما الجهاز يجهز يبعت Interrupt، فالـCPU يرجع ينقل الـData. مفيش انتظار، بس لسه هو اللي بينقل كل Word.",
              "Method: the processor issues a command and continues with other work. The I/O module interrupts it when it is ready.\nCPU role: it does not wait, but it still moves the data."
            ],
            [
              "Direct memory access (DMA)",
              "وحدة تانية بتنقل",
              "بيقول للـDMA ينقل إيه، ومنين لفين، وكام Word. الـDMA ينقل الـBlock كله بين الجهاز والـMemory، ويبعت Interrupt واحد في الآخر.",
              "Method: the DMA module moves the whole block directly between I/O and memory, then interrupts the processor.\nCPU role: only at the beginning and the end."
            ]
          ]
        },
        {
          "title": "I/O Commands",
          "titleAr": "الـCPU بيقول إيه للـModule؟",
          "terms": [
            "Control, test, read and write"
          ]
        },
        {
          "title": "Memory-mapped vs. Isolated I/O",
          "titleAr": "عناوين الأجهزة",
          "asks": [
            "c7-dr-5"
          ],
          "hint": "نقطتين لكل واحدة: العناوين مشتركة ولا منفصلة، والأوامر نفسها ولا خاصة.",
          "terms": [
            "Memory-mapped vs. isolated I/O"
          ]
        }
      ],
      "leadFigure": "7.4"
    },
    {
      "id": "io-interrupt",
      "section": "7.4",
      "title": "Interrupt-driven I/O and Identification",
      "enTitle": "Interrupt-driven I/O and Identification",
      "titleAr": "نعرف مين اللي نادى",
      "openingQuestion": "لو عندك 10 أجهزة وجه Interrupt، مين فيهم اللي نادى؟",
      "intro": "الـCPU عنده طرف أو اتنين بس للـInterrupt، والأجهزة أكتر من كده بكتير. فلما ييجي Interrupt محتاج يعرف حاجتين: أنهي جهاز؟ ولو كذا واحد نادوا مع بعض، مين الأول؟\nالسؤال الأول هو سؤال 7.6 في الشيت، وليه أربع إجابات.",
      "bridge": "عرفنا إن الجهاز بينادي على الـCPU لما يجهز. بس الأجهزة كتير، فلازم نعرف مين اللي نادى.",
      "subheading": "How it works",
      "subheadingAr": "فكرة الـVector",
      "idea": "في طريقتين من الأربعة، الجهاز نفسه بيبعت كلمة بتعرّفه، اسمها **Vector**. الـCPU ياخدها ويروح على طول للبرنامج اللي بيخدم الجهاز ده، من غير ما يلف على كل الأجهزة.",
      "termTitle": "Interrupt-driven I/O and Identification in detail",
      "termTitleAr": "لما الجهاز ينبّه المعالج وتعرف مين ناداه بالتفصيل",
      "terms": [
        {
          "term": "Multiple lines and software polling",
          "titleAr": "سلك لكل جهاز، أو نسألهم",
          "ar": "أول طريقتين: سلك مخصوص لكل جهاز، أو برنامج يلف على الأجهزة ويسألهم. والاتنين مفيهمش Vector.",
          "en": "Multiple interrupt lines: separate lines between the processor and the I/O modules.\nSoftware poll: a routine polls each I/O module to find the one that caused the interrupt.",
          "keys": [
            "separate lines",
            "polls each I/O module"
          ],
          "rows": [
            [
              "Multiple interrupt lines",
              "سلك لكل جهاز",
              "الـCPU بيعرف الجهاز من السلك. أبسط حل، بس عدد الأسلاك محدود، فغالبًا كذا جهاز بيتشاركوا في سلك واحد.",
              "Separate interrupt lines between the processor and the I/O modules. Only a few lines are practical."
            ],
            [
              "Software poll",
              "الـCPU يلف ويسأل",
              "برنامج بيسأل الأجهزة واحد واحد: إنت اللي ناديت؟ مش محتاج أسلاك زيادة، بس بياخد وقت.",
              "The processor branches to a routine that polls each I/O module to determine which one caused the interrupt. It is time consuming."
            ]
          ]
        },
        {
          "term": "Daisy chain and bus arbitration",
          "titleAr": "الجهاز بيعرّف نفسه",
          "ar": "دول بالـHardware، فأسرع من إن الـCPU يلف بنفسه. وفي الاتنين الجهاز بيبعت الـVector بتاعه.",
          "en": "Daisy chain: the interrupt acknowledge passes through the modules until it reaches the requesting one, which sends its vector.\nBus arbitration: the module gains control of the bus before it raises the request, then sends its vector.",
          "keys": [
            "interrupt acknowledge passes through the modules",
            "gains control of the bus"
          ],
          "rows": [
            [
              "Daisy chain",
              "الإشارة تعدّي عليهم بالترتيب",
              "الـCPU يبعت Interrupt Acknowledge، والإشارة تعدّي من جهاز للي بعده لحد ما توصل للي نادى. يوقفها ويرد بالـVector بتاعه.",
              "A hardware poll. The interrupt acknowledge propagates through the modules until it gets to the requesting one, which responds with its vector."
            ],
            [
              "Bus arbitration",
              "خد الـBus الأول",
              "الجهاز لازم ياخد الـBus قبل ما ينادي، والـBus بياخده واحد بس. فلما الـCPU يرد، الجهاز يبعت الـVector بتاعه.",
              "The module must first gain control of the bus before it can raise the interrupt request line. It then places its vector on the data lines."
            ]
          ]
        },
        {
          "term": "8259A and 8255A examples",
          "titleAr": "مثالين من الكتاب",
          "ar": "الـ**8259A** شغلته الـInterrupts بس. بنوصّل عليه لحد 8 أجهزة، وهو يختار اللي أولويته أعلى ويبلّغ الـCPU.\nوالـ**8255A** حاجة تانية: I/O Module جاهز بنوصّل عليه أجهزة زي الكيبورد والشاشة.",
          "en": "8259A is an interrupt controller: it accepts requests from up to eight modules and signals the one with the highest priority.\n8255A is a general-purpose I/O module (programmable peripheral interface).",
          "keys": [
            "interrupt controller",
            "general-purpose I/O module"
          ]
        }
      ],
      "takeaway": "الأربعة: Multiple lines، وSoftware poll، وDaisy chain، وBus arbitration. وآخر اتنين فيهم Vector.",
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
          "how": "سلك لكل واحد، أو لف واسأل.",
          "cues": [
            "Separate lines",
            "Ask each one"
          ],
          "answer": "Multiple interrupt lines: separate lines to the processor.\nSoftware poll: a routine polls each module."
        },
        {
          "label": "Daisy chain and bus arbitration",
          "titleAr": "اختيار الجهاز بالهاردوير",
          "how": "إشارة ماشية في صف، أو خد الـBus الأول.",
          "cues": [
            "Acknowledge",
            "Bus",
            "Vector"
          ],
          "answer": "Daisy chain: the acknowledge passes through the modules until the requester sends its vector.\nBus arbitration: the module gains the bus first, then raises the request."
        },
        {
          "label": "8259A and 8255A examples",
          "titleAr": "متحكّم مقاطعات مش هو واجهة المنافذ",
          "how": "واحد للـInterrupts، وواحد بنوصّل عليه الأجهزة.",
          "cues": [
            "Interrupt controller",
            "I/O module"
          ],
          "answer": "8259A is an interrupt controller; 8255A is a general-purpose I/O module."
        }
      ],
      "examFocus": "كلمة determine which device معناها الأربع طرق دول، مش خطوات خدمة الـInterrupt.",
      "examTip": "acknowledge propagates يعني Daisy chain. وgain control of the bus يعني Bus arbitration.",
      "walk": {
        "ref": "c7-pr-4",
        "cue": "",
        "reason": "الـCPU بيبعت Acknowledge، والإشارة بتعدّي على الأجهزة بالترتيب لحد اللي نادى.",
        "contrast": "What does the requesting module place on the data lines?",
        "tip": "الـAcknowledge جاي من الـCPU، والـVector هو رد الجهاز.",
        "contrastResult": "Its vector"
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "Identifying the Interrupting Device",
          "titleAr": "أربع طرق",
          "asks": [
            "c7-dr-6"
          ],
          "hint": "السؤال مش كاتب رقم، بس الإجابة أربع طرق. اكتب اسم كل واحدة وسطر صغير.",
          "terms": [
            "Multiple lines and software polling",
            "Daisy chain and bus arbitration"
          ]
        },
        {
          "title": "Two Real Chips",
          "titleAr": "شكلهم في الواقع",
          "terms": [
            "8259A and 8255A examples"
          ]
        }
      ]
    },
    {
      "id": "io-dma",
      "section": "7.5",
      "title": "Direct Memory Access",
      "enTitle": "Direct Memory Access",
      "titleAr": "النقل من غير الـCPU",
      "openingQuestion": "لو عندنا ملف كبير، الـCPU ينقله كلمة كلمة؟",
      "intro": "في الطريقتين اللي فاتوا كل Word بتعدّي على الـCPU، وده معناه كذا أمر لكل Word. ولو الـData كتير هيفضل مشغول بالنقل.\nالـ**DMA Module** وحدة بتنقل بداله. الـCPU يديها المعلومات مرة واحدة ويكمّل شغله، وهي تنقل الـBlock كله بين الجهاز والـMemory، وتناديه لما تخلص.",
      "bridge": "مع الـInterrupt الـCPU بطّل يستنى، بس لسه بينقل كل Word بنفسه. الـDMA بيشيل عنه دي كمان.",
      "subheading": "How it works",
      "subheadingAr": "طب والـBus؟ ما الاتنين محتاجينه",
      "idea": "ساعات الـDMA بياخد الـBus لدورة واحدة، والـCPU يستنى لحد ما يخلص. ده اسمه **Cycle Stealing**. وخد بالك إنه مش Interrupt: الـCPU مش بيسيب برنامجه ولا بيحفظ حاجة، هو بس بيقف لحظة.",
      "termTitle": "Direct Memory Access in detail",
      "termTitleAr": "النقل المباشر بين الجهاز والذاكرة بالتفصيل",
      "terms": [
        {
          "term": "Initialization and completion",
          "titleAr": "البداية والنهاية",
          "ar": "الـCPU بيبعت أربع معلومات: قراية ولا كتابة، وعنوان الجهاز، وأول مكان في الـMemory، وعدد الـWords. وبعدها يكمّل شغله.\nولما النقل كله يخلص، الـDMA يبعت Interrupt واحد.",
          "en": "The processor sends: read or write, the address of the I/O device, the starting location in memory, and the number of words.\nWhen the whole transfer is complete, the DMA module sends an interrupt.",
          "keys": [
            "read or write",
            "the address of the I/O device",
            "the starting location in memory",
            "the number of words",
            "When the whole transfer is complete"
          ]
        },
        {
          "term": "Bus ownership and cycle stealing",
          "titleAr": "كل Word بتاخد الـBus كام مرة؟",
          "ar": "لو الـDMA والـI/O منفصلين على نفس الـBus، كل Word بتعدّي عليه مرتين: من الجهاز للـDMA، وبعدها من الـDMA للـMemory.\nولو الـDMA مدموج مع الـI/O، أو ليهم Bus لوحدهم، كل Word بتعدّي على الـSystem Bus مرة واحدة.",
          "en": "Cycle stealing: the DMA module makes the processor pause for one bus cycle. It is not an interrupt.\nDetached DMA: two bus cycles for each word.\nIntegrated DMA and I/O: one system-bus cycle for each word.",
          "keys": [
            "pause for one bus cycle",
            "two bus cycles",
            "one system-bus cycle"
          ]
        },
        {
          "term": "Intel 8237A fly-by example",
          "titleAr": "مثال من الكتاب",
          "ar": "أربع إشارات بالترتيب:\n**DREQ**: الجهاز يقول للـDMA أنا عايز أنقل.\n**HRQ**: الـDMA يطلب الـBus من الـCPU.\n**HLDA**: الـCPU يوافق.\n**DACK**: الـDMA يقول للجهاز ابدأ.\nواسمه **Fly-by** لأن الـData بتعدّي بين الجهاز والـMemory على طول، ومش بتدخل جوّه الـChip.",
          "en": "DREQ → HRQ → HLDA → DACK.\nFly-by means that the data do not pass through the DMA chip and are not stored in it.",
          "keys": [
            "do not pass through the DMA chip"
          ]
        }
      ],
      "takeaway": "الـCPU بيشتغل في الأول وفي الآخر بس. وCycle Stealing يعني دورة واحدة من الـBus، مش Interrupt.",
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
          "how": "اتجاه، وجهاز، وبداية، وعدد. وفي الآخر Interrupt.",
          "cues": [
            "Direction",
            "Device",
            "Start",
            "Count"
          ],
          "answer": "The processor sends read or write, the device address, the starting memory location and the number of words. The DMA module interrupts it when the transfer is complete."
        },
        {
          "label": "Bus ownership and cycle stealing",
          "titleAr": "ليه المعالج ممكن يتأخر رغم إنه مش بينسخ؟",
          "how": "بياخد دورة، والـCPU يقف لحظة.",
          "cues": [
            "One bus cycle",
            "Not an interrupt"
          ],
          "answer": "The DMA module makes the processor pause for one bus cycle. It is not an interrupt."
        },
        {
          "label": "Intel 8237A fly-by example",
          "titleAr": "مسار القيمة غير مسار إشارات التحكم",
          "how": "الـData بتعدّي من برّه الـChip.",
          "cues": [
            "DREQ",
            "HRQ",
            "HLDA",
            "DACK"
          ],
          "answer": "The data move between the device and memory without passing through the DMA chip."
        }
      ],
      "examFocus": "الجزء ده بيكمّل إجابة سؤال الميد عن التلات طرق. احفظ الأربع معلومات اللي الـCPU بيبعتهم.",
      "examTip": "لو قال entire block أو without going through the processor يبقى DMA.",
      "walk": {
        "ref": "c7-pr-5",
        "cue": "",
        "reason": "fly-by يعني الـData بتعدّي جنب الـChip ومش بتدخلها، فهي ماشية بين الجهاز والـMemory على طول.",
        "contrast": "When does the DMA module interrupt the processor?",
        "tip": "Interrupt واحد في الآخر، مش مع كل Word.",
        "contrastResult": "When the whole transfer is complete"
      },
      "leadFigure": "7.13",
      "pastRefs": [],
      "groups": [
        {
          "title": "What the CPU Sends to the DMA",
          "titleAr": "أربع معلومات",
          "terms": [
            "Initialization and completion"
          ]
        },
        {
          "title": "Sharing the Bus",
          "titleAr": "الـDMA والـCPU على نفس الـBus",
          "terms": [
            "Bus ownership and cycle stealing"
          ]
        },
        {
          "title": "The Intel 8237A",
          "titleAr": "الإشارات بالترتيب",
          "terms": [
            "Intel 8237A fly-by example"
          ]
        }
      ]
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
      "تلات أنواع أجهزة: **Human readable** مع الإنسان، و**Machine readable** مع المعدات، و**Communication** مع جهاز بعيد.\nوالـ**IRA** كود من 7 bits، يعني 128 حرف.",
      "Classify a device by who or what it communicates with."
    ],
    [
      "I/O Module Functions",
      "الـ**I/O Module** وسيط بين الـBus والجهاز، وليه خمس وظايف: ينظّم التوقيت، ويكلّم الـCPU، ويكلّم الجهاز، ويحتفظ بالـData شوية، ويكتشف الأخطاء.",
      "The I/O module hides the details of each device from the processor."
    ],
    [
      "Programmed I/O and Addressing",
      "**Programmed I/O**: الـCPU بيستنى وبينقل. **Interrupt-driven**: مش بيستنى بس بينقل. **DMA**: لا بيستنى ولا بينقل.\nوعناوين الأجهزة مع الـMemory في **Memory-mapped**، ولوحدها في **Isolated**.",
      "Programmed I/O: the CPU waits and moves the data. Interrupt-driven I/O: it moves the data without waiting. DMA: it does neither."
    ],
    [
      "Interrupt-driven I/O and Identification",
      "الـCPU بيعرف الجهاز اللي نادى بأربع طرق: سلك لكل جهاز، أو يلف يسألهم، أو إشارة تعدّي عليهم بالترتيب، أو الجهاز ياخد الـBus الأول.\nوفي آخر اتنين الجهاز بيبعت **Vector** يعرّف نفسه.",
      "Four techniques: multiple interrupt lines, software poll, daisy chain and bus arbitration."
    ],
    [
      "Direct Memory Access",
      "الـCPU بيدّي الـ**DMA** أربع معلومات: الاتجاه، والجهاز، وعنوان البداية، والعدد. والـDMA ينقل الـBlock كله ويبعت Interrupt في الآخر.\nو**Cycle Stealing** يعني بياخد الـBus لدورة واحدة.",
      "The processor is involved only at the beginning and end of the transfer."
    ]
  ],
  "overview": {
    "title": "How the CPU works with devices",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "الكيبورد والشاشة والـDisk كل واحد فيهم بيشتغل بطريقة وسرعة مختلفة، وكلهم أبطأ بكتير من الـCPU. فمش بنوصّلهم على الـBus على طول، بنحط بينهم وسيط اسمه **I/O Module**.",
      "وأهم حاجة في الفصل هي التلات طرق اللي بننقل بيهم الـData، والفرق بينهم إن الـCPU بيتعب قد إيه. السؤال ده جه في الميد بـ6 درجات، وموجود في الشيت كمان."
    ],
    "english": "A module connects each device to the system, and three techniques move the data."
  },
  "figures": {
    "7.3": {
      "number": "7.3",
      "title": "I/O module structure"
    },
    "7.13": {
      "number": "7.13",
      "title": "DMA and interrupt breakpoints"
    },
    "7.4": {
      "number": "7.4",
      "title": "Three techniques for input of a block of data"
    }
  },
  "videoCoverage": {
    "note": "الفيديوهات بتشرح التلات طرق ومثالين للـChips. كود الـIRA ووظايف الـI/O Module وإزاي نعرف الجهاز اللي نادى، دول في الشيت، فخدهم من الشرح هنا.",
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
  "scopeNote": "من أول الفصل لحد آخر 14.4، يعني صفحات الكتاب من 489 لحد 514. الـx86 والـARM اللي بعدهم مش معانا. الشيت عليه 7 أسئلة، ومنهم مسألة الـSpeedup اللي جت في الميد.",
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
      "titleAr": "أنواع الـRegisters",
      "openingQuestion": "ليه الـCPU محتاج Registers والـMemory موجودة؟",
      "intro": "الـMain Memory بعيدة وبطيئة بالنسبة للـCPU. لو راحلها مع كل رقم هيضيّع وقت كبير. فعنده جوّاه أماكن تخزين صغيرة وسريعة جدًا اسمها **Registers**.\nوالـRegisters نوعين. نوع المبرمج بيستخدمه في البرنامج، واسمه **User-visible**. ونوع الـCPU بيستخدمه عشان يدير شغله، واسمه **Control and status**. ودول إجابة أول سؤال في الشيت.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "والـFlags دي إيه؟",
      "idea": "بعد كل عملية حسابية، الـCPU بيعلّم كام Bit بتوصف النتيجة: طلعت صفر؟ طلعت سالب؟ حصل Overflow؟ دي اسمها **Condition Codes** أو **Flags**. وأمر زي Jump if zero بيبص عليها ويقرر يقفز ولا لأ.",
      "termTitle": "Processor Organization and Registers in detail",
      "termTitleAr": "تنظيم المعالج وأدوار التخزين السريع بالتفصيل",
      "terms": [
        {
          "term": "User-visible registers",
          "titleAr": "المبرمج بيستخدمها",
          "ar": "المبرمج بيحط فيها الأرقام اللي شغّال عليها، بدل ما يرجع للـMemory كل شوية. منها **General purpose** لأي حاجة، و**Data** للقيم، و**Address** للعناوين.",
          "en": "Enable the machine- or assembly-language programmer to minimize main memory references by optimizing the use of registers.",
          "keys": [
            "minimize main memory references"
          ]
        },
        {
          "term": "Condition codes and PSW",
          "titleAr": "الـFlags، والـRegister اللي فيه الـFlags",
          "ar": "الـCondition Codes معلومات صغيرة عن آخر نتيجة، والـPSW هو الـRegister اللي متجمّعة فيه مع باقي معلومات الحالة.",
          "en": "Condition codes: bits set by the processor hardware as the result of operations.\nPSW: a register that contains condition codes plus other status information.",
          "keys": [
            "as the result of operations",
            "condition codes plus other status information"
          ],
          "rows": [
            [
              "Condition codes (flags)",
              "بتوصف النتيجة",
              "الـCPU بيعلّمها لوحده بعد العملية: الناتج صفر، أو سالب، أو فيه Carry، أو حصل Overflow. وبعدها أمر الـBranch بيبص عليها ويقرر.",
              "Bits set by the processor hardware as the result of operations.\nThey are tested by a conditional branch instruction."
            ],
            [
              "Program status word (PSW)",
              "المكان اللي متجمّعة فيه",
              "فيه الـCondition Codes، ومعاها حالة الـCPU: الـInterrupts مسموحة ولا لأ، وإحنا في Supervisor Mode ولا User Mode.",
              "A register (or set of registers) that contains condition codes plus other status information.\nExamples: interrupt enable, supervisor mode."
            ]
          ]
        },
        {
          "term": "Control and status registers",
          "titleAr": "الـCPU بيستخدمها",
          "ar": "الـControl Unit بتستخدمها عشان تدير التنفيذ، ونظام التشغيل كمان. وأهمهم الأربعة اللي عرفناهم قبل كده: الـPC والـIR والـMAR والـMBR.",
          "en": "Used by the control unit to control the operation of the processor, and by operating system programs to control the execution of programs.",
          "keys": [
            "control the operation of the processor",
            "control the execution of programs"
          ]
        },
        {
          "term": "8086 and other organizations",
          "titleAr": "الأربعة ووظايفهم",
          "ar": "الأسامي بتختلف من CPU للتاني، فاكتب إنك بتستخدم مثال **8086**. كل واحد من الأربعة 16 bits، وبيتقسم نصين: حرف **H** للـ8 اللي فوق، وحرف **L** للـ8 اللي تحت. يعني أقل 8 bits في DX اسمهم **DL**.",
          "en": "AX: accumulator, used for arithmetic.\nBX: base, holds a base address.\nCX: count, used as a loop counter.\nDX: data, holds data and I/O port addresses.",
          "keys": [
            "accumulator",
            "base",
            "count",
            "data"
          ],
          "rows": [
            [
              "AX",
              "للحساب",
              "اسمه Accumulator. عمليات زي الضرب والقسمة بتستخدمه لوحدها.",
              "Accumulator: arithmetic operations."
            ],
            [
              "BX",
              "لبداية العنوان",
              "اسمه Base. بيشيل عنوان بنبدأ منه في الـMemory.",
              "Base: holds a base address."
            ],
            [
              "CX",
              "للعدّ",
              "اسمه Count. بيعدّ لفّات الـLoop.",
              "Count: loop counter."
            ],
            [
              "DX",
              "للـData",
              "اسمه Data. بيشيل Data زيادة مع AX، وعنوان الـI/O Port.",
              "Data: extra data, and I/O port addresses."
            ]
          ]
        }
      ],
      "takeaway": "User-visible للمبرمج عشان يقلّل الرجوع للـMemory. وControl and status للـCPU عشان يدير التنفيذ. والـFlags متجمّعة في الـPSW.",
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
          "how": "المبرمج بيستخدمها، والفايدة إنه يقلّل مشاوير الـMemory.",
          "cues": [
            "Programmer",
            "Fewer memory references"
          ],
          "answer": "Enable the programmer to minimize main memory references."
        },
        {
          "label": "Condition codes and PSW",
          "titleAr": "النتيجة معرفتنا إيه غير القيمة؟",
          "how": "الـFlags بتوصف النتيجة، والـPSW بيجمعها.",
          "cues": [
            "Flags",
            "Status register"
          ],
          "answer": "Condition codes: bits set by the hardware as the result of operations.\nPSW: a register with condition codes plus other status information."
        },
        {
          "label": "Control and status registers",
          "titleAr": "متابعة عنوان التنفيذ وحالته",
          "how": "بتدير الشغل: الـPC والـIR والـMAR والـMBR.",
          "cues": [
            "PC",
            "IR",
            "MAR",
            "MBR"
          ],
          "answer": "Used by the control unit to control the operation of the processor, and by the operating system to control the execution of programs."
        },
        {
          "label": "8086 and other organizations",
          "titleAr": "أسماء مرتبطة بمعمارية معيّنة",
          "how": "حساب، وبداية عنوان، وعدّ، وData.",
          "cues": [
            "AX",
            "BX",
            "CX",
            "DX"
          ],
          "answer": "AX: accumulator.\nBX: base.\nCX: count.\nDX: data."
        }
      ],
      "examFocus": "الجزء ده عليه تلات أسئلة في الشيت، وواحد في الميد، واتنين في الفاينل. وكلهم إجابات قصيرة.",
      "examTip": "flags وinterrupt enable مع بعض يعني PSW. وminimize memory references يعني User-visible.",
      "walk": {
        "ref": "c14-pr-1",
        "cue": "",
        "reason": "all-zero result يعني الناتج كله أصفار، فاللي بيتعلّم هو الـZero Flag.",
        "contrast": "Which flag contains the sign bit of the result?",
        "tip": "هنا بيسأل عن إشارة الناتج: موجب ولا سالب.",
        "contrastResult": "Sign"
      },
      "pastRefs": [
        "mid-2026-q5",
        "final-dec-2025-q1-8",
        "final-dec-2025-q2-a"
      ],
      "groups": [
        {
          "title": "Two Roles of Registers",
          "titleAr": "نوعين",
          "asks": [
            "c14-dr-1"
          ],
          "hint": "roles يعني أدوار. اكتب النوعين، وجنب كل واحد بيعمل إيه.",
          "terms": [
            "User-visible registers",
            "Control and status registers"
          ]
        },
        {
          "title": "Condition Codes and the PSW",
          "titleAr": "الـFlags ومكانها",
          "asks": [
            "c14-dr-2",
            "c14-dr-3"
          ],
          "hint": "سؤالين ورا بعض: الأول الـFlags بتعمل إيه، والتاني الـRegister اللي بيجمعها.",
          "terms": [
            "Condition codes and PSW"
          ]
        },
        {
          "title": "General-purpose Registers of the 8086",
          "titleAr": "سؤال الفاينل",
          "asks": [
            "final-dec-2025-q2-a"
          ],
          "hint": "الأربع أسامي، وجنب كل اسم وظيفته في كلمتين.",
          "terms": [
            "8086 and other organizations"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q5",
          "why": "condition codes ومعاهم interrupt-enable في مكان واحد، ده الـPSW. الـMAR بيشيل عنوان بس، والـALU بيحسب ومش بيخزّن."
        },
        {
          "id": "final-dec-2025-q1-8",
          "why": "حرف L يعني Low، فأقل 8 bits في DX اسمهم DL. وDH هو النص اللي فوق. أما DI فده Register تاني خالص."
        }
      ]
    },
    {
      "id": "subcycles",
      "section": "14.3",
      "title": "Fetch, Indirect and Interrupt Data Flow",
      "enTitle": "Fetch, Indirect and Interrupt Data Flow",
      "titleAr": "حركة الـData في كل دورة",
      "openingQuestion": "القيمة بتمشي من فين لفين في كل دورة؟",
      "intro": "لما السؤال يقول **data flow** فهو عايز حركة: مين بيدّي مين، وبالترتيب. مش عايز تعريف للدورة.\nوعندنا تلات دورات. الـ**Fetch** بتجيب الأمر. والـ**Indirect** بتجيب عنوان القيمة، لو الأمر مش كاتبه على طول. والـ**Interrupt** بتحفظ مكان الرجوع وتروح للـHandler.",
      "bridge": "عرفنا كل Register بيعمل إيه. هنا هنشوف القيمة بتتنقل بينهم بأي ترتيب.",
      "subheading": "How it works",
      "subheadingAr": "قاعدة واحدة بتتكرر في التلاتة",
      "idea": "أي قراية من الـMemory شكلها واحد: العنوان يروح للـ**MAR**، والقيمة ترجع في الـ**MBR**. فاسأل نفسك: العنوان جاي منين؟ واللي رجع رايح فين؟ وهتكتب الدورة كلها من غير حفظ.",
      "termTitle": "Fetch, Indirect and Interrupt Data Flow in detail",
      "termTitleAr": "مسار العنوان والمحتوى في كل دورة بالتفصيل",
      "terms": [
        {
          "term": "Fetch data flow",
          "titleAr": "نجيب الأمر",
          "ar": "1. الـPC فيه عنوان الأمر الجاي، فبيتنقل للـMAR.\n2. الـControl Unit بتطلب قراية، والأمر بيرجع في الـMBR.\n3. الـPC بيزيد 1 عشان يشاور على اللي بعده.\n4. الأمر بيتنقل من الـMBR للـIR.",
          "en": "PC → MAR.\nMemory read → MBR.\nPC + 1 → PC.\nMBR → IR.",
          "keys": [
            "PC → MAR",
            "Memory read → MBR",
            "PC + 1 → PC",
            "MBR → IR"
          ]
        },
        {
          "term": "Indirect data flow",
          "titleAr": "نجيب عنوان القيمة",
          "ar": "1. جزء العنوان اللي مكتوب في الأمر بيتنقل للـMAR.\n2. الـControl Unit بتطلب قراية.\n3. اللي بيرجع في الـMBR هو عنوان القيمة، مش القيمة نفسها.",
          "en": "Address field of the instruction → MAR.\nMemory read → MBR.\nThe MBR now contains the address of the operand.",
          "keys": [
            "Address field of the instruction → MAR",
            "Memory read → MBR",
            "address of the operand"
          ]
        },
        {
          "term": "Interrupt data flow",
          "titleAr": "نحفظ الرجوع ونروح للـHandler",
          "ar": "1. الـPC بيتنقل للـMBR، لأنه عنوان الرجوع اللي لازم نحفظه.\n2. الـMAR بياخد عنوان المكان اللي هنحفظ فيه.\n3. الـMBR بيتكتب في الـMemory.\n4. الـPC بياخد عنوان الـInterrupt Routine، فالـFetch الجاي يبدأ منها.",
          "en": "PC → MBR.\nSave address → MAR.\nMBR → memory (write).\nInterrupt routine address → PC.",
          "keys": [
            "PC → MBR",
            "Save address → MAR",
            "MBR → memory",
            "Interrupt routine address → PC"
          ]
        }
      ],
      "takeaway": "Fetch: العنوان من الـPC. وIndirect: العنوان من الأمر نفسه. وInterrupt: الـPC بيتحفظ الأول، وبعدها يتغيّر.",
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
          "how": "العنوان من الـPC، واللي رجع رايح للـIR.",
          "cues": [
            "PC → MAR",
            "Memory → MBR",
            "PC + 1",
            "MBR → IR"
          ],
          "answer": "PC → MAR; memory read → MBR; PC + 1 → PC; MBR → IR."
        },
        {
          "label": "Indirect data flow",
          "titleAr": "جلب العنوان الفعلي",
          "how": "العنوان من الأمر، واللي رجع عنوان تاني.",
          "cues": [
            "Address field → MAR",
            "Memory → MBR"
          ],
          "answer": "Address field of the instruction → MAR; memory read → MBR, which now contains the address of the operand."
        },
        {
          "label": "Interrupt data flow",
          "titleAr": "حفظ الرجوع قبل التحويل",
          "how": "احفظ الـPC، وبعدها غيّره.",
          "cues": [
            "PC → MBR",
            "Save address → MAR",
            "Write",
            "New PC"
          ],
          "answer": "PC → MBR; save address → MAR; MBR → memory; interrupt routine address → PC."
        }
      ],
      "examFocus": "السؤال ده جه في الميد بـ4 درجات، وموجود في الشيت. اكتب أسهم بالترتيب، مش فقرة كلام.",
      "examTip": "الترتيب مهم في الـInterrupt: لو غيّرت الـPC قبل ما تحفظه، مكان الرجوع ضاع.",
      "walk": {
        "ref": "c14-pr-2",
        "cue": "",
        "reason": "الـIndirect بتجيب العنوان الحقيقي بس. القيمة نفسها بتتجاب بعد كده في الـExecute.",
        "contrast": "What is saved during the interrupt cycle?",
        "tip": "عشان الـCPU يعرف يرجع لنفس المكان بعد الـInterrupt.",
        "contrastResult": "The contents of the PC"
      },
      "pastRefs": [
        "mid-2026-q7",
        "mid-2026-q12"
      ],
      "groups": [
        {
          "title": "Data Flow in Three Cycles",
          "titleAr": "الأسهم بالترتيب",
          "asks": [
            "c14-dr-4"
          ],
          "also": [
            "mid-2026-q12"
          ],
          "hint": "كل دورة أربع سطور أو أقل، وكل سطر سهم. الميد طلب الـFetch والـInterrupt بس، والشيت طلب التلاتة.",
          "terms": [
            "Fetch data flow",
            "Indirect data flow",
            "Interrupt data flow"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q7",
          "why": "الـIndirect Cycle شغلتها تجيب عنوان القيمة قبل التنفيذ، فالجملة صح. لو قال إنها بتجيب القيمة نفسها كانت تبقى غلط."
        }
      ]
    },
    {
      "id": "pipeline",
      "section": "14.4",
      "title": "Pipelining and Hazards",
      "enTitle": "Pipelining and Hazards",
      "titleAr": "كذا أمر في نفس الوقت",
      "openingQuestion": "ليه نستنى الأمر يخلص قبل ما نبدأ في اللي بعده؟",
      "intro": "تخيّل الغسيل: غسّالة، وبعدها مجفف، وبعدها مكواة. مش هتستنى أول كمية تتكوي عشان تحط التانية في الغسّالة. أول ما الغسّالة تفضى بتحط اللي بعدها.\nالـ**Pipeline** نفس الفكرة. تنفيذ الأمر متقسّم مراحل، وكل مرحلة شغّالة على أمر مختلف. الأمر الواحد لسه بياخد نفس الوقت، بس بقى كل دورة يخلص أمر.",
      "bridge": "لحد هنا الـCPU كان بيخلّص أمر وبعدها يبدأ في التاني. هنا هيبدأ في التاني والأول لسه شغّال.",
      "subheading": "How it works",
      "subheadingAr": "وإيه اللي بيعطّله؟",
      "idea": "ساعات أمر لازم يستنى، فالـPipeline يقف دورة أو أكتر. ده اسمه **Hazard**، وليه تلات أسباب: اتنين عايزين نفس الجهاز، أو أمر محتاج نتيجة لسه ماطلعتش، أو مش عارفين الأمر الجاي هييجي منين.",
      "termTitle": "Pipelining and Hazards in detail",
      "termTitleAr": "تداخل الأوامر وإيه اللي ممكن يعطّله بالتفصيل",
      "terms": [
        {
          "term": "Stage timing and overlap",
          "titleAr": "المراحل الستة",
          "ar": "نجيب الأمر، ونفهمه، ونحسب عناوين القيم، ونجيب القيم، وننفّذ، ونكتب الناتج.\nوكل المراحل بتتحرك مع بعض، فالـClock لازم يكفي أبطأ مرحلة فيهم.",
          "en": "FI: fetch instruction.\nDI: decode instruction.\nCO: calculate operands.\nFO: fetch operands.\nEI: execute instruction.\nWO: write operand.",
          "keys": []
        },
        {
          "term": "Structural hazard",
          "titleAr": "اتنين على نفس الجهاز",
          "ar": "أمرين محتاجين نفس الحاجة في نفس الدورة. أشهر مثال: الـMemory ليها باب واحد، وأمر بيقرا منها قيمة، وأمر تاني عايز يعمل منها Fetch. التاني هيستنى دورة.",
          "en": "Definition: two or more instructions in the pipeline need the same resource.\nExample: an instruction fetch and an operand read need the same single-port memory in the same cycle.",
          "keys": [
            "need the same resource",
            "same single-port memory"
          ]
        },
        {
          "term": "Data hazard",
          "titleAr": "النتيجة لسه ماطلعتش",
          "ar": "أمر محتاج نتيجة أمر قبله، والنتيجة لسه ماتكتبتش. زي إن الأول بيجمع في EAX، والتاني عايز يقرا EAX على طول. فالتاني يستنى لحد ما الأول يكتب.\nوالنوع ده اسمه **RAW**، يعني Read After Write. وفيه كمان WAR وWAW، ودول بيظهروا لما الأوامر متبقاش ماشية بالترتيب.",
          "en": "Definition: an instruction needs the result of a previous instruction that is still in the pipeline.\nExample: ADD EAX, EBX then SUB ECX, EAX. SUB needs EAX before ADD has written it.",
          "keys": [
            "the result of a previous instruction",
            "before ADD has written it"
          ]
        },
        {
          "term": "Control hazard",
          "titleAr": "مش عارفين الأمر الجاي",
          "ar": "مع الـBranch مش بنعرف الأمر الجاي غير لما الـBranch يتنفّذ. فلو الـPipeline خمّن غلط، الأوامر اللي جابها بتترمي ويبدأ من المكان الصح. والجزء اللي بعد ده كله عن حلها.",
          "en": "Definition: the pipeline makes the wrong decision on a branch prediction and brings in instructions that must be discarded.\nOther name: branch hazard.",
          "keys": [
            "wrong decision on a branch prediction",
            "must be discarded"
          ]
        }
      ],
      "takeaway": "Structural: نفس الجهاز. وData: نتيجة لسه ماطلعتش. وControl: مش عارفين الأمر الجاي.",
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
          "how": "هات، وافهم، واحسب العناوين، وهات القيم، ونفّذ، واكتب.",
          "cues": [
            "FI",
            "DI",
            "CO",
            "FO",
            "EI",
            "WO"
          ],
          "answer": "Fetch instruction, decode instruction, calculate operands, fetch operands, execute instruction, write operand."
        },
        {
          "label": "Structural hazard",
          "titleAr": "اتنين محتاجين نفس المورد",
          "how": "اتنين قدام باب واحد.",
          "cues": [
            "Same resource",
            "Single-port memory"
          ],
          "answer": "Two or more instructions need the same resource. Example: an instruction fetch and an operand read need the same single-port memory."
        },
        {
          "label": "Data hazard",
          "titleAr": "قيمة مطلوبة لسه مش جاهزة",
          "how": "مستنّي نتيجة اللي قبله.",
          "cues": [
            "Result not ready",
            "ADD then SUB"
          ],
          "answer": "An instruction needs the result of a previous instruction still in the pipeline. Example: ADD EAX, EBX then SUB ECX, EAX."
        },
        {
          "label": "Control hazard",
          "titleAr": "مش عارفين عنوان الجاي",
          "how": "مفترق طرق، وخمّنا غلط.",
          "cues": [
            "Branch",
            "Discard"
          ],
          "answer": "The pipeline makes the wrong decision on a branch prediction, so the fetched instructions must be discarded."
        }
      ],
      "examFocus": "سؤال الـHazards جه في الميد وموجود في الشيت، والاتنين طالبين مثال. احفظ مثال الـMemory اللي ليها باب واحد، ومثال ADD وSUB.",
      "examTip": "same resource يعني Structural. وdepends on the result يعني Data.",
      "walk": {
        "ref": "c14-pr-3",
        "cue": "",
        "reason": "same memory port يعني خناقة على نفس الجهاز، مش على نتيجة. يبقى Structural.",
        "contrast": "SUB reads EAX before the previous ADD has written it. Which hazard is this?",
        "tip": "هنا المشكلة في القيمة نفسها: لسه ماتكتبتش.",
        "contrastResult": "Data hazard"
      },
      "leadFigure": "14.10",
      "pastRefs": [
        "mid-2026-q9",
        "mid-2026-q14"
      ],
      "groups": [
        {
          "title": "The Six Stages",
          "titleAr": "الأمر بيعدّي على إيه؟",
          "terms": [
            "Stage timing and overlap"
          ]
        },
        {
          "title": "Structural and Data Hazards",
          "titleAr": "سؤال الشيت والميد",
          "asks": [
            "c14-dr-5"
          ],
          "also": [
            "mid-2026-q14"
          ],
          "hint": "لكل واحد سطرين: تعريف، ومثال. السؤال طالب examples بالاسم، فمتنساش المثال.",
          "terms": [
            "Structural hazard",
            "Data hazard"
          ]
        },
        {
          "title": "Control Hazard",
          "titleAr": "مشكلة الـBranch",
          "terms": [
            "Control hazard"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q9",
          "why": "still in the pipeline يعني الأمر الأول لسه ماخلصش، والتاني محتاج نتيجته. ده تعريف الـData Hazard، فالجملة صح."
        }
      ]
    },
    {
      "id": "branch-handling",
      "section": "14.4",
      "title": "Conditional Branches",
      "enTitle": "Conditional Branches",
      "titleAr": "خمس حلول لمشكلة الـBranch",
      "openingQuestion": "قدامنا طريقين ومش عارفين هنمشي في أنهي، نعمل إيه؟",
      "intro": "مع الـConditional Branch قدامك طريقين: تكمّل بالترتيب، أو تروح للـTarget. ومش هتعرف الصح غير لما الـBranch يتنفّذ. ولو وقفت تستنى، الـPipeline هيفضى.\nفالـCPU يا إما يجهّز الطريقين، يا إما يخمّن واحد فيهم، يا إما يشتغل في حاجة مفيدة لحد ما يعرف.",
      "bridge": "عرفنا إن الـBranch بيخلّينا مش عارفين الأمر الجاي منين. هنا خمس طرق بتقلّل الخسارة دي.",
      "subheading": "How it works",
      "subheadingAr": "الخمسة في خمس سطور",
      "idea": "امشي في الطريقين مع بعض: **Multiple streams**.\nهات أمر الـTarget وخلّيه جاهز: **Prefetch branch target**.\nاحتفظ بآخر أوامر جبناها: **Loop buffer**.\nخمّن وامشي: **Branch prediction**.\nاشتغل في حاجة مفيدة لحد ما نعرف: **Delayed branch**.",
      "termTitle": "Conditional Branches in detail",
      "termTitleAr": "المعالج يتعامل مع الفرع الشرطي إزاي؟ بالتفصيل",
      "terms": [
        {
          "term": "Multiple streams and prefetch target",
          "titleAr": "نستعد للطريق التاني",
          "ar": "الاتنين بيستعدوا قبل ما نعرف القرار. الأولى بتمشي في الطريقين فعلًا، والتانية بتجيب أمر الـTarget وتحتفظ بيه بس.",
          "en": "Multiple streams: replicate the initial portions of the pipeline and fetch both instructions.\nPrefetch branch target: fetch the target early, in addition to the instruction following the branch.",
          "keys": [
            "fetch both instructions",
            "fetch the target early"
          ],
          "rows": [
            [
              "Multiple streams",
              "امشي في الاتنين",
              "بنكرر أول مراحل الـPipeline، ونجيب الأوامر من الطريقين مع بعض. العيب: زحمة على الـRegisters والـMemory، ولو جه Branch تاني محتاجين طريق زيادة.",
              "Replicate the initial portions of the pipeline and fetch both instructions, making use of two streams."
            ],
            [
              "Prefetch branch target",
              "جهّز الهدف",
              "بنكمّل بالترتيب عادي، وفي نفس الوقت نجيب أمر الـTarget ونحتفظ بيه. لو طلع إننا هنقفز هيبقى جاهز.",
              "The target of the branch is prefetched, in addition to the instruction following the branch. If the branch is taken, the target is ready."
            ]
          ]
        },
        {
          "term": "Loop buffer",
          "titleAr": "آخر أوامر جبناها",
          "ar": "Memory صغيرة وسريعة جدًا فيها آخر أوامر اتجابت. لو الـBranch راجع لأمر موجود فيها، ناخده منها على طول. وده ممتاز مع الـLoop، لأن نفس الأوامر بتتكرر.",
          "en": "A small, very-high-speed memory containing the n most recently fetched instructions. If the branch target is in the buffer, it is fetched from there.",
          "keys": [
            "n most recently fetched instructions"
          ]
        },
        {
          "term": "Static and dynamic prediction",
          "titleAr": "خمّن وامشي",
          "ar": "دي الـ**Branch prediction**. نخمّن طريق ونمشي فيه، ولو طلع غلط نرمي اللي جبناه ونرجع. الـStatic تخمينه ثابت، زي إننا دايمًا مش هنقفز. والـDynamic بيبص على اللي حصل قبل كده.",
          "en": "Static: predict never taken, predict always taken, or predict by opcode.\nDynamic: depends on the execution history.",
          "keys": [
            "execution history"
          ]
        },
        {
          "term": "Delayed branch",
          "titleAr": "أمر مفيد مكان الانتظار",
          "ar": "بنغيّر ترتيب الأوامر، ونحط بعد الـBranch أمر هيتنفّذ في كل الأحوال، قفزنا أو مقفزناش. فالوقت اللي بنستنى فيه القرار مش بيضيع.",
          "en": "Rearrange the instructions so that a useful instruction follows the branch and is executed whether or not the branch is taken.",
          "keys": [
            "a useful instruction follows the branch"
          ]
        }
      ],
      "takeaway": "الخمسة: Multiple streams، وPrefetch branch target، وLoop buffer، وBranch prediction، وDelayed branch.",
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
          "how": "الطريقين مع بعض، أو هدف القفزة جاهز.",
          "cues": [
            "Both paths",
            "Target ready"
          ],
          "answer": "Multiple streams: fetch both instructions using two streams.\nPrefetch branch target: fetch the target early, in addition to the next instruction."
        },
        {
          "label": "Loop buffer",
          "titleAr": "نحتفظ بأوامر الحلقة قريب",
          "how": "آخر أوامر جنبي، والـLoop بيكررهم.",
          "cues": [
            "Recent instructions",
            "Fast memory"
          ],
          "answer": "A small, very-high-speed memory containing the n most recently fetched instructions."
        },
        {
          "label": "Static and dynamic prediction",
          "titleAr": "توقّع ثابت أو مبني على تاريخ",
          "how": "تخمين ثابت، أو تخمين من اللي فات.",
          "cues": [
            "Fixed guess",
            "History"
          ],
          "answer": "Static: never taken, always taken, or by opcode.\nDynamic: depends on the execution history."
        },
        {
          "label": "Delayed branch",
          "titleAr": "نستغل خانة بعد الـBranch",
          "how": "مش بنستنى فاضيين، بنشتغل في أمر مفيد.",
          "cues": [
            "Rearrange",
            "Useful instruction"
          ],
          "answer": "Place a useful instruction after the branch; it is executed whether or not the branch is taken."
        }
      ],
      "examFocus": "اكتب الخمس أسامي الأول عشان متنساش حد، وبعدها ارجع واشرح كل واحد في سطر.",
      "examTip": "history يعني Dynamic prediction. وrecently fetched يعني Loop buffer. وtwo streams يعني Multiple streams.",
      "walk": {
        "ref": "c14-pr-4",
        "cue": "",
        "reason": "recent outcomes يعني بيبص على اللي حصل قبل كده، وده Dynamic.",
        "contrast": "Which approach fetches instructions from both possible paths?",
        "tip": "both paths يعني الطريقين مع بعض، من غير تخمين.",
        "contrastResult": "Multiple streams"
      },
      "pastRefs": [],
      "groups": [
        {
          "title": "Dealing with Conditional Branches",
          "titleAr": "الخمس طرق",
          "asks": [
            "c14-dr-6"
          ],
          "hint": "قال list and briefly explain: الخمس أسامي، وجنب كل واحد سطر. أول كارت فيه اتنين منهم.",
          "terms": [
            "Multiple streams and prefetch target",
            "Loop buffer",
            "Static and dynamic prediction",
            "Delayed branch"
          ]
        }
      ]
    },
    {
      "id": "pipeline-workshop",
      "section": "14.4",
      "title": "Worked Pipeline Speedup",
      "enTitle": "Worked Pipeline Speedup",
      "titleAr": "مسائل الـSpeedup",
      "openingQuestion": "الـPipeline أسرع بكام مرة؟",
      "intro": "المسألة دي جت في الشيت وفي الميد بنفس الأرقام. وحلها تلات خطوات: كام دورة من غير Pipeline، وكام دورة مع Pipeline، واقسم الأولى على التانية.\nومتخافش من رقم الـClock. بتحتاجه لو طلب الزمن، لكن الـSpeedup بيطلع من عدد الدورات بس، لأن الـClock واحد في الحالتين.",
      "bridge": "عرفنا إيه اللي بيعطّل الـPipeline. في المسألة بنفترض إن مفيش أي تعطيل، ونحسب أحسن مكسب ممكن.",
      "subheading": "How it works",
      "subheadingAr": "ليه مش بيطلع 5 بالظبط؟",
      "idea": "لأن أول أمر لازم يعدّي على الـ5 مراحل كلها قبل ما يخلص، وبعدها كل دورة بيخلص أمر. فالدورات هي 5 لأول أمر، ودورة لكل أمر من الباقيين. والـ5 دول بيخلّوا الناتج أقل حاجة بسيطة من عدد المراحل.",
      "termTitle": "Worked Pipeline Speedup in detail",
      "termTitleAr": "حل مسألة تسريع خط الأنابيب بالتفصيل",
      "terms": [
        {
          "term": "Finite-program speedup",
          "titleAr": "القانون",
          "ar": "n هو عدد الأوامر، وk هو عدد المراحل. من غير Pipeline كل أمر بياخد k دورات لوحده. ومع Pipeline أول أمر بياخد k، وكل أمر بعده بياخد دورة واحدة زيادة.",
          "en": "Without a pipeline: n × k cycles.\nWith a pipeline: k + (n − 1) cycles.\nSpeedup: cycles without the pipeline divided by cycles with it.",
          "keys": [
            "n × k",
            "k + (n − 1)"
          ],
          "math": "S=\\frac{n\\times k}{k+(n-1)}"
        }
      ],
      "takeaway": "احسب الدورات من غير Pipeline، واحسبها مع Pipeline، واقسم الأولى على التانية. والناتج بيقرّب من عدد المراحل.",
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
          "how": "اضرب للأولى، واجمع للتانية، واقسم.",
          "cues": [
            "n × k",
            "k + (n − 1)",
            "Divide"
          ],
          "answer": "Without a pipeline: n × k cycles.\nWith a pipeline: k + (n − 1) cycles.\nSpeedup: the first divided by the second."
        }
      ],
      "examFocus": "اكتب القانون الأول، وبعدها عوّض. ولو طلب الزمن، اضرب عدد الدورات في زمن الـClock.",
      "examTip": "الـSpeedup رقم من غير وحدة، ولازم يطلع أقل شوية من عدد المراحل.",
      "walk": {
        "ref": "c14-pr-5",
        "cue": "",
        "reason": "أول أمر بياخد 5 دورات لحد ما يخلص، والوقت ده اسمه Fill Time.",
        "contrast": "What does the speedup approach when the number of instructions is very large?",
        "tip": "مع أوامر كتير جدًا، أول 5 دورات مش بيفرقوا.",
        "contrastResult": "The number of stages, k"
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
      ],
      "groups": [
        {
          "title": "The Speedup Formula",
          "titleAr": "اللي هتعوّض فيه",
          "terms": [
            "Finite-program speedup"
          ]
        }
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
      "الـRegisters نوعين: **User-visible** للمبرمج عشان يقلّل الرجوع للـMemory، و**Control and status** للـCPU عشان يدير التنفيذ.\nوالـ**PSW** فيه الـCondition Codes ومعلومات عن حالة الـCPU.",
      "Registers minimize memory references and control the operation of the processor."
    ],
    [
      "Fetch, Indirect and Interrupt Data Flow",
      "**Fetch**: من الـPC للـMAR، والأمر يرجع في الـMBR ويروح للـIR، والـPC يزيد.\n**Indirect**: عنوان من الأمر للـMAR، وعنوان القيمة يرجع في الـMBR.\n**Interrupt**: الـPC يتحفظ في الـMemory، وبعدها ياخد عنوان الـHandler.",
      "Every memory access puts the address in the MAR and passes the contents through the MBR."
    ],
    [
      "Pipelining and Hazards",
      "الـ**Pipeline** بيشغّل كذا أمر مع بعض، وكل واحد في مرحلة. وبيعطّله تلات حاجات:\n**Structural** نفس الجهاز، و**Data** نتيجة لسه ماطلعتش، و**Control** مش عارفين الأمر الجاي.",
      "Each stage works on a different instruction; a hazard makes the pipeline stall."
    ],
    [
      "Conditional Branches",
      "خمس طرق: **Multiple streams** نمشي في الطريقين، و**Prefetch branch target** نجهّز الهدف، و**Loop buffer** نحتفظ بآخر أوامر، و**Branch prediction** نخمّن، و**Delayed branch** نحط أمر مفيد بعد الـBranch.",
      "Prepare both paths, guess one of them, or do useful work until the decision is known."
    ],
    [
      "Worked Pipeline Speedup",
      "من غير Pipeline محتاج `n × k` دورة، ومع Pipeline محتاج `k + (n − 1)` دورة. اقسم الأولى على التانية.\nوكل ما الأوامر تكتر، الناتج بيقرّب من عدد المراحل.",
      "The speedup approaches the number of stages when the program is long."
    ]
  ],
  "overview": {
    "title": "Inside the CPU: registers and the pipeline",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "الفصل ده نصين. النص الأول جوّه الـCPU: أنواع الـRegisters، والـData بتتحرك بينها إزاي في كل دورة. شوفنا جزء منه في Chapter 3، وهنا بتفصيل أكتر.",
      "والنص التاني عن الـ**Pipeline**: بدل ما الـCPU يخلّص أمر وبعدها يبدأ اللي بعده، بيشتغل على كذا أمر في نفس الوقت. وهنشوف إيه اللي بيعطّله، ونحسب المكسب، ودي مسألة الميد."
    ],
    "english": "Meet the registers, follow the data in each cycle, then overlap the instructions in a pipeline."
  },
  "problemsId": "pipeline-workshop",
  "figures": {
    "14.10": {
      "number": "14.10",
      "title": "Timing diagram for a pipeline"
    }
  },
  "videoCoverage": {
    "note": "فيديو عربي عن الـPSW، وفيديو إنجليزي عن الـHazards. حركة الـData في الدورات، وطرق التعامل مع الـBranch، ومسألة الـSpeedup، خدهم من الشرح هنا.",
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
  "scopeNote": "صفحات الكتاب من 708 لحد 720، ومعاهم تعريف الـHardwired Implementation لأنه سؤال 20.8 في الشيت. الشيت عليه 6 أسئلة، وكلهم نظري وإجاباتهم قصيرة.",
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
      "titleAr": "الأمر بيتقسم لخطوات صغيرة",
      "openingQuestion": "الأمر الواحد بيتنفّذ في خطوة ولا في خطوات؟",
      "intro": "البرنامج أوامر، وكل أمر ليه دورة. والدورة متقسّمة أجزاء: Fetch وIndirect وExecute وInterrupt. وكل جزء بيتعمل في خطوات صغيرة جدًا، كل خطوة بتنقل قيمة أو بتعمل حساب واحد.\nالخطوة الصغيرة دي اسمها **Micro-operation**، وهي أصغر حاجة الـCPU يقدر يعملها. زي إنه ينقل الـPC للـMAR.",
      "bridge": "",
      "subheading": "How it works",
      "subheadingAr": "ينفع خطوتين يحصلوا مع بعض؟",
      "idea": "ينفع، بس بشرطين.\nالأول الترتيب: لازم الـMAR ياخد العنوان قبل ما نقرا من الـMemory.\nوالتاني مفيش خناقة: مينفعش نكتب في Register ونقرا منه في نفس اللحظة.\nعشان كده في الـFetch بنقرا الأمر من الـMemory ونزوّد الـPC مع بعض، لأن واحدة منهم مش بتعطّل التانية.",
      "termTitle": "Micro-operations and Timing in detail",
      "termTitleAr": "الخطوات الصغيرة وتوقيت تنفيذها بالتفصيل",
      "terms": [
        {
          "term": "Program → instruction → micro-operations",
          "titleAr": "من الكبير للصغير",
          "ar": "البرنامج فيه أوامر، وكل أمر بيتنفّذ كسلسلة خطوات صغيرة ورا بعض. يعني الأمر هو الطلب، والـMicro-operations هي اللي بتنفّذه فعلًا.",
          "en": "Each instruction is executed as a sequence of micro-operations. Micro-operations are the functional, or atomic, operations of a processor.\nExample: MAR ← (PC).",
          "keys": [
            "a sequence of micro-operations",
            "atomic"
          ]
        },
        {
          "term": "Fetch, indirect and interrupt",
          "titleAr": "نفس الأسهم، بس بالوقت",
          "ar": "دي نفس حركة الـData اللي في Chapter 14، بس هنا كل خطوة ليها وقت: **t1**، وبعدها **t2**، وبعدها **t3**. واللي مكتوبين في نفس السطر بيحصلوا مع بعض.",
          "en": "Fetch: MAR ← (PC), then MBR ← Memory and PC ← (PC) + I, then IR ← (MBR).\nIndirect: MAR ← (IR(Address)), then MBR ← Memory, then IR(Address) ← (MBR(Address)).\nInterrupt: MBR ← (PC), then MAR ← Save_Address and PC ← Routine_Address, then Memory ← (MBR).",
          "keys": [
            "MAR ← (PC)",
            "MAR ← (IR(Address))",
            "MBR ← (PC)"
          ],
          "rows": [
            [
              "Fetch",
              "هات الأمر",
              "العنوان يروح للـMAR. وبعدها نقرا الأمر ونزوّد الـPC مع بعض. وبعدها الأمر يروح للـIR.",
              "t1: MAR ← (PC)\nt2: MBR ← Memory, PC ← (PC) + I\nt3: IR ← (MBR)"
            ],
            [
              "Indirect",
              "هات عنوان القيمة",
              "العنوان هنا جاي من الأمر نفسه. واللي بيرجع من الـMemory عنوان جديد، بنحطه مكان القديم في الـIR.",
              "t1: MAR ← (IR(Address))\nt2: MBR ← Memory\nt3: IR(Address) ← (MBR(Address))"
            ],
            [
              "Interrupt",
              "احفظ الرجوع",
              "الـPC يتنسخ في الـMBR الأول. وبعدها نجهّز مكان الحفظ ونغيّر الـPC. وفي الآخر نكتب في الـMemory.",
              "t1: MBR ← (PC)\nt2: MAR ← Save_Address, PC ← Routine_Address\nt3: Memory ← (MBR)"
            ]
          ]
        },
        {
          "term": "Execute and instruction-cycle state",
          "titleAr": "إحنا في أنهي دورة؟",
          "ar": "التلات دورات اللي فاتوا ثابتين مع كل الأوامر. لكن الـ**Execute** بيختلف: خطوات ADD غير خطوات Jump.\nوعشان الـControl Unit تعرف هي فين، عندها كود من 2 bits اسمه **ICC**. القيمة `00` يعني Fetch، و`01` يعني Indirect، و`10` يعني Execute، و`11` يعني Interrupt.",
          "en": "Execute: the micro-operations depend on the opcode.\nICC: a 2-bit instruction cycle code that shows the current portion of the cycle (00 fetch, 01 indirect, 10 execute, 11 interrupt).",
          "keys": [
            "depend on the opcode",
            "2-bit instruction cycle code"
          ]
        }
      ],
      "takeaway": "كل أمر سلسلة Micro-operations. والترتيب مهم: العنوان في الـMAR الأول، وبعدها القراية.",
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
          "how": "برنامج فيه أوامر، والأمر فيه خطوات صغيرة.",
          "cues": [
            "Sequence",
            "Atomic"
          ],
          "answer": "Each instruction is executed as a sequence of micro-operations, which are the atomic operations of the processor."
        },
        {
          "label": "Fetch, indirect and interrupt",
          "titleAr": "كل دورة بياناتها رايحة فين؟",
          "how": "العنوان من الـPC، أو العنوان من الأمر، أو احفظ الـPC.",
          "cues": [
            "PC → MAR",
            "IR(Address) → MAR",
            "PC → MBR"
          ],
          "answer": "Fetch: MAR ← (PC), MBR ← Memory, IR ← (MBR).\nIndirect: MAR ← (IR(Address)), MBR ← Memory, IR(Address) ← (MBR(Address)).\nInterrupt: MBR ← (PC), MAR ← Save_Address, Memory ← (MBR)."
        },
        {
          "label": "Execute and instruction-cycle state",
          "titleAr": "التنفيذ حسب العملية والحالة",
          "how": "الـExecute حسب الأمر، والـICC بيقول إحنا فين.",
          "cues": [
            "Opcode",
            "ICC"
          ],
          "answer": "The execute micro-operations depend on the opcode. The ICC shows which portion of the instruction cycle is running."
        }
      ],
      "examFocus": "كلمة relationship يعني تربط بين الاتنين، مش تعرّف كل واحد لوحده.",
      "examTip": "atomic operation يعني Micro-operation.",
      "walk": {
        "ref": "c20-pr-1",
        "cue": "",
        "reason": "الـMemory لازم تعرف هتقرا منين، فالعنوان بيروح للـMAR قبل القراية.",
        "contrast": "Which operation can happen at the same time as this memory read?",
        "tip": "زيادة الـPC مش بتستخدم الـMAR ولا الـMBR، فمفيش خناقة.",
        "contrastResult": "Incrementing the PC"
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
      "pastRefs": [],
      "groups": [
        {
          "title": "Instructions and Micro-operations",
          "titleAr": "العلاقة بينهم",
          "asks": [
            "c20-dr-2"
          ],
          "hint": "السؤال عن العلاقة، فلازم الاتنين يبقوا في جملة واحدة: كل أمر عبارة عن سلسلة Micro-operations. وزوّد مثال.",
          "terms": [
            "Program → instruction → micro-operations"
          ]
        },
        {
          "title": "Fetch, Indirect and Interrupt Cycles",
          "titleAr": "خطوات كل دورة",
          "terms": [
            "Fetch, indirect and interrupt"
          ]
        },
        {
          "title": "The Execute Cycle and the Cycle Code",
          "titleAr": "التنفيذ، وبعدها على فين؟",
          "terms": [
            "Execute and instruction-cycle state"
          ]
        }
      ]
    },
    {
      "id": "control-signals",
      "section": "20.2",
      "title": "Sequencing and Control Signals",
      "enTitle": "Sequencing and Control Signals",
      "titleAr": "شغل الـControl Unit وإشاراتها",
      "openingQuestion": "الـControl Unit بتعمل إيه بالظبط؟",
      "intro": "بتعمل حاجتين بس. الأولى **Sequencing**: تقرر أنهي Micro-operation عليها الدور. والتانية **Execution**: تبعت الإشارة اللي تخلّيها تحصل.\nوهي نفسها مش بتشوف الـData ولا بتحسب حاجة. زي إشارة المرور: بتقول مين يعدّي وإمتى، بس مش هي اللي ماشية.",
      "bridge": "عرفنا الخطوات الصغيرة. هنا مين اللي بيرتّبها، وبيخلّيها تحصل إزاي.",
      "subheading": "How it works",
      "subheadingAr": "وبتعرف منين تعمل إيه؟",
      "idea": "من أربع حاجات داخلة ليها. الـ**Clock** بيقولها إمتى، والـ**IR** بيقولها الأمر إيه، والـ**Flags** بتقولها نتيجة اللي فات، والـ**Control Bus** بييجي منه إشارات زي إن فيه Interrupt.",
      "termTitle": "Sequencing and Control Signals in detail",
      "termTitleAr": "ترتيب الخطوات وتفعيل المسارات بالتفصيل",
      "terms": [
        {
          "term": "Control unit inputs",
          "titleAr": "أربعة داخلين",
          "ar": "الـClock للتوقيت، والـIR فيه الأمر الحالي، والـFlags فيها حالة الـCPU ونتيجة الـALU، وإشارات جاية من الـControl Bus.",
          "en": "Clock.\nInstruction register.\nFlags.\nControl signals from the control bus.",
          "keys": [
            "Clock",
            "Instruction register",
            "Flags",
            "Control signals from the control bus"
          ]
        },
        {
          "term": "Control unit outputs",
          "titleAr": "نوعين طالعين",
          "ar": "نوع جوّه الـCPU: بينقل قيمة من Register للتاني، أو بيشغّل عملية في الـALU. ونوع رايح للـControl Bus: للـMemory أو للـI/O.",
          "en": "Control signals within the processor: move data between registers, and activate ALU functions.\nControl signals to the control bus: to memory, and to the I/O modules.",
          "keys": [
            "move data between registers",
            "activate ALU functions",
            "to memory",
            "to the I/O modules"
          ]
        },
        {
          "term": "Three types of signal",
          "titleAr": "كل إشارة بتشغّل إيه؟",
          "ar": "التقسيم هنا حسب الحاجة اللي الإشارة بتشغّلها. اتنين منهم جوّه الـCPU، والتالت رايح برّه.",
          "en": "Signals that activate an ALU function.\nSignals that activate a data path.\nSignals on the external system bus or other external interface.",
          "keys": [
            "an ALU function",
            "a data path",
            "the external system bus"
          ],
          "rows": [
            [
              "ALU function",
              "شغّل الـALU",
              "بتقول للـALU يجمع، أو يطرح، أو يقارن.",
              "Signals that activate an ALU function."
            ],
            [
              "Data path",
              "افتح الطريق",
              "بتفتح الطريق بين Register والتاني عشان القيمة تعدّي.",
              "Signals that activate a data path."
            ],
            [
              "External system bus",
              "برّه الـCPU",
              "بتطلع على الـSystem Bus، زي إشارة Memory Read.",
              "Signals on the external system bus or other external interface."
            ]
          ]
        }
      ],
      "takeaway": "بترتّب وبتشغّل. وداخل ليها Clock وIR وFlags وإشارات من الـBus. وطالع منها إشارات جوّه الـCPU وبرّه.",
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
          "how": "إمتى، وإيه الأمر، ونتيجة اللي فات، وأخبار من برّه.",
          "cues": [
            "Clock",
            "IR",
            "Flags",
            "Control bus"
          ],
          "answer": "Clock, instruction register, flags, and control signals from the control bus."
        },
        {
          "label": "Control unit outputs",
          "titleAr": "إيه اللي الـCU بتأمر بيه؟",
          "how": "جوّه الـCPU، أو رايحة للـControl Bus.",
          "cues": [
            "Within the CPU",
            "To the control bus"
          ],
          "answer": "Control signals within the processor, and control signals to the control bus."
        },
        {
          "label": "Three types of signal",
          "titleAr": "تلات فئات حسب الوظيفة",
          "how": "شغّل الـALU، أو افتح طريق، أو كلّم اللي برّه.",
          "cues": [
            "ALU",
            "Data path",
            "System bus"
          ],
          "answer": "Signals that activate an ALU function, signals that activate a data path, and signals on the external system bus."
        }
      ],
      "examFocus": "الجزء ده عليه أربع أسئلة من ستة في الشيت. احفظ الأعداد: وظيفتين، وأربع مدخلات، ونوعين مخرجات، وتلات أنواع إشارات.",
      "examTip": "basic tasks يعني اتنين. وtypes of control signals يعني تلاتة.",
      "walk": {
        "ref": "c20-pr-2",
        "cue": "",
        "reason": "الـFlags معلومة داخلة عشان الـControl Unit تقرر. باقي الاختيارات إشارات هي اللي بتطلّعها.",
        "contrast": "Is a memory read signal an input or an output of the control unit?",
        "tip": "الـControl Unit هي اللي بتبعتها للـMemory.",
        "contrastResult": "An output"
      },
      "leadFigure": "20.4",
      "pastRefs": [
        "final-dec-2025-q1-3"
      ],
      "groups": [
        {
          "title": "The Two Basic Tasks",
          "titleAr": "وظيفتين",
          "asks": [
            "c20-dr-3",
            "c20-dr-5"
          ],
          "hint": "السؤالين إجابتهم من هنا. في overall function اجمع الاتنين في جملة واحدة، وفي basic tasks اكتبهم نقطتين.",
          "rows": [
            [
              "Sequencing",
              "الترتيب",
              "بتخلّي الـCPU يمشي على الـMicro-operations بالترتيب الصح، حسب البرنامج اللي شغّال.",
              "The control unit causes the processor to step through a series of micro-operations in the proper sequence."
            ],
            [
              "Execution",
              "التشغيل",
              "بتخلّي كل Micro-operation تحصل فعلًا، عن طريق الـControl Signals.",
              "The control unit causes each micro-operation to be performed, by generating control signals."
            ]
          ]
        },
        {
          "title": "Inputs and Outputs",
          "titleAr": "إيه اللي داخل وإيه اللي طالع؟",
          "asks": [
            "c20-dr-6"
          ],
          "hint": "أربع مدخلات ونوعين مخرجات. ولو اتلخبطت، افتكر اتجاه الأسهم في الرسمة.",
          "terms": [
            "Control unit inputs",
            "Control unit outputs"
          ]
        },
        {
          "title": "Three Types of Control Signals",
          "titleAr": "تلات أنواع",
          "asks": [
            "c20-dr-7"
          ],
          "hint": "قال list، يعني تلات سطور: للـALU، وللـData Path، وللـBus اللي برّه.",
          "terms": [
            "Three types of signal"
          ]
        }
      ],
      "exam": [
        {
          "id": "final-dec-2025-q1-3",
          "why": "precisely defined instants يعني كل التغييرات بتحصل مع الـClock، وده اسمه Synchronous. لو مفيش Clock يبقى Asynchronous."
        }
      ]
    },
    {
      "id": "control-hardware",
      "section": "20.2 + Sheet 20.8",
      "title": "Datapath and Hardwired Control",
      "enTitle": "Datapath and Hardwired Control",
      "titleAr": "الـControl Unit من جوّه",
      "openingQuestion": "الإشارات دي بتتولّد إزاي؟",
      "intro": "فيه طريقتين نبني بيهم الـControl Unit. الأولى **Hardwired**: دايرة منطقية ثابتة، يدخلها الأمر والـClock والـFlags، فتطلع منها الإشارات على طول. سريعة، بس لو عايز تغيّرها لازم تغيّر الدايرة نفسها.\nوالتانية **Microprogrammed**: الإشارات مكتوبة في برنامج صغير متخزّن جوّه الـCPU. والشيت سأل عن الأولى بس.",
      "bridge": "عرفنا الإشارات بتعمل إيه. هنا بتطلع منين، والطرق اللي جوّه الـCPU شكلها إيه.",
      "subheading": "How it works",
      "subheadingAr": "متلخبطش بينها وبين Hardwired Program",
      "idea": "في Chapter 3 كان الـHardwired Program معناه إن البرنامج نفسه عبارة عن أسلاك. هنا البرنامج عادي وبتغيّره براحتك. الحاجة الثابتة هي الدايرة اللي بتحوّل الأمر لإشارات.",
      "termTitle": "Datapath and Hardwired Control in detail",
      "termTitleAr": "تنظيم المسارات والتنفيذ بالدوائر بالتفصيل",
      "terms": [
        {
          "term": "Shared internal bus and temporary registers",
          "titleAr": "Bus واحد بدل أسلاك كتير",
          "ar": "بدل ما نوصّل كل Register بكل التانيين، بنحط **Internal Bus** واحد للكل. بس الـBus بيشيل قيمة واحدة في المرة، والـALU محتاج قيمتين. فالأولى بتستنى في Register اسمه **Y**، والناتج بيستنى في Register اسمه **Z**.",
          "en": "Internal bus: connects the ALU and all processor registers.\nRegister Y: temporary storage for one ALU input.\nRegister Z: temporary storage for the ALU output.",
          "keys": [
            "one ALU input",
            "the ALU output"
          ]
        },
        {
          "term": "8085 example within the assigned pages",
          "titleAr": "مثال من الكتاب",
          "ar": "تلات أجزاء هتقابلهم في رسمة الـ8085:\nالـ**Address latch** بيزوّد 1 على الـPC أو الـSP أو ينقّص 1، من غير ما يشغل الـALU.\nوالـ**Interrupt control** بيستقبل الـInterrupts بمستوياتها.\nوالـ**Serial I/O control** للأجهزة اللي بتبعت Bit واحدة في المرة.",
          "en": "Address latch: adds 1 to or subtracts 1 from the stack pointer or program counter, without using the ALU.\nInterrupt control: handles multiple levels of interrupt signals.\nSerial I/O control: interfaces to devices that communicate 1 bit at a time.",
          "keys": [
            "without using the ALU",
            "multiple levels",
            "1 bit at a time"
          ]
        },
        {
          "term": "Hardwired implementation",
          "titleAr": "دايرة بتترجم على طول",
          "ar": "الـControl Unit هنا مجرد دايرة. يدخلها الأمر والتوقيت والـFlags، وتطلع منها الإشارات المطلوبة فورًا، من غير ما تقرا برنامج من جوّه. عشان كده سريعة، بس صعب تعدّلها.",
          "en": "The control unit is a logic circuit. Its input logic signals (instruction, clock and flags) are transformed into a set of output logic signals, which are the control signals.",
          "keys": [
            "a logic circuit",
            "input logic signals",
            "output logic signals",
            "the control signals"
          ]
        }
      ],
      "takeaway": "Hardwired يعني الـControl Unit دايرة منطقية بتحوّل المدخلات لـControl Signals. سريعة، وصعب تتغيّر.",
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
          "how": "Bus واحد، وY بتمسك الدخل، وZ بتمسك الناتج.",
          "cues": [
            "One bus",
            "Y: input",
            "Z: output"
          ],
          "answer": "A single internal bus connects the ALU and all registers. Y holds one ALU input and Z holds the ALU output."
        },
        {
          "label": "8085 example within the assigned pages",
          "titleAr": "مثال 8085 جوّه الجزء المحدد",
          "how": "واحد للعناوين، وواحد للـInterrupts، وواحد للـSerial.",
          "cues": [
            "Address latch",
            "Interrupt control",
            "Serial I/O control"
          ],
          "answer": "Address latch: adds or subtracts 1 without the ALU.\nInterrupt control: handles levels of interrupts.\nSerial I/O control: 1 bit at a time."
        },
        {
          "label": "Hardwired implementation",
          "titleAr": "منطق ثابت لتوليد الإشارات",
          "how": "دايرة: يدخلها الأمر والوقت، ويطلع منها إشارات.",
          "cues": [
            "Logic circuit",
            "Inputs",
            "Control signals"
          ],
          "answer": "The control unit is a logic circuit that transforms its input logic signals into output logic signals, which are the control signals."
        }
      ],
      "examFocus": "متكتبش إن البرنامج ثابت. الثابت هو الدايرة اللي بتطلّع الإشارات.",
      "examTip": "logic circuit يعني Hardwired. وstored microprogram يعني Microprogrammed.",
      "walk": {
        "ref": "c20-pr-3",
        "cue": "",
        "reason": "لأ. البرنامج متخزّن في الـMemory وبتغيّره عادي. الثابت هو الدايرة اللي بتطلّع الإشارات.",
        "contrast": "Which implementation reads its control signals from a stored microprogram?",
        "tip": "stored microprogram يعني برنامج جوّه الـControl Unit نفسها، وده عكس الـHardwired.",
        "contrastResult": "Microprogrammed control"
      },
      "leadFigure": "20.5",
      "pastRefs": [],
      "groups": [
        {
          "title": "Hardwired Implementation",
          "titleAr": "سؤال الشيت",
          "asks": [
            "c20-dr-8"
          ],
          "hint": "قال briefly، يعني جملتين: هي دايرة منطقية، وبتحوّل اللي داخل لـControl Signals.",
          "terms": [
            "Hardwired implementation"
          ]
        },
        {
          "title": "Paths Inside the Processor",
          "titleAr": "الطرق اللي جوّه الـCPU",
          "terms": [
            "Shared internal bus and temporary registers",
            "8085 example within the assigned pages"
          ]
        }
      ]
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
      "كل أمر بيتنفّذ كسلسلة **Micro-operations**، وهي أصغر خطوة الـCPU بيعملها.\nلازم الترتيب يبقى صح، ومينفعش خطوتين يستخدموا نفس الـRegister في نفس الوقت.",
      "Each instruction is executed as a sequence of micro-operations."
    ],
    [
      "Sequencing and Control Signals",
      "وظيفتين: **Sequencing** ترتّب الخطوات، و**Execution** تشغّلها بالـControl Signals.\nوداخل ليها الـClock والـIR والـFlags وإشارات الـControl Bus، وطالع منها إشارات جوّه الـCPU وللـControl Bus.",
      "The control unit performs two basic tasks: sequencing and execution."
    ],
    [
      "Datapath and Hardwired Control",
      "في الـ**Hardwired** الـControl Unit دايرة منطقية: يدخلها الأمر والـClock والـFlags، وتطلع منها الـControl Signals.\nوجوّه الـCPU فيه Bus واحد، ومعاه Y وZ بيشيلوا القيم شوية.",
      "A hardwired control unit is a logic circuit that turns its inputs into control signals."
    ]
  ],
  "overview": {
    "title": "What the control unit does",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "في Chapter 14 كتبنا حركة الـData بأسهم، زي إن الـPC يروح للـMAR. السؤال هنا: مين اللي بيخلّي السهم ده يحصل فعلًا؟ الإجابة هي الـ**Control Unit**.",
      "هنشوف إزاي كل أمر بيتقسم لخطوات صغيرة اسمها **Micro-operations**. والـControl Unit بتعمل حاجتين معاهم: ترتّبهم، وتبعت إشارة تشغّل كل واحدة في وقتها."
    ],
    "english": "Each instruction is a sequence of micro-operations; the control unit orders them and makes them happen."
  },
  "problemsId": "micro-ops",
  "figures": {
    "20.4": {
      "number": "20.4",
      "title": "Control unit inputs and outputs"
    },
    "20.5": {
      "number": "20.5",
      "title": "Internal datapath and control signals"
    }
  },
  "videoCoverage": {
    "note": "فيديو عربي عن الـDatapath، وترقيم الإشارات فيه مختلف عن كتابنا. والفيديو الإنجليزي خد منه الفرق بين الـHardwired والـMicroprogrammed بس. والـMicro-operations خدها من الشرح هنا.",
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
