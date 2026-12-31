/* Verified against the original photographed examinations. Suggested answers, not an official marking key. */
window.ARCH_PAST_EXAMS = window.ARCH_PAST_EXAMS || {};
window.ARCH_PAST_EXAMS['mid-2026'] = {
  "id": "mid-2026",
  "kind": "midterm",
  "title": "Midterm · November 2026",
  "shortTitle": "Midterm · November 2026",
  "shortTab": "Mid · Nov 2026",
  "kicker": "Computer Architecture · Original paper",
  "duration": "",
  "sourceUrl": "../../materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=1",
  "sourceNotice": "من صور ميد السنة: أرقام الورقة محفوظة. في 11 مربّعات الخطوات مش ظاهرة، وفي 14 الجزء السفلي مقطوع. الحل المعروض للمقروء بس، وملاحظات المراجعة مميّزة عن نص الورقة. كل أسئلة الميد معانا. الإجابات المشروحة مقترحة للمذاكرة، مش نموذج تصحيح رسمي.",
  "questions": [
    {
      "id": "mid-2026-q1",
      "num": "Q1",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "Which attribute belongs to Computer Architecture rather than Computer Organization?",
      "origin": "Chapter 1 · §1.1",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 1 · §1.1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#design",
      "sourcePage": 1,
      "type": "mcq",
      "options": [
        "Control signals and memory technology",
        "The instruction set and number of bits used to represent data types",
        "Physical hardware interfaces between CPU and peripherals",
        "Cooling and power supply circuit design"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الـControl Signals وتكنولوجيا الـMemory تفاصيل تنفيذ داخلية، فالاختيار بيتكلم عن Organization.",
        "B · صح: البرنامج بيعتمد على الـInstruction Set وشكل الـData عشان يشتغل صح؛ دي مواصفات ظاهرة للمبرمج.",
        "C · مش الإجابة: الـPhysical Interface بيوصف الوصلات اللي بتحقّق التواصل، مش الواجهة المنطقية الظاهرة للبرنامج.",
        "D · مش الإجابة: التبريد ودائرة التغذية جزء من بناء الجهاز الفعلي، مش من مواصفات تنفيذ البرنامج المنطقية."
      ]
    },
    {
      "id": "mid-2026-q2",
      "num": "Q2",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "Which of the following lists the four main structural components of a computer system?",
      "origin": "Chapter 1 · §1.2",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 1 · §1.2",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#inside",
      "sourcePage": 1,
      "type": "mcq",
      "options": [
        "CPU, main memory, I/O, and system interconnection",
        "ALU, registers, cache, and hard disk",
        "Compiler, assembler, linker, and loader",
        "Address bus, data bus, control bus, and power supply"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: دول الأربع وحدات على مستوى الجهاز: معالجة، ذاكرة، اتصال بالخارج، وربط بينهم.",
        "B · مش الإجابة: الـALU والـRegisters جوّه الـCPU، والباقي أمثلة تخزين. القائمة مش أربع وحدات على نفس المستوى.",
        "C · مش الإجابة: دول Software Tools، مش مكوّنات الكمبيوتر البنيوية.",
        "D · مش الإجابة: أول تلاتة أنواع خطوط، يعني وصف لطريقة الربط بس، والـPower Supply مش بديل للـCPU أو الـMemory."
      ]
    },
    {
      "id": "mid-2026-q3",
      "num": "Q3",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "What is the defining principle of a stored-program (von Neumann) computer?",
      "origin": "Chapters 1 and 3 · Stored program",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapters 1 and 3 · Stored program",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#components",
      "sourcePage": 1,
      "type": "mcq",
      "options": [
        "Instructions are hardwired into fixed logic gates",
        "Data and instructions are stored together in a single read-write main memory",
        "Separate memories are physically isolated for code and data",
        "Programs execute directly from secondary tape storage"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: ده Hardwired Program؛ تغيير البرنامج هنا مرتبط بتغيير التوصيلات.",
        "B · صح: في نموذج فون نيومان الأمر والبيانات في نفس الـRead-write Memory، والـCPU بيحدد استخدام المحتوى حسب العملية.",
        "C · مش الإجابة: فصل مخزن الكود والبيانات مش المبدأ المطلوب في السؤال.",
        "D · مش الإجابة: التخزين على Tape مش هو الجلب والتنفيذ من Main Memory."
      ]
    },
    {
      "id": "mid-2026-q4",
      "num": "Q4",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "Which CPU register holds the memory address of the next instruction to be fetched?",
      "origin": "Chapter 3 · §3.1",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 3 · §3.1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#registers",
      "sourcePage": 1,
      "type": "mcq",
      "options": [
        "Instruction Register (IR)",
        "Memory Buffer Register (MBR)",
        "Program Counter (PC)",
        "Program Status Word (PSW)"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: IR بيمسك الأمر الحالي نفسه، مش عنوان الجاي.",
        "B · مش الإجابة: MBR بيمسك الـWord اللي بتتنقل مع الـMemory.",
        "C · صح: الـPC بيحدد الـAddress اللي هيبدأ منه الـFetch الجاي.",
        "D · مش الإجابة: PSW بيوصف الحالة وأعلامها، مش مكان الجلب."
      ]
    },
    {
      "id": "mid-2026-q5",
      "num": "Q5",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "Which CPU component stores condition codes (flags like Zero, Carry, Overflow) and interrupt-enable bits?",
      "origin": "Chapter 14 · §14.2",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 14 · §14.2",
      "notIncluded": false,
      "sourcePage": 1,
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
      "studyUrl": "lesson.html?lecture=6#processor-registers"
    },
    {
      "id": "mid-2026-q6",
      "num": "Q6",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "In direct access (such as a magnetic disk), individual blocks have unique addresses, and access involves a direct jump to a general vicinity followed by a sequential search.",
      "origin": "Chapter 4 · §4.1",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 4 · §4.1",
      "notIncluded": false,
      "sourcePage": 2,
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
      "studyUrl": "lesson.html?lecture=3#memory-basics"
    },
    {
      "id": "mid-2026-q7",
      "num": "Q7",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "During an indirect cycle, the CPU fetches the effective address of an operand from memory before executing the instruction.",
      "origin": "Chapter 14 · §14.3",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 14 · §14.3",
      "notIncluded": false,
      "sourcePage": 2,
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
      "studyUrl": "lesson.html?lecture=6#subcycles"
    },
    {
      "id": "mid-2026-q8",
      "num": "Q8",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "An arithmetic overflow or division by zero generates a timer interrupt rather than a program interrupt.",
      "origin": "Chapter 3 · §3.2",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 3 · §3.2",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#interrupts",
      "sourcePage": 2,
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الـTimer مالوش علاقة بالعملية الحسابية اللي سببت الحدث.",
        "B · صح: في تصنيف المقرر الخطأ أثناء تنفيذ Instruction يولّد Program Interrupt، مش Timer Interrupt."
      ]
    },
    {
      "id": "mid-2026-q9",
      "num": "Q9",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "A data hazard occurs when an instruction depends on the result of a previous instruction still in the pipeline.",
      "origin": "Chapter 14 · §14.4",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 14 · §14.4",
      "notIncluded": false,
      "sourcePage": 2,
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
      "studyUrl": "lesson.html?lecture=6#pipeline"
    },
    {
      "id": "mid-2026-q10",
      "num": "Q10",
      "section": "Part I · Multiple choice and true/false · 10 points",
      "q": "Increasing the number of address lines increases the maximum physical memory capacity the CPU can address.",
      "origin": "Chapter 3 · §3.4",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 3 · §3.4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#bus",
      "sourcePage": 2,
      "type": "tf",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: كل Address Bit إضافية بتضاعف عدد الأماكن الممكن اختيارها. مع ثبات حجم المكان، الحد الأقصى للسعة بيزيد.",
        "B · مش الإجابة: زيادة الخطوط مش معناها تركيب Memory أكتر فعلًا، لكن السؤال عن الحد الأقصى القابل للعنونة."
      ]
    },
    {
      "id": "mid-2026-q11",
      "num": "Q11",
      "section": "Part II · Minimal writing · 20 points",
      "q": "Instruction pipelining speedup calculation (2 pts): 2.5 GHz clock, 5 stages, 1,500,000 instructions, one issued per cycle and no branch/stall penalties. Find the speedup.",
      "origin": "Chapter 14 · §14.4 · Sheet 14.7",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 14 · §14.4 · Sheet 14.7",
      "notIncluded": false,
      "sourcePage": 2,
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
      "studyUrl": "lesson.html?lecture=6#sheet-147"
    },
    {
      "id": "mid-2026-q12",
      "num": "Q12",
      "section": "Part II · Minimal writing · 20 points",
      "q": "Describe the data flow during the fetch cycle and the interrupt cycle. (4 pts)",
      "origin": "Chapter 14 · §14.3; Chapter 3 · §3.2",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 14 · §14.3; Chapter 3 · §3.2",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=6#subcycles",
      "sourcePage": 3,
      "type": "essay",
      "modelAnswerEn": [
        "Fetch: PC → MAR; read the instruction from memory into MBR; advance PC; MBR → IR.",
        "Interrupt: save the return PC and required status; load PC with the handler address and fetch the handler’s first instruction. In the textbook memory-save model, the return PC passes through MBR to a save location selected by MAR."
      ],
      "whyPoints": [
        "في الـFetch السؤال عن اتجاه الـAddress والـWord؛ مش كفاية تقول إننا قرينا حاجة.",
        "في الـInterrupt لو غيّرت الـPC قبل ما تأمّن عنوان الرجوع هتضيّع مكان استكمال البرنامج. قول Save وبعدين Transfer."
      ]
    },
    {
      "id": "mid-2026-q13",
      "num": "Q13",
      "section": "Part II · Minimal writing · 20 points",
      "q": "Write one key rule or trade-off for each cache mapping method shown: direct mapping and associative mapping. (4 pts)",
      "origin": "Chapter 4 · §4.3 · Sheet 4.4",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 4 · §4.3 · Sheet 4.4",
      "notIncluded": false,
      "sourcePage": 4,
      "type": "essay",
      "modelAnswerEn": [
        "Direct mapping: each main-memory block can use exactly one cache line; implementation is simple, but competing blocks can conflict.",
        "Fully associative mapping: a block may use any cache line; this reduces placement conflicts but requires a more expensive tag search."
      ],
      "whyPoints": [
        "السطرين الظاهرين هما Direct وAssociative. ماضفناش Set-associative على إنه مطلب مكتوب هنا.",
        "One line معناه مكان واحد مسموح للبلوك، مش إن الـCache كلها فيها Line واحدة. Any line مش معناه إن نفس البلوك لازم يتكرّر في كل الخطوط."
      ],
      "studyUrl": "lesson.html?lecture=3#cache-mapping"
    },
    {
      "id": "mid-2026-q14",
      "num": "Q14",
      "section": "Part II · Minimal writing · 20 points",
      "q": "Pipeline Hazards & I/O Module Functions (4 pts). Give a brief example or definition for each item. Visible prompts: Data Hazard (example); Structural Hazard (example).",
      "origin": "Chapters 14 and 7 · Sheet 14.5 / 7.3",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapters 14 and 7 · Sheet 14.5 / 7.3",
      "notIncluded": false,
      "sourcePage": 4,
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
      "studyUrl": "lesson.html?lecture=6#pipeline"
    },
    {
      "id": "mid-2026-q15",
      "num": "Q15",
      "section": "Part II · Minimal writing · 20 points",
      "q": "Define the differences between programmed I/O, interrupt-driven I/O, and DMA, including the CPU role in each. (6 pts)",
      "origin": "Chapter 7 · §§7.3–7.5 · Sheet 7.4",
      "source": "Midterm · November 2026",
      "examKind": "midterm",
      "examId": "mid-2026",
      "scopeLabel": "Chapter 7 · §§7.3–7.5 · Sheet 7.4",
      "notIncluded": false,
      "sourcePage": 5,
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
      "studyUrl": "lesson.html?lecture=5#io-programmed"
    }
  ]
};

