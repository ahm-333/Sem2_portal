/* CS221 · lecture 1 only. Preserve the independent numbering of the sheet, midterm and textbook. */
(function () {
  'use strict';

  const chapter = window.ARCH_SLIDE_LESSONS['1'];
  const at = number => chapter.slides[number - 1];
  const answerAt = number => at(number).notebook.lines.map(line => line.en);

  const sheetItems = [
    {
      "slide": 3,
      "q": "What, in general terms, is the distinction between computer organization and computer architecture?",
      "hint": "فرّق بين اللي الـProgrammer بيشوفه وبين طريقة تنفيذه.",
      "keywords": "operational units · interconnections · programmer-visible · logical execution",
      "whyPoints": [
        "وجود Multiply Instruction في الـISA حاجة، والـHardware اللي بينفّذها حاجة تانية.",
        "خد بالك إن transparent to the programmer هنا معناها تفاصيل مخفيّة، عكس visible to the programmer."
      ]
    },
    {
      "slide": 5,
      "q": "What, in general terms, is the distinction between computer structure and computer function?",
      "hint": "فرّق بين علاقة الوحدات والدور اللي كل وحدة بتقوم بيه.",
      "keywords": "interrelated components · operation",
      "whyPoints": [
        "ابدأ كل سطر باسم المصطلح. وصف الروابط شيء ووصف دور الجزء شيء تاني.",
        "كلمة interrelated بتدلّ على Structure وكلمة operation بتدلّ على Function. ده غير الفرق بين Architecture وOrganization."
      ]
    },
    {
      "slide": 6,
      "q": "What are the four main functions of a computer?",
      "hint": "اكتب الـFunctions مش أسماء الـComponents. افتكر مين بينظّم التلاتة التانيين.",
      "keywords": "process · store · move · control",
      "whyPoints": [
        "المطلوب الأربع Functions بس. الـInput والـOutput داخلين تحت Data Movement.",
        "الـI/O والـData Communication مش وظيفتين زيادة. الاتنين صور مختلفة للـData Movement."
      ]
    },
    {
      "slide": 8,
      "q": "List and briefly define the main structural components of a computer.",
      "hint": "ابدأ بالـComputer كله، متدخلش جوّه الـCPU.",
      "keywords": "CPU · main memory · I/O · system interconnection",
      "whyPoints": [
        "لما تلاقي List and briefly define، اكتب الاسم وبعده جملة قصيرة عن دوره.",
        "الـALU والـRegisters جوّه الـProcessor، مش من المكوّنات الأربعة على مستوى الـComputer."
      ]
    },
    {
      "slide": 9,
      "q": "List and briefly define the main structural components of a processor.",
      "hint": "دلوقتي المطلوب مكوّنات الـCPU نفسه، مش الـComputer كله.",
      "keywords": "CU · ALU · registers · CPU interconnection",
      "whyPoints": [
        "فرّق بين الـRegisters والـMain Memory، وافتكر الوصلة اللي بين أجزاء الـCPU.",
        "لو السؤال قال Processor بدل Computer يبقى المستوى اتغيّر. متكتبش Main Memory ضمن الأربعة هنا."
      ]
    },
    {
      "slide": 16,
      "q": "What is a stored program computer?",
      "hint": "في نموذج von Neumann، الـProgram والـData موجودين فين؟",
      "keywords": "instructions and data · same read-write main memory",
      "whyPoints": [
        "الـInstructions بتتحمّل في الـMemory بدل ما نغيّر توصيلات الـHardware. وجود الـProgram على الـDisk لوحده مش هو الفكرة.",
        "المهم إن الـInstructions والـData موجودين مع بعض في نفس الـRead-Write Main Memory."
      ]
    },
    {
      "slide": 45,
      "q": "What, in general terms, is meant by: Embedded system?",
      "hint": "اذكر علاقة النظام بالمنتج ووظيفته.",
      "keywords": "hardware and software · larger product · specific functions",
      "whyPoints": [
        "قول إنه جزء من منتج أكبر وليه وظيفة محددة. وجود Real-Time Constraints شائع بس مش شرط في التعريف.",
        "Real-time معناها يلتزم بموعد، مش بس سريع في المتوسط. وEmbedded مش لازم يكون صغير أو متصل بالإنترنت."
      ]
    },
    {
      "slide": 51,
      "q": "What, in general terms, is meant by: ARM architecture?",
      "hint": "اذكر المبدأ التصميمي الأساسي وبعدين مجال الاستخدام.",
      "keywords": "RISC-based · embedded · low power · small area",
      "whyPoints": [
        "التعريف أقوى من فك الاختصار لوحده. ضيف قلة الطاقة أو المساحة عشان توضّح ليه مناسب.",
        "لو الـThumb Instruction طولها 16 bits، ده مش معناه إن الـProcessor نفسه 16-bit. ARM عيلة مش Chip واحدة."
      ]
    },
    {
      "slide": 54,
      "q": "What, in general terms, is meant by: Cloud computing?",
      "hint": "إيه اللي بتطلبه؟ منين؟ وإزاي ترجع الموارد؟",
      "keywords": "on-demand network access · shared pool · rapid provisioning and release",
      "whyPoints": [
        "ركّز على Shared Configurable Resources وسهولة إدارتها. الـCloud Storage خدمة واحدة مش التعريف كله.",
        "التعريف مش مجرد تخزين على الإنترنت. كلمة shared للموارد، وrapidly provisioned and released للمرونة في استخدامها."
      ]
    },
    {
      "slide": 31,
      "q": "Explain Moore’s law.",
      "hint": "سمّي الكمية اللي بتتضاعف، وحدّد الفترة زي المقرر.",
      "keywords": "transistors per chip · doubling · about 18 months",
      "whyPoints": [
        "في صياغة Stallings، اللي بيتضاعف عدد الـTransistors على الـChip مش الـClock Rate.",
        "اكتب transistor count per chip. عبارة CPU speed doubles مش دقيقة حتى لو الأداء اتحسّن."
      ]
    }
  ];

  const midItems = [
    {
      "num": "1",
      "slide": 3,
      "source": "Midterm 2026 · Part I",
      "q": "Which attribute belongs to Computer Architecture rather than Computer Organization?",
      "options": [
        "Control signals and memory technology",
        "The instruction set and number of bits used to represent data types",
        "Physical hardware interfaces between CPU and peripherals",
        "Cooling and power supply circuit design"
      ],
      "correct": 1,
      "whyPoints": [
        "الـProgrammer بيعتمد على الـInstruction Set والـData Types عشان يفهم تأثير كل Instruction.",
        "الـControl Signals والـMemory Technology والـPhysical Interfaces تفاصيل تنظيمية. التبريد والتغذية تفاصيل مادية، مش مواصفات بيشوفها الـProgrammer."
      ]
    },
    {
      "num": "2",
      "slide": 8,
      "source": "Midterm 2026 · Part I",
      "q": "Which of the following lists the four main structural components of a computer system?",
      "options": [
        "CPU, Main Memory, I/O, and System Interconnection",
        "ALU, Registers, Cache, and Hard Disk",
        "Compiler, Assembler, Linker, and Loader",
        "Address Bus, Data Bus, Control Bus, and Power Supply"
      ],
      "correct": 0,
      "whyPoints": [
        "السؤال على مستوى الـComputer. اختار CPU وMain Memory وI/O وSystem Interconnection.",
        "الاختيار التاني خلط مستويات مختلفة، والتالت Software Tools، والرابع خطوط للـBus مش مكوّنات الـComputer الأربعة."
      ]
    },
    {
      "num": "3",
      "slide": 16,
      "source": "Midterm 2026 · Part I",
      "q": "What is the defining principle of a stored-program (von Neumann) computer?",
      "options": [
        "Instructions are hardwired into fixed logic gates",
        "Data and instructions are stored together in a single read-write main memory",
        "Separate memories are physically isolated for code and data",
        "Programs execute directly from secondary tape storage"
      ],
      "correct": 1,
      "whyPoints": [
        "الفرق في عبارة single read-write main memory. الـInstructions والـData في نفس الـMemory.",
        "الـHardwiring عكس تغيير الـProgram بالتحميل. الفصل التام مش نموذج von Neumann، والـTape نوع من الـSecondary Storage."
      ]
    },
    {
      "num": "4",
      "slide": 19,
      "source": "Midterm 2026 · Part I",
      "q": "Which CPU register holds the memory address of the next instruction to be fetched?",
      "options": [
        "Instruction Register (IR)",
        "Memory Buffer Register (MBR)",
        "Program Counter (PC)",
        "Program Status Word (PSW)"
      ],
      "correct": 2,
      "whyPoints": [
        "عبارة next instruction address هي المفتاح. الـPC بيدلّ على مكان الـFetch الجاي.",
        "الـIR للـInstruction الحالية أو الـOpcode في IAS، والـMBR للـWord اللي بتتنقل، والـPSW للـFlags والحالة. الـMAR للـAddress اللي بنستخدمه دلوقتي، مش شرط يكون بتاع الـNext Instruction."
      ]
    }
  ];

  const lastReviews = [
    {
      "slide": 33,
      "q": "List and explain the key characteristics of a computer family.",
      "hint": "حاجتين للتوافق وأربع حاجات بتتدرج مع حجم الموديل.",
      "keywords": "instruction set · OS · speed · I/O · memory · cost",
      "whyPoints": [
        "التشابه بيسهل نقل البرامج، والزيادات في الأداء والموارد بتميّز الموديلات الأكبر. اشرح كل بند بكلمة أو عبارة."
      ],
      "modelAnswerEn": [
        "Similar instruction sets allow program compatibility.",
        "Similar operating systems provide a common interface.",
        "Higher speed reduces processing time.",
        "More I/O ports support more devices.",
        "Larger memory accommodates larger workloads.",
        "Higher cost reflects the extra resources."
      ]
    },
    {
      "slide": 37,
      "q": "What is the key distinguishing feature of a microprocessor?",
      "hint": "محتاج كام Chip عشان تنفّذ كل وظائف الـCPU؟",
      "keywords": "CPU · single integrated circuit",
      "whyPoints": [
        "المهم single chip. الـMicrocontroller بيضم كمان Memory وPeripherals على نفس الـChip."
      ]
    }
  ];

  const past = [
    {
      "num": "4",
      "slide": 47,
      "source": "Mid 2022/23 · Model 3",
      "q": "The ______ system is a term that refers to the expanding interconnection of smart devices, ranging from appliances to tiny sensors.",
      "options": [
        "IoT",
        "Multiprocessor",
        "Cloud computing",
        "Embedded"
      ],
      "correct": 0,
      "whyPoints": [
        "ربط الأجهزة الذكية والـSensors ببعض هو IoT. كلمة Embedded لوحدها مش شرط تتضمّن اتصال بالشبكة."
      ],
      "id": "past-m23-4"
    },
    {
      "num": "5",
      "slide": 7,
      "source": "Mid 2022/23 · Model 3",
      "q": "The interconnections among different components of a computer are known as the ______.",
      "options": [
        "System bus",
        "Cache memory",
        "Processor",
        "Peripheral"
      ],
      "correct": 0,
      "whyPoints": [
        "من بين الاختيارات الـSystem Bus هو مسار الربط. اسم الدور الأعم هو System Interconnection."
      ],
      "id": "past-m23-5"
    },
    {
      "num": "10",
      "slide": 45,
      "source": "Mid 2022/23 · Model 3",
      "q": "The term ______ system refers to the use of electronics and software within a product, as opposed to a general-purpose computer, such as a laptop or desktop system.",
      "options": [
        "Embedded",
        "Cloud computing",
        "IoT",
        "Multiprocessor"
      ],
      "correct": 0,
      "whyPoints": [
        "عبارة within a product هي المفتاح. مفيش شرط اتصال بالإنترنت ولا تعدّد Processors."
      ],
      "id": "past-m23-10"
    },
    {
      "num": "13",
      "slide": 19,
      "source": "Mid 2022/23 · Model 3",
      "q": "The CPU register that holds the instruction read from memory is ______.",
      "options": [
        "MAR",
        "PC",
        "MBR",
        "IR"
      ],
      "correct": 3,
      "whyPoints": [
        "في السؤال العام الإجابة IR. الـWord بتعدّي من خلال الـMBR أثناء النقل. في IAS الـIR بيشيل الـOpcode بس."
      ],
      "id": "past-m23-13"
    },
    {
      "num": "14",
      "slide": 9,
      "source": "Mid 2022/23 · Model 3",
      "q": "Data processing inside the CPU is performed by the ______.",
      "options": [
        "MAR",
        "MBR",
        "PC",
        "ALU"
      ],
      "correct": 3,
      "whyPoints": [
        "الـALU بتعمل الحساب والمنطق. الباقي Registers مش وحدات حساب."
      ],
      "id": "past-m23-14"
    },
    {
      "num": "17",
      "slide": 8,
      "source": "Mid 2022/23 · Model 3",
      "q": "The ______ moves data between the computer and its external environment.",
      "options": [
        "Main memory",
        "I/O",
        "Cache memory",
        "Registers"
      ],
      "correct": 1,
      "whyPoints": [
        "عبارة external environment بتشير لـI/O. الباقي أماكن بنحتفظ فيها بالقيم."
      ],
      "id": "past-m23-17"
    },
    {
      "num": "25",
      "slide": 38,
      "source": "Mid 2022/23 · Model 3",
      "q": "The data bus of the 8086 microprocessor has ______.",
      "options": [
        "16 bits",
        "32 bits",
        "20 bits",
        "8 bits"
      ],
      "correct": 0,
      "whyPoints": [
        "الـData Bus في 8086 عرضها 16 bits. الـ20 bits للـAddress Bus والـ8 bits عرض الـData Bus في 8088."
      ],
      "id": "past-m23-25"
    },
    {
      "num": "28",
      "slide": 8,
      "source": "Mid 2022/23 · Model 3",
      "q": "The ______ is the computer component that interprets and executes instructions.",
      "options": [
        "I/O",
        "System bus",
        "Main memory",
        "Processor"
      ],
      "correct": 3,
      "whyPoints": [
        "الـProcessor هو اللي بيفسّر الـInstructions وبينفّذها. الـMemory بتخزّن والـBus بتوصّل."
      ],
      "id": "past-m23-28"
    },
    {
      "num": "5",
      "slide": 20,
      "source": "Mid Nov 2024 · Model B",
      "q": "The term “fetch cycle” means ______ an instruction.",
      "options": [
        "Executing",
        "Decoding",
        "Reading",
        "Writing"
      ],
      "correct": 2,
      "whyPoints": [
        "الـFetch هو إننا نقرا الـInstruction. الـExecute بييجي بعد ما نفهم العملية المطلوبة."
      ],
      "id": "past-m24-5"
    },
    {
      "num": "6",
      "slide": 19,
      "source": "Mid Nov 2024 · Model B",
      "q": "The contents of the memory location being read are placed in the ______ register.",
      "options": [
        "PC",
        "AC",
        "MBR",
        "MAR"
      ],
      "correct": 2,
      "whyPoints": [
        "كلمة contents معناها اللي بيتنقل فعلًا، وده بيعدّي في MBR. الـAddress بيكون في MAR."
      ],
      "id": "past-m24-6"
    },
    {
      "num": "6",
      "slide": 38,
      "source": "Final Jan 2024 · Model 2",
      "q": "The data bus of the 8088 microprocessor has ______.",
      "options": [
        "32 bits",
        "20 bits",
        "16 bits",
        "8 bits"
      ],
      "correct": 3,
      "whyPoints": [
        "المطلوب الـData Bus مش عرض الشغل جوّه الـChip. في 8088 عرض الـExternal Data Bus هو 8 bits."
      ],
      "id": "past-f24-6"
    },
    {
      "num": "10",
      "slide": 3,
      "source": "Final Jan 2024 · Model 2",
      "q": "Computer ______ refers to the operational units that realize the architectural specifications.",
      "options": [
        "System",
        "Organization",
        "Architecture",
        "Arithmetic"
      ],
      "correct": 1,
      "whyPoints": [
        "كلمة realize هنا معناها تنفّذ المواصفات. عبارة Operational units and interconnections بتوصّلك لـOrganization."
      ],
      "id": "past-f24-10"
    },
    {
      "num": "12",
      "slide": 3,
      "source": "Final Jan 2024 · Model 2",
      "q": "Computer ______ refers to those attributes of a system visible to a programmer.",
      "options": [
        "Arithmetic",
        "Organization",
        "System",
        "Architecture"
      ],
      "correct": 3,
      "whyPoints": [
        "اللي الـProgrammer بيشوفه وبيعتمد عليه اسمه Architecture. طريقة تنفيذه جوّه الجهاز اسمها Organization."
      ],
      "id": "past-f24-12"
    },
    {
      "num": "2.1",
      "slide": 5,
      "source": "Mid Nov 2024 · Model B",
      "q": "______ is the way in which the components are interrelated.",
      "type": "essay",
      "modelAnswerEn": [
        "Structure."
      ],
      "whyPoints": [
        "العلاقات بين الأجزاء اسمها Structure مش وظيفة كل جزء."
      ],
      "id": "past-m24-2-1"
    },
    {
      "num": "2.4",
      "slide": 20,
      "source": "Mid Nov 2024 · Model B",
      "q": "The instruction cycle consists of ______.",
      "type": "essay",
      "modelAnswerEn": [
        "Fetch and execute cycles."
      ],
      "whyPoints": [
        "المرحلتين الأساسيتين Fetch وExecute. الـDecode بيحصل ضمن دورة الـInstruction."
      ],
      "id": "past-m24-2-4"
    },
    {
      "num": "2.10",
      "slide": 9,
      "source": "Mid Nov 2024 · Model B",
      "q": "______ is used for temporary data storage in all CPUs.",
      "type": "essay",
      "modelAnswerEn": [
        "A register."
      ],
      "whyPoints": [
        "الـRegisters أماكن سريعة ومؤقتة داخل الـCPU، غير الـMain Memory."
      ],
      "id": "past-m24-2-10"
    },
    {
      "num": "34",
      "slide": 19,
      "source": "Final Mar 2021 · Model 3",
      "q": "The ______ register specifies the address in memory for the next read or write.",
      "options": [
        "MBR",
        "MAR",
        "AC",
        "IR"
      ],
      "correct": 1,
      "whyPoints": [
        "هو بيسأل عن الـAddress للـRead أو الـWrite، مش بتاع الـNext Instruction. الـMAR للمكان والـMBR للمحتوى."
      ],
      "id": "past-f21-34"
    },
    {
      "num": "35",
      "slide": 41,
      "source": "Final Mar 2021 · Model 3",
      "q": "The valid and major measurement of performance of any computer is ______.",
      "options": [
        "Clock rate",
        "Instruction set",
        "Execution time",
        "Delay time"
      ],
      "correct": 2,
      "whyPoints": [
        "قارن زمن تنفيذ نفس الشغل. الـClock Rate مش بيحدد الـInstruction Count ولا متوسط الـCycles لكل Instruction."
      ],
      "id": "past-f21-35"
    },
    {
      "num": "37",
      "slide": 16,
      "source": "Final Mar 2021 · Model 3",
      "q": "Each memory location contains a binary number that can be interpreted as ______.",
      "options": [
        "An instruction",
        "Data",
        "Either an instruction or data",
        "An address"
      ],
      "correct": 2,
      "whyPoints": [
        "في von Neumann الـInstructions والـData في نفس الـMemory. تفسير الـWord بيعتمد على طريقة استخدامها."
      ],
      "id": "past-f21-37"
    },
    {
      "num": "20",
      "slide": 11,
      "source": "Final Jan 2024 · Model 2",
      "q": "The memory between processor and main memory is ______.",
      "options": [
        "Hard disk",
        "Cache",
        "Registers",
        "CD-ROM"
      ],
      "correct": 1,
      "whyPoints": [
        "الـCache أقرب للـCPU وأسرع من الـMain Memory، والـRegisters جوّه الـCPU نفسه."
      ],
      "id": "past-f24-20"
    },
    {
      "num": "24",
      "slide": 5,
      "source": "Final Jan 2024 · Model 2",
      "q": "The operation of each individual component as part of a system is called ______.",
      "options": [
        "Communication",
        "Structure",
        "Function",
        "ALU"
      ],
      "correct": 2,
      "whyPoints": [
        "operation بتوصف الوظيفة. لو السؤال عن علاقة المكوّنات ببعض هتختار Structure."
      ],
      "id": "past-f24-24"
    },
    {
      "num": "31",
      "slide": 8,
      "source": "Final Jan 2024 · Model 2",
      "q": "The component of the computer responsible for data processing is the ______.",
      "options": [
        "I/O",
        "Interconnection",
        "CPU",
        "Memory"
      ],
      "correct": 2,
      "whyPoints": [
        "هنا بنتكلّم عن الـComputer كله فالإجابة CPU. لو السؤال من جوّه الـCPU اختار ALU."
      ],
      "id": "past-f24-31"
    },
    {
      "num": "34",
      "slide": 5,
      "source": "Final Jan 2024 · Model 2",
      "q": "The way in which the components are interrelated is called ______.",
      "options": [
        "Structure",
        "ALU",
        "Function",
        "Communication"
      ],
      "correct": 0,
      "whyPoints": [
        "interrelated معناها توصيل المكوّنات وعلاقاتها، مش دور كل جزء."
      ],
      "id": "past-f24-34"
    },
    {
      "num": "41",
      "slide": 9,
      "source": "Final Jan 2024 · Model 2",
      "q": "The ______ interprets each instruction and generates the required control signals.",
      "options": [
        "Registers",
        "Bus",
        "Memory",
        "Control unit"
      ],
      "correct": 3,
      "whyPoints": [
        "الـCU بتطلّع Control Signals، والـRegisters بتمسك القيم، والـBus بتوصّل الإشارات، والـMemory بتخزّن."
      ],
      "id": "past-f24-41"
    },
    {
      "num": "4",
      "slide": 3,
      "source": "Final Jan 2025 · Model 1",
      "q": "It is an ______ design issue whether a computer will have a multiply instruction.",
      "options": [
        "Arithmetic",
        "System",
        "Organization",
        "Architecture"
      ],
      "correct": 3,
      "whyPoints": [
        "السؤال عن وجود الـMultiply Instruction أصلًا في الـISA. ده Architecture. طريقة تنفّيذها هي الـOrganization."
      ],
      "id": "past-f25-4"
    },
    {
      "num": "5",
      "slide": 38,
      "source": "Final Jan 2025 · Model 1",
      "q": "The address bus of the 8086 microprocessor has ______.",
      "options": [
        "32 bits",
        "8 bits",
        "20 bits",
        "16 bits"
      ],
      "correct": 2,
      "whyPoints": [
        "المطلوب الـAddress Bus مش الـData Bus. عرضها 20 bits وده يسمح بعنونة 1 MB لو كل Address بيشاور على Byte."
      ],
      "id": "past-f25-5"
    }
  ];

  const authored = [
    {
      "id": "drill-isa",
      "slide": 3,
      "num": "1",
      "q": "Can two processors have the same architecture but different organizations? Briefly justify your answer.",
      "whyPoints": [
        "التوافق في الـArchitecture معناه إن الـProgram بيشوف نفس المواصفات. مش شرط الدوائر الداخلية تبقى متطابقة."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Yes. They can implement the same programmer-visible specifications with different hardware units and interconnections."
      ],
      "keywords": "programmer-visible · implementation"
    },
    {
      "id": "drill-implementation",
      "slide": 3,
      "num": "2",
      "q": "Changing memory technology without changing the programmer-visible interface is an architectural change.",
      "whyPoints": [
        "اللي اتغيّر طريقة التنفيذ، مش الواجهة اللي بيشوفها الـProgram ولا تأثير الـInstructions. يبقى Organization."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 1
    },
    {
      "id": "drill-movement",
      "slide": 6,
      "num": "3",
      "q": "Which computer function includes both I/O and data communication?",
      "whyPoints": [
        "الاتنين Data Movement. الفرق في طريقة الاتصال والمسافة، مش في الـFunction الأساسية."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Data storage",
        "Data movement",
        "Control",
        "Data processing"
      ],
      "correct": 1
    },
    {
      "id": "drill-control",
      "slide": 6,
      "num": "4",
      "q": "What is the role of control among the four computer functions?",
      "whyPoints": [
        "الـControl بيحدّد الترتيب والتوقيت، مش هو اللي بيحسب أو بيخزّن بنفسه."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Control directs and coordinates data processing, storage and movement."
      ],
      "keywords": "directs · coordinates"
    },
    {
      "id": "drill-cache",
      "slide": 11,
      "num": "5",
      "q": "Cache and registers are two names for the same storage component.",
      "whyPoints": [
        "الـRegisters جوّه الـCPU. الـCache بتحتفظ بنسخ من معلومات غالبًا هنحتاجها قريب عشان تقلل الـAccess Time."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 1
    },
    {
      "id": "drill-word",
      "slide": 18,
      "num": "6",
      "q": "How many bits form one IAS instruction, and how are they divided?",
      "whyPoints": [
        "الـWord كاملة 40 bits وفيها اتنين Instructions. المطلوب Instruction واحدة بس."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "20 bits: an 8-bit opcode and a 12-bit address."
      ],
      "keywords": "20 bits · opcode · address"
    },
    {
      "id": "drill-ibr",
      "slide": 20,
      "num": "7",
      "q": "When the right-hand IAS instruction is already in IBR, which access is avoided?",
      "whyPoints": [
        "وفّرنا Fetch للـInstruction Word، لكن الـOperand ممكن يحتاج Read إضافية."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Every access to memory",
        "Reading an operand from memory",
        "Fetching the same instruction word again",
        "Writing the result to memory"
      ],
      "correct": 2
    },
    {
      "id": "drill-moore",
      "slide": 31,
      "num": "8",
      "q": "Moore’s law states that processor clock frequency doubles every 18 months.",
      "whyPoints": [
        "القانون بيتكلم عن عدد الـTransistors على الـChip، مش الـClock Rate. الفترة المذكورة في الكتاب ملاحظة تاريخية."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 1
    },
    {
      "id": "drill-generation",
      "slide": 26,
      "num": "9",
      "q": "Which technology distinguishes the third generation of computers?",
      "whyPoints": [
        "الـDiscrete Transistors للجيل التاني، والـIntegrated Circuits للجيل التالت."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Integrated circuits",
        "Discrete transistors",
        "Vacuum tubes",
        "Magnetic core storage alone"
      ],
      "correct": 0
    },
    {
      "id": "drill-integration",
      "slide": 29,
      "num": "10",
      "q": "State two consequences of increasing the number of components integrated on a chip.",
      "whyPoints": [
        "لما العناصر تبقى أقرب ومسارات التوصيل الخارجية أقل، الإشارة تقطع مسافة أقل ونقط الأعطال تقل."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Shorter electrical paths can increase operating speed.",
        "Fewer external connections can improve reliability."
      ],
      "keywords": "shorter paths · fewer connections"
    },
    {
      "id": "drill-intel",
      "slide": 43,
      "num": "11",
      "q": "Which processor first introduced the x86 architecture?",
      "whyPoints": [
        "بداية x86 هي 8086. أما 8088 فنسخة لاحقة بـExternal Data Bus أضيق."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Intel 4004",
        "Intel 8080",
        "Intel 8088",
        "Intel 8086"
      ],
      "correct": 3
    },
    {
      "id": "drill-parallel",
      "slide": 44,
      "num": "12",
      "q": "Distinguish superscalar execution from multicore processing.",
      "whyPoints": [
        "الأولى بتوصف كام Instruction ممكن تبدأ في نفس الـCycle جوّه Core واحدة. التانية بتوصف عدد الـCores على الـChip."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Superscalar execution issues multiple independent instructions in a cycle within one core.",
        "Multicore processing uses multiple cores on a chip."
      ],
      "keywords": "instructions per cycle · cores per chip"
    },
    {
      "id": "drill-mcu",
      "slide": 49,
      "num": "13",
      "q": "How does a microcontroller differ from a microprocessor in terms of integration?",
      "whyPoints": [
        "الاتنين فيهم CPU. الفرق إن الـMicrocontroller بيضم كمان Memory وPeripherals على نفس الـChip."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "A microprocessor integrates the CPU on one chip.",
        "A microcontroller also integrates memory and I/O peripherals."
      ],
      "keywords": "CPU · memory · I/O"
    },
    {
      "id": "drill-real-time",
      "slide": 45,
      "num": "14",
      "q": "A real-time requirement is satisfied whenever average execution speed is high, even if deadlines are missed.",
      "whyPoints": [
        "الاستجابة لازم تحصل في الموعد المطلوب. المتوسط العالي مش ضمان لزمن استجابة كل حدث."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 1
    },
    {
      "id": "drill-deep",
      "slide": 50,
      "num": "15",
      "q": "Which property best describes a deeply embedded system?",
      "whyPoints": [
        "القيود على الوقت والطاقة والـMemory ودور النظام أهم من شكل الواجهة."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "It requires a desktop operating system.",
        "It serves one task under tight resource limits.",
        "It always has a graphical interface.",
        "It needs unlimited memory."
      ],
      "correct": 1
    },
    {
      "id": "drill-processors",
      "slide": 48,
      "num": "16",
      "q": "What distinguishes an application processor from a dedicated processor?",
      "whyPoints": [
        "الاختيار مرتبط بتنوّع الوظائف والموارد المطلوبة مش باسم المنتج."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "An application processor supports complex operating systems and varied applications.",
        "A dedicated processor is designed for a limited set of tasks."
      ],
      "keywords": "complex OS · limited tasks"
    },
    {
      "id": "drill-arm-risc",
      "slide": 51,
      "num": "17",
      "q": "Which design principle is the ARM architecture based on?",
      "whyPoints": [
        "ARM مبنية على RISC. عيلة x86 هي اللي مرتبطة تاريخيًا باتجاه CISC في الفصل ده."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "CISC",
        "RISC",
        "Cloud networking",
        "Memory interleaving"
      ],
      "correct": 1
    },
    {
      "id": "drill-profile",
      "slide": 52,
      "num": "18",
      "q": "Which Cortex family targets predictable, low-latency real-time response?",
      "whyPoints": [
        "الـCortex-R مناسب للـReal-Time Control. الفئات التانية موجّهة للـApplications أو الـMicrocontrollers."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Cortex-A",
        "Cortex-M0+",
        "Cortex-R",
        "Cortex-A50"
      ],
      "correct": 2
    },
    {
      "id": "drill-mmu",
      "slide": 52,
      "num": "19",
      "q": "What is the difference between an MMU and an MPU?",
      "whyPoints": [
        "الـMMU بترجم الـAddresses، والـMPU بتحدّد مين مسموح له يوصل لكل منطقة في الـMemory."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "An MMU translates virtual addresses into physical addresses.",
        "An MPU controls access to defined memory regions."
      ],
      "keywords": "translation · protection"
    },
    {
      "id": "drill-cortex",
      "slide": 53,
      "num": "20",
      "q": "The Cortex-M3 core uses separate instruction and data paths.",
      "whyPoints": [
        "ده أسلوب Harvard. فصل المسارين بيسمح بتداخل الـInstruction Fetch والـData Access."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0
    },
    {
      "id": "drill-family",
      "slide": 52,
      "num": "21",
      "q": "State the main target of each ARM Cortex profile: A, R and M.",
      "whyPoints": [
        "المطلوب هدف كل فئة مش تاريخ ظهورها أو ترددها."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Cortex-A: application processing.",
        "Cortex-R: real-time control.",
        "Cortex-M: microcontrollers."
      ],
      "keywords": "applications · real time · microcontrollers"
    },
    {
      "id": "drill-thumb",
      "slide": 51,
      "num": "22",
      "q": "Why was the original Thumb instruction set introduced?",
      "whyPoints": [
        "ترميز الـInstruction في عدد Bits أقل بيوفّر مساحة للكود. طول الـInstruction مش هو عرض الـData اللي الـCPU يقدر يعالجها."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "To improve code density by encoding a subset of ARM instructions in 16 bits."
      ],
      "keywords": "code density · 16-bit encoding"
    },
    {
      "id": "drill-paas",
      "slide": 56,
      "num": "23",
      "q": "Which model lets a customer deploy applications on a provider-managed runtime?",
      "whyPoints": [
        "إنت بتوفّر الـApplication، والـProvider بيدير الـPlatform والـRuntime. في SaaS بتاخد Application جاهز."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "SaaS",
        "IaaS",
        "PaaS",
        "Traditional IT"
      ],
      "correct": 2
    },
    {
      "id": "drill-services",
      "slide": 56,
      "num": "24",
      "q": "List the three cloud service models and state what the customer receives in each.",
      "whyPoints": [
        "المقارنة مبنية على اللي العميل بياخده جاهز. من IaaS لحد SaaS كل مرة الـProvider بيتولّى إدارة طبقات أكتر."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "IaaS: computing, storage and networking resources.",
        "PaaS: a managed platform for deploying applications.",
        "SaaS: a ready-to-use application."
      ],
      "keywords": "infrastructure · platform · software"
    },
    {
      "id": "drill-network",
      "slide": 55,
      "num": "25",
      "q": "How does cloud networking differ from cloud storage?",
      "whyPoints": [
        "الـNetworking طريقة الاتصال بالخدمة. الـStorage هي المساحة اللي بتحفظ فيها الـData."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "essay",
      "modelAnswerEn": [
        "Cloud networking provides and manages connectivity to cloud services.",
        "Cloud storage provides remotely hosted, scalable data storage."
      ],
      "keywords": "connectivity · storage capacity"
    },
    {
      "id": "drill-saas",
      "slide": 56,
      "num": "26",
      "q": "Which model normally leaves the customer with the least responsibility for managing the underlying software stack?",
      "whyPoints": [
        "في SaaS بتستخدم الـApplication جاهز، والـProvider بيتولى تشغيله والطبقات اللي تحته."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "Traditional IT",
        "PaaS",
        "IaaS",
        "SaaS"
      ],
      "correct": 3
    },
    {
      "id": "drill-on-demand",
      "slide": 54,
      "num": "27",
      "q": "Rapid provisioning and release of shared resources are central features of cloud computing.",
      "whyPoints": [
        "الفكرة الأساسية إن الموارد متاحة عند الطلب ومن الممكن توفيرها وتحريرها بسرعة وبإدارة قليلة."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0
    },
    {
      "id": "drill-iaas",
      "slide": 56,
      "num": "28",
      "q": "Which cloud model gives the customer the most direct control over the deployed operating system and applications?",
      "whyPoints": [
        "في IaaS بتاخد Infrastructure تقدر تشغّل عليها الـSoftware بتاعك، وتحكّمك فيها أوسع من PaaS أو SaaS."
      ],
      "source": "Practice · تدريب من إعدادنا",
      "type": "mcq",
      "options": [
        "IaaS",
        "SaaS",
        "PaaS",
        "Cloud storage only"
      ],
      "correct": 0
    }
  ];

  const written = (items, group, prefix, source) => items.map((item, index) => ({
    id: `${prefix}-${index + 1}`, group, num: `1.${index + 1}`, type: 'essay', source,
    ...item, modelAnswerEn: item.modelAnswerEn || answerAt(item.slide)
  }));
  const doctor = written(sheetItems, 'doctor', 'dr', 'Dr. Nabil Lashin · Sheet 1');
  const mid = midItems.map(item => ({...item, id: `mid-${item.num}`, group: 'mid', examKind: 'midterm', keepOrder: true}));
  const review = written([...sheetItems.slice(0, 6), sheetItems[9], ...lastReviews], 'review', 'rev', 'Stallings · Review · p. 42');
  const archive = past.map(item => ({...item, group: 'archive', keepOrder: true,
    examKind: item.source.startsWith('Final') ? 'final' : 'midterm'}));
  const practice = authored.map(item => ({...item, group: 'practice'}));
  // Published order after the v2-to-v3 migration in chapter.js.
  const questions = [...doctor, ...mid, ...review, ...archive, ...practice];
  for (const question of questions) {
    const ref = at(question.slide);
    const pages = ref.nbPages;
    const pageSpan = pages.length > 1 ? `${pages[0]}–${pages[pages.length - 1]}` : pages[0];
    question.origin = `${ref.title} · الكتاب ص ${pageSpan}`;
    question.topicId = ref.topicId;
  }
  window.ARCH_CHAPTER_QUIZZES = {
    ...window.ARCH_CHAPTER_QUIZZES,
    '1': {
      id: '1', title: 'Chapter 1 · Basic Concepts and Computer Evolution', shortTitle: 'Chapter 1 · Basic Concepts and Computer Evolution',
      shortTab: 'Chapter 1', kicker: 'CS221 · Chapter 1', lessonUrl: 'lesson.html?lecture=1',
      summaryUrl: 'summary.html?lecture=1', questions
    }
  };
})();
