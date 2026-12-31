/* Study and exam copies share the same canonical English answers as the lesson. */
(function () {
  'use strict';

  const chapter = window.ARCH_SLIDE_LESSONS['1'];
  const slides = numbers => numbers.map(n => chapter.slides[n - 1]);
  const sheet = window.ARCH_CHAPTER_QUIZZES['1'].questions.filter(q => q.group === 'doctor');
  const concepts = [
    ['Architecture vs. Organization', 3], ['Structure vs. Function', 5, 6],
    ['Computer components', 8], ['Processor components', 9],
    ['Core, chip and cache', 10, 11], ['Stored program', 16, 18],
    ['IAS: fetch, execute and branch', 20, 21], ['Gates, cells and chips', 27, 29],
    ['Moore’s law and memory density', 31, 36], ['Family compatibility and performance', 33, 41],
    ['Microprocessor vs. microcontroller', 37, 49], ['x86 and parallelism', 42, 44],
    ['Embedded systems', 45, 46, 48], ['IoT and deeply embedded devices', 47, 50],
    ['ARM and Cortex-M3', 51, 53], ['Cloud computing', 54, 55]
  ].map(([term, ...numbers]) => {
    const lines = slides(numbers).flatMap(slide => slide.notebook.lines);
    return {term, tag: `p. ${slides(numbers)[0].nbPages[0]}`, enPoints: lines.map(line => line.en), arPoints: lines.map(line => line.ar)};
  });

  window.ARCH_SUMMARIES = {
    ...window.ARCH_SUMMARIES,
    '1': {
      title: 'Basic Concepts and Computer Evolution', shortTitle: 'مراجعة الفصل الأول', shortTab: 'الفصل الأول',
      badgeCode: 'CS221 · CH 1', slidesCount: 'المحاضرة الأولى', readTime: 'مراجعة مركّزة',
      lessonUrl: 'lesson.html?lecture=1', masteryUrl: 'quiz.html?chapter=1&set=doctor', masteryLabel: 'حل شيت الدكتور',
      questionHeading: 'Dr. Nabil’s Sheet · Suggested Short Answers',
      sectionHeadings: {concepts: 'Key Concepts', comparisons: 'Comparisons', formulas: 'Formats and Calculations', traps: 'Common Exam Mistakes'},
      lessonLabel: 'افتح شرح المحاضرة', sectionLabels: {exam: 'شيت الدكتور', formulas: 'خطوات الحل'}, printSelection: true,
      concepts,
      comparisons: [
        {
          "title": "What the question asks",
          "headers": [
            "Cue",
            "Answer",
            "Example"
          ],
          "rows": [
            [
              "Visible to the programmer",
              "Architecture",
              "Presence of multiply"
            ],
            [
              "Operational units and links",
              "Organization",
              "Multiplier circuit"
            ],
            [
              "How parts relate",
              "Structure",
              "CPU linked to memory"
            ],
            [
              "What a part does",
              "Function",
              "Memory stores data"
            ]
          ]
        },
        {
          "title": "Computer vs. processor",
          "headers": [
            "Role",
            "Computer",
            "Processor"
          ],
          "rows": [
            [
              "Control",
              "CPU",
              "Control unit"
            ],
            [
              "Processing",
              "CPU",
              "ALU"
            ],
            [
              "Storage",
              "Main memory",
              "Registers"
            ],
            [
              "Connection",
              "System interconnection",
              "CPU interconnection"
            ],
            [
              "External movement",
              "I/O",
              "Via system interfaces"
            ]
          ]
        },
        {
          "title": "IAS · register map",
          "headers": [
            "Register",
            "Bits",
            "Holds"
          ],
          "rows": [
            [
              "PC",
              "12",
              "Next instruction-pair address"
            ],
            [
              "MAR",
              "12",
              "Current memory address"
            ],
            [
              "MBR",
              "40",
              "Transferred word"
            ],
            [
              "IR",
              "8",
              "Current opcode"
            ],
            [
              "IBR",
              "20",
              "Buffered right instruction"
            ],
            [
              "AC",
              "40",
              "Accumulator / high product / remainder"
            ],
            [
              "MQ",
              "40",
              "Multiplier / low product / quotient"
            ]
          ]
        },
        {
          "title": "Table 1.2 · historical estimates",
          "headers": [
            "Generation",
            "Period",
            "Technology",
            "Operations / s"
          ],
          "rows": [
            [
              "1",
              "1946–1957",
              "Vacuum tubes",
              "40,000"
            ],
            [
              "2",
              "1957–1964",
              "Transistors",
              "200,000"
            ],
            [
              "3",
              "1965–1971",
              "SSI / MSI",
              "1 million"
            ],
            [
              "4",
              "1972–1977",
              "LSI",
              "10 million"
            ],
            [
              "5",
              "1978–1991",
              "VLSI",
              "100 million"
            ],
            [
              "6",
              "1991 onward",
              "ULSI",
              "Over 1 billion"
            ]
          ]
        },
        {
          "title": "From early machines to multicore",
          "headers": [
            "System",
            "Remember"
          ],
          "rows": [
            [
              "IAS",
              "Stored program; one number or two instructions per word"
            ],
            [
              "IBM 7094",
              "Data channels + multiplexor; instruction prefetch"
            ],
            [
              "System/360",
              "1964; planned compatible family"
            ],
            [
              "PDP-8",
              "Minicomputer; shared Omnibus on later models"
            ],
            [
              "System/370",
              "1970; common architecture across models"
            ],
            [
              "Intel 4004 → 8008 → 8080",
              "1971: single-chip → 1972: 8-bit → 1974: general-purpose"
            ],
            [
              "8086 / 8088",
              "First x86 / IBM PC; 16-bit vs. 8-bit external data bus"
            ],
            [
              "286 → 386 → 486",
              "16 MB → 32-bit x86 → cache and pipeline advances"
            ],
            [
              "Pentium → Pro",
              "Superscalar → speculation, prediction, renaming"
            ],
            [
              "II → III → 4",
              "MMX → SSE → multimedia enhancements"
            ],
            [
              "Core → Core 2",
              "Multicore → 64-bit expansion; later AVX vector extensions"
            ]
          ]
        },
        {
          "title": "Embedded design choices",
          "headers": [
            "Term",
            "Distinguishing feature"
          ],
          "rows": [
            [
              "Application processor",
              "Complex OS and multiple apps"
            ],
            [
              "Dedicated processor",
              "One or a few tasks; optimized cost and size"
            ],
            [
              "Microprocessor",
              "CPU on one chip"
            ],
            [
              "Microcontroller",
              "CPU with memory, timer and I/O on a chip"
            ],
            [
              "Deeply embedded",
              "Hidden single task; tight time, energy and memory limits"
            ],
            [
              "IT → OT → personal → sensors",
              "Deployment waves; networked sensor/actuator devices drive IoT"
            ]
          ]
        },
        {
          "title": "Which ARM family?",
          "headers": [
            "Profile",
            "Purpose",
            "Clue"
          ],
          "rows": [
            [
              "Cortex-A / A50",
              "Rich OS and apps",
              "MMU: translate addresses"
            ],
            [
              "Cortex-R",
              "Real-time control",
              "Low latency; MPU: protect regions"
            ],
            [
              "Cortex-M",
              "Microcontrollers",
              "Fast interrupt handling, low energy"
            ],
            [
              "M0 → M0+",
              "Small / simple",
              "Better energy efficiency in M0+"
            ],
            [
              "M3 → M4",
              "Debug and trace",
              "M4 adds DSP instructions"
            ]
          ]
        },
        {
          "title": "Cloud service boundary",
          "headers": [
            "Model",
            "Customer does",
            "Example"
          ],
          "rows": [
            [
              "Traditional",
              "Manages full stack",
              "Own servers"
            ],
            [
              "IaaS",
              "Configures compute and software",
              "Amazon EC2"
            ],
            [
              "PaaS",
              "Deploys app on managed platform",
              "Google App Engine"
            ],
            [
              "SaaS",
              "Uses finished app",
              "Hosted email"
            ]
          ]
        }
      ],
      formulas: [
        {
          "title": "IAS word · read it before you decode it",
          "lines": [
            "Number: 1 sign bit, 39 magnitude bits.",
            "Code: [8 opcode | 12 address] [8 opcode | 12 address].",
            "One opcode: 2 hex digits. One address: 3 hex digits. A word: 10 hex digits."
          ],
          "steps": [
            "كل IAS Word تتكتب في 10 خانات Hex: خمسة للشمال وخمسة لليمين. لو الـInstruction اليمين في IBR مش هتحتاج تقرا نفس الـWord تاني، لكن ممكن تحتاج تقرا الـOperand."
          ]
        },
        {
          "title": "Bit patterns and address space",
          "lines": [
            "Each extra bit doubles the number of possible patterns.",
            "12 bits: 4,096 addresses (0 through 4,095).",
            "8 bits: 256 opcode patterns, not 256 implemented instructions.",
            "Byte addressing: one address selects one byte. Word addressing: one selects a word."
          ],
          "steps": [
            "فرّق بين عدد الـAddresses وعدد الـBytes. لو كل Address بيختار Word مش Byte، السعة بتعتمد على طول الـWord كمان. في Table 1.1 فيه 21 Instructions فعلًا."
          ]
        },
        {
          "title": "Compare performance on the same workload",
          "lines": [
            "Count the executed instructions. Multiply by average cycles per instruction.",
            "Divide total cycles by clock frequency in hertz to get CPU time in seconds.",
            "Compare measured elapsed times for the same task."
          ],
          "steps": [
            "عدد الـCycles في الثانية مش عدد الـInstructions. الـData Path الأوسع والـParallelism بيغيّروا كمية الشغل اللي بتخلص في Cycle واحدة."
          ]
        }
      ],
      miniTrace: {
        title: 'IAS trace · 0106405065 (hex), data addresses in decimal',
        headers: ['Phase', 'IR', 'MAR', 'IBR', 'AC'],
        rows: [['Left ready', '01', '100', '05065', '0'], ['Load 7', '01', '100', '05065', '7'],
          ['Right ready', '05', '101', '—', '7'], ['Add 5', '05', '101', '—', '12']]
      },
      traps: slides([3, 6, 8, 16, 19, 20, 31, 33, 37, 38, 44, 45, 51, 52, 56]).map(slide => ({
        title: slide.notebook.title, badge: `p. ${slide.nbPages[0]}`, points: [slide.pitfall], english: slide.notebook.lines[0].en
      })),
      examQA: sheet.map(q => ({source: `${q.source} · ${q.num}`, q: q.q,
        answer: q.modelAnswerEn.join('\n'), whyPoints: [q.whyPoints[0]]})),
      quick: [
        ["Visible or internal?", "Architecture: what software sees. Organization: how hardware implements it."],
        ["Components or jobs?", "Structure: relations. Function: operation. Process, store, move, control."],
        ["Computer → CPU", "CPU, memory, I/O, interconnection → CU, ALU, registers, internal interconnection."],
        ["Stored program", "Instructions and data share read-write main memory."],
        ["IAS · left then right", "40 bits: two instructions of 20 bits. Each: 8-bit opcode and 12-bit address."],
        ["PC / MAR / MBR", "Next fetch address / current memory address / transferred word."],
        ["IR / IBR / AC / MQ", "Current opcode / buffered right instruction / accumulator / multiplier–quotient."],
        ["Evolution", "Tubes → transistors → ICs → LSI → VLSI → ULSI. Moore: transistor count per chip, not speed."],
        ["Intel", "4004: single-chip CPU. 8080: general-purpose. 8086: first x86. 8088: IBM PC."],
        ["Embedded / IoT", "Specific functions inside a product / smart devices connected to one another."],
        ["ARM", "RISC; low power, small area. A: apps. R: real time. M: microcontrollers."],
        ["Cloud", "Rapid on-demand access to pooled resources. Rent infrastructure, deploy code or use an app: IaaS, PaaS, SaaS."]
      ],
      glossary: [
        ["Application processor", 48, "Runs complex operating systems and many applications.", "بيشغّل كذا Application ويدعم OS كامل."],
        ["Arithmetic and logic unit (ALU)", 9, "Performs arithmetic and Boolean operations.", "هي اللي بتحسب وبتقارن، مش اللي بتنسّق الخطوات."],
        ["ARM", 51, "A RISC-based architecture common in embedded devices.", "عيلة مبنية على RISC. بتستهلك طاقة قليلة ومساحتها صغيرة."],
        ["Central processing unit (CPU)", 8, "Interprets and executes instructions and controls the computer.", "بيجيب الـInstructions وبينفّذها وبينظّم شغل الكمبيوتر."],
        ["Chip", 29, "A small piece of semiconductor containing electronic circuits.", "قطعة Semiconductor عليها دوائر إلكترونية."],
        ["Cloud computing", 54, "Rapid, on-demand network access to a shared pool of resources.", "بتطلب موارد مشتركة عن طريق الشبكة وتحرّرها وقت ما تخلص."],
        ["Cloud networking", 55, "Connections and management that enable cloud access.", "بتوصّلك للـCloud وبتنظّم الاتصال بيها."],
        ["Cloud storage", 55, "Remote, scalable storage provided as a service.", "مساحة بتخزّن فيها الـData وبتكبّرها حسب احتياجك."],
        ["Computer architecture", 3, "Programmer-visible attributes affecting logical program execution.", "الحاجات اللي الـProgrammer بيشوفها وبيعتمد عليها."],
        ["Computer organization", 3, "Operational units and interconnections implementing an architecture.", "الوحدات وتوصيلاتها اللي بتنفّذ الـArchitecture."],
        ["Control unit", 9, "Directs the sequence and timing of processor operations.", "بتحدّد الخطوات وإمتى تتنفّذ."],
        ["Core", 10, "One processing unit on a processor chip.", "جزء جوّه الـProcessor Chip بيقدر ينفّذ Instructions."],
        ["Dedicated processor", 48, "A processor assigned one or a few particular tasks.", "شغله متخصّص في مهمة أو عدد قليل من المهام."],
        ["Deeply embedded system", 50, "A highly constrained single-purpose controller with little user interaction.", "شغله محدود جدًا، والوقت والطاقة والـMemory على القد."],
        ["Embedded system", 45, "Hardware and software integrated into a larger product for specific functions.", "Hardware وSoftware في منتج أكبر عشان يعملوا شغل محدّد."],
        ["Gate", 27, "An electronic circuit implementing a Boolean function.", "بتطلع نتيجة منطقية على أساس اللي دخلها."],
        ["Infrastructure as a Service (IaaS)", 56, "Rent computing, networking and storage resources.", "بتأجّر موارد أساسية وتشغّل عليها الـSoftware بتاعك."],
        ["Input–output (I/O)", 8, "Moves data between the computer and the external environment.", "بينقل الـData من الكمبيوتر لبرّه أو العكس."],
        ["Instruction set architecture (ISA)", 3, "The machine-level interface visible to software, including instructions and their effects.", "بتحدّد الـInstructions المتاحة وشكلها وتأثير تنفيذها."],
        ["Integrated circuit (IC)", 26, "Multiple interconnected components fabricated on a single chip.", "عناصر ووصلات متصنّعة مع بعض على Chip واحدة."],
        ["Intel x86", 42, "A CISC family originating with the 8086.", "عيلة مبنية على CISC، بدأت بالـ8086."],
        ["Internet of Things (IoT)", 47, "The networked interconnection of smart devices, sensors and actuators.", "أجهزة ذكية بتتواصل مع بعض، منها Sensors وActuators."],
        ["Main memory", 8, "Stores instructions and data in current use.", "بيكون فيها الـProgram والـData اللي شغّال عليهم."],
        ["Memory cell", 27, "A storage element that retains one bit.", "بتحتفظ بـBit واحدة، يا صفر يا واحد."],
        ["Memory management unit (MMU)", 52, "Translates virtual addresses into physical addresses.", "بتترجم الـVirtual Address لـPhysical Address."],
        ["Memory protection unit (MPU)", 52, "Restricts access to defined memory regions.", "بتحدّد مين يقدر يوصل لكل منطقة في الـMemory."],
        ["Microcontroller", 49, "Processor, memory and I/O integrated on one chip.", "بيجمع CPU وMemory وI/O على Chip واحدة."],
        ["Microelectronics", 26, "The fabrication of very small electronic components and circuits.", "إزاي بنصنّع دواير وعناصر إلكترونية صغيرة جدًا."],
        ["Microprocessor", 37, "A CPU implemented on one integrated circuit.", "الـCPU كله على Chip واحدة."],
        ["Motherboard", 12, "The main circuit board connecting processor, memory and other components.", "دي اللوحة اللي شايلة الـProcessor والـMemory وباقي الأجزاء."],
        ["Multicore", 10, "A design using more than one processing core.", "التصميم بيستخدم كذا Core."],
        ["Multicore processor", 10, "A processor chip integrating two or more cores.", "الـProcessor Chip الواحدة فيها أكتر من Core."],
        ["Original equipment manufacturer (OEM)", 34, "In this example, a company incorporating a purchased computer in a product it sells.", "شركة بتدمج جهاز اشترته في منتج بتبيعه."],
        ["Platform as a Service (PaaS)", 56, "A managed environment for deploying customer applications.", "إنت بترفع الـApplication على Platform جاهزة."],
        ["Printed circuit board (PCB)", 12, "A board with conductive tracks that connect electronic components.", "فيها مسارات بتوصّل الأجزاء الإلكترونية ببعض."],
        ["Processor", 10, "The physical processing chip in the chapter’s multicore terminology.", "في سياق الـMulticore المقصود الـChip اللي عليها الـCores."],
        ["Registers", 9, "Small, fast storage locations inside the processor.", "أماكن تخزين صغيرة وسريعة جوّه الـCPU."],
        ["Semiconductor", 26, "A material whose electrical conductivity can be controlled.", "مادة زي السيليكون بنقدر نتحكّم في توصيلها للكهربا."],
        ["Semiconductor memory", 36, "Memory made from integrated semiconductor circuits.", "بتستخدم Semiconductor Chips بدل الحلقات المغناطيسية."],
        ["Software as a Service (SaaS)", 56, "A ready-to-use application operated by the provider.", "بتستخدم الـApplication نفسه جاهز."],
        ["System bus", 34, "A shared path carrying data, address and control signals.", "مسار مشترك للـAddresses والـData والـControl Signals."],
        ["System interconnection", 8, "The mechanism linking the CPU, memory and I/O.", "اللي بيوصّل الـCPU والـMain Memory والـI/O. الـBus طريقة لتنفيذه."],
        ["Vacuum tubes", 16, "Electronic switching devices used in first-generation computers.", "كانوا بيستخدموها في أول جيل قبل انتشار الـTransistors."]
      ]
    }
  };
})();
