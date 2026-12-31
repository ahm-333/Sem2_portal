/* CS221 · Chapter 3 · §§3.1–3.4. The numeric lecture ID is stable routing metadata. */
window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['2'] = {
  "id": "2",
  "chapterId": "3",
  "courseId": "computer-architecture",
  "title": "Chapter 3 · Computer Function and Interconnection",
  "subtitle": "Computer Function and Interconnection",
  "scope": "Chapter 3 · Sections 3.1–3.4 only",
  "scopeNote": "من 3.1 لحد آخر 3.4 بس، يعني السلايدات لحد سلايد 28. الـPoint-to-Point وQPI وPCIe مش معانا. الشيت عليه 11 سؤال، منهم مسألتين.",
  "pdfPath": "materials/arch/Arch_Ch03_Slides.pdf",
  "bookPath": "materials/arch/Arch_Ch03_Book.pdf",
  "bookOffset": 79,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "components",
      "section": "3.1",
      "title": "Computer Components and Stored Programs",
      "enTitle": "Computer Components and Stored Programs",
      "intro": "عندك رقمين، مرة عايز تجمعهم ومرة عايز تطرحهم. أول حل إنك تبني دايرة مخصوصة لكل عملية، وكل ما تحتاج حاجة جديدة تغيّر التوصيلات. ده اسمه **Hardwired Program**.\nالحل التاني إنك تعمل جهاز عام بيعرف يجمع ويطرح، وتبعتله كود يقوله يعمل إيه. عايز عملية تانية؟ غيّر الكود، والجهاز زي ما هو. ده الـSoftware، وعليه اتبنى تصميم **von Neumann**.",
      "bridge": "",
      "subheading": "Fixed wiring or stored instructions?",
      "idea": "جوّه الـCPU فيه جزء بيقرا الكود ويفهمه، وبعدها يطلّع Control Signals تشغّل الوحدة المطلوبة. يعني الكود طلب، والـCPU بيترجمه لإشارات. والأوامر والـData بيدخلوا من الـI/O ويتخزّنوا في الـMemory.",
      "termTitle": "The von Neumann model and the hardware alternative",
      "terms": [
        {
          "term": "Shared read-write memory",
          "ar": "الأوامر والـData متخزّنين في نفس الـMemory، ونقدر نقرا منها ونكتب فيها. وده اللي بيخلّي تغيير البرنامج سهل زي تغيير أي قيمة.",
          "en": "Data and instructions are stored in a single read-write memory.",
          "keys": [
            "single read-write memory"
          ],
          "titleAr": "Memory واحدة للاتنين"
        },
        {
          "term": "Addressable locations",
          "ar": "عشان توصل لأي حاجة بتستخدم عنوان المكان. والـMemory نفسها مش بيفرق معاها المكان ده فيه أمر ولا رقم.",
          "en": "The contents of memory are addressable by location, without regard to the type of data contained there.",
          "keys": [
            "by location"
          ],
          "titleAr": "كل مكان بعنوانه"
        },
        {
          "term": "Sequential execution",
          "ar": "الـCPU بينفّذ الأوامر بالترتيب، واحد بعد التاني. والترتيب مش بيتغيّر إلا لو فيه أمر زي Jump قال روح لمكان تاني.",
          "en": "Execution occurs sequentially from one instruction to the next, unless explicitly modified.",
          "keys": [
            "unless"
          ],
          "titleAr": "أمر ورا أمر"
        },
        {
          "term": "Hardwired program vs. software",
          "ar": "الاتنين في الآخر بيعملوا حساب على Data. الفرق في اللي بيحدد ترتيب الحساب: أسلاك ولا كود.",
          "en": "A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware.",
          "keys": [
            "circuit interconnections"
          ],
          "titleAr": "البرنامج في التوصيلات ولا في الكود",
          "rows": [
            [
              "Hardwired program",
              "البرنامج هو التوصيل",
              "الدواير نفسها متوصّلة بترتيب معين عشان تعمل حساب واحد. عايز حساب تاني؟ لازم تعيد التوصيل.",
              "The program is fixed in the way the hardware logic components are connected. A new program needs rewiring."
            ],
            [
              "Software",
              "البرنامج هو الكود",
              "نفس الـHardware بيعمل حاجات مختلفة حسب الكود اللي داخله. بتغيّر الكود بس.",
              "A sequence of instruction codes. General-purpose hardware interprets each code and generates the control signals."
            ]
          ]
        }
      ],
      "takeaway": "لو طلب three key concepts اكتب التلاتة. ولو جه اختيار وطلب المبدأ المميّز، دوّر على اللي فيه Memory واحدة للأوامر والـData.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            1,
            2,
            3,
            4,
            5
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-1",
        "c3-dr-2",
        "c3-mid-3",
        "c3-past-f21-37",
        "c3-pr-1"
      ],
      "memory": [
        {
          "label": "von Neumann",
          "how": "مكان واحد، وعنوان، وترتيب. تلات كلمات بيفكّروك بالتلات أفكار.",
          "cues": [
            "Shared memory",
            "Location",
            "Sequence"
          ],
          "answer": "Data and instructions share read-write memory; locations are addressed regardless of content; instructions execute sequentially unless the sequence is changed.",
          "titleAr": "نموذج فون نيومان"
        },
        {
          "label": "Hardwired program",
          "how": "الترتيب محفور في الأسلاك، فالتغيير معناه توصيل جديد.",
          "cues": [
            "Sequence",
            "Logic",
            "Interconnections"
          ],
          "answer": "A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware.",
          "titleAr": "برنامج بتوصيلات ثابتة"
        }
      ],
      "examTip": "التلاتة هم: Memory واحدة، وعنوان لكل مكان، وتنفيذ بالترتيب.",
      "examFocus": "الميد جابها اختيار، والشيت عايز التلات أفكار مكتوبة. اقرا الأول: عايز فكرة ولا التلاتة؟",
      "walk": {
        "ref": "c3-mid-3",
        "cue": "defining principle",
        "reason": "طلب مبدأ واحد، فاختار الجملة اللي بتجمع الأوامر والـData في نفس الـRead-write Memory.",
        "contrast": "If asked for all three concepts?",
        "tip": "لو طلب التلاتة، زوّد العنوان والترتيب.",
        "contrastResult": "Shared memory; address by location; sequential execution unless changed."
      },
      "titleAr": "أجزاء الكمبيوتر والبرنامج المتخزّن",
      "openingQuestion": "إزاي نفس الجهاز يشغّل برامج مختلفة؟",
      "subheadingAr": "الكود بيتحوّل لشغل إزاي؟",
      "termTitleAr": "فكرة فون نيومان والفرق عن التوصيل الثابت",
      "leadFigure": "3.1",
      "pastRefs": [
        "mid-2026-q3"
      ],
      "groups": [
        {
          "title": "The Three von Neumann Concepts",
          "titleAr": "التلات أفكار",
          "asks": [
            "c3-dr-1"
          ],
          "hint": "تلات نقط، كل نقطة في سطر: التخزين، والعنوان، والترتيب.",
          "terms": [
            "Shared read-write memory",
            "Addressable locations",
            "Sequential execution"
          ]
        },
        {
          "title": "Programming in Hardware",
          "titleAr": "البرنامج الثابت في التوصيلات",
          "asks": [
            "c3-dr-2"
          ],
          "hint": "سطرين: يعني إيه، وتغييره محتاج إيه.",
          "terms": [
            "Hardwired program vs. software"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q3",
          "why": "stored together وsingle read-write memory هم علامة فون نيومان. الاختيار A ده الـHardwired، والاختيار C بيفصل الـMemory، وده عكس الفكرة."
        }
      ]
    },
    {
      "id": "registers",
      "section": "3.1",
      "title": "CPU Registers and I/O Buffers",
      "enTitle": "CPU Registers and I/O Buffers",
      "intro": "فيه ست Registers مطلوبين منك. متحفظهمش ست أسامي منفصلة، هم تلات أزواج، وكل زوج فيه واحد للعنوان وواحد للمحتوى.\nزوج للأوامر: الـ**PC** عنوان الأمر الجاي، والـ**IR** الأمر اللي شغّالين عليه. وزوج للـMemory: الـ**MAR** العنوان، والـ**MBR** المحتوى. وزوج للـI/O بنفس الفكرة.",
      "bridge": "عرفنا إن كل مكان في الـMemory ليه عنوان. هنا هنشوف مين جوّه الـCPU بيمسك العنوان، ومين بيمسك المحتوى.",
      "subheading": "A memory access has two sides",
      "idea": "حرف الـA في MAR وI/O AR معناه Address، يعني عنوان. وحرف الـB في MBR وI/O BR معناه Buffer، يعني بيشيل Data. بعد كده شوف السؤال بيتكلم عن الـMemory ولا عن I/O، وهتوصل للإجابة على طول.",
      "termTitle": "Six registers, three pairs",
      "terms": [
        {
          "term": "PC — Program Counter",
          "ar": "فيه عنوان الأمر اللي هنجيبه بعد كده. أول ما الأمر يتجاب، الـPC بيزيد لوحده ويشاور على اللي بعده.",
          "en": "Holds the address of the next instruction to be fetched.",
          "keys": [
            "next instruction"
          ],
          "titleAr": "عنوان الأمر الجاي"
        },
        {
          "term": "IR — Instruction Register",
          "ar": "فيه الأمر نفسه اللي الـCPU بيفهمه وينفّذه دلوقتي. يعني محتوى، مش عنوان.",
          "en": "Holds the instruction currently being decoded or executed.",
          "keys": [
            "instruction currently being decoded or executed"
          ],
          "titleAr": "الأمر اللي شغّالين عليه"
        },
        {
          "term": "MAR — Memory Address Register",
          "ar": "قبل أي قراية أو كتابة، الـCPU بيحط عنوان المكان هنا. ممكن يبقى عنوان أمر، وممكن يبقى عنوان Data.",
          "en": "Specifies the address in memory for the next read or write.",
          "keys": [
            "address"
          ],
          "titleAr": "العنوان اللي هنروحله"
        },
        {
          "term": "MBR — Memory Buffer Register",
          "ar": "في القراية بيستقبل اللي رجع من الـMemory. وفي الكتابة بيشيل القيمة اللي رايحة تتكتب.",
          "en": "Contains the data to be written into memory, or receives the data read from memory.",
          "keys": [
            "data"
          ],
          "titleAr": "المحتوى اللي بيتنقل"
        },
        {
          "term": "I/O AR — I/O Address Register",
          "ar": "نفس فكرة الـMAR، بس بدل مكان في الـMemory بيحدد الجهاز أو الـPort اللي هنتعامل معاه.",
          "en": "Specifies a particular I/O device.",
          "keys": [
            "I/O device"
          ],
          "titleAr": "رقم الجهاز"
        },
        {
          "term": "I/O BR — I/O Buffer Register",
          "ar": "نفس فكرة الـMBR، بس مع الأجهزة. بيشيل الـData اللي رايحة للجهاز أو جاية منه لحد ما الطرف التاني يبقى جاهز.",
          "en": "Used for the exchange of data between an I/O module and the CPU.",
          "keys": [
            "exchange of data"
          ],
          "titleAr": "الـData بتاعة الجهاز"
        }
      ],
      "takeaway": "كلمة next لوحدها مش كفاية. next instruction يعني PC، وnext memory read or write يعني MAR.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            6,
            7
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-3",
        "c3-mid-4",
        "c3-past-m24-6",
        "c3-past-f21-34",
        "c3-pr-2"
      ],
      "memory": [
        {
          "label": "PC vs. IR",
          "how": "هجيب منين؟ PC. ماسك إيه دلوقتي؟ IR.",
          "cues": [
            "Next address",
            "Current instruction"
          ],
          "answer": "PC: next instruction address. IR: current instruction.",
          "titleAr": "عنوان الجاي والأمر الحالي"
        },
        {
          "label": "MAR vs. MBR",
          "how": "الـA يعني Address، والـB يعني Buffer.",
          "cues": [
            "Address",
            "Transferred word"
          ],
          "answer": "MAR: address of the memory access. MBR: data read or data to write.",
          "titleAr": "العنوان ومحتوى الذاكرة"
        },
        {
          "label": "I/O AR vs. BR",
          "how": "نفس الفرق بالظبط، بس مع الجهاز بدل الـMemory.",
          "cues": [
            "Port",
            "Payload"
          ],
          "answer": "I/O AR selects the port. I/O BR holds the transferred data.",
          "titleAr": "المنفذ والبيانات اللي اتنقلت"
        }
      ],
      "examTip": "عنوان ولا محتوى؟ وبعدها: أمر ولا Memory ولا I/O؟",
      "examFocus": "كمّل الجملة للآخر. address of the next instruction غير address of the next read or write.",
      "walk": {
        "ref": "c3-mid-4",
        "cue": "next instruction",
        "reason": "قال next instruction، فالإجابة PC. لو كان عايز الـWord نفسها كانت هتبقى حاجة تانية.",
        "contrast": "What holds the contents just read from memory?",
        "tip": "هنا بقى بيسأل عن المحتوى اللي اتقرا، فالإجابة MBR.",
        "contrastResult": "Memory Buffer Register (MBR)."
      },
      "titleAr": "الـRegisters وشغل كل واحد",
      "openingQuestion": "مين بيشيل العنوان، ومين بيشيل الحاجة نفسها؟",
      "subheadingAr": "إزاي تعرف الإجابة من حروف الاسم؟",
      "termTitleAr": "ست أماكن تخزين: افهمهم تلات أزواج",
      "detailRun": {
        "title": "Example: one LOAD, two addresses",
        "arTitle": "مثال بالأرقام",
        "sourceSlide": 7,
        "steps": [
          {
            "heading": "Fetch from 300H",
            "arHeading": "نجيب الأمر",
            "body": "الـPC فيه 300، فالعنوان ده يروح للـMAR. الـMemory ترجّع `1940` في الـMBR، وبعدها يتحط في الـIR. والـPC يبقى 301.",
            "en": "MAR receives 300. MBR receives 1940, which goes to the IR. The PC becomes 301."
          },
          {
            "heading": "Read from 940H",
            "arHeading": "نجيب القيمة",
            "body": "الأمر `1940` معناه: أول رقم 1 يعني LOAD، والباقي 940 هو العنوان. المرة دي الـMAR ياخد 940، والـMBR يرجع فيه `0003`، وتتحط في الـAC.",
            "en": "MAR now receives 940. MBR receives 0003, which goes to the AC."
          },
          {
            "heading": "After the instruction",
            "arHeading": "كل واحد شايل إيه دلوقتي؟",
            "body": "الـIR لسه فيه الأمر `1940`. والـAC فيه القيمة `0003`. والـPC فيه 301، وهو عنوان الأمر الجاي.",
            "en": "IR = 1940, AC = 0003, PC = 301."
          }
        ],
        "english": "PC supplies the next fetch address. MAR selects a location for a memory access. MBR carries the word; IR keeps the current instruction.",
        "figure": null
      },
      "leadFigure": "3.2",
      "pastRefs": [
        "mid-2026-q4"
      ],
      "groups": [
        {
          "title": "Six Registers in Three Pairs",
          "titleAr": "تلات أزواج",
          "asks": [
            "c3-dr-3"
          ],
          "hint": "ست نقط، وكل واحدة سطر. اكتبهم أزواج زي ما هم هنا عشان متنساش حد.",
          "terms": [
            "PC — Program Counter",
            "IR — Instruction Register",
            "MAR — Memory Address Register",
            "MBR — Memory Buffer Register",
            "I/O AR — I/O Address Register",
            "I/O BR — I/O Buffer Register"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q4",
          "why": "طلب address، فاستبعد الـIR والـMBR لأنهم بيشيلوا محتوى. وقال next instruction، يبقى PC."
        }
      ]
    },
    {
      "id": "cycle",
      "section": "3.2",
      "title": "Fetch and Execute",
      "enTitle": "Fetch and Execute",
      "intro": "الـCPU طول الوقت بيعمل حاجتين ورا بعض: يجيب أمر، وينفّذه. الأولى اسمها **Fetch** والتانية اسمها **Execute**. ولما يخلّص يرجع يجيب اللي بعده. ده كله اسمه Instruction Cycle.\nالـFetch شكله واحد دايمًا: عنوان الأمر في الـPC، نقراه من الـMemory ونحطه في الـIR، والـPC يزيد. لكن الـExecute بيختلف من أمر للتاني، لأن الأمر هو اللي بيقول نعمل إيه.",
      "bridge": "عرفنا الـRegisters وشغل كل واحد. هنا هنشغّلهم مع بعض على دورة كاملة.",
      "subheading": "Follow the PC, then the opcode",
      "idea": "في جهاز المثال بتاع الكتاب، الأمر 16 bits. أول 4 هم الـ**Opcode**، يعني العملية. والـ12 الباقيين هم العنوان. ولما نكتبه Hex بيبقى أربع أرقام: أول رقم هو العملية، والتلاتة اللي بعده هم العنوان. خد مثلًا `1940`: العملية 1، والعنوان 940.",
      "termTitle": "The cycle and its possible outcomes",
      "terms": [
        {
          "term": "Fetch",
          "ar": "الـCPU يقرا الأمر من المكان اللي الـPC بيشاور عليه، ويحطه في الـIR. وبعدها الـPC يزيد عشان يشاور على الأمر اللي بعده.",
          "en": "Read the next instruction from the address in the PC into the IR, then increment the PC.",
          "keys": [
            "into the IR"
          ],
          "titleAr": "نجيب الأمر"
        },
        {
          "term": "Execute",
          "ar": "الـCPU يفهم الـOpcode ويعمل المطلوب. ممكن ينقل Data، أو يحسب، أو يغيّر ترتيب التنفيذ.",
          "en": "Interpret the opcode and perform the required action.",
          "keys": [
            "Interpret the opcode"
          ],
          "titleAr": "ننفّذه"
        },
        {
          "term": "Control transfer",
          "ar": "لو الأمر اللي عند 149 قال روح لـ182، الـPC بيبقى 182. فالأمر الجاي ييجي من هناك، مش من 150.",
          "en": "A branch changes the PC, so the next instruction is fetched from a new address.",
          "keys": [
            "changes the PC"
          ],
          "titleAr": "لما الأمر يقول روح لمكان تاني"
        },
        {
          "term": "Repeat or halt",
          "ar": "بعد كل أمر بنرجع للـFetch. والدورة بتقف بس لو الجهاز اتقفل، أو حصل عطل كبير، أو جه أمر HALT.",
          "en": "The cycle repeats until the machine is turned off, an unrecoverable error occurs, or a halt instruction is executed.",
          "keys": [
            "halt instruction"
          ],
          "titleAr": "نكمّل ولا نقف"
        }
      ],
      "takeaway": "الـFetch واحد لكل الأوامر. الـExecute هو اللي بيختلف حسب الـOpcode.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            8,
            9,
            10
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-4",
        "c3-mid-12",
        "c3-past-m24-5",
        "c3-pr-3",
        "c3-dr-8"
      ],
      "memory": [
        {
          "label": "Basic cycle",
          "how": "هات، ونفّذ، وارجع هات اللي بعده.",
          "cues": [
            "Fetch",
            "Execute",
            "Repeat"
          ],
          "answer": "Fetch the next instruction, execute it and repeat unless halted.",
          "titleAr": "الدورة الأساسية"
        },
        {
          "label": "Action classes",
          "how": "نقل مع الـMemory، ونقل مع I/O، وحساب، وتغيير ترتيب.",
          "cues": [
            "Memory",
            "I/O",
            "Processing",
            "Control"
          ],
          "answer": "Execution may involve processor–memory transfer, processor–I/O transfer, data processing, or control.",
          "titleAr": "أنواع شغل المعالج"
        }
      ],
      "examTip": "basic cycle يعني خطوتين بس. متكتبش السبع خطوات هنا.",
      "examFocus": "لو قال Briefly describe اكتب الخطوتين. ولو قال data flow اكتب حركة الـRegisters كمان، ودي في Chapter 14.",
      "walk": {
        "ref": "c3-dr-4",
        "cue": "basic instruction cycle",
        "reason": "اكتب فعل لكل خطوة: Fetch بيجيب الأمر، وExecute بينفّذه.",
        "contrast": "What if the question asks for fetch data flow?",
        "tip": "الـdata flow معناها مين راح فين: PC للـMAR، والـMemory للـMBR، وبعدها للـIR.",
        "contrastResult": "PC → MAR; memory → MBR → IR; advance the PC."
      },
      "titleAr": "نجيب الأمر وننفّذه",
      "openingQuestion": "الـCPU بيعمل إيه من أول ما يشتغل لحد ما يقف؟",
      "subheadingAr": "الأمر نفسه شكله إيه؟",
      "termTitleAr": "مرحلتين، بس النتيجة مش دايمًا حساب",
      "detailRun": {
        "title": "Four kinds of action during execute",
        "arTitle": "الـExecute ممكن يعمل إيه؟",
        "sourceSlide": 10,
        "steps": [
          {
            "heading": "Processor–memory",
            "arHeading": "نقل مع الـMemory",
            "body": "زي LOAD اللي بيجيب قيمة من الـMemory، وSTORE اللي بيكتب قيمة فيها.",
            "en": "Data is transferred from processor to memory or from memory to processor."
          },
          {
            "heading": "Processor–I/O",
            "arHeading": "نقل مع جهاز",
            "body": "زي إن الـCPU يقرا حرف من الكيبورد أو يبعت حرف للشاشة.",
            "en": "Data is transferred between the processor and an I/O module."
          },
          {
            "heading": "Data processing",
            "arHeading": "حساب",
            "body": "زي ADD وAND. والأمر الواحد ممكن يجمع نوعين: ADD بيجيب قيمة من الـMemory وبعدها يجمعها.",
            "en": "The processor performs an arithmetic or logic operation on data."
          },
          {
            "heading": "Control",
            "arHeading": "تغيير الترتيب",
            "body": "زي Jump. بيغيّر الـPC عشان الأمر الجاي ييجي من مكان تاني.",
            "en": "An instruction may specify that the sequence of execution be altered."
          }
        ],
        "english": "Fetch obtains the instruction; execution performs the operation it specifies. An instruction can involve more than one category of action.",
        "figure": null
      },
      "leadFigure": "3.3",
      "pastRefs": [],
      "groups": [
        {
          "title": "The Basic Instruction Cycle",
          "titleAr": "خطوتين بيتكرروا",
          "asks": [
            "c3-dr-4"
          ],
          "hint": "Fetch وExecute، وبعدهم جملة إن الدورة بتتكرر لحد ما البرنامج يقف.",
          "terms": [
            "Fetch",
            "Execute"
          ]
        },
        {
          "title": "What Happens Next",
          "titleAr": "بعد ما الأمر يخلص",
          "terms": [
            "Control transfer",
            "Repeat or halt"
          ]
        }
      ]
    },
    {
      "id": "states",
      "section": "3.2",
      "title": "Instruction Cycle States",
      "enTitle": "Instruction Cycle States",
      "intro": "بدل خطوتين بقوا سبعة، وكل خطوة ليها اسم في الرسمة. وعشان تحفظهم قسّمهم جزئين.\n**تلاتة للأمر**: نحسب عنوانه، ونجيبه، ونفهمه. و**أربعة للقيم**: نحسب عنوان القيمة، ونجيبها، ونعمل العملية، ونكتب الناتج.",
      "bridge": "دي مش دورة جديدة. دي نفس الـFetch والـExecute، بس مفتوحين من جوّه.",
      "subheading": "Separate the instruction path from the operand path",
      "idea": "لو الأمر محتاج قيمتين، بنعيد خطوة جلب القيمة مرتين. ولو عنده أكتر من ناتج، بنعيد خطوة الكتابة. وحساب العنوان مرسوم مرتين: مرة لمكان القيمة اللي هنقراها، ومرة لمكان الناتج اللي هنكتبه.",
      "termTitle": "Read the seven state names",
      "terms": [
        {
          "term": "Instruction address calculation (IAC)",
          "ar": "غالبًا بنزوّد رقم ثابت على عنوان الأمر اللي فات. لو الأمر Word واحدة بنزوّد 1. ولو العنونة بالـByte والأمر 16 bits بنزوّد 2.",
          "en": "Determine the address of the next instruction to be executed.",
          "keys": [
            "address"
          ],
          "titleAr": "نحسب عنوان الأمر الجاي"
        },
        {
          "term": "Instruction fetch (IF)",
          "ar": "نقرا الأمر من مكانه في الـMemory وندخّله الـCPU. لسه مفهمناش هو عايز إيه.",
          "en": "Read the instruction from its memory location into the processor.",
          "keys": [
            "instruction"
          ],
          "titleAr": "نجيب الأمر"
        },
        {
          "term": "Instruction operation decoding (IOD)",
          "ar": "نبص على الـOpcode عشان نعرف حاجتين: العملية إيه، ومحتاجة أنهي قيم.",
          "en": "Analyze the instruction to determine the operation to be performed and the operands to be used.",
          "keys": [
            "operation to be performed"
          ],
          "titleAr": "نفهم الأمر"
        },
        {
          "term": "Operand address calculation (OAC)",
          "ar": "لو القيمة في الـMemory أو في جهاز I/O، بنعرف مكانها الأول. هنا بنطلّع عنوان بس، ولسه مجبناش القيمة.",
          "en": "If the operation refers to an operand in memory or I/O, determine the address of the operand.",
          "keys": [
            "address"
          ],
          "titleAr": "نحسب عنوان القيمة"
        },
        {
          "term": "Operand fetch (OF)",
          "ar": "نروح للعنوان اللي حسبناه ونقرا القيمة اللي فيه. لو فيه أكتر من قيمة بنكرر الخطوة.",
          "en": "Fetch the operand from memory or read it in from I/O.",
          "keys": [
            "operand"
          ],
          "titleAr": "نجيب القيمة"
        },
        {
          "term": "Data operation (DO)",
          "ar": "هنا الشغل نفسه بيحصل: جمع، أو طرح، أو أي عملية الأمر طالبها.",
          "en": "Perform the operation indicated in the instruction.",
          "keys": [
            "Perform"
          ],
          "titleAr": "نعمل العملية"
        },
        {
          "term": "Operand store (OS)",
          "ar": "الناتج بيتكتب في الـMemory أو يطلع لجهاز I/O. ولو هيفضل جوّه Register مش بنحتاج الخطوة دي.",
          "en": "Write the result into memory or out to I/O.",
          "keys": [
            "result"
          ],
          "titleAr": "نكتب الناتج"
        }
      ],
      "takeaway": "أسهل غلطة هنا الخلط بين OAC وOF. الأولى بتطلّع عنوان، والتانية بتجيب القيمة نفسها.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            13
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-5",
        "c3-mid-7",
        "c3-pr-4",
        "c3-pr-5",
        "bank-final-dec-2025-q2-b"
      ],
      "memory": [
        {
          "label": "Instruction side",
          "how": "تلاتة للأمر: عنوانه، وجلبه، وفهمه.",
          "cues": [
            "IAC",
            "IF",
            "IOD"
          ],
          "answer": "Determine the instruction address, fetch the instruction and decode it.",
          "titleAr": "خطوات جلب الأمر وفهمه"
        },
        {
          "label": "Operand side",
          "how": "أربعة للقيم: عنوانها، وجلبها، والعملية، وكتابة الناتج.",
          "cues": [
            "OAC",
            "OF",
            "DO",
            "OS"
          ],
          "answer": "Calculate the operand address, fetch the operand, perform the operation and store the result as required.",
          "titleAr": "خطوات التعامل مع القيم"
        }
      ],
      "examTip": "الترتيب: عنوان الأمر، جلبه، فهمه، عنوان القيمة، جلبها، العملية، كتابة الناتج.",
      "examFocus": "ركّز في الفعل اللي في السؤال: calculate يعني عنوان، وfetch يعني قراية، وstore يعني كتابة.",
      "walk": {
        "ref": "c3-pr-4",
        "cue": "without yet reading",
        "reason": "الكلام عن حساب عنوان القيمة، مش قرايتها، فالإجابة OAC.",
        "contrast": "Which state writes the result back?",
        "tip": "كتابة الناتج هي آخر خطوة، واسمها Operand Store.",
        "contrastResult": "Operand store (OS)."
      },
      "titleAr": "السبع خطوات بالتفصيل",
      "openingQuestion": "لو فصّلنا الـFetch والـExecute، هنلاقي كام خطوة؟",
      "subheadingAr": "ليه فيه أسهم راجعة في الرسمة؟",
      "termTitleAr": "كل اسم من السبعة بيوصف شغل مختلف",
      "detailRun": {
        "title": "Example: ADD B,A on the PDP-11",
        "arTitle": "نجمع A وB ونكتب الناتج في A",
        "sourceSlide": 13,
        "steps": [
          {
            "heading": "Fetch and decode once",
            "arHeading": "الأمر بيتجاب مرة واحدة",
            "body": "نجيب الأمر من الـMemory ونفهمه. لسه مقريناش A ولا B.",
            "en": "Fetch the ADD instruction and decode it."
          },
          {
            "heading": "Read both operands",
            "arHeading": "نقرا القيمتين",
            "body": "نقرا A وبعدها نقرا B. يعني خطوة Operand Fetch اتكررت مرتين.",
            "en": "Read the contents of A, then the contents of B, into the processor."
          },
          {
            "heading": "Operate, then store",
            "arHeading": "نجمع ونكتب",
            "body": "نجمع الاتنين جوّه الـCPU، وبعدها نكتب الناتج في مكان A.",
            "en": "Add the two values and write the result to memory location A."
          },
          {
            "heading": "Count the memory accesses",
            "arHeading": "روحنا للـMemory كام مرة؟",
            "body": "أربعة: مرة للأمر، ومرتين للقيم، ومرة للكتابة. وكل ده أمر واحد.",
            "en": "One instruction cycle here needs four memory accesses."
          }
        ],
        "english": "One instruction cycle may require several operand accesses. Address calculation, reading an operand, operating on it, and storing the result are distinct states.",
        "figure": null
      },
      "leadFigure": "3.6",
      "pastRefs": [
        "final-dec-2025-q2-b"
      ],
      "groups": [
        {
          "title": "The Seven States",
          "titleAr": "السبع خطوات بالترتيب",
          "asks": [
            "c3-dr-5"
          ],
          "also": [
            "final-dec-2025-q2-b"
          ],
          "hint": "سبع سطور، وكل سطر اسم الخطوة وفعل واحد. وفي الفاينل طلب رسمهم، فاحفظ الترتيب والأسهم الراجعة كمان.",
          "terms": [
            "Instruction address calculation (IAC)",
            "Instruction fetch (IF)",
            "Instruction operation decoding (IOD)",
            "Operand address calculation (OAC)",
            "Operand fetch (OF)",
            "Data operation (DO)",
            "Operand store (OS)"
          ]
        }
      ]
    },
    {
      "id": "interrupts",
      "section": "3.2",
      "title": "Interrupts and the Interrupt Cycle",
      "enTitle": "Interrupts and the Interrupt Cycle",
      "intro": "الطابعة أبطأ من الـCPU بكتير جدًا. لو الـCPU بعتلها سطر ووقف يستناها، هيضيّع وقت كان ممكن ينفّذ فيه آلاف الأوامر.\nالحل هو الـ**Interrupt**. الـCPU يبعت الطلب ويكمّل شغله، ولما الجهاز يخلّص يبعتله إشارة. ساعتها الـCPU يسيب اللي في إيده، ويشغّل برنامج صغير يخدم الجهاز، وبعدها يرجع يكمّل من نفس المكان.",
      "bridge": "في آخر الدورة كنا بنرجع للـFetch على طول. هنا هنضيف سؤال قبلها: فيه حد بينادي على الـCPU؟",
      "subheading": "What changes at an instruction boundary?",
      "idea": "بعد كل أمر الـCPU بيبص: فيه Interrupt مستنّي؟ لو مفيش بيكمّل عادي. لو فيه، بيحفظ عنوان الرجوع اللي في الـPC، ويحط مكانه عنوان الـ**Interrupt Handler**، وهو برنامج الخدمة. ولما الخدمة تخلص يرجّع اللي اتحفظ ويكمّل.",
      "termTitle": "Identify the cause, not just the name",
      "terms": [
        {
          "term": "Program interrupt",
          "ar": "حصلت مشكلة وهو بينفّذ أمر، زي قسمة على صفر، أو Arithmetic Overflow، أو أمر الـCPU مش عارفه.",
          "en": "Generated by a condition that occurs as a result of an instruction execution, such as arithmetic overflow or division by zero.",
          "keys": [
            "instruction execution"
          ],
          "titleAr": "غلطة وقت تنفيذ أمر"
        },
        {
          "term": "Timer interrupt",
          "ar": "Timer جوّه الـCPU بيرن كل فترة، عشان نظام التشغيل يعمل شغله الدوري، زي إنه يدّي الدور لبرنامج تاني.",
          "en": "Generated by a timer within the processor. It lets the operating system perform certain functions on a regular basis.",
          "keys": [
            "timer"
          ],
          "titleAr": "ساعة بترن"
        },
        {
          "term": "I/O interrupt",
          "ar": "الـI/O Controller بيقول إنه خلّص العملية، أو محتاج خدمة، أو حصل عنده Error.",
          "en": "Generated by an I/O controller to signal normal completion, request service, or report an error.",
          "keys": [
            "I/O controller"
          ],
          "titleAr": "جهاز بينادي"
        },
        {
          "term": "Hardware failure interrupt",
          "ar": "مشكلة في الـHardware نفسه، زي إن الكهربا تفصل، أو الـMemory ترجّع قيمة فيها Bit غلط، وده اسمه Memory Parity Error.",
          "en": "Generated by a failure such as power failure or memory parity error.",
          "keys": [
            "power failure",
            "memory parity error"
          ],
          "titleAr": "عطل في الجهاز"
        },
        {
          "term": "Short and long I/O waits",
          "ar": "لو الجهاز خلّص بسرعة، الـCPU مش هيستنى خالص. لكن لو البرنامج طلب الجهاز مرة تانية وهو لسه مشغول، هيستنى شوية. يعني الـInterrupts بتقلّل الانتظار، ومش دايمًا بتلغيه.",
          "en": "Interrupts let the processor work during I/O. If the device is still busy at the next request, the program still waits.",
          "keys": [
            "work during I/O"
          ],
          "titleAr": "الانتظار القصير والطويل"
        }
      ],
      "takeaway": "عشان تعرف نوع الـInterrupt بص على السبب: غلطة في أمر، ولا ساعة، ولا جهاز I/O، ولا عطل.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            14,
            15,
            16,
            17,
            18,
            19
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-6",
        "c3-dr-7",
        "c3-mid-8",
        "c3-past-m23-3",
        "c3-pr-6",
        "bank-final-dec-2025-q4-c"
      ],
      "memory": [
        {
          "label": "Handling",
          "how": "احفظ مكانك، واخدم، وارجع كمّل.",
          "cues": [
            "Save",
            "Service",
            "Restore"
          ],
          "answer": "Save the return context, service the event and restore the context to resume execution.",
          "titleAr": "خطوات خدمة المقاطعة"
        },
        {
          "label": "Interrupt classes",
          "how": "برنامج، وساعة، وجهاز، وعطل.",
          "cues": [
            "Program",
            "Timer",
            "I/O",
            "Hardware failure"
          ],
          "answer": "The four classes are program, timer, I/O and hardware failure interrupts.",
          "titleAr": "الأنواع الأربعة"
        }
      ],
      "examTip": "Division by zero يعني Program. وPower failure وParity error يعني Hardware Failure.",
      "examFocus": "في الصح والغلط بيبدّلوا الأسماء. اقرا السبب الأول، وبعدها شوف الاسم راكب عليه ولا لأ.",
      "walk": {
        "ref": "c3-mid-8",
        "cue": "timer interrupt",
        "reason": "السبب قسمة على صفر، وده Program. الجملة قالت Timer، فتبقى غلط.",
        "contrast": "What if the cause is a memory parity error?",
        "tip": "الـMemory Parity Error عطل في الجهاز نفسه، فيبقى Hardware Failure.",
        "contrastResult": "Hardware failure interrupt."
      },
      "titleAr": "الجهاز بينبّه الـCPU",
      "openingQuestion": "الـCPU يستنى الطابعة لحد ما تخلّص ليه؟",
      "subheadingAr": "بيرجع لنفس المكان إزاي؟",
      "termTitleAr": "اعرف نوع المقاطعة من سببها",
      "detailRun": {
        "title": "Reading Figure 3.7",
        "arTitle": "نقرا رسمة التوقيت",
        "sourceSlide": 17,
        "steps": [
          {
            "heading": "Without interrupts",
            "arHeading": "من غير Interrupts",
            "body": "البرنامج وصل لـWRITE وطلب من الجهاز يكتب، وبعدها الـCPU وقف لحد ما الجهاز خلّص. كل الوقت ده ضايع.",
            "en": "The processor waits for each I/O operation to complete."
          },
          {
            "heading": "Short I/O wait",
            "arHeading": "انتظار قصير",
            "body": "مع الـInterrupt الـCPU رجع يكمّل شغله والجهاز شغّال في نفس الوقت. ولما الجهاز خلّص نبّهه، فخدمه وكمّل.",
            "en": "The user program continues while the device works; the handler runs when it finishes."
          },
          {
            "heading": "Long I/O wait",
            "arHeading": "انتظار طويل",
            "body": "البرنامج وصل لـWRITE تانية والجهاز لسه مخلّصش الأولى، فاستنى شوية. بس كسب الشغل اللي عمله في النص.",
            "en": "The program reaches the next WRITE before the first one is complete, so it still waits for a while."
          }
        ],
        "english": "An interrupt can overlap useful CPU work with device activity. Save the return context, service the event, then restore the context; the device itself is not made faster.",
        "figure": "3.7"
      },
      "leadFigure": "3.9",
      "pastRefs": [
        "mid-2026-q8",
        "final-dec-2025-q4-c"
      ],
      "groups": [
        {
          "title": "Why Interrupts?",
          "titleAr": "فايدتها إيه؟",
          "asks": [
            "c3-dr-6"
          ],
          "hint": "كلمة الكتاب هي improve processing efficiency. اكتبها، وبعدها السبب.",
          "rows": [
            [
              "Purpose of an interrupt",
              "نستغل وقت الـCPU",
              "بدل ما الـCPU يقف يستنى جهاز بطيء، بينفّذ أوامر تانية لحد ما الجهاز يناديه. الجهاز نفسه مبقاش أسرع، إحنا بس بطّلنا نضيّع الوقت.",
              "To improve processing efficiency: the processor executes other instructions while a slow I/O operation is in progress, instead of waiting for it."
            ]
          ]
        },
        {
          "title": "Four Classes of Interrupts",
          "titleAr": "أربع أنواع حسب السبب",
          "asks": [
            "c3-dr-7"
          ],
          "also": [
            "final-dec-2025-q4-c"
          ],
          "hint": "أربع نقط: اسم النوع، وسببه، ومثال.",
          "terms": [
            "Program interrupt",
            "Timer interrupt",
            "I/O interrupt",
            "Hardware failure interrupt"
          ]
        },
        {
          "title": "Short and Long Waits",
          "titleAr": "هل بيلغي الانتظار خالص؟",
          "terms": [
            "Short and long I/O waits"
          ]
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q8",
          "why": "القسمة على صفر غلطة حصلت وقت تنفيذ أمر، فالنوع Program Interrupt. والـTimer مالوش علاقة بالحساب، فالجملة غلط."
        }
      ]
    },
    {
      "id": "priority",
      "section": "3.2",
      "title": "Sequential and Nested Interrupts",
      "enTitle": "Sequential and Nested Interrupts",
      "intro": "فيه طريقتين. الأولى **Sequential**: نقفل الباب لحد ما نخلّص اللي في إيدنا، وبعدها نشوف مين مستنّي. بسيطة ومنظمة، بس حاجة مستعجلة ممكن تستنى كتير.\nالتانية **Nested**: كل جهاز ليه أولوية. لو اللي جه أولويته أعلى، يقطع اللي شغّال وياخد مكانه، وبعدها نرجع نكمّل اللي اتقطع. ولو أولويته أقل، يستنى دوره.",
      "bridge": "عرفنا إزاي الـCPU بيسيب البرنامج يخدم جهاز ويرجع. هنا جهاز تاني بيناديه وهو لسه بيخدم الأول.",
      "subheading": "Arrival, first service, completion",
      "idea": "لو خدمة الطابعة محتاجة 10 واشتغلت 3 واتقطعت، لما ترجع تكمّل الـ7 الباقيين بس. دي النقطة اللي مسألة 3.9 كلها عليها. وكمان فرّق بين وقت وصول الطلب ووقت بداية خدمته، لأنه ممكن يوصل ويستنى.",
      "termTitle": "Three service policies in the questions",
      "terms": [
        {
          "term": "Sequential processing",
          "ar": "أول ما الخدمة تبدأ بنعمل Disable للـInterrupts. أي طلب جديد بيفضل مستنّي، ولما نخلّص نبص عليه. العيب إنها مش بتراعي مين مستعجل.",
          "en": "Disable interrupts while an interrupt is being processed. New requests stay pending and are handled afterwards, in strict order.",
          "keys": [
            "Disable interrupts",
            "pending"
          ],
          "titleAr": "واحد ورا التاني"
        },
        {
          "term": "Nested processing",
          "ar": "بنحدد أولوية لكل Interrupt. الأعلى يقدر يقطع خدمة الأقل، وبعد ما يخلص نرجع نكمّل اللي اتقطع من مكانه.",
          "en": "Define priorities. A higher-priority interrupt can interrupt a lower-priority handler, which resumes afterwards.",
          "keys": [
            "higher-priority"
          ],
          "titleAr": "الأهم يقطع الأقل"
        },
        {
          "term": "Equal priorities",
          "ar": "لو الأولويات زي بعض، مفيش حد يقدر يقطع التاني، فبنخدمهم بترتيب الوصول. ده بالظبط الجزء التاني من مسألة 3.9.",
          "en": "With equal priorities no handler is interrupted; requests are served in order of arrival.",
          "keys": [
            "order of arrival"
          ],
          "titleAr": "محدش يقطع حد"
        }
      ],
      "takeaway": "لما يوصل طلب جديد، قارنه باللي شغّال في اللحظة دي بس. أعلى منه يقطعه، ومساوي له أو أقل يستنى.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            20
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-10",
        "c3-pr-7",
        "c3-dr-9",
        "c3-past-time",
        "bank-final-dec-2025-q3-c"
      ],
      "memory": [
        {
          "label": "Sequential",
          "how": "واحد يخلص، وبعدها التاني يبدأ.",
          "cues": [
            "Finish",
            "Pending",
            "Next"
          ],
          "answer": "Complete the current handler before servicing another pending interrupt.",
          "titleAr": "واحدة بعد التانية"
        },
        {
          "label": "Nested",
          "how": "الأعلى يقطع، والأقل يكمّل بعده.",
          "cues": [
            "Priority",
            "Preempt",
            "Resume"
          ],
          "answer": "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
          "titleAr": "واحدة تقطع التانية"
        }
      ],
      "examTip": "أي طلب جديد مش بيقطع القديم. لازم أولويته تبقى أعلى.",
      "examFocus": "في المقارنة قول الطلب الجديد يقدر يعمل إيه: في الـSequential يستنى دايمًا، وفي الـNested يقطع لو أولويته أعلى.",
      "walk": {
        "ref": "c3-dr-10",
        "cue": "nested interrupt processing",
        "reason": "اكتب شرط الأولوية الأعلى، وإن اللي اتقطع بيرجع يكمّل.",
        "contrast": "Can an equal-priority request preempt in our worked case?",
        "tip": "متساويين يعني مفيش قطع. الجديد يستنى لحد ما الحالي يخلص.",
        "contrastResult": "No. It waits until the current handler finishes."
      },
      "titleAr": "لو جه أكتر من Interrupt",
      "openingQuestion": "لو جه Interrupt تاني وإحنا لسه بنخدم الأول، نعمل إيه؟",
      "subheadingAr": "اللي اتقطع بيكمّل، مش بيعيد",
      "termTitleAr": "نعمل إيه حسب نظام الأولويات في السؤال؟",
      "detailRun": {
        "title": "Example: the lecture timeline",
        "arTitle": "مثال المحاضرة لحظة بلحظة",
        "sourceSlide": 21,
        "steps": [
          {
            "heading": "At t = 15: interrupt it",
            "arHeading": "عند 15 حصل قطع",
            "body": "الطابعة أولويتها 2 وشغّالة من 10. وصل طلب Communications بأولوية 5، فقطعها. الطابعة كده اشتغلت 5 وفاضلها 5.",
            "en": "Communications (priority 5) interrupts the printer (priority 2)."
          },
          {
            "heading": "At t = 20: keep waiting",
            "arHeading": "عند 20 الـDisk استنى",
            "body": "وصل الـDisk بأولوية 4. اللي شغّال دلوقتي Communications بأولوية 5، يعني أعلى منه، فالـDisk يستنى.",
            "en": "The disk (priority 4) waits because communications (priority 5) is running."
          },
          {
            "heading": "At t = 25: choose the next one",
            "arHeading": "عند 25 مين بعده؟",
            "body": "Communications خلّص. مستنّي الـDisk بأولوية 4 والطابعة بأولوية 2. الـDisk يشتغل الأول لحد 35، وبعده الطابعة تكمّل الـ5 بتوعها لحد 40.",
            "en": "The disk runs until 35, then the printer finishes its remaining 5 units at 40."
          }
        ],
        "english": "An arrival may remain pending. Only actual execution intervals count toward ISR service time; elapsed time also includes waits and preemptions.",
        "figure": "3.14"
      },
      "leadFigure": "3.13",
      "pastRefs": [
        "final-dec-2025-q3-c"
      ],
      "groups": [
        {
          "title": "Sequential vs. Nested",
          "titleAr": "الطريقتين",
          "asks": [
            "c3-dr-10"
          ],
          "also": [
            "final-dec-2025-q3-c"
          ],
          "hint": "سطر لكل طريقة. والمهم كلمة priority تبقى موجودة مع الـNested.",
          "terms": [
            "Sequential processing",
            "Nested processing"
          ]
        },
        {
          "title": "Equal Priorities",
          "titleAr": "لو الأولويات متساوية",
          "terms": [
            "Equal priorities"
          ]
        }
      ]
    },
    {
      "id": "transfers",
      "section": "3.2–3.3",
      "title": "I/O and Interconnection Structures",
      "enTitle": "I/O and Interconnection Structures",
      "intro": "الكمبيوتر فيه تلات أنواع وحدات: CPU وMemory وI/O. ولازم كل واحدة تعرف تتبادل Data مع التانية. الطرق اللي بينهم اسمها Interconnection Structure.\nخد بالك إن اللي بيطلب مش دايمًا هو اللي بيبعت. لما الـCPU يقرا من الـMemory، هو اللي طلب، بس الـMemory هي اللي بعتت القيمة.",
      "bridge": "الـInterrupt مجرد تنبيه. نقل الـData نفسها حاجة تانية، وهنا هنشوف مين بينقل لمين.",
      "subheading": "Look at each module from the inside",
      "idea": "الـMemory محتاجة عنوان وإشارة Read أو Write. والـI/O زيها، وزيادة إنه يقدر يبعت Interrupt. أما الـCPU فبيستقبل أوامر وData وInterrupts، وبيطلّع عناوين وData وControl Signals.",
      "termTitle": "The five required transfers",
      "terms": [
        {
          "term": "Memory → processor / processor → memory",
          "ar": "في القراية الـCPU بياخد أمر أو قيمة من الـMemory. وفي الكتابة بيحط ناتج فيها.",
          "en": "Memory to processor: the processor reads an instruction or data.\nProcessor to memory: the processor writes data.",
          "keys": [
            "reads an instruction or data",
            "writes data"
          ],
          "titleAr": "مع الـMemory رايح جاي"
        },
        {
          "term": "I/O → processor / processor → I/O",
          "ar": "دخل زي حرف جاي من الكيبورد. وخرج زي حرف رايح للشاشة. والاتنين بيعدّوا على الـI/O Module.",
          "en": "I/O to processor: the processor reads data from a device.\nProcessor to I/O: the processor sends data to a device.",
          "keys": [
            "reads data from a device",
            "sends data to a device"
          ],
          "titleAr": "مع الأجهزة رايح جاي"
        },
        {
          "term": "I/O ↔ memory — DMA",
          "ar": "الـI/O Module بينقل مع الـMemory على طول، والـData مش بتعدّي على الـCPU. ده اسمه DMA، وشرحه الكامل في Chapter 7.",
          "en": "I/O to or from memory: an I/O module exchanges data directly with memory, without going through the processor (DMA).",
          "keys": [
            "directly with memory"
          ],
          "titleAr": "مباشرة من غير الـCPU"
        }
      ],
      "takeaway": "الخمسة: Memory للـCPU والعكس، وI/O للـCPU والعكس، وI/O مع الـMemory مباشرة.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            22,
            23,
            24
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-past-m23-17",
        "c3-pr-8"
      ],
      "memory": [
        {
          "label": "Five transfers",
          "how": "Memory رايح جاي، وI/O رايح جاي، وواحدة مباشرة بين الاتنين.",
          "cues": [
            "CPU ↔ memory",
            "CPU ↔ I/O",
            "I/O ↔ memory"
          ],
          "answer": "Four CPU-facing directions plus a direct I/O-to/from-memory transfer.",
          "titleAr": "أنواع النقل الخمسة"
        },
        {
          "label": "DMA",
          "how": "I/O مع Memory، والـCPU برّه النقل.",
          "cues": [
            "I/O module",
            "Memory",
            "No per-word CPU copy"
          ],
          "answer": "Direct memory access allows an I/O module to exchange data directly with memory without the CPU copying each word.",
          "titleAr": "النقل المباشر للذاكرة"
        }
      ],
      "examTip": "لو النقل بين I/O والـMemory من غير الـCPU، يبقى DMA.",
      "examFocus": "حدد الطرفين اللي الـData بتتحرك بينهم، وبعدها اسأل: بتعدّي على الـCPU ولا لأ؟",
      "walk": {
        "ref": "c3-pr-8",
        "cue": "without the CPU copying every word",
        "reason": "النقل مباشر بين الجهاز والـMemory، والـCPU مش بينسخ كل كلمة، فده DMA.",
        "contrast": "Who initially authorizes a DMA transfer?",
        "tip": "الـCPU هو اللي بيبدأ العملية، وبعدها بيسيبها تمشي لوحدها.",
        "contrastResult": "The processor initiates or authorizes the transfer."
      },
      "titleAr": "النقل بين الوحدات",
      "openingQuestion": "لما الـCPU يقرا قيمة، مين اللي بيبعت ومين اللي بيستلم؟",
      "subheadingAr": "كل وحدة محتاجة إيه؟",
      "termTitleAr": "الخمس اتجاهات اللي الربط لازم يدعمها",
      "leadFigure": "3.15",
      "pastRefs": [],
      "groups": [
        {
          "title": "Five Types of Transfer",
          "titleAr": "خمس أنواع نقل",
          "terms": [
            "Memory → processor / processor → memory",
            "I/O → processor / processor → I/O",
            "I/O ↔ memory — DMA"
          ]
        }
      ]
    },
    {
      "id": "bus",
      "section": "3.4",
      "title": "Bus Interconnection and Control Lines",
      "enTitle": "Bus Interconnection and Control Lines",
      "intro": "الـ**Bus** مجموعة أسلاك مشتركة، وكل الوحدات متوصّلة عليها. أي حاجة تتحط عليه كلهم شايفينها، عشان كده لازم واحد بس يبعت في المرة.\nالأسلاك دي تلات مجموعات. الـ**Data Lines** بتشيل القيمة نفسها. والـ**Address Lines** بتقول القيمة رايحة فين أو جاية منين. والـ**Control Lines** بتقول المطلوب قراية ولا كتابة، وإمتى.",
      "bridge": "عرفنا مين بينقل لمين. الـBus هو الطريق اللي النقل ده بيحصل عليه.",
      "subheading": "Bus ownership, destination, payload",
      "idea": "عدد الـData Lines بيحدد كام Bit تتنقل في المرة، فبيأثر على السرعة. وعدد الـAddress Lines بيحدد كام مكان نقدر نوصله، فبيأثر على أقصى حجم للـMemory. سؤال الميد كان على النقطة دي بالظبط.",
      "termTitle": "Data, address and control are different jobs",
      "terms": [
        {
          "term": "Data bus — the contents",
          "ar": "كل سلك بينقل Bit واحدة. لو العرض 32 bits والأمر طوله 64 bits، هنحتاج نقلتين عشان نجيبه.",
          "en": "Carries data between modules. Its width determines how many bits can be transferred at a time.",
          "keys": [
            "bits can be transferred"
          ],
          "titleAr": "شايل القيمة"
        },
        {
          "term": "Address bus — the location",
          "ar": "بيحدد مصدر الـData أو وجهتها. وكل سلك زيادة بيضاعف عدد الأماكن: 10 خطوط يدّوك 1024 مكان، و11 خط يدّوك 2048.",
          "en": "Designates the source or destination of the data. Its width determines the maximum possible memory capacity.",
          "keys": [
            "maximum possible memory capacity"
          ],
          "titleAr": "شايل المكان"
        },
        {
          "term": "Control bus — operation and timing",
          "ar": "فيه إشارات بتقول نعمل إيه، زي Memory Read. وإشارات بتقول إمتى القيمة اللي على الخط تبقى صالحة.",
          "en": "Controls the access to and use of the data and address lines. It carries command and timing signals.",
          "keys": [
            "command and timing signals"
          ],
          "titleAr": "شايل الأمر والتوقيت"
        }
      ],
      "takeaway": "Data width يعني كام Bit في النقلة. وAddress width يعني كام مكان نقدر نوصله.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            25,
            26,
            27,
            28
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-11",
        "c3-mid-10",
        "c3-past-m23-1",
        "c3-past-m23-6",
        "c3-past-m23-22",
        "c3-past-m23-24",
        "c3-pr-9",
        "c3-pr-10",
        "bank-final-dec-2025-q1-6",
        "bank-final-dec-2025-q1-15"
      ],
      "memory": [
        {
          "label": "Three bus groups",
          "how": "القيمة، والمكان، والأمر.",
          "cues": [
            "Data",
            "Address",
            "Control"
          ],
          "answer": "Data lines carry contents; address lines select the source or destination; control lines carry command and timing information.",
          "titleAr": "مجموعات خطوط الناقل"
        },
        {
          "label": "Request vs. ACK",
          "how": "الـRequest طلب، والـGrant موافقة، والـACK تأكيد إن الحاجة وصلت.",
          "cues": [
            "Request",
            "Grant",
            "Acknowledge"
          ],
          "answer": "Bus request asks for ownership; bus grant awards it. Transfer ACK confirms that data have been accepted or placed on the bus.",
          "titleAr": "طلب الخدمة وتأكيدها"
        }
      ],
      "examTip": "في 3.11 متكتبش أسماء بس. كل خط جنبه وظيفته في نص سطر.",
      "examFocus": "لو السؤال فيه capacity أو number of locations فكّر في الـAddress Bus. ولو فيه transferred at a time فكّر في الـData Bus.",
      "referenceTable": {
        "title": "Control lines",
        "titleAr": "خطوط التحكّم",
        "headers": [
          "Signal",
          "Function"
        ],
        "rows": [
          [
            "Memory read",
            "Causes data from the addressed location to be placed on the bus."
          ],
          [
            "Memory write",
            "Causes data on the bus to be written into the addressed location."
          ],
          [
            "I/O read",
            "Causes data from the addressed I/O port to be placed on the bus."
          ],
          [
            "I/O write",
            "Causes data on the bus to be output to the addressed I/O port."
          ],
          [
            "Bus request",
            "Indicates that a module needs to gain control of the bus."
          ],
          [
            "Bus grant",
            "Indicates that a requesting module has been granted control of the bus."
          ],
          [
            "Interrupt request",
            "Indicates that an interrupt is pending."
          ],
          [
            "Interrupt ACK",
            "Acknowledges that the pending interrupt has been recognized."
          ],
          [
            "Transfer ACK",
            "Indicates that data have been accepted from or placed on the bus."
          ],
          [
            "Clock",
            "Is used to synchronize operations."
          ]
        ],
        "notesAr": [
          "هات اللي في العنوان ده.",
          "اكتب اللي على الـBus في العنوان ده.",
          "هات الـData من الجهاز.",
          "ابعت الـData للجهاز.",
          "وحدة بتقول: عايزة أستخدم الـBus.",
          "الرد عليها: الـBus بقى بتاعك.",
          "فيه Interrupt مستنّي.",
          "الـCPU شاف الـInterrupt.",
          "الـData وصلت أو اتحطت خلاص.",
          "بينظّم توقيت كل العمليات."
        ]
      },
      "walk": {
        "ref": "c3-mid-10",
        "cue": "address lines",
        "reason": "بيسأل عن أقصى حجم للـMemory، وده بيتحدد من الـAddress Lines.",
        "contrast": "Which width determines the number of bits transferred at once?",
        "tip": "هنا السؤال عن عدد الـBits في النقلة، فالإجابة الـData Bus.",
        "contrastResult": "Data bus width."
      },
      "titleAr": "الأسلاك اللي بتوصّل الأجزاء",
      "openingQuestion": "إزاي وحدات كتير تتكلم على نفس الأسلاك من غير ما تتلخبط؟",
      "subheadingAr": "كل عرض بيحدد حاجة مختلفة",
      "termTitleAr": "تلات مجموعات خطوط، وكل واحدة ليها دور",
      "detailRun": {
        "title": "Examples from the book",
        "arTitle": "أمثلة الكتاب",
        "sourceSlide": 28,
        "steps": [
          {
            "heading": "Send and request",
            "arHeading": "ابعت ولا اطلب؟",
            "body": "عشان وحدة تبعت لوحدة: تاخد الـBus، وتبعت. وعشان تطلب منها: تاخد الـBus، وتبعت العنوان وأمر القراية، وبعدها تستنى الرد.",
            "en": "To send data: obtain the bus, then transfer. To request data: obtain the bus, send the request, then wait for the reply."
          },
          {
            "heading": "Decode an 8-bit address",
            "arHeading": "العنوان بيختار الوحدة كمان",
            "body": "في عنوان 8 bits، أول Bit بتختار الوحدة: 0 يعني Memory و1 يعني I/O. والسبعة الباقيين بيختاروا المكان جوّاها، وده 128 مكان. فآخر عنوان للـMemory هو `01111111`، وأول عنوان للـI/O هو `10000000`.",
            "en": "The high-order bit selects the module; the other seven bits select one of 128 locations inside it."
          }
        ],
        "english": "Address width limits the number of selectable locations. Data width limits bits per transfer. Control lines coordinate access, specify the operation and carry timing information.",
        "figure": null
      },
      "leadFigure": "3.16",
      "pastRefs": [
        "mid-2026-q10",
        "final-dec-2025-q1-6",
        "final-dec-2025-q1-15"
      ],
      "groups": [
        {
          "title": "Three Groups of Lines",
          "titleAr": "تلات مجموعات أسلاك",
          "terms": [
            "Data bus — the contents",
            "Address bus — the location",
            "Control bus — operation and timing"
          ]
        },
        {
          "title": "Ten Typical Control Lines",
          "titleAr": "عشر خطوط ووظايفهم",
          "asks": [
            "c3-dr-11"
          ],
          "hint": "احفظهم أزواج: Read وWrite للـMemory، ونفسهم للـI/O، وRequest وGrant للـBus، وRequest وACK للـInterrupt. ويفضل Transfer ACK وClock.",
          "table": true
        }
      ],
      "exam": [
        {
          "id": "mid-2026-q10",
          "why": "كل Address Line زيادة بتضاعف عدد الأماكن، فالجملة صح. لو كان قال data lines كانت تبقى غلط، لأنها بتأثر على حجم النقلة بس."
        },
        {
          "id": "final-dec-2025-q1-6",
          "why": "الـSystem Bus هو الطريق اللي بيوصّل الـCPU والـMemory والـI/O ببعض."
        },
        {
          "id": "final-dec-2025-q1-15",
          "why": "الـParallel بينقل كذا Bit مع بعض على كذا سلك، فبيبقى أسرع. بس أسلاكه أكتر، يعني تكلفته أعلى مش أقل."
        }
      ]
    },
    {
      "id": "problems",
      "section": "3.2",
      "title": "Worked Problems",
      "enTitle": "Worked Problems",
      "intro": "الفصل ده فيه نوعين مسائل. لو السؤال مدّيك PC ومحتوى Memory وجدول Opcodes، يبقى **Trace**. ارسم جدول فيه PC وIR وAC، وكل أمر ياخد سطرين: سطر Fetch وسطر Execute.\nولو مدّيك أوقات وصول وأولويات، يبقى **Timeline**. ارسم خط زمني للـCPU، وعند كل وصول اسأل: مين أولويته أعلى دلوقتي؟",
      "bridge": "دلوقتي معاك الـRegisters والدورة والـInterrupts. هنستخدمهم في مسائل الشيت والفاينل.",
      "subheading": "Read the givens before you solve",
      "idea": "في الـTrace: الـADD بيغيّر الـAC بس. الـMemory مش بتتغيّر غير مع STORE. وكل الأرقام Hex، يعني 2 زائد 8 يساوي A.\nفي الـTimeline: اللي اتقطع بيكمّل الباقي بتاعه، مش بيبدأ من الأول. ووقت الوصول مش هو وقت البداية.",
      "termTitle": "Problem data",
      "terms": [],
      "takeaway": "قبل ما تسلّم راجع حاجتين: الـPC زاد بعد كل Fetch، ومجموع شغل كل ISR طلع زي المعطى.",
      "deeper": [
        {
          "label": "Lecture and book references",
          "refs": [
            11,
            12,
            21
          ],
          "titleAr": "مكان الفكرة في السلايدات والكتاب"
        }
      ],
      "practice": [
        "c3-dr-8",
        "c3-dr-9",
        "c3-past-time",
        "c3-pr-11",
        "c3-pr-12",
        "bank-final-dec-2025-q3-a-1",
        "bank-final-dec-2025-q3-a-2"
      ],
      "memory": [
        {
          "label": "Machine trace",
          "how": "هات الأمر، وزوّد الـPC، وفك أول رقم، ونفّذ.",
          "cues": [
            "PC → IR via memory",
            "Decode opcode",
            "Update destination"
          ],
          "answer": "Fetch the addressed instruction, advance PC, then execute the opcode using its operand address.",
          "titleAr": "تتبّع حالة الجهاز"
        },
        {
          "label": "ISR timeline",
          "how": "عند كل وصول: مين شغّال؟ ومين أعلى؟ وفاضل كام؟",
          "cues": [
            "Arrival",
            "Priority",
            "Remaining time"
          ],
          "answer": "Compare priority at each arrival; resume interrupted work for its remaining service time only.",
          "titleAr": "خطّ زمن خدمة المقاطعات"
        }
      ],
      "examTip": "القيمة بتتغيّر بعد الـExecute، مش بعد الـFetch. حدد السؤال واقف عند أنهي لحظة.",
      "examFocus": "اقرا جدول الـOpcodes بتاع السؤال نفسه. الأرقام بتتغيّر من سؤال للتاني.",
      "cases": [
        {
          "id": "lecture-trace",
          "title": "Program Execution",
          "source": "Lecture · Figures 3.4–3.5 · slides 11–12",
          "link": "../../materials/arch/Arch_Ch03_Slides.pdf#page=12",
          "given": "16-bit instruction: 4-bit opcode | 12-bit address. Signed number: 1 sign bit | 15 magnitude bits. PC = 300H; initial AC = unspecified. All values below are hexadecimal.",
          "inputs": {
            "title": "Initial memory",
            "headers": [
              "Address",
              "Contents",
              "Role"
            ],
            "rows": [
              [
                "300",
                "1940",
                "Instruction"
              ],
              [
                "301",
                "5941",
                "Instruction"
              ],
              [
                "302",
                "2941",
                "Instruction"
              ],
              [
                "940",
                "0003",
                "Data"
              ],
              [
                "941",
                "0002",
                "Data"
              ]
            ],
            "titleAr": "محتوى الذاكرة قبل أول خطوة"
          },
          "question": "Trace three instruction cycles. Show the registers and memory after each fetch and execute phase.",
          "read": "من جدول السؤال ده بس: LOAD كوده 1، وADD كوده 5، وSTORE كوده 2. أول Hex Digit هو الـOpcode، والتلاتة الباقيين Address. في الجدول بنسجّل الحالة بعد نهاية المرحلة: بعد الـFetch يكون الـPC اتقدّم بالفعل. الشرطة معناها إن القيمة مش معطاة، مش صفر.",
          "steps": [
            {
              "label": "1 · Fetch",
              "en": "IR ← M[300] = 1940; PC ← 301.",
              "ar": "بص عند 300. لقينا 1940؛ نحطّها في الـIR، والـPC يشاور على 301. لسه ما قريناش 940.",
              "titleAr": "نجلب الأمر الأول"
            },
            {
              "label": "1 · Execute",
              "en": "LOAD: AC ← M[940] = 0003.",
              "ar": "فكّ 1940: أول رقم 1 يعني LOAD. الـ940 عنوان، واللي متخزّن هناك هو 0003. دي اللي تدخل الـAC.",
              "titleAr": "نحمّل القيمة"
            },
            {
              "label": "2 · Fetch",
              "en": "IR ← M[301] = 5941; PC ← 302.",
              "ar": "ناخد الـWord من 301. الـIR يبقى 5941، والـPC يتقدّم، والـAC لسه 0003.",
              "titleAr": "نجلب أمر الجمع"
            },
            {
              "label": "2 · Execute",
              "en": "ADD: AC ← 0003 + 0002 = 0005 (hex).",
              "ar": "الكود 5 يعني ADD. نجيب محتوى 941 وهو 0002 ونضيفه للـAC. النتيجة 0005 في الـAC بس؛ الـMemory لسه زي ما هي.",
              "titleAr": "نجمع القيمتين"
            },
            {
              "label": "3 · Fetch",
              "en": "IR ← M[302] = 2941; PC ← 303.",
              "ar": "من 302 ناخد 2941. الـPC يبقى 303. القراية ما بتغيرش محتوى الـAC.",
              "titleAr": "نجلب أمر التخزين"
            },
            {
              "label": "3 · Execute",
              "en": "STORE: M[941] ← AC = 0005.",
              "ar": "الكود 2 يعني STORE. نكتب 0005 في 941 بدل 0002. الـAC يفضل زي ما هو.",
              "titleAr": "نكتب الناتج في الذاكرة"
            }
          ],
          "tables": [
            {
              "title": "End-of-phase trace · hex",
              "headers": [
                "Cycle / phase",
                "PC",
                "IR",
                "AC",
                "M[940]",
                "M[941]"
              ],
              "rows": [
                [
                  "1 · Fetch",
                  "301",
                  "1940",
                  "—",
                  "0003",
                  "0002"
                ],
                [
                  "1 · Execute",
                  "301",
                  "1940",
                  "0003",
                  "0003",
                  "0002"
                ],
                [
                  "2 · Fetch",
                  "302",
                  "5941",
                  "0003",
                  "0003",
                  "0002"
                ],
                [
                  "2 · Execute",
                  "302",
                  "5941",
                  "0005",
                  "0003",
                  "0002"
                ],
                [
                  "3 · Fetch",
                  "303",
                  "2941",
                  "0005",
                  "0003",
                  "0002"
                ],
                [
                  "3 · Execute",
                  "303",
                  "2941",
                  "0005",
                  "0003",
                  "0005"
                ]
              ],
              "titleAr": "الحالة بعد نهاية كل خطوة"
            }
          ],
          "check": "Final: PC = 303, IR = 2941, AC = 0005, M[941] = 0005. The three instruction words and M[940] are unchanged.",
          "titleAr": "مثال المحاضرة: نتتبّع التنفيذ",
          "figure": "3.5"
        },
        {
          "id": "sheet-38",
          "title": "Q3.8 · Fetch and Execute Trace",
          "source": "Dr. Nabil Lashin · Sheet 3 · Q3.8",
          "link": null,
          "given": "16-bit instruction: 4-bit opcode | 12-bit address. Signed number: 1 sign bit | 15 magnitude bits. PC = 215H; initial AC = 0000. All values below are hexadecimal.",
          "inputs": {
            "title": "Initial memory",
            "headers": [
              "Address",
              "Contents",
              "Role"
            ],
            "rows": [
              [
                "215",
                "3400",
                "Instruction"
              ],
              [
                "216",
                "7401",
                "Instruction"
              ],
              [
                "217",
                "4401",
                "Instruction"
              ],
              [
                "400",
                "0012",
                "Data"
              ],
              [
                "401",
                "1008",
                "Data"
              ]
            ],
            "titleAr": "محتوى الذاكرة قبل أول خطوة"
          },
          "question": "Trace three instruction cycles. Show the registers and memory after each fetch and execute phase.",
          "read": "من جدول السؤال ده بس: LOAD كوده 3، وADD كوده 7، وSTORE كوده 4. أول Hex Digit هو الـOpcode، والتلاتة الباقيين Address. في الجدول بنسجّل الحالة بعد نهاية المرحلة: بعد الـFetch يكون الـPC اتقدّم بالفعل. الشرطة معناها إن القيمة مش معطاة، مش صفر.",
          "steps": [
            {
              "label": "1 · Fetch",
              "en": "IR ← M[215] = 3400; PC ← 216.",
              "ar": "اقرا 3400 من 215 مش من 400. الـIR ياخد الـInstruction كلها، والـPC يبقى 216. الـAC لسه صفر.",
              "titleAr": "نجلب من 215"
            },
            {
              "label": "1 · Execute",
              "en": "LOAD: AC ← M[400] = 0012.",
              "ar": "3 هنا معناها LOAD. نروح للعنوان 400 ونقرا 0012. ما نحطّش 0400 في الـAC؛ دي قيمة العنوان مش المحتوى.",
              "titleAr": "نحمّل محتوى 400"
            },
            {
              "label": "2 · Fetch",
              "en": "IR ← M[216] = 7401; PC ← 217.",
              "ar": "ناخد 7401 من 216. الـPC يبقى 217، والـAC يفضل 0012 لحد ما ننفّذ.",
              "titleAr": "نجلب من 216"
            },
            {
              "label": "2 · Execute",
              "en": "ADD: AC ← 0012 + 1008 = 101A (hex).",
              "ar": "7 معناها ADD. في الـHex، 2 مع 8 يطلعوا A من غير Carry، وباقي الخانات تدّينا 101A. بنغيّر الـAC بس؛ 401 لسه فيها 1008.",
              "titleAr": "نجمع بالنظام الست عشري"
            },
            {
              "label": "3 · Fetch",
              "en": "IR ← M[217] = 4401; PC ← 218.",
              "ar": "نقرا 4401 من 217 ونوصل بالـPC لـ218. الـIR فيه 4401 والـAC فيه نتيجة الـADD.",
              "titleAr": "نجلب من 217"
            },
            {
              "label": "3 · Execute",
              "en": "STORE: M[401] ← AC = 101A.",
              "ar": "4 معناها STORE، فنكتب 101A في 401. ده التغيير الوحيد في الـMemory طول المسألة.",
              "titleAr": "نكتب الناتج في 401"
            }
          ],
          "tables": [
            {
              "title": "End-of-phase trace · hex",
              "headers": [
                "Cycle / phase",
                "PC",
                "IR",
                "AC",
                "M[400]",
                "M[401]"
              ],
              "rows": [
                [
                  "1 · Fetch",
                  "216",
                  "3400",
                  "0000",
                  "0012",
                  "1008"
                ],
                [
                  "1 · Execute",
                  "216",
                  "3400",
                  "0012",
                  "0012",
                  "1008"
                ],
                [
                  "2 · Fetch",
                  "217",
                  "7401",
                  "0012",
                  "0012",
                  "1008"
                ],
                [
                  "2 · Execute",
                  "217",
                  "7401",
                  "101A",
                  "0012",
                  "1008"
                ],
                [
                  "3 · Fetch",
                  "218",
                  "4401",
                  "101A",
                  "0012",
                  "1008"
                ],
                [
                  "3 · Execute",
                  "218",
                  "4401",
                  "101A",
                  "0012",
                  "101A"
                ]
              ],
              "titleAr": "الحالة بعد نهاية كل خطوة"
            }
          ],
          "check": "Final: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged.",
          "titleAr": "مسألة الدكتور: حالة الجهاز بعد كل خطوة"
        },
        {
          "id": "lecture-timeline",
          "title": "Nested Interrupt Timeline",
          "source": "Lecture · Figure 3.14 · slide 21",
          "link": "../../materials/arch/Arch_Ch03_Slides.pdf#page=21",
          "given": "Printer: arrival 10, priority 2. Communications: arrival 15, priority 5. Disk: arrival 20, priority 4. The figure shows 10 service units per ISR. The user program starts at 0; its total CPU time is not specified.",
          "question": "Follow the transfers of control. When does the user program resume?",
          "read": "اعمل خط واحد للـCPU. كل ما يوصلك Request قارن أولويته بأولوية اللي شغّال، مش بأولوية آخر واحد وصل.",
          "steps": [
            {
              "label": "1 · First request",
              "en": "0–10: User; 10–15: Printer.",
              "ar": "الـUser اشتغل لحد 10. الـPrinter بدأ وقتها وخد 5 وحدات من العشرة قبل ما يوصل طلب الـCommunications.",
              "titleAr": "أول طلب"
            },
            {
              "label": "2 · Preemption",
              "en": "15–25: Communications. Disk arrives at 20 and waits.",
              "ar": "الـCommunications أولويته 5 أعلى من 2، فيقطع الـPrinter. عند 20 الـDisk أولويته 4، أقل من 5، فيفضل Pending لحد 25.",
              "titleAr": "الأعلى يقطع"
            },
            {
              "label": "3 · Pending service",
              "en": "25–35: Disk.",
              "ar": "بعد ما الـCommunications يخلص، الـDisk المستنّي أولويته أعلى من الـPrinter. فيبدأ قبل ما الـPrinter ياخد وقت تنفيذ تاني.",
              "titleAr": "نخدم الطلب المستنّي"
            },
            {
              "label": "4 · Resume",
              "en": "35–40: Printer; from 40: User.",
              "ar": "نرجع للـPrinter؛ فاضله 5 مش 10. عند 40 نرجع للـUser. الزمن الكلي لإنهاء الـProgram مش معطى.",
              "titleAr": "نكمل اللي باقي"
            }
          ],
          "tables": [
            {
              "title": "First start vs. final completion",
              "headers": [
                "ISR",
                "CPU intervals",
                "First start",
                "End"
              ],
              "rows": [
                [
                  "Printer",
                  "10–15; 35–40",
                  "10",
                  "40"
                ],
                [
                  "Communications",
                  "15–25",
                  "15",
                  "25"
                ],
                [
                  "Disk",
                  "25–35",
                  "25",
                  "35"
                ]
              ],
              "titleAr": "أوقات أول بداية وآخر نهاية"
            }
          ],
          "check": "The user resumes at t = 40. A finish time cannot be calculated without the user program’s CPU requirement.",
          "titleAr": "مثال المحاضرة: خط زمن المقاطعات",
          "figure": "3.14"
        },
        {
          "id": "sheet-39",
          "title": "Q3.9 · Priorities and Elapsed Time",
          "source": "Dr. Nabil Lashin · Sheet 3 · Q3.9",
          "link": null,
          "given": "User starts at 0 and needs 20 CPU units. Printer: arrival 6, priority 1. Communications: arrival 9, priority 6. Disk: arrival 18, priority 3. Each ISR needs 10 CPU units. Ignore switching overhead.",
          "question": "Find the first start and final completion of each ISR and the user’s elapsed time. Repeat with equal priorities.",
          "read": "هنحل مرتين. في الأولى الرقم الأكبر معناه Priority أعلى. في التانية الـISR الجارية مابتتقطعش بطلب مساوي، واللي مستنّيين بيتخدموا بترتيب الوصول. إهمال وقت التبديل افتراض الحل.",
          "steps": [
            {
              "label": "1 · Before interruption",
              "en": "0–6: User; 6–9: Printer.",
              "ar": "شيل 6 من الـ20 بتوع الـUser، فاضله 14. الـPrinter لحق يشتغل 3 قبل الطلب الأعلى، فاضله 7.",
              "titleAr": "قبل أول مقاطعة"
            },
            {
              "label": "2 · Highest priority",
              "en": "9–19: Communications. Disk arrives at 18 and remains pending.",
              "ar": "الـCommunications أعلى Priority، فياخد الـ10 كاملين. وقت 18 ده وصول الـDisk، مش وقت بداية خدمته.",
              "titleAr": "أعلى أولوية"
            },
            {
              "label": "3 · Finish the pending handlers",
              "en": "19–29: Disk; 29–36: Printer.",
              "ar": "وقت 19 نختار بين الـDisk المستني والـPrinter الموقوف. الـDisk أعلى فيبدأ الأول. بعده الـPrinter يرجع يكمل الـ7، مش يبدأ من الأول.",
              "titleAr": "نكمل الطلبات المستنّية"
            },
            {
              "label": "4 · Finish the program",
              "en": "36–50: User. CPU time = 20; elapsed time = 50.",
              "ar": "الـUser يرجع عند 36 ويكمّل الـ14 الباقيين. هو اشتغل بنفسه 20 بس؛ من بداية التنفيذ للنهاية عدّى 50.",
              "titleAr": "نوصل لنهاية البرنامج"
            },
            {
              "label": "5 · Equal priorities",
              "en": "0–6: User; 6–16: Printer; 16–26: Communications; 26–36: Disk; 36–50: User.",
              "ar": "في الحل التاني الـPrinter مابيتقطعش عند 9. الـCommunications يبدأ عند 16، والـDisk يستنى لما يخلص. ترتيب الخدمة اتغيّر لكن كمية الشغل على نفس الـCPU ماتغيّرتش.",
              "titleAr": "نعيد الحل بأولويات متساوية"
            }
          ],
          "tables": [
            {
              "title": "Start / end times · both policies",
              "headers": [
                "ISR",
                "Nested: CPU intervals",
                "Start → end",
                "Equal: start → end"
              ],
              "rows": [
                [
                  "Printer",
                  "6–9; 29–36",
                  "6 → 36",
                  "6 → 16"
                ],
                [
                  "Communications",
                  "9–19",
                  "9 → 19",
                  "16 → 26"
                ],
                [
                  "Disk",
                  "19–29",
                  "19 → 29",
                  "26 → 36"
                ]
              ],
              "titleAr": "أوقات أول بداية وآخر نهاية"
            }
          ],
          "check": "Both schedules finish at t = 50: 20 units of user execution plus 30 units of ISR execution. Printer elapsed service span is not the same as its CPU time.",
          "titleAr": "مسألة الدكتور: الأولويات وزمن الانتهاء"
        },
        {
          "id": "final-trace",
          "title": "December Final · Q3.a",
          "titleAr": "مسألة الفاينل: نفرّق بين نهاية أمرين ونهاية البرنامج",
          "source": "Final · 31 Dec 2025 · Q3.a",
          "link": "../../materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7",
          "given": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001.",
          "question": "Trace the first two fetch/execute cycles. Then report the requested final register and memory values.",
          "read": "اكتب جدول الأكواد الخاص بالفاينل: 2 للتحميل، 3 للجمع، 1 للكتابة. هنفصل إجابة أول أمرين عن إجابة نهاية الأربع، وكل القيم Hex.",
          "steps": [
            {
              "label": "1 · Fetch and load",
              "en": "IR = 2800, PC = 501; MAR = 800, AC = 0004.",
              "ar": "اقرا من 500. في الجلب MAR يبقى 500. بعد فك 2800 نروح لـ800، ونحط محتوى المكان في AC."
            },
            {
              "label": "2 · Fetch and add",
              "en": "IR = 3801, PC = 502; MAR = 801, AC = 0007.",
              "ar": "في الجلب MAR يبقى 501. في التنفيذ نقرا 0003 من 801 ونضيفها لـ0004. لحد هنا 803 لسه فيها 0001."
            },
            {
              "label": "3 · Complete the second addition",
              "en": "IR = 3802, PC = 503; MAR = 802, AC = 000C.",
              "ar": "لو المقصود نهاية البرنامج كله، نكمل. نقرا 0005 من 802؛ سبعة وخمسة يطلعوا 12 بالعشري، يعني C بالـHex."
            },
            {
              "label": "4 · Store the result",
              "en": "IR = 1803, PC = 504; MAR = 803, AC = 000C, M[803] = 000C.",
              "ar": "1 معناها STORE في جدول الفاينل. نكتب نتيجة AC في 803 من غير ما نفرّغ AC."
            }
          ],
          "tables": [
            {
              "title": "Two stopping points · hex",
              "headers": [
                "Stop after",
                "PC",
                "IR",
                "MAR",
                "AC",
                "M[803]"
              ],
              "rows": [
                [
                  "First two instructions",
                  "502",
                  "3801",
                  "801",
                  "0007",
                  "0001"
                ],
                [
                  "Four instructions",
                  "504",
                  "1803",
                  "803",
                  "000C",
                  "000C"
                ]
              ]
            }
          ],
          "check": "State the stopping point. The memory write takes place only in instruction four."
        }
      ],
      "walk": {
        "ref": "c3-pr-11",
        "cue": "before STORE",
        "reason": "لحد آخر ADD الناتج في الـAC بس، والـMemory لسه زي ما هي.",
        "contrast": "Immediately after STORE, what is M[401]?",
        "tip": "بعد STORE بس القيمة بتتكتب في الـMemory.",
        "contrastResult": "101AH."
      },
      "titleAr": "مسائل المحاضرة وشيت الدكتور",
      "openingQuestion": "تبدأ المسألة منين؟",
      "subheadingAr": "أشهر الغلطات",
      "termTitleAr": "معطيات المسائل",
      "leadFigure": null,
      "pastRefs": [
        "final-dec-2025-q3-a-1",
        "final-dec-2025-q3-a-2"
      ],
      "groups": []
    }
  ],
  "slides": [
    {
      "num": 1,
      "topicId": "components",
      "title": "Course source",
      "nbPages": [
        1,
        2
      ],
      "points": [
        {
          "term": "Course source",
          "desc": "النطاق اللي علينا يبدأ بـ3.1 ويقف قبل 3.5. العناوين اللي في فهرس الفصل مش كلها في المقرر."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Study sections 3.1 through 3.4 only.",
            "ar": "النطاق اللي علينا يبدأ بـ3.1 ويقف قبل 3.5. العناوين اللي في فهرس الفصل مش كلها في المقرر."
          }
        ]
      }
    },
    {
      "num": 2,
      "topicId": "components",
      "title": "Top-level view",
      "nbPages": [
        1,
        2
      ],
      "points": [
        {
          "term": "Top-level view",
          "desc": "بنمشي من شكل الوحدات، لشغلها، لطريق الربط بينها."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Start with components, then functions, interconnections and the system bus.",
            "ar": "بنمشي من شكل الوحدات، لشغلها، لطريق الربط بينها."
          }
        ]
      }
    },
    {
      "num": 3,
      "topicId": "components",
      "title": "von Neumann concepts",
      "nbPages": [
        2,
        3
      ],
      "points": [
        {
          "term": "von Neumann concepts",
          "desc": "الـAddress بيختار Location، مش بيفرض نوع المحتوى."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Memory locations are selected by address, not by the type of stored data.",
            "ar": "الـAddress بيختار Location، مش بيفرض نوع المحتوى."
          }
        ]
      }
    },
    {
      "num": 4,
      "topicId": "components",
      "title": "Hardware and software approaches",
      "nbPages": [
        3,
        4
      ],
      "points": [
        {
          "term": "Hardware and software approaches",
          "desc": "في الرسم فوق الـWiring محدّد تسلسل الشغل. تحت، الـInstruction Interpreter بيطلّع Control Signals تناسب الأكواد اللي بتتغيّر."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Software supplies instruction codes to an interpreter that generates control signals.",
            "ar": "في الرسم فوق الـWiring محدّد تسلسل الشغل. تحت، الـInstruction Interpreter بيطلّع Control Signals تناسب الأكواد اللي بتتغيّر."
          }
        ]
      }
    },
    {
      "num": 5,
      "topicId": "components",
      "title": "Software, memory and I/O",
      "nbPages": [
        4
      ],
      "points": [
        {
          "term": "Software, memory and I/O",
          "desc": "وحدة الإدخال تحوّل اللي داخل للشكل اللي الجهاز يشتغل بيه، ووحدة الإخراج تبلّغ النتيجة. الـMemory بتمسك الـInstructions والـData."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Input supplies instructions or data, memory holds them and output delivers results.",
            "ar": "وحدة الإدخال تحوّل اللي داخل للشكل اللي الجهاز يشتغل بيه، ووحدة الإخراج تبلّغ النتيجة. الـMemory بتمسك الـInstructions والـData."
          }
        ]
      }
    },
    {
      "num": 6,
      "topicId": "registers",
      "title": "Address and buffer registers",
      "nbPages": [
        4,
        5
      ],
      "points": [
        {
          "term": "Address and buffer registers",
          "desc": "فرّق بين اختيار المكان ونقل الـWord، سواء كان التعامل مع الـMemory أو مع الـI/O."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Address registers select locations; buffer registers hold transferred data.",
            "ar": "فرّق بين اختيار المكان ونقل الـWord، سواء كان التعامل مع الـMemory أو مع الـI/O."
          }
        ]
      }
    },
    {
      "num": 7,
      "topicId": "registers",
      "title": "Top-level CPU, memory and I/O",
      "nbPages": [
        5
      ],
      "points": [
        {
          "term": "Top-level CPU, memory and I/O",
          "desc": "شكل 3.2 بيجمع الـCPU والـMemory والـI/O على نفس طريق الربط ويوضح مكان الـRegisters والـBuffers."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "An I/O module exchanges data with external devices through its own buffers and ports.",
            "ar": "شكل 3.2 بيجمع الـCPU والـMemory والـI/O على نفس طريق الربط ويوضح مكان الـRegisters والـBuffers."
          }
        ]
      }
    },
    {
      "num": 8,
      "topicId": "cycle",
      "title": "Basic cycle",
      "nbPages": [
        5,
        6
      ],
      "points": [
        {
          "term": "Basic cycle",
          "desc": "شكل 3.3 فيه حلقة: Fetch ثم Execute. تفضل راجعة لأولها إلا لو حصل Halt."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Fetch, execute and repeat unless halted.",
            "ar": "شكل 3.3 فيه حلقة: Fetch ثم Execute. تفضل راجعة لأولها إلا لو حصل Halt."
          }
        ]
      }
    },
    {
      "num": 9,
      "topicId": "cycle",
      "title": "Fetch",
      "nbPages": [
        5,
        6
      ],
      "points": [
        {
          "term": "Fetch",
          "desc": "طول الـInstruction وطريقة العنونة بيحددوا مقدار الزيادة في الـPC."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Advance the PC to the next sequential instruction, not necessarily by one byte.",
            "ar": "طول الـInstruction وطريقة العنونة بيحددوا مقدار الزيادة في الـPC."
          }
        ]
      }
    },
    {
      "num": 10,
      "topicId": "cycle",
      "title": "Processor actions",
      "nbPages": [
        6
      ],
      "points": [
        {
          "term": "Processor actions",
          "desc": "الـControl Transfer يغيّر المكان اللي هنعمل منه Fetch بعد كده."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Control instructions can change the sequence of execution.",
            "ar": "الـControl Transfer يغيّر المكان اللي هنعمل منه Fetch بعد كده."
          }
        ]
      }
    },
    {
      "num": 11,
      "topicId": "problems",
      "title": "Hypothetical machine format",
      "nbPages": [
        6,
        7
      ],
      "points": [
        {
          "term": "Hypothetical machine format",
          "desc": "شكل 3.4 ده جهاز 16-bit. ما تخلطش شكله مع كلمة الـ40 bits بتاعة IAS في شابتر 1."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "One 16-bit instruction has a 4-bit opcode and a 12-bit address.",
            "ar": "شكل 3.4 ده جهاز 16-bit. ما تخلطش شكله مع كلمة الـ40 bits بتاعة IAS في شابتر 1."
          }
        ]
      }
    },
    {
      "num": 12,
      "topicId": "problems",
      "title": "Program execution trace",
      "nbPages": [
        7,
        8
      ],
      "points": [
        {
          "term": "Program execution trace",
          "desc": "شكل 3.5 فيه ست لقطات لثلاث Instructions. تقدر تقارنها بخطوات مثال المحاضرة تحت Worked Problems."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "The lecture trace loads, adds and stores; only the final store changes data memory.",
            "ar": "شكل 3.5 فيه ست لقطات لثلاث Instructions. تقدر تقارنها بخطوات مثال المحاضرة تحت Worked Problems."
          }
        ]
      }
    },
    {
      "num": 13,
      "topicId": "states",
      "title": "Instruction cycle states",
      "nbPages": [
        8,
        9,
        10
      ],
      "points": [
        {
          "term": "Instruction cycle states",
          "desc": "الـPDP-11 يقدر يتعامل مع أكتر من Operand. تكرار قراءة الـOperands مش معناه Fetch لـInstruction جديدة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Fetching multiple operands does not start a new instruction cycle.",
            "ar": "الـPDP-11 يقدر يتعامل مع أكتر من Operand. تكرار قراءة الـOperands مش معناه Fetch لـInstruction جديدة."
          }
        ]
      }
    },
    {
      "num": 14,
      "topicId": "interrupts",
      "title": "Classes of interrupts",
      "nbPages": [
        10
      ],
      "points": [
        {
          "term": "Classes of interrupts",
          "desc": "صنّف الحدث بالسبب. خلّي Timer وProgram منفصلين عن I/O وHardware Failure."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Program, timer, I/O and hardware failure are the four classes.",
            "ar": "صنّف الحدث بالسبب. خلّي Timer وProgram منفصلين عن I/O وHardware Failure."
          }
        ]
      }
    },
    {
      "num": 15,
      "topicId": "interrupts",
      "title": "Transfer of control",
      "nbPages": [
        10,
        11,
        12,
        13
      ],
      "points": [
        {
          "term": "Transfer of control",
          "desc": "شكل 3.8 بيوضح إن اللي بيحصل Transfer مؤقت من الـProgram للـHandler وبعدها رجوع."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "The interrupt handler runs temporarily; the interrupted program subsequently resumes.",
            "ar": "شكل 3.8 بيوضح إن اللي بيحصل Transfer مؤقت من الـProgram للـHandler وبعدها رجوع."
          }
        ]
      }
    },
    {
      "num": 16,
      "topicId": "interrupts",
      "title": "Instruction cycle with interrupts",
      "nbPages": [
        12,
        13,
        14
      ],
      "points": [
        {
          "term": "Instruction cycle with interrupts",
          "desc": "في شكل 3.9 الـCPU يفحص الـPending Interrupt بعد الـExecute لو الـInterrupts مسموحة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "The interrupt check occurs at an instruction boundary.",
            "ar": "في شكل 3.9 الـCPU يفحص الـPending Interrupt بعد الـExecute لو الـInterrupts مسموحة."
          }
        ]
      }
    },
    {
      "num": 17,
      "topicId": "interrupts",
      "title": "Short I/O wait",
      "nbPages": [
        11,
        12,
        13,
        14,
        15
      ],
      "points": [
        {
          "term": "Short I/O wait",
          "desc": "شكل التوقيت بيفصل وقت الـCPU عن وقت الـDevice. الـCPU يقدر يشتغل بدل انتظار الـI/O."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Useful CPU work may overlap a short I/O operation.",
            "ar": "شكل التوقيت بيفصل وقت الـCPU عن وقت الـDevice. الـCPU يقدر يشتغل بدل انتظار الـI/O."
          }
        ]
      }
    },
    {
      "num": 18,
      "topicId": "interrupts",
      "title": "Long I/O wait",
      "nbPages": [
        14,
        15,
        16
      ],
      "points": [
        {
          "term": "Long I/O wait",
          "desc": "لو طلب I/O تاني محتاج جهاز لسه مشغول، الـProgram ممكن يستنّى رغم وجود Interrupts."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "A later request can still have to wait for an outstanding I/O operation.",
            "ar": "لو طلب I/O تاني محتاج جهاز لسه مشغول، الـProgram ممكن يستنّى رغم وجود Interrupts."
          }
        ]
      }
    },
    {
      "num": 19,
      "topicId": "interrupts",
      "title": "Interrupt check and interrupt state",
      "nbPages": [
        16,
        17
      ],
      "points": [
        {
          "term": "Interrupt check and interrupt state",
          "desc": "شكل 3.12 بيضيف Interrupt Check وInterrupt لحالات الدورة. لو مفيش طلب نكمّل الـFetch العادي."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "A pending enabled interrupt transfers execution to the handler; otherwise fetch the next instruction.",
            "ar": "شكل 3.12 بيضيف Interrupt Check وInterrupt لحالات الدورة. لو مفيش طلب نكمّل الـFetch العادي."
          }
        ]
      }
    },
    {
      "num": 20,
      "topicId": "priority",
      "title": "Multiple interrupts",
      "nbPages": [
        16,
        17,
        18
      ],
      "points": [
        {
          "term": "Multiple interrupts",
          "desc": "شكل 3.13 بيقارن بين الطلبات اللي بتستنّى والطلب الأعلى اللي يقدر يقطع الأقل."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Sequential service finishes one handler; nested service allows priority preemption.",
            "ar": "شكل 3.13 بيقارن بين الطلبات اللي بتستنّى والطلب الأعلى اللي يقدر يقطع الأقل."
          }
        ]
      }
    },
    {
      "num": 21,
      "topicId": "problems",
      "title": "Timed priority example",
      "nbPages": [
        16,
        17,
        18,
        19
      ],
      "points": [
        {
          "term": "Timed priority example",
          "desc": "شكل 3.14 بيخلّي الـDisk يستنى الـCommunications حتى لو جه قبل ما الـCommunications يخلص."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "At t = 20 the disk request is pending; it starts at t = 25.",
            "ar": "شكل 3.14 بيخلّي الـDisk يستنى الـCommunications حتى لو جه قبل ما الـCommunications يخلص."
          }
        ]
      }
    },
    {
      "num": 22,
      "topicId": "transfers",
      "title": "I/O function and DMA",
      "nbPages": [
        19
      ],
      "points": [
        {
          "term": "I/O function and DMA",
          "desc": "الـI/O Module ينقل مع الـCPU أو مباشرة مع الـMemory بعد إذن الـCPU."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "DMA relieves the processor of per-word transfers between I/O and memory.",
            "ar": "الـI/O Module ينقل مع الـCPU أو مباشرة مع الـMemory بعد إذن الـCPU."
          }
        ]
      }
    },
    {
      "num": 23,
      "topicId": "transfers",
      "title": "Computer modules",
      "nbPages": [
        20,
        21
      ],
      "points": [
        {
          "term": "Computer modules",
          "desc": "شكل 3.15 بيفصّل اللي داخل وخارج من كل Module، وبينهم Addresses وControl Signals ووصلات Data."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Memory, CPU and I/O have different external signal and data paths.",
            "ar": "شكل 3.15 بيفصّل اللي داخل وخارج من كل Module، وبينهم Addresses وControl Signals ووصلات Data."
          }
        ]
      }
    },
    {
      "num": 24,
      "topicId": "transfers",
      "title": "Required transfers",
      "nbPages": [
        20,
        21
      ],
      "points": [
        {
          "term": "Required transfers",
          "desc": "اتجاه النقل بيتسمّى من المصدر للوجهة. حركة الـDMA بين الـMemory والـI/O في أي اتجاه من غير نسخة يعدّي بيها الـCPU."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "An interconnection supports all five categories of transfer.",
            "ar": "اتجاه النقل بيتسمّى من المصدر للوجهة. حركة الـDMA بين الـMemory والـI/O في أي اتجاه من غير نسخة يعدّي بيها الـCPU."
          }
        ]
      }
    },
    {
      "num": 25,
      "topicId": "bus",
      "title": "Shared transmission medium",
      "nbPages": [
        21,
        22
      ],
      "points": [
        {
          "term": "Shared transmission medium",
          "desc": "الـBus مش وصلة منفصلة لكل جهاز. مشاركة المسار هي سبب الاحتياج لتنظيم حق الاستخدام."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Only one module can successfully transmit over the same shared lines at a time.",
            "ar": "الـBus مش وصلة منفصلة لكل جهاز. مشاركة المسار هي سبب الاحتياج لتنظيم حق الاستخدام."
          }
        ]
      }
    },
    {
      "num": 26,
      "topicId": "bus",
      "title": "Data bus width",
      "nbPages": [
        22
      ],
      "points": [
        {
          "term": "Data bus width",
          "desc": "لو عدد الـBits أكبر من عرض الـBus هنقسم الشغل على أكتر من نقلة."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Bus width determines the amount of data transferred at one time.",
            "ar": "لو عدد الـBits أكبر من عرض الـBus هنقسم الشغل على أكتر من نقلة."
          }
        ]
      }
    },
    {
      "num": 27,
      "topicId": "bus",
      "title": "Address and control",
      "nbPages": [
        22,
        23
      ],
      "points": [
        {
          "term": "Address and control",
          "desc": "الـHigh-order Address Bits ممكن تختار الـModule، والباقي يحدد مكان جواه. الـControl فيه Timing وفيه Commands."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "Address selects; command specifies the operation; timing indicates when signals are valid.",
            "ar": "الـHigh-order Address Bits ممكن تختار الـModule، والباقي يحدد مكان جواه. الـControl فيه Timing وفيه Commands."
          }
        ]
      }
    },
    {
      "num": 28,
      "topicId": "bus",
      "title": "Bus interconnection scheme",
      "nbPages": [
        22,
        23
      ],
      "points": [
        {
          "term": "Bus interconnection scheme",
          "desc": "شكل 3.16 بيبيّن تلات مجموعات خطوط مشتركة. بنقف قبل عنوان 3.5 في صفحة 102."
        }
      ],
      "depth": {
        "paragraphs": []
      },
      "notebook": {
        "lines": [
          {
            "en": "The system bus provides data, address and control lines; power lines may also be present.",
            "ar": "شكل 3.16 بيبيّن تلات مجموعات خطوط مشتركة. بنقف قبل عنوان 3.5 في صفحة 102."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Computer Components and Stored Programs",
      "تلات أفكار لفون نيومان: الأوامر والـData في Memory واحدة، والوصول بالعنوان، والتنفيذ بالترتيب.\nالـ**Hardwired Program** ترتيبه في الأسلاك، والـSoftware ترتيبه في الكود.",
      "Change the code, not the wiring: that is the idea of a stored program."
    ],
    [
      "CPU Registers and I/O Buffers",
      "تلات أزواج: الـPC والـIR للأوامر، والـMAR والـMBR للـMemory، والـI/O AR والـI/O BR للأجهزة.\nفي كل زوج واحد للعنوان وواحد للمحتوى.",
      "Each pair has one register for the address and one for the contents."
    ],
    [
      "Fetch and Execute",
      "الـInstruction Cycle خطوتين: **Fetch** نجيب الأمر من عنوان الـPC للـIR ونزوّد الـPC. و**Execute** ننفّذ المطلوب.\nوبعدها نرجع للأول، إلا لو جه HALT.",
      "Fetch the next instruction, execute it, and repeat until the program halts."
    ],
    [
      "Instruction Cycle States",
      "سبع خطوات. تلاتة للأمر: IAC وIF وIOD. وأربعة للقيم: OAC وOF وDO وOS.\nالـOAC بتطلّع عنوان، والـOF بتجيب القيمة.",
      "Three states handle the instruction and four handle the operands."
    ],
    [
      "Interrupts and the Interrupt Cycle",
      "الـ**Interrupt** بيستغل وقت الـCPU: يكمّل شغله، والجهاز يناديه لما يخلّص.\nأربع أنواع: Program وTimer وI/O وHardware Failure. والنوع بيتحدد من السبب.",
      "The device calls the processor when it is ready, so the processor does not waste time waiting."
    ],
    [
      "Sequential and Nested Interrupts",
      "**Sequential**: نخلّص اللي في إيدنا، وبعدها نشوف اللي مستنّي.\n**Nested**: الأولوية الأعلى تقطع الأقل، واللي اتقطع يكمّل الباقي بتاعه.",
      "Sequential: finish first, then the next. Nested: higher priority goes first."
    ],
    [
      "I/O and Interconnection Structures",
      "خمس أنواع نقل: Memory مع الـCPU في الاتجاهين، وI/O مع الـCPU في الاتجاهين، وI/O مع الـMemory مباشرة وده الـDMA.",
      "Four transfers go through the processor; DMA goes directly between I/O and memory."
    ],
    [
      "Bus Interconnection and Control Lines",
      "الـBus تلات مجموعات: Data للقيمة، وAddress للمكان، وControl للأمر والتوقيت.\nعرض الـData بيحدد حجم النقلة، وعرض الـAddress بيحدد أقصى حجم للـMemory.",
      "Data lines carry the value, address lines choose the place, control lines say what to do and when."
    ],
    [
      "Worked Problems",
      "في الـTrace كل أمر سطرين: Fetch بيغيّر الـIR والـPC، وExecute بيغيّر الـAC أو الـMemory.\nفي الـTimeline عند كل وصول قارن الأولوية، واللي اتقطع يكمّل الباقي.",
      "Trace: one line for fetch and one for execute. Timeline: compare priorities at each arrival."
    ]
  ],
  "subtitleAr": "وظائف الكمبيوتر والربط بين أجزائه",
  "overview": {
    "title": "How the CPU runs a program",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "في Chapter 1 عرفنا إن البرنامج متخزّن في الـMemory والـCPU بينفّذه. هنا هنمشي مع أمر واحد من أول ما الـCPU يجيبه لحد ما نتيجته تتكتب، ونشوف كل Register بيعمل إيه في السكة.",
      "بعد كده هنشوف الـInterrupts: الجهاز بينبّه الـCPU إزاي، والـCPU بيسيب شغله ويرجعله إزاي. وفي الآخر الـBus اللي كل الأجزاء بتتكلم عليه."
    ],
    "english": "Follow one instruction from fetch to result, then see how interrupts and the bus work."
  },
  "figures": {
    "3.1": {
      "number": "3.1",
      "title": "Hardware and software approaches"
    },
    "3.2": {
      "number": "3.2",
      "title": "Top-level computer components"
    },
    "3.3": {
      "number": "3.3",
      "title": "Basic instruction cycle"
    },
    "3.4": {
      "number": "3.4",
      "title": "Hypothetical machine format"
    },
    "3.5": {
      "number": "3.5",
      "title": "Program execution trace"
    },
    "3.6": {
      "number": "3.6",
      "title": "Instruction cycle state diagram"
    },
    "3.7": {
      "number": "3.7",
      "title": "Program flow with and without interrupts"
    },
    "3.8": {
      "number": "3.8",
      "title": "Transfer of control via interrupts"
    },
    "3.9": {
      "number": "3.9",
      "title": "Instruction cycle with interrupts"
    },
    "3.10": {
      "number": "3.10",
      "title": "Short I/O wait"
    },
    "3.11": {
      "number": "3.11",
      "title": "Long I/O wait"
    },
    "3.12": {
      "number": "3.12",
      "title": "Cycle states with interrupts"
    },
    "3.13": {
      "number": "3.13",
      "title": "Sequential and nested service"
    },
    "3.14": {
      "number": "3.14",
      "title": "Nested interrupt timing"
    },
    "3.15": {
      "number": "3.15",
      "title": "Computer module interfaces"
    },
    "3.16": {
      "number": "3.16",
      "title": "Bus interconnection scheme"
    }
  },
  "videoCoverage": {
    "note": "الفيديوهات بتساعد في دورة تنفيذ الأمر والـInterrupts والـBus. حل مسألتين 3.8 و3.9 بأرقام الدكتور موجود هنا في جزء المسائل.",
    "videos": [
      {
        "title": "Chapter 3 · Computer components → instruction execution",
        "originalTitle": "COA |Chapter 03 A Top-level View of Computer Function And Interconnection  Part 01 بالعربي",
        "scopeLabel": "Computer components → instruction execution",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "45:22",
        "url": "https://www.youtube.com/watch?v=4wSaGD1trZw"
      },
      {
        "title": "Chapter 3 · Interrupt events → interrupt handling",
        "originalTitle": "COA |Chapter 03  Part 02 | Interrupt بالعربي",
        "scopeLabel": "Interrupt events → interrupt handling",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "43:40",
        "url": "https://www.youtube.com/watch?v=r0aiAc-_diQ"
      },
      {
        "title": "Chapter 3 · System interconnection → introduction to buses",
        "originalTitle": "COA |Chapter 03  Part 03 |  Intro to Buses بالعربي",
        "scopeLabel": "System interconnection → introduction to buses",
        "author": "Prof. Mostafa A. Elhosseini",
        "language": "عربي",
        "duration": "25:37",
        "url": "https://www.youtube.com/watch?v=Q16xDUx7BZQ"
      }
    ]
  },
  "problemsId": "problems"
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['3'] = {
  "id": "3",
  "lectureId": "2",
  "title": "Chapter 3 · Computer Function and Interconnection",
  "shortTitle": "Chapter 3 · Computer Function and Interconnection",
  "shortTab": "Chapter 3",
  "kicker": "CS221 · Chapter 3 · §§3.1–3.4",
  "lessonUrl": "lesson.html?lecture=2",
  "summaryUrl": "summary.html?lecture=2",
  "questions": [
    {
      "id": "c3-dr-1",
      "topicId": "components",
      "group": "doctor",
      "num": "3.1",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "What are the three key concepts on which the von Neumann architecture is based?",
      "whyPoints": [
        "ابدأ بالمكان المشترك، وبعده طريقة تحديد المكان، وبعدين ترتيب التنفيذ."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 1,
      "origin": "Sections 3.1–3.4 · Computer Components and Stored Programs",
      "modelAnswerEn": [
        "Instructions and data share the same read-write memory.",
        "Memory is addressed by location, regardless of the type of its contents.",
        "Instructions execute in sequence unless the program explicitly changes that sequence."
      ]
    },
    {
      "id": "c3-dr-2",
      "topicId": "components",
      "group": "doctor",
      "num": "3.2",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "What, in general terms, is the hardwired program (programming in hardware)?",
      "whyPoints": [
        "ما تكتفيش بكلمة Hardware. اللي بيفرق هو إن التوصيلات نفسها بتحدد تسلسل الشغل."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 1,
      "origin": "Sections 3.1–3.4 · Computer Components and Stored Programs",
      "modelAnswerEn": [
        "The sequence of operations is fixed by the arrangement and interconnection of hardware logic circuits. Changing the program requires changing the hardware configuration."
      ]
    },
    {
      "id": "c3-dr-3",
      "topicId": "registers",
      "group": "doctor",
      "num": "3.3",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "What is the function of each CPU register: MAR, MBR, I/O BR, I/O AR, PC, and IR?",
      "whyPoints": [
        "لكل Register اكتب هل بيشيل Address ولا Contents، وبيتعامل مع Memory ولا I/O ولا الـInstruction Stream."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 6,
      "origin": "Sections 3.1–3.4 · CPU Registers and I/O Buffers",
      "modelAnswerEn": [
        "MAR: Specifies the address of the next memory read or write.",
        "MBR: Holds data to be written to memory or receives data read from memory.",
        "I/O BR: Temporarily holds data exchanged between the CPU and an I/O module.",
        "I/O AR: Specifies the I/O device or port for the transfer.",
        "PC: Holds the address of the next instruction to be fetched.",
        "IR: Holds the instruction being decoded or executed."
      ]
    },
    {
      "id": "c3-dr-4",
      "topicId": "cycle",
      "group": "doctor",
      "num": "3.4",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "Briefly describe the basic instruction cycle.",
      "whyPoints": [
        "ده الـBasic Cycle. تفاصيل حساب عناوين الـOperands مطلوبة في السؤال اللي بعده مش هنا."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 8,
      "origin": "Sections 3.1–3.4 · Fetch and Execute",
      "modelAnswerEn": [
        "Fetch the instruction addressed by the PC into the IR and advance the PC.",
        "Decode and execute the instruction, then fetch the next instruction unless execution halts."
      ]
    },
    {
      "id": "c3-dr-5",
      "topicId": "states",
      "group": "doctor",
      "num": "3.5",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "Briefly describe what happens at each state of the Instruction Cycle State Diagram.",
      "whyPoints": [
        "السبع أسامي لوحدهم مش المطلوب. ضيف لكل اسم فعل صغير، وافتكر إن الـOAC ينفع يتكرر للـDestination."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 13,
      "origin": "Sections 3.1–3.4 · Instruction Cycle States",
      "modelAnswerEn": [
        "Instruction address calculation (IAC): Determine the address of the next instruction.",
        "Instruction fetch (IF): Read the instruction from memory into the processor.",
        "Instruction operation decoding (IOD): Decode the instruction to identify the operation and its operands.",
        "Operand address calculation (OAC): Determine the address of an input operand or output destination.",
        "Operand fetch (OF): Fetch the operand from memory or I/O when required.",
        "Data operation (DO): Perform the specified operation on the operands.",
        "Operand store (OS): Write the result to its destination in memory or I/O."
      ]
    },
    {
      "id": "c3-dr-6",
      "topicId": "interrupts",
      "group": "doctor",
      "num": "3.6",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "What is the purpose of an interrupt?",
      "whyPoints": [
        "الـInterrupt مش مجرد إيقاف، المهم إن الحدث يتخدم وإن الـProgram يكمل."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 14,
      "origin": "Sections 3.1–3.4 · Interrupts and the Interrupt Cycle",
      "modelAnswerEn": [
        "An interrupt temporarily transfers control to a handler so that an event can be serviced. The interrupted program then resumes. For I/O this avoids unnecessary CPU waiting."
      ]
    },
    {
      "id": "c3-dr-7",
      "topicId": "interrupts",
      "group": "doctor",
      "num": "3.7",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "List and briefly explain four classes of interrupts.",
      "whyPoints": [
        "في كل سطر اذكر السبب، مش اسم الجهاز بس. Division by zero سببه تنفيذ الـInstruction، وParity error عطل Hardware."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 14,
      "origin": "Sections 3.1–3.4 · Interrupts and the Interrupt Cycle",
      "modelAnswerEn": [
        "Program interrupt: Generated by a condition resulting from instruction execution, such as division by zero.",
        "Timer interrupt: Generated by a timer so the operating system can perform regular tasks.",
        "I/O interrupt: Generated by an I/O module to signal readiness, completion, or an I/O error.",
        "Hardware failure interrupt: Generated by hardware failure, such as a power failure or memory parity error."
      ]
    },
    {
      "id": "c3-dr-8",
      "topicId": "problems",
      "group": "doctor",
      "num": "3.8",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "A 16-bit machine uses a 4-bit opcode and a 12-bit address (sign-and-magnitude numbers). PC = 215H and AC = 0000H. Opcodes: 3 = LOAD, 4 = STORE, 7 = ADD. M[215] = 3400, M[216] = 7401, M[217] = 4401, M[400] = 0012, M[401] = 1008 (all hex). Show memory and CPU registers for three fetch/execute cycles.",
      "whyPoints": [
        "اقرا الجدول سطر بعد سطر. كل Fetch بيغيّر PC وIR؛ الـSTORE هو اللي غيّر 401. خطوات فك كل Opcode موجودة في المسألة."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 11,
      "origin": "Sections 3.1–3.4 · Worked Problems",
      "modelAnswerEn": [
        "All values are hexadecimal. Cycle / phase | PC | IR | AC | M[400] | M[401]",
        "1 · Fetch | 216 | 3400 | 0000 | 0012 | 1008",
        "1 · Execute | 216 | 3400 | 0012 | 0012 | 1008",
        "2 · Fetch | 217 | 7401 | 0012 | 0012 | 1008",
        "2 · Execute | 217 | 7401 | 101A | 0012 | 1008",
        "3 · Fetch | 218 | 4401 | 101A | 0012 | 1008",
        "3 · Execute | 218 | 4401 | 101A | 0012 | 101A",
        "Final: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged."
      ],
      "workedId": "sheet-38"
    },
    {
      "id": "c3-dr-9",
      "topicId": "problems",
      "group": "doctor",
      "num": "3.9",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "The user program starts at 0 and needs 20 CPU units. Printer, disk, and communications priorities are 1, 3, and 6. Printer arrives at 6, communications at 9, and disk at 18. Each ISR needs 10 units. Find each ISR’s start and end, and the total elapsed time. Repeat for equal priorities.",
      "whyPoints": [
        "ما تكتبش وقت وصول الـDisk كأنه وقت بداية خدمته. قارن أولويته باللي شغّال وقت 18."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 11,
      "origin": "Sections 3.1–3.4 · Worked Problems",
      "modelAnswerEn": [
        "Nested: User 0–6; Printer 6–9; Communications 9–19; Disk 19–29; Printer 29–36; User 36–50.",
        "ISR first start / final end: Printer 6/36; Communications 9/19; Disk 19/29.",
        "Equal priorities (nonpreemptive, arrival order): Printer 6–16; Communications 16–26; Disk 26–36. User runs 0–6 and 36–50.",
        "Neglect switching overhead. User CPU time = 20; elapsed time = 50 in either case."
      ],
      "workedId": "sheet-39"
    },
    {
      "id": "c3-dr-10",
      "topicId": "priority",
      "group": "doctor",
      "num": "3.10",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "What is the difference between sequential interrupt processing and nested interrupt processing?",
      "whyPoints": [
        "في Sequential طلب جديد يستنّى. في Nested لازم الجديد يبقى أعلى عشان يقطع اللي شغّال."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 20,
      "origin": "Sections 3.1–3.4 · Sequential and Nested Interrupts",
      "modelAnswerEn": [
        "Complete the current handler before servicing another pending interrupt.",
        "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes."
      ]
    },
    {
      "id": "c3-dr-11",
      "topicId": "bus",
      "group": "doctor",
      "num": "3.11",
      "source": "Dr. Nabil Lashin · Sheet 3",
      "q": "List 10 typical control lines and explain their functions.",
      "whyPoints": [
        "قسّمهم أربع أوامر Read/Write، ثم Transfer ACK، ثم Request/Grant للـBus وRequest/ACK للـInterrupt، وآخر واحدة Clock."
      ],
      "hint": "",
      "examKind": "doctor",
      "type": "essay",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "modelAnswerEn": [
        "Memory read: Put the addressed memory contents on the bus.",
        "Memory write: Write bus data to the addressed memory location.",
        "I/O read: Put data from the addressed I/O port on the bus.",
        "I/O write: Send bus data to the addressed I/O port.",
        "Transfer ACK: Acknowledge that data have been placed on or accepted from the bus.",
        "Bus request: Request control of the bus.",
        "Bus grant: Grant the requesting module control of the bus.",
        "Interrupt request: Signal a pending interrupt.",
        "Interrupt ACK: Indicate that the pending interrupt has been recognized.",
        "Clock: Synchronize operations."
      ]
    },
    {
      "id": "c3-mid-3",
      "topicId": "components",
      "group": "mid",
      "num": "3",
      "source": "Current midterm · Part I",
      "q": "What is the defining principle of a stored-program (von Neumann) computer?",
      "whyPoints": [
        "الكلمة المهمة stored-program. الـProgram متخزّن في الـMemory مع الـData، مش متوصل في الدواير."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "mcq",
      "slide": 1,
      "origin": "Sections 3.1–3.4 · Computer Components and Stored Programs",
      "options": [
        "Instructions are hardwired into fixed logic gates",
        "Data and instructions are stored together in a single read-write main memory",
        "Separate memories are physically isolated for code and data",
        "Programs execute directly from secondary tape storage"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-mid-4",
      "topicId": "registers",
      "group": "mid",
      "num": "4",
      "source": "Current midterm · Part I",
      "q": "Which CPU register holds the memory address of the next instruction to be fetched?",
      "whyPoints": [
        "السؤال مش عن أي Memory Access، ده عنوان الـInstruction الجاية تحديدًا."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "mcq",
      "slide": 6,
      "origin": "Sections 3.1–3.4 · CPU Registers and I/O Buffers",
      "options": [
        "Instruction Register (IR)",
        "Memory Buffer Register (MBR)",
        "Program Counter (PC)",
        "Program Status Word (PSW)"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-mid-7",
      "topicId": "states",
      "group": "mid",
      "num": "7",
      "source": "Current midterm · Part I",
      "q": "During an indirect cycle, the CPU fetches the effective address of an operand from memory before executing the instruction.",
      "whyPoints": [
        "دي من ميد السنة، ومكمّلة لموضوع الـAddress في Chapter 14. اللي رجع هنا عنوان بنستخدمه عشان نوصل للـOperand، مش قيمة الـOperand نفسها."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "tf",
      "slide": 13,
      "origin": "Sections 3.1–3.4 · Instruction Cycle States",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "c3-mid-8",
      "topicId": "interrupts",
      "group": "mid",
      "num": "8",
      "source": "Current midterm · Part I",
      "q": "An arithmetic overflow or division by zero generates a timer interrupt rather than a program interrupt.",
      "whyPoints": [
        "السبب طالع من تنفيذ الـInstruction، يبقى Program Interrupt. الـTimer مش مسؤول عن نتيجة الحساب."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "tf",
      "slide": 14,
      "origin": "Sections 3.1–3.4 · Interrupts and the Interrupt Cycle",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-mid-10",
      "topicId": "bus",
      "group": "mid",
      "num": "10",
      "source": "Current midterm · Part I",
      "q": "Increasing the number of address lines increases the maximum physical memory capacity the CPU can address.",
      "whyPoints": [
        "مع ثبات حجم الـLocation، كل Address Bit زيادة بتضاعف عدد العناوين الممكنة. ده حد أقصى مش وعد إن الـMemory مركّبة فعلًا."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "tf",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "c3-mid-12",
      "topicId": "cycle",
      "group": "mid",
      "num": "12",
      "source": "Current midterm · Part II",
      "q": "Describe the data flow during the fetch cycle and the interrupt cycle.",
      "whyPoints": [
        "السؤال ده مشترك مع 14.4. في الـFetch بنجيب الـInstruction؛ في الـInterrupt الأول نحفظ نقطة الرجوع ونغيّر الـPC للـHandler."
      ],
      "hint": "",
      "examKind": "midterm",
      "type": "essay",
      "slide": 8,
      "origin": "Sections 3.1–3.4 · Fetch and Execute",
      "modelAnswerEn": [
        "Fetch: Copy PC to MAR; read memory into MBR, advance PC, and load IR from MBR.",
        "Interrupt: Save the return PC (and required status), load PC with the interrupt-handler address, and fetch the first handler instruction."
      ]
    },
    {
      "id": "c3-past-m23-1",
      "topicId": "bus",
      "group": "archive",
      "num": "1",
      "source": "Mid 2022/23 · Model 3",
      "q": "Which lines designate the source or destination of the data on the data bus?",
      "whyPoints": [
        "بتحدد المكان، يبقى Address. الـData Lines بتنقل المحتوى."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "Data lines",
        "Address lines",
        "Control lines",
        "Power lines"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-past-m23-3",
      "topicId": "interrupts",
      "group": "archive",
      "num": "3",
      "source": "Mid 2022/23 · Model 3",
      "q": "Which interrupt allows the operating system to perform certain functions on a regular basis?",
      "whyPoints": [
        "Regular basis معناها طلب دوري من الـTimer."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 14,
      "origin": "Sections 3.1–3.4 · Interrupts and the Interrupt Cycle",
      "options": [
        "I/O",
        "Hardware failure",
        "Timer",
        "Program"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-past-m23-6",
      "topicId": "bus",
      "group": "archive",
      "num": "6",
      "source": "Mid 2022/23 · Model 3",
      "q": "A byte-addressable memory has a capacity of 64 KiB. How many address bits are needed?",
      "whyPoints": [
        "ده 65536 Byte وكل Byte لها Address، فنحتاج 16 Bits. افتراض Byte-addressable موضّح عشان السؤال يبقى دقيق."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "16",
        "6",
        "8",
        "64"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "c3-past-m23-22",
      "topicId": "bus",
      "group": "archive",
      "num": "22",
      "source": "Mid 2022/23 · Model 3",
      "q": "Which control signal causes bus data to be placed in the addressed memory location?",
      "whyPoints": [
        "اتجاه النقل من الـBus للـMemory، يبقى Write."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "Memory chip",
        "Memory clock",
        "Memory write",
        "Memory read"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-past-m23-24",
      "topicId": "bus",
      "group": "archive",
      "num": "24",
      "source": "Mid 2022/23 · Model 3",
      "q": "Which control signal is used to synchronize operations?",
      "whyPoints": [
        "Synchronize يعني نظبّط التوقيت، مش نطلب Bus ولا نعمل Reset."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "Clock",
        "Bus grant",
        "Transfer ACK",
        "Reset"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "c3-past-m24-5",
      "topicId": "cycle",
      "group": "archive",
      "num": "1.5",
      "source": "Mid Nov 2024 · Model B",
      "q": "The term “fetch cycle” means _____ an instruction.",
      "whyPoints": [
        "الـFetch معناه نقرا الـInstruction من الـMemory."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 8,
      "origin": "Sections 3.1–3.4 · Fetch and Execute",
      "options": [
        "Executing",
        "Decoding",
        "Reading",
        "Writing"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-past-m24-6",
      "topicId": "registers",
      "group": "archive",
      "num": "1.6",
      "source": "Mid Nov 2024 · Model B",
      "q": "The contents of the memory location being read are placed in the _____ register.",
      "whyPoints": [
        "Contents بتشير للـWord اللي رجعت، مش للـAddress."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 6,
      "origin": "Sections 3.1–3.4 · CPU Registers and I/O Buffers",
      "options": [
        "PC",
        "AC",
        "MBR",
        "MAR"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-past-f21-34",
      "topicId": "registers",
      "group": "archive",
      "num": "34",
      "source": "Final 2020/21 · Model 3",
      "q": "Which register specifies the address in memory for the next read or write?",
      "whyPoints": [
        "Read or write مش معناها حصرًا Instruction Fetch. المطلوب الـMAR."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 6,
      "origin": "Sections 3.1–3.4 · CPU Registers and I/O Buffers",
      "options": [
        "MBR",
        "MAR",
        "AC",
        "IR"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-past-f21-37",
      "topicId": "components",
      "group": "archive",
      "num": "37",
      "source": "Final 2020/21 · Model 3",
      "q": "A binary number in a memory location can be interpreted as what?",
      "whyPoints": [
        "نفس الـBits ينفع تتفسر كـInstruction أو Data حسب الاستخدام."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 1,
      "origin": "Sections 3.1–3.4 · Computer Components and Stored Programs",
      "options": [
        "An instruction only",
        "Data only",
        "Either an instruction or data",
        "An address only"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-past-m23-17",
      "topicId": "transfers",
      "group": "archive",
      "num": "17",
      "source": "Mid 2022/23 · Model 3",
      "q": "Which component moves data between the computer and its external environment?",
      "whyPoints": [
        "الـI/O هو الحد اللي الـData بتعدّي منه بين الكمبيوتر وبرّه."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "mcq",
      "slide": 22,
      "origin": "Sections 3.1–3.4 · I/O and Interconnection Structures",
      "options": [
        "Main memory",
        "I/O",
        "Cache memory",
        "Registers"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-past-time",
      "topicId": "problems",
      "group": "archive",
      "num": "3(b)",
      "source": "Past paper · Q3(b) · year not shown",
      "q": "A printer interrupts at 6, communications at 9 and a disk at 18, with priorities 1, 6 and 3. Each ISR takes 10 units; user work takes 20. Find each ISR’s start/end and program completion time.",
      "whyPoints": [
        "نفس معطيات شيت 3.9. الورقة دي بتطلب الأولويات المختلفة بس؛ إعادة الحل بأولويات متساوية مطلوبة في الشيت."
      ],
      "hint": "",
      "examKind": "archive",
      "type": "essay",
      "slide": 11,
      "origin": "Sections 3.1–3.4 · Worked Problems",
      "modelAnswerEn": [
        "Printer: starts 6, ends 36 (runs 6–9 and 29–36).",
        "Communications: 9–19. Disk: 19–29.",
        "The user program finishes at 50, assuming no switching overhead."
      ],
      "workedId": "sheet-39"
    },
    {
      "id": "c3-pr-1",
      "topicId": "components",
      "group": "practice",
      "num": "1",
      "source": "Practice · authored, not a past exam",
      "q": "What changes when a software program is changed on the same general-purpose hardware?",
      "whyPoints": [
        "اللي بيتغير هو الأكواد وترتيبها، مش الوصلات."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 1,
      "origin": "Sections 3.1–3.4 · Computer Components and Stored Programs",
      "options": [
        "The wiring must be rebuilt",
        "The sequence of stored instruction codes changes",
        "The bus gains address lines",
        "Data can no longer be stored"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-2",
      "topicId": "registers",
      "group": "practice",
      "num": "2",
      "source": "Practice · authored, not a past exam",
      "q": "Which register temporarily holds data arriving from an I/O module?",
      "whyPoints": [
        "Temporary data مش عنوان جهاز؛ عشان كده نختار الـBuffer."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 6,
      "origin": "Sections 3.1–3.4 · CPU Registers and I/O Buffers",
      "options": [
        "I/O AR",
        "I/O BR",
        "MAR",
        "PC"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-3",
      "topicId": "cycle",
      "group": "practice",
      "num": "3",
      "source": "Practice · authored, not a past exam",
      "q": "A branch at address 149 transfers control to 182. Which location supplies the next instruction?",
      "whyPoints": [
        "الـBranch غيّر الـPC لـ182. قاعدة التتابع العادي مش هتمشي هنا."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 8,
      "origin": "Sections 3.1–3.4 · Fetch and Execute",
      "options": [
        "149",
        "150",
        "182",
        "183"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-pr-4",
      "topicId": "states",
      "group": "practice",
      "num": "4",
      "source": "Practice · authored, not a past exam",
      "q": "Which state computes the address without yet reading the operand value?",
      "whyPoints": [
        "حساب المكان خطوة، وجلب اللي فيه خطوة تانية."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 13,
      "origin": "Sections 3.1–3.4 · Instruction Cycle States",
      "options": [
        "Operand fetch",
        "Data operation",
        "Operand address calculation",
        "Operand store"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-pr-5",
      "topicId": "states",
      "group": "practice",
      "num": "5",
      "source": "Practice · authored, not a past exam",
      "q": "Must each instruction pass through each operand state exactly once?",
      "whyPoints": [
        "فيه حالات بتتخطى وحالات بتتكرر. عدد الـOperands والنتايج هو اللي يحدد."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "tf",
      "slide": 13,
      "origin": "Sections 3.1–3.4 · Instruction Cycle States",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-6",
      "topicId": "interrupts",
      "group": "practice",
      "num": "6",
      "source": "Practice · authored, not a past exam",
      "q": "After servicing an interrupt, why must the saved program counter be restored?",
      "whyPoints": [
        "حفظ الـPC هدفه نرجع للمكان الصح، مش نبدأ الـProgram من أوله."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 14,
      "origin": "Sections 3.1–3.4 · Interrupts and the Interrupt Cycle",
      "options": [
        "To repeat the entire program",
        "To continue from the correct return address",
        "To clear the timer",
        "To change bus width"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-7",
      "topicId": "priority",
      "group": "practice",
      "num": "7",
      "source": "Practice · authored, not a past exam",
      "q": "A disk request arrives at t = 18 while a higher-priority handler runs until t = 19. What happens at t = 18?",
      "whyPoints": [
        "وصول طلب أقل مش معناه خدمته في اللحظة نفسها."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 20,
      "origin": "Sections 3.1–3.4 · Sequential and Nested Interrupts",
      "options": [
        "Disk service begins immediately",
        "The disk request is discarded",
        "The disk request becomes pending",
        "The current handler restarts"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-pr-8",
      "topicId": "transfers",
      "group": "practice",
      "num": "8",
      "source": "Practice · authored, not a past exam",
      "q": "In a DMA block transfer, which pair exchanges the data without the CPU copying every word?",
      "whyPoints": [
        "الـCPU يبدأ أو يسمح، لكن مسار الـData هنا بين الـI/O والـMemory."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 22,
      "origin": "Sections 3.1–3.4 · I/O and Interconnection Structures",
      "options": [
        "IR and PC",
        "I/O module and main memory",
        "MAR and IR",
        "Control unit and ALU"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-9",
      "topicId": "bus",
      "group": "practice",
      "num": "9",
      "source": "Practice · authored, not a past exam",
      "q": "How many 32-bit data transfers are needed to fetch a 64-bit instruction?",
      "whyPoints": [
        "المطلوب نقلات Data. مش بنستنتج عدد الـClock Cycles من عرض الـBus لوحده."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "1",
        "2",
        "4",
        "64"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-10",
      "topicId": "bus",
      "group": "practice",
      "num": "10",
      "source": "Practice · authored, not a past exam",
      "q": "A byte-addressable 256-byte memory needs how many address bits?",
      "whyPoints": [
        "الـ8 Bits بيعملوا 256 عنوان مختلف؛ آخر عنوان رقمه 255."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 25,
      "origin": "Sections 3.1–3.4 · Bus Interconnection and Control Lines",
      "options": [
        "4",
        "8",
        "16",
        "256"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "c3-pr-11",
      "topicId": "problems",
      "group": "practice",
      "num": "11",
      "source": "Practice · authored, not a past exam",
      "q": "In Sheet Q3.8, immediately after ADD but before STORE, what is M[401]?",
      "whyPoints": [
        "الـADD غيّر الـAC بس. الـMemory ماتغيرتش لحد الـSTORE."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 11,
      "origin": "Sections 3.1–3.4 · Worked Problems",
      "options": [
        "101A",
        "0012",
        "1008",
        "4401"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "c3-pr-12",
      "topicId": "problems",
      "group": "practice",
      "num": "12",
      "source": "Practice · authored, not a past exam",
      "q": "In the lecture interrupt figure, what does t = 40 establish?",
      "whyPoints": [
        "الشكل مدّيناش إجمالي شغل الـUser، فمينفعش نستنتج وقت نهايته."
      ],
      "hint": "",
      "examKind": "practice",
      "type": "mcq",
      "slide": 11,
      "origin": "Sections 3.1–3.4 · Worked Problems",
      "options": [
        "The user program finishes",
        "The user program resumes",
        "The disk ISR starts",
        "The printer first interrupts"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "bank-final-dec-2025-q1-6",
      "num": "Q1.6",
      "q": "The interconnections among different components of a computer are known as the _____.",
      "origin": "Chapters 1 and 3 · System interconnection",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Peripheral",
        "Processor",
        "System bus",
        "Cache memory"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Peripheral جهاز خارجي أو طرفي؛ مش المسار اللي بيربط الوحدات.",
        "B · مش الإجابة: Processor وحدة تنفيذ من ضمن الوحدات المتصلة.",
        "C · صح: من الاختيارات دي، System Bus هو المسار المشترك اللي بيربط CPU وMemory وI/O في النموذج المدروس.",
        "D · مش الإجابة: Cache بتحتفظ بنسخ سريعة من البيانات، مش اسم طريق الربط."
      ],
      "group": "archive",
      "topicId": "bus",
      "lectureId": "2",
      "slide": 25,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-6"
    },
    {
      "id": "bank-final-dec-2025-q1-15",
      "num": "Q1.15",
      "q": "The advantage of parallel communication over serial communication is its _____.",
      "origin": "صلة بالمقرر: Chapter 3 · §3.4 · Data bus width؛ المقارنة عند نفس معدل الخط الواحد.",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "mcq",
      "options": [
        "Popularity",
        "Synchronous clock",
        "High speed rate",
        "Low wiring cost"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الانتشار مش ميزة مرتبطة بالتعريف.",
        "B · مش الإجابة: وجود Clock مش خاص بالـParallel لوحده.",
        "C · صح: الإجابة المقصودة هي نقل أكتر من Bit مع بعض في نفس خطوة الإرسال، فمعدل البيانات أعلى عند ثبات معدل الخط الواحد. مش معناها إن أي وصلة Parallel أسرع من أي وصلة Serial حديثة.",
        "D · مش الإجابة: الـParallel بيستخدم خطوط أكتر عادة، فمش ميزته تكلفة توصيل أقل."
      ],
      "group": "archive",
      "topicId": "bus",
      "lectureId": "2",
      "slide": 25,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q1-15"
    },
    {
      "id": "bank-final-dec-2025-q2-b",
      "num": "Q2.b",
      "q": "Draw the instruction cycle state diagram.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.5",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "Instruction address calculation → instruction fetch → operation decoding.",
        "If needed: operand address calculation → operand fetch (repeat for more operands).",
        "Data operation → destination address calculation → operand store (repeat for more results) → next instruction address calculation.",
        "The string/vector loop returns for further elements. Use Figure 3.6 for the original branches and loop directions."
      ],
      "whyPoints": [
        "ابدأ بمسار الـInstruction، وبعده مسار الـOperands. الـOAC يتكرر عشان مكان النتيجة ممكن يختلف عن عنوان الدخل.",
        "رسم Fetch → Execute بس يجاوب سؤال الـBasic Cycle، لكنه مش الـState Diagram المطلوب. افتح شكل 3.6 من نفس الشرح."
      ],
      "group": "archive",
      "topicId": "states",
      "lectureId": "2",
      "slide": 13,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q2-b"
    },
    {
      "id": "bank-final-dec-2025-q3-a-1",
      "num": "Q3.a.1",
      "q": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001. Explain the fetch and execute operations for the first two instructions.",
      "origin": "Chapter 3 · §3.2 · Trace method",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "context": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001.",
      "type": "essay",
      "modelAnswerEn": [
        "Fetch 1: MAR ← 500; IR ← M[500] = 2800; PC ← 501.",
        "Execute 1: MAR ← 800; AC ← M[800] = 0004.",
        "Fetch 2: MAR ← 501; IR ← M[501] = 3801; PC ← 502.",
        "Execute 2: MAR ← 801; AC ← 0004 + M[801] = 0007. No store has executed."
      ],
      "whyPoints": [
        "الرقم الأول من الـWord هو الـOpcode. الكود 2 في الفاينل LOAD، مختلف عن جدول 3.8. أول Fetch مش بيقرا من 800؛ بيقرا الأمر من 500.",
        "بعد الـADD، 0007 في الـAC بس. محتوى 803 لسه 0001."
      ],
      "group": "archive",
      "topicId": "problems",
      "lectureId": "2",
      "slide": 11,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q3-a-1"
    },
    {
      "id": "bank-final-dec-2025-q3-a-2",
      "num": "Q3.a.2",
      "q": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001. What are the final values of PC, IR, MAR, AC, and memory location 803?",
      "origin": "Chapter 3 · §3.2 · Trace method",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "context": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001.",
      "type": "essay",
      "modelAnswerEn": [
        "After all four listed instructions (hex): PC = 504, IR = 1803, MAR = 803, AC = 000C, M[803] = 000C.",
        "After the first two instructions only: PC = 502, IR = 3801, MAR = 801, AC = 0007, M[803] = 0001."
      ],
      "whyPoints": [
        "كلمة final ممكن تتفهم على نهاية الأربع أو نهاية المطلوب في البند السابق. اكتب إنت واقف عند أنهي لحظة. بنحسب بعد الـExecute وقبل أي Fetch جديد.",
        "لو كملنا: عند 502 نزود 0005 على 0007 فيطلع 000C بالـHex؛ عند 503 نعمل STORE في 803، وبعدها الـPC يشاور على 504."
      ],
      "group": "archive",
      "topicId": "problems",
      "lectureId": "2",
      "slide": 11,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q3-a-2"
    },
    {
      "id": "bank-final-dec-2025-q3-c",
      "num": "Q3.c",
      "q": "Discuss briefly the two methods used to manage multiple interrupts.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.10",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "Sequential: disable further interrupts during a handler; pending requests are serviced later.",
        "Nested: allow a higher-priority request to preempt a lower-priority handler; restore and resume the suspended handler afterwards."
      ],
      "whyPoints": [
        "الفرق مش في عدد الأجهزة، الفرق في السماح بمقاطعة Handler شغّالة.",
        "ما تقولش إن أي طلب جديد يقطع القديم؛ شرط الـHigher Priority مهم."
      ],
      "group": "archive",
      "topicId": "priority",
      "lectureId": "2",
      "slide": 20,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q3-c"
    },
    {
      "id": "bank-final-dec-2025-q4-c",
      "num": "Q4.c",
      "q": "What are the classes of interrupts? Briefly describe each.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.7",
      "source": "Final · Dec 2025",
      "examKind": "final",
      "type": "essay",
      "modelAnswerEn": [
        "Program: an event caused by instruction execution, such as division by zero.",
        "Timer: a timer event that lets the OS perform regular tasks.",
        "I/O: a device/module reports readiness, completion or an I/O error.",
        "Hardware failure: a hardware fault, such as power failure or a memory parity error."
      ],
      "whyPoints": [
        "اكتب الاسم وبعدين سبب الحدث. قسمة على صفر مش Hardware Failure لمجرد إن الـCPU هو اللي اكتشفها.",
        "ما تكتبش Nested وSequential؛ دول أساليب إدارة أكتر من Interrupt، مش Classes حسب السبب."
      ],
      "group": "archive",
      "topicId": "interrupts",
      "lectureId": "2",
      "slide": 14,
      "examLink": "quiz.html?exam=final-dec-2025&q=final-dec-2025-q4-c"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['2'] = {
  "title": "Computer Function and Interconnection",
  "shortTitle": "Chapter 3 · Computer Function and Interconnection",
  "badgeCode": "CS221 · CH 3",
  "lessonUrl": "lesson.html?lecture=2",
  "masteryUrl": "quiz.html?chapter=3&set=doctor",
  "sectionHeadings": {
    "concepts": "Key Concepts",
    "comparisons": "Comparisons",
    "formulas": "Worked Methods",
    "traps": "Common Exam Mistakes"
  },
  "questionHeading": "Sheet 3 · Suggested Short Answers",
  "concepts": [
    {
      "term": "Computer Components and Stored Programs",
      "tag": "§3.1",
      "enPoints": [
        "Shared read-write memory: Instructions and data share the same read-write memory.",
        "Addressable locations: Memory is addressed by location, regardless of the type of its contents.",
        "Sequential execution: Instructions execute in sequence unless the program explicitly changes that sequence.",
        "Hardwired program vs. software: A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware."
      ],
      "arPoints": [
        "الـInstructions والـData بيتخزّنوا مع بعض في نفس الـMemory. لما الـCPU يعمل Fetch، بيفسّر المحتوى كـInstruction؛ ولما يطلب Operand، بيتعامل معاه كـData.",
        "الـAddress بيختار المكان، مش نوع المحتوى. مفيش Address مخصوص لازم يبقى رقم لمجرد إن اللي متخزّن فيه دلوقتي Data.",
        "العادي إن الـCPU يكمّل على الـInstruction اللي بعدها. لو فيه Branch أو Jump، الـProgram هو اللي بيغيّر الترتيب ده.",
        "في الـHardwired Program الوصلات بين الدواير نفسها هي اللي محدّدة تسلسل العمليات. في الـSoftware نفس الـHardware ينفّذ تسلسلات مختلفة لأنه بيقرأ أكواد مختلفة."
      ]
    },
    {
      "term": "CPU Registers and I/O Buffers",
      "tag": "§3.1",
      "enPoints": [
        "PC — Program Counter: Holds the address of the next instruction to be fetched.",
        "IR — Instruction Register: Holds the instruction being decoded or executed.",
        "MAR — Memory Address Register: Specifies the address of the next memory read or write.",
        "MBR — Memory Buffer Register: Holds data to be written to memory or receives data read from memory.",
        "I/O AR — I/O Address Register: Specifies the I/O device or port for the transfer.",
        "I/O BR — I/O Buffer Register: Temporarily holds data exchanged between the CPU and an I/O module."
      ],
      "arPoints": [
        "بيحتفظ بعنوان الـInstruction الجاية للـFetch. وقت الـFetch العنوان بيروح للـMemory، وبعدها الـPC يتقدّم للمكان اللي بعده حسب طول الـInstruction.",
        "بيمسك الـInstruction اللي اتجابت عشان الـCPU يفكّها وينفّذها. بيمسك المحتوى، مش عنوان الـInstruction الجاية.",
        "لو هنعمل Memory Read أو Memory Write، بنحط عنوان المكان هنا. مش بنحط فيه القيمة اللي طالعة من المكان.",
        "في الـRead بيستقبل الـWord اللي راجعة من الـMemory. في الـWrite بيمسك الـWord اللي هتروح لها.",
        "ده للـI/O مش للـMemory. الـCPU بيحدّد عنوان الـDevice أو الـPort اللي هيتعامل معاه.",
        "بيمسك الـData اللي رايحة للـDevice أو جاية منه مؤقتًا. ده المحتوى نفسه، مش الـPort Address."
      ]
    },
    {
      "term": "Fetch and Execute",
      "tag": "§3.2",
      "enPoints": [
        "Fetch: Fetch the instruction addressed by the PC into the IR and advance the PC.",
        "Execute: Execution may involve processor–memory transfer, processor–I/O transfer, data processing, or control.",
        "Control transfer: A branch changes the PC and therefore the next fetch address.",
        "Repeat or halt: Repeat fetch and execute until the processor halts or execution is otherwise stopped."
      ],
      "arPoints": [
        "بنقرا الـInstruction من المكان اللي الـPC بيشاور عليه. كلمة fetch هنا معناها read، مش decode ومش write.",
        "الـCPU يفك الـOpcode ويعمل العملية المطلوبة. ممكن ينقل بينه وبين الـMemory، أو بينه وبين الـI/O، أو يعمل حساب أو منطق، أو يغيّر ترتيب التنفيذ. Instruction واحدة ممكن تجمع أكتر من نوع.",
        "في مثال الكتاب لو الـInstruction عند 149 بتطلب الانتقال لـ182، الـFetch الجاي هيكون من 182، مش من 150. الـBranch غيّر الـPC، ما غيّرش مكان تخزين الـInstruction القديمة.",
        "بعد الـExecute بنرجع نعمل Fetch تاني، إلا لو فيه HALT أو سبب يوقف التشغيل. ولو فيه Interrupt مسموح، الـCPU يتعامل معاه عند الحد بين الـInstructions."
      ]
    },
    {
      "term": "Instruction Cycle States",
      "tag": "§3.2",
      "enPoints": [
        "Instruction address calculation (IAC): Determine the address of the next instruction.",
        "Instruction fetch (IF): Read the instruction from memory into the processor.",
        "Instruction operation decoding (IOD): Decode the instruction to identify the operation and its operands.",
        "Operand address calculation (OAC): Determine the address of an input operand or output destination.",
        "Operand fetch (OF): Fetch the operand from memory or I/O when required.",
        "Data operation (DO): Perform the specified operation on the operands.",
        "Operand store (OS): Write the result to its destination in memory or I/O."
      ],
      "arPoints": [
        "بنحدّد عنوان الـInstruction اللي هتتجاب. لو الـInstruction طولها 16 bits، خطوة الـPC ممكن تكون Word واحدة في Word-addressed memory أو 2 Bytes في Byte-addressed memory.",
        "بنقرا الـInstruction اللي عنوانها اتحدّد ونجيبها للـCPU.",
        "نفك الـOpcode عشان نعرف العملية محتاجة إيه: كام Operand؟ وهنحتاج نروح للـMemory أو الـI/O؟",
        "بنحسب مكان الـOperand أو مكان النتيجة. دي خطوة تحديد عنوان، مش قراءة القيمة.",
        "بعد العنوان، نجيب قيمة الـOperand من الـMemory أو الـI/O. لو القيمة جوّه الـCPU أصلًا مش لازم يحصل نقل خارجي.",
        "هنا الشغل على القيم نفسها، سواء Arithmetic أو Logical أو عملية تانية محدداها الـInstruction.",
        "لو النتيجة لازم تخرج من الـCPU، بنكتبها في المكان المطلوب في الـMemory أو الـI/O. لو فيه نتايج كتير ممكن نكرّر التخزين."
      ]
    },
    {
      "term": "Interrupts and the Interrupt Cycle",
      "tag": "§3.2",
      "enPoints": [
        "Program interrupt: Generated by a condition resulting from instruction execution, such as division by zero.",
        "Timer interrupt: Generated by a timer so the operating system can perform regular tasks.",
        "I/O interrupt: Generated by an I/O module to signal readiness, completion, or an I/O error.",
        "Hardware failure interrupt: Generated by hardware failure, such as a power failure or memory parity error.",
        "Short and long I/O waits: Interrupts overlap processing and I/O; they do not make a device faster or eliminate every wait."
      ],
      "arPoints": [
        "سببه حاجة حصلت وقت تنفيذ الـInstruction، زي Arithmetic Overflow أو Division by Zero أو Illegal Instruction. مش أي حدث جاي من Hardware يبقى Hardware Failure.",
        "الـTimer بينبّه الـOS في أوقات يحدّدها، عشان يقدر يعمل مهام دورية. مش سببه نتيجة عملية حساب غلط.",
        "الـI/O Module بينبّه إن عملية خلصت، أو إنه جاهز، أو حصلت مشكلة في الـI/O.",
        "ده عطل في الـHardware نفسه زي Power Failure أو Memory Parity Error.",
        "في أشكال الـWRITE، جزء بيجهّز الطلب وجزء بيبدأ الـI/O وجزء بيخلّصه. مع الـInterrupts شغل الـCPU والـI/O ممكن يحصلوا في نفس الوقت. لو الـProgram احتاج الـDevice تاني قبل ما يخلص، لسه ممكن يستنى."
      ]
    },
    {
      "term": "Sequential and Nested Interrupts",
      "tag": "§3.2",
      "enPoints": [
        "Sequential processing: Complete the current handler before servicing another pending interrupt.",
        "Nested processing: A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
        "Equal priorities: For the worked equal-priority case, use nonpreemptive service in arrival order and neglect switching overhead."
      ],
      "arPoints": [
        "بنمنع الـInterrupts أثناء الـHandler الحالية. اللي يوصل يستنّى لحد ما تخلص، وبعدها ناخد الطلب المستني.",
        "الـInterrupt الأعلى في الـPriority ممكن يوقف الـISR الأقل. نحفظ مكانها، نشغّل الأعلى، وبعدين نرجع للباقي. الطلب الأقل مبيوقفش الأعلى.",
        "لو كلهم نفس الـPriority، مفيش طلب أعلى يقطع الجاري. في مسألة الدكتور هنخدم الطلبات المتساوية حسب ترتيب وصولها، ومش هنحسب وقت إضافي للتبديل."
      ]
    },
    {
      "term": "I/O and Interconnection Structures",
      "tag": "§3.3",
      "enPoints": [
        "Memory → processor / processor → memory: The processor reads instructions or data from memory and writes data to memory.",
        "I/O → processor / processor → I/O: The processor reads data from an I/O module or writes data to it.",
        "I/O ↔ memory — DMA: Direct memory access allows an I/O module to exchange data directly with memory without the CPU copying each word."
      ],
      "arPoints": [
        "الأول Read: الـCPU بياخد Instruction أو Data من الـMemory. التاني Write: الـCPU بيحط Data في الـMemory.",
        "الأول Input: الـCPU يقرا Data من Port. التاني Output: الـCPU يبعت Data للـPort المطلوب.",
        "النوع الخامس يُحسب كفئة واحدة ويدعم الاتجاهين. الـCPU يسمح للـI/O Module ينقل بين الجهاز والـMemory من غير ما الـCPU يشيل كل Word بنفسه. الـCPU لسه ليه دور في بدء العملية."
      ]
    },
    {
      "term": "Bus Interconnection and Control Lines",
      "tag": "§3.4",
      "enPoints": [
        "Data bus — the contents: Data bus width determines how many bits can be transferred at once.",
        "Address bus — the location: With n address lines, up to 2ⁿ distinct locations can be selected.",
        "Control bus — operation and timing: Control signals specify operations and timing and coordinate use of the shared bus."
      ],
      "arPoints": [
        "كل Data Line بتنقل Bit واحدة في النقلة. لو الـInstruction طولها 64 bits والـData Bus عرضه 32 bits، يبقى محتاجين نقلتين عشان نجيبها. عدد النقلات مش بالضرورة هو عدد الـClock Cycles.",
        "عرض الـAddress Bus بيحدد عدد العناوين الممكنة. السعة بالـBytes تعتمد كمان على حجم كل Location. في مثال الـ8-bit Bus أعلى Bit بتختار Memory أو I/O، والـ7 Bits الباقيين بيختاروا مكان من 128 جوّه الـModule.",
        "الـControl Lines بتنظّم مين يستخدم الـBus وعايز يعمل إيه وإمتى. الـBus Request غير الـInterrupt Request: الأول طلب امتلاك مسار النقل؛ التاني طلب انتباه الـCPU."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "First distinguish the question",
      "headers": [
        "Cue",
        "Answer"
      ],
      "rows": [
        [
          "Address of the next instruction",
          "PC"
        ],
        [
          "Address for a memory read/write",
          "MAR"
        ],
        [
          "Word transferred to/from memory",
          "MBR"
        ],
        [
          "Current instruction",
          "IR"
        ],
        [
          "Endpoint / contents for I/O",
          "I/O AR / I/O BR"
        ]
      ]
    },
    {
      "title": "Ten typical control lines · Sheet Q3.11",
      "headers": [
        "Signal",
        "Function"
      ],
      "rows": [
        [
          "Memory read",
          "Put the addressed memory contents on the bus."
        ],
        [
          "Memory write",
          "Write bus data to the addressed memory location."
        ],
        [
          "I/O read",
          "Put data from the addressed I/O port on the bus."
        ],
        [
          "I/O write",
          "Send bus data to the addressed I/O port."
        ],
        [
          "Transfer ACK",
          "Acknowledge that data have been placed on or accepted from the bus."
        ],
        [
          "Bus request",
          "Request control of the bus."
        ],
        [
          "Bus grant",
          "Grant the requesting module control of the bus."
        ],
        [
          "Interrupt request",
          "Signal a pending interrupt."
        ],
        [
          "Interrupt ACK",
          "Indicate that the pending interrupt has been recognized."
        ],
        [
          "Clock",
          "Synchronize operations."
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "Program Execution",
      "lines": [
        "16-bit instruction: 4-bit opcode | 12-bit address. Signed number: 1 sign bit | 15 magnitude bits. PC = 300H; initial AC = unspecified. All values below are hexadecimal.",
        "Final: PC = 303, IR = 2941, AC = 0005, M[941] = 0005. The three instruction words and M[940] are unchanged."
      ],
      "steps": [
        "بص عند 300. لقينا 1940؛ نحطّها في الـIR، والـPC يشاور على 301. لسه ما قريناش 940.",
        "فكّ 1940: أول رقم 1 يعني LOAD. الـ940 عنوان، واللي متخزّن هناك هو 0003. دي اللي تدخل الـAC.",
        "ناخد الـWord من 301. الـIR يبقى 5941، والـPC يتقدّم، والـAC لسه 0003.",
        "الكود 5 يعني ADD. نجيب محتوى 941 وهو 0002 ونضيفه للـAC. النتيجة 0005 في الـAC بس؛ الـMemory لسه زي ما هي.",
        "من 302 ناخد 2941. الـPC يبقى 303. القراية ما بتغيرش محتوى الـAC.",
        "الكود 2 يعني STORE. نكتب 0005 في 941 بدل 0002. الـAC يفضل زي ما هو."
      ]
    },
    {
      "title": "Q3.8 · Fetch and Execute Trace",
      "lines": [
        "16-bit instruction: 4-bit opcode | 12-bit address. Signed number: 1 sign bit | 15 magnitude bits. PC = 215H; initial AC = 0000. All values below are hexadecimal.",
        "Final: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged."
      ],
      "steps": [
        "اقرا 3400 من 215 مش من 400. الـIR ياخد الـInstruction كلها، والـPC يبقى 216. الـAC لسه صفر.",
        "3 هنا معناها LOAD. نروح للعنوان 400 ونقرا 0012. ما نحطّش 0400 في الـAC؛ دي قيمة العنوان مش المحتوى.",
        "ناخد 7401 من 216. الـPC يبقى 217، والـAC يفضل 0012 لحد ما ننفّذ.",
        "7 معناها ADD. في الـHex، 2 مع 8 يطلعوا A من غير Carry، وباقي الخانات تدّينا 101A. بنغيّر الـAC بس؛ 401 لسه فيها 1008.",
        "نقرا 4401 من 217 ونوصل بالـPC لـ218. الـIR فيه 4401 والـAC فيه نتيجة الـADD.",
        "4 معناها STORE، فنكتب 101A في 401. ده التغيير الوحيد في الـMemory طول المسألة."
      ]
    },
    {
      "title": "Nested Interrupt Timeline",
      "lines": [
        "Printer: arrival 10, priority 2. Communications: arrival 15, priority 5. Disk: arrival 20, priority 4. The figure shows 10 service units per ISR. The user program starts at 0; its total CPU time is not specified.",
        "The user resumes at t = 40. A finish time cannot be calculated without the user program’s CPU requirement."
      ],
      "steps": [
        "الـUser اشتغل لحد 10. الـPrinter بدأ وقتها وخد 5 وحدات من العشرة قبل ما يوصل طلب الـCommunications.",
        "الـCommunications أولويته 5 أعلى من 2، فيقطع الـPrinter. عند 20 الـDisk أولويته 4، أقل من 5، فيفضل Pending لحد 25.",
        "بعد ما الـCommunications يخلص، الـDisk المستنّي أولويته أعلى من الـPrinter. فيبدأ قبل ما الـPrinter ياخد وقت تنفيذ تاني.",
        "نرجع للـPrinter؛ فاضله 5 مش 10. عند 40 نرجع للـUser. الزمن الكلي لإنهاء الـProgram مش معطى."
      ]
    },
    {
      "title": "Q3.9 · Priorities and Elapsed Time",
      "lines": [
        "User starts at 0 and needs 20 CPU units. Printer: arrival 6, priority 1. Communications: arrival 9, priority 6. Disk: arrival 18, priority 3. Each ISR needs 10 CPU units. Ignore switching overhead.",
        "Both schedules finish at t = 50: 20 units of user execution plus 30 units of ISR execution. Printer elapsed service span is not the same as its CPU time."
      ],
      "steps": [
        "شيل 6 من الـ20 بتوع الـUser، فاضله 14. الـPrinter لحق يشتغل 3 قبل الطلب الأعلى، فاضله 7.",
        "الـCommunications أعلى Priority، فياخد الـ10 كاملين. وقت 18 ده وصول الـDisk، مش وقت بداية خدمته.",
        "وقت 19 نختار بين الـDisk المستني والـPrinter الموقوف. الـDisk أعلى فيبدأ الأول. بعده الـPrinter يرجع يكمل الـ7، مش يبدأ من الأول.",
        "الـUser يرجع عند 36 ويكمّل الـ14 الباقيين. هو اشتغل بنفسه 20 بس؛ من بداية التنفيذ للنهاية عدّى 50.",
        "في الحل التاني الـPrinter مابيتقطعش عند 9. الـCommunications يبدأ عند 16، والـDisk يستنى لما يخلص. ترتيب الخدمة اتغيّر لكن كمية الشغل على نفس الـCPU ماتغيّرتش."
      ]
    }
  ],
  "traps": [
    {
      "title": "Computer Components and Stored Programs",
      "badge": "§3.1",
      "points": [
        "السؤال طلب مبدأ واحد، مش التلات نقط. اختار الجملة اللي بتجمع Instructions وData في نفس Read-write Memory."
      ],
      "english": "If asked for all three concepts? — Shared memory; address by location; sequential execution unless changed."
    },
    {
      "title": "CPU Registers and I/O Buffers",
      "badge": "§3.1",
      "points": [
        "الأهم هنا next instruction. لو كان مطلوب الـWord نفسها، PC ماكانتش هتنفع."
      ],
      "english": "What holds the contents just read from memory? — Memory Buffer Register (MBR)."
    },
    {
      "title": "Fetch and Execute",
      "badge": "§3.2",
      "points": [
        "اكتب فعل في كل خطوة: Fetch ينقل الـInstruction؛ Execute ينفّذ المطلوب. ما تكتبش أسماء الـRegisters بدل الخطوتين."
      ],
      "english": "What if the question asks for fetch data flow? — PC → MAR; memory → MBR → IR; advance the PC."
    },
    {
      "title": "Instruction Cycle States",
      "badge": "§3.2",
      "points": [
        "لو بيحسب العنوان بس، نقف عند OAC. لما يجيب القيمة من المكان تبقى OF."
      ],
      "english": "Which state writes the result back? — Operand store (OS)."
    },
    {
      "title": "Interrupts and the Interrupt Cycle",
      "badge": "§3.2",
      "points": [
        "احكم من سبب الحدث. Division by zero حصل أثناء تنفيذ Instruction؛ الجملة اللي بتقول Timer غلط."
      ],
      "english": "What if the cause is a memory parity error? — Hardware failure interrupt."
    },
    {
      "title": "Sequential and Nested Interrupts",
      "badge": "§3.2",
      "points": [
        "مش أي طلب جديد يقطع القديم. اذكر شرط الـHigher Priority وإيه اللي يحصل للـHandler الموقوفة."
      ],
      "english": "Can an equal-priority request preempt in our worked case? — No. It waits until the current handler finishes."
    },
    {
      "title": "I/O and Interconnection Structures",
      "badge": "§3.3",
      "points": [
        "مش كل I/O بيستخدم المسار ده. وجود نقل مباشر مع Memory من غير Copy لكل Word هو المفتاح."
      ],
      "english": "Who initially authorizes a DMA transfer? — The processor initiates or authorizes the transfer."
    },
    {
      "title": "Bus Interconnection and Control Lines",
      "badge": "§3.4",
      "points": [
        "السؤال بيسأل كام مكان نقدر نعنونه، مش كام Bit في النقلة الواحدة."
      ],
      "english": "Which width determines the number of bits transferred at once? — Data bus width."
    },
    {
      "title": "Worked Problems",
      "badge": "§3.2",
      "points": [
        "شوف مين اتغيّر في آخر Execute. الـADD كتب في الـAC بس، وده غير M[401]."
      ],
      "english": "Immediately after STORE, what is M[401]? — 101AH."
    }
  ],
  "examQA": [
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.1",
      "q": "What are the three key concepts on which the von Neumann architecture is based?",
      "answer": "Instructions and data share the same read-write memory.\nMemory is addressed by location, regardless of the type of its contents.\nInstructions execute in sequence unless the program explicitly changes that sequence.",
      "whyPoints": [
        "ابدأ بالمكان المشترك، وبعده طريقة تحديد المكان، وبعدين ترتيب التنفيذ."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.2",
      "q": "What, in general terms, is the hardwired program (programming in hardware)?",
      "answer": "The sequence of operations is fixed by the arrangement and interconnection of hardware logic circuits. Changing the program requires changing the hardware configuration.",
      "whyPoints": [
        "ما تكتفيش بكلمة Hardware. اللي بيفرق هو إن التوصيلات نفسها بتحدد تسلسل الشغل."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.3",
      "q": "What is the function of each CPU register: MAR, MBR, I/O BR, I/O AR, PC, and IR?",
      "answer": "MAR: Specifies the address of the next memory read or write.\nMBR: Holds data to be written to memory or receives data read from memory.\nI/O BR: Temporarily holds data exchanged between the CPU and an I/O module.\nI/O AR: Specifies the I/O device or port for the transfer.\nPC: Holds the address of the next instruction to be fetched.\nIR: Holds the instruction being decoded or executed.",
      "whyPoints": [
        "لكل Register اكتب هل بيشيل Address ولا Contents، وبيتعامل مع Memory ولا I/O ولا الـInstruction Stream."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.4",
      "q": "Briefly describe the basic instruction cycle.",
      "answer": "Fetch the instruction addressed by the PC into the IR and advance the PC.\nDecode and execute the instruction, then fetch the next instruction unless execution halts.",
      "whyPoints": [
        "ده الـBasic Cycle. تفاصيل حساب عناوين الـOperands مطلوبة في السؤال اللي بعده مش هنا."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.5",
      "q": "Briefly describe what happens at each state of the Instruction Cycle State Diagram.",
      "answer": "Instruction address calculation (IAC): Determine the address of the next instruction.\nInstruction fetch (IF): Read the instruction from memory into the processor.\nInstruction operation decoding (IOD): Decode the instruction to identify the operation and its operands.\nOperand address calculation (OAC): Determine the address of an input operand or output destination.\nOperand fetch (OF): Fetch the operand from memory or I/O when required.\nData operation (DO): Perform the specified operation on the operands.\nOperand store (OS): Write the result to its destination in memory or I/O.",
      "whyPoints": [
        "السبع أسامي لوحدهم مش المطلوب. ضيف لكل اسم فعل صغير، وافتكر إن الـOAC ينفع يتكرر للـDestination."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.6",
      "q": "What is the purpose of an interrupt?",
      "answer": "An interrupt temporarily transfers control to a handler so that an event can be serviced. The interrupted program then resumes. For I/O this avoids unnecessary CPU waiting.",
      "whyPoints": [
        "الـInterrupt مش مجرد إيقاف، المهم إن الحدث يتخدم وإن الـProgram يكمل."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.7",
      "q": "List and briefly explain four classes of interrupts.",
      "answer": "Program interrupt: Generated by a condition resulting from instruction execution, such as division by zero.\nTimer interrupt: Generated by a timer so the operating system can perform regular tasks.\nI/O interrupt: Generated by an I/O module to signal readiness, completion, or an I/O error.\nHardware failure interrupt: Generated by hardware failure, such as a power failure or memory parity error.",
      "whyPoints": [
        "في كل سطر اذكر السبب، مش اسم الجهاز بس. Division by zero سببه تنفيذ الـInstruction، وParity error عطل Hardware."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.8",
      "q": "A 16-bit machine uses a 4-bit opcode and a 12-bit address (sign-and-magnitude numbers). PC = 215H and AC = 0000H. Opcodes: 3 = LOAD, 4 = STORE, 7 = ADD. M[215] = 3400, M[216] = 7401, M[217] = 4401, M[400] = 0012, M[401] = 1008 (all hex). Show memory and CPU registers for three fetch/execute cycles.",
      "answer": "All values are hexadecimal. Cycle / phase | PC | IR | AC | M[400] | M[401]\n1 · Fetch | 216 | 3400 | 0000 | 0012 | 1008\n1 · Execute | 216 | 3400 | 0012 | 0012 | 1008\n2 · Fetch | 217 | 7401 | 0012 | 0012 | 1008\n2 · Execute | 217 | 7401 | 101A | 0012 | 1008\n3 · Fetch | 218 | 4401 | 101A | 0012 | 1008\n3 · Execute | 218 | 4401 | 101A | 0012 | 101A\nFinal: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged.",
      "whyPoints": [
        "اقرا الجدول سطر بعد سطر. كل Fetch بيغيّر PC وIR؛ الـSTORE هو اللي غيّر 401. خطوات فك كل Opcode موجودة في المسألة."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.9",
      "q": "The user program starts at 0 and needs 20 CPU units. Printer, disk, and communications priorities are 1, 3, and 6. Printer arrives at 6, communications at 9, and disk at 18. Each ISR needs 10 units. Find each ISR’s start and end, and the total elapsed time. Repeat for equal priorities.",
      "answer": "Nested: User 0–6; Printer 6–9; Communications 9–19; Disk 19–29; Printer 29–36; User 36–50.\nISR first start / final end: Printer 6/36; Communications 9/19; Disk 19/29.\nEqual priorities (nonpreemptive, arrival order): Printer 6–16; Communications 16–26; Disk 26–36. User runs 0–6 and 36–50.\nNeglect switching overhead. User CPU time = 20; elapsed time = 50 in either case.",
      "whyPoints": [
        "ما تكتبش وقت وصول الـDisk كأنه وقت بداية خدمته. قارن أولويته باللي شغّال وقت 18."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.10",
      "q": "What is the difference between sequential interrupt processing and nested interrupt processing?",
      "answer": "Complete the current handler before servicing another pending interrupt.\nA higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
      "whyPoints": [
        "في Sequential طلب جديد يستنّى. في Nested لازم الجديد يبقى أعلى عشان يقطع اللي شغّال."
      ]
    },
    {
      "source": "Dr. Nabil Lashin · Sheet 3 · 3.11",
      "q": "List 10 typical control lines and explain their functions.",
      "answer": "Memory read: Put the addressed memory contents on the bus.\nMemory write: Write bus data to the addressed memory location.\nI/O read: Put data from the addressed I/O port on the bus.\nI/O write: Send bus data to the addressed I/O port.\nTransfer ACK: Acknowledge that data have been placed on or accepted from the bus.\nBus request: Request control of the bus.\nBus grant: Grant the requesting module control of the bus.\nInterrupt request: Signal a pending interrupt.\nInterrupt ACK: Indicate that the pending interrupt has been recognized.\nClock: Synchronize operations.",
      "whyPoints": [
        "قسّمهم أربع أوامر Read/Write، ثم Transfer ACK، ثم Request/Grant للـBus وRequest/ACK للـInterrupt، وآخر واحدة Clock."
      ]
    }
  ],
  "quick": [
    [
      "von Neumann",
      "Data and instructions share read-write memory; locations are addressed regardless of content; instructions execute sequentially unless the sequence is changed."
    ],
    [
      "PC vs. IR",
      "PC: next instruction address. IR: current instruction."
    ],
    [
      "Basic cycle",
      "Fetch the next instruction, execute it and repeat unless halted."
    ],
    [
      "Instruction side",
      "Determine the instruction address, fetch the instruction and decode it."
    ],
    [
      "Handling",
      "Save the return context, service the event and restore the context to resume execution."
    ],
    [
      "Sequential",
      "Complete the current handler before servicing another pending interrupt."
    ],
    [
      "Five transfers",
      "Four CPU-facing directions plus a direct I/O-to/from-memory transfer."
    ],
    [
      "Three bus groups",
      "Data lines carry contents; address lines select the source or destination; control lines carry command and timing information."
    ],
    [
      "Machine trace",
      "Fetch the addressed instruction, advance PC, then execute the opcode using its operand address."
    ],
    [
      "Sheet Q3.8",
      "Final: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged."
    ],
    [
      "Sheet Q3.9",
      "Both schedules finish at t = 50: 20 units of user execution plus 30 units of ISR execution. Printer elapsed service span is not the same as its CPU time."
    ]
  ],
  "glossary": [
    [
      "Address bus — the location",
      25,
      "With n address lines, up to 2ⁿ distinct locations can be selected.",
      "عرض الـAddress Bus بيحدد عدد العناوين الممكنة. السعة بالـBytes تعتمد كمان على حجم كل Location. في مثال الـ8-bit Bus أعلى Bit بتختار Memory أو I/O، والـ7 Bits الباقيين بيختاروا مكان من 128 جوّه الـModule."
    ],
    [
      "Addressable locations",
      1,
      "Memory is addressed by location, regardless of the type of its contents.",
      "الـAddress بيختار المكان، مش نوع المحتوى. مفيش Address مخصوص لازم يبقى رقم لمجرد إن اللي متخزّن فيه دلوقتي Data."
    ],
    [
      "Control bus — operation and timing",
      25,
      "Control signals specify operations and timing and coordinate use of the shared bus.",
      "الـControl Lines بتنظّم مين يستخدم الـBus وعايز يعمل إيه وإمتى. الـBus Request غير الـInterrupt Request: الأول طلب امتلاك مسار النقل؛ التاني طلب انتباه الـCPU."
    ],
    [
      "Control transfer",
      8,
      "A branch changes the PC and therefore the next fetch address.",
      "في مثال الكتاب لو الـInstruction عند 149 بتطلب الانتقال لـ182، الـFetch الجاي هيكون من 182، مش من 150. الـBranch غيّر الـPC، ما غيّرش مكان تخزين الـInstruction القديمة."
    ],
    [
      "Data bus — the contents",
      25,
      "Data bus width determines how many bits can be transferred at once.",
      "كل Data Line بتنقل Bit واحدة في النقلة. لو الـInstruction طولها 64 bits والـData Bus عرضه 32 bits، يبقى محتاجين نقلتين عشان نجيبها. عدد النقلات مش بالضرورة هو عدد الـClock Cycles."
    ],
    [
      "Data operation (DO)",
      13,
      "Perform the specified operation on the operands.",
      "هنا الشغل على القيم نفسها، سواء Arithmetic أو Logical أو عملية تانية محدداها الـInstruction."
    ],
    [
      "Equal priorities",
      20,
      "For the worked equal-priority case, use nonpreemptive service in arrival order and neglect switching overhead.",
      "لو كلهم نفس الـPriority، مفيش طلب أعلى يقطع الجاري. في مسألة الدكتور هنخدم الطلبات المتساوية حسب ترتيب وصولها، ومش هنحسب وقت إضافي للتبديل."
    ],
    [
      "Execute",
      8,
      "Execution may involve processor–memory transfer, processor–I/O transfer, data processing, or control.",
      "الـCPU يفك الـOpcode ويعمل العملية المطلوبة. ممكن ينقل بينه وبين الـMemory، أو بينه وبين الـI/O، أو يعمل حساب أو منطق، أو يغيّر ترتيب التنفيذ. Instruction واحدة ممكن تجمع أكتر من نوع."
    ],
    [
      "Fetch",
      8,
      "Fetch the instruction addressed by the PC into the IR and advance the PC.",
      "بنقرا الـInstruction من المكان اللي الـPC بيشاور عليه. كلمة fetch هنا معناها read، مش decode ومش write."
    ],
    [
      "Hardware failure interrupt",
      14,
      "Generated by hardware failure, such as a power failure or memory parity error.",
      "ده عطل في الـHardware نفسه زي Power Failure أو Memory Parity Error."
    ],
    [
      "Hardwired program vs. software",
      1,
      "A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware.",
      "في الـHardwired Program الوصلات بين الدواير نفسها هي اللي محدّدة تسلسل العمليات. في الـSoftware نفس الـHardware ينفّذ تسلسلات مختلفة لأنه بيقرأ أكواد مختلفة."
    ],
    [
      "I/O AR — I/O Address Register",
      6,
      "Specifies the I/O device or port for the transfer.",
      "ده للـI/O مش للـMemory. الـCPU بيحدّد عنوان الـDevice أو الـPort اللي هيتعامل معاه."
    ],
    [
      "I/O BR — I/O Buffer Register",
      6,
      "Temporarily holds data exchanged between the CPU and an I/O module.",
      "بيمسك الـData اللي رايحة للـDevice أو جاية منه مؤقتًا. ده المحتوى نفسه، مش الـPort Address."
    ],
    [
      "I/O interrupt",
      14,
      "Generated by an I/O module to signal readiness, completion, or an I/O error.",
      "الـI/O Module بينبّه إن عملية خلصت، أو إنه جاهز، أو حصلت مشكلة في الـI/O."
    ],
    [
      "I/O → processor / processor → I/O",
      22,
      "The processor reads data from an I/O module or writes data to it.",
      "الأول Input: الـCPU يقرا Data من Port. التاني Output: الـCPU يبعت Data للـPort المطلوب."
    ],
    [
      "I/O ↔ memory — DMA",
      22,
      "Direct memory access allows an I/O module to exchange data directly with memory without the CPU copying each word.",
      "النوع الخامس يُحسب كفئة واحدة ويدعم الاتجاهين. الـCPU يسمح للـI/O Module ينقل بين الجهاز والـMemory من غير ما الـCPU يشيل كل Word بنفسه. الـCPU لسه ليه دور في بدء العملية."
    ],
    [
      "Instruction address calculation (IAC)",
      13,
      "Determine the address of the next instruction.",
      "بنحدّد عنوان الـInstruction اللي هتتجاب. لو الـInstruction طولها 16 bits، خطوة الـPC ممكن تكون Word واحدة في Word-addressed memory أو 2 Bytes في Byte-addressed memory."
    ],
    [
      "Instruction fetch (IF)",
      13,
      "Read the instruction from memory into the processor.",
      "بنقرا الـInstruction اللي عنوانها اتحدّد ونجيبها للـCPU."
    ],
    [
      "Instruction operation decoding (IOD)",
      13,
      "Decode the instruction to identify the operation and its operands.",
      "نفك الـOpcode عشان نعرف العملية محتاجة إيه: كام Operand؟ وهنحتاج نروح للـMemory أو الـI/O؟"
    ],
    [
      "IR — Instruction Register",
      6,
      "Holds the instruction being decoded or executed.",
      "بيمسك الـInstruction اللي اتجابت عشان الـCPU يفكّها وينفّذها. بيمسك المحتوى، مش عنوان الـInstruction الجاية."
    ],
    [
      "MAR — Memory Address Register",
      6,
      "Specifies the address of the next memory read or write.",
      "لو هنعمل Memory Read أو Memory Write، بنحط عنوان المكان هنا. مش بنحط فيه القيمة اللي طالعة من المكان."
    ],
    [
      "MBR — Memory Buffer Register",
      6,
      "Holds data to be written to memory or receives data read from memory.",
      "في الـRead بيستقبل الـWord اللي راجعة من الـMemory. في الـWrite بيمسك الـWord اللي هتروح لها."
    ],
    [
      "Memory → processor / processor → memory",
      22,
      "The processor reads instructions or data from memory and writes data to memory.",
      "الأول Read: الـCPU بياخد Instruction أو Data من الـMemory. التاني Write: الـCPU بيحط Data في الـMemory."
    ],
    [
      "Nested processing",
      20,
      "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
      "الـInterrupt الأعلى في الـPriority ممكن يوقف الـISR الأقل. نحفظ مكانها، نشغّل الأعلى، وبعدين نرجع للباقي. الطلب الأقل مبيوقفش الأعلى."
    ],
    [
      "Operand address calculation (OAC)",
      13,
      "Determine the address of an input operand or output destination.",
      "بنحسب مكان الـOperand أو مكان النتيجة. دي خطوة تحديد عنوان، مش قراءة القيمة."
    ],
    [
      "Operand fetch (OF)",
      13,
      "Fetch the operand from memory or I/O when required.",
      "بعد العنوان، نجيب قيمة الـOperand من الـMemory أو الـI/O. لو القيمة جوّه الـCPU أصلًا مش لازم يحصل نقل خارجي."
    ],
    [
      "Operand store (OS)",
      13,
      "Write the result to its destination in memory or I/O.",
      "لو النتيجة لازم تخرج من الـCPU، بنكتبها في المكان المطلوب في الـMemory أو الـI/O. لو فيه نتايج كتير ممكن نكرّر التخزين."
    ],
    [
      "PC — Program Counter",
      6,
      "Holds the address of the next instruction to be fetched.",
      "بيحتفظ بعنوان الـInstruction الجاية للـFetch. وقت الـFetch العنوان بيروح للـMemory، وبعدها الـPC يتقدّم للمكان اللي بعده حسب طول الـInstruction."
    ],
    [
      "Program interrupt",
      14,
      "Generated by a condition resulting from instruction execution, such as division by zero.",
      "سببه حاجة حصلت وقت تنفيذ الـInstruction، زي Arithmetic Overflow أو Division by Zero أو Illegal Instruction. مش أي حدث جاي من Hardware يبقى Hardware Failure."
    ],
    [
      "Repeat or halt",
      8,
      "Repeat fetch and execute until the processor halts or execution is otherwise stopped.",
      "بعد الـExecute بنرجع نعمل Fetch تاني، إلا لو فيه HALT أو سبب يوقف التشغيل. ولو فيه Interrupt مسموح، الـCPU يتعامل معاه عند الحد بين الـInstructions."
    ],
    [
      "Sequential execution",
      1,
      "Instructions execute in sequence unless the program explicitly changes that sequence.",
      "العادي إن الـCPU يكمّل على الـInstruction اللي بعدها. لو فيه Branch أو Jump، الـProgram هو اللي بيغيّر الترتيب ده."
    ],
    [
      "Sequential processing",
      20,
      "Complete the current handler before servicing another pending interrupt.",
      "بنمنع الـInterrupts أثناء الـHandler الحالية. اللي يوصل يستنّى لحد ما تخلص، وبعدها ناخد الطلب المستني."
    ],
    [
      "Shared read-write memory",
      1,
      "Instructions and data share the same read-write memory.",
      "الـInstructions والـData بيتخزّنوا مع بعض في نفس الـMemory. لما الـCPU يعمل Fetch، بيفسّر المحتوى كـInstruction؛ ولما يطلب Operand، بيتعامل معاه كـData."
    ],
    [
      "Short and long I/O waits",
      14,
      "Interrupts overlap processing and I/O; they do not make a device faster or eliminate every wait.",
      "في أشكال الـWRITE، جزء بيجهّز الطلب وجزء بيبدأ الـI/O وجزء بيخلّصه. مع الـInterrupts شغل الـCPU والـI/O ممكن يحصلوا في نفس الوقت. لو الـProgram احتاج الـDevice تاني قبل ما يخلص، لسه ممكن يستنى."
    ],
    [
      "Timer interrupt",
      14,
      "Generated by a timer so the operating system can perform regular tasks.",
      "الـTimer بينبّه الـOS في أوقات يحدّدها، عشان يقدر يعمل مهام دورية. مش سببه نتيجة عملية حساب غلط."
    ]
  ]
};