window.ARCH_PAST_EXAMS = window.ARCH_PAST_EXAMS || {};
window.ARCH_PAST_EXAMS['final-dec-2025'] = {
  "id": "final-dec-2025",
  "kind": "final",
  "title": "Final · 31 December 2025",
  "shortTitle": "Final · 31 December 2025",
  "shortTab": "Final · Dec 2025",
  "kicker": "Computer Architecture · Original paper",
  "duration": "180 min · 60 marks",
  "sourceUrl": "../../materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=6",
  "sourceNotice": "دي ورقة 31 ديسمبر 2025، مش ورقة يناير. الأصل أربع مجموعات بواقع 15 درجة للمجموعة. فصلنا البنود المركّبة عشان تقدر تحل كل جزئية لوحدها. ✕ معناها خارج النظري المحدد في شيتات السنة، مش إن السؤال غلط أو ملوش حل. الإجابات المشروحة مقترحة للمذاكرة، مش نموذج تصحيح رسمي.",
  "questions": [
    {
      "id": "final-dec-2025-q1-1",
      "num": "Q1.1",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Toggle condition can be found in which of the following?",
      "origin": "Digital logic · خارج النظري المحدد",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital logic · خارج النظري المحدد",
      "notIncluded": true,
      "notIncludedReason": "خواص JK والـLatch كدوائر تفصيلية مش ضمن الأقسام المحددة في شيتات النظري.",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "J-K flip-flop",
        "D flip-flop",
        "J-K latch",
        "S-R latch"
      ],
      "correct": 0,
      "keepOrder": true,
      "whyPoints": [
        "A · صح: الإجابة الدراسية المتوقعة هي J-K flip-flop: عند J وK بواحد، الخرج يعكس حالته عند حافة الـClock.",
        "B · مش الإجابة: الـD flip-flop ينسخ D عند الحافة. مش عنده حالة Toggle مخصّصة من غير Feedback.",
        "C · مش الإجابة: الـJ-K latch حساس للمستوى؛ ممكن يحصل تكرار للتغيير أو Race-around، مش Toggle واحد محدّد عند الحافة. صياغة السؤال مختصرة والاختيار الأول هو المعتاد.",
        "D · مش الإجابة: الـS-R latch عنده Set وReset وHold، مش وضع Toggle آمن لما الاتنين مفعّلين."
      ]
    },
    {
      "id": "final-dec-2025-q1-2",
      "num": "Q1.2",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The way in which the components are interrelated is called what?",
      "origin": "Chapter 1 · §1.2",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 1 · §1.2",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#jobs",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "Communication",
        "Function",
        "Structure",
        "ALU"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Communication نقل معلومات، مش اسم علاقة كل أجزاء النظام ببعض.",
        "B · مش الإجابة: Function دور المكوّن، مش تركيبه مع غيره.",
        "C · صح: Structure بتوصف العلاقات والتوصيلات بين المكوّنات.",
        "D · مش الإجابة: ALU اسم وحدة بتنفّذ عمليات، مش وصف العلاقات."
      ]
    },
    {
      "id": "final-dec-2025-q1-3",
      "num": "Q1.3",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "All circuits in this system change their state at certain precisely defined instants. What kind of system is it?",
      "origin": "صلة بالمقرر: Chapter 20 · Clock and timing؛ المقصود فكرة التزامن، مش تصميم دائرة.",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "صلة بالمقرر: Chapter 20 · Clock and timing؛ المقصود فكرة التزامن، مش تصميم دائرة.",
      "notIncluded": false,
      "sourcePage": 6,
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
      "studyUrl": "lesson.html?lecture=7#control-signals"
    },
    {
      "id": "final-dec-2025-q1-4",
      "num": "Q1.4",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Bus multiplexing can be implemented using which component?",
      "origin": "Digital implementation of a bus",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital implementation of a bus",
      "notIncluded": true,
      "notIncludedReason": "3.4 بتشرح الـShared Bus وخطوطه، مش تنفيذ Bus Multiplexing بالـTri-state Buffers.",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "Clocks",
        "Flip-flops",
        "Registers",
        "Tri-state buffers"
      ],
      "correct": 3,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Clock بتنظّم التوقيت بس؛ مش بتفصل خرج المصدر عن الخط.",
        "B · مش الإجابة: Flip-flop بيخزن Bit. التخزين لوحده مش اختيار المصدر اللي هيسوق الـBus.",
        "C · مش الإجابة: Register بيمسك مجموعة Bits وممكن يبقى مصدر، لكن لازم وسيلة تفعّل مصدر واحد وتعزل الباقي.",
        "D · صح: Tri-state buffer يقدر يخلّي الخرج High impedance لما مش مختار، فيشارك أكتر من مصدر نفس الخط من غير تضارب."
      ]
    },
    {
      "id": "final-dec-2025-q1-5",
      "num": "Q1.5",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Data processing inside the CPU is performed by which component?",
      "origin": "Chapter 1 · §1.2",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 1 · §1.2",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#inside",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "PC",
        "MBR",
        "MAR",
        "ALU"
      ],
      "correct": 3,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: PC بيحتفظ بعنوان الجلب الجاي.",
        "B · مش الإجابة: MBR بيمسك الكلمة اللي بتتنقل مع الـMemory.",
        "C · مش الإجابة: MAR بيمسك عنوان الوصول للـMemory.",
        "D · صح: الـALU بتعمل العمليات الحسابية والمنطقية على القيم نفسها."
      ]
    },
    {
      "id": "final-dec-2025-q1-6",
      "num": "Q1.6",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The interconnections among different components of a computer are known as the _____.",
      "origin": "Chapters 1 and 3 · System interconnection",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapters 1 and 3 · System interconnection",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#bus",
      "sourcePage": 6,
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
      ]
    },
    {
      "id": "final-dec-2025-q1-7",
      "num": "Q1.7",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The data bus of the 8086 microprocessor has how many bits?",
      "origin": "Chapter 1 · Intel evolution / Table 1.4",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 1 · Intel evolution / Table 1.4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#speed",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "32 bits",
        "8 bits",
        "16 bits",
        "20 bits"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: 32 مش عرض الـExternal Data Bus للـ8086 في جدول الكتاب.",
        "B · مش الإجابة: 8 Bits هي عرض Data Bus في 8088، وده سبب اللخبطة الشائع.",
        "C · صح: الـ8086 عنده Data Bus بعرض 16 Bits. ده ظاهر في جدول تطور Intel في أول فصل.",
        "D · مش الإجابة: 20 Bits عرض الـAddress Bus للـ8086، مش الـData Bus."
      ]
    },
    {
      "id": "final-dec-2025-q1-8",
      "num": "Q1.8",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "What is the name of the lowest 8 bits of the DX register?",
      "origin": "Chapter 14 · §14.2 · 8086 register organization؛ مثال على تسمية النصف الأقل من الـData Register.",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 14 · §14.2 · 8086 register organization؛ مثال على تسمية النصف الأقل من الـData Register.",
      "notIncluded": false,
      "sourcePage": 6,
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
      "studyUrl": "lesson.html?lecture=6#processor-registers"
    },
    {
      "id": "final-dec-2025-q1-9",
      "num": "Q1.9",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "A Johnson counter is constructed directly from a _____.",
      "origin": "Digital logic · counters",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital logic · counters",
      "notIncluded": true,
      "notIncludedReason": "تركيب Johnson Counter مش ضمن Sections النظري المحددة.",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "Multiplexer",
        "Parallel register",
        "Shift register",
        "Binary counter"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Multiplexer بيختار دخل من عدة مداخل، مش هو سلسلة الـStages.",
        "B · مش الإجابة: الـParallel Register العادي بيحمّل البتات مع بعض؛ ده لوحده مش ترتيب Johnson.",
        "C · صح: Johnson Counter أساسه Shift Register، والخرج المقلوب من آخر مرحلة بيرجع لأول مرحلة.",
        "D · مش الإجابة: Binary Counter العادي بيعدّ بالنظام الثنائي؛ مش ده التركيب المباشر للـJohnson."
      ]
    },
    {
      "id": "final-dec-2025-q1-10",
      "num": "Q1.10",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Cache memory is divided into _____.",
      "origin": "Chapter 4 · §4.2 · Cache and main memory",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.2 · Cache and main memory",
      "notIncluded": false,
      "sourcePage": 6,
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
      "studyUrl": "lesson.html?lecture=3#cache-mapping"
    },
    {
      "id": "final-dec-2025-q1-11",
      "num": "Q1.11",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The unit of data transfer between the cache and main memory is a _____.",
      "origin": "Chapter 4 · §4.2 · Figure 4.3",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.2 · Figure 4.3",
      "notIncluded": false,
      "sourcePage": 6,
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
      "studyUrl": "lesson.html?lecture=3#cache-locality"
    },
    {
      "id": "final-dec-2025-q1-12",
      "num": "Q1.12",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Partial products in multiplication can be generated using _____ gates.",
      "origin": "Digital arithmetic · multiplier design",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital arithmetic · multiplier design",
      "notIncluded": true,
      "notIncludedReason": "تنفيذ الـMultiplier ببوابات وتكوين Partial Products مش من نطاق فصول النظري الحالية.",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "OR",
        "XOR",
        "AND",
        "NOT"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: OR بيطلع واحد لو أي دخل بواحد، وده مش ضرب Bit في Bit.",
        "B · مش الإجابة: XOR بيحسب اختلاف البتين، مش حاصل ضربهم.",
        "C · صح: كل Partial-product Bit للضرب الثنائي هو AND بين Bit من كل Operand.",
        "D · مش الإجابة: NOT بيعكس Bit واحدة ومش بيجمع مدخلين في حاصل ضرب."
      ]
    },
    {
      "id": "final-dec-2025-q1-13",
      "num": "Q1.13",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The receiver in serial communication can be implemented using a _____.",
      "origin": "Digital implementation · shift registers",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital implementation · shift registers",
      "notIncluded": true,
      "notIncludedReason": "تصميم الـReceiver بأنواع الـShift Registers تفصيل عملي خارج نطاق الشيتات النظرية الحالية.",
      "sourcePage": 6,
      "type": "mcq",
      "options": [
        "Counter",
        "Serial-to-parallel register",
        "Parallel register",
        "Parallel-to-serial register"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Counter بيعدّ الأحداث، لكنه مش بيجمع قيمة الـWord من البتات الواصلة.",
        "B · صح: الـReceiver بياخد Bit بعد Bit ويطلعهم مع بعض كـWord؛ يبقى Serial in ثم Parallel out.",
        "C · مش الإجابة: Parallel Register عادي محتاج البتات موجودة سوا على المداخل من الأول.",
        "D · مش الإجابة: Parallel-to-serial هو الاتجاه اللي يناسب الإرسال، مش الاستقبال."
      ]
    },
    {
      "id": "final-dec-2025-q1-14",
      "num": "Q1.14",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "Which replacement algorithm replaces the block in the set that has experienced the fewest references?",
      "origin": "Chapter 4 · §4.3 · Replacement algorithms",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.3 · Replacement algorithms",
      "notIncluded": false,
      "sourcePage": 6,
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
      "studyUrl": "lesson.html?lecture=3#cache-policies"
    },
    {
      "id": "final-dec-2025-q1-15",
      "num": "Q1.15",
      "section": "Q1 · Choose the correct answer · 15 points",
      "q": "The advantage of parallel communication over serial communication is its _____.",
      "origin": "صلة بالمقرر: Chapter 3 · §3.4 · Data bus width؛ المقارنة عند نفس معدل الخط الواحد.",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "صلة بالمقرر: Chapter 3 · §3.4 · Data bus width؛ المقارنة عند نفس معدل الخط الواحد.",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#bus",
      "sourcePage": 6,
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
      ]
    },
    {
      "id": "final-dec-2025-q2-a",
      "num": "Q2.a",
      "section": "Q2 · Written and drawing · 15 points",
      "q": "List the general-purpose registers in a CPU and show their functions.",
      "origin": "Chapter 14 · §14.2 · Figure 14.3",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 14 · §14.2 · Figure 14.3",
      "notIncluded": false,
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "There is no architecture-independent list of register names. In the 8086 example: AX (accumulator) is used for arithmetic and some implicit operands; BX (base) holds data or a base offset; CX (count) is used by loop/repeat and count operations; DX (data) holds data, an extended arithmetic result, or an I/O port address."
      ],
      "whyPoints": [
        "السؤال ما سمّاش معالج هنا. وضّح افتراضك: هنستخدم مثال 8086 اللي ظاهر في نفس الورقة وفي شكل 14.3.",
        "الـGeneral-purpose Registers ينفع تمسك Operands أو نتائج مؤقتة حتى لو ليها استخدامات خاصة. PC وMAR وIR مش بديل لقائمة الـGeneral Registers."
      ],
      "studyUrl": "lesson.html?lecture=6#processor-registers"
    },
    {
      "id": "final-dec-2025-q2-b",
      "num": "Q2.b",
      "section": "Q2 · Written and drawing · 15 points",
      "q": "Draw the instruction cycle state diagram.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.5",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 3 · §3.2 · Sheet 3.5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#states",
      "sourcePage": 7,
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
      ]
    },
    {
      "id": "final-dec-2025-q2-c",
      "num": "Q2.c",
      "section": "Q2 · Written and drawing · 15 points",
      "q": "Draw a circuit for a serial register that stores 4 bits.",
      "origin": "Practical logic · shift register circuit",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Practical logic · shift register circuit",
      "notIncluded": true,
      "notIncludedReason": "رسم دائرة Serial Shift Register تفصيل عملي خارج الشيتات النظرية المحددة.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Serial input → D[FF0]Q → D[FF1]Q → D[FF2]Q → D[FF3]Q → serial output.",
        "Connect all four edge-triggered flip-flops to the same clock. Each active edge shifts one bit to the next stage; four input bits occupy the four stages after four edges."
      ],
      "whyPoints": [
        "ارسم أربع وحدات ووصّل Q بتاع كل واحدة بـD بتاع اللي بعدها. الـClock مش ماشي من Q للي بعده؛ ده مشترك بين الأربع.",
        "لو كل البتات دخلت في نفس اللحظة على أربع مداخل مستقلة يبقى تحميل Parallel مش Serial."
      ]
    },
    {
      "id": "final-dec-2025-q3-a-1",
      "num": "Q3.a.1",
      "section": "Q3 · Trace, cache and interrupts · 15 points",
      "q": "Explain the fetch and execute operations for the first two instructions.",
      "origin": "Chapter 3 · §3.2 · Trace method",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 3 · §3.2 · Trace method",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#final-trace",
      "context": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001.",
      "sourcePage": 7,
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
      ]
    },
    {
      "id": "final-dec-2025-q3-a-2",
      "num": "Q3.a.2",
      "section": "Q3 · Trace, cache and interrupts · 15 points",
      "q": "What are the final values of PC, IR, MAR, AC, and memory location 803?",
      "origin": "Chapter 3 · §3.2 · Trace method",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 3 · §3.2 · Trace method",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#final-trace",
      "context": "All values are hexadecimal. PC = 500. A 16-bit instruction has a 4-bit opcode: 2 = LOAD memory into AC; 1 = STORE AC; 3 = ADD memory to AC. M[500..503] = 2800, 3801, 3802, 1803. M[800..803] = 0004, 0003, 0005, 0001.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "After all four listed instructions (hex): PC = 504, IR = 1803, MAR = 803, AC = 000C, M[803] = 000C.",
        "After the first two instructions only: PC = 502, IR = 3801, MAR = 801, AC = 0007, M[803] = 0001."
      ],
      "whyPoints": [
        "كلمة final ممكن تتفهم على نهاية الأربع أو نهاية المطلوب في البند السابق. اكتب إنت واقف عند أنهي لحظة. بنحسب بعد الـExecute وقبل أي Fetch جديد.",
        "لو كملنا: عند 502 نزود 0005 على 0007 فيطلع 000C بالـHex؛ عند 503 نعمل STORE في 803، وبعدها الـPC يشاور على 504."
      ]
    },
    {
      "id": "final-dec-2025-q3-b",
      "num": "Q3.b",
      "section": "Q3 · Trace, cache and interrupts · 15 points",
      "q": "What are the advantages and disadvantages of the different cache mapping functions?",
      "origin": "Chapter 4 · §4.3 · Sheet 4.4",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.3 · Sheet 4.4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-mapping",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Direct: one eligible line; simple and inexpensive, but prone to conflicts.",
        "Fully associative: any line; flexible placement with fewer conflicts, but an expensive associative search.",
        "Set-associative: one set, any line in that set; a compromise in cost and conflicts."
      ],
      "whyPoints": [
        "لكل طريقة قول فين مسموح نحط البلوك وده بيريّحنا أو يكلّفنا إيه.",
        "Set-associative مش اختيار أي Line في الـCache كلها؛ لازم الأول تحدد الـSet."
      ]
    },
    {
      "id": "final-dec-2025-q3-c",
      "num": "Q3.c",
      "section": "Q3 · Trace, cache and interrupts · 15 points",
      "q": "Discuss briefly the two methods used to manage multiple interrupts.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.10",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 3 · §3.2 · Sheet 3.10",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#priority",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Sequential: disable further interrupts during a handler; pending requests are serviced later.",
        "Nested: allow a higher-priority request to preempt a lower-priority handler; restore and resume the suspended handler afterwards."
      ],
      "whyPoints": [
        "الفرق مش في عدد الأجهزة، الفرق في السماح بمقاطعة Handler شغّالة.",
        "ما تقولش إن أي طلب جديد يقطع القديم؛ شرط الـHigher Priority مهم."
      ]
    },
    {
      "id": "final-dec-2025-q4-a-i",
      "num": "Q4.a.i",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Distinguish between Computer organization and computer architecture.",
      "origin": "Chapter 1 · §1.1",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 1 · §1.1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#design",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Architecture comprises programmer-visible attributes that affect logical program execution.",
        "Organization is the hardware units and interconnections implementing those attributes."
      ],
      "whyPoints": [
        "وجود Multiply Instruction قرار Architecture؛ طريقة تنفيذها قرار Organization."
      ]
    },
    {
      "id": "final-dec-2025-q4-a-ii",
      "num": "Q4.a.ii",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Distinguish between Parallel and serial shift registers.",
      "origin": "Practical logic · register circuits",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Practical logic · register circuits",
      "notIncluded": true,
      "notIncludedReason": "مقارنة تنفيذ Serial/Parallel Shift Registers خارج الشيت النظري.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "With parallel loading, several bits enter together on separate inputs. With serial loading, bits enter successively and shift from stage to stage on successive clocks.",
        "A universal shift register can support both; distinguish the load/transfer mode, not just its name."
      ],
      "whyPoints": [
        "فرّق بين عدد مداخل الـData وعدد نبضات تحميل الـWord. الموديل اللي بيدعم الاتنين مش تناقض."
      ]
    },
    {
      "id": "final-dec-2025-q4-a-iii",
      "num": "Q4.a.iii",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Distinguish between Latch and flip-flop.",
      "origin": "Practical logic · storage circuits",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Practical logic · storage circuits",
      "notIncluded": true,
      "notIncludedReason": "تفاصيل Level-sensitive Latch مقابل Edge-triggered Flip-flop مش مطلوبة كموضوع مستقل في النظري.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "A latch is level-sensitive and may follow its input while enabled.",
        "An edge-triggered flip-flop samples at the active clock edge and holds its value between active edges."
      ],
      "whyPoints": [
        "الاتنين يخزّنوا Bit؛ الفرق إمتى الدخل ممكن يغيّر الحالة، مش عدد البتات."
      ]
    },
    {
      "id": "final-dec-2025-q4-a-iv",
      "num": "Q4.a.iv",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Distinguish between Sequential access and direct access.",
      "origin": "Chapter 4 · §4.1 · Sheet 4.1",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.1 · Sheet 4.1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#memory-basics",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Sequential access processes records in order; access time depends on the current position.",
        "Direct access selects a block or vicinity by address, then locates the item within it; access time can still vary."
      ],
      "whyPoints": [
        "قارن طريقة الوصول والزمن. Direct مش نفس Random Access اللي زمن الوصول فيه مستقل تقريبًا عن المكان."
      ]
    },
    {
      "id": "final-dec-2025-q4-a-v",
      "num": "Q4.a.v",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Distinguish between Combinational and sequential circuits.",
      "origin": "Digital logic · circuit classification",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Digital logic · circuit classification",
      "notIncluded": true,
      "notIncludedReason": "التصنيف التفصيلي للدوائر مش مطلوب كموضوع مستقل في الشيت. وصف الـALU كدائرة من غير تخزين مفيد في فصل 20.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "Combinational output depends on current inputs only.",
        "Sequential output also depends on stored state, which reflects previous inputs."
      ],
      "whyPoints": [
        "ما تساويش Sequential بـSynchronous: وجود ذاكرة للحالة غير وجود Clock مشتركة."
      ]
    },
    {
      "id": "final-dec-2025-q4-b-1",
      "num": "Q4.b.1",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "What is the size of each main-memory block in bytes?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.3 · Address fields",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "8192 bytes / 512 blocks = 16 bytes per block."
      ],
      "whyPoints": [
        "اقسم سعة الـMain Memory على بلوكاتها، مش سعة الكاش على البلوكات.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ]
    },
    {
      "id": "final-dec-2025-q4-b-2",
      "num": "Q4.b.2",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "How many lines are in the cache?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.3 · Address fields",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "1024 bytes / 16 bytes per line = 64 cache lines."
      ],
      "whyPoints": [
        "كل Cache Line تشيل بلوك واحد بنفس حجمه. 512 عدد الـMain Memory Blocks مش عدد Lines.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ]
    },
    {
      "id": "final-dec-2025-q4-b-3",
      "num": "Q4.b.3",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "Using direct mapping, what is the tag size in bits?",
      "origin": "Chapter 4 · §4.3 · Address fields",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 4 · §4.3 · Address fields",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Byte-addressable main memory: 8192 bytes divided into 512 equal blocks. Cache data capacity: 1024 bytes. Use direct mapping.",
      "sourcePage": 7,
      "type": "essay",
      "modelAnswerEn": [
        "13 address bits − 6 line-index bits − 4 byte-offset bits = 3 tag bits."
      ],
      "whyPoints": [
        "8192 عنوان محتاجين 13 bits. الـ16 Byte جوّه البلوك يحتاجوا 4، والـ64 Line تحتاج 6. راجع إن مجموع الحقول راجع لـ13.",
        "الافتراض Byte-addressable، والسعات في السؤال سعات Data مش تكلفة الـTags."
      ]
    },
    {
      "id": "final-dec-2025-q4-c",
      "num": "Q4.c",
      "section": "Q4 · Comparisons and problems · 15 points",
      "q": "What are the classes of interrupts? Briefly describe each.",
      "origin": "Chapter 3 · §3.2 · Sheet 3.7",
      "source": "Final · 31 December 2025",
      "examKind": "final",
      "examId": "final-dec-2025",
      "scopeLabel": "Chapter 3 · §3.2 · Sheet 3.7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#interrupts",
      "sourcePage": 7,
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
      ]
    }
  ]
};

