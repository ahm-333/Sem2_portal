/* CS221 · The lesson is organized by concept. The source notes map each topic to the supplied lecture and book pages. */
window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['1'] = {
  "id": "1",
  "courseId": "computer-architecture",
  "title": "المحاضرة الأولى · المفاهيم الأساسية وتطوّر الحاسب",
  "subtitle": "Basic Concepts and Computer Evolution",
  "pdfPath": "materials/arch/Arch_Ch01_Slides.pdf",
  "bookPath": "materials/arch/Arch_Ch01_Book.pdf",
  "teachingMode": "topics",
  "topics": [
    {
      "id": "design",
      "section": "1.1",
      "title": "Architecture vs. Organization",
      "enTitle": "Computer Architecture vs. Computer Organization",
      "intro": "عشان تفرّق بين **Architecture** و**Organization**، خلّينا نبدأ باللي الـCPU بيتعامل معاه.\nالـ**Program** عبارة عن مجموعة Instructions.\nكل **Instruction** بتقول للـCPU يعمل إيه بالظبط.\nالـ**Data** هي القيم اللي الـInstruction بتشتغل عليها.",
      "terms": [
        {
          "term": "Computer Architecture",
          "ar": "دي المواصفات اللي الـProgrammer بيشوفها وبيكتب الكود على أساسها. لو مواصفة منها اتغيّرت، ممكن نفس الـInstruction ما تبقاش ليها نفس النتيجة.\nمن ضمنها الـInstruction Set، وعدد الـBits المستخدمة لكل Data Type، والـAddressing، وطريقة التعامل مع الـI/O.\nلو شلت Instruction مدعومة، نفس Machine Code ممكن ما يشتغلش؛ هنا اتغيّر الوعد اللي الـHardware بيديه للبرنامج. وجود أمر Multiply نفسه قرار Architecture.",
          "en": "Computer architecture describes the programmer-visible attributes that affect the logical execution of a program.",
          "keys": [
            "programmer-visible attributes",
            "logical execution"
          ],
          "titleAr": "المواصفات اللي البرنامج بيعتمد عليها"
        },
        {
          "term": "Computer Organization",
          "ar": "هنا بنتكلم عن الـHardware اللي بينفّذ المواصفات دي، وإزاي أجزاؤه متوصّلة وبتشتغل مع بعض.\nالـControl Signals، والـPhysical Interfaces مع الـPeripherals، والـMemory Technology تفاصيل داخلية. مش لازم الـProgrammer يعرفها عشان يستخدم الـInstruction.\nبعد ما اتفقنا إن فيه Multiply، ينفع التصميم يخصص دائرة ضرب أو يحقق العملية بخطوات جمع. لو النتيجة الظاهرة للبرنامج فضلت نفسها، اتغير أسلوب التنفيذ مش تعريف الأمر.",
          "en": "Computer organization describes the operational units and interconnections that implement the architecture.",
          "keys": [
            "operational units and interconnections",
            "implement"
          ],
          "titleAr": "الوحدات والتوصيلات اللي بتنّفذ المواصفات"
        }
      ],
      "takeaway": "ممكن اتنين CPUs يشغّلوا نفس الـMachine Code بسرعات مختلفة. طالما الـArchitecture اللي الكود بيعتمد عليها واحدة، مش لازم الـOrganization يبقى هو كمان واحد.",
      "practice": [
        "dr-1",
        "mid-1",
        "past-f24-10",
        "past-f24-12",
        "past-f25-4",
        "drill-isa",
        "drill-implementation"
      ],
      "deeper": [
        {
          "label": "The Instruction Set Architecture (ISA)",
          "refs": [
            3
          ]
        },
        {
          "label": "IBM System/370 and Software Compatibility",
          "refs": [
            4
          ]
        }
      ],
      "idea": "الـInstruction Set هي كل الـInstructions اللي الـCPU بيدعمها، مش بس اللي موجودة في Program واحد.\nالـISA بتحدّد شكل كل Instruction، والعملية اللي بتطلبها، وإيه اللي بيتغيّر في الـRegisters والـMemory بعد ما تتنفّذ.\nالـ**Register** مكان صغير وسريع جوّه الـCPU بيحتفظ بقيمة محتاجها دلوقتي. أما الـ**Main Memory** ففيها الـProgram والـData اللي شغّال عليهم.",
      "examFocus": "في الشيت مطلوب تفرّق بين المصطلحين. اكتب سطر عن اللي الـProgrammer شايفه، وسطر عن إزاي الـHardware بيحقّقه.\nفي الميد نفس الفكرة جت اختيار. اسأل نفسك: **دي حاجة الكود بيعتمد عليها ولا تفصيلة جوّه الجهاز؟**",
      "examTip": "وجود Multiply Instruction في الـISA يبقى Architecture. إزاي الـHardware بينفّذها يبقى Organization.",
      "subheading": "Instruction Set Architecture (ISA)",
      "termTitle": "What the program sees vs. how the hardware works",
      "memory": [
        {
          "label": "Architecture",
          "cues": [
            "Visible",
            "Programmer",
            "Logical execution"
          ],
          "how": "قسّمها لتلات أسئلة: إيه اللي ظاهر؟ لمين؟ وبيأثّر على إيه؟ ركّب الجملة من التلات إجابات.",
          "answer": "Computer architecture describes the programmer-visible attributes that affect the logical execution of a program."
        },
        {
          "label": "Organization",
          "cues": [
            "Units",
            "Interconnections",
            "Implement"
          ],
          "how": "ابدأ بالـUnits، وبعدها الـInterconnections اللي بتربطهم، واختم بإنهم بينفّذوا الـArchitecture.",
          "answer": "Computer organization describes the operational units and interconnections that implement the architecture."
        },
        {
          "label": "Instruction",
          "cues": [
            "Command",
            "Processor",
            "Operation"
          ],
          "how": "افتكر تلات حتت: دي Command، مين بينفّذها؟ الـProcessor. بتحدّد إيه؟ الـOperation.",
          "answer": "An instruction is a command that tells the processor which operation to perform."
        },
        {
          "label": "ISA",
          "cues": [
            "Instructions",
            "Formats",
            "Effects"
          ],
          "how": "قول الـInstructions المتاحة، شكلها، وتأثيرها على الـRegisters والـMemory. تفاصيل الـHardware مش مطلوبة هنا.",
          "answer": "The instruction set architecture specifies the available instructions, their formats and their effects on processor state and memory."
        }
      ],
      "walk": {
        "ref": "mid-1",
        "cue": "Computer Architecture rather than Computer Organization",
        "reason": "الـProgrammer بيكتب الكود على أساس الـInstruction Set وعدد الـBits لكل Data Type. عشان كده الاتنين Architecture.",
        "contrast": "Control signals and memory technology",
        "contrastResult": "Computer Organization",
        "tip": "لو الاختيار بيتكلم عن Control Signals أو Memory Technology، يبقى بيتكلم عن طريقة التنفيذ، يعني Organization."
      },
      "pastRefs": [
        "mid-2026-q1",
        "final-dec-2025-q4-a-i"
      ],
      "titleAr": "المعمارية وطريقة تنفيذها",
      "termTitleAr": "اللي البرنامج بيشوفه وطريقة تنفيذه",
      "subheadingAr": "معمارية مجموعة الأوامر"
    },
    {
      "id": "jobs",
      "section": "1.2",
      "title": "Structure and Function",
      "enTitle": "Structure and Function",
      "intro": "الكمبيوتر فيه **مستويات جوّه بعض (Hierarchical System)**. بدل ما تبدأ بكل التفاصيل مرة واحدة، بتبدأ بالـComputer كله، وبعده الـCPU، وبعدها الـControl Unit. دي طريقة **Top-down**.",
      "terms": [
        {
          "term": "Data Processing",
          "ar": "الكمبيوتر بياخد الـData اللي عنده وبيعمل عليها Operation عشان يطلّع نتيجة.\nالـOperation ممكن تكون Arithmetic أو Logical. المهم إننا بنشتغل على القيم نفسها، مش بننقلها من مكان لمكان.\nالمعيار إننا حسبنا قيمة أو اختبرنا علاقة منطقية. مجرد إرسال نفس الـBits لمكان تاني Data Movement حتى لو اللي طلب النقل هو الـCPU.",
          "en": "The computer performs arithmetic and logical operations on data.",
          "keys": [
            "arithmetic and logical operations"
          ],
          "titleAr": "معالجة القيم"
        },
        {
          "term": "Data Storage",
          "ar": "الكمبيوتر بيحتفظ بالـData والـInstructions لحد ما يحتاجهم.\nلو لسه بيحسب وعايز يحتفظ بنتيجة لحد الخطوة اللي بعدها، ده **Short-term Storage**.\nلو هيحتفظ بيها عشان يرجع لها بعدين، ده **Long-term Storage**.\nالنتيجة الوسيطة لازم تفضل موجودة لحد ما الخطوة التالية تستخدمها. عشان كده التخزين ممكن يكون قصير جوّه Register، مش لازم كتابة ملف دائم.",
          "en": "The computer stores data and instructions for later use.",
          "keys": [
            "stores data and instructions"
          ],
          "titleAr": "الاحتفاظ بقيمة أو أمر"
        },
        {
          "term": "Data Movement",
          "ar": "هنا الـData بتدخل الكمبيوتر أو بتخرج منه. إحنا بننقلها، مش بنعمل عليها حسابات.\nلو الجهاز متوصّل بالكمبيوتر مباشرة، ده **Input/Output (I/O)**.\nلو الـData بتتنقل بين أجهزة بعيدة عن بعض، ده **Data Communication**.\nحدد الطرفين: جهاز متصل مباشرة يبقى I/O، ونقل بين جهاز الكمبيوتر ونظام بعيد يدخل تحت Data Communication. مش شرط يحصل أي تغيير في القيمة نفسها.",
          "en": "The computer transfers data to and from its external environment.",
          "keys": [
            "transfers data"
          ],
          "titleAr": "نقل البيانات"
        },
        {
          "term": "Control",
          "ar": "مين بيحدّد إمتى نقرأ الـData، وإمتى نبدأ الـProcessing، وفين نكتب النتيجة؟\nالـControl Unit بتنسّق شغل باقي الأجزاء طول ما الـInstruction بتتنفّذ. هي مش اللي بتحسب النتيجة بنفسها.\nالـControl يقرر إمتى القيمة تتقري، مين يستقبلها، وإمتى نكتب الناتج. هو اللي ينسق الوظائف التلاتة، مش مرحلة رابعة لازم تيجي بعدهم.",
          "en": "The control unit coordinates data processing, storage and movement.",
          "keys": [
            "coordinates"
          ],
          "titleAr": "تنظيم بقية العمليات"
        }
      ],
      "takeaway": "حتى لو النتيجة بتطلع على طول، لازم الكمبيوتر يحتفظ بالقيم اللي بيشتغل عليها ولو لوقت قصير. عشان كده مش لازم تلاقي ملف اتحفظ عشان تقول حصل **Data Storage**.",
      "practice": [
        "dr-2",
        "past-f24-24",
        "dr-3",
        "past-m24-2-1",
        "past-f24-34",
        "drill-movement",
        "drill-control"
      ],
      "deeper": [
        {
          "label": "Hierarchy and the Four Basic Functions",
          "refs": [
            1,
            2,
            5,
            6
          ]
        }
      ],
      "idea": "في كل مستوى اسأل نفسك سؤالين مختلفين:\n**Structure:** كل جزء متوصّل بإيه؟\n**Function:** كل جزء بيعمل إيه وسط باقي الأجزاء؟\nشغل الـComputer كله بيرجع لأربع Functions بيكمّلوا بعض. دول **مش أربع مراحل لازم تحصل بنفس الترتيب**.",
      "examFocus": "لو لقيت **List** أو What are the four functions، اكتب أسماء الأربع Functions. لو لقيت **briefly define**، زوّد جملة صغيرة بعد كل اسم.\nلو السؤال فيه كلمة components، اقرأ اللي حواليها قبل ما تختار Structure ولا Function.",
      "examTip": "كلمة interrelated بتوصّلك لـStructure، وoperation of a component بتوصّلك لـFunction.",
      "subheading": "Structure vs. Function",
      "termTitle": "The Four Main Functions of a Computer",
      "memory": [
        {
          "label": "Structure vs. Function",
          "cues": [
            "Structure: links",
            "Function: operation"
          ],
          "how": "اسأل «مين متوصّل بمين؟» عشان تفتكر Structure، و«كل جزء بيعمل إيه؟» عشان تفتكر Function. اكتب كل واحدة في سطر.",
          "answer": "Structure is the way components are interrelated.\nFunction is the operation of each component as part of that structure."
        },
        {
          "label": "Four functions",
          "cues": [
            "Process",
            "Store",
            "Move",
            "Control"
          ],
          "how": "احفظهم كأفعال: Process وStore وMove وControl. أول تلاتة بيحصلوا للـData والرابع بينظّمهم. في الإجابة اكتبهم كأسماء.",
          "answer": "Data processing, data storage, data movement and control."
        }
      ],
      "walk": {
        "ref": "past-f24-24",
        "cue": "operation of each individual component",
        "reason": "السؤال بيسأل كل جزء بيعمل إيه. كلمة operation هي اللي بتحدد إن المقصود Function.",
        "contrast": "The way components are interrelated",
        "contrastResult": "Structure",
        "tip": "لو بدل operation لقيت interrelated، يبقى السؤال عن علاقة الأجزاء ببعض. هنا الاختيار Structure."
      },
      "bridge": "اتفقنا إن الـOrganization بتوصف الـUnits والـInterconnections. دلوقتي هنفصل بين **علاقة الأجزاء ببعض** و**دور كل جزء**.",
      "pastRefs": [
        "final-dec-2025-q1-2"
      ],
      "titleAr": "تركيب الجهاز ووظائفه",
      "termTitleAr": "وظائف الكمبيوتر الأربع",
      "subheadingAr": "علاقة الأجزاء ووظيفة كل جزء"
    },
    {
      "id": "inside",
      "section": "1.2",
      "title": "Computer and CPU Components",
      "enTitle": "Computer vs. Processor Components",
      "intro": "الـCPU بيعمل Processing وControl. عشان كده مينفعش تحفظ إن كل Function لازم يقابلها جزء واحد بس.\nالأهم إنك تحدّد **السؤال بيتكلم عن أنهي مستوى** قبل ما تكتب أسماء الأجزاء.",
      "terms": [
        {
          "term": "Central Processing Unit (CPU)",
          "ar": "الـCPU بيجيب الـInstructions من الـMemory وبينفّذها. كمان بينظّم شغل باقي أجزاء الكمبيوتر وبيعمل Data Processing.\nالـCPU يتعامل مع الـInstruction ككل ويطلب الـOperands ويحدّد وجهة النتيجة. عشان كده «data processing in a computer» إجابتها CPU على المستوى ده، مش ALU اللي هنشوفها جوّاه.",
          "en": "The CPU controls computer operation and processes data.",
          "keys": [
            "controls",
            "processes"
          ],
          "titleAr": "وحدة المعالجة المركزية"
        },
        {
          "term": "Main Memory",
          "ar": "الـMain Memory بيبقى فيها الـInstructions والـData اللي الـProgram محتاجهم وقت التشغيل.\nالـCPU يختار Location بعنوان ويرجع له محتواها. وجود Data في الـMemory ما يعنيش إن الحساب بيتم جوّاها؛ ده وصف للتخزين اللي المعالج بيرجع له.",
          "en": "Main memory stores instructions and data.",
          "keys": [
            "stores instructions and data"
          ],
          "titleAr": "الذاكرة الرئيسية"
        },
        {
          "term": "Input / Output (I/O)",
          "ar": "الـI/O بينقل الـData بين الكمبيوتر والأجهزة اللي برّه. ده الجزء المسؤول عن Data Movement.\nالـI/O Module يستقبل أو يطلع Data ويتعامل مع حالة الجهاز. الجهاز الخارجي مش لازم يتكلم بنفس توقيت أو إشارات الـCPU.",
          "en": "I/O transfers data between the computer and its external environment.",
          "keys": [
            "external environment"
          ],
          "titleAr": "التعامل مع الأجهزة الخارجية"
        },
        {
          "term": "System Interconnection",
          "ar": "الربط ده بيخلّي الـCPU والـMain Memory والـI/O يتواصلوا مع بعض.\nالـSystem Bus طريقة نعمل بيها الـSystem Interconnection، مش جزء خامس.\nالعنوان والقيمة وأوامر القراية والكتابة محتاجين طريق يمشوا عليه. الـSystem Bus مثال لطريق الربط مش اسم Device جديد بيعمل المعالجة.",
          "en": "System interconnection links the CPU, main memory and I/O.",
          "keys": [
            "links"
          ],
          "figure": "system",
          "titleAr": "طريق الربط بين مكوّنات الجهاز"
        },
        {
          "term": "Control Unit (CU)",
          "ar": "الـControl Unit بتفهم الـInstruction وبتطلّع Control Signals توجّه بيها باقي الأجزاء.\nفي شكل 1.1، الـSequencing Logic بيحدّد ترتيب الخطوات. فيه كمان Registers وDecoders، والـControl Memory بتخزّن الـMicroinstructions.\nتفسير الـOpcode يحدّد العملية المطلوبة، وبعدها الإشارات بتتفعّل بالترتيب والتوقيت الملائمين. ما تكتبش إن Control Unit هي اللي بتعمل الجمع نفسه.",
          "en": "The control unit directs processor operations and generates control signals.",
          "keys": [
            "directs processor operations"
          ],
          "group": "Four Components of a Processor",
          "titleAr": "وحدة التحكّم"
        },
        {
          "term": "Arithmetic and Logic Unit (ALU)",
          "ar": "الـALU هي اللي بتعمل الـArithmetic والـLogical Operations. الـControl Unit بتقولها تعمل إيه، بس اللي بينفّذ الحساب هو الـALU.\nالـALU تاخد قيم من الـRegisters، تعمل عملية حساب أو منطق، وتطلع نتيجة. لما السؤال يقول inside the CPU، هو بيسأل عن الـALU مش عن اسم المعالج كله.",
          "en": "The ALU performs arithmetic and logical operations.",
          "keys": [
            "arithmetic and logical operations"
          ],
          "titleAr": "وحدة الحساب والمنطق"
        },
        {
          "term": "Registers",
          "ar": "كل **Register** مكان صغير وسريع جوّه الـCPU. الـRegisters بتمسك قيم أو Addresses أو نتائج لسه الـCPU شغّال عليها.\nلو نتيجة لازم تتستخدم في الخطوة اللي بعدها، وجودها في Register يجنبنا الوصول للـMain Memory كل مرة. صغرها وسرعتها مش معناه إنها بديل عن سعة الذاكرة.",
          "en": "Registers provide fast internal CPU storage.",
          "keys": [
            "fast internal CPU storage"
          ],
          "titleAr": "تخزين سريع جوّه المعالج"
        },
        {
          "term": "CPU Interconnection",
          "ar": "ده اللي بيوصّل الـALU والـRegisters والـControl Unit ببعض.\nلو السؤال عن الربط بين الـCPU والـMain Memory، يبقى رجعنا لمستوى الـComputer، مش جوّه الـCPU.\nالطريق ده ينقل محتوى بين Registers والـALU تحت توجيه الـControl Unit. فرّقه عن System Interconnection اللي بين الـCPU كوحدة كاملة وباقي الجهاز.",
          "en": "CPU interconnection links the control unit, ALU and registers.",
          "keys": [
            "control unit, ALU and registers"
          ],
          "figure": "processor",
          "titleAr": "الربط الداخلي للمعالج"
        },
        {
          "term": "Processor Chip and Core",
          "ar": "الـMotherboard بتضم الـProcessor Chip وChips تانية. الـCore هي الجزء اللي بينفّذ الـInstructions جوّه الـChip.\nلو الـChip عليها كذا Core، يبقى عندك **Multicore Processor**. عدد الـChips مش لازم يبقى هو عدد الـCores.\nChip بتوصف قطعة السيليكون نفسها. الـCore بتوصف وحدة تنفيذ داخلها، فعشان كده شريحة واحدة ممكن يبقى فيها أكتر من Core من غير ما نقول إنها أكتر من Package.",
          "en": "A multicore processor integrates two or more cores on one chip.",
          "keys": [
            "two or more cores"
          ],
          "group": "Multicore Structure and Cache",
          "titleAr": "الشريحة والنواة"
        },
        {
          "term": "Cache Memory",
          "ar": "الـCache أصغر وأسرع من الـMain Memory. بتحتفظ بنسخ من Instructions أو Data غالبًا هنحتاجهم قريب، فالـCPU مش لازم يستنى الـMain Memory في كل مرة.\nأقرب مستوى للـCore هو L1، وبعده L2، وبعده L3 لو موجود. ده غير الـRegisters اللي الـCPU بيستخدمها مباشرة وهو شغّال.\nلما الـCPU يلاقي المطلوب في Cache يقل زمن القراية. ولو مش موجود، الطلب يكمل لمستوى أبعد. الكاش بتحتفظ بنسخ؛ مش هي المخزن الوحيد للـProgram.",
          "en": "Cache keeps frequently needed information near the CPU to reduce average access time.",
          "keys": [
            "reduce average access time"
          ],
          "titleAr": "ذاكرة قريبة وسريعة"
        }
      ],
      "takeaway": "اربط المستويين: الـMain Memory بتحتفظ بالـProgram، والـSystem Interconnection بيوصّل الـInstruction للـCPU. جوّه الـCPU، الـRegisters بتمسك القيم والـControl Unit بتحدّد إيه اللي يتنفّذ.",
      "practice": [
        "dr-4",
        "mid-2",
        "dr-5",
        "past-m23-5",
        "past-m23-14",
        "past-m23-17",
        "past-m23-28",
        "past-m24-2-10",
        "past-f24-20",
        "past-f24-31",
        "past-f24-41",
        "drill-cache"
      ],
      "deeper": [
        {
          "label": "System Bus, Internal Links and the Control Unit",
          "refs": [
            7,
            8,
            9
          ]
        },
        {
          "label": "Motherboards, Chips, Cores and Cache",
          "refs": [
            10,
            12,
            11,
            13
          ]
        },
        {
          "label": "IBM EC12: Inside a Processor Core",
          "refs": [
            14,
            15
          ]
        }
      ],
      "idea": "لما السؤال يقول Computer، الـCPU كله بيتحسب جزء واحد. لما يقول Processor أو Inside the CPU، المطلوب تفصّل اللي جوّه الـCPU نفسه.\nعشان كده نفس عبارة **Data Processing** ممكن تكون إجابتها CPU في سؤال وALU في سؤال تاني.",
      "examFocus": "في **Sheet 1.4** المطلوب مكوّنات الـComputer. في **Sheet 1.5** المطلوب مكوّنات الـProcessor. اكتب أربع نقط، كل نقطة اسم ووظيفة.\nفي **Midterm Q2** استبعد أي اختيار بيخلط الاتنين. خليك واخد بالك من الفرق بين System Interconnection وCPU Interconnection.",
      "examTip": "لو قال inside the CPU، الحساب بتعمله ALU. لو قال of the computer، اللي بيعمل Data Processing هو CPU.",
      "subheading": "Computer vs. Processor",
      "termTitle": "Four Components of a Computer",
      "memory": [
        {
          "label": "Computer components",
          "cues": [
            "Process",
            "Store",
            "Transfer",
            "Link"
          ],
          "how": "قول الدور واسأل مين بيعمله. الـCPU بيعالج، الـMain Memory بتحتفظ بالقيم، الـI/O بينقل، والـSystem Interconnection بيربطهم.",
          "answer": "CPU: controls operation and processes data.\nMain memory: stores instructions and data.\nI/O: transfers data to and from external devices.\nSystem interconnection: links these components."
        },
        {
          "label": "CPU components",
          "cues": [
            "Direct",
            "Compute",
            "Hold",
            "Link"
          ],
          "how": "خلّيك جوّه الـCPU: مين بيوجّه؟ مين بيحسب؟ مين بيمسك القيم؟ وإيه اللي بيوصّلهم؟ متكتبش Main Memory هنا.",
          "answer": "CU: directs operations.\nALU: performs arithmetic and logic.\nRegisters: provide fast internal storage.\nCPU interconnection: links the units."
        },
        {
          "label": "Cache",
          "cues": [
            "Small and fast",
            "Near the CPU",
            "Access time"
          ],
          "how": "افتكر الصفة والمكان والفايدة. الـCache صغيرة وسريعة، قريبة من الـCPU، وبتقلّل متوسط الـAccess Time.",
          "answer": "Cache is a small, fast memory near the CPU that reduces average memory access time."
        }
      ],
      "walk": {
        "ref": "past-m23-14",
        "cue": "inside the CPU",
        "reason": "عبارة inside the CPU معناها إنك بتدور على الجزء اللي بيحسب جوّه الـCPU، فهتختار ALU.",
        "contrast": "The component of the computer responsible for data processing",
        "contrastResult": "CPU",
        "tip": "لو السؤال عن الكمبيوتر كله، اطلع مستوى لفوق واختار CPU. الصياغة دي جت في فاينل يناير ٢٠٢٤، سؤال ٣١."
      },
      "bridge": "عرفنا الأربع Functions. دلوقتي هنربط كل واحدة بالـComponent المسؤول عنها. خد بالك إن جزء واحد ممكن يعمل أكتر من Function.",
      "leadFigure": "1.1",
      "pastRefs": [
        "mid-2026-q2",
        "final-dec-2025-q1-5"
      ],
      "titleAr": "مكوّنات الكمبيوتر والمعالج",
      "termTitleAr": "مكوّنات الكمبيوتر الأربع",
      "subheadingAr": "الكمبيوتر كله والمعالج اللي جوّاه"
    },
    {
      "id": "execution",
      "section": "1.3",
      "title": "Stored Program and IAS",
      "enTitle": "Stored Program and the IAS Computer",
      "intro": "كل **Instruction** بتحدّد للـCPU يعمل إيه. القيم اللي بيشتغل عليها اسمها **Operands**.\nعشان ينفّذ، لازم يعرف نوع الـOperation وهيجيب الـOperands منين. دور كل **Register** بيتحدّد على حسب اللي بيشيله في كل خطوة: Address ولا Opcode ولا Data.",
      "terms": [
        {
          "term": "Word and Bit",
          "ar": "الـBit ليه قيمتين محتملتين: صفر أو واحد. الـWord مجموعة Bits الجهاز بيتعامل معاها كوحدة واحدة.\nفي IAS طول الـWord هو **40 bits**. لو فيها رقم، فيه Bit للـSign والباقي 39 bits للـMagnitude.\nالعنوان بيختار Word، والـCPU هو اللي يفسّرها حسب الخطوة. في IAS لو الكلمة رقم يبقى فيها Sign وMagnitude، ولو كود ينفع تشيل اتنين Instructions.",
          "en": "An IAS number word contains one sign bit and 39 magnitude bits.",
          "keys": [
            "one sign bit",
            "39 magnitude bits"
          ],
          "titleAr": "الكلمة والبت"
        },
        {
          "term": "Instruction, Opcode and Address",
          "ar": "لو الـWord فيها Instructions، بتشيل اتنين، واحدة شمال وواحدة يمين. كل Instruction طولها **20 bits**.\nالـ**Opcode** بيقول للـCPU يعمل إيه، وطوله 8 bits.\nالـ**Address** بيحدّد مكان الـOperand في الـMemory لو العملية محتاجة تقرا أو تكتب. طوله 12 bits.\nالـOpcode يجاوب «هنعمل إيه؟»، والـAddress يجاوب «في أي مكان؟». عدد بتات العنوان غير عدد بتات قيمة الـOperand المخزنة في المكان ده.",
          "en": "Each 20-bit instruction contains an 8-bit opcode and a 12-bit address.",
          "keys": [
            "8-bit opcode",
            "12-bit address"
          ],
          "figure": "word",
          "titleAr": "الأمر وكود العملية والعنوان"
        },
        {
          "term": "PC · Program Counter",
          "ar": "الـPC بيحتفظ بالـAddress بتاع الـInstruction اللي المفروض نجيبها بعد كده. في IAS بنجيب Word كاملة فيها اتنين Instructions، فالـPC بيشاور على مكان الـWord اللي هنعملها Fetch.\nالـPC والـMAR كل واحد فيهم 12 bits، عشان كل واحد بيشيل Address.\nفي IAS الكلمة ممكن يكون فيها نصّين. لو اليمين جاهز في IBR، ما تحتاجش ترجع للـMemory لمجرد إنك خلّصت أمر الشمال. عشان كده الـPC بيشير لكلمة مش لكل نصف بشكل مستقل.",
          "en": "PC holds the address of the next instruction to be fetched. In IAS, it addresses the instruction pair.",
          "keys": [
            "next instruction"
          ],
          "group": "IAS Registers",
          "titleAr": "عنوان كلمة الأوامر الجاية"
        },
        {
          "term": "MAR vs. MBR",
          "ar": "الـMemory Address Register بيمسك **الـAddress** اللي هنقرا منه أو نكتب فيه.\nالـMemory Buffer Register بيمسك **الـWord نفسها** وهي داخلة للـCPU أو خارجة منه.\nعشان الـMBR بيشيل Word كاملة فحجمه 40 bits.\nفي Read، MAR يدي العنوان وMBR يستقبل اللي فيها. في Write، الـMAR يفضل عنوان الوجهة والـMBR يشيل القيمة المطلوب كتابتها. العنوان ما بيتحولش بنفسه لقيمة.",
          "en": "MAR holds the memory address.\nMBR holds the word being transferred.",
          "keys": [
            "memory address",
            "word being transferred"
          ],
          "titleAr": "عنوان الذاكرة ومحتواها"
        },
        {
          "term": "IR vs. IBR",
          "ar": "الـInstruction Register في IAS بيمسك الـOpcode الحالي بس.\nالـInstruction Buffer Register بيحتفظ بالـInstruction اليمين كاملة لحد ما ييجي دورها.\nالـIR حجمه 8 bits، والـIBR حجمه 20 bits. الفرق إن واحد شايل Opcode والتاني شايل Instruction كاملة.\nالـIR في IAS يحتفظ بالـOpcode الجاري، مش بالـ40 Bit كلها. الـIBR يحتفظ بالـRight Instruction كاملة مؤقتًا؛ ده يحرر MBR عشان نقدر نقرا بيانات تنفيذ الشمال.",
          "en": "IR holds the current opcode.\nIBR holds the right-hand instruction.",
          "keys": [
            "current opcode",
            "right-hand instruction"
          ],
          "titleAr": "الكود الحالي والنصف اليمين المحفوظ"
        },
        {
          "term": "AC and MQ",
          "ar": "الـAccumulator بيمسك النتائج المؤقتة. الـMultiplier Quotient بيشتغل معاه في الضرب والقسمة.\nفي الضرب، الجزء الأعلى من الناتج في AC والأقل في MQ. في القسمة، الـQuotient في MQ والـRemainder في AC.\nكل Register فيهم بيشيل Word كاملة، يعني 40 bits.\nفي ضرب عددين كل واحد 40 bits، الناتج ممكن يحتاج 80. وقتها الـAC يمسك الجزء الأعلى والـMQ الجزء الأقل، فالسعة المشتركة تحفظ الناتج اللي Register واحدة ما تكفّيش له.",
          "en": "AC holds intermediate results.\nMQ holds the multiplier or quotient.",
          "keys": [
            "intermediate results",
            "multiplier or quotient"
          ],
          "titleAr": "تجميع الناتج والمساعدة في الضرب والقسمة"
        },
        {
          "term": "Fetch",
          "ar": "لو الـIBR فاضي، بناخد الـAddress من PC ونحطّه في MAR، وبعدها نقرا الـWord من الـMemory في MBR.\nلو هنبدأ من الشمال، بنحط الـOpcode في IR، والـAddress في MAR، وبنشيل الـInstruction اليمين في IBR لحد ما نحتاجها.\nقبل ما تجيب Word جديدة بصّ إذا كان فيه Right Instruction محفوظة. دي نقطة القرار اللي بتفسّر ليه مش كل أمرين جلبهم محتاج قراءتين من الـMemory.",
          "en": "Fetch the instruction word, load the left opcode and address, and buffer the right instruction.",
          "keys": [
            "buffer the right instruction"
          ],
          "group": "Instruction Cycle",
          "sourceFigure": "1.8",
          "titleAr": "جلب الأمر"
        },
        {
          "term": "Decode and Execute",
          "ar": "في الـDecode، الـControl Unit بتقرأ الـOpcode وتحدّد المطلوب.\nفي الـExecute بتطلع الـControl Signals عشان العملية تحصل فعلًا. لو مفيش Branch غيّر الترتيب، بنرجع للـInstruction اليمين من IBR ونجهّز الـPC للـWord اللي بعدها.\nبعد فك الـOpcode، أمر LOAD محتاج يجيب قيمة، وأمر ADD محتاج كمان مسار جمع، وأمر JUMP يغير المجرى. كلمة Execute مش عملية واحدة ثابتة لكل الأوامر.",
          "en": "Decode the opcode and execute the specified operation. A branch may change the normal sequence.",
          "keys": [
            "Decode",
            "execute"
          ],
          "titleAr": "فكّ الأمر وتنفيذه"
        },
        {
          "term": "IAS Instruction Groups",
          "ar": "الـ21 Instructions اللي في Table 1.1 متقسّمين لخمس مجموعات.\nالـData Transfer بينقل القيم. الـArithmetic بيشتغل على القيم نفسها.\nالـBranch بيغيّر ترتيب التنفيذ. فيه نوع من غير شرط (Unconditional) ونوع مرتبط بشرط (Conditional). الـJUMP+ بيحصل لو قيمة AC مش سالبة، يعني الصفر داخل في الشرط.\nالـAddress Modification بيغيّر جزء الـAddress بس جوّه الـInstruction المخزّنة.\nقسّم الأوامر حسب أثرها: نقل قيمة، حساب، تغيير مسار غير مشروط أو مشروط، أو تعديل جزء عنوان. السؤال عن Category غير السؤال عن Binary Opcode بعينه.",
          "en": "Data transfer, arithmetic, unconditional branch, conditional branch and address modification.",
          "keys": [
            "unconditional branch",
            "conditional branch"
          ],
          "figure": "codes",
          "titleAr": "فئات أوامر جهاز IAS"
        }
      ],
      "takeaway": "وجود الـInstruction اليمين في IBR بيوفّر علينا نقرا نفس الـWord من الـMemory تاني. بس لو محتاجين نجيب Operand، لسه هنحتاج نقرأه من الـMemory.",
      "practice": [
        "dr-6",
        "mid-3",
        "mid-4",
        "past-m23-13",
        "past-m24-5",
        "past-m24-6",
        "past-m24-2-4",
        "past-f21-34",
        "past-f21-37",
        "drill-word",
        "drill-ibr"
      ],
      "deeper": [
        {
          "label": "Memory, Address Paths and Data Paths",
          "refs": [
            16,
            17
          ]
        },
        {
          "label": "Word Format and Register Roles",
          "refs": [
            18,
            19
          ]
        },
        {
          "label": "Instruction Cycle, Branches and IAS Instructions",
          "refs": [
            20,
            21
          ]
        }
      ],
      "idea": "في نموذج **von Neumann**، الـInstructions والـData بيتخزّنوا مع بعض في نفس الـMain Memory اللي نقدر نقرا منها ونكتب فيها.\nلما تغيّر الـProgram، بتغيّر الـInstructions اللي في الـMemory من غير ما تعيد توصيل الدوائر. الـCPU بيعرف الـWord اللي قراها Instruction ولا Data من الخطوة اللي هو فيها.",
      "examFocus": "في **Midterm Q3** أهم حاجة في الـStored Program إن الـInstructions والـData في **نفس الـMain Memory**، وإننا بنقدر نقرا منها ونكتب فيها.\nفي **Q4** المطلوب Register. حدّد الأول السؤال عن Address ولا Contents. لو Address، شوف بتاع إيه بالظبط.",
      "examTip": "لو قال next instruction يبقى PC. لو عايز الـAddress اللي هنقرا منه أو هنكتب فيه يبقى MAR. لو عايز المحتوى نفسه يبقى MBR.",
      "subheading": "The Stored-Program Concept",
      "termTitle": "IAS Memory Format",
      "memory": [
        {
          "label": "Stored program",
          "cues": [
            "Instructions and data",
            "Same",
            "Read-write main memory"
          ],
          "how": "اسأل إيه اللي بيتخزّن؟ Instructions وData. فين؟ في نفس الـMain Memory. إيه صفتها؟ Read-write.",
          "answer": "A stored-program computer stores instructions and data in the same read-write main memory."
        },
        {
          "label": "PC, MAR and MBR",
          "cues": [
            "Next instruction",
            "Current address",
            "Transferred word"
          ],
          "how": "هجيب الـInstruction الجاية منين؟ ده PC.\nهقرا أو هكتب فين دلوقتي؟ ده MAR.\nإيه اللي بيتنقل فعلًا؟ ده MBR.",
          "answer": "PC: address of the next instruction to fetch.\nMAR: address of the current memory access.\nMBR: word being transferred."
        },
        {
          "label": "IR vs. IBR",
          "cues": [
            "Current opcode",
            "Buffered instruction"
          ],
          "how": "حرف B في IBR من Buffer. ده بيحتفظ بالـInstruction اليمين كاملة. أما IR في IAS بيمسك الـOpcode بس.",
          "answer": "IR holds the current opcode. IBR holds the right-hand instruction until needed."
        },
        {
          "label": "IAS format",
          "cues": [
            "40-bit word",
            "Two 20-bit instructions",
            "8 and 12"
          ],
          "how": "ابدأ بالـWord، اقسمها لنصين، وبعدين قسّم كل Instruction لـOpcode وAddress. قول كام Bit مع كل جزء.",
          "answer": "A 40-bit IAS word can hold two 20-bit instructions. Each has an 8-bit opcode and a 12-bit address."
        }
      ],
      "walk": {
        "ref": "mid-4",
        "cue": "address of the next instruction",
        "reason": "كلمة address بتخلّينا نستبعد أي Register شايل المحتوى نفسه. وعبارة next instruction معناها إننا عايزين الـAddress بتاع الـInstruction اللي هنعملها Fetch بعد كده. عشان كده بنختار PC.",
        "contrast": "Address of the next memory read or write",
        "contrastResult": "MAR",
        "tip": "لو المطلوب الـAddress اللي هنستخدمه في Memory Read أو Memory Write، يبقى MAR. لو المطلوب الـWord اللي بتتنقل، مش الـAddress بتاعها، يبقى MBR."
      },
      "opcodes": [
        [
          "0A",
          "LOAD MQ",
          "Copy MQ into AC."
        ],
        [
          "09",
          "LOAD MQ,M(X)",
          "Read M(X) into MQ."
        ],
        [
          "21",
          "STOR M(X)",
          "Write AC to M(X)."
        ],
        [
          "01",
          "LOAD M(X)",
          "Read M(X) into AC."
        ],
        [
          "02",
          "LOAD −M(X)",
          "Load the negated word."
        ],
        [
          "03",
          "LOAD |M(X)|",
          "Load the absolute value."
        ],
        [
          "04",
          "LOAD −|M(X)|",
          "Load the negative absolute value."
        ],
        [
          "0D",
          "JUMP M(X,0:19)",
          "Jump to the left instruction."
        ],
        [
          "0E",
          "JUMP M(X,20:39)",
          "Jump to the right instruction."
        ],
        [
          "0F",
          "JUMP+ M(X,0:19)",
          "Jump left if AC is nonnegative."
        ],
        [
          "10",
          "JUMP+ M(X,20:39)",
          "Jump right if AC is nonnegative."
        ],
        [
          "05",
          "ADD M(X)",
          "Add the word to AC."
        ],
        [
          "07",
          "ADD |M(X)|",
          "Add its absolute value."
        ],
        [
          "06",
          "SUB M(X)",
          "Subtract the word from AC."
        ],
        [
          "08",
          "SUB |M(X)|",
          "Subtract its absolute value."
        ],
        [
          "0B",
          "MUL M(X)",
          "Multiply MQ by the word; high part in AC, low part in MQ."
        ],
        [
          "0C",
          "DIV M(X)",
          "Divide AC by the word; quotient in MQ, remainder in AC."
        ],
        [
          "14",
          "LSH",
          "Shift AC left one bit."
        ],
        [
          "15",
          "RSH",
          "Shift AC right one bit."
        ],
        [
          "12",
          "STOR M(X,8:19)",
          "Copy the low 12 bits of AC into the left address."
        ],
        [
          "13",
          "STOR M(X,28:39)",
          "Copy the low 12 bits of AC into the right address."
        ]
      ],
      "bridge": "الـCPU جواه Control Unit، وALU، وRegisters. هنمشي مع Instruction واحدة عشان نربط الأجزاء دي ببعض ونشوف دور كل واحد فيهم.",
      "leadFigure": "1.6",
      "pastRefs": [],
      "titleAr": "البرنامج المتخزّن وجهاز IAS",
      "termTitleAr": "شكل الكلمة في ذاكرة IAS",
      "subheadingAr": "فكرة البرنامج المتخزّن"
    },
    {
      "id": "evolution",
      "section": "1.3",
      "title": "Generations and Moore’s Law",
      "enTitle": "Computer Generations and Moore’s Law",
      "intro": "عشان ترتّب الأجيال، ركّز على **نوع المكوّن اللي الدوائر اتبنت بيه**. بعد كده شوف إزاي قدرنا نحط مكوّنات أكتر على نفس الـChip.",
      "terms": [
        {
          "term": "Vacuum Tubes and Transistors",
          "ar": "في أول جيل استخدموا Vacuum Tubes عشان يبنوا الـLogic والـMemory.\nفي تاني جيل الـTransistor بقى بديل أصغر، وبيستهلك طاقة أقل وحرارته أقل. في نفس الفترة اتطوّرت الـHigh-Level Languages والـSystem Software.\nالاتنين ينفع يحققوا وظيفة Switching؛ التحول للترانزستور قلّل الحجم والطاقة والحرارة. الفرق في تكنولوجيا التنفيذ، مش إن البرامج توقفت عن استخدام البتات.",
          "en": "First generation: vacuum tubes.\nSecond generation: transistors.",
          "keys": [
            "vacuum tubes",
            "transistors"
          ],
          "titleAr": "الصمامات والترانزستورات"
        },
        {
          "term": "IBM 7094 · Data Channels",
          "ar": "الـData Channel كانت بتنفّذ I/O Instructions بنفسها بعد ما الـCPU يبدأ العملية. كده الـCPU يقدر يكمّل شغل تاني من غير ما يتابع كل خطوة.\nالـMultiplexor بينظّم وصول الـCPU والـChannels للـMemory المشتركة.\nلو الـCPU بيدير كل حركة I/O بنفسه، الأجهزة البطيئة تشغله وقت طويل. الـChannel يتولّى شغل النقل المكلّف به ويترك المعالج الرئيسي لشغل تاني.",
          "en": "A data channel manages I/O transfers independently of the CPU. The multiplexor coordinates memory access.",
          "keys": [
            "I/O transfers",
            "memory access"
          ],
          "titleAr": "قنوات البيانات في IBM 7094"
        },
        {
          "term": "Integrated Circuits",
          "ar": "أهم حاجة في تالت جيل كانت الـIntegrated Circuits. بعد كده عدد المكوّنات اللي بنحطها على الـChip زاد، فانتقلنا من LSI لـVLSI وبعدها ULSI.\nوده اللي سمح نحط الـCPU كله على Chip واحدة. ساعتها بنسمّيه **Microprocessor**.\nبدل توصيل عناصر منفصلة خارج الشريحة، عناصر كتير بتتصنّع مع بعض على نفس القطعة. ده يقلل مسافات التوصيل وعدد الوصلات الخارجية ويتيح وظائف أكتر في نفس الحجم.",
          "en": "Third generation: integrated circuits.\nA microprocessor implements the entire CPU on one chip.",
          "keys": [
            "integrated circuits",
            "entire CPU on one chip"
          ],
          "titleAr": "الدوائر المتكاملة"
        },
        {
          "term": "Semiconductor Memory",
          "ar": "في الـMagnetic Core Memory، لما بنقرا الـBit حالتها بتتغيّر، فكنّا بنكتب القيمة تاني.\nالـChip بتاعة Fairchild في المحاضرة سنة ١٩٧٠ خزّنت 256 bits، والقراءة ما كانتش بتمسح القيمة. وفي ١٩٧٤ بقت تكلفة الـBit في الـSemiconductor Memory أقل من الـCore Memory.\nكل جيل يقدر يحط خلايا أكتر في نفس المساحة أو يقلل تكلفة الـBit. سرعة وصول الذاكرة وكثافة الخلايا حاجتين مختلفتين؛ زيادة الكثافة مش معناها زمن وصول أقل بنفس النسبة.",
          "en": "Semiconductor memory increased storage density and reduced access time and cost per bit.",
          "keys": [
            "storage density",
            "cost per bit"
          ],
          "titleAr": "الذاكرة شبه الموصلة"
        },
        {
          "term": "Moore’s Law",
          "ar": "اللي بيتضاعف في **Moore’s Law** هو عدد الـTransistors على الـChip الواحدة.\nحسب الكتاب، العدد ده كان بيتضاعف تقريبًا كل سنة في البداية. من السبعينات بقت الفترة حوالي ١٨ شهر. دي ملاحظة تاريخية، مش قاعدة ثابتة لسرعة أي CPU.\nهو ملاحظة عن اتجاه عدد الترانزستورات على الشريحة بمرور الوقت. ما تكتبش إن سرعة كل برنامج أو تردد الـCPU لازم يتضاعف بنفس المعدل.",
          "en": "The number of transistors per chip doubled roughly every year at first, then about every 18 months.",
          "keys": [
            "transistors per chip",
            "18 months"
          ],
          "titleAr": "قانون مور"
        },
        {
          "term": "Compatible Computer Families",
          "ar": "الـComputer Family ممكن يبقى فيها موديلات بسرعات وأسعار وسعات مختلفة، لكن الـInstruction Set والـOperating System فيهم متشابهين.\nده بيسمح تشغّل نفس البرامج على موديل أقوى طالما بيدعم الـInstructions والموارد المطلوبة. دي نفس العلاقة بين الـArchitecture والـOrganization.\nفي System/360 ركّز على التوافق بين الموديلات. في PDP-8 ركّز على الـOmnibus اللي بيربط الـCPU والـMemory والـI/O.\nالتوافق معناه إن البرامج الموافقة للمواصفات المشتركة تقدر تشتغل على أكتر من موديل. حجم الـMemory، طريقة الربط، وسرعة التنفيذ ممكن يختلفوا؛ التوافق مش تطابق كل الـHardware.",
          "en": "A compatible family has similar instruction sets and operating systems, with different performance, capacities and costs.",
          "keys": [
            "similar instruction sets"
          ],
          "titleAr": "التوافق بين أفراد عيلة أجهزة"
        }
      ],
      "takeaway": "لما عدد الوصلات بين الـChips يقل، أماكن الأعطال المحتملة بتقل. ولما المسارات تقصر، الإشارة بتوصل أسرع. دي فوايد ممكن تحصل مع زيادة الـIntegration، لكن مش دي صياغة Moore’s Law.",
      "practice": [
        "dr-10",
        "drill-moore",
        "rev-8",
        "rev-9",
        "drill-generation",
        "drill-integration"
      ],
      "deeper": [
        {
          "label": "Transistors, System Software and Data Channels",
          "refs": [
            22,
            24,
            25
          ]
        },
        {
          "label": "Gates, Memory Cells and Chip Fabrication",
          "refs": [
            26,
            27,
            28,
            29
          ]
        },
        {
          "label": "The Transistor Growth Curve and Generation Table",
          "refs": [
            30,
            31,
            23
          ]
        },
        {
          "label": "System/360, Compatibility and the PDP-8 Bus",
          "refs": [
            32,
            33,
            34
          ]
        },
        {
          "label": "Semiconductor Memory and the Microprocessor",
          "refs": [
            35,
            36,
            37
          ]
        }
      ],
      "idea": "الـLogic Gate بتعمل عملية منطقية، والـMemory Cell بتحتفظ بـBit واحدة. اللي بيربطهم ببعض هو الـInterconnections.\nلما كل مكوّن كان بيتصنّع لوحده، عدد الوصلات كان بيزيد مع تعقيد الجهاز. مع الـIntegrated Circuit بقينا بنصنّع مكوّنات كتير ووصلاتها على نفس الـChip.",
      "examFocus": "في **Sheet 1.10** قول إيه اللي بيتضاعف، وفين، وكل قد إيه. لو الاختيار بيتكلم عن مضاعفة الـClock Rate، ده مش Moore’s Law.\nنفس السؤال رقمه 1.7 في مراجعة الكتاب، مش في شيت الدكتور.",
      "examTip": "لما يقول Explain اذكر العدد والفترة، مش بس إن الأداء اتحسّن.",
      "subheading": "Why Integration Matters",
      "termTitle": "Generations and Technology",
      "memory": [
        {
          "label": "Moore’s law",
          "cues": [
            "Transistors",
            "Per chip",
            "Double",
            "Interval"
          ],
          "how": "اسأل عدد إيه؟ Transistors. فين؟ على كل Chip. بيزيد إزاي؟ بيتضاعف. فاضل تقول الفترة زي ما جت في المقرر.",
          "answer": "The transistor count per chip doubled roughly every year at first, then about every 18 months from the 1970s."
        },
        {
          "label": "Computer generations",
          "cues": [
            "Vacuum tubes",
            "Transistors",
            "ICs",
            "Increasing integration"
          ],
          "how": "افتكر أول تلات أجيال بنوع المكوّن. بعد كده اللي بيزيد هو مستوى الـIntegration.",
          "answer": "Vacuum tubes, transistors, integrated circuits, then LSI, VLSI and ULSI."
        },
        {
          "label": "Microprocessor",
          "cues": [
            "Entire CPU",
            "Single chip"
          ],
          "how": "حاجتين بس: الـCPU كله، وعلى Chip واحدة. متزوّدش شرط إن الـMemory والـI/O لازم يبقوا عليه.",
          "answer": "A microprocessor is a CPU implemented on a single integrated-circuit chip."
        }
      ],
      "walk": {
        "ref": "dr-10",
        "cue": "Explain Moore’s law",
        "reason": "كلمة Explain معناها متكتبش إن العدد بيتضاعف وتسكت. حدّد عدد الـTransistors على كل Chip، وبعدها اذكر الفترة.",
        "contrast": "Does Moore’s law predict a doubling of clock frequency?",
        "contrastResult": "No. It refers to the number of transistors per chip.",
        "tip": "هنا بدّل عدد الـTransistors بالـClock Frequency، فالجملة بقت غلط. دي صياغة تدريب على نفس التعريف."
      },
      "bridge": "في جزء IAS شفنا إزاي الـCPU بيعمل Fetch وExecute. هنا هنشوف إزاي نفس الوظايف اتنفّذت بـHardware أصغر وأسرع على مدار الأجيال.",
      "pastRefs": [],
      "titleAr": "أجيال الكمبيوتر وقانون مور",
      "termTitleAr": "الأجيال والتكنولوجيا",
      "subheadingAr": "ليه تجميع الدواير فرّق؟"
    },
    {
      "id": "speed",
      "section": "1.4",
      "title": "Intel x86 Evolution",
      "enTitle": "Evolution of Intel x86",
      "intro": "متقارنش رقمين من جدول Intel غير لما تعرف كل رقم بيقيس إيه.\nفيه فرق بين **كمية الـData اللي بتتنقل في المرة** و**عدد الأماكن اللي الـCPU يقدر يوصل لها**.",
      "terms": [
        {
          "term": "4004, 8008 and 8080",
          "ar": "في ترتيب المقرر، 4004 أول Microprocessor. بعده 8008 اشتغل بعرض 8 bits.\nالـ8080 اتصمّم عشان يشغّل أنواع مختلفة من البرامج، عشان كده بنقول عليه General-Purpose Microprocessor.\nالميزة في الـMicroprocessor إن وظائف الـCPU اتجمعت على شريحة. قارن الأجيال بعرض البيانات والوظائف المدعومة، مش برقم الاسم كأنه قياس سرعة.",
          "en": "4004: first single-chip CPU in this series.\n8008: 8-bit processor.\n8080: general-purpose microprocessor.",
          "keys": [
            "single-chip CPU",
            "general-purpose"
          ],
          "titleAr": "بداية المعالجات الدقيقة"
        },
        {
          "term": "8086 vs. 8088",
          "ar": "الـ8086 بداية عيلة x86. عرض الـData Bus فيه 16 bits. في 8088 عرض الـExternal Data Bus قلّ لـ8 bits.\nالاتنين عندهم 20 bits للـAddress Bus. عشان كده كل واحد فيهم يقدر يوصل لـ1 MB.\nفي جدول الكتاب الاتنين ليهم صلة بنفس عيلة الأوامر، لكن Data Bus الخارجي 16 bits في 8086 و8 في 8088. ما تخلطش عرض الـData Bus بعدد Address Bits.",
          "en": "8086: 16-bit data bus.\n8088: 8-bit data bus.\nBoth: 20-bit address bus.",
          "keys": [
            "16-bit data bus",
            "8-bit data bus",
            "20-bit address bus"
          ],
          "titleAr": "8086 مقابل 8088"
        },
        {
          "term": "80286, 80386 and 80486",
          "ar": "في 286، الـAddressable Memory وصلت لـ16 MB.\nمع 386 ظهر 32-bit x86، ومع 486 اتطوّرت الـCache والـPipelining.\nإضافة قدرة على العنونة أو تنفيذ داخلي أحسن ممكن تحصل مع الحفاظ على تشغيل برامج أقدم. ما تستنتجش من توافق الـISA إن ترتيب الدواير الداخلية فضل ثابت.",
          "en": "80286: 16 MB.\n80386: 32-bit x86.\n80486: improved cache and pipelining.",
          "keys": [
            "32-bit x86",
            "pipelining"
          ],
          "titleAr": "تطوّر أجيال x86"
        },
        {
          "term": "Physical vs. Virtual Memory",
          "ar": "الـPhysical Memory هي اللي موجودة فعليًا. الـProgram بيستخدم Virtual Addresses، والـMMU بتترجمها لـPhysical Addresses.\nعشان كده الرقم اللي في صف Virtual Memory مش معناه إن الجهاز متركّب فيه نفس الكمية من الـRAM.\nالبرنامج بيستخدم Virtual Address، والنظام يوصل منه للمكان الفعلي المناسب. مساحة العناوين الظاهرة للبرنامج مش دليل إن نفس الكمية مركّبة RAM فعليًا.",
          "en": "Virtual addresses are translated into physical addresses. The virtual address space need not equal installed RAM.",
          "keys": [
            "physical addresses"
          ],
          "titleAr": "العنوان الظاهري والذاكرة الفعلية"
        },
        {
          "term": "Pentium and Core",
          "ar": "لو الـCore تقدر تبدأ كذا Instruction مستقلّة في نفس الـCycle، ده **Superscalar**.\nلو Instruction واحدة بتتطبّق على كذا Data Element مع بعض، ده **SIMD**.\nلو الـChip عليها كذا Core، ده **Multicore**. التلاتة بيحققوا Parallelism، بس كل واحد في مستوى مختلف.\nSuperscalar يستغل أكتر من مسار تنفيذ جوه Core؛ Multicore يضيف Cores مستقلة على نفس الشريحة. الاتنين بيساعدوا الأداء، لكن مش نفس نوع التوازي.",
          "en": "Superscalar: multiple instructions per cycle.\nSIMD: one instruction, multiple data elements.\nMulticore: multiple cores per chip.",
          "keys": [
            "Superscalar",
            "SIMD",
            "Multicore"
          ],
          "titleAr": "التنفيذ المتوازي وتعدد الأنوية"
        }
      ],
      "takeaway": "الـClock Rate بيقول الساعة بتعمل كام Cycle في الثانية. الـExecution Time بيتأثر كمان بعدد الـInstructions ومتوسط الـCycles لكل Instruction، اللي هو CPI. عشان تقارن الأداء، قارن وقت نفس الشغل، مش الـClock Rate بس.",
      "practice": [
        "past-f24-6",
        "past-f25-5",
        "past-m23-25",
        "past-f21-35",
        "drill-intel",
        "drill-parallel"
      ],
      "deeper": [
        {
          "label": "Bus Width, Physical Memory and Virtual Memory",
          "refs": [
            38,
            39,
            40,
            41
          ]
        },
        {
          "label": "Milestones from Intel 8080 to Core",
          "refs": [
            43,
            44
          ]
        },
        {
          "label": "CISC, RISC and Backward Compatibility",
          "refs": [
            42
          ]
        }
      ],
      "idea": "عرض الـData Bus بيحدّد كام Bit يقدروا يتنقلوا في نفس المرة.\nعدد الخطوط في الـAddress Bus بيحدّد كام Address مختلف نقدر نختاره. لو كل Address بيشاور على Byte، يبقى عدد الـAddresses هو عدد الـBytes اللي نقدر نوصل لها.",
      "examFocus": "في **Final 2024 Q6** مطلوب عرض الـData Bus للـ8088. في **Final 2025 Q5** بيسأل عن الـAddress Bus للـ8086.\nقبل ما تختار اقرأ اسم الموديل واتأكد هو قال Data ولا Address.",
      "examTip": "الـData Bus بتحدّد كمية الـData في النقلة، والـAddress Bus بتحدّد عدد الـAddresses المتاحة.",
      "subheading": "Data Bus vs. Address Bus",
      "termTitle": "Intel Processor Milestones",
      "memory": [
        {
          "label": "Intel milestones",
          "cues": [
            "4004",
            "8080",
            "8086",
            "8088"
          ],
          "how": "اربط كل اسم بنقطة واحدة: أول Microprocessor، وبعده General-purpose، وبعدين بداية x86، وآخر واحد استخدمته IBM في أول PC.",
          "answer": "4004: single-chip CPU.\n8080: general-purpose microprocessor.\n8086: first x86 processor.\n8088: used in the original IBM PC."
        },
        {
          "label": "Performance",
          "cues": [
            "Instruction count",
            "Cycles per instruction",
            "Clock rate"
          ],
          "how": "ابدأ بعدد الـInstructions، وكل Instruction بتحتاج كام Cycle في المتوسط، والساعة بتعمل كام Cycle في الثانية. الـClock Rate لوحده مش إجابة.",
          "answer": "CPU time depends on instruction count, average cycles per instruction and clock rate."
        }
      ],
      "walk": {
        "ref": "past-f24-6",
        "cue": "data bus of the 8088",
        "reason": "ثبّت اسم الموديل الأول: 8088. بعدين شوف نوع الـBus. هو طالب عرض الـData Bus مش عدد الـAddress Bits ولا حجم الـMemory.",
        "contrast": "Address bus of the 8086",
        "contrastResult": "20 bits",
        "tip": "الكلمتين اتغيّروا: المطلوب Address Bus والموديل 8086. دي صياغة فاينل يناير ٢٠٢٥، سؤال ٥."
      },
      "bridge": "زي ما خدنا في تطوّر الـHardware، زيادة الـIntegration سمحت نحط الـCPU على Chip واحدة. دلوقتي هنتابع إزاي Intel طوّرت الـMicroprocessors بتاعتها.",
      "pastRefs": [
        "final-dec-2025-q1-7"
      ],
      "titleAr": "تطوّر معالجات إنتل",
      "termTitleAr": "محطات في تطور إنتل",
      "subheadingAr": "مسار البيانات ومسار العناوين"
    },
    {
      "id": "embedded",
      "section": "1.5",
      "title": "Embedded Systems and IoT",
      "enTitle": "Embedded Systems and IoT",
      "intro": "الـ**Embedded System** بيجمع Hardware وSoftware جوّه منتج أكبر عشان يعمل شغل محدّد. اللي بيحدّد نوع النظام هو دوره في المنتج، مش حجمه.",
      "terms": [
        {
          "term": "Sensors and Actuators",
          "ar": "الـSensor بياخد قراءة من البيئة. لو الإشارة Analog بنحوّلها لقيمة Digital بمحوّل A/D.\nالـProcessor بيحدّد الردّ. لو الـActuator محتاج إشارة Analog، بنستخدم D/A قبل ما نوصّلها له.\nSensor يحوّل حاجة من البيئة لإشارة تتقرا؛ Actuator يعمل تأثير في البيئة حسب أمر النظام. ترتيبهم بيفرق Input عن Output في دورة التحكّم.",
          "en": "Sensors provide input. Actuators carry out the required physical response.",
          "keys": [
            "Sensors",
            "Actuators"
          ],
          "titleAr": "الاستشعار والتأثير في الجهاز"
        },
        {
          "term": "Microcontroller",
          "ar": "الـMicrocontroller بيضم Processor وMemory وI/O على Chip واحدة. غالبًا بيبقى فيه كمان Timers عشان ينظّم الأحداث اللي مرتبطة بوقت معيّن.\nدمج الـCPU والـMemory والـPeripherals على Chip يقلل التوصيلات والطاقة في جهاز مخصص. ده مش معناه إن أي جهاز مدمج لازم يبقى قليل الإمكانيات.",
          "en": "A microcontroller integrates a processor, memory and I/O peripherals on one chip.",
          "keys": [
            "on one chip"
          ],
          "titleAr": "متحكّم على شريحة واحدة"
        },
        {
          "term": "Application vs. Dedicated Processor",
          "ar": "الـApplication Processor يقدر يشغّل Operating System كامل وتطبيقات مختلفة.\nالـDedicated Processor بيشتغل في مهمة واحدة أو عدد قليل من المهام، فممكن نقلّل الحجم والتكلفة على قد المطلوب.\nاختيار معالج لتشغيل Apps متعددة يختلف عن اختيار واحد يخدم وظيفة ثابتة بتوقيت متوقع. المهم متطلبات المنتج مش أي اسم أسرع في المطلق.",
          "en": "Application processor: runs a complex operating system and varied apps.\nDedicated processor: handles a few specific tasks.",
          "keys": [
            "complex operating system",
            "specific tasks"
          ],
          "titleAr": "معالج تطبيقات أو معالج مخصص"
        },
        {
          "term": "Embedded Operating Systems",
          "ar": "قدامك طريقتين عشان تجهّز الـOperating System.\nيا إمّا تعدّل OS موجود عشان يشتغل بالموارد المتاحة، يا إمّا تبني OS من البداية على قد احتياجات الجهاز.\nبعض الأجهزة تشتغل من غير نظام تشغيل كبير، وبعضها محتاج RTOS عشان توقيت الاستجابة يبقى متوقع. Real-time مش معناها أسرع نتيجة فقط؛ التأخير له حد مطلوب.",
          "en": "Adapt an existing OS or design one specifically for embedded use.",
          "keys": [
            "Adapt",
            "design"
          ],
          "titleAr": "نظام تشغيل مناسب للمهمة"
        },
        {
          "term": "Deeply Embedded Systems and IoT",
          "ar": "الـDeeply Embedded System بيشتغل غالبًا من غير تدخل مباشر من المستخدم. الوقت والـMemory والطاقة عنده محدودين.\nفكرة الـInternet of Things إن الأجهزة الذكية والـSensors والـActuators بتتربط ببعض وتتبادل Data.\nالمحاضرة بترتّب الانتشار بداية من IT، ثم OT، وبعدها Personal Technology، وأخيرًا Sensor/Actuator Technology. آخر مرحلة دي هي الأقرب للـIoT.\nممكن جهاز صغير يتفاعل مع البيئة محليًا، وممكن يشارك قياساته مع أجهزة تانية عبر شبكة. Embedded بيصف دوره جوّه المنتج؛ IoT بيضيف فكرة الاتصال بين الأجهزة.",
          "en": "Deeply embedded systems are tightly constrained and usually single-purpose.\nIoT connects smart devices, sensors and actuators.",
          "keys": [
            "single-purpose",
            "IoT connects"
          ],
          "titleAr": "الأنظمة شديدة الدمج وإنترنت الأشياء"
        }
      ],
      "takeaway": "الـMicroprocessor بيجمع الـCPU على Chip واحدة. الـMicrocontroller بيضيف الـMemory والـI/O على نفس الـChip. الفرق ده هيساعدنا نختار فئة الـProcessor المناسبة لكل نظام.",
      "practice": [
        "dr-7",
        "past-m23-4",
        "past-m23-10",
        "drill-mcu",
        "drill-real-time",
        "drill-deep",
        "drill-processors"
      ],
      "deeper": [
        {
          "label": "Sensors, Converters and Timing Constraints",
          "refs": [
            45,
            46
          ]
        },
        {
          "label": "Processor, Memory and Operating System Choices",
          "refs": [
            49,
            48
          ]
        },
        {
          "label": "Deeply Embedded Devices and the IoT",
          "refs": [
            47,
            50
          ]
        }
      ],
      "idea": "لو النظام لازم يردّ قبل Deadline معيّن، مش كفاية النتيجة تبقى صح. لازم كمان توصل في ميعادها. ده معنى **Real-Time Constraint**.\nلو فيه كذا نشاط شغّال مع بعض، لازم ننظّم تنفيذهم عشان كل نشاط يخلص في وقته.",
      "examFocus": "في **Sheet 1.7** اذكر بيتكوّن من إيه، موجود جوّه إيه، وبيعمل إيه.\nفي الاختيار، within a product بتشير لـEmbedded، وinterconnection of smart devices بتشير لـIoT. مش كل Embedded System لازم يبقى متوصل بالإنترنت.",
      "examTip": "لو طلب تعريف Embedded، اذكر علاقة النظام بالمنتج ودوره فيه. الاتصال بالإنترنت مش شرط.",
      "subheading": "Real-Time Constraints",
      "termTitle": "Embedded System Design",
      "memory": [
        {
          "label": "Embedded system",
          "cues": [
            "Hardware and software",
            "Larger product",
            "Specific function"
          ],
          "how": "متكوّن من إيه؟ موجود جوّه إيه؟ وبيعمل إيه؟ التلات إجابات دول هما التعريف كله.",
          "answer": "An embedded system combines hardware and software within a larger product to perform specific functions."
        },
        {
          "label": "Microcontroller",
          "cues": [
            "Processor",
            "Memory",
            "I/O",
            "One chip"
          ],
          "how": "ابدأ بالـCPU، زوّد Memory وI/O، واختم بإنهم كلهم على Chip واحدة.",
          "answer": "A microcontroller integrates a processor, memory and I/O peripherals on one chip."
        },
        {
          "label": "IoT",
          "cues": [
            "Interconnect",
            "Smart devices",
            "Sensors and actuators"
          ],
          "how": "المهم تفتكر كلمة Interconnect. لو قلت إن الجهاز ذكي بس، لسه ما وضّحتش إيه اللي مخليه جزء من الـIoT.",
          "answer": "The Internet of Things interconnects smart devices, including embedded sensors and actuators."
        }
      ],
      "walk": {
        "ref": "past-m23-10",
        "cue": "within a product",
        "reason": "الكلام عن Hardware وSoftware جوّه منتج، مش عن ربط مجموعة منتجات. دي علامة Embedded System.",
        "contrast": "Interconnection of smart devices",
        "contrastResult": "Internet of Things (IoT)",
        "tip": "لو التركيز على الأجهزة الذكية وهي بتتصل ببعض، يبقى IoT. الصياغة دي ظهرت في نفس ورقة الميد، سؤال ٤."
      },
      "bridge": "في x86 اتكلمنا عن الأداء. لما تختار CPU عشان يشتغل جوّه منتج، فيه حاجات تانية تهمّك زي الطاقة والحجم والوقت اللي لازم يردّ فيه.",
      "pastRefs": [],
      "titleAr": "الأنظمة المدمجة وإنترنت الأشياء",
      "termTitleAr": "تصميم النظام المدمج",
      "subheadingAr": "الوقت المطلوب للاستجابة"
    },
    {
      "id": "arm",
      "section": "1.6",
      "title": "ARM Architecture",
      "enTitle": "ARM Architecture",
      "intro": "**ARM** مش اسم Chip واحدة. دي عيلة مبنية على مبادئ RISC. من مميزاتها إن الـChip Area والـPower Consumption قليلين، وده مناسب لأجهزة كتير من نوع Embedded Systems.",
      "terms": [
        {
          "term": "Cortex-A · Applications",
          "ar": "الفئة دي بتشغّل Applications مختلفة وOS كامل. بتستخدم Memory Management Unit أو MMU عشان تدعم الـVirtual Memory.\nوجود MMU يساعد نظام تشغيل كامل يترجم Virtual Addresses ويدير مساحات برامج مختلفة. ده سبب ارتباط فئة A بالتطبيقات الغنية مش مجرد حرف في الاسم.",
          "en": "Cortex-A supports complex operating systems and virtual memory.",
          "keys": [
            "virtual memory"
          ],
          "titleAr": "فئة التطبيقات"
        },
        {
          "term": "Cortex-R · Real Time",
          "ar": "التركيز هنا على الـResponse Latency. المطلوب إن الـProcessor يردّ بسرعة وفي وقت نقدر نتوقّعه.\nفي النماذج اللي في الكتاب، الـMemory Protection Unit أو MPU بتحمي حدود كل منطقة في الـMemory.\nالركيزة هنا إن زمن الاستجابة يبقى قصير ومتوقع في نظام حساس للتأخير. حماية مناطق الذاكرة بـMPU غير الترجمة الكاملة للعناوين اللي بيعملها MMU.",
          "en": "Cortex-R targets low-latency, real-time control.",
          "keys": [
            "real-time control"
          ],
          "titleAr": "فئة الاستجابة في وقت حقيقي"
        },
        {
          "term": "Cortex-M · Microcontrollers",
          "ar": "الفئة دي للـMicrocontrollers. بتركّز على توفير الطاقة وسرعة التعامل مع الـInterrupts.\nالـInterrupt إشارة بتنبّه الـCPU إن فيه حاجة محتاجة يتعامل معاها.\nالمطلوب غالبًا استهلاك طاقة قليل وتعامل سريع مع الأحداث، مش تشغيل Desktop OS. اختيار الفئة بيتحدد بالوظيفة والموارد المتاحة.",
          "en": "Cortex-M targets microcontrollers with low power and fast interrupt handling.",
          "keys": [
            "low power",
            "interrupt handling"
          ],
          "titleAr": "فئة المتحكمات"
        },
        {
          "term": "Cortex-M0, M0+, M3 and M4",
          "ar": "الـM0 بيركّز على البساطة والتكلفة القليلة. الـM0+ بيستهلك طاقة أقل.\nالـM3 فيه إمكانيات أكبر للـTrace والـDebug. والـM4 بيضيف Instructions للـDigital Signal Processing أو DSP.\nالفئات داخل Cortex-M نفسها مش مستوى واحد. في المقرر فيه مقارنة بين بساطة النماذج الصغيرة ودعم مميزات إضافية زي DSP Instructions في M4.",
          "en": "M0: low cost. M0+: improved energy efficiency.\nM3: trace and debug. M4: digital signal processing.",
          "keys": [
            "M0+",
            "digital signal processing"
          ],
          "group": "Inside the Cortex-M Family",
          "titleAr": "نماذج فئة المتحكمات"
        },
        {
          "term": "Cortex-M3 · Instruction and Data Paths",
          "ar": "الـCore في Cortex-M3 فيها مسار للـInstructions ومسار تاني للـData، فممكن نوصل للاتنين في نفس الوقت. ده أسلوب Harvard.\nقارنه بنموذج von Neumann التقليدي اللي بيستخدم مسار مشترك للاتنين.\nالـCore جوّه الـProcessor. والـProcessor مع الـFlash والـSRAM والـPeripherals بيكوّنوا الـMicrocontroller.\nوجود مسارات منفصلة يساعد جلب الأمر والوصول للبيانات يقللوا التنافس. ده وصف تنظيم داخلي؛ مش كفاية لوحده للحكم على مساحة العناوين اللي البرنامج شايفها.",
          "en": "The Cortex-M3 core has separate instruction and data paths, allowing concurrent accesses.",
          "keys": [
            "separate instruction and data paths"
          ],
          "titleAr": "مسارات الأوامر والبيانات في M3"
        }
      ],
      "takeaway": "الـ**MMU** بترجم الـVirtual Address لـPhysical Address.\nالـ**MPU** بتحدّد مين مسموح له يوصل لكل منطقة في الـMemory. الـTranslation حاجة والـProtection حاجة تانية.",
      "practice": [
        "dr-8",
        "drill-profile",
        "drill-arm-risc",
        "drill-mmu",
        "drill-cortex",
        "drill-family",
        "drill-thumb"
      ],
      "deeper": [
        {
          "label": "Origins, Licensing and Thumb Instructions",
          "refs": [
            51
          ]
        },
        {
          "label": "Cortex Families, MMU and MPU",
          "refs": [
            52
          ]
        },
        {
          "label": "The Cortex-M3 Microcontroller",
          "refs": [
            53
          ]
        }
      ],
      "idea": "الشركة ممكن تاخد ترخيص لتصميم Processor جاهز وتحطّه جوّه الـChip بتاعتها. وممكن ترخّص الـArchitecture نفسها وتعمل تصميمها الخاص المتوافق معاها.\nلاحظ إننا رجعنا لأول جزء: نفس الـArchitecture مش شرط يبقى ليها نفس الـOrganization.",
      "examFocus": "في **Sheet 1.8** المطلوب تعريف ARM، مش فكّ الاختصار بس. ابدأ بفكرة RISC، وبعدها الاستخدام في الـEmbedded Systems وميزة الطاقة والمساحة.\nفي التدريب على Cortex، اربط كل حرف بنوع الشغل اللي الفئة بتستهدفه.",
      "examTip": "متكتفيش بفكّ الاختصار. اذكر مبدأ التصميم والاستخدام والميزة.",
      "subheading": "Processor Design vs. Architecture License",
      "termTitle": "Cortex Profiles",
      "memory": [
        {
          "label": "ARM architecture",
          "cues": [
            "RISC",
            "Embedded",
            "Low power",
            "Small area"
          ],
          "how": "ابدأ بـRISC، بعدها Embedded Systems، وبعدين سببين يخلوها مناسبة ليهم: الطاقة والمساحة.",
          "answer": "ARM is a RISC-based processor architecture widely used in embedded systems for its low power consumption and small chip area."
        },
        {
          "label": "Cortex profiles",
          "cues": [
            "A: Applications",
            "R: Real time",
            "M: Microcontrollers"
          ],
          "how": "أول حرف هو المفتاح. قول اسم الفئة وبعده أول كلمة في الاستخدام بتاعها.",
          "answer": "Cortex-A targets applications.\nCortex-R targets real-time control.\nCortex-M targets microcontrollers."
        },
        {
          "label": "MMU vs. MPU",
          "cues": [
            "Manage: translate",
            "Protect: restrict"
          ],
          "how": "ركّز في الحرف اللي في النص. Management عشان تفتكر Translation، وProtection عشان تفتكر حدود الوصول.",
          "answer": "An MMU translates virtual addresses into physical addresses.\nAn MPU restricts access to memory regions."
        }
      ],
      "walk": {
        "ref": "dr-8",
        "cue": "ARM architecture",
        "reason": "ابدأ بمبدأ التصميم وبعده الاستخدام واختم بميزة بتفسّر الاستخدام. كتابة أسماء فئات Cortex مش هتجاوب على سؤال التعريف.",
        "contrast": "Which Cortex profile targets real-time control?",
        "contrastResult": "Cortex-R",
        "tip": "ده تدريب على صياغة مختلفة. المطلوب هنا اسم فئة واحدة، مش تعريف ARM من الأول."
      },
      "bridge": "خدنا إن الـEmbedded System ساعات بيحتاج طاقة قليلة، وساعات لازم يردّ قبل Deadline، وساعات محتاج OS كامل. الفرق ده هو سبب وجود كذا فئة من ARM.",
      "pastRefs": [],
      "titleAr": "معمارية آرم وفئاتها",
      "termTitleAr": "فئات Cortex",
      "subheadingAr": "تصميم معالج وترخيص المعمارية"
    },
    {
      "id": "cloud",
      "section": "1.7",
      "title": "Cloud Computing",
      "enTitle": "Cloud Computing",
      "intro": "في **Cloud Computing** بتوصل للموارد عن طريق الـNetwork، وبتطلب منها اللي محتاجه وقت ما تحتاجه. يعني الموضوع مش بس إنك تحفظ ملفات على الإنترنت.",
      "terms": [
        {
          "term": "IaaS · Infrastructure as a Service",
          "ar": "بتستأجر Infrastructure زي Processing وStorage وNetworking. إنت اللي بتختار الـSoftware وبتجهّزه على الموارد دي.\nالسؤال المفيد: مين مسؤول عن الـOperating System والتطبيق؟ في IaaS العميل بيجهز الـOS والتطبيق فوق موارد يوفرها الـProvider. استئجار بنية مش هو استئجار App جاهزة.",
          "en": "The customer rents infrastructure and deploys software.",
          "keys": [
            "rents infrastructure"
          ],
          "titleAr": "البنية التحتية كخدمة"
        },
        {
          "term": "PaaS · Platform as a Service",
          "ar": "بتاخد Platform وRuntime جاهزين. إنت بترفع الـApplication بتاعك، والـProvider هو اللي بيدير الـPlatform.\nفي PaaS العميل يركّز على كوده وبياناته؛ المزوّد يشغّل المنصة والـRuntime. لو المطلوب نشر كود بدل تجهيز Machines، ده الفرق اللي يحدد الاختيار.",
          "en": "The customer deploys an application on a managed platform.",
          "keys": [
            "managed platform"
          ],
          "titleAr": "المنصة كخدمة"
        },
        {
          "term": "SaaS · Software as a Service",
          "ar": "بتاخد الـApplication نفسه جاهز. الـProvider بيشغّله ويديره، وإنت بتستخدمه وبتظبط الإعدادات اللي متاحة ليك.\nفي SaaS المستخدم يستعمل التطبيق نفسه والمزوّد يدير تشغيله والبنية اللي تحته. قارن «أستخدم App» مع «أنشر كودي» في PaaS، عشان ما تحفظش الثلاث اختصارات لوحدها.",
          "en": "The customer uses a finished application managed by the provider.",
          "keys": [
            "finished application"
          ],
          "titleAr": "البرنامج كخدمة"
        }
      ],
      "takeaway": "الفرق بين التلاتة هو **مين بيدير كل طبقة**. كل ما الـProvider يستلم طبقات أكتر، الإدارة اللي عليك بتقلّ، بس حرية الـCustomization بتقلّ معاها في العادة.",
      "practice": [
        "dr-9",
        "drill-paas",
        "drill-services",
        "drill-network",
        "drill-saas",
        "drill-on-demand",
        "drill-iaas"
      ],
      "deeper": [
        {
          "label": "Shared Resources and Responsibilities",
          "refs": [
            54
          ]
        },
        {
          "label": "Networking, Storage and Cloud Service Models",
          "refs": [
            55,
            56
          ]
        }
      ],
      "idea": "الموارد موجودة في Shared Pool، وتقدر تظبط منها اللي يناسبك. بتطلب الموارد بسرعة (Provisioning)، وترجّعها لما تخلص (Release) من غير شغل إدارة كتير.\nالـCloud Networking هي الاتصال بالخدمة وإدارته. الـCloud Storage هي المساحة اللي بتخزّن عليها الـData. الاتنين مش نفس الحاجة.",
      "examFocus": "لو السؤال زي **Sheet 1.9**، المطلوب تعريف Cloud Computing، مش بس Cloud Storage. اذكر إنك بتوصل للموارد وقت الطلب، وإنك بتقدر تظبطها وتحرّرها بسرعة.\nلو اتطلب الفرق بين الـService Models، حدّد إيه اللي العميل بياخده جاهز.",
      "examTip": "لو بيسألك عن Cloud Computing اشرح On-demand Access. لو عن أنواع الخدمات وضّح إيه اللي العميل بياخده جاهز.",
      "subheading": "On-Demand Access",
      "termTitle": "Cloud Service Models",
      "memory": [
        {
          "label": "Cloud computing",
          "cues": [
            "On demand",
            "Shared resources",
            "Rapid release",
            "Minimal effort"
          ],
          "how": "بتطلب إمتى؟ وقت ما تحتاج. بتاخد إيه؟ Shared Resources تقدر تظبطها. بترجّعها إزاي؟ بسرعة ومن غير شغل إدارة كتير. متنساش إن الوصول من خلال الـNetwork.",
          "answer": "Cloud computing provides on-demand network access to shared, configurable resources that can be rapidly provisioned and released with minimal management effort."
        },
        {
          "label": "Service models",
          "cues": [
            "IaaS: rent",
            "PaaS: deploy",
            "SaaS: use"
          ],
          "how": "احفظ دور العميل بفعل واحد مع كل نوع: Rent وDeploy وUse.",
          "answer": "IaaS provides infrastructure.\nPaaS provides a managed application platform.\nSaaS provides a complete application."
        }
      ],
      "walk": {
        "ref": "dr-9",
        "cue": "Cloud computing",
        "reason": "ركّز على On-demand Network Access وShared Resources وسرعة الـProvisioning والـRelease. أسماء الخدمات لوحدها مش تعريف.",
        "contrast": "Which model provides a managed runtime for your application?",
        "contrastResult": "PaaS",
        "tip": "ده تدريب على صياغة مختلفة: الـRuntime جاهز بس الـApplication بتاعك. دي PaaS مش SaaS."
      },
      "bridge": "في ARM شفنا إزاي نختار الـProcessor والـMemory اللي جوّه الجهاز. دلوقتي هنعرف إزاي نستخدم نفس نوع الموارد دي عن طريق الـNetwork بدل ما نجهّزها كلها عندنا.",
      "pastRefs": [],
      "titleAr": "الحوسبة السحابية",
      "termTitleAr": "نماذج الخدمات السحابية",
      "subheadingAr": "الخدمة وقت الطلب"
    }
  ],
  "recap": [
    [
      "Architecture vs. Organization",
      "**Architecture** بتحدّد اللي الـProgrammer بيشوفه وبيعتمد عليه.\n**Organization** بتحدّد إزاي الـHardware بينفّذ المواصفات دي. الاتنين ممكن يختلفوا في الـOrganization ويشغّلوا نفس الكود.",
      "Architecture: programmer-visible attributes.\nOrganization: units and interconnections that implement the architecture."
    ],
    [
      "Structure and Function",
      "**Structure** بتقول الأجزاء متوصّلة ببعض إزاي.\n**Function** بتقول كل جزء بيعمل إيه. الأربع Functions هم Data Processing، وData Storage، وData Movement، وControl.",
      "Processing · Storage · Movement · Control"
    ],
    [
      "Computer vs. Processor Components",
      "على مستوى **Computer** عندك CPU، وMain Memory، وI/O، وSystem Interconnection.\nجوّه **Processor** عندك Control Unit، وALU، وRegisters، وCPU Interconnection.",
      "Computer: CPU, main memory, I/O and system interconnection.\nProcessor: control unit, ALU, registers and CPU interconnection."
    ],
    [
      "Stored Program and IAS",
      "في الـStored Program، الـInstructions والـData بيشتركوا في نفس الـMain Memory.\nفي IAS كل Word فيها رقم واحد أو اتنين Instructions. كل Instruction فيها 8 bits للـOpcode و12 bits للـAddress.\nالـPC للـFetch اللي جاي. الـMAR للـAddress الحالي والـMBR للمحتوى. الـIR للـOpcode الحالي والـIBR للـInstruction اليمين.",
      "PC: next fetch address. MAR: current address. MBR: transferred word.\nIR: current opcode. IBR: right instruction. AC: accumulator. MQ: multiplier–quotient."
    ],
    [
      "Computer Generations and Moore’s Law",
      "بدأنا بـVacuum Tubes، بعدها Transistors، وبعدها Integrated Circuits.\n**Moore’s Law** بتتكلم عن عدد الـTransistors على كل Chip، مش سرعة الـCPU. حسب الكتاب، الفترة كانت سنة في البداية وبعدها حوالي ١٨ شهر.",
      "Moore’s law describes the doubling of transistor count per chip."
    ],
    [
      "Intel x86 Evolution",
      "الـ4004 أول Microprocessor في المقرر، والـ8086 بداية x86.\nالـData Bus عرضها 16 bits في 8086 و8 bits في 8088. الـAddress Bus عرضها 20 bits في الاتنين.\nلو هتقارن الأداء قارن **Execution Time** لنفس الشغل، مش الـClock Rate بس.",
      "8086 vs. 8088: different external data widths, same address width."
    ],
    [
      "Embedded Systems and IoT",
      "الـ**Embedded System** بيجمع Hardware وSoftware جوّه منتج أكبر عشان يعمل وظيفة محدّدة.\nالـMicrocontroller بيجمع CPU وMemory وI/O على نفس الـChip.\nالـIoT بيربط الأجهزة الذكية ببعض، ومش كل Embedded System لازم يبقى متصل بالشبكة.",
      "Embedded: specific functions inside a product.\nIoT: interconnected smart devices."
    ],
    [
      "ARM Architecture",
      "**ARM** مبنية على RISC، ومناسبة للـEmbedded Systems عشان استهلاك الطاقة والمساحة قليلين.\nفئة A للـApplications، وفئة R للـReal Time، وفئة M للـMicrocontrollers.\nالـMMU بتترجم بيها الـAddresses، والـMPU بتحمي بيها مناطق الـMemory.",
      "Cortex-A: applications. Cortex-R: real-time control. Cortex-M: microcontrollers."
    ],
    [
      "Cloud Computing",
      "الـ**Cloud Computing** بتوفّرلك موارد مشتركة من خلال الـNetwork وقت ما تحتاجها، وتقدر تحرّرها بسرعة.\nفي IaaS بتاخد Infrastructure. في PaaS بتاخد Platform ترفع عليها كودك. في SaaS بتستخدم الـApplication جاهز.",
      "IaaS: rent infrastructure. PaaS: deploy code. SaaS: use software."
    ]
  ],
  "recapRefs": [
    57
  ],
  "slides": [
    {
      "num": 1,
      "title": "موضوعات المحاضرة الأولى",
      "nbPages": [
        1,
        2
      ],
      "points": [
        {
          "term": "1.1–1.2 · What is inside?",
          "desc": "هنفصل بين مواصفات الجهاز وتنفيذها، وبعدها نفك الجهاز لمكوّنات ونربط كل مكوّن بوظيفته."
        },
        {
          "term": "1.3–1.4 · What changed?",
          "desc": "هنقرا الـInstruction Word في IAS ونشوف إزاي الـTransistors والـIntegrated Circuits خلّوا الـCPU يتطوّر لحد x86."
        },
        {
          "term": "1.5–1.8 · Where is the computer?",
          "desc": "الـEmbedded Systems وARM Architecture والـCloud Computing، ثم مصطلحات ومراجعة ومسائل الكتاب."
        }
      ],
      "notebook": {
        "title": "Basic Concepts and Computer Evolution",
        "lines": [
          {
            "en": "Architecture describes what a program sees; organization describes how hardware implements it.",
            "ar": "نفس البرنامج ممكن يشتغل على جهازين بتنفيذ داخلي مختلف."
          }
        ]
      },
      "depth": {
        "title": "ص 1–2",
        "paragraphs": [
          "أهداف ص ٢: تشرح وظائف الحاسب وتركيبه، وتتبع تطوّر المكوّنات والـMicroprocessor وعائلة x86، وتفهم متطلبات الـEmbedded Systems. الهدف إنك تقدر تفسّر اختيار التصميم، مش تفتكر أسماء بس."
        ]
      },
      "pitfall": "شيت الدكتور ومراجعة الكتاب ليهم ترقيم منفصل. سؤال 1.7 في الشيت عن الـEmbedded System، لكن في مراجعة الكتاب عن قانون مور.",
      "topicId": "jobs"
    },
    {
      "num": 2,
      "title": "وظائف الحاسب الأساسية",
      "nbPages": [
        1,
        2,
        3,
        4
      ],
      "points": [
        {
          "term": "Input and output",
          "desc": "نقل الـData من الجهاز أو إليه مختلف عن إجراء عملية حسابية على الـData."
        },
        {
          "term": "Processing and storage",
          "desc": "التخزين ممكن يكون مؤقت لقيم ناتجة عن المعالجة أو طويل الأجل."
        },
        {
          "term": "Control",
          "desc": "لازم قراءة القيم تسبق استخدامها، والنتيجة تتجه للوجهة الصح. Control Unit بتنظّم الخطوات دي."
        }
      ],
      "notebook": {
        "title": "One task, four computer functions",
        "lines": [
          {
            "en": "A computer processes, stores and moves data under the direction of a control unit.",
            "ar": "المعالجة والتخزين والحركة بتحصل في ترتيب بتنظّمه Control Unit."
          }
        ]
      },
      "depth": {
        "title": "ص 1–4",
        "paragraphs": [
          "البرنامج هو اللي بيحدد نوع المهمة اللي بينفّذها الحاسب العام. الوظائف الأساسية بتتكرر على مستوى الـGates والـCells ومسارات التوصيل."
        ]
      },
      "pitfall": "لو السؤال عن الوظائف اكتب أفعال الجهاز، ولو عن التركيب اكتب أسماء الوحدات. الاتنين أربع نقط لكن إجابتهم مختلفة.",
      "topicId": "jobs"
    },
    {
      "num": 3,
      "title": "الـInstruction نفسها ولا الـHardware اللي بينفّذها؟",
      "nbPages": [
        2,
        3
      ],
      "points": [
        {
          "term": "Architecture · Instruction set, data types, I/O, addressing",
          "desc": "اسأل: هل التغيير هيأثر على الـMachine Code؟ من المواصفات اللي بيشوفها الـProgrammer شكل الـInstructions، وعدد الـBits لكل Data Type، والـAddressing، وطريقة التعامل مع الـI/O."
        },
        {
          "term": "Organization · Control signals, interfaces, memory technology",
          "desc": "الـControl Signal اللي بتفتح Register، والـPeripheral Interfaces ونوع الـMemory Chips كلها تفاصيل تنفيذ. تغيير السرعة لوحده مش دليل إن الـArchitecture اتغيّرت."
        },
        {
          "term": "ISA · Instruction Set Architecture",
          "desc": "الـISA بتحدّد الـInstruction Format والـOpcode والـRegisters والـMemory، وترتيب التنفيذ وتأثيره على الحالة."
        }
      ],
      "notebook": {
        "title": "Computer Architecture vs. Computer Organization",
        "lines": [
          {
            "en": "Computer organization: The operational units and interconnections that implement the architecture.",
            "ar": "الـOrganization بتوصف الـUnits وطريقة ربطها عشان تنفّذ المطلوب."
          },
          {
            "en": "Computer architecture: The programmer-visible attributes that affect logical program execution.",
            "ar": "الـArchitecture هي المواصفات اللي الـProgrammer بيعتمد عليها."
          }
        ]
      },
      "depth": {
        "title": "ص 2–3",
        "paragraphs": [
          "اختيار Dedicated Multiplier بدل تكرار الجمع بيعتمد على عدد مرات الضرب، والسرعة المطلوبة، والتكلفة. تحسّن الـHardware ممكن يخلّي إضافة Instructions جديدة أسهل."
        ]
      },
      "pitfall": "عبارة transparent to the programmer هنا معناها إن تفاصيل التنفيذ مخفية عنه. ما تخلطهاش مع visible to the programmer.",
      "topicId": "design"
    },
    {
      "num": 4,
      "title": "ترقية الجهاز من غير ما تعيد كتابة البرنامج",
      "nbPages": [
        2,
        3
      ],
      "points": [
        {
          "term": "Same architecture",
          "desc": "الموديل الأقوى بيفهم الـInstructions بتاعة الموديل الأبسط وبيحافظ على نفس النتيجة."
        },
        {
          "term": "Different organizations",
          "desc": "التنفيذ في الدوائر الداخلية والتقنية المستخدمة يقدر يتغيّر. النتيجة نفس المرتبات لكن زمن التشغيل ممكن يقل."
        },
        {
          "term": "Software investment",
          "desc": "قيمة التوافق إن العميل مش مضطر يبدأ من الصفر كل ما الهاردوير يتحسّن."
        }
      ],
      "notebook": {
        "title": "IBM System/370 and software compatibility",
        "lines": [
          {
            "en": "Compatible models can share an architecture but differ in organization, cost and performance.",
            "ar": "التوافق بيحمي تكلفة البرامج لما نرقّي الجهاز."
          }
        ]
      },
      "depth": {
        "title": "ص 2–3",
        "paragraphs": [
          "الكتاب بيستخدم العائلة مثال لامتداد Architecture عبر أجيال من أجهزة Mainframe بتعديلات وإضافات. ده مش وعد إن أي برنامج على أي Operating System هيشتغل تلقائيًا على أي جهاز."
        ]
      },
      "pitfall": "ما تبدّلش 370 مع 360: الأول مثال للتوافق ظهر سنة 1970، والتاني العائلة المخططة اللي اتعلن عنها سنة 1964.",
      "topicId": "design"
    },
    {
      "num": 5,
      "title": "اقرأ الرسمة بطريقتين: العلاقات والوظائف",
      "nbPages": [
        3,
        4,
        5
      ],
      "points": [
        {
          "term": "Hierarchical system",
          "desc": "الجهاز مجموعة أنظمة فرعية مترابطة. كل مستوى تقدر تفكّه لمستوى أصغر لحد ما توصل لعناصر بسيطة."
        },
        {
          "term": "Top-down",
          "desc": "ابدأ بالجهاز، افتح الـProcessor، وبعده Control Unit. ما تحتاجش تفهم كل Transistor قبل ما تعرف دور الـProcessor."
        },
        {
          "term": "Bottom-up",
          "desc": "الطريق العكسي يبدأ بالعناصر الصغيرة ويركبها في منظومة. الكتاب اختار الشرح من فوق لتحت عشان نعرف دور الجزء قبل تفاصيله."
        }
      ],
      "notebook": {
        "title": "Hierarchy, Structure and Function",
        "lines": [
          {
            "en": "Structure: The way in which components are interrelated.",
            "ar": "مين متوصّل بمين وإزاي؟"
          },
          {
            "en": "Function: The operation of each component as part of the structure.",
            "ar": "كل جزء بيعمل إيه جوّه الجهاز؟"
          }
        ]
      },
      "depth": {
        "title": "ص 3–5",
        "paragraphs": [
          "في كل مستوى بنتعامل مع وصف مبسّط للمستوى اللي تحته. ممكن ندرس دور الـCPU في الجهاز من غير تفاصيل الـRegisters اللي جواه."
        ]
      },
      "pitfall": "كلمة interrelated علامة على Structure، وكلمة operation علامة على Function. ده سؤال مختلف عن الـArchitecture والتنظيم.",
      "topicId": "jobs"
    },
    {
      "num": 6,
      "title": "أربع وظائف حتى لو مفيش ملف بيتحفظ",
      "nbPages": [
        4
      ],
      "points": [
        {
          "term": "Data processing",
          "desc": "تحويل المدخل لقيمة تانية: جمع رقمين أو ضغط الصوت. الـData مختلفة، لكن العمليات الأساسية محدودة."
        },
        {
          "term": "Data storage",
          "desc": "على المدى القصير بنحتفظ بالقيمة الجاري معالجتها، وعلى المدى الطويل بنحفظ ملفات عشان نرجع نحدّثها."
        },
        {
          "term": "Data movement",
          "desc": "تبادل الـData مع جهاز متصل مباشرة اسمه I/O؛ نقلها بين جهازين بعيدين اسمه Data communications."
        },
        {
          "term": "Control",
          "desc": "الـControl Unit بتوزّع الموارد وبتنسّق توقيت الشغل حسب الـInstructions. لازم القيم تتقري قبل ما نحسب النتيجة."
        }
      ],
      "notebook": {
        "title": "The four basic functions of a computer",
        "lines": [
          {
            "en": "Data processing, data storage, data movement and control.",
            "ar": "الكمبيوتر بيعالج الـData، وبيخزّنها، وبينقلها، وبينظّم ده كله."
          }
        ]
      },
      "depth": {
        "title": "ص 4",
        "paragraphs": [
          "البرنامج المتخصص بيستخدم نفس الوظائف العامة. كاميرا بتلتقط إطار فيديو، الـMemory بتحتفظ بالإطار مؤقتًا، الـProcessor بيضغطه، والاتصال بينقل الناتج. أي خطوة ممكن تستخدم أكتر من وظيفة."
        ]
      },
      "pitfall": "الـI/O والاتصالات صورتين لنقل الـData، مش وظيفتين خامسة وسادسة.",
      "topicId": "jobs"
    },
    {
      "num": 7,
      "title": "افتح الرسمة من الكمبيوتر لحد Control Unit",
      "nbPages": [
        4,
        5,
        6
      ],
      "points": [
        {
          "term": "Computer",
          "desc": "أول مستوى فيه الـProcessor والـMemory وواجهات الـI/O ووسيلة التواصل بينهم."
        },
        {
          "term": "CPU",
          "desc": "المستوى التاني بيفصّل الـCPU إلى Control Unit وALU وRegisters وCPU Interconnection."
        },
        {
          "term": "Control unit",
          "desc": "في نموذج الـMicroprogrammed Control Unit، الـSequencing Logic بينظّم الخطوات. فيه كمان Registers وDecoders وControl Memory بتخزّن الـMicroinstructions."
        }
      ],
      "notebook": {
        "title": "Figure 1.1 · A top-down view",
        "lines": [
          {
            "en": "System bus: Connects the CPU, main memory and I/O.",
            "ar": "رابط على مستوى الحاسب."
          },
          {
            "en": "Internal CPU bus: Connects the ALU, registers and control unit.",
            "ar": "رابط جوه الـProcessor."
          }
        ]
      },
      "depth": {
        "title": "ص 4–6",
        "paragraphs": [
          "شكل 1.1 ص ٥ بيعرض CPU واحدة وMicroprogrammed Control Unit. الـSequencing Logic بيختار الـMicroinstruction اللي عليها الدور من الـControl Memory. مش كل تصميم لازم يشتغل بنفس الطريقة."
        ]
      },
      "pitfall": "الـ System bus مثال على System interconnection مش مكوّن خامس جنبها.",
      "topicId": "inside"
    },
    {
      "num": 8,
      "title": "مكوّنات الحاسب الأربعة ووظيفة كل واحد",
      "nbPages": [
        4,
        5
      ],
      "points": [
        {
          "term": "Central processing unit",
          "desc": "بيتولّى التحكم والمعالجة. مش لازم كل حاسب يبقى فيه Processor وحيد."
        },
        {
          "term": "Main memory",
          "desc": "المكان اللي البرنامج والـData متاحين فيه للـProcessor. توفير مكان مش معناه تنفيذ الجمع."
        },
        {
          "term": "Input/output",
          "desc": "الربط بالعالم الخارجي: مثال استقبال من لوحة المفاتيح أو إرسال للطابعة."
        },
        {
          "term": "System interconnection",
          "desc": "مسارات مشتركة زي System bus ممكن تنقل Addresses وData وإشارات تحكم بين الوحدات."
        }
      ],
      "notebook": {
        "title": "Main structural components of a computer",
        "lines": [
          {
            "en": "CPU: Controls the computer and processes data.",
            "ar": "الـCPU بيتحكّم في شغل الجهاز وبيعالج الـData."
          },
          {
            "en": "Main memory: Stores instructions and data.",
            "ar": "الـMain Memory بتحتفظ بالـProgram والـData اللي شغّال عليهم."
          },
          {
            "en": "I/O: Transfers data between the computer and its environment.",
            "ar": "الـI/O بينقل الـData من الجهاز لبرّه أو العكس."
          },
          {
            "en": "System interconnection: Links the CPU, main memory and I/O.",
            "ar": "الـSystem Interconnection بيربط التلاتة ببعض."
          }
        ]
      },
      "depth": {
        "title": "ص 4–5",
        "paragraphs": [
          "لو مفيش ربط بين الـCPU والـMain Memory والـI/O، مش هنعرف نجيب حتى Instruction واحدة. عشان كده الـSystem Interconnection جزء من الـStructure."
        ]
      },
      "pitfall": "لو الاختيار فيه ALU وRegisters كأنهم وحدات على مستوى الحاسب، راجع مستوى الرسم. الاتنين مكوّنات داخل الـProcessor.",
      "topicId": "inside"
    },
    {
      "num": 9,
      "title": "مكوّنات الـProcessor: مين يحسب ومين يوجّه؟",
      "nbPages": [
        5,
        6
      ],
      "points": [
        {
          "term": "Control Unit (CU)",
          "desc": "الـCU بتفهم الـInstruction وبتفعّل الـControl Signals بالترتيب الصح. مش هي اللي بتجمع الأرقام."
        },
        {
          "term": "Arithmetic and Logic Unit (ALU)",
          "desc": "تنفذ زي الجمع والطرح والمقارنات وعمليات AND وOR."
        },
        {
          "term": "Registers",
          "desc": "مساحات صغيرة سريعة لقيمة أو Address أو نتيجة وسيطة بدل الرجوع للـMemory مع كل خطوة."
        },
        {
          "term": "Internal interconnection",
          "desc": "تتيح تبادل القيم والإشارات بين وحدات التنفيذ والتخزين والتحكم."
        }
      ],
      "notebook": {
        "title": "Main structural components of a processor",
        "lines": [
          {
            "en": "Control unit: Directs processor operations.",
            "ar": "الـCU بتنظّم شغل الـCPU."
          },
          {
            "en": "ALU: Performs arithmetic and logical operations.",
            "ar": "الـALU هي اللي بتحسب وبتقارن."
          },
          {
            "en": "Registers: Provide fast internal storage.",
            "ar": "الـRegisters أماكن صغيرة وسريعة جوّه الـCPU."
          },
          {
            "en": "CPU interconnection: Links the CU, ALU and registers.",
            "ar": "ده اللي بيربط الأجزاء جوّه الـCPU ببعض."
          }
        ]
      },
      "depth": {
        "title": "ص 5–6",
        "paragraphs": [
          "في الـMicroprogrammed Control، الـInstruction الواحدة ممكن تحتاج مجموعة Microinstructions عشان تتنفّذ. دي تفاصيل داخلية مش Instructions لازم يكتبها الـProgrammer."
        ]
      },
      "pitfall": "لو السؤال بيقول processor بدل computer اتغيّر مستوى الإجابة بالكامل. ما تكتبش Main memory ضمن الأربعة هنا.",
      "topicId": "inside"
    },
    {
      "num": 10,
      "title": "عدّ الـChips لوحدها والـCores لوحدها",
      "nbPages": [
        6,
        7,
        8
      ],
      "points": [
        {
          "term": "CPU",
          "desc": "الـCPU بتعمل Fetch وExecute للـInstructions. جواها CU وALU وRegisters. في حالة Single Processor ممكن نسميها Processor."
        },
        {
          "term": "Core",
          "desc": "الـCore العادية تقدر تقوم بدور Processor منفرد، وفيه Cores متخصصة لمعالجة المتجهات والمصفوفات."
        },
        {
          "term": "Processor chip",
          "desc": "قطعة سيليكون فيها Core أو أكتر. شريحتين منفصلتين مش هما نفس المعنى بتاع Chip بنواتين."
        }
      ],
      "notebook": {
        "title": "CPU, core and multicore processor",
        "lines": [
          {
            "en": "Core: An individual processing unit on a processor chip.",
            "ar": "الـCore هي الجزء اللي بينفّذ الـInstructions جوّه الـChip."
          },
          {
            "en": "Multicore processor: A single chip containing multiple cores.",
            "ar": "الـChip الواحدة ممكن يبقى عليها كذا Core."
          }
        ]
      },
      "depth": {
        "title": "ص 6–8",
        "paragraphs": [
          "في وصف الكتاب كلمة Processor هنا للقطعة الفيزيائية، وCore لـCPU عليها. في رسمة Cortex-M3 بعدين هتلاقي المصطلحات أدق، فحدّد مستوى الرسم الأول."
        ]
      },
      "pitfall": "زيادة عدد الـCores لا تعني إن برنامج تسلسلي واحد هيخلص أسرع بنفس النسبة.",
      "topicId": "inside"
    },
    {
      "num": 11,
      "title": "ليه نحط Memory صغيرة قدام Memory كبيرة؟",
      "nbPages": [
        6,
        7,
        8
      ],
      "points": [
        {
          "term": "Near-future use",
          "desc": "لو الـProgram بيكرر نفس الـInstructions في Loop، وجود نسخة قريبة في الـCache بيقلّل الرجوع للـMain Memory."
        },
        {
          "term": "L1 → L2 → L3",
          "desc": "الترتيب من الأقرب للأبعد في المثال. لو العنصر مش موجود في المستوى الأول ندور في اللي بعده."
        },
        {
          "term": "Instruction vs. data",
          "desc": "ممكن نفصل الـInstruction Cache عن الـData Cache، وممكن نستخدم Unified Cache للاتنين."
        }
      ],
      "notebook": {
        "title": "Cache memory and levels",
        "lines": [
          {
            "en": "Cache is smaller and faster than main memory; it keeps likely near-future data close to the CPU.",
            "ar": "بنقرّب للـCPU الـData والـInstructions اللي ممكن يحتاجهم قريب."
          },
          {
            "en": "L1 is the closest cache level to a core.",
            "ar": "المستوى الأول أقرب واحد للـCore."
          }
        ]
      },
      "depth": {
        "title": "ص 6–8",
        "paragraphs": [
          "في شكل 1.2 مستوى L3 مرسوم في منطقتين لكن الوصول ليه مش بالضرورة مقسوم على مجموعتين من الـCores. منطق التحكم ممكن يتيح الـCache كلها لكل الـCores."
        ]
      },
      "pitfall": "الـCache مش بديل للتخزين الدائم، ومش معنى إن L3 رقمها أكبر إنها أقرب للـCore.",
      "topicId": "inside"
    },
    {
      "num": 12,
      "title": "من اللوحة الأم لداخل Core واحدة",
      "nbPages": [
        7,
        8
      ],
      "points": [
        {
          "term": "Printed circuit board (PCB)",
          "desc": "لوحة صلبة بمسارات نحاس محفورة بين طبقات؛ المثال بيذكر من طبقتين لعشرة. اللوحة الرئيسية اسمها Motherboard، والصغيرة اللي بتركّب فيها Expansion boards."
        },
        {
          "term": "Processor chip",
          "desc": "الـChip فيها دايرة متكاملة على Semiconductor. الشكل فيه ٨ Cores بيشاركوا L3 Cache واحدة. مش كل الـControllers اللي بين الـCores والـMemory ظاهرين في الرسم."
        },
        {
          "term": "Instruction logic",
          "desc": "الـInstruction Logic بتجيب الـInstruction وبتعمل Decode عشان تحدّد المطلوب ومكان الـOperands. الـALU بتنفّذ العملية."
        },
        {
          "term": "Load/store logic",
          "desc": "يمرّر المعاملات والنتائج من وإلى الـMemory عبر الـCache. بص على L1 المنفصل وL2 اللي ممكن يتجمع في منتج تاني."
        }
      ],
      "notebook": {
        "title": "Figure 1.2 · Motherboard, chip and core",
        "lines": [
          {
            "en": "A motherboard is the main printed circuit board. It interconnects chips and expansion boards.",
            "ar": "اللوحة الأم بتوصّل المكوّنات."
          },
          {
            "en": "A core combines instruction logic, an ALU and load/store logic.",
            "ar": "افهم الأمر، احسب، وانقل الـData."
          }
        ]
      },
      "depth": {
        "title": "ص 7–8",
        "paragraphs": [
          "الرسمة نموذج مفاهيمي، مش مخطط تصنيع لمنتج بعينه. بعض الوظائف ممكن تتنفّذ جوّه وحدة تحكم ميكروبرمجية ومش لازم تلاقيها مناطق منفصلة على السطح."
        ]
      },
      "pitfall": "اللوحة مش هي الـChip، والـChip مش Core واحدة بالضرورة.",
      "topicId": "inside"
    },
    {
      "num": 13,
      "title": "اقرأ صورة حقيقية للوحة بمعالجين",
      "nbPages": [
        8,
        9
      ],
      "points": [
        {
          "term": "Xeon and DDR3",
          "desc": "لكل Processor في الصورة Memory Controller مدمج. واجهات DDR بتوصّل الـMain Memory Chips. الصورة بتذكر ست قنوات وسعة لحد 48 GB."
        },
        {
          "term": "PCI Express, Ethernet and USB",
          "desc": "الأول للتوسعة زي كارت عرض، التاني لاتصال الـNetwork، والتالت لـPeripherals زي لوحة مفاتيح."
        },
        {
          "term": "SATA and chipset",
          "desc": "SATA لتوصيل وحدات التخزين. طقم Intel 3420 بينظّم وظائف I/O منها المساعدة في نقل Data بين الأجهزة والـMemory."
        }
      ],
      "notebook": {
        "title": "Figure 1.3 · Two quad-core Xeon processors",
        "lines": [
          {
            "en": "Two quad-core chips provide eight processor cores.",
            "ar": "شريحتين، أربع Cores لكل واحدة، يعني تمان Cores."
          }
        ]
      },
      "depth": {
        "title": "ص 8–9",
        "paragraphs": [
          "راجع كمان موضع الساعة وBIOS ومخرج VGA وموصل الطاقة. المطلوب هنا إنك تربط كل تسمية بدورها في الرسم، مش تدخل في تفاصيل بروتوكول كل منفذ."
        ]
      },
      "pitfall": "المثال ده حقيقي لشريحتين، مختلف عن شكل 1.2 اللي فيه Chip واحدة بثماني Cores.",
      "topicId": "inside"
    },
    {
      "num": 14,
      "title": "ست Cores بتشارك Memory واحدة على الـChip",
      "nbPages": [
        9,
        10
      ],
      "points": [
        {
          "term": "Core and L3",
          "desc": "في مثال الكتاب الـChip فيها 2.75 مليار Transistors. جزء كبير من المساحة للـMemory القريبة مش وحدات الحساب بس."
        },
        {
          "term": "SC and L3 control",
          "desc": "الـSC بينظّم حركة الـData بين الـCores والـL3. الـL3 Controller بينظّم التواصل مع الـCores ومع باقي النظام."
        },
        {
          "term": "MC and GX",
          "desc": "الـMemory Controller بيتعامل مع الـExternal Memory. الـGX Bus بتوصل الـChip بالـI/O Channel Adapters."
        }
      ],
      "notebook": {
        "title": "Figure 1.4 · IBM zEnterprise EC12 chip",
        "lines": [
          {
            "en": "The EC12 chip has six cores sharing L3 cache.",
            "ar": "الـCores الستة تقدر تستخدم المستوى الثالث المشترك."
          }
        ]
      },
      "depth": {
        "title": "ص 9–10",
        "paragraphs": [
          "الفرق عن المثال اللي فات إنك بقيت على مستوى قطعة السيليكون بدل الـ PCB. لو شلت العدسة ورجعت مستوى، الـChip بكل المناطق دي مجرد جزء من نظام أكبر."
        ]
      },
      "pitfall": "مكانين مرسومين للـCache ما يثبتوش إن كل مجموعة Cores محرومة من جزء منها.",
      "topicId": "inside"
    },
    {
      "num": 15,
      "title": "مسار الـInstruction جوّه الـCore",
      "nbPages": [
        9,
        10,
        11
      ],
      "points": [
        {
          "term": "IFU · IDU · ISU",
          "desc": "الـIFU بتجيب الـInstructions من L1 I-cache سعتها 64 kB. الـIDU بتفهم الـOpcode، والـISU بتنظّم ترتيب كذا Instruction في الـSuperscalar Design."
        },
        {
          "term": "LSU · XU · TLB",
          "desc": "وحدة النقل فيها Cache Data L1 بسعة 96 kB. وحدة الترجمة تحوّل الـAddress المنطقي لفيزيائي وتستخدم TLB لتسريع الترجمات المتكررة."
        },
        {
          "term": "FXU · BFU · DFU",
          "desc": "الأول حساب النقطة الثابتة، التاني للعائم الثنائي والسداسي وضرب النقطة الثابتة، والتالت للأرقام العشرية الثابتة والعائمة."
        },
        {
          "term": "RU · COP",
          "desc": "وحدة الاسترجاع تحفظ نسخة من الحالة وتتابع أعطال العتاد، والـProcessor المساعد المتخصص للضغط والتشفير."
        }
      ],
      "notebook": {
        "title": "Figure 1.5 · Inside one EC12 core",
        "lines": [
          {
            "en": "IFU fetches, IDU decodes and ISU sequences instructions.",
            "ar": "جلب ثم فهم ثم تنظيم التنفيذ."
          },
          {
            "en": "LSU handles data transfers; XU translates logical addresses.",
            "ar": "نقل الـData مش هو ترجمة الـAddress."
          }
        ]
      },
      "depth": {
        "title": "ص 9–11",
        "paragraphs": [
          "في المثال فيه Data-L2 وInstr-L2، كل واحد بسعة 1 MB، وL2 control بينظّم حركة الاتنين. اقرا الوظيفة جنب الحرف في ص ٩–١١ قبل ما ترجع للصورة. مش كل تصميم لازم يستخدم نفس الأسماء أو السعات."
        ]
      },
      "pitfall": "الـ TLB بيخدم ترجمة الـAddresses، مش بديل عن Cache الـData أو وحدة الحساب.",
      "topicId": "inside"
    },
    {
      "num": 16,
      "title": "الفكرة اللي خلت تغيير البرنامج أسهل",
      "nbPages": [
        11,
        12,
        13
      ],
      "points": [
        {
          "term": "Vacuum tubes",
          "desc": "الصمامات المفرّغة اتستخدمت للمنطق الرقمي والـMemory في الجيل الأول، قبل انتشار الـTransistor."
        },
        {
          "term": "1945 · EDVAC",
          "desc": "الفكرة مرتبطة بفون نيومان وتقرير EDVAC، وآلان تورنج طوّر أفكار قريبة في نفس الفترة."
        },
        {
          "term": "1946–1952 · IAS",
          "desc": "تصميم جهاز معهد الدراسات المتقدمة في برنستون بدأ سنة 1946 واكتمل 1952، وبقى نموذج للحاسب العام."
        },
        {
          "term": "Program vs. data",
          "desc": "الـInstruction عبارة عن Binary Code بتفهمه الـControl Unit. الـData هي القيم اللي الكود بيشتغل عليها. الاتنين بيتخزّنوا في Words."
        }
      ],
      "notebook": {
        "title": "First generation · The stored-program concept",
        "lines": [
          {
            "en": "A stored-program computer stores instructions and data in the same read-write main memory.",
            "ar": "الـInstructions والـData في نفس الـMain Memory، فممكن تغيّر الـProgram من غير إعادة توصيل الجهاز."
          }
        ]
      },
      "depth": {
        "title": "ص 11–13",
        "paragraphs": [
          "السطر الواحد في High-Level Language ممكن يتحوّل لأكتر من Machine Instruction. بنغيّر البرنامج من غير ما نغيّر الدوائر نفسها."
        ]
      },
      "pitfall": "وجود الـProgram على الـDisk بس مش كفاية. المهم إن الـInstructions والـData في نفس الـRead-Write Main Memory.",
      "topicId": "execution"
    },
    {
      "num": 17,
      "title": "اتبع طريق الـAddress وطريق القيمة في جهاز آي إيه إس",
      "nbPages": [
        11,
        12,
        13,
        14
      ],
      "points": [
        {
          "term": "M · Main memory",
          "desc": "الـMemory المشتركة بتخزّن الكلمات. الخط المسمّى Addresses بيحدد المكان، وخط Instructions and data بينقل الكلمة نفسها."
        },
        {
          "term": "CA and CC",
          "desc": "الجزء الحسابي المركزي فيه AC وMQ ودوائر الحساب. جزء التحكم المركزي فيه PC وIBR وMAR وIR وبينظّم الترتيب. الاتنين مع بعض يمثّلوا الـProcessor."
        },
        {
          "term": "I · O · R",
          "desc": "في وصف فون نيومان التاريخي، وحدات الـI/O بتربط الوسط الخارجي R بالـMemory تحت إشراف التحكم."
        },
        {
          "term": "Control circuits",
          "desc": "الإشارات اللي بتقول للـMemory تقرأ أو تكتب منفصلة في المعنى عن الـAddress والقيمة."
        }
      ],
      "notebook": {
        "title": "Figure 1.6 · IAS structure and paths",
        "lines": [
          {
            "en": "The MAR specifies a memory address; the MBR transfers the word.",
            "ar": "الأول Address والتاني محتوى."
          },
          {
            "en": "The control unit interprets instructions; the ALU operates on binary data.",
            "ar": "التحكم بيفهم الأمر والحساب بينفّذه."
          }
        ]
      },
      "depth": {
        "title": "ص 11–14",
        "paragraphs": [
          "في ص ١٢–١٣ اقتراح فون نيومان بيجمع الحساب والتحكم تحت C، وبيفصل الـMemory M والإدخال I والإخراج O. فضّل التبادل مع الوسط الخارجي عن طريق الـMemory. ده تفسير الرسم بلغته الأصلية."
        ]
      },
      "pitfall": "المسار بين الـMemory والـCPU ممكن ينقل Instruction أو Data. التفسير بيعتمد على الخطوة الحالية.",
      "topicId": "execution"
    },
    {
      "num": 18,
      "title": "فك كلمة من أربعين بت",
      "nbPages": [
        14
      ],
      "points": [
        {
          "term": "Word",
          "desc": "وحدة التخزين الطبيعية هنا ٤٠ بت، لكن مقاس الكلمة بيختلف بين الـProcessors. الرقم السالب له بت إشارة منفصلة عن المقدار في المثال."
        },
        {
          "term": "Left instruction · bits 0–19",
          "desc": "من البت 0 لـ7 بيحدّدوا الـOpcode، ومن 8 لـ19 بيحدّدوا الـAddress. عادةً الـLeft Instruction بتتنفّذ الأول."
        },
        {
          "term": "Right instruction · bits 20–39",
          "desc": "من 20 إلى 27 Opcode، ومن 28 إلى 39 الـAddress. اليمين بيتحفظ مؤقتًا لحد دوره."
        },
        {
          "term": "Address width",
          "desc": "مع ١٢ بت Address فيه ٤٠٩٦ احتمال. شكل 1.6 وص ١٧ بيوضحوا المدى من ٠ إلى ٤٠٩٥."
        }
      ],
      "notebook": {
        "title": "Figure 1.7 · IAS memory formats",
        "lines": [
          {
            "en": "Number word: One sign bit and 39 magnitude bits.",
            "ar": "لو الـWord فيها رقم، أول Bit للـSign والباقي للـMagnitude."
          },
          {
            "en": "Instruction word: Two 20-bit instructions, each with an 8-bit opcode and a 12-bit address.",
            "ar": "كل نصّ من الـWord بيشيل Instruction فيها Opcode وAddress."
          }
        ]
      },
      "depth": {
        "title": "ص 14",
        "paragraphs": [
          "هتلاقي في سطر بص ١٤ ترقيم بين 0 و999 رغم إن نفس الصفحة بتقول 4096 كلمة. فرّق بين عدد الـAddresses اللي يقدر الحقل يمثلها وسعة أي تطبيق فعلي. بنستخدم هنا نموذج الرسم وجدول الـInstructions."
        ]
      },
      "pitfall": "الـ opcode مش ٢٠ بت والـ IR مش بيشيل الكلمة كلها. Opcode ٨ بت؛ الباقي Address.",
      "topicId": "execution"
    },
    {
      "num": 19,
      "title": "IAS Registers",
      "nbPages": [
        14,
        15
      ],
      "points": [
        {
          "term": "PC · Program counter (12 bits)",
          "desc": "الـPC بيشاور على الـInstruction Word. لو السؤال عام اختار Address الـNext Instruction، ولو عن IAS حدّد إن الجلب بيكون لزوج Instructions."
        },
        {
          "term": "MAR · Memory address register (12 bits)",
          "desc": "الـMAR بيحدّد مكان الـWord اللي هنقراها أو نكتبها دلوقتي، سواء Instruction أو Operand."
        },
        {
          "term": "MBR · Memory buffer register (40 bits)",
          "desc": "مخزن كلمة كاملة متجهة للـMemory أو للإدخال والإخراج أو جاية منهم."
        },
        {
          "term": "IR · Instruction register (8 bits)",
          "desc": "في IAS الـIR بيشيل الـOpcode الحالي. أما الـInstruction Buffer Register فبيشيل الـ20 bits بتوع الـRight Instruction."
        },
        {
          "term": "AC · Accumulator / MQ · Multiplier quotient",
          "desc": "كل واحد ٤٠ بت. في الضرب النصف الأعلى من الناتج في AC والأقل في MQ، وفي القسمة خارج القسمة في MQ والباقي في AC."
        }
      ],
      "notebook": {
        "title": "IAS registers · PC, MAR, MBR, IR, IBR, AC, MQ",
        "lines": [
          {
            "en": "PC: Holds the address of the next instruction pair to fetch.",
            "ar": "في IAS بنعمل Fetch لـWord واحدة جواها اتنين Instructions."
          },
          {
            "en": "MAR: Holds the address for a read or write. MBR: Holds the transferred word.",
            "ar": "فرّق بين الـAddress والمحتوى."
          },
          {
            "en": "IR: Holds the current opcode. IBR: Buffers the right-hand instruction.",
            "ar": "الـIR للـOpcode الحالي، والـIBR للـInstruction اللي لسه مستنية دورها."
          },
          {
            "en": "AC and MQ: Hold temporary operands and arithmetic results.",
            "ar": "مكان العمل أثناء الحساب."
          }
        ]
      },
      "depth": {
        "title": "ص 14–15",
        "paragraphs": [
          "لو اتسألت عن عرض الـData Paths في شكل 1.6، افتكر: Word طولها 40 bits، وAddress طوله 12، وInstruction طولها 20، وOpcode طوله 8."
        ]
      },
      "pitfall": "next instruction address غير address of the next memory read. العداد للبرنامج، وMAR لأي وصول جاري للـMemory.",
      "topicId": "execution"
    },
    {
      "num": 20,
      "title": "امشِ على أسهم الجلب والتنفيذ",
      "nbPages": [
        15,
        16
      ],
      "points": [
        {
          "term": "Empty IBR",
          "desc": "انقل Address PC إلى MAR، واقرأ الكلمة في MBR. لو محتاج الشمال احفظ اليمين في IBR وحط كود الشمال في IR وعنوانه في MAR."
        },
        {
          "term": "Buffered or right-hand instruction",
          "desc": "لو اليمين موجود استخدمه. لو قفزنا لليمين مباشرة خده من النصف اليمين في MBR. حسب الرسم العداد بيتقدّم عند تجهيز النصف اليمين."
        },
        {
          "term": "Decode and execute",
          "desc": "Control Unit تفك IR وتبعث الإشارات. LOAD ينقل القيمة إلى AC، وADD يضيفها. القفز يوجّه الجلب بدل الترتيب العادي."
        }
      ],
      "notebook": {
        "title": "Figure 1.8 · IAS fetch and execute cycles",
        "lines": [
          {
            "en": "Fetch places the opcode in IR and the address in MAR. Execute performs the operation.",
            "ar": "في الـFetch بنجيب الـInstruction، وفي الـExecute بننفّذ المطلوب."
          },
          {
            "en": "Using the IBR avoids a second instruction-word fetch.",
            "ar": "ممكن لسه نحتاج نقرا الـOperand من الـMemory."
          }
        ]
      },
      "depth": {
        "title": "ص 15–16",
        "paragraphs": [
          "في Table 1.1 الـJUMP+ بتحصل لما قيمة AC مش سالبة، يعني الصفر داخل في الشرط. Figure 1.8 بتختصر جزء من مسار الـConditional Branch."
        ]
      },
      "pitfall": "عبارة No memory access required تخص الـFetch من IBR. لو الـInstruction محتاجة Operand في الـMemory، هنحتاج نقراه وقت الـExecute.",
      "topicId": "execution"
    },
    {
      "num": 21,
      "title": "قراءة IAS Instruction Set",
      "nbPages": [
        16,
        17
      ],
      "points": [
        {
          "term": "Transfer · 7",
          "desc": "LOAD M(X) يقرأ في AC. نسخ LOAD التانية بتغيّر الإشارة أو تاخد القيمة المطلقة أو سالبها. LOAD MQ,M(X) يحمّل MQ؛ LOAD MQ ينسخ منه إلى AC؛ STOR M(X) يكتب AC في الـMemory."
        },
        {
          "term": "Branch · 2 unconditional + 2 conditional",
          "desc": "JUMP ينقل التنفيذ للشمال أو اليمين في الكلمة المقصودة. JUMP+ له نفس الوجهتين لكنه يختبر إشارة AC."
        },
        {
          "term": "Arithmetic · 8",
          "desc": "ADD وSUB بالقيمة أو مقدارها، MUL يضرب MQ في كلمة، وDIV يقسم AC على كلمة. LSH وRSH إزاحة بت واحد تعادل المضاعفة أو التنصيف للمقادير المناسبة."
        },
        {
          "term": "Address modify · 2",
          "desc": "STOR الجزئي ينسخ آخر ١٢ بت من AC لمجال الـAddress الشمال 8:19 أو اليمين 28:39، ويسيب باقي الكلمة زي ما هي."
        }
      ],
      "notebook": {
        "title": "Table 1.1 · The 21 IAS instructions",
        "lines": [
          {
            "en": "IAS groups: Data transfer, unconditional branch, conditional branch, arithmetic and address modification.",
            "ar": "الـInstructions بتنقل أو بتحسب أو بتقفز بشرط أو من غير شرط، أو بتغيّر جزء الـAddress."
          },
          {
            "en": "JUMP+ branches if AC is nonnegative.",
            "ar": "حتى لو القيمة صفر، الشرط بيتحقّق حسب جدول الـInstructions."
          }
        ]
      },
      "depth": {
        "title": "ص 16–17",
        "paragraphs": [
          "Table 1.1 فيها 21 Instructions بالـMachine Code والرموز اللي بتوضّح معناها. عملية الضرب في الكتاب بتحتاج 39 خطوة، واحدة لكل Bit من الـMagnitude."
        ]
      },
      "pitfall": "LOAD MQ مش معناه اقرأ الـMemory في MQ. وجود المعامل M(X) بعد الفاصلة هو اللي يميّز التحميل من الـMemory.",
      "topicId": "execution"
    },
    {
      "num": 22,
      "title": "الجيل التاني: نفس الدور بمكوّن أصغر",
      "nbPages": [
        17
      ],
      "points": [
        {
          "term": "1947 · Bell Labs",
          "desc": "سنة اختراع الـTransistor، مش سنة انتشار حاسبات الجيل التاني تجاريًا."
        },
        {
          "term": "Solid state",
          "desc": "عنصر صلب من مادة شبه موصلة زي السيليكون، بدل صمام بفراغ وألواح وأسلاك."
        },
        {
          "term": "Late 1950s",
          "desc": "احتاج سنين لحد ظهور أجهزة تجارية مبنية بالكامل على الـTransistors. كفاءة أعلى سمحت بتعقيد أكبر في نفس المساحة."
        }
      ],
      "notebook": {
        "title": "Second generation · Transistors",
        "lines": [
          {
            "en": "Transistors are smaller, cheaper and generate less heat than vacuum tubes.",
            "ar": "نفس الوظيفة الأساسية بحجم وتكلفة وحرارة أقل."
          }
        ]
      },
      "depth": {
        "title": "ص 17",
        "paragraphs": [
          "التصنيف التاريخي بيتحدد أساسًا بالتقنية اللي اتبنت بيها دوائر الجهاز. التحسين مش بس السرعة: حجم الـMemory زاد وحجم الجهاز قل."
        ]
      },
      "pitfall": "الـTransistor وحده يميّز الجيل التاني. تجميع عدد كبير منه في دائرة متكاملة هو نقلة الجيل التالت.",
      "topicId": "evolution"
    },
    {
      "num": 23,
      "title": "ستة أجيال في جدول واحد",
      "nbPages": [
        17
      ],
      "points": [
        {
          "term": "1–2 · 1946–1957 / 1957–1964",
          "desc": "الصمامات حوالي ٤٠ ألف عملية في الثانية، والـTransistor حوالي ٢٠٠ ألف في أمثلة الجدول."
        },
        {
          "term": "3–4 · 1965–1971 / 1972–1977",
          "desc": "دمج صغير ومتوسط SSI وMSI بحوالي مليون، وبعده دمج كبير LSI بحوالي عشرة ملايين عملية في الثانية."
        },
        {
          "term": "5–6 · 1978–1991 / from 1991",
          "desc": "VLSI حوالي مئة مليون، وULSI أكتر من مليار عملية في الثانية في تصنيف الطبعة."
        }
      ],
      "notebook": {
        "title": "Table 1.2 · Computer generations",
        "lines": [
          {
            "en": "Early generations: Vacuum tubes, transistors, then small- and medium-scale integration.",
            "ar": "أول تلات نقلات تقنية."
          },
          {
            "en": "Later generations: LSI, VLSI and ULSI.",
            "ar": "الفرق الأساسي هو كثافة الدمج."
          }
        ]
      },
      "depth": {
        "title": "ص 17",
        "paragraphs": [
          "تسميات الأجيال بعد التالت أقل اتفاقًا. الساعة بتعد نبضات؛ الجدول ده بيتكلم عن عمليات في الثانية. ما تستنتجش من عمود السرعة تردد الـProcessor مباشرة."
        ]
      },
      "pitfall": "الجدول تاريخي من الطبعة العاشرة، مش حدود قياسية لأداء كل Processor حديث.",
      "topicId": "evolution"
    },
    {
      "num": 24,
      "title": "الجيل التاني غيّر البرمجة كمان",
      "nbPages": [
        17,
        18
      ],
      "points": [
        {
          "term": "Hardware",
          "desc": "دوائر أكتر سمحت بوحدات حساب وتحكم أعقد."
        },
        {
          "term": "High-level languages",
          "desc": "الـProgrammer بيكتب بلغة مفهومة، والـCompiler بيحوّل الكود لـMachine Instructions يقدر الـCPU ينفّذها."
        },
        {
          "term": "System software",
          "desc": "تحميل البرامج، نقل الـData للأجهزة الطرفية، وتوفير مكتبات لحسابات مشتركة بدل تكرار نفس المجهود."
        }
      ],
      "notebook": {
        "title": "High-level languages and system software",
        "lines": [
          {
            "en": "Second-generation systems introduced more complex control and arithmetic units, high-level languages and system software.",
            "ar": "تطوّر في الهاردوير وطريقة كتابة البرامج وتشغيلها."
          }
        ]
      },
      "depth": {
        "title": "ص 17–18",
        "paragraphs": [
          "الكتاب بيقارن الدور بخدمات Operating Systems المعاصرة، مش بيقول إن كل خصائص أنظمة النهارده كانت موجودة. دور البرنامج النظامي هو خدمة برامج تانية وإدارة الموارد."
        ]
      },
      "pitfall": "System software مش هو System interconnection؛ ده برامج بتدير التشغيل وده طريق اتصال مكونات.",
      "topicId": "evolution"
    },
    {
      "num": 25,
      "title": "ليه نشغّل قناة مستقلة مع كل مجموعة أجهزة؟",
      "nbPages": [
        18,
        19
      ],
      "points": [
        {
          "term": "Data channel",
          "desc": "دي I/O Unit فيها Processor وInstruction Set. الـInstructions موجودة في الـMemory، والـData Channel بتنفّذها بعد إشارة البدء من الـCPU."
        },
        {
          "term": "Multiplexor",
          "desc": "نقطة مقابلة للـProcessor والـMemory والقنوات، تحدد مين يستخدم الـMemory دلوقتي عشان الوحدات تشتغل باستقلال."
        },
        {
          "term": "Prefetch",
          "desc": "الـCPU كان بيجيب اتنين Words متجاورين وبيحتفظ بالـInstruction اللي جاية في Instruction Backup Register. ده بيقلّل الـFetch لو مفيش Branch غيّر الترتيب."
        }
      ],
      "notebook": {
        "title": "Figure 1.9 · IBM 7094 data channels",
        "lines": [
          {
            "en": "A data channel executes I/O instructions independently of the CPU.",
            "ar": "القناة تخفّف عبء النقل التفصيلي."
          },
          {
            "en": "The multiplexor schedules access to shared memory.",
            "ar": "ينظّم دور الـProcessor والقنوات على الـMemory."
          }
        ]
      },
      "depth": {
        "title": "ص 18–19",
        "paragraphs": [
          "بين عيلتي 700 و7000، حجم الـMemory ارتفع من 2K إلى 32K كلمة، كل كلمة ٣٦ بت، وعدد أكواد التشغيل من ٢٤ إلى ١٨٥، والسرعة النسبية زادت نحو ٥٠ مرة. التحسن جه من الإلكترونيات ومن التنظيم معًا."
        ]
      },
      "pitfall": "في IAS بنحتفظ بالنصف اليمين من كلمة واحدة. في 7094 بنتكلم عن جلب كلمتين متجاورتين، فمتساويش بين الفكرتين.",
      "topicId": "evolution"
    },
    {
      "num": 26,
      "title": "من لحام كل قطعة لتصنيع دائرة كاملة",
      "nbPages": [
        18,
        19
      ],
      "points": [
        {
          "term": "Discrete component",
          "desc": "عنصر منفصل زي Transistor متغلّف لوحده، محتاج لحام أو توصيل خارجي مع باقي العناصر."
        },
        {
          "term": "Integrated circuit · 1958",
          "desc": "تصنيع المكوّنات مع بعض على نفس شبه الموصل بدل بناء الدائرة من قطع منفصلة. هنا بدأت طفرة Microelectronics."
        },
        {
          "term": "IBM System/360 and DEC PDP-8",
          "desc": "مثالين مهمين للجيل التالت: عائلة متوافقة بمستويات أداء مختلفة وجهاز صغير يناسب المعامل."
        }
      ],
      "notebook": {
        "title": "Third generation · Integrated circuits",
        "lines": [
          {
            "en": "An integrated circuit combines many electronic components and their connections on one semiconductor chip.",
            "ar": "مكوّنات وتوصيلاتها على Chip واحدة."
          }
        ]
      },
      "depth": {
        "title": "ص 18–19",
        "paragraphs": [
          "الهدف من الإلكترونيات الدقيقة تقليل حجم الدوائر. قارن مسار بيمر بسلك وتوصيل لحام بمسار قصير متصنّع جوه نفس الـChip. تقليل الوصلات الخارجية مأثر كمان على الاعتمادية."
        ]
      },
      "pitfall": "1958 سنة الاختراع في المقرر. بداية فترة الجيل التالت في جدول 1.2 تقريبًا 1965.",
      "topicId": "evolution"
    },
    {
      "num": 27,
      "title": "الـGate بتحسب والـCell بتفتكر",
      "nbPages": [
        20
      ],
      "points": [
        {
          "term": "Gate and activation",
          "desc": "في مثال AND لازم المدخلين يكونوا واحد عشان النتيجة تكون واحد. إشارة التمكين هي اللي بتسمح بظهور الخرج على المسار."
        },
        {
          "term": "Write",
          "desc": "فعّل الكتابة في الـCell فيتسجّل البت الموجود على المدخل بدل الحالة القديمة."
        },
        {
          "term": "Read",
          "desc": "فعّل القراءة فتظهر الحالة المخزّنة على الخرج. الـCell الثنائية المستقرة بتمثّل صفر أو واحد."
        }
      ],
      "notebook": {
        "title": "Figure 1.10 · Logic gate vs. memory cell",
        "lines": [
          {
            "en": "A gate implements a Boolean function. A memory cell stores one bit.",
            "ar": "الـGate بتشتغل على القيم، والـCell بتحتفظ بـBit واحدة."
          }
        ]
      },
      "depth": {
        "title": "ص 20",
        "paragraphs": [
          "في الرسم، تعطيل الخرج ممكن يخليه في حالة High impedance. ده معناه إنه مش بيفرض قيمة على الخط، مش إنه بيدي صفر منطقي بالضرورة."
        ]
      },
      "pitfall": "الـCell الواحدة بتخزن بت، مش بايت ولا كلمة كاملة.",
      "topicId": "evolution"
    },
    {
      "num": 28,
      "title": "اربط الـGates بالوظائف الأربع",
      "nbPages": [
        20,
        21
      ],
      "points": [
        {
          "term": "Data storage and processing",
          "desc": "الـCell تحفظ حالة، والـGates تنفّذ العمليات المنطقية اللي نركّب منها عمليات حسابية."
        },
        {
          "term": "Data movement",
          "desc": "المسارات بتنقل من Memory لـMemory أو من Memory عبر Gates ثم لـMemory تانية."
        },
        {
          "term": "Control",
          "desc": "إشارات بتفعل الـGate أو تتأكد إن القراءة والكتابة حصلوا في الوقت المطلوب."
        },
        {
          "term": "Semiconductor fabrication",
          "desc": "الـTransistors ومكوّنات زي المقاومات ممكن تتصنع على رقاقة سيليكون واحدة وتتوصل بمسارات معدنية."
        }
      ],
      "notebook": {
        "title": "From gates and cells to a computer",
        "lines": [
          {
            "en": "Cells store data, gates process it, and interconnections carry data and control signals.",
            "ar": "عناصر قليلة بتنفّذ الأربع وظائف لما تتوصل صح."
          }
        ]
      },
      "depth": {
        "title": "ص 20–21",
        "paragraphs": [
          "التصنيع المتوازي معناه إننا بنبني عدد كبير من العناصر في نفس عملية التصنيع. Metallization هو تكوين مسارات معدنية تحقق التوصيلات بينها على نفس الـChip."
        ]
      },
      "pitfall": "Gates وMemory cells نوعين من العناصر، لكن لازم توصيلات عشان تبقى منظومة شغالة.",
      "topicId": "evolution"
    },
    {
      "num": 29,
      "title": "إيه الفرق بين الرقاقة والـChip والغلاف؟",
      "nbPages": [
        20,
        21
      ],
      "points": [
        {
          "term": "Wafer",
          "desc": "قرص رفيع من السيليكون بتتكرر عليه أنماط الدوائر في مصفوفة."
        },
        {
          "term": "Chip / die",
          "desc": "قطعة منفردة بعد التقسيم، جواها Gates وCells ونقاط اتصال."
        },
        {
          "term": "Package and PCB",
          "desc": "الغلاف بيحمي الـChip وبيوفر أطراف توصيل؛ اللوحة بتربط القطع المغلّفة ببعض."
        }
      ],
      "notebook": {
        "title": "Figure 1.11 · Wafer, chip, gate and package",
        "lines": [
          {
            "en": "A wafer holds many dies. Each die contains circuits and is packaged for protection and connection.",
            "ar": "بنصنّع كذا Chip مع بعض، وبعدها بنفصلهم ونغلّفهم."
          }
        ]
      },
      "depth": {
        "title": "ص 20–21",
        "paragraphs": [
          "ابدأ من أصغر وظيفة: Gate جوه دائرة، الدائرة جوه Chip، وعدة Chips كانت على نفس الرقاقة قبل القطع. صِغر العناصر يسمح بزيادة عددها على الـChip."
        ]
      },
      "pitfall": "الغلاف اللي بتمسكه بإيدك مش هو مساحة السيليكون الفعالة كلها.",
      "topicId": "evolution"
    },
    {
      "num": 30,
      "title": "اقرأ منحنى الـTransistors صح",
      "nbPages": [
        21,
        22
      ],
      "points": [
        {
          "term": "Horizontal axis",
          "desc": "الزمن. لاحظ محطات 1947 للـTransistor، و1958 للدوائر المتكاملة، و1965 لملاحظة مور."
        },
        {
          "term": "Vertical axis",
          "desc": "عدد الـTransistors، بمقياس لوغاريتمي. الانتقال من ١٠ إلى ١٠٠ زي الانتقال من ١٠٠ إلى ١٠٠٠ في المسافة."
        },
        {
          "term": "Trend",
          "desc": "لما العدد يتضاعف على فترات متقاربة، النمو في العدد نفسه بيكون أُسّي، حتى لو المنحنى في الرسم شبه خط مستقيم."
        }
      ],
      "notebook": {
        "title": "Figure 1.12 · Transistor count on a logarithmic scale",
        "lines": [
          {
            "en": "A straight rising trend on a logarithmic count axis suggests multiplicative growth.",
            "ar": "على مقياس لوغاريتمي، فرق الارتفاع بيمثل نسبة."
          }
        ]
      },
      "depth": {
        "title": "ص 21–22",
        "paragraphs": [
          "الرسم بيلخّص اتجاه تاريخي في كثافة الدوائر. ما تقارنش أداء جهازين من المحور الرأسي مباشرة، ومش لازم كل منتج يظهر بالضبط فوق خط الاتجاه."
        ]
      },
      "pitfall": "المحور الرأسي مش الـClock Rate ولا عدد الـInstructions اللي بتتنفّذ في الثانية.",
      "topicId": "evolution"
    },
    {
      "num": 31,
      "title": "قانون مور: إيه بالضبط اللي بيتضاعف؟",
      "nbPages": [
        21,
        22
      ],
      "points": [
        {
          "term": "1965 · Gordon Moore",
          "desc": "لاحظ إن عدد الـTransistors على الـChip بيتضاعف تقريبًا كل سنة، وتوقّع استمرار الاتجاه. رواية الكتاب بتذكر فترات أقرب لـ١٨ شهر بعدين."
        },
        {
          "term": "Cost and speed",
          "desc": "لو تكلفة الـChip متقاربة وعدد الدوائر زاد، تكلفة الوظيفة تقل. المسارات القصيرة تقلل زمن انتقال الإشارة."
        },
        {
          "term": "Size, power and cooling",
          "desc": "وظائف أكتر في مساحة أصغر ممكن تقلّل متطلبات الطاقة والتبريد لنفس الوظيفة."
        },
        {
          "term": "Reliability",
          "desc": "دوائر أكتر على الـChip تقلّل التوصيلات بين الـChips واللحامات اللي ممكن تتعطل."
        }
      ],
      "notebook": {
        "title": "Moore’s law and its consequences",
        "lines": [
          {
            "en": "Moore’s law: The number of transistors per chip doubled roughly every year at first, then about every 18 months.",
            "ar": "حسب المقرر: في البداية كل سنة، وبعد كده تقريبًا كل ١٨ شهر."
          }
        ]
      },
      "depth": {
        "title": "ص 21–22",
        "paragraphs": [
          "دي ملاحظة تاريخية واتجاه، مش قانون فيزيائي بيضمن المستقبل. لو طُلبت نتيجتين منفصلتين، اذكر مثلًا انخفاض تكلفة الدائرة وقِصر مسار الإشارة مع تفسير بسيط."
        ]
      },
      "pitfall": "اكتب transistor count per chip. عبارة CPU speed doubles غير دقيقة حتى لو الـProcessors فعلًا اتطورت.",
      "topicId": "evolution"
    },
    {
      "num": 32,
      "title": "توافق جوّه العيلة مش مع كل اللي قبلها",
      "nbPages": [
        22,
        23
      ],
      "points": [
        {
          "term": "Within the family",
          "desc": "لو الـProgram بيستخدم الـInstructions المشتركة وفيه موارد كفاية، يقدر يشتغل على موديلات مختلفة من نفس العيلة."
        },
        {
          "term": "Older IBM machines",
          "desc": "الخط الجديد ماكانش متوافق تلقائيًا مع أجهزة IBM الأقدم. التوافق المقصود جوّه العيلة الجديدة."
        },
        {
          "term": "Mainframes",
          "desc": "نجاح الفكرة خلّى الـArchitecture أساس طويل العمر لحاسبات IBM الكبيرة، واتطوّرت بعد كده."
        }
      ],
      "notebook": {
        "title": "IBM System/360 · A planned family",
        "lines": [
          {
            "en": "System/360 was a planned family of software-compatible computers with different costs and performance.",
            "ar": "نفس الأساس البرمجي مع مستويات سعر وأداء مختلفة."
          }
        ]
      },
      "depth": {
        "title": "ص 22–23",
        "paragraphs": [
          "وقت ظهور الـIntegrated Circuits كانت IBM بتخدم استخدامات علمية وتجارية بخطوط منفصلة. بدل ما تفضل كل فئة بجهازها وبرمجياتها، قررت تبني خط متوافق يغطي احتياجات مختلفة. دي نقطة التحوّل من شراء جهاز بمواصفات ثابتة لاختيار عضو في عيلة."
        ]
      },
      "pitfall": "System/360 مش معناه إن أي برنامج قديم من أي IBM هيشتغل عليه. وخلّي بالك من الفرق بين 360 و370 اللي في سلايد 4.",
      "topicId": "evolution"
    },
    {
      "num": 33,
      "title": "إيه اللي ثابت وإيه اللي بيزيد؟",
      "nbPages": [
        23
      ],
      "points": [
        {
          "term": "Instruction set & operating system",
          "desc": "الموديل الأصغر ممكن يدعم جزء من الـInstruction Set، والأكبر يدعم الجزء ده وزيادة. نفس الفكرة في خدمات الـOS."
        },
        {
          "term": "Speed & I/O ports",
          "desc": "السرعة الأعلى تخدم حمل أكبر، والمنافذ الأكتر توصل Peripherals أكتر في نفس الوقت."
        },
        {
          "term": "Memory size & cost",
          "desc": "الـMemory الأكبر تسمح ببرامج وData أكبر. الزيادة دي عادةً بتزود تكلفة الموديل."
        }
      ],
      "notebook": {
        "title": "Six characteristics of a computer family",
        "lines": [
          {
            "en": "Similar or identical instruction sets and operating systems.",
            "ar": "الموديلات بتدعم Instruction Sets وOperating Systems متشابهة."
          },
          {
            "en": "Higher models offer greater speed, more I/O ports, larger memory and higher cost.",
            "ar": "غالبًا الموديل الأكبر بيبقى أسرع وعنده I/O Ports وMemory أكتر وسعره أعلى."
          }
        ]
      },
      "depth": {
        "title": "ص 23",
        "paragraphs": [
          "إزاي الـInstruction نفسها تبقى أسرع؟ بتقليل الـCycle Time أو شغل أكتر في نفس الوقت. الـData Path في Model 30 بعرض 1 byte، وفي Model 75 بعرض 8 bytes. المسار الأوسع ممكن ينقل في مرة واحدة اللي كان محتاج كذا مرة."
        ]
      },
      "pitfall": "الـUpward Compatibility مش معناها إن العكس مضمون. لو الـProgram محتاج Instruction مش موجودة أو Memory أكبر من المتاح مش هيشتغل على الموديل الأصغر.",
      "topicId": "evolution"
    },
    {
      "num": 34,
      "title": "كلهم على طريق واحد",
      "nbPages": [
        23,
        24
      ],
      "points": [
        {
          "term": "Shared paths",
          "desc": "الخط الأفقي في الرسم مش سلك واحد. الـOmnibus كان فيه 96 مسار إشارة بينها Addresses وData وتحكّم."
        },
        {
          "term": "Address, data, control",
          "desc": "الـAddress يحدّد المكان، الـData هي المحتوى، والتحكّم يحدّد العملية وتوقيتها. الأجهزة بتتشارك الـBus وبتنظم مين يستخدمه."
        },
        {
          "term": "Minicomputer",
          "desc": "صغر الحجم وقلة التكلفة سمحوا بوجوده في معمل أو دمجه جوّه نظام أكبر. مش معناه حاسب شخصي حديث."
        }
      ],
      "notebook": {
        "title": "Figure 1.13 · DEC PDP-8 and the Omnibus",
        "lines": [
          {
            "en": "The Omnibus is a shared bus connecting the CPU, memory, console controller and I/O modules.",
            "ar": "Bus مشترك بدل Network وصلات منفصلة."
          }
        ]
      },
      "depth": {
        "title": "ص 23–24",
        "paragraphs": [
          "DEC قدمت PDP-8 بحوالي 16 ألف دولار وقتها، أقل بكتير من الحاسبات الكبيرة. شركات OEM كانت تقدر تشتريه وتدمجه في منتج وتبيعه. الكتاب بيقارن مرونة الـBus المشترك في الموديلات اللاحقة بتصميم فيه توصيل مركزي في أجهزة IBM."
        ]
      },
      "pitfall": "المكوّن اللي بيقرّر مش هو الطريق اللي بينقل. Bus وسيلة ربط، مش CPU ولا I/O module.",
      "topicId": "evolution"
    },
    {
      "num": 35,
      "title": "لما الدائرة تكبر والـChip تصغر",
      "nbPages": [
        24
      ],
      "points": [
        {
          "term": "LSI · Large-Scale Integration",
          "desc": "الكتاب بيستخدم أكتر من ألف مكوّن على الـChip كمؤشر تقريبي."
        },
        {
          "term": "VLSI · Very-Large-Scale Integration",
          "desc": "عشرات الآلاف وأعلى في تصنيف النص. السعات اللي بنقارنها هنا عدد مكوّنات، مش بايت."
        },
        {
          "term": "ULSI · Ultra-Large-Scale Integration",
          "desc": "أعداد أضخم ممكن تتجاوز المليار في أمثلة الكتاب. نفس الاتجاه سمح بزيادة الـMemory وتقليل عدد Chips الـProcessor."
        }
      ],
      "notebook": {
        "title": "LSI, VLSI and ULSI",
        "lines": [
          {
            "en": "LSI, VLSI and ULSI describe increasing numbers of components integrated on a chip.",
            "ar": "درجات أعلى من التكامل على الـChip."
          }
        ]
      },
      "depth": {
        "title": "ص 24",
        "paragraphs": [
          "بعد الجيل التالت، الحدود بين جيل والتاني مش حاسمة. لو مطلوب زمن أو سرعة من جدول الأجيال استخدم السلايد 23، ولو مطلوب تفسّر التغيّر ركّز على كثافة التكامل وتأثيرها على الـMemory والـProcessors."
        ]
      },
      "pitfall": "كلمة Large هنا عن عدد العناصر المدمجة، مش مقاس الـChip، ولا بتحدّد عدد الـCores.",
      "topicId": "evolution"
    },
    {
      "num": 36,
      "title": "ليه حلقات الـMemory اختفت؟",
      "nbPages": [
        24,
        25
      ],
      "points": [
        {
          "term": "Magnetic core",
          "desc": "أسلاك بتغيّر اتجاه المغنطة أو تستشعره. القراءة مدمّرة للمعلومة فالمحتوى بيتكتب تاني."
        },
        {
          "term": "1970 · Fairchild",
          "desc": "المثال في الكتاب 256 بت، قراءة غير مدمّرة وزمن وصول حوالي 70 نانوثانية. كانت أسرع لكن أغلى لكل بت في الأول."
        },
        {
          "term": "1974 · Cost crossover",
          "desc": "تكلفة البت في Semiconductor Memory نزلت تحت تكلفة البت في الحلقات."
        },
        {
          "term": "Density trend",
          "desc": "السلايد بيرصد 13 جيل وقت التأليف، وكثافة في حدود أربعة أضعاف الجيل السابق مع انخفاض زمن الوصول وتكلفة البت."
        }
      ],
      "notebook": {
        "title": "From magnetic cores to semiconductor memory",
        "lines": [
          {
            "en": "Semiconductor memory increased storage density and reduced access time and cost per bit.",
            "ar": "نقدر نخزّن Bits أكتر في نفس المساحة، والـAccess Time والـCost per Bit بيقلّوا."
          }
        ]
      },
      "depth": {
        "title": "ص 24–25",
        "paragraphs": [
          "متقارنش تمن شريحتين قبل ما تقسم تمن كل واحدة على عدد البتات اللي بتشيلها. ممكن Chip أغلى ككل تكون أوفر لكل بت. الزيادة الكبيرة في الـMemory مع تطوّر الـProcessor غيّروا شكل الحاسبات في أقل من عقد."
        ]
      },
      "pitfall": "صفة non-destructive هنا لمثال الـChip، مش قاعدة لكل أنواع الـMemory الحديثة. و256 bits مش 256 bytes.",
      "topicId": "evolution"
    },
    {
      "num": 37,
      "title": "إمتى نقدر نقول Microprocessor؟",
      "nbPages": [
        25,
        26
      ],
      "points": [
        {
          "term": "1971 · Intel 4004",
          "desc": "أول Microprocessor في تسلسل الكتاب. بيتعامل مع 4 بت في المرة، وممكن يبني عملية معقدة زي الضرب بتكرار الجمع."
        },
        {
          "term": "1972 · Intel 8008",
          "desc": "أول Microprocessor 8 بت في الخط ده. خد بالك من عدد الأصفار."
        },
        {
          "term": "1974 · Intel 8080",
          "desc": "أول Microprocessor عام الغرض حسب توصيف السلايد: أسرع، Instructions أكتر، وAddresses لحد 64 كيلوبايت. استُخدم في Altair."
        }
      ],
      "notebook": {
        "title": "The birth of the microprocessor",
        "lines": [
          {
            "en": "A microprocessor is a CPU implemented on a single integrated-circuit chip.",
            "ar": "الـCPU كله بيبقى على Chip واحدة."
          }
        ]
      },
      "depth": {
        "title": "ص 25–26",
        "paragraphs": [
          "عرض الكلمة اللي بيعالجها الـProcessor ممكن يكون مختلف عن عرض مسار نقل الـData خارج الـChip. عشان كده قبل ما تجاوب عن عدد البتات اسأل: المقصود عمليات جوّاه، ولا الطريق للـMemory، ولا الـAddresses؟"
        ]
      },
      "pitfall": "أول microprocessor هنا هو 4004، مش أول general-purpose وهو 8080، ولا أول x86 وهو 8086.",
      "topicId": "evolution"
    },
    {
      "num": 38,
      "title": "اقرأ جدول السبعينات بالصف مش بالعمود",
      "nbPages": [
        26,
        27
      ],
      "points": [
        {
          "term": "Clock speed",
          "desc": "الجدول بدأ بـkHz وبعدها MHz. وحّد الوحدات الأول. الـClock Rate عدد الـCycles في الثانية مش بالضرورة عدد الـInstructions اللي خلصت."
        },
        {
          "term": "Transistors & feature size",
          "desc": "من 2300 في 4004 إلى 29000 في 8086. حجم أصغر التفاصيل المقاس بالميكرومتر مش هو مساحة الـChip."
        },
        {
          "term": "Addressable memory",
          "desc": "الأمثلة بالترتيب 640 بايت، 16 كيلوبايت، 64 كيلوبايت، ثم ميجابايت للموديلين الأخيرين. دي حدود العنونة في الجدول مش مقدار الرام المركّب."
        }
      ],
      "notebook": {
        "title": "Table 1.3a · Intel processors of the 1970s",
        "lines": [
          {
            "en": "8086 and 8088 addressed 1 MB; their external data buses were 16 and 8 bits, respectively.",
            "ar": "نفس مساحة الـAddresses لكن كمية الـData المنقولة في المرة مختلفة."
          }
        ]
      },
      "depth": {
        "title": "ص 26–27",
        "paragraphs": [
          "الـ8086 ظهر في 1978 وبداية عائلة x86. النسخة 8088 في 1979 احتفظت بأساس داخلي 16 بت مع طريق خارجي أضيق عشان تتعامل مع مكونات 8 بت. هو اللي اختارته IBM للـPC الأول."
        ]
      },
      "pitfall": "الـ8088 مش هو الـ8080. وجود Data Bus 8 بت ما يثبتش إن الـArchitecture الداخلية 8 بت.",
      "topicId": "speed"
    },
    {
      "num": 39,
      "title": "Physical Memory ولا افتراضية؟",
      "nbPages": [
        26,
        27,
        28
      ],
      "points": [
        {
          "term": "Physical memory",
          "desc": "في الجدول: 80286 و386 SX لحد 16 ميجابايت، و386 DX و486 DX لحد 4 جيجابايت."
        },
        {
          "term": "Virtual memory",
          "desc": "الـAddresses اللي بيستخدمها البرنامج بتتترجم لـAddresses فعلية. أرقام الجدول الافتراضية تشمل العنونة المنطقية بالمقاطع، ومش لازم كل الـData تكون في الرام في نفس اللحظة."
        },
        {
          "term": "On-chip cache",
          "desc": "486 DX في الجدول ظاهر له 8 كيلوبايت Cache. الشرطة في الموديلات السابقة مش دليل إن مفيش Cache خارجي في أي جهاز."
        }
      ],
      "notebook": {
        "title": "Table 1.3b · 80286, 386 DX/SX and 486 DX",
        "lines": [
          {
            "en": "The 386 DX and SX share a 32-bit architecture but use different external buses and physical address limits.",
            "ar": "نفس الأساس الداخلي، وقدرات الربط الخارجي مختلفة."
          }
        ]
      },
      "depth": {
        "title": "ص 26–28",
        "paragraphs": [
          "زيادة عرض Data Bus من 16 لـ32 بت تزود كمية النقل في المرة. عدد خطوط الـAddresses هو اللي بيحدد عدد الأماكن المختلفة. ومع الـAddresses الافتراضية لازم تفصل بين الـAddress اللي بيستخدمه البرنامج واللي بيروح لـChip الـMemory."
        ]
      },
      "pitfall": "رقم Virtual memory مش حجم RAM المركبة، ومش سعة الـCache. ارجع لاسم الصف قبل الرقم.",
      "topicId": "speed"
    },
    {
      "num": 40,
      "title": "التسعينات: قارن الجيل مش رقم واحد",
      "nbPages": [
        26,
        27,
        28
      ],
      "points": [
        {
          "term": "486 SX → Pentium → Pro → II",
          "desc": "السنوات في الجدول: 1991، 1993، 1995، 1997. عدد الـTransistors ارتفع من نحو 1.185 مليون لحد 7.5 مليون."
        },
        {
          "term": "Physical vs. virtual",
          "desc": "أول عمودين لحد 4 جيجابايت فعلي، والاتنين الباقيين لحد 64 جيجابايت في الجدول. صف الـVirtual Memory ثابت هنا."
        },
        {
          "term": "L1 vs. L2",
          "desc": "المستوى الأول أقرب للتنفيذ، والتاني بيستوعب Data أكتر عادةً. ما تقارنش Cache مستوى واحد بإجمالي المستويات."
        }
      ],
      "notebook": {
        "title": "Table 1.3c · 486 SX to Pentium II",
        "lines": [
          {
            "en": "More transistors enabled larger caches and more parallel execution; clock rate alone does not measure performance.",
            "ar": "التردد عامل واحد، التنظيم وطبيعة البرنامج بيفرقوا."
          }
        ]
      },
      "depth": {
        "title": "ص 26–28",
        "paragraphs": [
          "لو السؤال بيدّيك الـClock Rate بس، فكّر في الـInstruction Count والـCPI، ووقت الانتظار، وهل الـData في الـCache ولا لأ. ده أساس Problem 1.8."
        ]
      },
      "pitfall": "اسم Pentium لوحده مش مواصفة كاملة لكل نسخه. التزم بالموديل والصف والوحدة المحددين في السؤال.",
      "topicId": "speed"
    },
    {
      "num": 41,
      "title": "إزاي تقارن بين معالجين بعيد عن الدعاية؟",
      "nbPages": [
        26,
        27,
        28,
        29
      ],
      "points": [
        {
          "term": "Units",
          "desc": "جدول السبعينات بالميكرومتر؛ هنا بالنانو متر. الميكرومتر ألف نانومتر. الميجاهرتز والجيجاهرتز بينهم برضه عامل ألف."
        },
        {
          "term": "Core count",
          "desc": "Pentium III وPentium 4 Core واحدة، Core 2 Duo نواتين، وi7 EE 4960X ست Cores. ده مش عدد Chips على اللوحة."
        },
        {
          "term": "Integration",
          "desc": "مثال i7 في السلايد: 22 نانومتر، 1.86 مليار Transistor، 1.5 ميجابايت L2 و15 ميجابايت L3. السعة غير زمن الوصول."
        }
      ],
      "notebook": {
        "title": "Table 1.3d · From Pentium III to a six-core i7",
        "lines": [
          {
            "en": "A faster clock or more cores need not produce an equal speedup for a given program.",
            "ar": "قارن الـExecution Time لنفس الـProgram، مش الـClock Rate بس."
          }
        ]
      },
      "depth": {
        "title": "ص 26–29",
        "paragraphs": [
          "الكتاب بيقارن 8086 بتردد 5 MHz و29 ألف Transistors بمثال 4 GHz و1.86 مليار. الفرق في الـClock Rate هنا 800 مرة، مش بالضرورة في الـExecution Time. لازم تعرف كمان عدد الـInstructions ومتوسط الـCycles لكل Instruction."
        ]
      },
      "pitfall": "زيادة التردد 800 مرة ما تساويش وعد بتسريع كل برنامج 800 مرة. وعدد الـCores مش عدد مستويات الـCache.",
      "topicId": "speed"
    },
    {
      "num": 42,
      "title": "عيلتين بتوصّلوا لنفس الهدف",
      "nbPages": [
        27,
        28,
        29
      ],
      "points": [
        {
          "term": "Compatibility",
          "desc": "x86 فضلت تضيف إمكانيات مع الاحتفاظ بقدر كبير من التوافق مع برامج أقدم. ده قيد مهم على التصميم."
        },
        {
          "term": "CISC & RISC",
          "desc": "الفرق في شكل الـInstructions والـOperations اللي يقدر الـProgram يستخدمها. التنفيذ الداخلي ممكن يختلف بين اتنين CPUs بيدعموا نفس الـISA."
        },
        {
          "term": "Tick–tock",
          "desc": "أسلوب تطوير تاريخي عند Intel: خطوة تصغير تكنولوجيا التصنيع، وخطوة تطوير الـMicroarchitecture. مش قانون لازم كل صناعة تمشي عليه."
        }
      ],
      "notebook": {
        "title": "Intel x86 and ARM · CISC vs. RISC",
        "lines": [
          {
            "en": "x86 follows a complex instruction set computer (CISC) tradition.",
            "ar": "عيلة x86 ماشية تاريخيًا في اتجاه CISC."
          },
          {
            "en": "ARM is a reduced instruction set computer (RISC) family.",
            "ar": "عيلة ARM مبنية على مبادئ RISC."
          }
        ]
      },
      "depth": {
        "title": "ص 27–29",
        "paragraphs": [
          "الكتاب اختار عيلتين كمثال متكرر: x86 في حاسبات عامة الاستخدام وARM منتشر في تطبيقات مدمجة ومحمولة. ده مش حصر لاستعمال أي واحدة. الـProcessors الحديثة بتستفيد داخليًا من أفكار من الاتجاهين."
        ]
      },
      "pitfall": "كلمة Reduced مش معناها قدرات حسابية أقل. وجود Complex Instructions مش ضمان لسرعة أعلى مع كل Program.",
      "topicId": "speed"
    },
    {
      "num": 43,
      "title": "علامة مميزة لكل Processor",
      "nbPages": [
        26,
        27,
        28
      ],
      "points": [
        {
          "term": "8080 & 8086",
          "desc": "مسار الـData في 8080 كان 8 bits. الـ8086 عنده Prefetch Queue بتجهّز Instructions قبل وقت تنفيذها. الـ8088 نسخة بمسار خارجي أضيق."
        },
        {
          "term": "80286 & 80386",
          "desc": "انتقل حد العنونة من 1 لـ16 ميجابايت في 286. الـ386 قدّم x86 بعرض 32 بت ودعم متقدم لتعدد المهام."
        },
        {
          "term": "80486",
          "desc": "الـ80486 حسّن الـPipelining والـCache، وكان عنده Math Coprocessor مدمج في نسخة DX."
        }
      ],
      "notebook": {
        "title": "Intel milestones · 8080 to 80486",
        "lines": [
          {
            "en": "8080: general-purpose, 8-bit. 8086: first x86, 16-bit, instruction prefetch.",
            "ar": "البداية العامة ثم أول x86."
          },
          {
            "en": "80286: 16 MB. 80386: 32-bit. 80486: improved cache and pipelining.",
            "ar": "توسّع العنونة ثم عرض المعالجة ثم تحسين التنفيذ."
          }
        ]
      },
      "depth": {
        "title": "ص 26–28",
        "paragraphs": [
          "الـPrefetch معناه نجيب الـInstruction قبل وقت تنفيذها عشان نقلّل الانتظار. الـPipelining معناه إن مراحل من Instructions مختلفة تشتغل في نفس الوقت. الاتنين بيحسّنوا الأداء بس مش نفس الفكرة."
        ]
      },
      "pitfall": "وجود Prefetch Queue مش معناه إن كذا Instruction بيتنفّذوا مع بعض. والـ8080 مش أول x86.",
      "topicId": "speed"
    },
    {
      "num": 44,
      "title": "Superscalar vs. SIMD vs. Multicore",
      "nbPages": [
        28,
        29
      ],
      "points": [
        {
          "term": "Pentium & Pentium Pro",
          "desc": "الـPentium استخدم Superscalar. الـPro طوّر الـRegister Renaming والـBranch Prediction وتحليل الـData Flow والـSpeculative Execution. بنبدأ الشغل اللي متوقعين نحتاجه وبنعتمد النتيجة لو التوقّع صح."
        },
        {
          "term": "Pentium II, III & 4",
          "desc": "II ضمّ MMX للصوت والصورة والجرافيكس. III أضاف SSE وعمليات فاصلة عائمة، و4 كمّل تحسينات الملتيميديا."
        },
        {
          "term": "Core & Core 2",
          "desc": "Core اتجه لتعدد الـCores، وCore 2 وسّع الدعم لـ64 بت. Duo نواتين وQuad أربع. الأعداد الأكبر في النص لقطة من زمن الكتاب."
        },
        {
          "term": "AVX · Advanced Vector Extensions",
          "desc": "الـVector Instructions بتشتغل على مجموعة قيم بـInstruction واحدة بدل تكرار نفس العملية لكل عنصر."
        }
      ],
      "notebook": {
        "title": "Pentium, Core, MMX, SSE and AVX",
        "lines": [
          {
            "en": "Superscalar processors can issue multiple independent instructions per cycle.",
            "ar": "الـCore بتقدر تبدأ أكتر من Instruction في Cycle واحدة."
          },
          {
            "en": "SIMD applies one instruction to several data elements. Multicore integrates several cores on one chip.",
            "ar": "Instruction واحدة بتشتغل على كذا Data Element، أو كذا Core على نفس الـChip."
          }
        ]
      },
      "depth": {
        "title": "ص 28–29",
        "paragraphs": [
          "الكتاب بيذكر إضافة 70 Instructions مع SSE، وتطوّر الـVector Extensions لأطوال زي 256 و512 bits حسب الموديل. ده طول الـVector مش عرض الـAddress."
        ]
      },
      "pitfall": "Superscalar مش مرادف Multicore. ممكن Core واحدة تدعم الأول، وممكن تستخدم SIMD جوّه Core من عدة Cores.",
      "topicId": "speed"
    },
    {
      "num": 45,
      "title": "إمتى الكمبيوتر يبقى جزء من منتج؟",
      "nbPages": [
        29,
        30
      ],
      "points": [
        {
          "term": "Host product",
          "desc": "زرار المصعد مش هو الكمبيوتر؛ وحدة قراءة الأزرار والتحكم في الحركة جزء مدمج في المصعد."
        },
        {
          "term": "Environment",
          "desc": "الحركة والقياس والتوقيت بيحددوا إمتى البرنامج يقرأ الحساس وإمتى يردّ. زمن الاستجابة مهم زي صحة النتيجة."
        },
        {
          "term": "Real-time constraints",
          "desc": "القرار لازم يوصل قبل مهلة محددة. لو كذا نشاط له مواعيد في نفس الوقت، ترتيب التنفيذ نفسه يبقى جزء من التصميم."
        }
      ],
      "notebook": {
        "title": "Embedded systems and real-time constraints",
        "lines": [
          {
            "en": "An embedded system combines hardware and software within a larger product to perform specific functions.",
            "ar": "Hardware وSoftware جوّه منتج أكبر عشان يعملوا وظيفة محدّدة."
          }
        ]
      },
      "depth": {
        "title": "ص 29–30",
        "paragraphs": [
          "مش لازم النظام يبقى وظيفة واحدة بالضبط أو مستحيل تحديثه. بعض المنتجات بتدعم تحديث برمجياتها بعد البيع، والموبايل مثال في النص على منتج مدمج يقدر يشغّل تطبيقات متعددة. بعكس برنامج محاكاة شغال على لابتوب عادي: موضوع البرنامج مش كفاية عشان نصنّف الجهاز."
        ]
      },
      "pitfall": "Real-time معناها يلتزم بموعد، مش بس سريع في المتوسط. وEmbedded مش لازم يكون صغير أو متصل بالإنترنت.",
      "topicId": "embedded"
    },
    {
      "num": 46,
      "title": "امشي مع الإشارة من الحسّاس لحد الفعل",
      "nbPages": [
        29,
        30
      ],
      "points": [
        {
          "term": "Sensor → A/D → processor",
          "desc": "لو الحساس بيطلع فولت متغيّر باستمرار، الـADC يحوّله لعدد يعرف الـProcessor يستخدمه."
        },
        {
          "term": "Memory & custom logic",
          "desc": "الـMemory تشيل البرنامج والقيم. ممكن منطق مخصص يتولى جزء محتاج توقيت دقيق أو استهلاك أقل."
        },
        {
          "term": "Processor → D/A → actuator",
          "desc": "لو الخرج محتاج إشارة تناظرية، الـDAC يحوّل الرقم لإشارة. الـactuator يغيّر البيئة، والمؤشّر يعرض الحالة."
        },
        {
          "term": "Human interface & diagnostic port",
          "desc": "أزرار وشاشة لو فيه مستخدم؛ منفذ التشخيص يساعد الفني يختبر النظام أو المنتج كله."
        }
      ],
      "notebook": {
        "title": "Figure 1.14 · Anatomy of an embedded system",
        "lines": [
          {
            "en": "Sensors provide inputs; the processor uses memory and logic to control actuators or indicators.",
            "ar": "الـSensor بيقيس، والـProcessor بيقرّر، والـActuator بينفّذ."
          }
        ]
      },
      "depth": {
        "title": "ص 29–30",
        "paragraphs": [
          "مش كل المستطيلات إلزامية. ممكن يكون الحساس رقمي أو المطلوب إشارة تشغيل وإيقاف بس. ممكن تنفذ المنطق المخصص بدائرة قابلة للتهيئة FPGA أو دائرة مخصّصة ASIC، حسب المرونة المطلوبة والطاقة والحجم والتكلفة."
        ]
      },
      "pitfall": "A/D في اتجاه الدخول من العالم التناظري. D/A في اتجاه الخروج للعالم التناظري. ما تعكسهمش لمجرد اتجاه قراءة الرسم.",
      "topicId": "embedded"
    },
    {
      "num": 47,
      "title": "إيه اللي بقى متصل بالإنترنت؟",
      "nbPages": [
        30,
        31
      ],
      "points": [
        {
          "term": "1 · Information technology (IT)",
          "desc": "حاسبات وخوادم وموجّهات اشترتها فرق تقنية المعلومات كأجهزة حوسبة. الربط تاريخيًا غالبًا سلكي."
        },
        {
          "term": "2 · Operational technology (OT)",
          "desc": "معدات فعلية جوّاها حوسبة: أجهزة طبية، أكشاك وتحكم صناعي زي أنظمة المراقبة والتحكم SCADA."
        },
        {
          "term": "3 · Personal technology",
          "desc": "الموبايل والتابلت وقارئ الكتب في إيد المستهلك وبيستخدموا عادةً أكتر من شكل اتصال لاسلكي."
        },
        {
          "term": "4 · Sensors and actuators",
          "desc": "عدد ضخم من وحدات متخصصة، غالبًا باتصال لاسلكي بسيط في الرسم التعليمي. الموجة الرابعة هي المقصودة عادةً بـIoT."
        }
      ],
      "notebook": {
        "title": "Internet of Things · Four deployment waves",
        "lines": [
          {
            "en": "The Internet of Things (IoT) interconnects smart devices, especially embedded sensors and actuators.",
            "ar": "أجهزة ذكية متوصّلة ببعض، بتقيس وبتتبادل Data وبتنفّذ Instructions."
          }
        ]
      },
      "depth": {
        "title": "ص 30–31",
        "paragraphs": [
          "التطبيق هو اللي بيحدد شكل حركة الـData. حساس حرارة ممكن يفضل ساكت فترة طويلة ويبعت قيمة صغيرة لما تتغير، على عكس بث صوت أو فيديو مستمر. ده يفسّر ليه تقليل استهلاك الطاقة مهم في عُقد كتير من الـNetwork."
        ]
      },
      "pitfall": "مش كل Embedded System IoT، ومش كل Network فيها موبايل تتحسب Network Sensors. الموجات دي عن الانتشار مش أجيال مكوّنات الكمبيوتر.",
      "topicId": "embedded"
    },
    {
      "num": 48,
      "title": "اختار السوفت وير والـProcessor على قد الوظيفة",
      "nbPages": [
        31,
        32
      ],
      "points": [
        {
          "term": "Adaptation",
          "desc": "ابدأ بنظام زي Linux وشيل اللي مش محتاجه وعدّل الوظائف والتوقيت ليناسب قيود التطبيق. تستفيد من الأدوات والدعم الموجودين."
        },
        {
          "term": "Purpose-built OS",
          "desc": "صمّم النظام من البداية لموارد صغيرة أو استهلاك منخفض زي TinyOS لـNetworks الـSensors."
        },
        {
          "term": "Application processor",
          "desc": "يدعم Operating System متكامل وتطبيقات متنوعة. الموبايل مثال."
        },
        {
          "term": "Dedicated processor",
          "desc": "مهمّة أو عدد صغير من المهام المحددة. ممكن تقلل الـMemory والحجم والتكلفة لأنك عارف المطلوب مسبقًا."
        }
      ],
      "notebook": {
        "title": "Embedded OS · Application vs. dedicated processors",
        "lines": [
          {
            "en": "Adapt an existing OS or design an OS specifically for embedded use.",
            "ar": "يا إمّا نعدّل OS موجود، يا إمّا نعمل OS على قد الجهاز."
          },
          {
            "en": "An application processor runs complex OSs and many apps; a dedicated processor handles a few specific tasks.",
            "ar": "الـApplication Processor بيدعم شغل متنوّع، والـDedicated Processor لمهمة محددة."
          }
        ]
      },
      "depth": {
        "title": "ص 31–32",
        "paragraphs": [
          "الاختيار مش على اسم المنتج بس. الجهاز الواحد ممكن يكون فيه Application Processor لواجهة المستخدم وProcessor تاني مخصص لوظيفة داخلية. بعض المهام البسيطة أصلًا بتشتغل ببرنامج مباشر من غير Operating System كامل."
        ]
      },
      "pitfall": "Dedicated وصف للدور، مش لازم يكون نوع تكنولوجيا مختلف. وكون الـEmbedded System مش معناه إنه ميقدرش يشغّل OS.",
      "topicId": "embedded"
    },
    {
      "num": 49,
      "title": "الـProcessor موجود جوّه مين؟",
      "nbPages": [
        32,
        33
      ],
      "points": [
        {
          "term": "RAM, ROM & EEPROM",
          "desc": "الرام للقيم المتغيّرة وقت التشغيل، ROM للبرنامج والثوابت في الرسم، وEEPROM تحتفظ بإعدادات محتاج تغيّرها وتفضل موجودة بعد فصل الكهرباء."
        },
        {
          "term": "Timer & system bus",
          "desc": "المؤقت يعدّ أو يحدد موعد حدث. الـBus بيوصل أجزاء الـChip ببعض."
        },
        {
          "term": "Serial vs. parallel I/O",
          "desc": "الاتصال التسلسلي بينقل بتات بالتتابع على المسار، والمتوازي بينقل مجموعة على خطوط متعددة مع بعض."
        },
        {
          "term": "ADC & DAC",
          "desc": "التحويلات بتخلّي الـChip تتعامل مع قياسات وإشارات تناظرية إلى جانب الـData الرقمية."
        }
      ],
      "notebook": {
        "title": "Figure 1.15 · Microprocessor vs. microcontroller",
        "lines": [
          {
            "en": "A microcontroller integrates a processor, memory and I/O peripherals on one chip.",
            "ar": "بنحط الـProcessor والـMemory والـPeripherals على نفس الـChip."
          }
        ]
      },
      "depth": {
        "title": "ص 32–33",
        "paragraphs": [
          "الـProcessor العام غالبًا بيستفيد من Memory ودعم خارجي عشان أداء ومرونة أعلى. الـMicrocontroller بيركّز على إنجاز مهمة تحكم بموارد قليلة وتكلفة وطاقة أقل. الحد مش مجرد سرعة ساعة؛ الفيصل هنا العناصر المدمجة ودور الـChip."
        ]
      },
      "pitfall": "الـMicrocontroller فيه Processor، مش بديل عن وجود Processor. كلمة microprocessor لوحدها ما تضمنش وجود RAM ومؤقت ومداخل على نفس الـChip.",
      "topicId": "embedded"
    },
    {
      "num": 50,
      "title": "نظام بيشتغل من غير ما تلاحظه",
      "nbPages": [
        32,
        33
      ],
      "points": [
        {
          "term": "Sense, process, act",
          "desc": "المدخل من البيئة، المعالجة بسيطة ومحددة، والمخرج فعل أو قراءة. سلوك الوحدة صعب يتشاف مباشرة للمستخدم أو حتى للـProgrammer."
        },
        {
          "term": "Microcontroller & ROM",
          "desc": "النموذج التقليدي في السلايد بيعتمد على Microcontroller وبرنامج ثابت في ROM؛ مش جهاز لتنزيل وتشغيل برامج المستخدم."
        },
        {
          "term": "Constraints",
          "desc": "سعة الـMemory وحجم الـProcessor والوقت واستهلاك البطارية كلهم قيود أساسية. الـNetwork اللاسلكية شائعة في الـSensors بس مش شرط."
        }
      ],
      "notebook": {
        "title": "Deeply embedded systems",
        "lines": [
          {
            "en": "A deeply embedded system is a hidden, single-purpose controller with little or no user interaction and tight resource limits.",
            "ar": "Microcontroller شغله محدّد جدًا وموارده قليلة."
          }
        ]
      },
      "depth": {
        "title": "ص 32–33",
        "paragraphs": [
          "علاقة احتواء: كل نظام من النوع ده مدمج، لكن العكس مش صحيح. الموبايل في تصنيف الفصل مدمج، إنما استخدامه العلني وتعدد تطبيقاته يخلوه مش المثال المقصود هنا. وجود Microcontroller حديث قابل لتحديث البرنامج ما يغيّرش قاعدة تصنيف الدور."
        ]
      },
      "pitfall": "ما تعمّمش ثبات برنامج ROM في نموذج السلايد على كل الأجهزة المدمجة. وفرّق بين عدم وجود واجهة استخدام وعدم وجود أي مدخلات.",
      "topicId": "embedded"
    },
    {
      "num": 51,
      "title": "ليه ARM في أجهزة كتير مختلفة؟",
      "nbPages": [
        33,
        34,
        35
      ],
      "points": [
        {
          "term": "Origins",
          "desc": "البداية Acorn RISC Machine بعد مشروع BBC. اشتغلت ARM1 سنة 1985. شركة VLSI صنعت الـChips، وبعدها Acorn وVLSI وApple شاركوا في تأسيس الشركة باسم Advanced RISC Machines."
        },
        {
          "term": "Processor license",
          "desc": "العميل يدمج تصميم Processor جاهز من ARM في شريحته. نموذج الشركة في الفصل هو التصميم والترخيص مش تصنيع كل منتج نهائي بنفسها."
        },
        {
          "term": "Architecture license",
          "desc": "العميل يصمّم الـProcessor بتاعه بشرط يلتزم بمواصفات ARM. توافق الـISA مش معناه نفس التصميم الداخلي."
        },
        {
          "term": "ARM, Thumb & Thumb-2",
          "desc": "في ARM الكلاسيكية طول الـInstruction بيبقى 32 bits. الـThumb بيستخدم 16 bits لترميز مجموعة منها، وThumb-2 بتدعم 16 و32 bits. ده بيوفّر مساحة للكود وبيساعد مع الـBus الضيقة."
        }
      ],
      "notebook": {
        "title": "ARM · RISC, licensing and Thumb",
        "lines": [
          {
            "en": "ARM is a RISC-based processor architecture widely used in embedded systems for its low power consumption and small chip area.",
            "ar": "الـArchitecture دي مناسبة للـEmbedded Systems عشان استهلاكها للطاقة ومساحتها قليلين."
          }
        ]
      },
      "depth": {
        "title": "ص 33–35",
        "paragraphs": [
          "التصميم الصغير مع أداء مناسب وتكلفة وطاقة قليلين مناسب للمحمول وأجهزة المستهلك. لو السؤال طلب معنى الاختصار تاريخيًا اذكر Acorn ثم Advanced. لو طلب معنى architecture ابدأ بوصف RISC والاستخدام، مش الاسم بس."
        ]
      },
      "pitfall": "وجود Thumb Instruction طولها 16 bits مش معناه إن الـProcessor نفسه 16-bit. ARM اسم عيلة مش Chip واحدة بعرض ثابت.",
      "topicId": "arm"
    },
    {
      "num": 52,
      "title": "اختار A ولا R ولا M من قيد المسألة",
      "nbPages": [
        35,
        36
      ],
      "points": [
        {
          "term": "A · Applications",
          "desc": "موبايل أو تلفزيون ذكي. MMU بتترجم الـVirtual Addresses لـPhysical Addresses وبتدعم paging. النص بيقارن نماذج A القديمة 32 بت مع A50 الداعم لـ64 بت."
        },
        {
          "term": "R · Real time",
          "desc": "الـCortex-R بيركّز على الـLow Latency. أمثلة الكتاب فيها MPU لحماية الـMemory، ومعاها Cache، وغالبًا مش محتاجة MMU."
        },
        {
          "term": "M · Microcontroller",
          "desc": "الـCortex-M بيركّز على استجابة سريعة للـInterrupts واستهلاك طاقة قليل. النماذج اللي في الكتاب بتستخدم Thumb من غير نظام Virtual Memory كامل، والـMPU بتعتمد على الموديل."
        },
        {
          "term": "M0, M0+, M3, M4",
          "desc": "الـM0 للبساطة والتكلفة، والـM0+ بيستهلك طاقة أقل. الـM3 بيوفّر Debug وTrace، والـM4 بيضيف Instructions للـDSP."
        }
      ],
      "notebook": {
        "title": "Cortex-A, Cortex-R and Cortex-M",
        "lines": [
          {
            "en": "Cortex-A: application processors with an MMU.",
            "ar": "Operating System متكامل وVirtual Memory."
          },
          {
            "en": "Cortex-R: low-latency real-time control.",
            "ar": "استجابة سريعة وفي وقت محسوب."
          },
          {
            "en": "Cortex-M: low-power microcontrollers.",
            "ar": "Microcontrollers بتكلفة وطاقة منخفضة."
          }
        ]
      },
      "depth": {
        "title": "ص 35–36",
        "paragraphs": [
          "لو برنامج حاول يقرأ منطقة برنامج تاني من غير سماح، حماية الحدود وظيفة MPU. لو البرنامج استخدم Address افتراضي ومحتاج تترجمه لمكان فعلي، دي MMU. مصطلحات العيلة والموديلات هنا حسب أمثلة إصدار الكتاب، مش حصر لكل المنتجات الحالية."
        ]
      },
      "pitfall": "M في Cortex-M معناها Microcontroller مش Multimedia. وMPU هنا Memory Protection Unit مش Microprocessor.",
      "topicId": "arm"
    },
    {
      "num": 53,
      "title": "فكّ الرسم من جوّه لبرا: Core، Processor، Chip",
      "nbPages": [
        36,
        37,
        38,
        39
      ],
      "points": [
        {
          "term": "Core · Thumb decode, ALU, multiply, divide",
          "desc": "الـControl Logic بتفك الـInstruction وبتوجّه الـALU ودوائر الضرب والقسمة. فصل الـInstruction Path عن الـData Path بيسمح بالوصول للاتنين مع بعض، بعكس المسار المشترك في von Neumann التقليدي."
        },
        {
          "term": "Processor · NVIC, ETM, DAP",
          "desc": "الـNVIC بينظّم الـInterrupts والـPriorities مع Response Latency قليل. الـETM للـTrace، والـDAP للـDebug، عشان تقدر توقّف وتراجع الـRegisters خطوة بخطوة. الـMPU بيحمي مناطق الـMemory."
        },
        {
          "term": "Bus matrix",
          "desc": "الـBus Matrix بتوصل الـCore بواجهات زي ICode للـInstruction Fetch وواجهة SRAM والـPeripherals. ده بيسمح بتنسيق أكتر من عملية."
        },
        {
          "term": "Chip · Flash, SRAM & I/O",
          "desc": "في المثال Flash للبرنامج والثوابت حتى بعد فصل الكهرباء، وSRAM للـData المتغيرة. أضف منافذ متوازية وتسلسلية ومحولات تناظرية."
        }
      ],
      "notebook": {
        "title": "Figure 1.16 · Inside a Cortex-M3 microcontroller",
        "lines": [
          {
            "en": "The Cortex-M3 core has separate instruction and data paths (Harvard style).",
            "ar": "ممكن نعمل Instruction Fetch وData Access في نفس الوقت."
          },
          {
            "en": "The processor adds interrupt, debug and memory interfaces; the chip adds memory and peripherals.",
            "ar": "الـCore جوّه الـProcessor، والـProcessor جزء من الـMicrocontroller."
          }
        ]
      },
      "depth": {
        "title": "ص 36–39",
        "paragraphs": [
          "عشر مناطق في الـChip: الـCore والـMemory، منافذ متوازية، واجهات تسلسلية، واجهات تناظرية، مؤقتات ومحفزات، إدارة الساعة، إدارة الطاقة، وحدة أمان AES، Bus 32 بت، وBus للـPeripherals. الساعة تختار توقيت التشغيل والبدء، والطاقة تنظّم أوضاع الاستهلاك، والمؤقت يولّد أحداث أو يعدّها.",
          "Bus الـPeripherals يسمح لأجزاء تتفاعل من غير تدخل الـProcessor في كل حدث. المثال ده مافيهوش Cache؛ توقيت الوصول المباشر للـInternal Memory متوقع أكتر من انتظار إصابة أو إخفاق Cache. قارن بأعلى مستوى في رسم 1.2: هناك لوحة كاملة، وهنا Chip واحدة."
        ]
      },
      "pitfall": "Harvard هنا وصف لمسارات منفصلة، مش لازم تفهمه إن أي Microcontroller له ذاكرتين مستقلتين بالكامل. وما تخلطش بين Core M3 وChip الـMicrocontroller كلها.",
      "topicId": "arm"
    },
    {
      "num": 54,
      "title": "أستأجر قدرة حوسبة وقت ما أحتاجها",
      "nbPages": [
        39,
        40
      ],
      "points": [
        {
          "term": "On demand & network access",
          "desc": "المستخدم يطلب الخدمة وقت الحاجة من خلال الـNetwork، من غير ترتيب يدوي طويل مع المزوّد."
        },
        {
          "term": "Shared pool",
          "desc": "معالجة وتخزين وNetworks وتطبيقات من مجموعة موارد مشتركة قابلة للتخصيص، مش مشاركة ملفاتك مع كل المستخدمين."
        },
        {
          "term": "Provision and release",
          "desc": "زوّد أو رجّع الموارد بسرعة حسب الحمل. التكلفة غالبًا مرتبطة بالموارد والخدمة المطلوبة بدل شراء البنية كلها مقدمًا."
        },
        {
          "term": "Economies of scale",
          "desc": "خدمة عدد كبير تقدر تقلل تكلفة الوحدة وتوفر إدارة احترافية للـNetwork والأمان."
        }
      ],
      "notebook": {
        "title": "Cloud computing · The NIST idea",
        "lines": [
          {
            "en": "Cloud computing provides on-demand network access to shared, configurable resources that can be rapidly provisioned and released with minimal management effort.",
            "ar": "بتطلب موارد من الـNetwork وترجعها بسرعة من غير شغل إدارة كتير."
          }
        ]
      },
      "depth": {
        "title": "ص 39–40",
        "paragraphs": [
          "للفرد ممكن تكون مساحة ملفات أو تطبيق جاهز، ولشركة ممكن تكون بيئة تشغيل أو خوادم كاملة. المزوّد يتولى إدارة أجزاء حسب الخدمة، لكن العميل يفضل مسؤول عن حاجات زي صلاحيات مستخدميه وإعداداته. مش معنى مزوّد محترف إن التكلفة دايمًا أقل أو مفيش مسؤولية على العميل."
        ]
      },
      "pitfall": "التعريف مش مجرد تخزين على الإنترنت. كلمة shared للموارد، وrapidly provisioned and released للمرونة في استخدامها.",
      "topicId": "cloud"
    },
    {
      "num": 55,
      "title": "الطريق للخدمة ولا مكان الـData؟",
      "nbPages": [
        40
      ],
      "points": [
        {
          "term": "Networking",
          "desc": "ربط عن طريق الإنترنت أو وصلة خاصة بين العميل والمزوّد، بأداء أو اعتمادية مناسبين. الشركات ممكن توصل مركز الـData المحلي بالـCloud."
        },
        {
          "term": "Management",
          "desc": "إدارة الـNetwork وسياسات السماح عند نقاط الاتصال باستخدام أدوات زي جدران الحماية جزء من توفير الوصول."
        },
        {
          "term": "Storage",
          "desc": "الـData وتطبيقات قواعد الـData على خوادم بعيدة. العميل يقدر يزود المساحة من غير شراء وصيانة معدات التخزين بنفسه."
        }
      ],
      "notebook": {
        "title": "Cloud networking vs. cloud storage",
        "lines": [
          {
            "en": "Cloud networking provides the connectivity and network management needed to access cloud services.",
            "ar": "ده الاتصال بالـCloud وإزاي بنديره."
          },
          {
            "en": "Cloud storage provides remotely hosted, scalable data storage and database services.",
            "ar": "دي المساحة اللي بنخزّن عليها وبتزيد على قد احتياجنا."
          }
        ]
      },
      "depth": {
        "title": "ص 40",
        "paragraphs": [
          "لو السعة كفاية لكن رفع ملف بطيء، شراء مساحة إضافية مش حل لمشكلة الطريق. والعكس صحيح: وصلة أسرع مش هتحل امتلاء المساحة. عشان كده بنفصل مورد الـNetwork عن مورد التخزين."
        ]
      },
      "pitfall": "Cloud storage جزء من Cloud computing مش تعريفها بالكامل. Cloud networking مش مجرد اسم تاني لمزود التخزين.",
      "topicId": "cloud"
    },
    {
      "num": 56,
      "title": "مين بيدير كل طبقة؟",
      "nbPages": [
        40,
        41,
        42
      ],
      "points": [
        {
          "term": "Traditional IT",
          "desc": "كل الطبقات على العميل. أعلى تحكم ومسؤولية شراء وتجهيز وتشغيل في مقارنة الشكل."
        },
        {
          "term": "IaaS · Infrastructure as a Service",
          "desc": "موارد معالجة وتخزين وNetworks وآلات افتراضية. تقدر تنشر برمجياتك وتختار أو تدير Operating System حسب الخدمة. مثال الكتاب Amazon EC2."
        },
        {
          "term": "PaaS · Platform as a Service",
          "desc": "المزوّد بيجهز بيئة التشغيل وأدوات التطوير والخدمات. دورك الأساسي بناء التطبيق ونشره. مثال Google App Engine."
        },
        {
          "term": "SaaS · Software as a Service",
          "desc": "المزوّد بيشغّل التطبيق نفسه. إنت بتنتفع بيه وبتضبط الإعدادات المتاحة، زي خدمة بريد جاهزة."
        }
      ],
      "notebook": {
        "title": "Figure 1.17 · Traditional IT, IaaS, PaaS and SaaS",
        "lines": [
          {
            "en": "IaaS: Rent infrastructure and deploy your own software.",
            "ar": "استأجر موارد وشغّل عليها اللي تختاره."
          },
          {
            "en": "PaaS: Deploy your application on a managed platform.",
            "ar": "ارفع الكود على منصة جاهزة."
          },
          {
            "en": "SaaS: Use the provider’s finished application.",
            "ar": "استخدم البرنامج نفسه."
          }
        ]
      },
      "depth": {
        "title": "ص 40–42",
        "paragraphs": [
          "CSP معناه Cloud Service Provider. كل ما تتحرك من التقليدي ناحية SaaS يزيد عادةً عدد الطبقات اللي بيديرها المزوّد: التعقيد والتكلفة الأولية أقل والتوسع أسهل، وفي المقابل حرية التخصيص أقل. الشكل بيبسّط حدود الإدارة؛ التفاصيل الفعلية خصوصًا Operating System بتعتمد على الخدمة المتعاقد عليها."
        ]
      },
      "pitfall": "لو طالب بيكتب كود على منصة فهو عميل PaaS، ولو طالب تاني بيستخدم التطبيق النهائي فهو مستخدم SaaS. حدّد أنت بتبص من وجهة نظر مين.",
      "topicId": "cloud"
    },
    {
      "num": 57,
      "title": "مراجعة الفصل الأول",
      "nbPages": [
        42,
        43,
        44
      ],
      "points": [
        {
          "term": "1.1–1.2 · Concepts",
          "desc": "لو السؤال طلب functions ما تجاوبش بأسماء أجزاء. ولو طلب مكوّنات راجع هل هو محدّد computer ولا processor."
        },
        {
          "term": "1.3–1.4 · Evolution",
          "desc": "ميّز Register عن Memory، واتتبع نصّي كلمة IAS، واربط الأجيال بنوع المكوّن. في Intel افصل بين التردد وعرض الـData والـAddresses والأداء."
        },
        {
          "term": "1.5–1.7 · Applications",
          "desc": "ميّز نوع الـEmbedded System والـProcessor ودور ARM والطرف المسؤول عن الخدمة في الـCloud."
        },
        {
          "term": "1.8 · Review & problems",
          "desc": "في صفحة 42 قائمة المصطلحات وتسعة أسئلة مراجعة. الصفحتين 43 و44 فيهم عشر مسائل بتختبر التطبيق، بينها حالات تصنيف الـEmbedded System."
        }
      ],
      "notebook": {
        "title": "Chapter 1 · Key terms, review questions and problems",
        "lines": [
          {
            "en": "Architecture states what the programmer sees; organization explains how it is implemented.",
            "ar": "ابدأ بالمواصفات ثم التنفيذ."
          },
          {
            "en": "Structure links components; function describes their operations.",
            "ar": "اذكر العلاقة ثم الدور."
          },
          {
            "en": "Connect each design choice to a constraint: speed, cost, power, timing or scalability.",
            "ar": "اربط الاختيار بالسبب."
          }
        ]
      },
      "depth": {
        "title": "ص 42–44",
        "paragraphs": [
          "المراجعة تبدأ بمصطلحات الفصل ثم الأسئلة النظرية والمسائل التطبيقية."
        ]
      },
      "pitfall": "سؤال 1.7 في الشيت عن Embedded systems، وفي مراجعة الكتاب عن Moore’s law. راجع اسم المصدر قبل رقم السؤال.",
      "topicId": "recap"
    }
  ],
  "figureAtlas": {
    "src": "../../materials/arch/COA_Chapter_Figures.webp",
    "width": 3072,
    "height": 5487
  },
  "figures": {
    "1.1": {
      "number": "1.1",
      "title": "Computer, CPU and control unit",
      "captionAr": "الكمبيوتر، وبعده جوّه الـCPU، وبعده جوّه الـControl Unit. كل تكبير بيغيّر مستوى التفاصيل.",
      "kind": "Slides",
      "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=7",
      "rect": [
        0,
        0,
        837,
        900
      ]
    },
    "1.6": {
      "number": "1.6",
      "title": "IAS structure",
      "captionAr": "اتبع الـAddresses من الـMAR، وميّزهم عن الـWord اللي الـMBR بينقلها.",
      "kind": "Book",
      "source": "../../materials/arch/Arch_Ch01_Book.pdf#page=12",
      "rect": [
        1024,
        0,
        609,
        900
      ]
    },
    "1.8": {
      "number": "1.8",
      "title": "Partial flowchart of IAS operation",
      "captionAr": "ابدأ من سؤال الـIBR: لو النصف اليمين محفوظ، مش محتاجين Fetch تاني لنفس كلمة الأوامر.",
      "kind": "Slides",
      "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=20",
      "rect": [
        2048,
        0,
        1010,
        868
      ]
    }
  },
  "chapterId": "1",
  "videoCoverage": {
    "note": "الناشر بيسمّيهم Part 1 وPart 2 من مقدمته، من غير تفصيل زمني موثّق. مش دليل إن IAS وARM وCloud في طبعة المقرر اتغطّوا كلهم؛ كمّلهم من الشرح والسلايدات.",
    "videos": [
      {
        "title": "شرح الفصل الأول بالعربي · الجزء الأول",
        "originalTitle": "COA |Chapter 01 Part 01 بالعربي",
        "scopeLabel": "Chapter 1 introduction · Part 1",
        "author": "ElhosseiniAcademy",
        "language": "عربي",
        "duration": "",
        "url": "https://www.youtube.com/watch?v=_Z4BcXL1n7Y"
      },
      {
        "title": "شرح الفصل الأول بالعربي · الجزء الثاني",
        "originalTitle": "COA |Chapter 01 Part 02 بالعربي",
        "scopeLabel": "Chapter 1 introduction · Part 2",
        "author": "ElhosseiniAcademy",
        "language": "عربي",
        "duration": "",
        "url": "https://www.youtube.com/watch?v=m_pX0JqZHgk"
      }
    ]
  },
  "subtitleAr": "المفاهيم الأساسية وتطوّر الكمبيوتر",
  "scope": "Sections 1.1–1.8 · full chapter",
  "scopeNote": "الفصل الأول كامل من 1.1 لحد 1.8. الشيت فيه عشر أسئلة. مفيش قسم مسائل كتاب مضاف هنا.",
  "overview": {
    "title": "What does a program see, and what implements it?",
    "arTitle": "البرنامج شايف إيه والجهاز بينفّذه إزاي؟",
    "paragraphs": [
      "هنا بنوصف نفس الكمبيوتر من مستويين. مرة نسأل إيه اللي البرنامج يقدر يعتمد عليه، ومرة نسأل إيه الوحدات اللي بتنفّذ الشغل. وبعدها هنستخدم نفس الفكرة عشان نقرا تركيب IAS ونفهم تطوّر المعالجات.",
      "في آخر الفصل الاختلاف هيبقى في استخدام الجهاز: منتج مدمج، فئات ARM، أو خدمة سحابية. في كل جزء اربط الاسم باللي هو بيعمله، وبعدها جرّب تكتب الإجابة بالإنجليزي."
    ],
    "english": "Distinguish the programmer-visible architecture from the organization that implements it; follow that distinction through processor structure, evolution and applications.",
    "route": [
      [
        "1.1",
        "Architecture vs. Organization",
        "المعمارية وطريقة تنفيذها",
        "design",
        "ممكن اتنين CPUs يشغّلوا نفس الـMachine Code بسرعات مختلفة. طالما الـArchitecture اللي الكود بيعتمد عليها واحدة، مش لازم الـOrganization يبقى هو كمان واحد."
      ],
      [
        "1.2",
        "Structure and Function",
        "تركيب الجهاز ووظائفه",
        "jobs",
        "حتى لو النتيجة بتطلع على طول، لازم الكمبيوتر يحتفظ بالقيم اللي بيشتغل عليها ولو لوقت قصير. عشان كده مش لازم تلاقي ملف اتحفظ عشان تقول حصل Data Storage."
      ],
      [
        "1.2",
        "Computer and CPU Components",
        "مكوّنات الكمبيوتر والمعالج",
        "inside",
        "اربط المستويين: الـMain Memory بتحتفظ بالـProgram، والـSystem Interconnection بيوصّل الـInstruction للـCPU. جوّه الـCPU، الـRegisters بتمسك القيم والـContr"
      ],
      [
        "1.3",
        "Stored Program and IAS",
        "البرنامج المتخزّن وجهاز IAS",
        "execution",
        "وجود الـInstruction اليمين في IBR بيوفّر علينا نقرا نفس الـWord من الـMemory تاني. بس لو محتاجين نجيب Operand، لسه هنحتاج نقرأه من الـMemory."
      ],
      [
        "1.3",
        "Generations and Moore’s Law",
        "أجيال الكمبيوتر وقانون مور",
        "evolution",
        "لما عدد الوصلات بين الـChips يقل، أماكن الأعطال المحتملة بتقل. ولما المسارات تقصر، الإشارة بتوصل أسرع. دي فوايد ممكن تحصل مع زيادة الـIntegration، لكن مش د"
      ],
      [
        "1.4",
        "Intel x86 Evolution",
        "تطوّر معالجات إنتل",
        "speed",
        "الـClock Rate بيقول الساعة بتعمل كام Cycle في الثانية. الـExecution Time بيتأثر كمان بعدد الـInstructions ومتوسط الـCycles لكل Instruction، اللي هو CPI. عش"
      ],
      [
        "1.5",
        "Embedded Systems and IoT",
        "الأنظمة المدمجة وإنترنت الأشياء",
        "embedded",
        "الـMicroprocessor بيجمع الـCPU على Chip واحدة. الـMicrocontroller بيضيف الـMemory والـI/O على نفس الـChip. الفرق ده هيساعدنا نختار فئة الـProcessor المناسب"
      ],
      [
        "1.6",
        "ARM Architecture",
        "معمارية آرم وفئاتها",
        "arm",
        "الـMMU بترجم الـVirtual Address لـPhysical Address.\nالـMPU بتحدّد مين مسموح له يوصل لكل منطقة في الـMemory. الـTranslation حاجة والـProtection حاجة تانية."
      ],
      [
        "1.7",
        "Cloud Computing",
        "الحوسبة السحابية",
        "cloud",
        "الفرق بين التلاتة هو مين بيدير كل طبقة. كل ما الـProvider يستلم طبقات أكتر، الإدارة اللي عليك بتقلّ، بس حرية الـCustomization بتقلّ معاها في العادة."
      ]
    ]
  }
};
