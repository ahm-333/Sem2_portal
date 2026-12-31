/* Append-only: existing quiz indices, answers and drafts never move. Sources distinguish printed questions from adaptations. */
(function () {
  'use strict';
  const byChapter = {
  "1": [
    {
      "id": "plus-1-m01",
      "num": "M01",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Chapter 1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=3",
      "q": "Two processors run the same ISA. One uses a different memory technology, invisible to machine code. Which conclusion is justified?",
      "options": [
        "They must have identical speeds",
        "Their organizations can differ",
        "Their instruction sets must differ",
        "Neither can execute old code"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "design",
      "lectureId": "1",
      "slide": 3,
      "origin": "Chapter 1 · 1.1 · Architecture vs. Organization",
      "whyPoints": [
        "They must have identical speeds: مش الإجابة — نفس الـISA مش ضمان لنفس الزمن.",
        "Their organizations can differ: صح — تكنولوجيا الذاكرة من تفاصيل التنفيذ هنا.",
        "Their instruction sets must differ: مش الإجابة — المعطى بيقول نفس الـISA.",
        "Neither can execute old code: مش الإجابة — تغيير داخلي لوحده مش سبب لكسر التوافق."
      ]
    },
    {
      "id": "plus-1-m02",
      "num": "M02",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final 2020/21 · Model 3 · Q46 · contrast adapted",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=29",
      "q": "A question asks how the CPU, memory and I/O are connected, not what they do. Which term names precisely what is asked?",
      "options": [
        "Data processing",
        "Function",
        "Structure",
        "Control"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "jobs",
      "lectureId": "1",
      "slide": 1,
      "origin": "Chapter 1 · 1.2 · Structure and Function",
      "whyPoints": [
        "Data processing: مش الإجابة — المطلوب مش عملية على Data.",
        "Function: مش الإجابة — الدور هو Function والسؤال استبعده.",
        "Structure: صح — العلاقات بين الوحدات هي Structure.",
        "Control: مش الإجابة — Control وظيفة تنظيم، مش اسم العلاقة."
      ]
    },
    {
      "id": "plus-1-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Chapter 1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Slides.pdf#page=13",
      "q": "A board has two processor packages, each with four cores. Which count belongs to the core level?",
      "options": [
        "2",
        "4",
        "6",
        "8"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "inside",
      "lectureId": "1",
      "slide": 7,
      "origin": "Chapter 1 · 1.2 · Computer and CPU Components",
      "whyPoints": [
        "2: مش الإجابة — اتنين عدد الـPackages.",
        "4: مش الإجابة — أربعة عدد الأنوية في Package واحدة.",
        "6: مش الإجابة — الجمع غلط لأن كل Package لها أربع أنوية.",
        "8: صح — الاتنين مع بعض فيهم تمان أنوية."
      ]
    },
    {
      "id": "plus-1-m04",
      "num": "M04",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Chapter 1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=15",
      "q": "During IAS left-instruction execution, the CPU reuses MBR for a data read. Why is the right instruction not lost?",
      "options": [
        "It has been retained in IBR",
        "PC stores the right opcode",
        "MAR holds two instructions",
        "AC always holds both halves"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "execution",
      "lectureId": "1",
      "slide": 16,
      "origin": "Chapter 1 · 1.3 · Stored Program and IAS",
      "whyPoints": [
        "It has been retained in IBR: صح — دي وظيفة الـIBR وقت جلب الكلمة.",
        "PC stores the right opcode: مش الإجابة — PC عنوان مش مخزن Opcode.",
        "MAR holds two instructions: مش الإجابة — MAR عنوان مكان في الذاكرة.",
        "AC always holds both halves: مش الإجابة — AC للقيم والنتائج، مش مخزن نصفي الكلمة."
      ]
    },
    {
      "id": "plus-1-m05",
      "num": "M05",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=11",
      "q": "A 40-bit IAS word contains two instructions. How many of the 40 bits are address bits in total?",
      "options": [
        "8",
        "12",
        "24",
        "32"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "execution",
      "lectureId": "1",
      "slide": 16,
      "origin": "Chapter 1 · 1.3 · Stored Program and IAS",
      "whyPoints": [
        "8: مش الإجابة — ثمانية طول Opcode واحد.",
        "12: مش الإجابة — ده عنوان نصف واحد.",
        "24: صح — لكل نصف 12 Address Bits.",
        "32: مش الإجابة — ده هيخلّي مجموع حقول الـOpcodes مش مطابق للتنسيق."
      ]
    },
    {
      "id": "plus-1-m06",
      "num": "M06",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 1.8 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=22",
      "q": "An older binary runs unchanged on a new family member, but some instructions take fewer cycles. What does this show?",
      "options": [
        "The hardware must be identical",
        "Compatibility can coexist with different performance",
        "Every family member has equal capacity",
        "Moore’s law sets execution time"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "evolution",
      "lectureId": "1",
      "slide": 22,
      "origin": "Chapter 1 · 1.3 · Generations and Moore’s Law",
      "whyPoints": [
        "The hardware must be identical: مش الإجابة — التوافق يخص ما يراه البرنامج.",
        "Compatibility can coexist with different performance: صح — تغيير التنظيم يسمح بزمن مختلف مع الحفاظ على السلوك.",
        "Every family member has equal capacity: مش الإجابة — السعة ممكن تختلف بين الموديلات.",
        "Moore’s law sets execution time: مش الإجابة — قانون مور مش معادلة لزمن البرنامج."
      ]
    },
    {
      "id": "plus-1-m07",
      "num": "M07",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Dec 2025 · Q1.7 · adapted comparison",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=6",
      "q": "An 8086 question mentions 20 bits, then asks for the external data-bus width. Which pair avoids confusing the two buses?",
      "options": [
        "Address 16, data 20",
        "Address 8, data 16",
        "Address 20, data 8",
        "Address 20, data 16"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "speed",
      "lectureId": "1",
      "slide": 38,
      "origin": "Chapter 1 · 1.4 · Intel x86 Evolution",
      "whyPoints": [
        "Address 16, data 20: مش الإجابة — الاتنين متبدلين.",
        "Address 8, data 16: مش الإجابة — 8 مش عرض عنونة 8086.",
        "Address 20, data 8: مش الإجابة — ده بيلخبط Data Bus بتاع 8088 مع 8086.",
        "Address 20, data 16: صح — 20 عنوان، و16 بيانات في 8086."
      ]
    },
    {
      "id": "plus-1-m08",
      "num": "M08",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid 2022/23 · Model 3 · Q10 · scenario adapted",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=11",
      "q": "Which observation supports calling a system embedded even if it is not networked?",
      "options": [
        "It performs a dedicated function inside a product",
        "It uses SaaS",
        "It contains a desktop monitor",
        "It has more than one CPU"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "embedded",
      "lectureId": "1",
      "slide": 45,
      "origin": "Chapter 1 · 1.5 · Embedded Systems and IoT",
      "whyPoints": [
        "It performs a dedicated function inside a product: صح — الدور جوّه المنتج هو المعيار، مش الاتصال بالإنترنت.",
        "It uses SaaS: مش الإجابة — دي طريقة تقديم خدمة.",
        "It contains a desktop monitor: مش الإجابة — الشاشة مش شرط.",
        "It has more than one CPU: مش الإجابة — تعدد المعالجات مش تعريف Embedded."
      ]
    },
    {
      "id": "plus-1-m09",
      "num": "M09",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Chapter 1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=36",
      "q": "A design needs predictable response to events more than a rich application environment. Which profile is the intended match?",
      "options": [
        "Cortex-A because it has an MMU",
        "Cortex-R for real-time response",
        "Any cloud service",
        "A profile is selected by core count alone"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "arm",
      "lectureId": "1",
      "slide": 51,
      "origin": "Chapter 1 · 1.6 · ARM Architecture",
      "whyPoints": [
        "Cortex-A because it has an MMU: مش الإجابة — تطبيقات وVirtual Memory مش هما الشرط الحاسم هنا.",
        "Cortex-R for real-time response: صح — الـR موجهة لزمن استجابة متوقع.",
        "Any cloud service: مش الإجابة — Cloud نموذج خدمة مش فئة ARM.",
        "A profile is selected by core count alone: مش الإجابة — اختيار الفئة مبني على متطلبات النظام."
      ]
    },
    {
      "id": "plus-1-m10",
      "num": "M10",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Chapter 1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch01_Slides.pdf#page=56",
      "q": "A customer administers the guest OS and runtime but not the physical servers. Who is being described?",
      "options": [
        "A SaaS end user",
        "A PaaS developer who never manages the OS",
        "An IaaS customer",
        "A CPU control unit"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "cloud",
      "lectureId": "1",
      "slide": 54,
      "origin": "Chapter 1 · 1.7 · Cloud Computing",
      "whyPoints": [
        "A SaaS end user: مش الإجابة — مستخدم SaaS بياخد تطبيق جاهز.",
        "A PaaS developer who never manages the OS: مش الإجابة — في PaaS إدارة المنصة على المزوّد.",
        "An IaaS customer: صح — استئجار البنية مع إدارة الـGuest OS علامة IaaS.",
        "A CPU control unit: مش الإجابة — CU جزء من المعالج مش نموذج خدمة."
      ]
    },
    {
      "id": "plus-1-w01",
      "num": "W01",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings · §1.2 · figure-based written practice",
      "sourceUrl": "materials/arch/Arch_Ch01_Slides.pdf#page=12",
      "q": "Using Figure 1.2, distinguish a processor package from a processor core. Why can counting packages understate the number of execution cores?",
      "modelAnswerEn": [
        "A package is a physical chip assembly. One package can include multiple processing cores, so package count is not core count."
      ],
      "whyPoints": [
        "اقرا حدود مستويات الصورة؛ عدّ الأنوية جوّه كل شريحة قبل ما تجمع."
      ],
      "topicId": "inside",
      "lectureId": "1",
      "slide": 7,
      "origin": "Chapter 1 · 1.2 · Computer and CPU Components"
    },
    {
      "id": "plus-1-w02",
      "num": "W02",
      "type": "essay",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch01_Book.pdf#page=15",
      "q": "Explain how IAS can execute the right-hand instruction without fetching the same instruction word again. Does this eliminate all memory reads?",
      "modelAnswerEn": [
        "The right instruction is buffered in IBR while the left executes. The CPU may then load the right opcode/address from IBR; an operand read can still be necessary."
      ],
      "whyPoints": [
        "ميّز قراءة Word الأوامر عن قراءة الـOperand."
      ],
      "topicId": "execution",
      "lectureId": "1",
      "slide": 16,
      "origin": "Chapter 1 · 1.3 · Stored Program and IAS"
    },
    {
      "id": "plus-1-w03",
      "num": "W03",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings · §1.7 · adapted written question",
      "sourceUrl": "materials/arch/Arch_Ch01_Slides.pdf#page=56",
      "q": "Compare IaaS and PaaS in terms of the software layers managed by the customer.",
      "modelAnswerEn": [
        "IaaS leaves the guest OS, runtime and application under customer management. With PaaS, the provider operates the platform and the customer deploys application code."
      ],
      "whyPoints": [
        "الفرق مين بيدير الـPlatform، مش مين عنده إنترنت."
      ],
      "topicId": "cloud",
      "lectureId": "1",
      "slide": 54,
      "origin": "Chapter 1 · 1.7 · Cloud Computing"
    }
  ],
  "3": [
    {
      "id": "plus-3-m01",
      "num": "M01",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · §3.1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=3",
      "q": "A hardware interpreter receives instruction codes and emits signals for a general-purpose arithmetic unit. What changes when a different stored program is run?",
      "options": [
        "All physical connections",
        "The stored codes and their sequence",
        "The address width necessarily",
        "The meaning of every bit in memory"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "components",
      "lectureId": "2",
      "slide": 1,
      "origin": "Chapter 3 · 3.1 · Computer Components and Stored Programs",
      "whyPoints": [
        "All physical connections: مش الإجابة — ده يصف إعادة بناء Hardwired Program.",
        "The stored codes and their sequence: صح — المطلوب يتغير بتغيير الأكواد المقروءة.",
        "The address width necessarily: مش الإجابة — تغيير البرنامج ما يلزمش منه تغيير عرض العنوان.",
        "The meaning of every bit in memory: مش الإجابة — التفسير يتحدد بالاستخدام مش إن معنى كل Bit يتبدّل للجهاز كله."
      ]
    },
    {
      "id": "plus-3-m02",
      "num": "M02",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid Nov 2024 Q1.3 / Q1.6 · adapted contrast",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=6",
      "q": "After a fetch has advanced PC, which register can select an operand at a different address without losing the next instruction address?",
      "options": [
        "IR instead of the opcode",
        "PSW",
        "MAR",
        "I/O BR"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "registers",
      "lectureId": "2",
      "slide": 6,
      "origin": "Chapter 3 · 3.1 · CPU Registers and I/O Buffers",
      "whyPoints": [
        "IR instead of the opcode: مش الإجابة — IR يحتفظ بالأمر الجاري.",
        "PSW: مش الإجابة — PSW حالة المعالج.",
        "MAR: صح — MAR يختار عنوان الـOperand بينما PC محتفظ بعنوان الجلب التالي.",
        "I/O BR: مش الإجابة — I/O BR للمحتوى بين الجهاز والمعالج."
      ]
    },
    {
      "id": "plus-3-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · §3.1 · adapted concept MCQ",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=5",
      "q": "Which pair supplies a port address and temporarily holds the transferred I/O word, respectively?",
      "options": [
        "I/O AR, I/O BR",
        "I/O BR, PC",
        "MAR, IR",
        "AC, PSW"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "registers",
      "lectureId": "2",
      "slide": 6,
      "origin": "Chapter 3 · 3.1 · CPU Registers and I/O Buffers",
      "whyPoints": [
        "I/O AR, I/O BR: صح — AR للـPort وBR للمحتوى.",
        "I/O BR, PC: مش الإجابة — BR مش عنوان، وPC للـFetch.",
        "MAR, IR: مش الإجابة — الاتنين مش الزوج المطلوب للـI/O.",
        "AC, PSW: مش الإجابة — المجمّع وأعلام الحالة مش اختيار منفذ وتبادل محتواه."
      ]
    },
    {
      "id": "plus-3-m04",
      "num": "M04",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 3.1 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=6",
      "q": "The CPU fetches an ADD instruction and later reads its operand from memory. Which statement is true?",
      "options": [
        "Both reads start a new instruction cycle",
        "The second read replaces the PC",
        "Reading the operand is always a STORE",
        "One instruction can involve memory transfer and data processing"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "cycle",
      "lectureId": "2",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "Both reads start a new instruction cycle: مش الإجابة — التانية Operand Fetch جوّه نفس التنفيذ.",
        "The second read replaces the PC: مش الإجابة — قراية Operand لا تعني Branch.",
        "Reading the operand is always a STORE: مش الإجابة — Read مش Write.",
        "One instruction can involve memory transfer and data processing: صح — الأمر الواحد ينفع يجمع نقل ثم حساب."
      ]
    },
    {
      "id": "plus-3-m05",
      "num": "M05",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 3.6 and PDP-11 example · adapted",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=8",
      "q": "In ADD B,A on the PDP-11 example, what happens after both memory operands have been obtained?",
      "options": [
        "A second instruction is fetched immediately",
        "The values are added and the result is written to A",
        "Both A and B must be overwritten",
        "Only an operand address is stored in A"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "states",
      "lectureId": "2",
      "slide": 13,
      "origin": "Chapter 3 · 3.2 · Instruction Cycle States",
      "whyPoints": [
        "A second instruction is fetched immediately: مش الإجابة — لسه مطلوب تنفيذ وحفظ الناتج.",
        "The values are added and the result is written to A: صح — A وجهة النتيجة في مثال الكتاب.",
        "Both A and B must be overwritten: مش الإجابة — قراءة B مش بتكتب فيه.",
        "Only an operand address is stored in A: مش الإجابة — الناتج قيمة الجمع مش عنوانها."
      ]
    },
    {
      "id": "plus-3-m06",
      "num": "M06",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Jan 2025 · Q17 · adapted wording",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=2",
      "q": "A device finishes while the CPU is executing an instruction. In the basic I/O model, when does the pending request redirect control?",
      "options": [
        "During every ALU operation immediately",
        "Only when the whole user program ends",
        "At an instruction boundary if enabled and accepted",
        "At the moment the cache tag changes"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "interrupts",
      "lectureId": "2",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "During every ALU operation immediately: مش الإجابة — في النموذج بنكمّل الأمر الجاري.",
        "Only when the whole user program ends: مش الإجابة — ده يضيع الغرض من الـInterrupt.",
        "At an instruction boundary if enabled and accepted: صح — الـCheck يتم عند الحدود وبشرط القبول.",
        "At the moment the cache tag changes: مش الإجابة — Tag الخاص بالكاش مش حدث قبول مقاطعة."
      ]
    },
    {
      "id": "plus-3-m07",
      "num": "M07",
      "type": "mcq",
      "group": "practice",
      "source": "Sheet 3.9 · new application",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=16",
      "q": "An ISR was running for 3 out of its required 10 units before it was preempted. How much CPU service must it receive after resuming?",
      "options": [
        "3",
        "7",
        "10",
        "13"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "priority",
      "lectureId": "2",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "3: مش الإجابة — دول اللي اتصرفوا بالفعل.",
        "7: صح — نكمّل الباقي، مش نبدأ من الأول.",
        "10: مش الإجابة — العشرة إجمالي خدمة الـISR.",
        "13: مش الإجابة — زمن الانتظار لا يُضاف للشغل المطلوب."
      ]
    },
    {
      "id": "plus-3-m08",
      "num": "M08",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 3.4 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=20",
      "q": "The processor initiates a memory read. In which direction does the payload move?",
      "options": [
        "Processor to memory",
        "Memory to processor",
        "I/O to memory by DMA",
        "The address and the payload always travel together"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "transfers",
      "lectureId": "2",
      "slide": 22,
      "origin": "Chapter 3 · 3.2–3.3 · I/O and Interconnection Structures",
      "whyPoints": [
        "Processor to memory: مش الإجابة — ده اتجاه الطلب مش القيمة الراجعة.",
        "Memory to processor: صح — الـMemory بتبعت المحتوى اللي طلبه المعالج.",
        "I/O to memory by DMA: مش الإجابة — مفيش I/O في العملية.",
        "The address and the payload always travel together: مش الإجابة — العنوان والقيمة لهم أدوار واتجاهات مختلفة."
      ]
    },
    {
      "id": "plus-3-m09",
      "num": "M09",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=21",
      "q": "Which action does a bus grant acknowledge?",
      "options": [
        "The processor has finished an ISR",
        "The receiving module has accepted the data word",
        "A requesting module may use the bus",
        "A write has reached all caches"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "bus",
      "lectureId": "2",
      "slide": 25,
      "origin": "Chapter 3 · 3.4 · Bus Interconnection and Control Lines",
      "whyPoints": [
        "The processor has finished an ISR: مش الإجابة — ده مش معنى منح مسار النقل.",
        "The receiving module has accepted the data word: مش الإجابة — ده أقرب لـTransfer ACK.",
        "A requesting module may use the bus: صح — Grant يعني السماح بالملكية.",
        "A write has reached all caches: مش الإجابة — منح الباص مش بروتوكول اتساق نسخ الكاش."
      ]
    },
    {
      "id": "plus-3-m10",
      "num": "M10",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Dec 2025 · Q3.a · new MCQ on the stopping point",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7",
      "q": "In the December final machine, immediately after the first two instructions, what is M[803]?",
      "options": [
        "0001H",
        "0007H",
        "000CH",
        "1803H"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "problems",
      "lectureId": "2",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "0001H: صح — مفيش STORE اتنفذ لحد نهاية الأمر التاني.",
        "0007H: مش الإجابة — دي قيمة AC بعد أول ADD.",
        "000CH: مش الإجابة — دي النتيجة بعد إكمال البرنامج وتخزينها.",
        "1803H: مش الإجابة — دي Instruction الكاملة المخزنة عند 503."
      ]
    },
    {
      "id": "plus-3-w01",
      "num": "W01",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 3.1, p. 116 · extended",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=6",
      "q": "What general categories of action can an instruction specify? Explain why one instruction may belong to more than one category.",
      "modelAnswerEn": [
        "Processor–memory transfer, processor–I/O transfer, data processing and control. A memory-operand ADD can read a value and perform arithmetic within one instruction."
      ],
      "whyPoints": [
        "دي فئات ممكن تتجمع، مش أربع مراحل لازم تحصل."
      ],
      "topicId": "cycle",
      "lectureId": "2",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute"
    },
    {
      "id": "plus-3-w02",
      "num": "W02",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 3.4, p. 116",
      "sourceUrl": "materials/arch/Arch_Ch03_Book.pdf#page=21",
      "q": "Which five transfer categories must an interconnection structure support?",
      "modelAnswerEn": [
        "Memory to processor; processor to memory; I/O to processor; processor to I/O; and I/O to or from memory directly."
      ],
      "whyPoints": [
        "الـDMA فئة واحدة تسمح بالاتجاهين في عدّ الكتاب."
      ],
      "topicId": "transfers",
      "lectureId": "2",
      "slide": 22,
      "origin": "Chapter 3 · 3.2–3.3 · I/O and Interconnection Structures"
    },
    {
      "id": "plus-3-w03",
      "num": "W03",
      "type": "essay",
      "group": "practice",
      "source": "Sheet 3.9 · follow-up · authored",
      "sourceUrl": "materials/arch/COA_Dr_Question_Sheets.pdf#page=3",
      "q": "At t = 18 in Sheet 3.9, distinguish the state of the disk request from that of the printer handler.",
      "modelAnswerEn": [
        "The disk request is pending and has not run. The printer handler has already executed for 3 units, is suspended, and has 7 service units left."
      ],
      "whyPoints": [
        "الاتنين مش شغالين بس واحد بدأ واتوقف والتاني لسه ما بدأش."
      ],
      "topicId": "priority",
      "lectureId": "2",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts"
    }
  ],
  "4": [
    {
      "id": "plus-4-m01",
      "num": "M01",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 4.1 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=3",
      "q": "An address takes a disk head to the right vicinity before a local search. Which access type is illustrated?",
      "options": [
        "Sequential only",
        "Direct",
        "Random with location-independent delay",
        "Content-addressed"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "memory-basics",
      "lectureId": "3",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "Sequential only: مش الإجابة — فيه قفزة لمكان معروف مش مرور من البداية.",
        "Direct: صح — الوصف يجمع اختيار منطقة ثم بحث محلي.",
        "Random with location-independent delay: مش الإجابة — زمن القرص يتأثر بالمكان.",
        "Content-addressed: مش الإجابة — مش بندور بمحتوى الـWord."
      ]
    },
    {
      "id": "plus-4-m02",
      "num": "M02",
      "type": "mcq",
      "group": "archive",
      "source": "Final Jan 2025 · Q15 · choices adapted",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=2",
      "q": "A cache has a 100% hit ratio. Under the basic two-level model, average read time is _____.",
      "options": [
        "Cache hit time",
        "Cache time plus memory time",
        "Main-memory time",
        "Zero"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "cache-locality",
      "lectureId": "3",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "Cache hit time: صح — كل الطلبات في الفرع السريع.",
        "Cache time plus memory time: مش الإجابة — مفيش Miss عشان نضيف المستوى التاني.",
        "Main-memory time: مش الإجابة — ده زمن المستوى الأبطأ.",
        "Zero: مش الإجابة — Hit لسه بياخد زمن."
      ]
    },
    {
      "id": "plus-4-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 4.8 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=8",
      "q": "An array is read once in increasing address order. Which benefit can exist without rereading the same item?",
      "options": [
        "Temporal reuse of that item",
        "Elimination of all compulsory misses",
        "Spatial locality within fetched blocks",
        "A zero-byte cache line"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "cache-locality",
      "lectureId": "3",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "Temporal reuse of that item: مش الإجابة — السؤال استبعد إعادة نفس العنصر.",
        "Elimination of all compulsory misses: مش الإجابة — أول وصول لبلوك جديد ممكن يفضل Miss.",
        "Spatial locality within fetched blocks: صح — الكلمات اللي جنب بعضها بتوصل مع بعض في البلوك.",
        "A zero-byte cache line: مش الإجابة — الخط الصفري مش تخزين."
      ]
    },
    {
      "id": "plus-4-m04",
      "num": "M04",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=12",
      "q": "Direct mapping compares a tag in the selected line. If the tag matches but the valid bit is zero, the result is _____.",
      "options": [
        "A write-back",
        "An unconditional hit",
        "A hit only for byte offset zero",
        "A miss"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "A write-back: مش الإجابة — مش كل Miss كتابة لبلوك Dirty.",
        "An unconditional hit: مش الإجابة — المطابقة وحدها مش كفاية.",
        "A hit only for byte offset zero: مش الإجابة — الـOffset ما يصلحش الـValid Bit.",
        "A miss: صح — الخط غير صالح بغض النظر عن قيمة باقي البتات."
      ]
    },
    {
      "id": "plus-4-m05",
      "num": "M05",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Supplied MCQ sheet · Q24 · wording clarified",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=20",
      "q": "For fixed address width, line size and cache capacity, which mapping normally has the longest tag?",
      "options": [
        "Direct",
        "Fully associative",
        "Two-way set associative",
        "All necessarily have identical tags"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "Direct: مش الإجابة — Direct يحتاج أكبر عدد Index Bits.",
        "Fully associative: صح — من غير Index كل بتات رقم البلوك تبقى Tag.",
        "Two-way set associative: مش الإجابة — فيه Set Index يشيل جزء من العنوان.",
        "All necessarily have identical tags: مش الإجابة — طول الـTag يتغيّر مع عدد الـSets."
      ]
    },
    {
      "id": "plus-4-m06",
      "num": "M06",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=25",
      "q": "Block X arrived first but was just referenced. Under which policy is arrival order still the deciding criterion?",
      "options": [
        "LRU",
        "LFU",
        "FIFO",
        "Write-through"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "cache-policies",
      "lectureId": "3",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "LRU: مش الإجابة — LRU هياخد آخر استخدام في الاعتبار.",
        "LFU: مش الإجابة — LFU يهتم بعدد المراجع.",
        "FIFO: صح — FIFO يختار الأسبق دخولًا.",
        "Write-through: مش الإجابة — دي طريقة كتابة مش اختيار ضحية."
      ]
    },
    {
      "id": "plus-4-m07",
      "num": "M07",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid 2022 · Q9 · reasoning variant",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=17",
      "q": "Why can a DMA read observe stale main memory when a CPU cache uses write-back?",
      "options": [
        "A dirty cache line may hold a newer value",
        "A dirty line has no valid address",
        "DMA reads only CPU registers",
        "Write-back updates memory at every store"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "cache-policies",
      "lectureId": "3",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "A dirty cache line may hold a newer value: صح — الكتابة الأحدث ممكن لسه ما خرجتش للـMemory.",
        "A dirty line has no valid address: مش الإجابة — Dirty مختلف عن Valid/Tag.",
        "DMA reads only CPU registers: مش الإجابة — المسار المعتاد مع الذاكرة مش Registers المعالج.",
        "Write-back updates memory at every store: مش الإجابة — ده وصف Write-through."
      ]
    },
    {
      "id": "plus-4-m08",
      "num": "M08",
      "type": "mcq",
      "group": "archive",
      "source": "Mid 2022 · Q11 · adapted wording",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=17",
      "q": "In a split L1 cache, what is separated?",
      "options": [
        "Tag and offset",
        "Valid and dirty bits",
        "Read and write instructions only",
        "Instruction storage and data storage"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "cache-policies",
      "lectureId": "3",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "Tag and offset: مش الإجابة — دي حقول عنوان مش تقسيم كاش.",
        "Valid and dirty bits: مش الإجابة — دول حالتين للخط.",
        "Read and write instructions only: مش الإجابة — الكلام مش إن كل نوع Opcode له كاش.",
        "Instruction storage and data storage: صح — واحدة للأوامر وواحدة للبيانات تقلل التنافس."
      ]
    },
    {
      "id": "plus-4-m09",
      "num": "M09",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Dec 2025 · Q4.b · new four-way variant",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7",
      "q": "A 64-line, four-way cache has 16-byte blocks. How many bits select the set?",
      "options": [
        "2",
        "4",
        "6",
        "8"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "2: مش الإجابة — اتنين تعبر عن أربع Ways مش عدد الـSets.",
        "4: صح — 64 خط على 4 يدّوا 16 مجموعة فتحتاج 4 bits.",
        "6: مش الإجابة — ستة بتات تكفي لاختيار Line مباشرة.",
        "8: مش الإجابة — ثمانية مش متوافقة مع عدد المجموعات."
      ]
    },
    {
      "id": "plus-4-m10",
      "num": "M10",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Example 4.1 · new numbers",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=7",
      "q": "A miss costs 100 ns in total, a hit costs 10 ns, and 80% of reads hit. Which mean is correct?",
      "options": [
        "55 ns",
        "30 ns",
        "28 ns",
        "90 ns"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "55 ns: مش الإجابة — ده متوسط من غير أوزان.",
        "30 ns: مش الإجابة — ده لو افترضت إن الـ100 تكلفة إضافية.",
        "28 ns: صح — نوزن الزمنين الكاملين باحتمال كل فرع.",
        "90 ns: مش الإجابة — ده الفرق بين الزمنين مش المتوسط."
      ]
    },
    {
      "id": "plus-4-w01",
      "num": "W01",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings 10e · §§4.2–4.3 · written adaptation",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=20",
      "q": "For equal address width and block size, explain why moving from direct to fully associative placement changes the tag but not the offset.",
      "modelAnswerEn": [
        "The offset selects an item within the block and depends on block size. Removing the fixed line index leaves more address bits in the tag."
      ],
      "whyPoints": [
        "اتكلم عن وظيفة كل حقل، مش عدد الحقول بس."
      ],
      "topicId": "cache-mapping",
      "lectureId": "3",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields"
    },
    {
      "id": "plus-4-w02",
      "num": "W02",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings 10e · §4.3 · cache coherency",
      "sourceUrl": "materials/arch/Arch_Ch04_Book.pdf#page=27",
      "q": "Distinguish invalidating a stale cache line from updating that line when another processor writes the shared item.",
      "modelAnswerEn": [
        "Invalidation prevents the old copy from being used; a later access must reacquire it. An update propagates the new value so the matching cached copy can remain current."
      ],
      "whyPoints": [
        "Write-through للـMemory لوحده مش دليل إن كل المعالجات شايفة نسخة حديثة."
      ],
      "topicId": "cache-policies",
      "lectureId": "3",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels"
    },
    {
      "id": "plus-4-w03",
      "num": "W03",
      "type": "essay",
      "group": "exam-variant",
      "source": "Final Jan 2025 · Q42–Q44 · critical-reading variant",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=3",
      "q": "Why do the printed 8096-byte and 512-block values in the January 2025 final require a stated assumption before a standard direct-mapping calculation?",
      "modelAnswerEn": [
        "8096 divided by 512 does not yield an integral byte block size. If 8192 bytes was intended, blocks are 16 bytes, the cache has 64 lines, and the direct tag is 3 bits."
      ],
      "whyPoints": [
        "ميّز الورقة القديمة ذات التعارض عن ورقة ديسمبر اللي معطياتها سليمة."
      ],
      "topicId": "cache-workshop",
      "lectureId": "3",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems"
    }
  ],
  "5": [
    {
      "id": "plus-5-m01",
      "num": "M01",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 5.2 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=2",
      "q": "A nonvolatile chip supports approximately equal-time reads from any location but cannot be freely rewritten. Which statement is valid?",
      "options": [
        "It must be DRAM",
        "Random access guarantees read/write capability",
        "It must lose data when unpowered",
        "It may be random-access in method without being RAM in the usual device sense"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "cell",
      "lectureId": "4",
      "slide": 1,
      "origin": "Chapter 5 · 5.1 · Semiconductor Cells and RAM",
      "whyPoints": [
        "It must be DRAM: مش الإجابة — DRAM متطايرة وقابلة للكتابة.",
        "Random access guarantees read/write capability: مش الإجابة — طريقة الوصول مش هي طريقة التحديث.",
        "It must lose data when unpowered: مش الإجابة — عدم التطاير في المعطيات عكس الاختيار.",
        "It may be random-access in method without being RAM in the usual device sense: صح — ROM ممكن تتعنون مباشرة من غير ما تبقى RAM بالمعنى الشائع."
      ]
    },
    {
      "id": "plus-5-m02",
      "num": "M02",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 5.5 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=4",
      "q": "A powered array loses charge unless its cells are restored periodically. Why is its output still digital?",
      "options": [
        "The charge is sensed and classified as 0 or 1",
        "A capacitor has only two exact possible voltages",
        "Refresh permanently programs ROM",
        "No sensing circuit is required"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "ram-types",
      "lectureId": "4",
      "slide": 2,
      "origin": "Chapter 5 · 5.1 · DRAM and SRAM",
      "whyPoints": [
        "The charge is sensed and classified as 0 or 1: صح — الـSense Circuit تفسّر الكمية الفيزيائية كبت.",
        "A capacitor has only two exact possible voltages: مش الإجابة — الشحنة نفسها مستمرة.",
        "Refresh permanently programs ROM: مش الإجابة — دي DRAM مش برمجة ROM.",
        "No sensing circuit is required: مش الإجابة — القراءة محتاجة تمييز الحالة."
      ]
    },
    {
      "id": "plus-5-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 5.3–5.4 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=5",
      "q": "At equal bit capacity, which cell characteristic explains the usual main-memory choice?",
      "options": [
        "SRAM stores more bits per cell by using UV",
        "DRAM cells are compact, giving high density at lower cost",
        "SRAM retains all data without power",
        "DRAM needs no refresh"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "ram-types",
      "lectureId": "4",
      "slide": 2,
      "origin": "Chapter 5 · 5.1 · DRAM and SRAM",
      "whyPoints": [
        "SRAM stores more bits per cell by using UV: مش الإجابة — UV بيتعلق بمسح EPROM.",
        "DRAM cells are compact, giving high density at lower cost: صح — بساطة خلية DRAM تسمح بكثافة أعلى وتكلفة أقل.",
        "SRAM retains all data without power: مش الإجابة — SRAM برضه Volatile.",
        "DRAM needs no refresh: مش الإجابة — DRAM فعلًا محتاجة Refresh."
      ]
    },
    {
      "id": "plus-5-m04",
      "num": "M04",
      "type": "mcq",
      "group": "archive",
      "source": "Final 2020/21 · Model 3 · Q45 · adapted wording",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=29",
      "q": "A startup program must survive power loss without being reloaded. Which choice best fits the textbook example?",
      "options": [
        "CPU scratch register",
        "Ordinary volatile RAM",
        "ROM containing firmware",
        "Cache data line"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "rom",
      "lectureId": "4",
      "slide": 3,
      "origin": "Chapter 5 · 5.1 · ROM and Read-mostly Memory",
      "whyPoints": [
        "CPU scratch register: مش الإجابة — الـRegister مؤقت.",
        "Ordinary volatile RAM: مش الإجابة — الرام العادية تفقد المحتوى.",
        "ROM containing firmware: صح — محتوى بدء التشغيل الثابت يناسب ROM أو Flash Firmware.",
        "Cache data line: مش الإجابة — Cache مش المصدر الدائم للـBoot Code."
      ]
    },
    {
      "id": "plus-5-m05",
      "num": "M05",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 5.7 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=6",
      "q": "Which pairing is correct for erasure?",
      "options": [
        "PROM — arbitrary electrical byte erase",
        "Mask ROM — UV erase before each change",
        "EPROM — normally electrical block erase",
        "EEPROM — electrical erasure of small units"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "rom",
      "lectureId": "4",
      "slide": 3,
      "origin": "Chapter 5 · 5.1 · ROM and Read-mostly Memory",
      "whyPoints": [
        "PROM — arbitrary electrical byte erase: مش الإجابة — PROM التقليدية تتبرمج مرة واحدة.",
        "Mask ROM — UV erase before each change: مش الإجابة — Mask ROM تتحدد في التصنيع.",
        "EPROM — normally electrical block erase: مش الإجابة — EPROM التقليدية بالـUV مش كهرباء بالبلوك.",
        "EEPROM — electrical erasure of small units: صح — ده الفرق عن Flash اللي تمسح عادة بالـBlocks."
      ]
    },
    {
      "id": "plus-5-m06",
      "num": "M06",
      "type": "mcq",
      "group": "practice",
      "source": "Sheet 5.8 · figure-based practice",
      "sourceUrl": "materials/arch/Arch_Ch05_Slides.pdf#page=12",
      "q": "In Figure 5.3, which pair distinguishes the row and column phases on shared address pins?",
      "options": [
        "WE and OE",
        "RAS and CAS",
        "D1 and D4",
        "Vcc and Vss"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules",
      "whyPoints": [
        "WE and OE: مش الإجابة — الاتنين دول للكتابة وتمكين الخرج.",
        "RAS and CAS: صح — RAS للصف وCAS للعمود.",
        "D1 and D4: مش الإجابة — دول Data Pins.",
        "Vcc and Vss: مش الإجابة — تغذية وأرضي."
      ]
    },
    {
      "id": "plus-5-m07",
      "num": "M07",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 5.8 · Figure 5.4b · adapted",
      "sourceUrl": "materials/arch/Arch_Ch05_Slides.pdf#page=13",
      "q": "What does OE enable on a read, as distinct from chip selection?",
      "options": [
        "The output driver",
        "The supply voltage",
        "Every unselected bank",
        "Programming voltage"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules",
      "whyPoints": [
        "The output driver: صح — OE يخلي الشريحة تقدر تطلع البيانات على المخارج.",
        "The supply voltage: مش الإجابة — التغذية من Pin تانية.",
        "Every unselected bank: مش الإجابة — Chip selection بيحدد الشريحة المؤهلة.",
        "Programming voltage: مش الإجابة — Vpp مثال لجهد برمجة مش OE."
      ]
    },
    {
      "id": "plus-5-m08",
      "num": "M08",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 5.5 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=10",
      "q": "Eight 256K×1 chips receive the same 18-bit address and each contributes one bit. What is the resulting organization?",
      "options": [
        "2M×1",
        "256K×1",
        "256K×8",
        "8K×256"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules",
      "whyPoints": [
        "2M×1: مش الإجابة — نفس العنوان للكل، فعدد الأماكن ما اتضربش في ثمانية.",
        "256K×1: مش الإجابة — ده وصف شريحة واحدة.",
        "256K×8: صح — العرض زاد لثمانية والعمق زي ما هو.",
        "8K×256: مش الإجابة — التقسيم ده مش ناتج من التوصيل."
      ]
    },
    {
      "id": "plus-5-m09",
      "num": "M09",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 5.6 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch05_Slides.pdf#page=15",
      "q": "In the 1M×8 module shown in Figure 5.6, what do the two high address bits select?",
      "options": [
        "The bit within each one-bit chip",
        "Two data bits to suppress",
        "Refresh frequency",
        "One of four groups of chips"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules",
      "whyPoints": [
        "The bit within each one-bit chip: مش الإجابة — الشريحة ذات عرض واحد بتساهم ببت.",
        "Two data bits to suppress: مش الإجابة — مفيش بتات Data بتتشال بسبب العنوان.",
        "Refresh frequency: مش الإجابة — اختيار المجموعة مش توقيت Refresh.",
        "One of four groups of chips: صح — أربع مجموعات عشان نوسع العمق من 256K لـ1M."
      ]
    },
    {
      "id": "plus-5-m10",
      "num": "M10",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=7",
      "q": "Interleaving successive addresses across independent banks primarily improves what?",
      "options": [
        "Retention without power",
        "Sustained throughput for suitable access patterns",
        "The bit capacity of each cell",
        "The logical word width on every access"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules",
      "whyPoints": [
        "Retention without power: مش الإجابة — الـBanks مش بتغير التطاير.",
        "Sustained throughput for suitable access patterns: صح — بنك يقدر يخدم طلب بينما التاني بيكمل طلب مختلف.",
        "The bit capacity of each cell: مش الإجابة — كل Cell لسه بتخزن نفس عدد البتات.",
        "The logical word width on every access: مش الإجابة — الـInterleaving بيخص التوزيع والتوقيت مش لازم عرض الكلمة."
      ]
    },
    {
      "id": "plus-5-w01",
      "num": "W01",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 5.8, p. 191 · extended",
      "sourceUrl": "materials/arch/Arch_Ch05_Slides.pdf#page=13",
      "q": "Explain the groups of pins in Figure 5.4b. Why must this answer not be copied verbatim for Sheet 5.8?",
      "modelAnswerEn": [
        "Address pins carry multiplexed row and column addresses; RAS/CAS select the phases. Data pins transfer the addressed bits. WE/OE control writing and output, supply pins provide power/ground and NC denotes no internal connection.",
        "The professor asks about Figure 5.3, a logic diagram; Figure 5.4b is a package pinout. Name the pins in the figure actually specified."
      ],
      "whyPoints": [
        "ده فرق حقيقي بين Review 5.8 والرقم في شيت الدكتور."
      ],
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules"
    },
    {
      "id": "plus-5-w02",
      "num": "W02",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings 10e · Review 5.3–5.5 · synthesis",
      "sourceUrl": "materials/arch/Arch_Ch05_Book.pdf#page=5",
      "q": "Explain how the physical storage mechanism leads to both refresh requirements and typical applications of DRAM versus SRAM.",
      "modelAnswerEn": [
        "DRAM stores leaking capacitor charge, requiring refresh; its compact cells enable dense, economical main memory. SRAM uses powered bistable cells, needs no periodic refresh, and is faster but costlier per bit, making it suitable for cache."
      ],
      "whyPoints": [
        "اربط السبب بالنتيجة مش حفظ ميزتين منفصلتين."
      ],
      "topicId": "ram-types",
      "lectureId": "4",
      "slide": 2,
      "origin": "Chapter 5 · 5.1 · DRAM and SRAM"
    },
    {
      "id": "plus-5-w03",
      "num": "W03",
      "type": "essay",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch05_Slides.pdf#page=15",
      "q": "Using the 1M×8 module in Figure 5.6, explain separately how word width and address depth are increased.",
      "modelAnswerEn": [
        "Eight 256K×1 chips in parallel supply eight bits for the same address. Four such groups provide the required depth; two high-order bits select a group and eighteen bits select within it."
      ],
      "whyPoints": [
        "معظم الغلط بييجي من اعتبار الـ32 شريحة بتطلع Word طولها 32 bits."
      ],
      "topicId": "chip-layout",
      "lectureId": "4",
      "slide": 4,
      "origin": "Chapter 5 · 5.1 · Chip Logic, Pins and Modules"
    }
  ],
  "7": [
    {
      "id": "plus-7-m01",
      "num": "M01",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=1",
      "q": "Which interface signal reports that a peripheral is ready without itself carrying the user’s payload?",
      "options": [
        "Data",
        "Address",
        "Status",
        "Opcode"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "devices",
      "lectureId": "5",
      "slide": 1,
      "origin": "Chapter 7 · 7.1 · External Devices and Character Codes",
      "whyPoints": [
        "Data: مش الإجابة — Data هي المحتوى نفسه.",
        "Address: مش الإجابة — Address يختار مين.",
        "Status: صح — الحالة Ready أو Busy جزء من Status.",
        "Opcode: مش الإجابة — Opcode بيحدد عملية للمعالج."
      ]
    },
    {
      "id": "plus-7-m02",
      "num": "M02",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 7.2 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=4",
      "q": "A 7-bit IRA code is received but produces no printable symbol. Which explanation is consistent with the standard alphabet?",
      "options": [
        "It can be a control character",
        "All 128 codes must produce printable symbols",
        "The code must be a DMA address",
        "IRA encodes only decimal digits"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "devices",
      "lectureId": "5",
      "slide": 1,
      "origin": "Chapter 7 · 7.1 · External Devices and Character Codes",
      "whyPoints": [
        "It can be a control character: صح — الترميز فيه Control Functions برضه.",
        "All 128 codes must produce printable symbols: مش الإجابة — مش كل الأنماط حروف مطبوعة.",
        "The code must be a DMA address: مش الإجابة — دي شفرة Character مش عنوان.",
        "IRA encodes only decimal digits: مش الإجابة — IRA أوسع من الأرقام."
      ]
    },
    {
      "id": "plus-7-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 7.3 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=6",
      "q": "Which I/O-module function detects a parity or device fault rather than compensating for a speed mismatch?",
      "options": [
        "Address recognition only",
        "Data buffering",
        "Instruction fetch",
        "Error detection"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "io-modules",
      "lectureId": "5",
      "slide": 2,
      "origin": "Chapter 7 · 7.2 · I/O Module Functions",
      "whyPoints": [
        "Address recognition only: مش الإجابة — فك العنوان لتحديد الجهاز مش كشف الخطأ.",
        "Data buffering: مش الإجابة — Buffer يعالج فرق السرعة.",
        "Instruction fetch: مش الإجابة — Fetch وظيفة Processor.",
        "Error detection: صح — التعرف على عطل وإبلاغه من Error Detection."
      ]
    },
    {
      "id": "plus-7-m04",
      "num": "M04",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 7.5 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=11",
      "q": "The same numeric address can designate a memory word or a port, depending on the instruction. Which arrangement permits this?",
      "options": [
        "Memory-mapped I/O with one shared address space",
        "Isolated I/O with a separate port space",
        "Write-back cache only",
        "A single DMA register with no address"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "io-programmed",
      "lectureId": "5",
      "slide": 3,
      "origin": "Chapter 7 · 7.3 · Programmed I/O and Addressing",
      "whyPoints": [
        "Memory-mapped I/O with one shared address space: مش الإجابة — في مساحة واحدة العنوان يحدد الجهة داخل الخريطة.",
        "Isolated I/O with a separate port space: صح — نوع العملية بيميز مساحتين منفصلتين.",
        "Write-back cache only: مش الإجابة — سياسة الكاش مش نظام عنونة المنافذ.",
        "A single DMA register with no address: مش الإجابة — الـDMA مش شرط هنا."
      ]
    },
    {
      "id": "plus-7-m05",
      "num": "M05",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q15 · new application",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=5",
      "q": "A CPU repeatedly executes TEST until READY, then reads one word. Which duty is the main source of wasted waiting time?",
      "options": [
        "Moving data by DMA",
        "Handling a completion interrupt",
        "Polling device status",
        "Translating the program counter"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "io-programmed",
      "lectureId": "5",
      "slide": 3,
      "origin": "Chapter 7 · 7.3 · Programmed I/O and Addressing",
      "whyPoints": [
        "Moving data by DMA: مش الإجابة — السيناريو مش DMA.",
        "Handling a completion interrupt: مش الإجابة — مفيش Interrupt موصوف.",
        "Polling device status: صح — الفحص المتكرر أثناء انتظار الجاهزية هو الوقت الضايع.",
        "Translating the program counter: مش الإجابة — الـPC مش بيتترجم عشان يعرف Ready."
      ]
    },
    {
      "id": "plus-7-m06",
      "num": "M06",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · §7.4 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=16",
      "q": "With software polling on a shared interrupt line, how is the requesting device identified?",
      "options": [
        "The CPU scans device status until it finds the requester",
        "Every device must have its own CPU",
        "The PC equals the port number",
        "The DMA count always identifies it"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "io-interrupt",
      "lectureId": "5",
      "slide": 4,
      "origin": "Chapter 7 · 7.4 · Interrupt-driven I/O and Identification",
      "whyPoints": [
        "The CPU scans device status until it finds the requester: صح — الـHandler يقرأ الـStatus لحد ما يعرف صاحب الطلب.",
        "Every device must have its own CPU: مش الإجابة — ده عكس معنى مشاركة الخط.",
        "The PC equals the port number: مش الإجابة — PC عنوان تنفيذ مش رقم Port.",
        "The DMA count always identifies it: مش الإجابة — مش لازم يكون فيه DMA أصلًا."
      ]
    },
    {
      "id": "plus-7-m07",
      "num": "M07",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=12",
      "q": "Which form of identification can impose priority through the physical order of acknowledge propagation?",
      "options": [
        "A unified cache",
        "Software compilation",
        "Indirect addressing",
        "Daisy chaining"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "io-interrupt",
      "lectureId": "5",
      "slide": 4,
      "origin": "Chapter 7 · 7.4 · Interrupt-driven I/O and Identification",
      "whyPoints": [
        "A unified cache: مش الإجابة — Cache مش وسيلة تعريف مصدر IRQ.",
        "Software compilation: مش الإجابة — الـCompiler مش بيمرر إشارة الاعتراف.",
        "Indirect addressing: مش الإجابة — ده اختيار عنوان Operand.",
        "Daisy chaining: صح — الأقرب في السلسلة يقدر يلتقط Acknowledge قبل اللي بعده."
      ]
    },
    {
      "id": "plus-7-m08",
      "num": "M08",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q15 · trade-off variant",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=5",
      "q": "The CPU initializes a block transfer and receives one completion notice. Which statement must not be inferred?",
      "options": [
        "The controller can update its count",
        "No CPU setup or shared-bus cost exists",
        "Memory and I/O exchange payload data",
        "The CPU need not copy each word"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "io-dma",
      "lectureId": "5",
      "slide": 5,
      "origin": "Chapter 7 · 7.5 · Direct Memory Access",
      "whyPoints": [
        "The controller can update its count: مش الإجابة — تحديث العدّاد من واجبات المتحكم.",
        "No CPU setup or shared-bus cost exists: صح — الاستنتاج ده غلط: فيه إعداد وممكن منافسة على الـBus.",
        "Memory and I/O exchange payload data: مش الإجابة — دي فكرة المسار المباشر.",
        "The CPU need not copy each word: مش الإجابة — ده سبب استخدام DMA."
      ]
    },
    {
      "id": "plus-7-m09",
      "num": "M09",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 7.15 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=25",
      "q": "In Figure 7.15, which pair belongs to the CPU–DMA bus-ownership handshake?",
      "options": [
        "RAS/CAS",
        "DREQ/DACK",
        "HRQ/HLDA",
        "MAR/IR"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "io-dma",
      "lectureId": "5",
      "slide": 5,
      "origin": "Chapter 7 · 7.5 · Direct Memory Access",
      "whyPoints": [
        "RAS/CAS: مش الإجابة — دول إشارات DRAM.",
        "DREQ/DACK: مش الإجابة — دول بين الجهاز والـDMA.",
        "HRQ/HLDA: صح — الـDMA يطلب HOLD والمعالج يرد ACK للباص.",
        "MAR/IR: مش الإجابة — دي Registers مش زوج Handshake."
      ]
    },
    {
      "id": "plus-7-m10",
      "num": "M10",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=21",
      "q": "For a fly-by transfer from memory to an output device, which actions carry the payload in the required direction?",
      "options": [
        "Memory read and I/O write",
        "I/O read and memory write",
        "Two interrupt acknowledgements",
        "A memory write followed by an opcode fetch"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "io-dma",
      "lectureId": "5",
      "slide": 5,
      "origin": "Chapter 7 · 7.5 · Direct Memory Access",
      "whyPoints": [
        "Memory read and I/O write: صح — نقرا من المصدر Memory ونكتب للوجهة I/O.",
        "I/O read and memory write: مش الإجابة — ده اتجاه الإدخال المعاكس.",
        "Two interrupt acknowledgements: مش الإجابة — ACK مش Data Transfer.",
        "A memory write followed by an opcode fetch: مش الإجابة — مش مسار إخراج الـWord."
      ]
    },
    {
      "id": "plus-7-w01",
      "num": "W01",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings 10e · Review 7.3, p. 271 · applied",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=6",
      "q": "An I/O module receives a command for a slow peripheral. Distinguish control/timing, buffering, and error detection during this operation.",
      "modelAnswerEn": [
        "Control/timing sequences the request and transfer. Buffering holds data across a speed mismatch. Error detection identifies and reports a transfer or device fault."
      ],
      "whyPoints": [
        "التلات وظائف بتخدم نفس العملية لكن مش مترادفات."
      ],
      "topicId": "io-modules",
      "lectureId": "5",
      "slide": 2,
      "origin": "Chapter 7 · 7.2 · I/O Module Functions"
    },
    {
      "id": "plus-7-w02",
      "num": "W02",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings · §7.4 · written comparison",
      "sourceUrl": "materials/arch/Arch_Ch07_Book.pdf#page=15",
      "q": "Compare software polling and daisy chaining for interrupt identification. Include one cost or consequence of each.",
      "modelAnswerEn": [
        "Software polling tests device status in sequence and consumes processor time. Daisy chaining propagates an acknowledge through hardware; chain position can determine priority."
      ],
      "whyPoints": [
        "حدد مين بيدور على صاحب الطلب وإيه اللي بيحدد ترتيبه."
      ],
      "topicId": "io-interrupt",
      "lectureId": "5",
      "slide": 4,
      "origin": "Chapter 7 · 7.4 · Interrupt-driven I/O and Identification"
    },
    {
      "id": "plus-7-w03",
      "num": "W03",
      "type": "essay",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q15 · written follow-up",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=5",
      "q": "Explain why an interrupt-driven transfer is not necessarily DMA, even though both may interrupt the processor.",
      "modelAnswerEn": [
        "Interrupt-driven I/O uses an interrupt to signal readiness but the CPU handler moves the data. DMA uses a controller to move a block directly between memory and I/O, often interrupting the CPU on completion."
      ],
      "whyPoints": [
        "التنبيه شيء ومسار البيانات شيء تاني."
      ],
      "topicId": "io-dma",
      "lectureId": "5",
      "slide": 5,
      "origin": "Chapter 7 · 7.5 · Direct Memory Access"
    }
  ],
  "14": [
    {
      "id": "plus-14-m01",
      "num": "M01",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q5 · reasoning variant",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=2",
      "q": "An ALU result is zero. Which statement distinguishes the operation from the stored condition?",
      "options": [
        "The PC must become zero",
        "MAR permanently holds all flags",
        "The zero flag may be set in processor status",
        "Every zero result is an interrupt"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "origin": "Chapter 14 · 14.1–14.2 · Processor Organization and Registers",
      "whyPoints": [
        "The PC must become zero: مش الإجابة — عنوان الجلب مش هو نتيجة الحساب.",
        "MAR permanently holds all flags: مش الإجابة — MAR عنوان، مش حالة.",
        "The zero flag may be set in processor status: صح — نتيجة العملية ممكن تحدّث Z في الحالة اللي تستخدمها أوامر لاحقة.",
        "Every zero result is an interrupt: مش الإجابة — الناتج صفر لوحده مش طلب مقاطعة."
      ]
    },
    {
      "id": "plus-14-m02",
      "num": "M02",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Dec 2025 · Q1.8 / Q2.a · figure-based variant",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=6",
      "q": "Which interpretation of Figure 14.3 is correct?",
      "options": [
        "All CPUs must use the register names AX–DX",
        "DL denotes the low byte of DX; DI is a separate register",
        "Every register shown is a program counter",
        "EAX is a separate processor core"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "origin": "Chapter 14 · 14.1–14.2 · Processor Organization and Registers",
      "whyPoints": [
        "All CPUs must use the register names AX–DX: مش الإجابة — الشكل مقارنة لثلاث تنظيمات مختلفة.",
        "DL denotes the low byte of DX; DI is a separate register: صح — دي تسمية الجزء الأقل من DX في مثال 8086.",
        "Every register shown is a program counter: مش الإجابة — فيه Data وAddress وStatus مش PC بس.",
        "EAX is a separate processor core: مش الإجابة — EAX اسم Register في تنظيم ممتد."
      ]
    },
    {
      "id": "plus-14-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 14.1–14.4 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=5",
      "q": "Which is normally a control/status role rather than a user-visible temporary-data role?",
      "options": [
        "Holding the return status and interrupt-enable state",
        "Holding an application operand",
        "Holding an array index",
        "Holding an intermediate sum"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "processor-registers",
      "lectureId": "6",
      "slide": 1,
      "origin": "Chapter 14 · 14.1–14.2 · Processor Organization and Registers",
      "whyPoints": [
        "Holding the return status and interrupt-enable state: صح — دي معلومات تحكم وحالة للمعالج.",
        "Holding an application operand: مش الإجابة — ده مثال تخزين قيمة يحتاجها البرنامج.",
        "Holding an array index: مش الإجابة — ده استخدام Address/Index Register.",
        "Holding an intermediate sum: مش الإجابة — ده استخدام Data Register أو Accumulator."
      ]
    },
    {
      "id": "plus-14-m04",
      "num": "M04",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q7 · diagram-based adaptation",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=2",
      "q": "In the indirect cycle shown in Figure 14.7, what is obtained from memory?",
      "options": [
        "A compulsory new opcode for a different instruction",
        "A timer count",
        "The physical bus width",
        "An effective address for the current operation"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "subcycles",
      "lectureId": "6",
      "slide": 2,
      "origin": "Chapter 14 · 14.3 · Fetch, Indirect and Interrupt Data Flow",
      "whyPoints": [
        "A compulsory new opcode for a different instruction: مش الإجابة — الأمر الحالي ما خلصش ومش بنجيب Opcode جديد.",
        "A timer count: مش الإجابة — مش هدف الـIndirect.",
        "The physical bus width: مش الإجابة — عرض الباص خاصية Hardware مش محتوى القراءة.",
        "An effective address for the current operation: صح — القراءة الإضافية بتدينا عنوان الـOperand."
      ]
    },
    {
      "id": "plus-14-m05",
      "num": "M05",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 14.15 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=20",
      "q": "Figure 14.15 shows an instruction fetch and operand access needing a single memory port simultaneously. What would remove this particular conflict?",
      "options": [
        "Changing every operand to zero",
        "Providing independent ports or paths for these accesses",
        "Changing the branch prediction bit",
        "Increasing address width only"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "pipeline",
      "lectureId": "6",
      "slide": 3,
      "origin": "Chapter 14 · 14.4 · Pipelining and Hazards",
      "whyPoints": [
        "Changing every operand to zero: مش الإجابة — القيمة لا تلغي التنافس على المنفذ.",
        "Providing independent ports or paths for these accesses: صح — لو المسارين مستعدين في نفس الوقت مش هيتزاحموا على نفس المورد.",
        "Changing the branch prediction bit: مش الإجابة — المشكلة مش قرار Branch.",
        "Increasing address width only: مش الإجابة — عناوين أكتر مش معناها منافذ أكتر."
      ]
    },
    {
      "id": "plus-14-m06",
      "num": "M06",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=13",
      "q": "I1 writes R2; I2 reads R2 before the value is ready. Which remedy can avoid a stall if the result is already available on an internal path?",
      "options": [
        "Forward the result to the consumer",
        "Invalidate the whole program",
        "Replace the PC with R2",
        "Call it a WAW hazard"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "pipeline",
      "lectureId": "6",
      "slide": 3,
      "origin": "Chapter 14 · 14.4 · Pipelining and Hazards",
      "whyPoints": [
        "Forward the result to the consumer: صح — Forwarding يوصل القيمة الصحيحة قبل ما تستنى كتابتها ثم قرايتها.",
        "Invalidate the whole program: مش الإجابة — مفيش سبب لمسح البرنامج.",
        "Replace the PC with R2: مش الإجابة — PC مش وجهة نتيجة R2.",
        "Call it a WAW hazard: مش الإجابة — فيه كتابة ثم قراية، مش كتابتين."
      ]
    },
    {
      "id": "plus-14-m07",
      "num": "M07",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 14.6 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=23",
      "q": "A prediction is wrong but no wrong-path instruction has committed a visible result. What must the processor do?",
      "options": [
        "Treat the predicted path as correct",
        "Change the instruction-set specification",
        "Discard wrong-path work and fetch the correct path",
        "Advance the PC by one unconditionally"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "branch-handling",
      "lectureId": "6",
      "slide": 4,
      "origin": "Chapter 14 · 14.4 · Conditional Branches",
      "whyPoints": [
        "Treat the predicted path as correct: مش الإجابة — التوقع وسيلة تحسين مش مواصفة للـProgram.",
        "Change the instruction-set specification: مش الإجابة — مش بنغيّر الـISA بسبب التوقع.",
        "Discard wrong-path work and fetch the correct path: صح — نرجع للمسار الصحيح وندفع تكلفة إعادة الجلب.",
        "Advance the PC by one unconditionally: مش الإجابة — الهدف الصحيح ممكن مايبقاش اللي بعده بالترتيب."
      ]
    },
    {
      "id": "plus-14-m08",
      "num": "M08",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 14.7 · adapted MCQ (not Sheet 14.7)",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=26",
      "q": "Which policy uses outcomes from earlier executions of a branch rather than a fixed rule?",
      "options": [
        "Always not taken",
        "A branch-history predictor",
        "An ISA delay slot by itself",
        "A fixed opcode-based rule"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "branch-handling",
      "lectureId": "6",
      "slide": 4,
      "origin": "Chapter 14 · 14.4 · Conditional Branches",
      "whyPoints": [
        "Always not taken: مش الإجابة — قاعدة Static.",
        "A branch-history predictor: صح — التاريخ بيعدّل التوقع، يبقى Dynamic.",
        "An ISA delay slot by itself: مش الإجابة — Delay Slot قاعدة تنفيذ مش سجل توقعات سابقة.",
        "A fixed opcode-based rule: مش الإجابة — قاعدة ثابتة من الكود مش من تاريخ التنفيذ."
      ]
    },
    {
      "id": "plus-14-m09",
      "num": "M09",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final 2022 · Q38 · formula applied to Figure 14.10",
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=21",
      "q": "Nine instructions enter a six-stage ideal pipeline at one per cycle. Which cycle completes instruction nine?",
      "options": [
        "6",
        "9",
        "54",
        "14"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "pipeline-workshop",
      "lectureId": "6",
      "slide": 5,
      "origin": "Chapter 14 · 14.4 · Worked Pipeline Speedup",
      "whyPoints": [
        "6: مش الإجابة — دي نهاية أول Instruction.",
        "9: مش الإجابة — العدد ده بيتجاهل الملء.",
        "54: مش الإجابة — ده التنفيذ بدون التداخل.",
        "14: صح — ستة للأولى وثمانية لإكمال الباقي."
      ]
    },
    {
      "id": "plus-14-m10",
      "num": "M10",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 14.5 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=18",
      "q": "With fixed stage logic, why can extra pipeline stages fail to give proportional speedup?",
      "options": [
        "Every extra stage removes a latch",
        "All hazards disappear at higher k",
        "Stage imbalance and latch overhead limit the clock period",
        "Longer pipelines guarantee zero fill cost"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "pipeline-workshop",
      "lectureId": "6",
      "slide": 5,
      "origin": "Chapter 14 · 14.4 · Worked Pipeline Speedup",
      "whyPoints": [
        "Every extra stage removes a latch: مش الإجابة — إضافة مراحل بتحتاج حدود فصل.",
        "All hazards disappear at higher k: مش الإجابة — الـHazards ممكن تفضل أو تزيد تكلفتها.",
        "Stage imbalance and latch overhead limit the clock period: صح — أبطأ مرحلة وتكلفة الفصل بيحددوا الـClock، فالمكسب مش خطي بالضرورة.",
        "Longer pipelines guarantee zero fill cost: مش الإجابة — أول نتيجة لسه تستنى الملء."
      ]
    },
    {
      "id": "plus-14-w01",
      "num": "W01",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 14.5, p. 531 · paraphrased",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=14",
      "q": "Why is a two-stage instruction pipeline unlikely to halve execution time exactly?",
      "modelAnswerEn": [
        "The stages can be unequal, pipeline registers add overhead, hazards may cause stalls, and a finite program must fill and drain. Ideal steady-state throughput is not the latency of an individual instruction."
      ],
      "whyPoints": [
        "ده Review في الكتاب، مش سؤال شيت الدكتور اللي بنفس الرقم."
      ],
      "topicId": "pipeline",
      "lectureId": "6",
      "slide": 3,
      "origin": "Chapter 14 · 14.4 · Pipelining and Hazards"
    },
    {
      "id": "plus-14-w02",
      "num": "W02",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 14.7, p. 531",
      "sourceUrl": "materials/arch/Arch_Ch14_Book.pdf#page=26",
      "q": "How are history bits used for branch prediction?",
      "modelAnswerEn": [
        "The processor records previous outcomes to choose a likely next path. A two-bit predictor changes a strong prediction only after more than one contrary outcome. A wrong prediction requires recovery from wrong-path work."
      ],
      "whyPoints": [
        "هنا Review 14.7 عن تاريخ الفروع. شيت 14.7 مسألة Speedup مستقلة تمامًا."
      ],
      "topicId": "branch-handling",
      "lectureId": "6",
      "slide": 4,
      "origin": "Chapter 14 · 14.4 · Conditional Branches"
    },
    {
      "id": "plus-14-w03",
      "num": "W03",
      "type": "essay",
      "group": "exam-variant",
      "source": "Mid Nov 2026 · Q7/Q12 · new comparison",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=3",
      "q": "Compare the purpose and direction of the memory access in an indirect cycle and an interrupt entry in the textbook model.",
      "modelAnswerEn": [
        "The indirect cycle reads an effective address from memory for the current instruction. Interrupt entry writes a return address or context to a save location and loads the handler address into PC."
      ],
      "whyPoints": [
        "سمّي اللي بيتنقل ووجهته. ما تكتبش «Memory access» بس."
      ],
      "topicId": "subcycles",
      "lectureId": "6",
      "slide": 2,
      "origin": "Chapter 14 · 14.3 · Fetch, Indirect and Interrupt Data Flow"
    }
  ],
  "20": [
    {
      "id": "plus-20-m01",
      "num": "M01",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 20.2 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=3",
      "q": "Which description correctly separates an instruction from a micro-operation?",
      "options": [
        "Every instruction is one clock tick",
        "A micro-operation is an entire user program",
        "An instruction can require an ordered sequence of elementary actions",
        "Every micro-operation fetches an instruction"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing",
      "whyPoints": [
        "Every instruction is one clock tick: مش الإجابة — عدد النبضات يعتمد على التنفيذ.",
        "A micro-operation is an entire user program: مش الإجابة — دي مستويات مختلفة.",
        "An instruction can require an ordered sequence of elementary actions: صح — مثل Fetch: نقل عنوان، قراية، ثم نقل للـIR.",
        "Every micro-operation fetches an instruction: مش الإجابة — نقل قيمة أو جمعها مش Fetch بالضرورة."
      ]
    },
    {
      "id": "plus-20-m02",
      "num": "M02",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Table 20.1 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=13",
      "q": "Why may PC advance while memory is being read in t2 of the textbook fetch?",
      "options": [
        "The address is already in MAR and suitable independent paths are available",
        "The memory contents are not needed",
        "PC and MAR must always hold equal values",
        "IR can be decoded before the read"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing",
      "whyPoints": [
        "The address is already in MAR and suitable independent paths are available: صح — العنوان المطلوب ثابت في MAR، فزيادة PC ما بتغيروش في النموذج.",
        "The memory contents are not needed: مش الإجابة — لسه محتاجين الكلمة من الذاكرة.",
        "PC and MAR must always hold equal values: مش الإجابة — أدوارهم مختلفة بعد بداية الجلب.",
        "IR can be decoded before the read: مش الإجابة — فك قيمة قديمة في IR مش تنفيذ للأمر الجديد."
      ]
    },
    {
      "id": "plus-20-m03",
      "num": "M03",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · §20.1 · in-chapter example",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=7",
      "q": "In the textbook ISZ X sequence, the incremented value is nonzero. What still happens?",
      "options": [
        "Skip the next instruction",
        "Write the new value back to X",
        "Store the return PC at X",
        "Discard the increment"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing",
      "whyPoints": [
        "Skip the next instruction: مش الإجابة — الـSkip بس هو المشروط بالصفر.",
        "Write the new value back to X: صح — الكتابة تحصل في الحالتين.",
        "Store the return PC at X: مش الإجابة — ده يخص BSA مش ISZ.",
        "Discard the increment: مش الإجابة — النتيجة غير الصفرية صالحة ومطلوب حفظها."
      ]
    },
    {
      "id": "plus-20-m04",
      "num": "M04",
      "type": "mcq",
      "group": "practice",
      "source": "Practice · authored, not a past exam",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=7",
      "q": "For BSA X, why must the old PC be copied before control transfers?",
      "options": [
        "It contains the program’s last data operand",
        "It contains a memory refresh count",
        "It contains the current bus grant",
        "It supplies the return address to be saved"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing",
      "whyPoints": [
        "It contains the program’s last data operand: مش الإجابة — PC عنوان تنفيذ، مش Operand Data.",
        "It contains a memory refresh count: مش الإجابة — Refresh مش وظيفة PC.",
        "It contains the current bus grant: مش الإجابة — Bus Grant إشارة تحكّم.",
        "It supplies the return address to be saved: صح — العنوان اللي بعد BSA هو نقطة العودة اللازمة للروتين."
      ]
    },
    {
      "id": "plus-20-m05",
      "num": "M05",
      "type": "mcq",
      "group": "exam-variant",
      "source": "Final Dec 2025 · Q1.3 · new timing application",
      "sourceUrl": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=6",
      "q": "A clock edge arrives with unchanged IR but a different cycle state. May the active control signals differ?",
      "options": [
        "No; opcode uniquely fixes every signal for all ticks",
        "Yes; timing and current state also determine the microstep",
        "Only if the ISA changes",
        "Only if the machine has no flags"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "control-signals",
      "lectureId": "7",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals",
      "whyPoints": [
        "No; opcode uniquely fixes every signal for all ticks: مش الإجابة — نفس الأمر محتاج إشارات مختلفة في مراحل مختلفة.",
        "Yes; timing and current state also determine the microstep: صح — الـCU تعتمد على التوقيت والحالة والكود والمدخلات المناسبة.",
        "Only if the ISA changes: مش الإجابة — مفيش تعديل ISA هنا.",
        "Only if the machine has no flags: مش الإجابة — وجود Flags لا يمنع تغيّر الإشارات."
      ]
    },
    {
      "id": "plus-20-m06",
      "num": "M06",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 20.6 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=10",
      "q": "Which of these is a control-unit output rather than an input?",
      "options": [
        "Clock",
        "Condition flags",
        "Memory-read command",
        "Opcode field"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "control-signals",
      "lectureId": "7",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals",
      "whyPoints": [
        "Clock: مش الإجابة — الـClock يدخل للـCU.",
        "Condition flags: مش الإجابة — Flags بتبلغها بالحالة.",
        "Memory-read command: صح — الـCU تطلع أمر Read للباص الخارجي.",
        "Opcode field: مش الإجابة — الـOpcode تقراه من IR."
      ]
    },
    {
      "id": "plus-20-m07",
      "num": "M07",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Review 20.7 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=12",
      "q": "In Figure 20.5, enabling a path from one register to another is an example of what?",
      "options": [
        "An internal datapath control signal",
        "An additional memory address bit",
        "A bit of the operand itself",
        "A cache replacement policy"
      ],
      "correct": 0,
      "keepOrder": true,
      "topicId": "control-signals",
      "lectureId": "7",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals",
      "whyPoints": [
        "An internal datapath control signal: صح — الإشارة بتسمح بنقل القيمة في المسار الداخلي.",
        "An additional memory address bit: مش الإجابة — مش بتزوّد مساحة العنونة.",
        "A bit of the operand itself: مش الإجابة — الإشارة مش هي الـData.",
        "A cache replacement policy: مش الإجابة — مفيش اختيار ضحية هنا."
      ]
    },
    {
      "id": "plus-20-m08",
      "num": "M08",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · internal processor organization",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=13",
      "q": "Why can temporary registers Y and Z be needed with one shared internal bus?",
      "options": [
        "To implement ultraviolet erasure",
        "To replace all user-visible registers",
        "To increase the data width without hardware",
        "To stage operands and results across bus uses"
      ],
      "correct": 3,
      "keepOrder": true,
      "topicId": "control-hardware",
      "lectureId": "7",
      "slide": 3,
      "origin": "Chapter 20 · 20.2 + Sheet 20.8 · Datapath and Hardwired Control",
      "whyPoints": [
        "To implement ultraviolet erasure: مش الإجابة — ده موضوع ROM تاني.",
        "To replace all user-visible registers: مش الإجابة — مهمتهم مؤقتة مش بديل عن كل Registers.",
        "To increase the data width without hardware: مش الإجابة — العرض مش بيزيد بالتسمية.",
        "To stage operands and results across bus uses: صح — نحتفظ بـOperand أو Result لحد ما الـBus يسمح بالنقلة الجاية."
      ]
    },
    {
      "id": "plus-20-m09",
      "num": "M09",
      "type": "mcq",
      "group": "practice",
      "source": "Sheet 20.8 · professor-assigned exception",
      "sourceUrl": "materials/arch/COA_Dr_Question_Sheets.pdf#page=5",
      "q": "A processor has a hardwired controller but runs many different user programs. Is there a contradiction?",
      "options": [
        "Yes; hardwired means every program is fixed",
        "No; the signal-generation logic is fixed, not the stored program",
        "Yes; every instruction must use the same signals",
        "No; hardwired means programs execute directly from disk"
      ],
      "correct": 1,
      "keepOrder": true,
      "topicId": "control-hardware",
      "lectureId": "7",
      "slide": 3,
      "origin": "Chapter 20 · 20.2 + Sheet 20.8 · Datapath and Hardwired Control",
      "whyPoints": [
        "Yes; hardwired means every program is fixed: مش الإجابة — ده خلط بين Hardwired Program وHardwired CU.",
        "No; the signal-generation logic is fixed, not the stored program: صح — تغيير أكواد البرنامج يطلب عمليات مختلفة من منطق تحكّم ثابت.",
        "Yes; every instruction must use the same signals: مش الإجابة — مراحل الأوامر وإشاراتها ممكن تختلف.",
        "No; hardwired means programs execute directly from disk: مش الإجابة — مفيش علاقة بمكان Disk."
      ]
    },
    {
      "id": "plus-20-m10",
      "num": "M10",
      "type": "mcq",
      "group": "textbook",
      "source": "Stallings · Figure 20.3 · adapted MCQ",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=8",
      "q": "After an indirect subcycle supplies the effective address, which subcycle follows in Figure 20.3?",
      "options": [
        "Fetch another user instruction",
        "An unconditional interrupt",
        "Execute the current instruction",
        "A reset of every module"
      ],
      "correct": 2,
      "keepOrder": true,
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing",
      "whyPoints": [
        "Fetch another user instruction: مش الإجابة — الأمر الحالي لسه مطلوب يتنفذ.",
        "An unconditional interrupt: مش الإجابة — الـIndirect مش سبب لمقاطعة.",
        "Execute the current instruction: صح — العنوان بقى جاهز للـExecute.",
        "A reset of every module: مش الإجابة — لا توجد مشكلة تستدعي Reset."
      ]
    },
    {
      "id": "plus-20-w01",
      "num": "W01",
      "type": "essay",
      "group": "review",
      "source": "Stallings 10e · Review 20.1, p. 727 · paraphrased",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=5",
      "q": "Distinguish the written sequence of micro-operations from the time sequence used to execute them.",
      "modelAnswerEn": [
        "A written list describes the required actions. The timed schedule groups compatible actions in the same time unit only when data dependencies and available paths permit."
      ],
      "whyPoints": [
        "مش كل سطرين مكتوبين تحت بعض لازم يتموا في نبضتين منفصلتين."
      ],
      "topicId": "micro-ops",
      "lectureId": "7",
      "slide": 1,
      "origin": "Chapter 20 · 20.1 · Micro-operations and Timing"
    },
    {
      "id": "plus-20-w02",
      "num": "W02",
      "type": "essay",
      "group": "textbook",
      "source": "Stallings · Figure 20.5 / Table 20.1 · applied",
      "sourceUrl": "materials/arch/Arch_Ch20_Book.pdf#page=13",
      "q": "Using Figure 20.5, distinguish a control signal that enables a data path from the value travelling on that path.",
      "modelAnswerEn": [
        "The control signal selects or enables a route at the required time. The route itself carries the register contents. For example, enabling the PC-to-MAR path permits the instruction address to be copied."
      ],
      "whyPoints": [
        "سمّي المصدر والوجهة قبل رقم الإشارة؛ C2 تخص الرسم ده."
      ],
      "topicId": "control-signals",
      "lectureId": "7",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals"
    },
    {
      "id": "plus-20-w03",
      "num": "W03",
      "type": "essay",
      "group": "practice",
      "source": "Sheets 3.2 and 20.8 · cross-chapter practice",
      "sourceUrl": "materials/arch/COA_Dr_Question_Sheets.pdf#page=5",
      "q": "Compare programming a task by fixed wiring with implementing a control unit by fixed logic.",
      "modelAnswerEn": [
        "A hardwired program fixes the task sequence in the circuit connections. A hardwired control unit fixes how signals are generated from opcode, state and timing; it can still execute many different stored programs."
      ],
      "whyPoints": [
        "الاتنين فيهم Hardware ثابت، لكن الجزء الثابت مختلف."
      ],
      "topicId": "control-hardware",
      "lectureId": "7",
      "slide": 3,
      "origin": "Chapter 20 · 20.2 + Sheet 20.8 · Datapath and Hardwired Control"
    }
  ]
};
  function mount() {
    for (const [chapter, list] of Object.entries(byChapter)) {
      const bank = window.ARCH_CHAPTER_QUIZZES?.[chapter];
      if (!bank) continue;
      const lesson = window.ARCH_SLIDE_LESSONS?.[list[0].lectureId];
      const already = new Set(bank.questions.map(q => q.id));
      for (const q of list) {
        if (!already.has(q.id)) bank.questions.push(q);
        const topic = lesson?.topics.find(t => t.id === q.topicId);
        if (topic && !topic.practice.includes(q.id)) topic.practice.push(q.id);
      }
    }
  }
  window.COAQuestionSupplement = {mount};
  mount();
})();