window.ARCH_PAST_EXAMS = window.ARCH_PAST_EXAMS || {};
window.ARCH_PAST_EXAMS['practice-40'] = {
  "id": "practice-40",
  "kind": "final",
  "isMock": true,
  "title": "Practice Exam · Computer Architecture",
  "shortTitle": "امتحان تدريبي · كل الفصول المقررة",
  "shortTab": "تدريب · 40٪ اختيار",
  "kicker": "Kernal practice · not a previous exam",
  "duration": "60 marks",
  "sourceNotice": "نموذج مبني على الفصول السبعة في الشيت الأصلي. شابتر 10 المضاف له بنك منفصل. تدريب من إعداد المنصة، مش امتحان سابق ولا توقع مضمون. 12 اختيار بدرجتين = 24 درجة. 6 أسئلة كتابية، كل واحد 3 بنود بدرجتين = 36. التصحيح التلقائي للاختيار؛ الكتابي بتقارنه بالنموذج وتقيّمه بنفسك.",
  "questions": [
    {
      "id": "practice-40-q1",
      "num": "Q1",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which change can preserve an architecture?",
      "origin": "Practice · Chapter 1",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#design",
      "type": "mcq",
      "options": [
        "Removing an instruction used by software",
        "Replacing multiplier circuitry while keeping instruction behaviour unchanged",
        "Changing exposed data-type widths",
        "Removing an addressing mode"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الحذف بيغيّر اللي يقدر البرنامج يستخدمه.",
        "B · صح: التنفيذ الداخلي اتغيّر لكن النتيجة الموعودة للـProgrammer ثابتة.",
        "C · مش الإجابة: العرض الظاهر للبرنامج جزء من Architecture.",
        "D · مش الإجابة: حذف طريقة عنونة بيغيّر الواجهة المتاحة."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q2",
      "num": "Q2",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "In IAS, where is the right-hand instruction held while the left-hand instruction executes?",
      "origin": "Practice · Chapter 1",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 1",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=1#execution",
      "type": "mcq",
      "options": [
        "PC",
        "IR",
        "IBR",
        "MAR"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: PC عنوان كلمة جايّة.",
        "B · مش الإجابة: IR يشيل الـOpcode الحالي في IAS.",
        "C · صح: IBR يمسك النصف اليمين مؤقتًا فمش لازم نقرا نفس الكلمة تاني.",
        "D · مش الإجابة: MAR يحدد عنوان Memory Access."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q3",
      "num": "Q3",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "A word just read from main memory is held in which register?",
      "origin": "Practice · Chapter 3",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 3",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#registers",
      "type": "mcq",
      "options": [
        "PC",
        "MBR",
        "MAR",
        "I/O AR"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: PC عنوان الجلب الجاي.",
        "B · صح: MBR يستقبل الـWord نفسها.",
        "C · مش الإجابة: MAR عنوان مش محتوى.",
        "D · مش الإجابة: I/O AR يحدد منفذ I/O مش مكان استقبال Word من الـMemory."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q4",
      "num": "Q4",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "A low-priority request arrives during a higher-priority ISR. Under the nested policy in the sheet it _____.",
      "origin": "Practice · Chapter 3",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 3",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#priority",
      "type": "mcq",
      "options": [
        "immediately preempts",
        "must restart the user program",
        "remains pending",
        "clears the higher priority"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الأقل مش بيقطع الأعلى.",
        "B · مش الإجابة: الـUser مابيبداش من الأول.",
        "C · صح: فايدة Pending إن الطلب ما يشتغلش لحد ما الأولوية تسمح.",
        "D · مش الإجابة: وجود طلب أقل ما بيغيرش أولوية الـHandler."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q5",
      "num": "Q5",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "In a four-way set-associative cache, a memory block can go to _____.",
      "origin": "Practice · Chapter 4",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-mapping",
      "type": "mcq",
      "options": [
        "any cache line",
        "one fixed set and any of its four ways",
        "four different sets",
        "one fixed way selected by the offset"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: أي Line وصف Fully Associative.",
        "B · صح: العنوان يحدد Set، وطرقها الأربعة مرشحة.",
        "C · مش الإجابة: البلوك له Set واحدة.",
        "D · مش الإجابة: الـOffset يختار داخل البلوك مش الـWay."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q6",
      "num": "Q6",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which policy replaces the item with the smallest access count?",
      "origin": "Practice · Chapter 4",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-policies",
      "type": "mcq",
      "options": [
        "LRU",
        "FIFO",
        "Write-back",
        "LFU"
      ],
      "correct": 3,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: LRU بيقارن الزمن منذ آخر استخدام.",
        "B · مش الإجابة: FIFO بيقارن ترتيب الدخول.",
        "C · مش الإجابة: Write-back سياسة كتابة مش اختيار ضحية.",
        "D · صح: LFU معيارها عدد المراجع الأقل."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q7",
      "num": "Q7",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which statement describes SRAM?",
      "origin": "Practice · Chapter 5",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=4#ram-types",
      "type": "mcq",
      "options": [
        "Nonvolatile and refreshed",
        "Volatile without periodic refresh",
        "Stores bits by capacitor discharge",
        "Erased by ultraviolet light"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: قطع الكهرباء يضيّع المحتوى.",
        "B · صح: دائرة bistable تحتفظ بالحالة مع الكهرباء ومش محتاجة Refresh دوري.",
        "C · مش الإجابة: تخزين شحنة ده DRAM.",
        "D · مش الإجابة: UV مرتبط بـEPROM."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q8",
      "num": "Q8",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which signal captures the row-address phase in Figure 5.3?",
      "origin": "Practice · Chapter 5",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=4#chip-layout",
      "type": "mcq",
      "options": [
        "OE",
        "CAS",
        "RAS",
        "D1"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: OE للخرج.",
        "B · مش الإجابة: CAS للعمود.",
        "C · صح: RAS يحدد مرحلة عنوان الصف.",
        "D · مش الإجابة: D1 واحد من خطوط البيانات."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q9",
      "num": "Q9",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which transfer can avoid copying each payload word through the CPU?",
      "origin": "Practice · Chapter 7",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=5#io-dma",
      "type": "mcq",
      "options": [
        "Programmed I/O",
        "Interrupt-driven I/O alone",
        "DMA",
        "Software polling"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: في Programmed I/O المعالج بينقل.",
        "B · مش الإجابة: الـInterrupt يقلل الانتظار لكن الـCPU لسه ينقل البيانات.",
        "C · صح: وحدة DMA تتولى نقل البلوك بين الـMemory والـI/O.",
        "D · مش الإجابة: Polling متابعة حالة بالـCPU مش مسار نقل مباشر."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q10",
      "num": "Q10",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which I/O scheme uses a separate port address space?",
      "origin": "Practice · Chapter 7",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=5#io-programmed",
      "type": "mcq",
      "options": [
        "Memory-mapped I/O",
        "Isolated I/O",
        "Write-through",
        "Instruction prefetch"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Memory-mapped بيشارك مساحة العناوين.",
        "B · صح: Isolated له Address Space وأوامر I/O منفصلة.",
        "C · مش الإجابة: Write-through سياسة Cache.",
        "D · مش الإجابة: Prefetch جلب مبكر مش طريقة عنونة أجهزة."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q11",
      "num": "Q11",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "Which hazard is caused by two stages needing a single unit in the same cycle?",
      "origin": "Practice · Chapter 14",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 14",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=6#pipeline",
      "type": "mcq",
      "options": [
        "Control",
        "Data only",
        "Structural",
        "No hazard"
      ],
      "correct": 2,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: Control مرتبط بتحديد مسار التنفيذ.",
        "B · مش الإجابة: Data متعلق بمعلومة محتاجينها قبل ما تبقى جاهزة.",
        "C · صح: التزاحم على مورد فعلي هو Structural Hazard.",
        "D · مش الإجابة: بطلبين متزامنين على مورد واحد فيه تعارض فعلي."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q12",
      "num": "Q12",
      "section": "Part I · 12 MCQ · 24 marks",
      "q": "What does a hardwired control unit use to produce control signals?",
      "origin": "Practice · Chapter 20",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 20",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=7#control-signals",
      "type": "mcq",
      "options": [
        "Only the current data word",
        "Fixed logic driven by instruction, timing and state",
        "Permanent user programs",
        "A disk address"
      ],
      "correct": 1,
      "keepOrder": true,
      "whyPoints": [
        "A · مش الإجابة: الـData لوحدها مش كفاية تحدد الخطوة.",
        "B · صح: الـLogic بتجمع الكود والتوقيت والحالة وبتنشّط المسارات المناسبة.",
        "C · مش الإجابة: الـUser Programs تفضل قابلة للتغيير.",
        "D · مش الإجابة: عنوان Disk مش وصف لتوليد الإشارات."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q13-a",
      "num": "Q13.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "After first fetch, state PC and IR.",
      "origin": "Practice · Chapter 3",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 3",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#problems",
      "context": "Trace · Use the Sheet 3.8 machine (hex): PC = 215, AC = 0000, M[215..217] = 3400, 7401, 4401. M[400] = 0012, M[401] = 1008; opcodes 3 load, 7 add, 4 store.",
      "type": "essay",
      "modelAnswerEn": [
        "PC = 216; IR = 3400."
      ],
      "whyPoints": [
        "اكتب الحالة بعد الجلب. الـAC ما اتغيرش لسه.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q13-b",
      "num": "Q13.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "After ADD but before STORE, state AC and M[401].",
      "origin": "Practice · Chapter 3",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 3",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#problems",
      "context": "Trace · Use the Sheet 3.8 machine (hex): PC = 215, AC = 0000, M[215..217] = 3400, 7401, 4401. M[400] = 0012, M[401] = 1008; opcodes 3 load, 7 add, 4 store.",
      "type": "essay",
      "modelAnswerEn": [
        "AC = 101A; M[401] = 1008."
      ],
      "whyPoints": [
        "الجمع غيّر الـAC بس.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q13-c",
      "num": "Q13.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "After STORE, state PC and M[401].",
      "origin": "Practice · Chapter 3",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 3",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=2#problems",
      "context": "Trace · Use the Sheet 3.8 machine (hex): PC = 215, AC = 0000, M[215..217] = 3400, 7401, 4401. M[400] = 0012, M[401] = 1008; opcodes 3 load, 7 add, 4 store.",
      "type": "essay",
      "modelAnswerEn": [
        "PC = 218; M[401] = 101A."
      ],
      "whyPoints": [
        "الـPC اتقدم في الجلب الثالث، والكتابة غيّرت 401.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q14-a",
      "num": "Q14.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Find the block size and offset width.",
      "origin": "Practice · Chapter 4",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Direct mapping · Byte-addressable 8192-byte main memory has 512 blocks; the cache holds 1024 data bytes.",
      "type": "essay",
      "modelAnswerEn": [
        "16 bytes per block; 4 offset bits."
      ],
      "whyPoints": [
        "اقسم سعة الذاكرة على عدد البلوكات، ثم عدّ البتات اللازمة لاختيار Byte.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q14-b",
      "num": "Q14.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Find the line count and index width.",
      "origin": "Practice · Chapter 4",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Direct mapping · Byte-addressable 8192-byte main memory has 512 blocks; the cache holds 1024 data bytes.",
      "type": "essay",
      "modelAnswerEn": [
        "64 cache lines; 6 index bits."
      ],
      "whyPoints": [
        "الـCache Line حجمها نفس Data Block.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q14-c",
      "num": "Q14.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Find the tag width and give the full address split.",
      "origin": "Practice · Chapter 4",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 4",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=3#cache-final",
      "context": "Direct mapping · Byte-addressable 8192-byte main memory has 512 blocks; the cache holds 1024 data bytes.",
      "type": "essay",
      "modelAnswerEn": [
        "3 tag bits; tag/index/offset = 3/6/4."
      ],
      "whyPoints": [
        "13 بت عنوان ناقص حقلي الفهرس والإزاحة.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q15-a",
      "num": "Q15.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "State the row and column address widths.",
      "origin": "Practice · Chapter 5",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=4#chip-layout",
      "context": "Memory organization · Refer to the 2048 × 2048 × 4 DRAM in Figure 5.3.",
      "type": "essay",
      "modelAnswerEn": [
        "11 row bits and 11 column bits."
      ],
      "whyPoints": [
        "2048 اختيار يحتاجوا 11 Bits.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q15-b",
      "num": "Q15.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Explain why 11 physical address pins are sufficient.",
      "origin": "Practice · Chapter 5",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=4#chip-layout",
      "context": "Memory organization · Refer to the 2048 × 2048 × 4 DRAM in Figure 5.3.",
      "type": "essay",
      "modelAnswerEn": [
        "The two 11-bit portions share pins at different times; RAS and CAS capture the row and column."
      ],
      "whyPoints": [
        "نسخ العنوان على توقيتين غير توصيل 22 سلك في نفس اللحظة.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q15-c",
      "num": "Q15.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Give the capacity and data width.",
      "origin": "Practice · Chapter 5",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 5",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=4#chip-layout",
      "context": "Memory organization · Refer to the 2048 × 2048 × 4 DRAM in Figure 5.3.",
      "type": "essay",
      "modelAnswerEn": [
        "16 Mibit total; four data bits per addressed location."
      ],
      "whyPoints": [
        "كل تقاطع بيدي أربع Bits، مش أربع Bytes.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q16-a",
      "num": "Q16.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "What are the CPU duties in programmed I/O?",
      "origin": "Practice · Chapter 7",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=5#io-programmed",
      "context": "I/O · Compare readiness detection and the data path.",
      "type": "essay",
      "modelAnswerEn": [
        "The CPU tests status repeatedly and moves each item."
      ],
      "whyPoints": [
        "اختبار الحالة لوحده مش وظيفة المعالج الوحيدة؛ كمان بينقل المحتوى.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q16-b",
      "num": "Q16.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "What changes with interrupt-driven I/O?",
      "origin": "Practice · Chapter 7",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=5#io-programmed",
      "context": "I/O · Compare readiness detection and the data path.",
      "type": "essay",
      "modelAnswerEn": [
        "The device signals readiness, but the CPU/handler still transfers data."
      ],
      "whyPoints": [
        "التغيير في طريقة الانتظار مش نقل البلوك كله تلقائيًا.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q16-c",
      "num": "Q16.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "What changes with DMA?",
      "origin": "Practice · Chapter 7",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 7",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=5#io-programmed",
      "context": "I/O · Compare readiness detection and the data path.",
      "type": "essay",
      "modelAnswerEn": [
        "The CPU sets up the transfer; the controller moves data directly between memory and I/O."
      ],
      "whyPoints": [
        "الـCPU مش خارج العملية تمامًا، بس مش بينقل كل Word.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q17-a",
      "num": "Q17.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Calculate the nonpipelined time.",
      "origin": "Practice · Chapter 14",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 14",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=6#sheet-147",
      "context": "An ideal five-stage pipeline issues one instruction per cycle, executes 1,500,000 instructions at 2.5 GHz and has no stalls.",
      "type": "essay",
      "modelAnswerEn": [
        "7,500,000 cycles at 0.4 ns per cycle: 3 ms."
      ],
      "whyPoints": [
        "Baseline يعني كل أمر يعدّي المراحل الخمسة من غير تداخل.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q17-b",
      "num": "Q17.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Calculate the pipelined time including fill.",
      "origin": "Practice · Chapter 14",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 14",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=6#sheet-147",
      "context": "An ideal five-stage pipeline issues one instruction per cycle, executes 1,500,000 instructions at 2.5 GHz and has no stalls.",
      "type": "essay",
      "modelAnswerEn": [
        "1,500,004 cycles: 0.6000016 ms."
      ],
      "whyPoints": [
        "أول أمر بياخد خمس دورات، والباقي كل واحد يضيف دورة.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q17-c",
      "num": "Q17.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Give and interpret the speedup.",
      "origin": "Practice · Chapter 14",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 14",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=6#sheet-147",
      "context": "An ideal five-stage pipeline issues one instruction per cycle, executes 1,500,000 instructions at 2.5 GHz and has no stalls.",
      "type": "essay",
      "modelAnswerEn": [
        "Approximately 4.999987×, just under 5× because filling the pipeline takes time."
      ],
      "whyPoints": [
        "نقسم الزمن الأبطأ على الأسرع. عامل التسريع من غير وحدة.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q18-a",
      "num": "Q18.a",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Give the first address-transfer operation.",
      "origin": "Practice · Chapter 20",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 20",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=7#cu-fetch-example",
      "context": "Control unit · The processor performs a fetch using PC, MAR, MBR and IR.",
      "type": "essay",
      "modelAnswerEn": [
        "MAR ← PC."
      ],
      "whyPoints": [
        "لازم نحدد مكان القراية قبل ما نستقبل القيمة.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q18-b",
      "num": "Q18.b",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Which two textbook operations can overlap next?",
      "origin": "Practice · Chapter 20",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 20",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=7#cu-fetch-example",
      "context": "Control unit · The processor performs a fetch using PC, MAR, MBR and IR.",
      "type": "essay",
      "modelAnswerEn": [
        "MBR ← M[MAR] and PC ← PC + instruction increment, if the datapath permits."
      ],
      "whyPoints": [
        "العنوان بقى محفوظ في MAR، فممكن نحضّر PC للجاي.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    },
    {
      "id": "practice-40-q18-c",
      "num": "Q18.c",
      "section": "Part II · 6 questions in 18 marked parts · 36 marks",
      "q": "Finish fetch and distinguish data from control.",
      "origin": "Practice · Chapter 20",
      "source": "امتحان تدريبي · كل الفصول المقررة",
      "examKind": "final",
      "examId": "practice-40",
      "scopeLabel": "Practice · Chapter 20",
      "notIncluded": false,
      "studyUrl": "lesson.html?lecture=7#cu-fetch-example",
      "context": "Control unit · The processor performs a fetch using PC, MAR, MBR and IR.",
      "type": "essay",
      "modelAnswerEn": [
        "IR ← MBR. The instruction travels on a data path; a control signal enables the transfer."
      ],
      "whyPoints": [
        "الإشارة بتفتح المسار، مش هي الـWord اللي عليه.",
        "الدرجتين للبند لما المعنى الأساسي والقيمة أو المقارنة المطلوبة يبقوا موجودين. قارن إجابتك وقيّمها قبل اللي بعده."
      ],
      "points": 2
    }
  ]
};
