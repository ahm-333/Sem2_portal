/* Selected in-scope public MCQs, credited to Tarek Negm's practice resource, not the professor's official sheets. */
(function () {
  'use strict';
  const items = {
  "1": [
    {
      "id": "ext-tn-ch1-16",
      "num": "ch1-16",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Inside the CPU, registers are generally used for ........",
      "options": [
        "timing",
        "execution",
        "storage",
        "display"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "1",
      "topicId": "inside",
      "slide": 7,
      "origin": "Chapter 1 · 1.2 · Computer and CPU Components",
      "whyPoints": [
        "حدّد مستوى السؤال: مكوّنات الكمبيوتر غير مكوّنات المعالج من جوّه.",
        "Correct choice: storage. Registers are the temporary storage inside the CPU."
      ]
    },
    {
      "id": "ext-tn-ch3-98",
      "num": "ch3-98",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The CPU consists of",
      "options": [
        "main memory and the I/O module",
        "the control unit and the system bus",
        "the control unit and the ALU",
        "the ALU and main memory"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "1",
      "topicId": "inside",
      "slide": 7,
      "origin": "Chapter 1 · 1.2 · Computer and CPU Components",
      "whyPoints": [
        "حدّد مستوى السؤال: مكوّنات الكمبيوتر غير مكوّنات المعالج من جوّه.",
        "Correct choice: the control unit and the ALU. the control unit and the ALU"
      ]
    }
  ],
  "20": [
    {
      "id": "ext-tn-ch1-27",
      "num": "ch1-27",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Serves as the global synchronization signal the entire digital system",
      "options": [
        "clock",
        "buffers",
        "S-R",
        "data"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "7",
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals",
      "whyPoints": [
        "الـClock يضبط التوقيت والـCU تفك العملية وتفعّل مسارات التنفيذ.",
        "Correct choice: clock. The clock is the global synchronization signal: every change happens at an instant it defines."
      ]
    },
    {
      "id": "ext-tn-ch1-39",
      "num": "ch1-39",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A control signal that is used to synchronize operations.",
      "options": [
        "clock",
        "bus grant",
        "transfer ack",
        "reset"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "7",
      "topicId": "control-signals",
      "slide": 2,
      "origin": "Chapter 20 · 20.2 · Sequencing and Control Signals",
      "whyPoints": [
        "الـClock يضبط التوقيت والـCU تفك العملية وتفعّل مسارات التنفيذ.",
        "Correct choice: clock. The clock is the control signal that synchronizes operations."
      ]
    }
  ],
  "14": [
    {
      "id": "ext-tn-ch1-97",
      "num": "ch1-97",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A clock signal has a period of 20 ns. Its frequency is",
      "options": [
        "50 MHz",
        "5 MHz",
        "500 MHz",
        "20 MHz"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "6",
      "topicId": "pipeline-workshop",
      "slide": 5,
      "origin": "Chapter 14 · 14.4 · Worked Pipeline Speedup",
      "whyPoints": [
        "الفترة والتردد مقلوبان. راجع التحويل بين MHz وns قبل التعويض.",
        "Correct choice: 50 MHz. f = 1/T = 1/(20 × 10 -9 ) = 50 MHz."
      ]
    },
    {
      "id": "ext-tn-ch1-100",
      "num": "ch1-100",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A digital system runs at 4 MHz. One clock cycle lasts",
      "options": [
        "250 ns",
        "400 ns",
        "4 ns",
        "25 ns"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "6",
      "topicId": "pipeline-workshop",
      "slide": 5,
      "origin": "Chapter 14 · 14.4 · Worked Pipeline Speedup",
      "whyPoints": [
        "الفترة والتردد مقلوبان. راجع التحويل بين MHz وns قبل التعويض.",
        "Correct choice: 250 ns. T = 1/(4 × 10 6 ) = 250 ns."
      ]
    }
  ],
  "3": [
    {
      "id": "ext-tn-ch3-2",
      "num": "ch3-2",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which one of the following operations is considered as internal processor operation",
      "options": [
        "instruction decoding",
        "operand store",
        "instruction fetch",
        "operand fetch"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "states",
      "slide": 13,
      "origin": "Chapter 3 · 3.2 · Instruction Cycle States",
      "whyPoints": [
        "في شكل 3.6 ميّز الخطوة الداخلية عن نقل الـData، وميّز حساب عنوان الـOperand عن جلبه.",
        "Correct choice: instruction decoding. Decoding is done inside the processor; fetch and store use the external memory bus."
      ]
    },
    {
      "id": "ext-tn-ch3-11",
      "num": "ch3-11",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "If the op-code of the instruction format is 4-bits wide, then the number of different instructions is",
      "options": [
        "32",
        "4",
        "64",
        "16"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: 16. A 4-bit opcode allows 2^4 = 16 different instructions."
      ]
    },
    {
      "id": "ext-tn-ch3-28",
      "num": "ch3-28",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Interrupts are provided primarily as a way to improve",
      "options": [
        "memory size",
        "processor size",
        "memory speed",
        "processing efficiency"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: processing efficiency. Interrupts let the processor stop waiting on slow devices, so processing efficiency goes up."
      ]
    },
    {
      "id": "ext-tn-ch3-29",
      "num": "ch3-29",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "ISR stands for",
      "options": [
        "I/O System Register",
        "Instruction Source Routine",
        "IR System Register",
        "Interrupt Service Routine"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: Interrupt Service Routine. ISR is the Interrupt Service Routine: the code that runs to service an interrupt."
      ]
    },
    {
      "id": "ext-tn-ch3-47",
      "num": "ch3-47",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Interrupt handler is a/an",
      "options": [
        "instruction",
        "memory word",
        "control signal",
        "program"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: program. An interrupt handler is a program that runs when the interrupt is accepted."
      ]
    },
    {
      "id": "ext-tn-ch3-49",
      "num": "ch3-49",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A system that accepts data and control signals to produce results",
      "options": [
        "special purpose",
        "Register",
        "hardwired",
        "general purpose system"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "components",
      "slide": 1,
      "origin": "Chapter 3 · 3.1 · Computer Components and Stored Programs",
      "whyPoints": [
        "فسّر كلمة الذاكرة حسب استخدامها. البرنامج المتخزّن يغير الأكواد مش التوصيلات.",
        "Correct choice: general purpose system. General-purpose hardware accepts data and control signals and produces results, instead of being wired for one task."
      ]
    },
    {
      "id": "ext-tn-ch3-58",
      "num": "ch3-58",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the instruction cycle, the processor checks for pending interrupts",
      "options": [
        "during the fetch state",
        "between the execute state and the next fetch",
        "before the instruction is decoded",
        "only inside the execute state"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: between the execute state and the next fetch. Interrupts are tested at the end of the instruction cycle, after execute and before the next fetch."
      ]
    },
    {
      "id": "ext-tn-ch3-65",
      "num": "ch3-65",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The classes of interrupt are",
      "options": [
        "program, timer, I/O and hardware failure",
        "program, cache, DMA and bus",
        "fetch, decode, execute and store",
        "maskable, vectored, nested and polled"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: program, timer, I/O and hardware failure. The lecture lists four classes: program interrupt, timer interrupt, I/O interrupt and hardware failure."
      ]
    },
    {
      "id": "ext-tn-ch3-67",
      "num": "ch3-67",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "\"Saving the context\" means saving",
      "options": [
        "only the accumulator",
        "the interrupt handler code",
        "the whole main memory",
        "the PC and other data about the current activity"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: the PC and other data about the current activity. the PC and other data about the current activity"
      ]
    },
    {
      "id": "ext-tn-ch3-69",
      "num": "ch3-69",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A hypothetical machine has 16-bit instructions with a 4-bit op code. How many memory words can it address directly?",
      "options": [
        "1024",
        "65,536",
        "16",
        "4096"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: 4096. 12 address bits: 2^12 = 4K."
      ]
    },
    {
      "id": "ext-tn-ch3-70",
      "num": "ch3-70",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A jump instruction belongs to which category of execute action?",
      "options": [
        "Control",
        "Data processing",
        "Processor-memory",
        "Processor-I/O"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: Control. Control"
      ]
    },
    {
      "id": "ext-tn-ch3-71",
      "num": "ch3-71",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A machine has 24-bit instructions with an 8-bit op code. The number of different op codes and the directly addressable words are",
      "options": [
        "256 and 64K",
        "64K and 256",
        "256 and 16K",
        "8 and 16"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: 256 and 64K. 2^8 = 256 and 2^16 = 65,536."
      ]
    },
    {
      "id": "ext-tn-ch3-73",
      "num": "ch3-73",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A power failure causes which class of interrupt?",
      "options": [
        "Timer",
        "Hardware failure",
        "Program",
        "I/O"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: Hardware failure. Hardware failure"
      ]
    },
    {
      "id": "ext-tn-ch3-74",
      "num": "ch3-74",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A program has segments 1 = 200, 2 = 500, 3 = 400 µs, with one WRITE after segment 1 and one after segment 2. Each WRITE needs 40 µs preparation, 300 µs I/O and 60 µs completion. The total time without interrupts is",
      "options": [
        "1300 µs",
        "1900 µs",
        "1500 µs",
        "1100 µs"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 1900 µs. 200 + 500 + 400 + 2 × (40 + 300 + 60) = 1900."
      ],
      "context": "Ignore unstated overheads; both writes must finish."
    },
    {
      "id": "ext-tn-ch3-75",
      "num": "ch3-75",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A program of 5 one-word instructions without jumps starts at address 2FE (hex). After the last instruction, PC is",
      "options": [
        "2FF",
        "302",
        "303",
        "304"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: 303. 2FE + 5 = 303 hex."
      ]
    },
    {
      "id": "ext-tn-ch3-76",
      "num": "ch3-76",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "An interrupt cycle is added to the instruction cycle after",
      "options": [
        "the fetch cycle",
        "the execute cycle",
        "the decode state",
        "the halt state"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: the execute cycle. the execute cycle"
      ]
    },
    {
      "id": "ext-tn-ch3-77",
      "num": "ch3-77",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "An operating system that switches between programs every 10 ms depends on which class of interrupt?",
      "options": [
        "I/O",
        "Program",
        "Timer",
        "Hardware failure"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: Timer. Timer"
      ]
    },
    {
      "id": "ext-tn-ch3-78",
      "num": "ch3-78",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Division by zero causes which class of interrupt?",
      "options": [
        "Timer",
        "Hardware failure",
        "I/O",
        "Program"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: Program. Program"
      ]
    },
    {
      "id": "ext-tn-ch3-81",
      "num": "ch3-81",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "For the same program (segments 200, 500, 400; preparation 40, I/O 300, completion 60 µs), the total time with interrupts is",
      "options": [
        "1600 µs",
        "1900 µs",
        "1300 µs",
        "1100 µs"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 1300 µs. Each I/O (300) fits inside the next segment, so no waiting: 1100 + 2 × (40 + 60) = 1300."
      ],
      "context": "Two WRITE requests follow segments 1 and 2. Both must complete. The I/O phase alone overlaps user computation."
    },
    {
      "id": "ext-tn-ch3-82",
      "num": "ch3-82",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "How many memory accesses does the slide program 1940, 5941, 2941 make in total (fetches and data)?",
      "options": [
        "5",
        "9",
        "3",
        "6"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 6. 3 instruction fetches + 2 operand reads + 1 write."
      ]
    },
    {
      "id": "ext-tn-ch3-83",
      "num": "ch3-83",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "If interrupts are disabled, after the execute cycle the processor",
      "options": [
        "goes directly to the next fetch cycle",
        "runs the interrupt handler",
        "clears the pending interrupt",
        "stops until interrupts are enabled"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: goes directly to the next fetch cycle. goes directly to the next fetch cycle"
      ]
    },
    {
      "id": "ext-tn-ch3-84",
      "num": "ch3-84",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In a hardwired system, a new function requires",
      "options": [
        "a new sequence of instruction codes",
        "only new input data",
        "rewiring the logic components",
        "a larger memory"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "components",
      "slide": 1,
      "origin": "Chapter 3 · 3.1 · Computer Components and Stored Programs",
      "whyPoints": [
        "فسّر كلمة الذاكرة حسب استخدامها. البرنامج المتخزّن يغير الأكواد مش التوصيلات.",
        "Correct choice: rewiring the logic components. rewiring the logic components"
      ]
    },
    {
      "id": "ext-tn-ch3-85",
      "num": "ch3-85",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In a software (general-purpose) system, the function performed is selected by",
      "options": [
        "control signals",
        "the size of memory",
        "the number of registers",
        "the word length"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "components",
      "slide": 1,
      "origin": "Chapter 3 · 3.1 · Computer Components and Stored Programs",
      "whyPoints": [
        "فسّر كلمة الذاكرة حسب استخدامها. البرنامج المتخزّن يغير الأكواد مش التوصيلات.",
        "Correct choice: control signals. control signals"
      ]
    },
    {
      "id": "ext-tn-ch3-87",
      "num": "ch3-87",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the same example (printer t = 10, communication t = 15, disk t = 20, 10 units each), the printer handler finishes at",
      "options": [
        "t = 40",
        "t = 20",
        "t = 30",
        "t = 35"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: t = 40. t = 40"
      ],
      "context": "Printer at 10 (priority 2), communications at 15 (5), disk at 20 (4). Ten service units each; higher priority preempts."
    },
    {
      "id": "ext-tn-ch3-88",
      "num": "ch3-88",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the same example, if interrupts are disabled during each handler (sequential method), the communication handler finishes at",
      "options": [
        "t = 25",
        "t = 20",
        "t = 40",
        "t = 30"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: t = 30. Printer 10–20, communication 20–30, disk 30–40."
      ],
      "context": "Printer at 10, communications at 15, disk at 20. Each ISR needs ten units. Complete handlers sequentially; serve equal pending requests by arrival."
    },
    {
      "id": "ext-tn-ch3-89",
      "num": "ch3-89",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the slide machine (0001 load, 0010 store, 0101 add), the instruction \"store AC in location 3A7\" is written in hexadecimal as",
      "options": [
        "13A7",
        "53A7",
        "23A7",
        "3A72"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 23A7. 23A7"
      ]
    },
    {
      "id": "ext-tn-ch3-90",
      "num": "ch3-90",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the slide machine (0001 load, 0010 store, 0101 add), the instruction 5941 means",
      "options": [
        "add 941 to AC as a number",
        "store AC in location 941",
        "add the contents of location 941 to AC",
        "load AC from location 594"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: add the contents of location 941 to AC. add the contents of location 941 to AC"
      ]
    },
    {
      "id": "ext-tn-ch3-91",
      "num": "ch3-91",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the state diagram, the arrow \"multiple operands\" goes between",
      "options": [
        "operand fetch and operand address calculation",
        "instruction fetch and decoding",
        "operand store and instruction fetch",
        "data operation and decoding"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "states",
      "slide": 13,
      "origin": "Chapter 3 · 3.2 · Instruction Cycle States",
      "whyPoints": [
        "في شكل 3.6 ميّز الخطوة الداخلية عن نقل الـData، وميّز حساب عنوان الـOperand عن جلبه.",
        "Correct choice: operand fetch and operand address calculation. operand fetch and operand address calculation"
      ]
    },
    {
      "id": "ext-tn-ch3-92",
      "num": "ch3-92",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Interrupt Y with higher priority arrives while handler X is running. With the priority method",
      "options": [
        "X is suspended, Y runs, then X resumes",
        "X is cancelled",
        "Y waits until X finishes",
        "both run at the same time"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: X is suspended, Y runs, then X resumes. X is suspended, Y runs, then X resumes"
      ]
    },
    {
      "id": "ext-tn-ch3-93",
      "num": "ch3-93",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Interrupt Y with lower priority arrives while handler X is running. With the priority method",
      "options": [
        "X is suspended and Y runs",
        "the user program resumes first",
        "Y is lost",
        "Y waits until X finishes"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: Y waits until X finishes. Y waits until X finishes"
      ]
    },
    {
      "id": "ext-tn-ch3-94",
      "num": "ch3-94",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Normally, after each instruction fetch the processor",
      "options": [
        "loads the PC from the AC",
        "clears the PC",
        "increments the PC",
        "decrements the PC"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "cycle",
      "slide": 8,
      "origin": "Chapter 3 · 3.2 · Fetch and Execute",
      "whyPoints": [
        "الـOpcode يختار العملية؛ أثناء الـFetch الأمر يدخل IR والـPC يتقدّم حسب طول الأمر ووحدة العنونة.",
        "Correct choice: increments the PC. increments the PC"
      ]
    },
    {
      "id": "ext-tn-ch3-95",
      "num": "ch3-95",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "PC = 300 and M[300] = 1940. Just after the fetch cycle, PC and IR contain",
      "options": [
        "301 and 940",
        "940 and 1940",
        "301 and 1940",
        "300 and 1940"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 301 and 1940. 301 and 1940"
      ]
    },
    {
      "id": "ext-tn-ch3-96",
      "num": "ch3-96",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Printer (priority 2) interrupts at t = 10, communication (5) at t = 15, disk (4) at t = 20. Each handler takes 10. The disk handler starts at",
      "options": [
        "t = 20",
        "t = 30",
        "t = 25",
        "t = 35"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: t = 25. Communication runs from 15 to 25; disk (4) then beats the printer (2)."
      ]
    },
    {
      "id": "ext-tn-ch3-100",
      "num": "ch3-100",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The main drawback of disabling interrupts during a handler is that it",
      "options": [
        "ignores priority and time-critical needs",
        "makes the handler longer",
        "needs three buses",
        "loses the PC of the user program"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: ignores priority and time-critical needs. ignores priority and time-critical needs"
      ]
    },
    {
      "id": "ext-tn-ch3-101",
      "num": "ch3-101",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The PDP-11 instruction ADD B,A stores its result in",
      "options": [
        "memory location B",
        "the MAR",
        "the accumulator only",
        "memory location A"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "states",
      "slide": 13,
      "origin": "Chapter 3 · 3.2 · Instruction Cycle States",
      "whyPoints": [
        "في شكل 3.6 ميّز الخطوة الداخلية عن نقل الـData، وميّز حساب عنوان الـOperand عن جلبه.",
        "Correct choice: memory location A. memory location A"
      ]
    },
    {
      "id": "ext-tn-ch3-102",
      "num": "ch3-102",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The same program again, but each I/O now takes 600 µs (segments 200, 500, 400; preparation 40, completion 60). The time with interrupts is",
      "options": [
        "1600 µs",
        "1900 µs",
        "2500 µs",
        "1300 µs"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 1600 µs. 200 + 40 + 600 + 60 + 40 + 600 + 60 = 1600: the CPU still waits 100 and 200 µs."
      ],
      "context": "Two WRITE requests follow segments 1 and 2. Wait for completion of both requests. Only the device phase overlaps useful CPU work."
    },
    {
      "id": "ext-tn-ch3-103",
      "num": "ch3-103",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The simplest way to deal with multiple interrupts is",
      "options": [
        "to restart the user program",
        "to disable interrupts while one is processed",
        "to ignore the second interrupt for ever",
        "to use a second processor"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: to disable interrupts while one is processed. to disable interrupts while one is processed"
      ]
    },
    {
      "id": "ext-tn-ch3-105",
      "num": "ch3-105",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Three handlers of 10 units each interrupt a user program that needs 50 units. With either method the last work finishes at",
      "options": [
        "t = 60",
        "t = 80",
        "t = 50",
        "t = 30"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "priority",
      "slide": 20,
      "origin": "Chapter 3 · 3.2 · Sequential and Nested Interrupts",
      "whyPoints": [
        "قارن أولوية اللي وصل باللي شغّال فعلاً. لو طلب وقف ثم رجع، يكمل الوقت المتبقي فقط.",
        "Correct choice: t = 80. 50 + 3 × 10. The method changes the order, not the total."
      ],
      "context": "Ignore switching overhead. All three ISRs run before the user program finishes."
    },
    {
      "id": "ext-tn-ch3-106",
      "num": "ch3-106",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "What is the cost (overhead) of using interrupts?",
      "options": [
        "a longer instruction word",
        "extra instructions executed in the interrupt handler",
        "a slower clock",
        "a smaller memory"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: extra instructions executed in the interrupt handler. extra instructions executed in the interrupt handler"
      ]
    },
    {
      "id": "ext-tn-ch3-107",
      "num": "ch3-107",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "When an interrupt is accepted, the PC is loaded with",
      "options": [
        "zero",
        "the number of the I/O device",
        "the address of the interrupted instruction",
        "the start address of the interrupt handler"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: the start address of the interrupt handler. the start address of the interrupt handler"
      ]
    },
    {
      "id": "ext-tn-ch3-108",
      "num": "ch3-108",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which bus carries the Read and Write signals?",
      "options": [
        "Address bus",
        "Control bus",
        "Power lines",
        "Data bus"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "bus",
      "slide": 25,
      "origin": "Chapter 3 · 3.4 · Bus Interconnection and Control Lines",
      "whyPoints": [
        "Address يحدد المكان، Data تحمل القيمة، وControl يحدد الأمر والتوقيت.",
        "Correct choice: Control bus. Control bus"
      ]
    },
    {
      "id": "ext-tn-ch3-110",
      "num": "ch3-110",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which state of the instruction cycle comes right after instruction fetch?",
      "options": [
        "Operand store",
        "Operand fetch",
        "Data operation",
        "Instruction operation decoding"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "states",
      "slide": 13,
      "origin": "Chapter 3 · 3.2 · Instruction Cycle States",
      "whyPoints": [
        "في شكل 3.6 ميّز الخطوة الداخلية عن نقل الـData، وميّز حساب عنوان الـOperand عن جلبه.",
        "Correct choice: Instruction operation decoding. Instruction operation decoding"
      ]
    },
    {
      "id": "ext-tn-ch3-111",
      "num": "ch3-111",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "While 5941 is being executed in the slide machine, the MAR contains",
      "options": [
        "the sum in AC",
        "941",
        "the next instruction address",
        "5941"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 941. 941"
      ],
      "context": "Use the lecture machine: opcode 5 adds from the directly addressed memory word."
    },
    {
      "id": "ext-tn-ch3-112",
      "num": "ch3-112",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "With interrupts and a long I/O operation, the processor waits when",
      "options": [
        "the interrupt handler is running",
        "the first segment starts",
        "the PC is incremented",
        "it reaches the next WRITE before the previous I/O has finished"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "interrupts",
      "slide": 14,
      "origin": "Chapter 3 · 3.2 · Interrupts and the Interrupt Cycle",
      "whyPoints": [
        "المهم سبب الحدث، إمتى يتقبل، وإزاي نحفظ نقطة الرجوع. الـInterrupt مش هو نقل الـData.",
        "Correct choice: it reaches the next WRITE before the previous I/O has finished. it reaches the next WRITE before the previous I/O has finished"
      ]
    },
    {
      "id": "ext-tn-ch3-114",
      "num": "ch3-114",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "With op codes 0001 load and 0101 add: M[940] = 0007, M[941] = 000A. After 1940 then 5941, AC (hex) is",
      "options": [
        "0011",
        "0010",
        "0017",
        "0007"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 0011. 7 + A = 17 decimal = 11 hex."
      ]
    },
    {
      "id": "ext-tn-mid26-11",
      "num": "mid26-11",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "For the program in the table, what is the final value in AC?",
      "options": [
        "0008",
        "000D",
        "0005",
        "0010"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "2",
      "topicId": "problems",
      "slide": 11,
      "origin": "Chapter 3 · 3.2 · Worked Problems",
      "whyPoints": [
        "اقرأ بيانات السيناريو الخاص بالسؤال. لا تستعير الـPC أو أكواد العمليات من مثال تاني.",
        "Correct choice: 000D. PC = 501, so the first instruction runs at 501 (3801: add M[801] = 0003 to AC = 0005, giving 0008), then 502 (3802: add M[802] = 0005, giving 000D), then 503 (1803: store AC into M[803], AC unchanged). Final AC = 000D."
      ],
      "context": "Instructions are 16 bits long and the format gives 4 bits to the opcode. 0010: load from memory into AC; 0001: store AC into memory; 0011: add memory to AC, result in AC. Data and addresses are hexadecimal. Initial PC = 501 and AC = 0005. Memory: 500 = 2800, 501 = 3801, 502 = 3802, 503 = 1803, 800 = 0004, 801 = 0003, 802 = 0005, 803 = 0001."
    }
  ],
  "7": [
    {
      "id": "ext-tn-ch3-86",
      "num": "ch3-86",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In direct memory access (DMA), read and write commands to memory are issued by",
      "options": [
        "the I/O module",
        "the processor for each word",
        "the program counter",
        "the cache controller"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "5",
      "topicId": "io-dma",
      "slide": 5,
      "origin": "Chapter 7 · 7.5 · Direct Memory Access",
      "whyPoints": [
        "في DMA المتحكم بيدير نقل البلوك بعد إعداد الـCPU للعملية.",
        "Correct choice: the I/O module. the I/O module"
      ]
    },
    {
      "id": "ext-tn-ch3-97",
      "num": "ch3-97",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The buffers inside an I/O module are used to",
      "options": [
        "decode instructions",
        "hold the PC during an interrupt",
        "store the program permanently",
        "hold data temporarily until it can be sent on"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "5",
      "topicId": "io-modules",
      "slide": 2,
      "origin": "Chapter 7 · 7.2 · I/O Module Functions",
      "whyPoints": [
        "الـBuffer يمسك البيانات لفترة عشان يتعامل مع فرق السرعة بين الطرفين.",
        "Correct choice: hold data temporarily until it can be sent on. hold data temporarily until it can be sent on"
      ]
    }
  ],
  "4": [
    {
      "id": "ext-tn-ch4-3",
      "num": "ch4-3",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The method of access used with tape is .... access",
      "options": [
        "associative",
        "sequential",
        "direct",
        "random"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: sequential. Tape is read in order, so its method of access is sequential."
      ]
    },
    {
      "id": "ext-tn-ch4-6",
      "num": "ch4-6",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Using different caches for instruction and data is known as .................",
      "options": [
        "unified cache",
        "disk cache",
        "split cache",
        "no cache"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: split cache. Separate instruction and data caches are called a split cache."
      ]
    },
    {
      "id": "ext-tn-ch4-8",
      "num": "ch4-8",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "large caches tend to be slightly slower than small ones—even when built with the same integrated circuit technology and put in the same place on chip and circuit board.",
      "options": [
        "False",
        "True"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "tf",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: True. A larger cache has longer access paths, so it is slightly slower even in the same technology."
      ]
    },
    {
      "id": "ext-tn-ch4-11",
      "num": "ch4-11",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Using .............. mapping for cache, each block from the main memory is mapped into only one line in cache.",
      "options": [
        "set-associative",
        "random",
        "associative",
        "direct"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: direct. In direct mapping each main memory block maps to exactly one cache line."
      ]
    },
    {
      "id": "ext-tn-ch4-12",
      "num": "ch4-12",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "______ is the time between presenting the address and getting the valid data",
      "options": [
        "Memory Cycle time",
        "Transfer Rate",
        "Access time",
        "Lifetime"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Access time. Access time is the delay from presenting the address to getting valid data."
      ]
    },
    {
      "id": "ext-tn-ch4-16",
      "num": "ch4-16",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "As one goes down the hierarchy, cost per bit _____",
      "options": [
        "increases",
        "decreases",
        "no-change",
        "zero"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: decreases. Lower levels are cheaper per bit, which is why they are bigger and slower."
      ]
    },
    {
      "id": "ext-tn-ch4-17",
      "num": "ch4-17",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Computer component which is fastest is ............",
      "options": [
        "RAM",
        "cache",
        "register",
        "hard disk"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: register. Registers are the fastest storage in the hierarchy."
      ]
    },
    {
      "id": "ext-tn-ch4-20",
      "num": "ch4-20",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In the memory hierarchy, as the speed of operation increases the memory size also increases.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "tf",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: False. Faster memory is smaller: speed and size move in opposite directions down the hierarchy."
      ]
    },
    {
      "id": "ext-tn-ch4-21",
      "num": "ch4-21",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Main memory of computer is________",
      "options": [
        "Internal",
        "External",
        "(a) and (b) both",
        "Auxiliary"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Internal. Main memory is internal memory; disk and tape are the external, auxiliary levels."
      ]
    },
    {
      "id": "ext-tn-ch4-23",
      "num": "ch4-23",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Memory unit accessed by content is called",
      "options": [
        "Read only memory",
        "Programmable Memory",
        "Virtual Memory",
        "Associative Memory"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Associative Memory. An associative memory is searched by its content rather than by address."
      ]
    },
    {
      "id": "ext-tn-ch4-26",
      "num": "ch4-26",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "When information is stored into the memory, it is known as",
      "options": [
        "Read operation",
        "Write operation",
        "Polling",
        "Data mining"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Write operation. Storing information into memory is a write operation."
      ]
    },
    {
      "id": "ext-tn-ch4-29",
      "num": "ch4-29",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The faster, costlier and relatively small form of storage managed by computer system hardware is:",
      "options": [
        "Main Memory",
        "Flash Memory",
        "Cache",
        "Disk"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: Cache. Cache is the small, fast, expensive storage managed by the hardware between the CPU and main memory."
      ]
    },
    {
      "id": "ext-tn-ch4-33",
      "num": "ch4-33",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Each line in cache memory includes a tag that identifies which particular block is currently being stored.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "tf",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: True. Each cache line carries a tag naming the main memory block it holds."
      ]
    },
    {
      "id": "ext-tn-ch4-36",
      "num": "ch4-36",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Used by memory controller to determine if a memory address is in the cache",
      "options": [
        "cache block",
        "tag bits",
        "dirty bit",
        "cache line"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: tag bits. The tag bits let the memory controller decide whether the address is in the cache."
      ]
    },
    {
      "id": "ext-tn-ch4-37",
      "num": "ch4-37",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A memory with a size of 1-Kbytes; has ...... address bits",
      "options": [
        "8000",
        "1000",
        "10",
        "8"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: 10. 1 Kbyte = 1024 bytes = 2^10, so the memory needs 10 address bits."
      ]
    },
    {
      "id": "ext-tn-ch4-38",
      "num": "ch4-38",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "If the address bus has 3-bits, this means that",
      "options": [
        "memory has 8-words",
        "memory word length is 8-bits",
        "memory has 3 words",
        "memory word length is 3-bits"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: memory has 8-words. A 3-bit address bus addresses 2^3 = 8 words."
      ]
    },
    {
      "id": "ext-tn-ch4-39",
      "num": "ch4-39",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In ---- Access, Each memory location has a unique/physically wired-in addressing mechanism",
      "options": [
        "Random",
        "Direct",
        "Associative",
        "Sequential"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Random. Random access gives every location its own physically wired-in address."
      ]
    },
    {
      "id": "ext-tn-ch4-40",
      "num": "ch4-40",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In direct access, the time to reach a record depends on",
      "options": [
        "the distance from the current position only",
        "the address of the record and the last access point",
        "the block size only",
        "nothing, it is constant"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: the address of the record and the last access point. Direct access reads to a general vicinity then searches, so the time depends on the record address and where the previous access ended; sequential access depends only on distance."
      ]
    },
    {
      "id": "ext-tn-ch4-45",
      "num": "ch4-45",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The tape is an example of ................... memory",
      "options": [
        "volatile",
        "non-volatile",
        "ROM",
        "Flash"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: non-volatile. Tape keeps its data without power, so it is non-volatile."
      ]
    },
    {
      "id": "ext-tn-ch4-46",
      "num": "ch4-46",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "------ memory benefits from the property of \"Locality of references\"",
      "options": [
        "Cache",
        "Indirect",
        "Register's",
        "Virtual"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: Cache. Cache works because of locality of reference."
      ]
    },
    {
      "id": "ext-tn-ch4-47",
      "num": "ch4-47",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "If the cache memory is located before the MMU, it is called ------- cache",
      "options": [
        "physical",
        "level 2",
        "logical",
        "associative"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: logical. A cache placed before the MMU works on logical addresses, so it is a logical cache."
      ]
    },
    {
      "id": "ext-tn-ch4-49",
      "num": "ch4-49",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Locality of Reference is a characteristic of almost all computer's ------------",
      "options": [
        "programs",
        "memories",
        "interrupts",
        "CPUs"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: programs. Locality of reference is a characteristic of almost all programs."
      ]
    },
    {
      "id": "ext-tn-ch4-52",
      "num": "ch4-52",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "When the read address is not found in the cache, it is fetched from main memory.",
      "options": [
        "False",
        "True"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "tf",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: True. A read that misses the cache is fetched from main memory, so the statement is true."
      ]
    },
    {
      "id": "ext-tn-ch4-55",
      "num": "ch4-55",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The main disadvantage of direct mapping is that",
      "options": [
        "it must compare the tag against every line",
        "blocks that map to the same line keep replacing each other",
        "it needs the most hardware of all mappings",
        "it cannot use a word offset"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: blocks that map to the same line keep replacing each other. Direct mapping gives each block exactly one line, so two blocks that share a line evict each other and cause conflict misses."
      ]
    },
    {
      "id": "ext-tn-ch4-56",
      "num": "ch4-56",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The simplest mapping function in cache memory",
      "options": [
        "random",
        "direct",
        "associative",
        "set-associative"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: direct. Direct mapping needs only one tag comparison, so it is the simplest function."
      ]
    },
    {
      "id": "ext-tn-ch4-57",
      "num": "ch4-57",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Using ....... mapping, each block from the main memory can be moved into any line in cache.",
      "options": [
        "associative",
        "set-associative",
        "random",
        "direct"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: associative. In associative mapping a block can be placed in any cache line."
      ]
    },
    {
      "id": "ext-tn-ch4-58",
      "num": "ch4-58",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Using ..........., that block in the set that has been in the cache longest with no reference to it is replaced.",
      "options": [
        "first-in first-out (FIFO)",
        "least recently used (LRU)",
        "least frequently used (LFU)",
        "random"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: least recently used (LRU). LRU replaces the block that has been in the cache longest without being referenced."
      ]
    },
    {
      "id": "ext-tn-ch4-60",
      "num": "ch4-60",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A 2-way set-associative cache has 64 lines. Block 100 goes to set",
      "options": [
        "36",
        "4",
        "0",
        "50"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 4. Sets = 64 / 2 = 32, and 100 mod 32 = 4."
      ]
    },
    {
      "id": "ext-tn-ch4-61",
      "num": "ch4-61",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A cache of 2 Kbytes uses 32-byte blocks. The number of lines is",
      "options": [
        "128",
        "32",
        "64",
        "16"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 64. 2048 / 32."
      ]
    },
    {
      "id": "ext-tn-ch4-62",
      "num": "ch4-62",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A direct-mapped cache has 4 lines and 4 words per block. Word address 30 = 11110 belongs to",
      "options": [
        "line 3, tag 0, word 2",
        "line 3, tag 1, word 2",
        "line 2, tag 1, word 3",
        "line 1, tag 3, word 2"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: line 3, tag 1, word 2. Tag 1, line 11, word 10. Block 7 mod 4 = 3."
      ]
    },
    {
      "id": "ext-tn-ch4-64",
      "num": "ch4-64",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A main memory of 64 Kbytes is divided into 16-byte blocks. The number of blocks is",
      "options": [
        "1024",
        "2048",
        "65,536",
        "4096"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 4096. 65,536 / 16."
      ]
    },
    {
      "id": "ext-tn-ch4-65",
      "num": "ch4-65",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A non-random-access memory has TA = 10 ms and R = 1,000,000 bits/s. The average time to read 5000 bits is",
      "options": [
        "60 ms",
        "5 ms",
        "10.005 ms",
        "15 ms"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: 15 ms. Tavg = Tn + n/R = 10 + 5 ms."
      ]
    },
    {
      "id": "ext-tn-ch4-66",
      "num": "ch4-66",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A physical cache is placed",
      "options": [
        "after main memory",
        "between the processor and the MMU",
        "between the MMU and main memory",
        "inside the disk controller"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: between the MMU and main memory. between the MMU and main memory"
      ]
    },
    {
      "id": "ext-tn-ch4-67",
      "num": "ch4-67",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A random-access memory has a cycle time of 50 ns. Its transfer rate is",
      "options": [
        "20 million words per second",
        "2 million words per second",
        "200 million words per second",
        "50 million words per second"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: 20 million words per second. 1 / (50 x 10^-9) = 20 x 10^6, so 20 million words per second."
      ],
      "context": "One completed word transfer per memory cycle."
    },
    {
      "id": "ext-tn-ch4-68",
      "num": "ch4-68",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A two-level memory has T1 = 10 ns, T2 = 100 ns and H = 0.9. The average access time is",
      "options": [
        "110 ns",
        "100 ns",
        "19 ns",
        "20 ns"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: 20 ns. 0.9 × 10 + 0.1 × (10 + 100) = 9 + 11 = 20."
      ],
      "context": "T2 is the additional lower-level time, not total miss time."
    },
    {
      "id": "ext-tn-ch4-69",
      "num": "ch4-69",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "A word in the cache is written 10 times and then its line is replaced. With write back, the number of memory writes is",
      "options": [
        "1",
        "11",
        "10",
        "0"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: 1. Only once, when the dirty line is replaced."
      ],
      "context": "The line is resident; count main-memory data writes, with no earlier eviction."
    },
    {
      "id": "ext-tn-ch4-72",
      "num": "ch4-72",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Going down the memory hierarchy, which quantity decreases?",
      "options": [
        "access time",
        "frequency of access by the CPU",
        "the number of stored bits",
        "capacity"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: frequency of access by the CPU. frequency of access by the CPU"
      ]
    },
    {
      "id": "ext-tn-ch4-73",
      "num": "ch4-73",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "How many tag comparators does a fully associative cache with 128 lines need?",
      "options": [
        "128",
        "1",
        "7",
        "2"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 128. 128"
      ],
      "context": "Assume fully parallel tag lookup."
    },
    {
      "id": "ext-tn-ch4-74",
      "num": "ch4-74",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "How many tag comparisons does one lookup need in a 4-way set-associative cache with 32 lines?",
      "options": [
        "8",
        "1",
        "32",
        "4"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 4. Only the 4 lines of the selected set."
      ],
      "context": "Count parallel candidate-tag comparisons on lookup."
    },
    {
      "id": "ext-tn-ch4-75",
      "num": "ch4-75",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "If the hit ratio is 0%, the average access time of a two-level memory is",
      "options": [
        "T1",
        "T2 − T1",
        "T2",
        "T1 + T2"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: T1 + T2. T1 + T2"
      ],
      "context": "Assume serial lookup: a miss costs T1 plus T2."
    },
    {
      "id": "ext-tn-ch4-76",
      "num": "ch4-76",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In a 2-way set-associative cache, LRU can be implemented with",
      "options": [
        "a round-robin pointer over all lines",
        "a second cache",
        "a counter on every word",
        "one USE bit per line"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: one USE bit per line. one USE bit per line"
      ]
    },
    {
      "id": "ext-tn-ch4-77",
      "num": "ch4-77",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In associative mapping the memory address is divided into",
      "options": [
        "tag, set and word",
        "tag, line and word",
        "tag and word",
        "line and word"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: tag and word. tag and word"
      ]
    },
    {
      "id": "ext-tn-ch4-78",
      "num": "ch4-78",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In direct mapping the memory address is divided into",
      "options": [
        "tag, set and word",
        "tag and word",
        "set and word",
        "tag, line and word"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: tag, line and word. tag, line and word"
      ]
    },
    {
      "id": "ext-tn-ch4-79",
      "num": "ch4-79",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In direct mapping with 128 lines, block 300 is placed in line",
      "options": [
        "108",
        "2",
        "44",
        "172"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 44. 300 mod 128 = 44."
      ]
    },
    {
      "id": "ext-tn-ch4-80",
      "num": "ch4-80",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In direct mapping with 8 lines, which blocks compete for line 3?",
      "options": [
        "3, 4, 5, 6",
        "3, 11, 19, 27",
        "3, 6, 9, 12",
        "8, 16, 24, 32"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 3, 11, 19, 27. Blocks with block mod 8 = 3."
      ]
    },
    {
      "id": "ext-tn-ch4-81",
      "num": "ch4-81",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In random access, the access time is",
      "options": [
        "proportional to the address",
        "dependent on the previous access",
        "constant for every location",
        "longer for the last word"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: constant for every location. constant for every location"
      ]
    },
    {
      "id": "ext-tn-ch4-82",
      "num": "ch4-82",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Magnetic tape belongs to",
      "options": [
        "cache levels",
        "outboard on-line storage",
        "off-line storage",
        "inboard memory"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: off-line storage. off-line storage"
      ]
    },
    {
      "id": "ext-tn-ch4-83",
      "num": "ch4-83",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Main memory 16 Kbytes, cache 1 Kbyte, block 16 bytes, 2-way set-associative mapping. The tag size is",
      "options": [
        "10 bits",
        "4 bits",
        "5 bits",
        "6 bits"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 5 bits. 64 lines = 32 sets, so set = 5 bits and tag = 14 − 5 − 4 = 5."
      ]
    },
    {
      "id": "ext-tn-ch4-84",
      "num": "ch4-84",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Main memory 16 Kbytes, cache 1 Kbyte, block 16 bytes, associative mapping. The tag size is",
      "options": [
        "14 bits",
        "10 bits",
        "6 bits",
        "4 bits"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 10 bits. 14 − 4 = 10."
      ]
    },
    {
      "id": "ext-tn-ch4-86",
      "num": "ch4-86",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Memory cycle time is",
      "options": [
        "the inverse of the access time",
        "the time to compare a tag",
        "the time to read one block from disk",
        "access time plus recovery time before the next access"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: access time plus recovery time before the next access. access time plus recovery time before the next access -9"
      ]
    },
    {
      "id": "ext-tn-ch4-87",
      "num": "ch4-87",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "One set has 2 lines and uses FIFO. The blocks A, B, A, C, A are read. The number of hits is",
      "options": [
        "3",
        "2",
        "1",
        "0"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: 1. C evicts A (oldest), so the last A misses."
      ],
      "context": "Start with one empty two-line set."
    },
    {
      "id": "ext-tn-ch4-89",
      "num": "ch4-89",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Out of 2000 memory references, 1900 were found in the cache. The hit ratio is",
      "options": [
        "5%",
        "95%",
        "19%",
        "90%"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: 95%. 1900 / 2000."
      ]
    },
    {
      "id": "ext-tn-ch4-90",
      "num": "ch4-90",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Repeated eviction of two blocks that share one line in direct mapping is called",
      "options": [
        "thrashing",
        "coherency",
        "flushing",
        "polling"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: thrashing. thrashing"
      ]
    },
    {
      "id": "ext-tn-ch4-91",
      "num": "ch4-91",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Set-associative mapping with one line per set (k = 1) is the same as",
      "options": [
        "direct mapping",
        "random mapping",
        "a split cache",
        "fully associative mapping"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: direct mapping. direct mapping"
      ]
    },
    {
      "id": "ext-tn-ch4-92",
      "num": "ch4-92",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Set-associative mapping with only one set is the same as",
      "options": [
        "fully associative mapping",
        "2-way mapping",
        "direct mapping",
        "a unified cache"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: fully associative mapping. fully associative mapping"
      ]
    },
    {
      "id": "ext-tn-ch4-93",
      "num": "ch4-93",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "T1 = 10 ns and T2 = 90 ns. Which hit ratio gives an average access time of 19 ns?",
      "options": [
        "95%",
        "90%",
        "80%",
        "99%"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: 90%. Average = T1 + (1 − H) T2, so 19 = 10 + 90(1 − H) and H = 0.9."
      ],
      "context": "Assume serial lookup: T2 is extra time on a miss."
    },
    {
      "id": "ext-tn-ch4-94",
      "num": "ch4-94",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The block sequence 0, 4, 0, 4, 0, 4 is read from a direct-mapped cache with 4 lines. The number of hits is",
      "options": [
        "3",
        "4",
        "2",
        "0"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 0. Both blocks use line 0 and evict each other."
      ],
      "context": "Cache initially empty; the numbers are block numbers."
    },
    {
      "id": "ext-tn-ch4-95",
      "num": "ch4-95",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The dirty bit of a cache line shows that",
      "options": [
        "the line was changed but memory was not",
        "the tag does not match updated yet",
        "the line is empty",
        "the line was used recently"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: the line was changed but memory was not. the line was changed but memory was not updated yet"
      ]
    },
    {
      "id": "ext-tn-ch4-96",
      "num": "ch4-96",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The main advantage of a split cache is that it",
      "options": [
        "needs less hardware",
        "stops instruction fetch and execution from competing for one cache",
        "balances itself between data and instructions",
        "removes the need for L2"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: stops instruction fetch and execution from competing for one cache. This matters for pipelining. Self-balancing is the advantage of the unified cache."
      ]
    },
    {
      "id": "ext-tn-ch4-97",
      "num": "ch4-97",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The same sequence 0, 4, 0, 4, 0, 4 in a 2-way cache with 4 lines gives how many hits?",
      "options": [
        "6",
        "2",
        "0",
        "4"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: 4. Both blocks stay in set 0; only the first two reads miss."
      ],
      "context": "Cache initially empty; count hits for the block sequence in the stem."
    },
    {
      "id": "ext-tn-ch4-98",
      "num": "ch4-98",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "The tendency of memory references to cluster together is called",
      "options": [
        "locality of reference",
        "thrashing",
        "write-back",
        "cache coherency"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: locality of reference. locality of reference"
      ]
    },
    {
      "id": "ext-tn-ch4-99",
      "num": "ch4-99",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Two processors have separate caches and one of them holds an old value of X. This is a problem of",
      "options": [
        "locality",
        "cache coherency",
        "line size",
        "address translation"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: cache coherency. cache coherency"
      ]
    },
    {
      "id": "ext-tn-ch4-100",
      "num": "ch4-100",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "When the number of lines per set doubles and the cache size stays fixed, the tag field",
      "options": [
        "grows by 1 bit",
        "stays the same",
        "doubles",
        "shrinks by 1 bit"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: grows by 1 bit. The number of sets is halved, so the set field loses one bit that moves to the tag."
      ],
      "context": "Block size and total address width stay fixed."
    },
    {
      "id": "ext-tn-ch4-101",
      "num": "ch4-101",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which access method jumps near the required location and then searches for it?",
      "options": [
        "Direct",
        "Random",
        "Sequential",
        "Associative"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Direct. Direct"
      ]
    },
    {
      "id": "ext-tn-ch4-102",
      "num": "ch4-102",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which mapping has the lowest hardware cost and the most conflict misses?",
      "options": [
        "Direct",
        "4-way set associative",
        "Associative",
        "2-way set associative"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: Direct. Direct"
      ]
    },
    {
      "id": "ext-tn-ch4-103",
      "num": "ch4-103",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which mapping needs no replacement algorithm?",
      "options": [
        "Direct",
        "Set associative",
        "Associative",
        "All of them need one"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-mapping",
      "slide": 3,
      "origin": "Chapter 4 · 4.3 · Mapping and Address Fields",
      "whyPoints": [
        "احسب البلوك والـSet الأول. الـTag يثبت تطابق البلوك، والـOffset يختار جوّاه.",
        "Correct choice: Direct. Each block has only one possible line."
      ]
    },
    {
      "id": "ext-tn-ch4-104",
      "num": "ch4-104",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which memory is classified as external?",
      "options": [
        "Registers",
        "Cache",
        "Main memory",
        "Magnetic disk"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "memory-basics",
      "slide": 1,
      "origin": "Chapter 4 · 4.1 · Memory Characteristics and Access",
      "whyPoints": [
        "اقرأ وحدة القياس: زمن وصول واحد مش هو الزمن بين طلبين، ومعدل النقل كمية لكل وحدة زمن.",
        "Correct choice: Magnetic disk. Magnetic disk"
      ]
    },
    {
      "id": "ext-tn-ch4-105",
      "num": "ch4-105",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which order goes from the fastest to the slowest memory?",
      "options": [
        "registers, main memory, cache, magnetic disk",
        "cache, registers, main memory, magnetic disk",
        "main memory, cache, registers, magnetic disk",
        "registers, cache, main memory, magnetic disk"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: registers, cache, main memory, magnetic disk. registers, cache, main memory, magnetic disk"
      ]
    },
    {
      "id": "ext-tn-ch4-106",
      "num": "ch4-106",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which program structure shows locality for data?",
      "options": [
        "executing a loop body",
        "an unconditional jump",
        "processing an array in order",
        "calling a subroutine many times"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: processing an array in order. processing an array in order"
      ]
    },
    {
      "id": "ext-tn-ch4-108",
      "num": "ch4-108",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Which replacement algorithm needs a counter on each line?",
      "options": [
        "Random",
        "LFU",
        "LRU in a 2-way cache",
        "FIFO"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: LFU. LFU"
      ]
    },
    {
      "id": "ext-tn-ch4-109",
      "num": "ch4-109",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "With T1 = 0.02 ms, T2 = 0.2 ms and a hit ratio of 95%, the average access time is",
      "options": [
        "0.22 ms",
        "0.02 ms",
        "0.03 ms",
        "0.11 ms"
      ],
      "correct": 2,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-locality",
      "slide": 2,
      "origin": "Chapter 4 · 4.1–4.2 · Hierarchy, Locality and Cache Reads",
      "whyPoints": [
        "من الـHit Ratio اعرف نسبة كل مسار. فرّق بين زمن الـMiss الكلي والتكلفة الإضافية.",
        "Correct choice: 0.03 ms. 0.95 × 0.02 + 0.05 × 0.22 = 0.019 + 0.011."
      ],
      "context": "T2 is additional level-2 time on a miss."
    },
    {
      "id": "ext-tn-ch4-110",
      "num": "ch4-110",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Write through has the disadvantage of",
      "options": [
        "a lower capacity",
        "heavy memory traffic",
        "stale data in main memory",
        "needing a dirty bit"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-policies",
      "slide": 4,
      "origin": "Chapter 4 · 4.3 · Replacement, Writes and Cache Levels",
      "whyPoints": [
        "ميّز سياسة اختيار الضحية عن سياسة الكتابة. عدد الاستخدامات غير ترتيب الوصول وغير آخر استخدام.",
        "Correct choice: heavy memory traffic. heavy memory traffic"
      ]
    },
    {
      "id": "ext-tn-worked-1",
      "num": "worked-1",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem A · How many bits does one main-memory address have?",
      "options": [
        "20 bits",
        "24 bits",
        "16 bits",
        "26 bits"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 24 bits. 16 MB = 16 x 2^20 = 2^24 bytes, and every byte has its own address, so an address is 24 bits wide."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex)."
    },
    {
      "id": "ext-tn-worked-2",
      "num": "worked-2",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem A · How wide is the word (byte-offset) field?",
      "options": [
        "2 bits",
        "4 bits",
        "8 bits",
        "16 bits"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 4 bits. The word field selects one byte inside a 16-byte block: 16 = 2^4, so it takes 4 bits."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex)."
    },
    {
      "id": "ext-tn-worked-4",
      "num": "worked-4",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem A · In direct mapping, the tag, line and word fields are",
      "options": [
        "8, 12 and 4 bits",
        "7, 12 and 5 bits",
        "10, 10 and 4 bits",
        "9, 11 and 4 bits"
      ],
      "correct": 0,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 8, 12 and 4 bits. Word = 4 bits (16-byte block). Line = 12 bits (4,096 = 2^12 lines). Tag = 24 - 12 - 4 = 8 bits."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex)."
    },
    {
      "id": "ext-tn-worked-10",
      "num": "worked-10",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem A · For address 1A2B3C, the 4-way set-associative tag, set and word in hex are",
      "options": [
        "1A, 2B3 and C",
        "68, 2B3 and C",
        "0D, 159 and E",
        "68, 159 and C"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 68, 2B3 and C. Same 24 bits cut as 10 tag, 10 set, 4 word: tag 0001101000 = 0x068 (68), set 1010110011 = 0x2B3, word 1100 = C."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex)."
    },
    {
      "id": "ext-tn-worked-12",
      "num": "worked-12",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem B · How many bits does one main-memory address have?",
      "options": [
        "20 bits",
        "24 bits",
        "16 bits",
        "26 bits"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 24 bits. 16 MB = 16 x 2^20 = 2^24 bytes, and every byte has its own address, so an address is 24 bits wide."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex)."
    },
    {
      "id": "ext-tn-worked-15",
      "num": "worked-15",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem B · In direct mapping, the tag, line and word fields are",
      "options": [
        "8, 12 and 5 bits",
        "7, 12 and 5 bits",
        "9, 10 and 5 bits",
        "7, 11 and 5 bits"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: 7, 12 and 5 bits. Word = 5 bits (32-byte block), line = 12 bits (4,096 lines), tag = 24 - 12 - 5 = 7 bits."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex)."
    },
    {
      "id": "ext-tn-worked-21",
      "num": "worked-21",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "Problem B · For address 5D7A96, the 4-way set-associative tag, set and word in hex are",
      "options": [
        "2E, BD4 and 16",
        "BA, 3D4 and 16",
        "BA, BD4 and 16",
        "17, 5D7 and A"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "3",
      "topicId": "cache-workshop",
      "slide": 5,
      "origin": "Chapter 4 · 4.3 · Worked Cache Problems",
      "whyPoints": [
        "افصل من اليمين: Byte offset ثم Line/Set Index. البتات اللي فاضلة هي Tag.",
        "Correct choice: BA, 3D4 and 16. Cut as 9 tag, 10 set, 5 word: tag 010111010 = 0x0BA (BA), set 1111010100 = 0x3D4, word 10110 = 0x16."
      ],
      "context": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex)."
    }
  ],
  "5": [
    {
      "id": "ext-tn-ch4-4",
      "num": "ch4-4",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In a ..... type of memory, information remains without decay if power is switched off.",
      "options": [
        "volatile",
        "ROM Hard Disk",
        "flash",
        "non-volatile"
      ],
      "correct": 3,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "4",
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · 5.1 · Semiconductor Cells and RAM",
      "whyPoints": [
        "طريقة الوصول غير التطاير؛ فقد البيانات بعد انقطاع الكهرباء خاصية فيزيائية.",
        "Correct choice: non-volatile. Non-volatile memory keeps its information when the power is switched off."
      ]
    },
    {
      "id": "ext-tn-ch4-19",
      "num": "ch4-19",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "In a volatile memory, no electrical power is needed to retain information.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "tf",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "4",
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · 5.1 · Semiconductor Cells and RAM",
      "whyPoints": [
        "طريقة الوصول غير التطاير؛ فقد البيانات بعد انقطاع الكهرباء خاصية فيزيائية.",
        "Correct choice: False. Volatile memory loses its contents when the power is removed."
      ]
    },
    {
      "id": "ext-tn-ch4-43",
      "num": "ch4-43",
      "group": "external",
      "source": "Tarek Negm · MCQ Practice",
      "q": "RAM is",
      "options": [
        "flash",
        "volatile",
        "ROM",
        "non-volatile"
      ],
      "correct": 1,
      "keepOrder": true,
      "type": "mcq",
      "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "externalUrl": "https://computer-architecture-tareknegm.vercel.app/",
      "lectureId": "4",
      "topicId": "cell",
      "slide": 1,
      "origin": "Chapter 5 · 5.1 · Semiconductor Cells and RAM",
      "whyPoints": [
        "طريقة الوصول غير التطاير؛ فقد البيانات بعد انقطاع الكهرباء خاصية فيزيائية.",
        "Correct choice: volatile. RAM loses its contents when the power is removed, so it is volatile."
      ]
    }
  ]
};
  function mount() {
    for (const [chapter, questions] of Object.entries(items)) {
      const bank = window.ARCH_CHAPTER_QUIZZES?.[chapter];
      if (!bank) continue;
      const lesson = window.ARCH_SLIDE_LESSONS?.[questions[0].lectureId];
      const present = new Set(bank.questions.map(q => q.id));
      for (const q of questions) {
        if (!present.has(q.id)) bank.questions.push(q);
        const topic = lesson?.topics.find(t => t.id === q.topicId);
        if (topic && !topic.practice.includes(q.id)) topic.practice.push(q.id);
      }
    }
  }
  window.COAExternalPractice = {mount};
  mount();
})();
