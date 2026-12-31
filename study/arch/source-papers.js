/* User-supplied professor sheets and source-first readings of assigned problems. Not an official marking key. */
(function () {
  'use strict';
  const professor = [
  {
    "number": "1.1",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What, in general terms, is the distinction between computer organization and computer architecture?"
      }
    ],
    "task": "فرّق بين اللي الـProgrammer بيشوفه وبين طريقة تنفيذه.",
    "explain": [
      "لو القرار ظاهر للـProgrammer وبيغيّر سلوك الكود، يبقى Architecture.",
      "لو القرار عن الوحدات والتوصيلات اللي تحقق نفس السلوك، يبقى Organization.",
      "وجود MUL في الـISA غير تنفيذ MUL بدائرة مخصصة أو بجمع متكرر."
    ],
    "answer": [
      "Computer organization: The operational units and interconnections that implement the architecture.",
      "Computer architecture: The programmer-visible attributes that affect logical program execution."
    ],
    "case": null,
    "topic": "design",
    "lecture": "1",
    "pairs": [
      {
        "term": "Computer Architecture",
        "ar": "البرنامج بيعتمد على المواصفات الظاهرة، زي وجود أمر MUL.",
        "en": "The programmer-visible attributes that affect logical program execution."
      },
      {
        "term": "Computer Organization",
        "ar": "الهاردوير ينفّذ المواصفات دي بوحدات وتوصيلات؛ مثالها دائرة ضرب أو جمع متكرر.",
        "en": "The operational units and interconnections that implement the architecture."
      }
    ]
  },
  {
    "number": "1.2",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What, in general terms, is the distinction between computer structure and computer function?"
      }
    ],
    "task": "فرّق بين علاقة الوحدات والدور اللي كل وحدة بتقوم بيه.",
    "explain": [
      "Structure: ارسم الأجزاء والخطوط اللي بينها. السؤال هنا عن العلاقة.",
      "Function: اسأل كل جزء بيعمل إيه وهو جوّه التركيب ده. العلاقة غير الدور."
    ],
    "answer": [
      "Structure: The way in which components are interrelated.",
      "Function: The operation of each component as part of the structure."
    ],
    "case": null,
    "topic": "jobs",
    "lecture": "1",
    "pairs": [
      {
        "term": "Structure",
        "ar": "ارسم الأجزاء والخطوط اللي بينها. السؤال هنا عن العلاقة.",
        "en": "The way in which components are interrelated."
      },
      {
        "term": "Function",
        "ar": "اسأل كل جزء بيعمل إيه وهو جوّه التركيب ده. العلاقة غير الدور.",
        "en": "The operation of each component as part of the structure."
      }
    ]
  },
  {
    "number": "1.3",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What are the four main functions of a computer?"
      }
    ],
    "task": "اكتب الـFunctions مش أسماء الـComponents. افتكر مين بينظّم التلاتة التانيين.",
    "explain": [
      "Data processing: بنحسب أو نعمل Logic على الـData.",
      "Data storage: بنحتفظ بقيمة للشغل الحالي أو لوقت أطول.",
      "Data movement: بننقل الـData من أو إلى طرف تاني.",
      "Control: بنحدد ترتيب وتوقيت العمليات التلاتة."
    ],
    "answer": [
      "Data processing, data storage, data movement and control."
    ],
    "case": null,
    "topic": "jobs",
    "lecture": "1",
    "pairs": [
      {
        "term": "Data processing",
        "ar": "الحساب والمنطق بيغيّروا القيمة أو يختبروها.",
        "en": "Performs arithmetic and logical operations on data."
      },
      {
        "term": "Data storage",
        "ar": "القيمة ممكن تفضل محفوظة فترة قصيرة أو طويلة.",
        "en": "Stores data and instructions for later use."
      },
      {
        "term": "Data movement",
        "ar": "المحتوى بينتقل بين الكمبيوتر والعالم الخارجي.",
        "en": "Transfers data to or from the external environment."
      },
      {
        "term": "Control",
        "ar": "ينظّم مين يعمل إيه وفي أي وقت.",
        "en": "Coordinates processing, storage, and data movement."
      }
    ]
  },
  {
    "number": "1.4",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "List and briefly define the main structural components of a computer."
      }
    ],
    "task": "ابدأ بالـComputer كله، متدخلش جوّه الـCPU.",
    "explain": [
      "CPU: يفسّر وينفّذ الأوامر وينظّم الشغل.",
      "Main memory: تحتفظ بالـInstructions والـData المستخدمة.",
      "I/O: يبادل البيانات مع الأجهزة اللي برّه.",
      "System interconnection: يوصّل الـCPU والـMemory والـI/O. اكتب الأربعة على مستوى الجهاز."
    ],
    "answer": [
      "CPU: Controls the computer and processes data.",
      "Main memory: Stores instructions and data.",
      "I/O: Transfers data between the computer and its environment.",
      "System interconnection: Links the CPU, main memory and I/O."
    ],
    "case": null,
    "topic": "inside",
    "lecture": "1",
    "pairs": [
      {
        "term": "CPU",
        "ar": "يفسّر وينفّذ الأوامر وينظّم الشغل.",
        "en": "Controls the computer and processes data."
      },
      {
        "term": "Main memory",
        "ar": "تحتفظ بالـInstructions والـData المستخدمة.",
        "en": "Stores instructions and data."
      },
      {
        "term": "I/O",
        "ar": "يبادل البيانات مع الأجهزة اللي برّه.",
        "en": "Transfers data between the computer and its environment."
      },
      {
        "term": "System interconnection",
        "ar": "يوصّل الـCPU والـMemory والـI/O. اكتب الأربعة على مستوى الجهاز.",
        "en": "Links the CPU, main memory and I/O."
      }
    ]
  },
  {
    "number": "1.5",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "List and briefly define the main structural components of a processor."
      }
    ],
    "task": "دلوقتي المطلوب مكوّنات الـCPU نفسه، مش الـComputer كله.",
    "explain": [
      "Control Unit: تفهم الـInstruction وتنظّم الخطوات.",
      "ALU: تنفّذ Arithmetic وLogic.",
      "Registers: تمسك قيمًا صغيرة وسريعة مؤقتًا.",
      "CPU interconnection: ينقل القيم بين المكوّنات الداخلية. ده مش System Bus بين الجهاز كله."
    ],
    "answer": [
      "Control unit: Directs processor operations.",
      "ALU: Performs arithmetic and logical operations.",
      "Registers: Provide fast internal storage.",
      "CPU interconnection: Links the CU, ALU and registers."
    ],
    "case": null,
    "topic": "inside",
    "lecture": "1",
    "pairs": [
      {
        "term": "Control unit",
        "ar": "تفهم الـInstruction وتنظّم الخطوات.",
        "en": "Directs processor operations."
      },
      {
        "term": "ALU",
        "ar": "تنفّذ Arithmetic وLogic.",
        "en": "Performs arithmetic and logical operations."
      },
      {
        "term": "Registers",
        "ar": "تمسك قيمًا صغيرة وسريعة مؤقتًا.",
        "en": "Provide fast internal storage."
      },
      {
        "term": "CPU interconnection",
        "ar": "ينقل القيم بين المكوّنات الداخلية. ده مش System Bus بين الجهاز كله.",
        "en": "Links the CU, ALU and registers."
      }
    ]
  },
  {
    "number": "1.6",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What is a stored program computer?"
      }
    ],
    "task": "في نموذج von Neumann، الـProgram والـData موجودين فين؟",
    "explain": [
      "الفكرة مش إن فيه Memory وخلاص. نفس الـRead-write main memory فيها تعليمات البرنامج وبياناته.",
      "الـCPU يجيب الـInstruction المخزّنة ويفسّرها. تغيير الأكواد يسمح بتغيير البرنامج من غير إعادة توصيل الدواير."
    ],
    "answer": [
      "A stored-program computer stores instructions and data in the same read-write main memory."
    ],
    "case": null,
    "topic": "execution",
    "lecture": "1",
    "pairs": [
      {
        "term": "",
        "ar": "الفكرة مش إن فيه Memory وخلاص. نفس الـRead-write main memory فيها تعليمات البرنامج وبياناته.\nالـCPU يجيب الـInstruction المخزّنة ويفسّرها. تغيير الأكواد يسمح بتغيير البرنامج من غير إعادة توصيل الدواير.",
        "en": "A stored-program computer stores instructions and data in the same read-write main memory."
      }
    ]
  },
  {
    "number": "1.7",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What, in general terms, is meant by: Embedded system?"
      }
    ],
    "task": "اذكر علاقة النظام بالمنتج ووظيفته.",
    "explain": [
      "ابدأ بكلمة System جوّه منتج أكبر. المطلوب منه وظيفة محددة تخص المنتج.",
      "مش شرط يكون IoT ولا يكون متصل بالإنترنت. الاتصال مش هو تعريف Embedded."
    ],
    "answer": [
      "An embedded system combines hardware and software within a larger product to perform specific functions."
    ],
    "case": null,
    "topic": "embedded",
    "lecture": "1",
    "pairs": [
      {
        "term": "",
        "ar": "ابدأ بكلمة System جوّه منتج أكبر. المطلوب منه وظيفة محددة تخص المنتج.\nمش شرط يكون IoT ولا يكون متصل بالإنترنت. الاتصال مش هو تعريف Embedded.",
        "en": "An embedded system combines hardware and software within a larger product to perform specific functions."
      }
    ]
  },
  {
    "number": "1.8",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What, in general terms, is meant by: ARM architecture?"
      }
    ],
    "task": "اذكر المبدأ التصميمي الأساسي وبعدين مجال الاستخدام.",
    "explain": [
      "ARM عيلة Architectures مبنية على مبادئ RISC، مش شريحة واحدة ثابتة.",
      "ركّز على قلة استهلاك الطاقة وانتشار تصميماتها في Embedded وMobile."
    ],
    "answer": [
      "ARM is a RISC-based processor architecture widely used in embedded systems for its low power consumption and small chip area."
    ],
    "case": null,
    "topic": "arm",
    "lecture": "1",
    "pairs": [
      {
        "term": "",
        "ar": "ARM عيلة Architectures مبنية على مبادئ RISC، مش شريحة واحدة ثابتة.\nركّز على قلة استهلاك الطاقة وانتشار تصميماتها في Embedded وMobile.",
        "en": "ARM is a RISC-based processor architecture widely used in embedded systems for its low power consumption and small chip area."
      }
    ]
  },
  {
    "number": "1.9",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "What, in general terms, is meant by: Cloud computing?"
      }
    ],
    "task": "إيه اللي بتطلبه؟ منين؟ وإزاي ترجع الموارد؟",
    "explain": [
      "المستخدم يطلب موارد أو تطبيقات عبر Network وقت الحاجة.",
      "المزوّد يدير جزء من البنية أو المنصة أو التطبيق حسب الخدمة. مش مجرد مكان بعيد لحفظ ملفات."
    ],
    "answer": [
      "Cloud computing provides on-demand network access to shared, configurable resources that can be rapidly provisioned and released with minimal management effort."
    ],
    "case": null,
    "topic": "cloud",
    "lecture": "1",
    "pairs": [
      {
        "term": "",
        "ar": "المستخدم يطلب موارد أو تطبيقات عبر Network وقت الحاجة.\nالمزوّد يدير جزء من البنية أو المنصة أو التطبيق حسب الخدمة. مش مجرد مكان بعيد لحفظ ملفات.",
        "en": "Cloud computing provides on-demand network access to shared, configurable resources that can be rapidly provisioned and released with minimal management effort."
      }
    ]
  },
  {
    "number": "1.10",
    "chapter": 1,
    "page": 1,
    "blocks": [
      {
        "text": "Explain Moore’s law."
      }
    ],
    "task": "سمّي الكمية اللي بتتضاعف، وحدّد الفترة زي المقرر.",
    "explain": [
      "اكتب إن ده اتجاه تاريخي في كثافة مكوّنات الشريحة، خصوصًا عدد الترانزستورات.",
      "التضاعف التقريبي بمرور الوقت مش ضمان إن كل برنامج يبقى أسرع بالضعف."
    ],
    "answer": [
      "Moore’s law: The number of transistors per chip doubled roughly every year at first, then about every 18 months."
    ],
    "case": null,
    "topic": "evolution",
    "lecture": "1",
    "pairs": [
      {
        "term": "",
        "ar": "اكتب إن ده اتجاه تاريخي في كثافة مكوّنات الشريحة، خصوصًا عدد الترانزستورات.\nالتضاعف التقريبي بمرور الوقت مش ضمان إن كل برنامج يبقى أسرع بالضعف.",
        "en": "Moore’s law: The number of transistors per chip doubled roughly every year at first, then about every 18 months."
      }
    ]
  },
  {
    "number": "3.1",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "What are the three key concepts on which the von Neumann architecture is based?"
      }
    ],
    "task": "ابدأ بالمكان المشترك، وبعده طريقة تحديد المكان، وبعدين ترتيب التنفيذ.",
    "explain": [
      "Instructions وData يتخزّنوا مع بعض في Read-write Memory.",
      "اختيار المحتوى بالـAddress بغض النظر عن تفسيره ككود أو قيمة.",
      "التنفيذ Sequential إلا لو الأمر غيّر الترتيب، زي Branch."
    ],
    "answer": [
      "Instructions and data share the same read-write memory.",
      "Memory is addressed by location, regardless of the type of its contents.",
      "Instructions execute in sequence unless the program explicitly changes that sequence."
    ],
    "case": null,
    "topic": "components",
    "lecture": "2",
    "pairs": [
      {
        "term": "Shared memory",
        "ar": "Instructions وData يتخزّنوا مع بعض في Read-write Memory.",
        "en": "Instructions and data share the same read-write memory."
      },
      {
        "term": "Addressed locations",
        "ar": "اختيار المحتوى بالـAddress بغض النظر عن تفسيره ككود أو قيمة.",
        "en": "Memory is addressed by location, regardless of the type of its contents."
      },
      {
        "term": "Sequential execution",
        "ar": "التنفيذ Sequential إلا لو الأمر غيّر الترتيب، زي Branch.",
        "en": "Instructions execute in sequence unless the program explicitly changes that sequence."
      }
    ]
  },
  {
    "number": "3.2",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "What, in general terms, is the hardwired program (programming in hardware)?"
      }
    ],
    "task": "ما تكتفيش بكلمة Hardware. اللي بيفرق هو إن التوصيلات نفسها بتحدد تسلسل الشغل.",
    "explain": [
      "مسار الدواير وتوصيلها نفسه بيحدد العمليات وترتيبها.",
      "لتغيير الوظيفة نغيّر ترتيب أو توصيل الـHardware. ده غير Software Program على نفس الـHardware."
    ],
    "answer": [
      "The sequence of operations is fixed by the arrangement and interconnection of hardware logic circuits. Changing the program requires changing the hardware configuration."
    ],
    "case": null,
    "topic": "components",
    "lecture": "2",
    "pairs": [
      {
        "term": "",
        "ar": "مسار الدواير وتوصيلها نفسه بيحدد العمليات وترتيبها.\nلتغيير الوظيفة نغيّر ترتيب أو توصيل الـHardware. ده غير Software Program على نفس الـHardware.",
        "en": "The sequence of operations is fixed by the arrangement and interconnection of hardware logic circuits. Changing the program requires changing the hardware configuration."
      }
    ]
  },
  {
    "number": "3.3",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "What is the function of each of the following CPU registers:"
      },
      {
        "text": "MAR , MBR"
      },
      {
        "text": "I/O BR , I/O AR"
      },
      {
        "text": "PC , IR"
      }
    ],
    "task": "لكل Register اكتب هل بيشيل Address ولا Contents، وبيتعامل مع Memory ولا I/O ولا الـInstruction Stream.",
    "explain": [
      "MAR: عنوان مكان الـMemory. MBR: الـWord اللي بتتبادل مع الـMemory.",
      "I/O AR: عنوان الجهاز أو الـPort. I/O BR: الـData المتبادلة معاه.",
      "PC: عنوان الأمر الجاي. IR: الأمر الحالي اللي اتجاب. ركّز على Address مقابل Contents."
    ],
    "answer": [
      "MAR: Specifies the address of the next memory read or write.",
      "MBR: Holds data to be written to memory or receives data read from memory.",
      "I/O BR: Temporarily holds data exchanged between the CPU and an I/O module.",
      "I/O AR: Specifies the I/O device or port for the transfer.",
      "PC: Holds the address of the next instruction to be fetched.",
      "IR: Holds the instruction being decoded or executed."
    ],
    "case": null,
    "topic": "registers",
    "lecture": "2",
    "pairs": [
      {
        "term": "MAR",
        "ar": "لو هنعمل Memory Read أو Memory Write، بنحط عنوان المكان هنا. مش بنحط فيه القيمة اللي طالعة من المكان.\nفي نفس الدورة يقدر الـMAR يشيل عنوان الأمر أولًا، ثم عنوان الـOperand؛ ده مش تغيير في وظيفة الـRegister.",
        "en": "Specifies the address of the next memory read or write."
      },
      {
        "term": "MBR",
        "ar": "في الـRead بيستقبل الـWord اللي راجعة من الـMemory. في الـWrite بيمسك الـWord اللي هتروح لها.\nاختبار بسيط: مين هيشيل 0003H الراجعة من 940H؟ اللي بيشيل المحتوى، مش اللي اختار العنوان.",
        "en": "Holds data to be written to memory or receives data read from memory."
      },
      {
        "term": "I/O BR",
        "ar": "بيمسك الـData اللي رايحة للـDevice أو جاية منه مؤقتًا. ده المحتوى نفسه، مش الـPort Address.\nالـBuffer يساعد التبادل بين طرفين بسرعات مختلفة. لو السؤال عن رقم الجهاز مش هتختار Buffer.",
        "en": "Temporarily holds data exchanged between the CPU and an I/O module."
      },
      {
        "term": "I/O AR",
        "ar": "ده للـI/O مش للـMemory. الـCPU بيحدّد عنوان الـDevice أو الـPort اللي هيتعامل معاه.\nتحديد الـPort خطوة اختيار الوجهة؛ الإشارة اللي بتقول Read أو Write هي اللي تحدد اتجاه النقل.",
        "en": "Specifies the I/O device or port for the transfer."
      },
      {
        "term": "PC",
        "ar": "بيحتفظ بعنوان الـInstruction الجاية للـFetch. وقت الـFetch العنوان بيروح للـMemory، وبعدها الـPC يتقدّم للمكان اللي بعده حسب طول الـInstruction.\nأثناء الـExecute يفضل عنوان الجاي محفوظ حتى لو احتجنا عنوان تاني للـOperand.",
        "en": "Holds the address of the next instruction to be fetched."
      },
      {
        "term": "IR",
        "ar": "بيمسك الـInstruction اللي اتجابت عشان الـCPU يفكّها وينفّذها. بيمسك المحتوى، مش عنوان الـInstruction الجاية.\nالـWord في الـMBR ممكن تتبدّل لما نجيب Operand، لكن وجود الأمر الحالي في IR يسمح للـCPU يفضل عارف هو بينفّذ إيه.",
        "en": "Holds the instruction being decoded or executed."
      }
    ]
  },
  {
    "number": "3.4",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "Briefly describe the basic instruction cycle."
      }
    ],
    "task": "ده الـBasic Cycle. تفاصيل حساب عناوين الـOperands مطلوبة في السؤال اللي بعده مش هنا.",
    "explain": [
      "Fetch: الـPC يحدد العنوان، والأمر يوصل للـIR والـPC يتجه للجاي.",
      "Execute: المعالج يفكّ العملية وينفّذها. نرجع للـFetch إلا لو التنفيذ هيتوقف."
    ],
    "answer": [
      "Fetch the instruction addressed by the PC into the IR and advance the PC.",
      "Decode and execute the instruction, then fetch the next instruction unless execution halts."
    ],
    "case": null,
    "topic": "cycle",
    "lecture": "2",
    "pairs": [
      {
        "term": "Fetch",
        "ar": "الـPC يحدد العنوان، والأمر يوصل للـIR والـPC يتجه للجاي.",
        "en": "Fetch the instruction addressed by the PC into the IR and advance the PC."
      },
      {
        "term": "Execute",
        "ar": "المعالج يفكّ العملية وينفّذها. نرجع للـFetch إلا لو التنفيذ هيتوقف.",
        "en": "Decode and execute the instruction, then fetch the next instruction unless execution halts."
      }
    ]
  },
  {
    "number": "3.5",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "Briefly describe what happens at each state of the Instruction Cycle State Diagram."
      }
    ],
    "task": "السبع أسامي لوحدهم مش المطلوب. ضيف لكل اسم فعل صغير، وافتكر إن الـOAC ينفع يتكرر للـDestination.",
    "explain": [
      "IAC: نحدد عنوان الأمر، ثم IF يجيبه.",
      "IOD: نفهم العملية واحتياجها للـOperands.",
      "OAC: نحسب مكان الـOperand، وبعدها OF يجيب قيمته.",
      "DO: ننفّذ العملية، وOS يكتب النتيجة. حساب عنوان الوجهة ممكن يتكرر قبل الكتابة."
    ],
    "answer": [
      "Instruction address calculation (IAC): Determine the address of the next instruction.",
      "Instruction fetch (IF): Read the instruction from memory into the processor.",
      "Instruction operation decoding (IOD): Decode the instruction to identify the operation and its operands.",
      "Operand address calculation (OAC): Determine the address of an input operand or output destination.",
      "Operand fetch (OF): Fetch the operand from memory or I/O when required.",
      "Data operation (DO): Perform the specified operation on the operands.",
      "Operand store (OS): Write the result to its destination in memory or I/O."
    ],
    "case": null,
    "topic": "states",
    "lecture": "2",
    "pairs": [
      {
        "term": "Instruction address calculation (IAC)",
        "ar": "بنحدّد عنوان الـInstruction اللي هتتجاب. لو الـInstruction طولها 16 bits، خطوة الـPC ممكن تكون Word واحدة في Word-addressed memory أو 2 Bytes في Byte-addressed memory.\nدي خطوة حساب/تحديد المكان قبل النقل، فلا تخلط بينها وبين ظهور محتوى الكلمة في IR.",
        "en": "Determine the address of the next instruction."
      },
      {
        "term": "Instruction fetch (IF)",
        "ar": "بنقرا الـInstruction اللي عنوانها اتحدّد ونجيبها للـCPU.\nالـIF يتعامل مع الـInstruction كلها. لو بعده هنقرا A وB في مثال ADD، الاتنين Operand Fetch مش IF.",
        "en": "Read the instruction from memory into the processor."
      },
      {
        "term": "Instruction operation decoding (IOD)",
        "ar": "نفك الـOpcode عشان نعرف العملية محتاجة إيه: كام Operand؟ وهنحتاج نروح للـMemory أو الـI/O؟\nفكّ الكود يحدد نحتاج مراحل الـOperands ولا ممكن نكمل داخليًا من غير زيارة Memory إضافية.",
        "en": "Decode the instruction to identify the operation and its operands."
      },
      {
        "term": "Operand address calculation (OAC)",
        "ar": "بنحسب مكان الـOperand أو مكان النتيجة. دي خطوة تحديد عنوان، مش قراءة القيمة.\nعنوان الـDestination ممكن ما يبقاش نفس عنوان الـSource. الشكل عشان كده بيعيد مرحلة حساب العنوان قبل Store.",
        "en": "Determine the address of an input operand or output destination."
      },
      {
        "term": "Operand fetch (OF)",
        "ar": "بعد العنوان، نجيب قيمة الـOperand من الـMemory أو الـI/O. لو القيمة جوّه الـCPU أصلًا مش لازم يحصل نقل خارجي.\nلو فيه أكتر من قيمة، الأولى لازم تفضل محفوظة وإحنا بنجيب التانية؛ وده يفسّر السهم الراجع لنفس مرحلة الـOperands.",
        "en": "Fetch the operand from memory or I/O when required."
      },
      {
        "term": "Data operation (DO)",
        "ar": "هنا الشغل على القيم نفسها، سواء Arithmetic أو Logical أو عملية تانية محدداها الـInstruction.\nدي اللحظة اللي يحصل فيها التغيير الحسابي مش مجرد وصول البيانات للمكان الصحيح.",
        "en": "Perform the specified operation on the operands."
      },
      {
        "term": "Operand store (OS)",
        "ar": "لو النتيجة لازم تخرج من الـCPU، بنكتبها في المكان المطلوب في الـMemory أو الـI/O. لو فيه نتايج كتير ممكن نكرّر التخزين.\nالنتيجة لو اتحسبت جوّه الـCPU مش لازم تكون اتكتبت في نفس اللحظة في الـMemory؛ الـStore هو الخطوة المنفصلة اللي بتعمل كده.",
        "en": "Write the result to its destination in memory or I/O."
      }
    ]
  },
  {
    "number": "3.6",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "What is the purpose of an interrupt?"
      }
    ],
    "task": "الـInterrupt مش مجرد إيقاف، المهم إن الحدث يتخدم وإن الـProgram يكمل.",
    "explain": [
      "الـInterrupt ينقل التحكم مؤقتًا لـHandler تخدم حدث.",
      "بعد الخدمة الـProgram يقدر يكمل من السياق المحفوظ. في I/O ده يقلل الانتظار غير المفيد."
    ],
    "answer": [
      "An interrupt temporarily transfers control to a handler so that an event can be serviced. The interrupted program then resumes. For I/O this avoids unnecessary CPU waiting."
    ],
    "case": null,
    "topic": "interrupts",
    "lecture": "2",
    "pairs": [
      {
        "term": "",
        "ar": "الـInterrupt ينقل التحكم مؤقتًا لـHandler تخدم حدث.\nبعد الخدمة الـProgram يقدر يكمل من السياق المحفوظ. في I/O ده يقلل الانتظار غير المفيد.",
        "en": "An interrupt temporarily transfers control to a handler so that an event can be serviced. The interrupted program then resumes. For I/O this avoids unnecessary CPU waiting."
      }
    ]
  },
  {
    "number": "3.7",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "List and briefly explain four Classes of Interrupts."
      }
    ],
    "task": "في كل سطر اذكر السبب، مش اسم الجهاز بس. Division by zero سببه تنفيذ الـInstruction، وParity error عطل Hardware.",
    "explain": [
      "Program: حدث ناتج عن تنفيذ أمر زي Division by Zero.",
      "Timer: تنبيه دوري للـOS.",
      "I/O: جهاز جاهز أو خلص نقل أو بيبلّغ عن خطأ.",
      "Hardware failure: عطل مادي زي فقد طاقة أو Memory Parity Error."
    ],
    "answer": [
      "Program interrupt: Generated by a condition resulting from instruction execution, such as division by zero.",
      "Timer interrupt: Generated by a timer so the operating system can perform regular tasks.",
      "I/O interrupt: Generated by an I/O module to signal readiness, completion, or an I/O error.",
      "Hardware failure interrupt: Generated by hardware failure, such as a power failure or memory parity error."
    ],
    "case": null,
    "topic": "interrupts",
    "lecture": "2",
    "pairs": [
      {
        "term": "Program interrupt",
        "ar": "Program: حدث ناتج عن تنفيذ أمر زي Division by Zero.",
        "en": "Generated by a condition resulting from instruction execution, such as division by zero."
      },
      {
        "term": "Timer interrupt",
        "ar": "Timer: تنبيه دوري للـOS.",
        "en": "Generated by a timer so the operating system can perform regular tasks."
      },
      {
        "term": "I/O interrupt",
        "ar": "I/O: جهاز جاهز أو خلص نقل أو بيبلّغ عن خطأ.",
        "en": "Generated by an I/O module to signal readiness, completion, or an I/O error."
      },
      {
        "term": "Hardware failure interrupt",
        "ar": "Hardware failure: عطل مادي زي فقد طاقة أو Memory Parity Error.",
        "en": "Generated by hardware failure, such as a power failure or memory parity error."
      }
    ]
  },
  {
    "number": "3.8",
    "chapter": 3,
    "page": 2,
    "blocks": [
      {
        "text": "Consider a hypothetical machine with the following specifications: The instruction format is 16 bits, with 4 bits for the opcode and 12 bits for the address. Numbers are represented in 16-bit sign-and- magnitude integer format. The CPU has 3 registers: PC (Program Counter — address of instruction), IR (Instruction Register — instruction being executed), and AC (Accumulator — temporary storage)."
      },
      {
        "table": {
          "title": "PARTIAL LIST OF OPCODES",
          "headers": [
            "Binary",
            "Hex",
            "Operation"
          ],
          "rows": [
            [
              "0011",
              "3",
              "Load AC from memory"
            ],
            [
              "0100",
              "4",
              "Store AC to memory"
            ],
            [
              "0111",
              "7",
              "Add to AC from memory"
            ]
          ]
        }
      },
      {
        "table": {
          "title": "INITIAL MEMORY CONTENTS (HEX)",
          "headers": [
            "Address",
            "Contents",
            "Type"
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
          ]
        }
      },
      {
        "text": "Initial State: PC = 215H , AC = 0H (all numbers in hexadecimal)."
      },
      {
        "text": "Required: Show the contents of memory and CPU registers for 3 instruction cycles (Fetch & Execute)."
      },
      {
        "text": "Hint: See Figure 3.4 (Characteristics of a Hypothetical Machine) and Figure 3.5 (Example of Program Execution — contents of memory and registers in hexadecimal)."
      }
    ],
    "task": "اقرا الجدول سطر بعد سطر. كل Fetch بيغيّر PC وIR؛ الـSTORE هو اللي غيّر 401. خطوات فك كل Opcode موجودة في المسألة.",
    "explain": [],
    "answer": [
      "All values are hexadecimal. Cycle / phase | PC | IR | AC | M[400] | M[401]",
      "1 · Fetch | 216 | 3400 | 0000 | 0012 | 1008",
      "1 · Execute | 216 | 3400 | 0012 | 0012 | 1008",
      "2 · Fetch | 217 | 7401 | 0012 | 0012 | 1008",
      "2 · Execute | 217 | 7401 | 101A | 0012 | 1008",
      "3 · Fetch | 218 | 4401 | 101A | 0012 | 1008",
      "3 · Execute | 218 | 4401 | 101A | 0012 | 101A",
      "Final: PC = 218, IR = 4401, AC = 101A, M[401] = 101A. The three instruction words and M[400] are unchanged."
    ],
    "case": "sheet-38",
    "topic": "problems",
    "lecture": "2"
  },
  {
    "number": "3.9",
    "chapter": 3,
    "page": 3,
    "blocks": [
      {
        "text": "Consider a system with three I/O devices: a printer, a disk, and a communications line, with increasing priorities of 1, 3, and 6, respectively. A user program begins at t = 0 . At t = 6 , a printer interrupt occurs; at t = 9 , a communications interrupt occurs; and at t = 18 , a disk interrupt occurs. Each ISR needs 10 time units to complete its task. The user program needs 20 time units to finish."
      },
      {
        "text": "Required:"
      },
      {
        "text": "1. Calculate the time at which each ISR begins and ends."
      },
      {
        "text": "2. Calculate the total time taken by the user program."
      },
      {
        "text": "3. Repeat the problem if all interrupts have equal priorities."
      },
      {
        "text": "Hint: See Figure 3.14 (Example Time Sequence of Multiple Interrupts)."
      }
    ],
    "task": "ما تكتبش وقت وصول الـDisk كأنه وقت بداية خدمته. قارن أولويته باللي شغّال وقت 18.",
    "explain": [],
    "answer": [
      "Nested: User 0–6; Printer 6–9; Communications 9–19; Disk 19–29; Printer 29–36; User 36–50.",
      "ISR first start / final end: Printer 6/36; Communications 9/19; Disk 19/29.",
      "Equal priorities (nonpreemptive, arrival order): Printer 6–16; Communications 16–26; Disk 26–36. User runs 0–6 and 36–50.",
      "Neglect switching overhead. User CPU time = 20; elapsed time = 50 in either case."
    ],
    "case": "sheet-39",
    "topic": "problems",
    "lecture": "2"
  },
  {
    "number": "3.10",
    "chapter": 3,
    "page": 3,
    "blocks": [
      {
        "text": "What is the difference between sequential interrupt processing and nested interrupt processing? Hint: See Figure 3.13 (Transfer of Control with Multiple Interrupts)."
      }
    ],
    "task": "في Sequential طلب جديد يستنّى. في Nested لازم الجديد يبقى أعلى عشان يقطع اللي شغّال.",
    "explain": [
      "Sequential: اللي بيخدم يخلص قبل ما نبدأ الطلب اللي مستني.",
      "Nested: الأعلى في الأولوية ممكن يقطع الـHandler الأقل، وبعدها الأقل ترجع تكمل مش تبدأ من الأول."
    ],
    "answer": [
      "Complete the current handler before servicing another pending interrupt.",
      "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes."
    ],
    "case": null,
    "topic": "priority",
    "lecture": "2",
    "pairs": [
      {
        "term": "Sequential",
        "ar": "اللي بيخدم يخلص قبل ما نبدأ الطلب اللي مستني.",
        "en": "Complete the current handler before servicing another pending interrupt."
      },
      {
        "term": "Nested",
        "ar": "الأعلى في الأولوية ممكن يقطع الـHandler الأقل، وبعدها الأقل ترجع تكمل مش تبدأ من الأول.",
        "en": "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes."
      }
    ]
  },
  {
    "number": "3.11",
    "chapter": 3,
    "page": 3,
    "blocks": [
      {
        "text": "List 10 typical control lines and explain their functions."
      }
    ],
    "task": "قسّمهم أربع أوامر Read/Write، ثم Transfer ACK، ثم Request/Grant للـBus وRequest/ACK للـInterrupt، وآخر واحدة Clock.",
    "explain": [
      "اقرا من المكان اللي عنوانه متحدّد.",
      "اكتب اللي على الناقل في المكان ده.",
      "رجّع محتوى المنفذ على الناقل.",
      "وصّل القيمة للمنفذ المطلوب.",
      "تأكيد إن البيانات اتحطّت أو اتقبلت.",
      "وحدة بتطلب دورها عشان تستخدم الناقل.",
      "الوحدة اللي طلبت أخدت حق الاستخدام.",
      "فيه حدث مستنّي انتباه المعالج.",
      "الطلب اتعرف، مش شرط الخدمة تكون خلصت.",
      "نظّم توقيت العمليات."
    ],
    "answer": [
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
    ],
    "case": null,
    "topic": "bus",
    "lecture": "2",
    "pairs": [
      {
        "term": "Memory read",
        "ar": "اقرا من المكان اللي عنوانه متحدّد.",
        "en": "Put the addressed memory contents on the bus."
      },
      {
        "term": "Memory write",
        "ar": "اكتب اللي على الناقل في المكان ده.",
        "en": "Write bus data to the addressed memory location."
      },
      {
        "term": "I/O read",
        "ar": "رجّع محتوى المنفذ على الناقل.",
        "en": "Put data from the addressed I/O port on the bus."
      },
      {
        "term": "I/O write",
        "ar": "وصّل القيمة للمنفذ المطلوب.",
        "en": "Send bus data to the addressed I/O port."
      },
      {
        "term": "Transfer ACK",
        "ar": "تأكيد إن البيانات اتحطّت أو اتقبلت.",
        "en": "Acknowledge that data have been placed on or accepted from the bus."
      },
      {
        "term": "Bus request",
        "ar": "وحدة بتطلب دورها عشان تستخدم الناقل.",
        "en": "Request control of the bus."
      },
      {
        "term": "Bus grant",
        "ar": "الوحدة اللي طلبت أخدت حق الاستخدام.",
        "en": "Grant the requesting module control of the bus."
      },
      {
        "term": "Interrupt request",
        "ar": "فيه حدث مستنّي انتباه المعالج.",
        "en": "Signal a pending interrupt."
      },
      {
        "term": "Interrupt ACK",
        "ar": "الطلب اتعرف، مش شرط الخدمة تكون خلصت.",
        "en": "Indicate that the pending interrupt has been recognized."
      },
      {
        "term": "Clock",
        "ar": "نظّم توقيت العمليات.",
        "en": "Synchronize operations."
      }
    ]
  },
  {
    "number": "4.1",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "What are the differences among sequential access, direct access, and random access?"
      }
    ],
    "task": "ميزة Direct مش إنه بزمن ثابت. فرّق بين القفزة لمنطقة والوصول المستقل لمكان محدد.",
    "explain": [
      "Sequential: تمشي على العناصر بالترتيب.",
      "Direct: عنوان يوصلك لمنطقة ثم بحث داخلها.",
      "Random: عنوان يحدد Location مباشرة بزمن شبه مستقل عن مكان آخر وصول."
    ],
    "answer": [
      "Sequential: visit records in order; time depends on current position.",
      "Direct: jump to the block or vicinity, then search locally; time can vary.",
      "Random: address a location directly with approximately equal access time."
    ],
    "case": null,
    "topic": "memory-basics",
    "lecture": "3",
    "pairs": [
      {
        "term": "Sequential",
        "ar": "تمشي على العناصر بالترتيب.",
        "en": "visit records in order; time depends on current position."
      },
      {
        "term": "Direct",
        "ar": "عنوان يوصلك لمنطقة ثم بحث داخلها.",
        "en": "jump to the block or vicinity, then search locally; time can vary."
      },
      {
        "term": "Random",
        "ar": "عنوان يحدد Location مباشرة بزمن شبه مستقل عن مكان آخر وصول.",
        "en": "address a location directly with approximately equal access time."
      }
    ]
  },
  {
    "number": "4.2",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "What is the general relationship among access time, memory cost, and capacity?"
      }
    ],
    "task": "قول cost per bit مش إجمالي تمن الوحدة. العلاقة اتجاه عام خلال الهرم.",
    "explain": [
      "قريب من الـCPU: زمن وصول أقل وسعة أصغر وتكلفة لكل Bit أعلى عادة.",
      "وأنت نازل للذاكرة الأكبر: السعة تزيد وتكلفة الـBit تنخفض وزمن الوصول يزيد. قول per bit مش إجمالي السعر."
    ],
    "answer": [
      "Faster memory generally has shorter access time, higher cost per bit, and smaller capacity. Larger, cheaper-per-bit levels generally have longer access times."
    ],
    "case": null,
    "topic": "cache-locality",
    "lecture": "3",
    "pairs": [
      {
        "term": "",
        "ar": "قريب من الـCPU: زمن وصول أقل وسعة أصغر وتكلفة لكل Bit أعلى عادة.\nوأنت نازل للذاكرة الأكبر: السعة تزيد وتكلفة الـBit تنخفض وزمن الوصول يزيد. قول per bit مش إجمالي السعر.",
        "en": "Faster memory generally has shorter access time, higher cost per bit, and smaller capacity. Larger, cheaper-per-bit levels generally have longer access times."
      }
    ]
  },
  {
    "number": "4.3",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "How does the principle of locality relate to the use of multiple memory levels?"
      }
    ],
    "task": "اربط السلوك بالتصميم: استخدام متقارب، ثم نسخ الجزء النشط في المستوى الأسرع.",
    "explain": [
      "البرنامج بيستخدم مجموعة محدودة من العناوين خلال فترة قصيرة.",
      "نحتفظ بالبلوكات النشطة والقريبة في مستوى صغير وسريع، فيتحقق Hit لمعظم الطلبات المناسبة.",
      "باقي السعة تفضل في مستوى أكبر وأبطأ."
    ],
    "answer": [
      "Keep recently used items and nearby blocks in a small fast level. Locality makes many requests hit there while most capacity remains in a larger, slower level."
    ],
    "case": null,
    "topic": "cache-locality",
    "lecture": "3",
    "pairs": [
      {
        "term": "",
        "ar": "البرنامج بيستخدم مجموعة محدودة من العناوين خلال فترة قصيرة.\nنحتفظ بالبلوكات النشطة والقريبة في مستوى صغير وسريع، فيتحقق Hit لمعظم الطلبات المناسبة.\nباقي السعة تفضل في مستوى أكبر وأبطأ.",
        "en": "Keep recently used items and nearby blocks in a small fast level. Locality makes many requests hit there while most capacity remains in a larger, slower level."
      }
    ]
  },
  {
    "number": "4.4",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "What are the differences among direct mapping, associative mapping, and set-associative mapping?"
      }
    ],
    "task": "ابدأ بالسؤال فين ينفع أحط البلوك. تكلفة البحث والصراعات تيجي بعد القاعدة.",
    "explain": [
      "Direct: للبلوك Line واحدة محتملة.",
      "Fully associative: أي Line مرشحة.",
      "Set-associative: Set واحدة للبلوك وأي Way جوّه الـSet دي."
    ],
    "answer": [
      "Direct: one predetermined line per block.",
      "Fully associative: any cache line.",
      "Set-associative: one selected set; any line within that set."
    ],
    "case": null,
    "topic": "cache-mapping",
    "lecture": "3",
    "pairs": [
      {
        "term": "Direct",
        "ar": "للبلوك Line واحدة محتملة.",
        "en": "one predetermined line per block."
      },
      {
        "term": "Fully associative",
        "ar": "أي Line مرشحة.",
        "en": "any cache line."
      },
      {
        "term": "Set-associative",
        "ar": "Set واحدة للبلوك وأي Way جوّه الـSet دي.",
        "en": "one selected set; any line within that set."
      }
    ]
  },
  {
    "number": "4.5",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "For a direct-mapped cache, a main memory address is viewed as consisting of three fields. List and define the three fields."
      }
    ],
    "task": "الـTag لوحده مش عنوان البلوك بالكامل في Direct: الـIndex معاه بيميز البلوك.",
    "explain": [
      "Tag: يميّز البلوك الحقيقي بين البلوكات اللي ممكن تتنافس على نفس الخط.",
      "Line field: يختار الـLine الوحيدة.",
      "Word/byte offset: يختار العنصر جوّه البلوك."
    ],
    "answer": [
      "Tag identifies the memory block among those eligible for the indexed line.",
      "Line index selects the unique cache line.",
      "Word/byte offset selects the item within the block."
    ],
    "case": null,
    "topic": "cache-mapping",
    "lecture": "3",
    "pairs": [
      {
        "term": "Tag",
        "ar": "يميّز البلوك الحقيقي بين البلوكات اللي ممكن تتنافس على نفس الخط.",
        "en": "Tag identifies the memory block among those eligible for the indexed line."
      },
      {
        "term": "Line index",
        "ar": "Line field: يختار الـLine الوحيدة.",
        "en": "Line index selects the unique cache line."
      },
      {
        "term": "Offset",
        "ar": "Word/byte offset: يختار العنصر جوّه البلوك.",
        "en": "Word/byte offset selects the item within the block."
      }
    ]
  },
  {
    "number": "4.6",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "For an associative cache, a main memory address is viewed as consisting of two fields. List and define the two fields."
      }
    ],
    "task": "مفيش خانة Lines ثابتة يتاخد رقمها من العنوان.",
    "explain": [
      "Tag: رقم البلوك أو الجزء اللي يعرّفه، نقارنه بالـTags الصالحة.",
      "Offset: المكان المطلوب داخل البلوك. مفيش Line Index لأن أي خط مسموح."
    ],
    "answer": [
      "Tag identifies the main-memory block and is compared against valid cache tags.",
      "Word/byte offset selects an item in the block. There is no line index."
    ],
    "case": null,
    "topic": "cache-mapping",
    "lecture": "3",
    "pairs": [
      {
        "term": "Tag",
        "ar": "رقم البلوك أو الجزء اللي يعرّفه، نقارنه بالـTags الصالحة.",
        "en": "Tag identifies the main-memory block and is compared against valid cache tags."
      },
      {
        "term": "Offset",
        "ar": "المكان المطلوب داخل البلوك. مفيش Line Index لأن أي خط مسموح.",
        "en": "Word/byte offset selects an item in the block. There is no line index."
      }
    ]
  },
  {
    "number": "4.7",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "For a set-associative cache, a main memory address is viewed as consisting of three fields. List and define the three fields."
      }
    ],
    "task": "الـSet Index مش بيحدد الـWay؛ بنعرف الـWay اللي فيها Hit من مطابقة الـTag.",
    "explain": [
      "Tag: نطابقه بين Ways المجموعة المحددة.",
      "Set index: يحدد أنهي مجموعة هنفتش فيها.",
      "Offset: يختار الـWord أو الـByte من البلوك اللي اتطابق."
    ],
    "answer": [
      "Tag identifies the block among candidates in the selected set.",
      "Set index selects the set whose ways are searched.",
      "Offset selects the desired word or byte within the block."
    ],
    "case": null,
    "topic": "cache-mapping",
    "lecture": "3",
    "pairs": [
      {
        "term": "Tag",
        "ar": "نطابقه بين Ways المجموعة المحددة.",
        "en": "Tag identifies the block among candidates in the selected set."
      },
      {
        "term": "Set index",
        "ar": "يحدد أنهي مجموعة هنفتش فيها.",
        "en": "Set index selects the set whose ways are searched."
      },
      {
        "term": "Offset",
        "ar": "يختار الـWord أو الـByte من البلوك اللي اتطابق.",
        "en": "Offset selects the desired word or byte within the block."
      }
    ]
  },
  {
    "number": "4.8",
    "chapter": 4,
    "page": 3,
    "blocks": [
      {
        "text": "What is the distinction between spatial locality and temporal locality?"
      }
    ],
    "task": "قريب في المكان غير نفس المكان بيتكرر في الزمن.",
    "explain": [
      "Temporal: نفس العنصر اتستخدم قريب فنتوقع نحتاجه تاني.",
      "Spatial: العناوين المجاورة مرشحة تتستخدم، حتى لو ما كررناش نفس العنصر."
    ],
    "answer": [
      "Spatial: addresses near a referenced address are likely to be referenced soon.",
      "Temporal: the same referenced item is likely to be referenced again soon."
    ],
    "case": null,
    "topic": "cache-locality",
    "lecture": "3",
    "pairs": [
      {
        "term": "Spatial locality",
        "ar": "بعد عنوان، عناوين قريبة منه غالبًا تتزار.",
        "en": "Nearby locations are likely to be referenced soon."
      },
      {
        "term": "Temporal locality",
        "ar": "العنصر اللي اتستخدم قريب غالبًا يرجع يتستخدم.",
        "en": "A recently used item is likely to be used again soon."
      }
    ]
  },
  {
    "number": "5.1",
    "chapter": 5,
    "page": 3,
    "blocks": [
      {
        "text": "What are the key properties of semiconductor memory?"
      }
    ],
    "task": "ابدأ بالحالتين ثم الكتابة والقراية. القدرة على الـRefresh مش صفة لازمة لكل الأنواع.",
    "explain": [
      "الـCell عندها حالتين نقدر نميّزهم كصفر وواحد.",
      "نقدر نضبط الحالة عند الكتابة ونحسّ بيها عند القراءة. مش لازم كل Cell تحتاج Refresh."
    ],
    "answer": [
      "Two distinguishable states represent 0 and 1. The cell can be set to a state and sensed to read that state."
    ],
    "case": null,
    "topic": "cell",
    "lecture": "4",
    "pairs": [
      {
        "term": "",
        "ar": "الـCell عندها حالتين نقدر نميّزهم كصفر وواحد.\nنقدر نضبط الحالة عند الكتابة ونحسّ بيها عند القراءة. مش لازم كل Cell تحتاج Refresh.",
        "en": "Two distinguishable states represent 0 and 1. The cell can be set to a state and sensed to read that state."
      }
    ]
  },
  {
    "number": "5.2",
    "chapter": 5,
    "page": 3,
    "blocks": [
      {
        "text": "What are two interpretations of the term random-access memory?"
      }
    ],
    "task": "ROM ممكن تتقري Random Access بمعنى طريقة الوصول، لكن مش RAM بمعنى الذاكرة القابلة للكتابة بسهولة.",
    "explain": [
      "المعنى الأول طريقة وصول: نقدر نختار المكان بالعنوان من غير مرور على اللي قبله.",
      "المعنى المعتاد كاسم جهاز: RAM سهلة القراءة والكتابة، وأنواع DRAM وSRAM هنا متطايرة. ROM قد تدعم الوصول العشوائي بمعنى الطريقة."
    ],
    "answer": [
      "An access method: an address selects a location with approximately independent access time.",
      "A conventional device term: readily readable/writable, usually volatile semiconductor memory (RAM)."
    ],
    "case": null,
    "topic": "cell",
    "lecture": "4",
    "pairs": [
      {
        "term": "Access method",
        "ar": "المعنى الأول طريقة وصول: نقدر نختار المكان بالعنوان من غير مرور على اللي قبله.",
        "en": "An access method: an address selects a location with approximately independent access time."
      },
      {
        "term": "Device class",
        "ar": "المعنى المعتاد كاسم جهاز: RAM سهلة القراءة والكتابة، وأنواع DRAM وSRAM هنا متطايرة. ROM قد تدعم الوصول العشوائي بمعنى الطريقة.",
        "en": "A conventional device term: readily readable/writable, usually volatile semiconductor memory (RAM)."
      }
    ]
  },
  {
    "number": "5.3",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "What is the difference between DRAM and SRAM in terms of application?"
      }
    ],
    "task": "اربط الاستخدام بسبب واضح: سعة وتكلفة مقابل زمن وصول.",
    "explain": [
      "DRAM كثيفة وأرخص لكل Bit؛ مناسبة للـMain Memory الكبيرة.",
      "SRAM أسرع وأغلى؛ مناسبة للـCache الأصغر."
    ],
    "answer": [
      "High-density, lower-cost DRAM is normally used for main memory. Faster, costlier SRAM is normally used for cache."
    ],
    "case": null,
    "topic": "ram-types",
    "lecture": "4",
    "pairs": [
      {
        "term": "DRAM",
        "ar": "الكثافة العالية والتكلفة الأقل يخلوها مناسبة للذاكرة الرئيسية.",
        "en": "DRAM is typically used for main memory."
      },
      {
        "term": "SRAM",
        "ar": "السرعة أهم من السعة في الكاش؛ ده يناسب SRAM.",
        "en": "SRAM is typically used for cache."
      }
    ]
  },
  {
    "number": "5.4",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "What is the difference between DRAM and SRAM in terms of characteristics such as speed, size, and cost?"
      }
    ],
    "task": "Size هنا وضّح إنك بتتكلم عن مساحة الـCell أو الكثافة، مش إن كل شريحة DRAM أبعاد جسمها أكبر.",
    "explain": [
      "Speed: SRAM أسرع عادة.",
      "Cell size and density: خلية DRAM أصغر، فكثافتها أعلى.",
      "Cost: DRAM أرخص لكل Bit؛ ومحتاجة Refresh. الاتنين محتاجين Power للاحتفاظ بالقيمة."
    ],
    "answer": [
      "DRAM: slower, smaller cell/higher density, lower cost per bit, requires refresh.",
      "SRAM: faster, larger cell/lower density, higher cost per bit, no periodic refresh. Both are volatile."
    ],
    "case": null,
    "topic": "ram-types",
    "lecture": "4",
    "pairs": [
      {
        "term": "Speed",
        "ar": "في المقارنة المعتادة SRAM أسرع.",
        "en": "SRAM is faster than DRAM."
      },
      {
        "term": "Cell size and density",
        "ar": "خلية DRAM أصغر؛ نفس المساحة تقدر تشيل Bits أكتر.",
        "en": "DRAM has smaller cells and higher density."
      },
      {
        "term": "Cost and refresh",
        "ar": "DRAM أرخص لكل Bit لكنها تحتاج Refresh. الاتنين متطايرين.",
        "en": "DRAM costs less per bit and needs refresh. Both are volatile."
      }
    ]
  },
  {
    "number": "5.5",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "Explain why one type of RAM is considered to be analog and the other digital."
      }
    ],
    "task": "الاختلاف في التخزين الفيزيائي، والاتنين بيقدّموا Digital Data.",
    "explain": [
      "في DRAM اللي محفوظ كمية شحنة مستمرة؛ الـSense Circuit يحسمها كبت.",
      "في SRAM اللي محفوظ حالة واحدة من حالتين في دائرة تغذية راجعة. الاتنين يطلعوا Digital Data."
    ],
    "answer": [
      "A DRAM cell stores a continuous amount of charge that is sensed as a bit. An SRAM cell stores a bit in one of two stable circuit states."
    ],
    "case": null,
    "topic": "ram-types",
    "lecture": "4",
    "pairs": [
      {
        "term": "DRAM",
        "ar": "كمية شحنة مستمرة، والدائرة تحسّ بيها وتفسّرها كبت.",
        "en": "Charge is analog; a sense circuit interprets it as a digital bit."
      },
      {
        "term": "SRAM",
        "ar": "التخزين نفسه في واحدة من حالتين ثابتتين طول وجود الكهرباء.",
        "en": "A bistable digital circuit stores the bit."
      }
    ]
  },
  {
    "number": "5.6",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "What are some applications for ROM?"
      }
    ],
    "task": "اختار أمثلة يكون فيها المحتوى محتاج يفضل موجود بعد فصل الكهرباء.",
    "explain": [
      "اربط الأمثلة بشرط ثبات المحتوى بعد فصل الكهرباء.",
      "Boot firmware وMicroprograms وروتينات أو Lookup Tables ثابتة أمثلة مناسبة."
    ],
    "answer": [
      "Firmware/boot code, microprograms, fixed library routines, and permanent lookup tables."
    ],
    "case": null,
    "topic": "rom",
    "lecture": "4",
    "pairs": [
      {
        "term": "",
        "ar": "اربط الأمثلة بشرط ثبات المحتوى بعد فصل الكهرباء.\nBoot firmware وMicroprograms وروتينات أو Lookup Tables ثابتة أمثلة مناسبة.",
        "en": "Firmware/boot code, microprograms, fixed library routines, and permanent lookup tables."
      }
    ]
  },
  {
    "number": "5.7",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "What are the differences among EPROM, EEPROM, and flash memory?"
      }
    ],
    "task": "Flash مش متطايرة ومش UV. قارن أداة المسح وحجم الجزء اللي بيتمسح.",
    "explain": [
      "EPROM: UV يمسح الشريحة، ثم تتبرمج تاني.",
      "EEPROM: مسح كهربائي لوحدات صغيرة.",
      "Flash: مسح كهربائي غالبًا على شكل Blocks."
    ],
    "answer": [
      "EPROM: ultraviolet whole-chip erasure, then reprogramming.",
      "EEPROM: electrically erasable and rewritable in small units, traditionally bytes.",
      "Flash: electrical block erasure; well suited to dense nonvolatile storage."
    ],
    "case": null,
    "topic": "rom",
    "lecture": "4",
    "pairs": [
      {
        "term": "EPROM",
        "ar": "UV يمسح الشريحة، ثم تتبرمج تاني.",
        "en": "ultraviolet whole-chip erasure, then reprogramming."
      },
      {
        "term": "EEPROM",
        "ar": "مسح كهربائي لوحدات صغيرة.",
        "en": "electrically erasable and rewritable in small units, traditionally bytes."
      },
      {
        "term": "Flash",
        "ar": "مسح كهربائي غالبًا على شكل Blocks.",
        "en": "electrical block erasure; well suited to dense nonvolatile storage."
      }
    ]
  },
  {
    "number": "5.8",
    "chapter": 5,
    "page": 4,
    "blocks": [
      {
        "text": "Explain the function of each pin in Figure 5.3."
      }
    ],
    "task": "ما تعدّش Refresh Counter وDecoder كـPins. اتبع الأسهم اللي داخلة وخارجة من حدود الشريحة.",
    "explain": [
      "A0–A10: نفس 11 Pin تشيل رقم الصف ثم رقم العمود.",
      "RAS وCAS يحددوا توقيت مرحلتي Row وColumn.",
      "WE للكتابة وOE لتمكين الخرج.",
      "D1–D4 تنقل أربع Bits. التغذية والأرضي في النص، والـRefresh Counter صندوق داخلي مش Pin."
    ],
    "answer": [
      "A0–A10: multiplexed row and column address inputs.",
      "RAS and CAS: capture/select the row and column respectively.",
      "WE: enable a write. OE: enable the data output for a read.",
      "D1–D4: four bidirectional data bits. Vcc/Vss supply power/ground (mentioned in the text, not drawn in the figure)."
    ],
    "case": null,
    "topic": "chip-layout",
    "lecture": "4",
    "pairs": [
      {
        "term": "A0–A10",
        "ar": "نفس 11 Pin تشيل رقم الصف ثم رقم العمود.",
        "en": "multiplexed row and column address inputs."
      },
      {
        "term": "RAS and CAS",
        "ar": "RAS وCAS يحددوا توقيت مرحلتي Row وColumn.",
        "en": "capture/select the row and column respectively."
      },
      {
        "term": "WE",
        "ar": "WE للكتابة وOE لتمكين الخرج.",
        "en": "enable a write. OE: enable the data output for a read."
      },
      {
        "term": "D1–D4",
        "ar": "D1–D4 تنقل أربع Bits. التغذية والأرضي في النص، والـRefresh Counter صندوق داخلي مش Pin.",
        "en": "four bidirectional data bits. Vcc/Vss supply power/ground (mentioned in the text, not drawn in the figure)."
      }
    ]
  },
  {
    "number": "7.1",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "List three broad classifications of external, or peripheral, devices."
      }
    ],
    "task": "التقسيم مبني على الطرف الخارجي، مش سرعة الجهاز.",
    "explain": [
      "Human-readable: للتعامل مع الإنسان.",
      "Machine-readable: للتعامل مع معدات أو أجهزة.",
      "Communication: تبادل بيانات مع نظام بعيد."
    ],
    "answer": [
      "Human-readable, machine-readable, and communication devices."
    ],
    "case": null,
    "topic": "devices",
    "lecture": "5",
    "pairs": [
      {
        "term": "Human-readable",
        "ar": "واجهة مع الإنسان زي الشاشة.",
        "en": "Human-readable devices."
      },
      {
        "term": "Machine-readable",
        "ar": "واجهة مع معدات زي الحساس.",
        "en": "Machine-readable devices."
      },
      {
        "term": "Communication",
        "ar": "وسيلة اتصال بنظام بعيد.",
        "en": "Communication devices."
      }
    ]
  },
  {
    "number": "7.2",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "What is the International Reference Alphabet?"
      }
    ],
    "task": "مش كل قيمة حرف بيتطبع؛ فيه أكواد تحكّم.",
    "explain": [
      "IRA ترميز من سبع بتات، فيه 128 نمط.",
      "يشمل رموز قابلة للطباعة وControl Characters، مش 128 حرف ظاهر بالضرورة."
    ],
    "answer": [
      "IRA is a 7-bit character code with 128 code values for printable characters and control functions."
    ],
    "case": null,
    "topic": "devices",
    "lecture": "5",
    "pairs": [
      {
        "term": "",
        "ar": "IRA ترميز من سبع بتات، فيه 128 نمط.\nيشمل رموز قابلة للطباعة وControl Characters، مش 128 حرف ظاهر بالضرورة.",
        "en": "IRA is a 7-bit character code with 128 code values for printable characters and control functions."
      }
    ]
  },
  {
    "number": "7.3",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "What are the major functions of an I/O module?"
      }
    ],
    "task": "قول ناحيتي التواصل منفصلين. الـBuffer يعالج فرق السرعة مش أخطاء النقل.",
    "explain": [
      "Control and timing: تنسيق العملية وترتيبها.",
      "Processor communication: أوامر وعناوين وData وStatus ناحية المعالج.",
      "Device communication: واجهة تحكم وبيانات ناحية الجهاز.",
      "Buffering: علاج فرق السرعة.",
      "Error detection: اكتشاف وإبلاغ أخطاء، مش بالضرورة إصلاحها."
    ],
    "answer": [
      "Control and timing; processor communication; device communication; data buffering; error detection."
    ],
    "case": null,
    "topic": "io-modules",
    "lecture": "5",
    "pairs": [
      {
        "term": "Control and timing",
        "ar": "Control and timing: تنسيق العملية وترتيبها.",
        "en": "Coordinate operations."
      },
      {
        "term": "Processor communication",
        "ar": "Processor communication: أوامر وعناوين وData وStatus ناحية المعالج.",
        "en": "Accept commands, exchange data and report status to the processor."
      },
      {
        "term": "Device communication",
        "ar": "Device communication: واجهة تحكم وبيانات ناحية الجهاز.",
        "en": "Exchange device-specific control, status and data."
      },
      {
        "term": "Buffering",
        "ar": "Buffering: علاج فرق السرعة.",
        "en": "Temporarily store data across a speed mismatch."
      },
      {
        "term": "Error detection",
        "ar": "Error detection: اكتشاف وإبلاغ أخطاء، مش بالضرورة إصلاحها.",
        "en": "Detect and report errors."
      }
    ]
  },
  {
    "number": "7.4",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "List and briefly define three techniques for performing I/O."
      }
    ],
    "task": "ميّز مين بينتظر ومين بينقل؛ عدم الـPolling مش بالضرورة DMA.",
    "explain": [
      "Programmed I/O: المعالج يكرر Polling وينقل كل عنصر.",
      "Interrupt-driven: الجهاز ينبّه، لكن الـHandler لسه بتنقل البيانات.",
      "DMA: المعالج يجهّز الطلب، والمتحكم ينقل البلوك مباشرة بين الجهاز والـMemory."
    ],
    "answer": [
      "Programmed I/O: the CPU polls status and transfers each item.",
      "Interrupt-driven I/O: the device interrupts when ready; CPU/handler transfers data.",
      "DMA: the CPU initializes a controller that transfers data between the I/O module and memory."
    ],
    "case": null,
    "topic": "io-programmed",
    "lecture": "5",
    "pairs": [
      {
        "term": "Programmed I/O",
        "ar": "المعالج يكرر Polling وينقل كل عنصر.",
        "en": "the CPU polls status and transfers each item."
      },
      {
        "term": "Interrupt-driven I/O",
        "ar": "Interrupt-driven: الجهاز ينبّه، لكن الـHandler لسه بتنقل البيانات.",
        "en": "the device interrupts when ready; CPU/handler transfers data."
      },
      {
        "term": "DMA",
        "ar": "المعالج يجهّز الطلب، والمتحكم ينقل البلوك مباشرة بين الجهاز والـMemory.",
        "en": "the CPU initializes a controller that transfers data between the I/O module and memory."
      }
    ]
  },
  {
    "number": "7.5",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "What is the difference between memory-mapped I/O and isolated I/O?"
      }
    ],
    "task": "وجود عنوان للـDevice في نفس المساحة مش معناه إن الـPort خلية RAM.",
    "explain": [
      "Memory-mapped: منافذ الجهاز والـMemory في Address Space واحدة.",
      "Isolated: مساحة منافذ وأوامر I/O منفصلة. رقم المنفذ مش دليل إنه RAM."
    ],
    "answer": [
      "Memory-mapped I/O shares the memory address space and uses memory-access instructions.",
      "Isolated I/O uses a separate address space and I/O-specific instructions."
    ],
    "case": null,
    "topic": "io-programmed",
    "lecture": "5",
    "pairs": [
      {
        "term": "Memory-mapped I/O",
        "ar": "Memory-mapped: منافذ الجهاز والـMemory في Address Space واحدة.",
        "en": "Memory-mapped I/O shares the memory address space and uses memory-access instructions."
      },
      {
        "term": "Isolated I/O",
        "ar": "Isolated: مساحة منافذ وأوامر I/O منفصلة. رقم المنفذ مش دليل إنه RAM.",
        "en": "Isolated I/O uses a separate address space and I/O-specific instructions."
      }
    ]
  },
  {
    "number": "7.6",
    "chapter": 7,
    "page": 4,
    "blocks": [
      {
        "text": "When a device interrupt occurs, how does the processor determine which device issued the interrupt?"
      }
    ],
    "task": "قول إزاي الأسلوب يعرّف المصدر؛ كون فيه Request بس ما يحدّدش صاحبه لو الخط مشترك.",
    "explain": [
      "Multiple interrupt lines: الخط نفسه يميّز جهازًا أو مجموعة.",
      "Software polling: نسأل الأجهزة عن الحالة لحد ما نلاقي صاحب الطلب.",
      "Daisy chain: الاعتراف يعدّي بالترتيب والجهاز الطالب يعرّف نفسه.",
      "Bus arbitration: الوحدة تكسب الـBus وتقدّم ID أو Vector."
    ],
    "answer": [
      "Use multiple interrupt lines, software polling, daisy-chain identification (hardware polling), or bus arbitration with device identification/vectoring."
    ],
    "case": null,
    "topic": "io-interrupt",
    "lecture": "5",
    "pairs": [
      {
        "term": "Multiple interrupt lines",
        "ar": "Multiple interrupt lines: الخط نفسه يميّز جهازًا أو مجموعة.",
        "en": "Use the active line to narrow down the source."
      },
      {
        "term": "Software polling",
        "ar": "Software polling: نسأل الأجهزة عن الحالة لحد ما نلاقي صاحب الطلب.",
        "en": "Read device status to find the requester."
      },
      {
        "term": "Daisy chain",
        "ar": "Daisy chain: الاعتراف يعدّي بالترتيب والجهاز الطالب يعرّف نفسه.",
        "en": "Propagate an acknowledge; the requesting device supplies identification."
      },
      {
        "term": "Bus arbitration",
        "ar": "Bus arbitration: الوحدة تكسب الـBus وتقدّم ID أو Vector.",
        "en": "The granted module identifies itself on the bus."
      }
    ]
  },
  {
    "number": "14.1",
    "chapter": 14,
    "page": 4,
    "blocks": [
      {
        "text": "What general roles are performed by processor registers?"
      }
    ],
    "task": "الدكتور بيسأل roles، مش لستة اختصارات من غير وظيفة.",
    "explain": [
      "User-visible registers: البرنامج يستخدمها للـData والعناوين والنتائج المؤقتة.",
      "Control/status registers: تتابع التنفيذ وتحفظ حالته. السؤال عن الدور مش اسم كل Register."
    ],
    "answer": [
      "User-visible registers hold data, addresses and intermediate results, reducing memory references.",
      "Control and status registers direct execution and hold processor state for the CPU and operating system."
    ],
    "case": null,
    "topic": "processor-registers",
    "lecture": "6",
    "pairs": [
      {
        "term": "User-visible",
        "ar": "User-visible registers: البرنامج يستخدمها للـData والعناوين والنتائج المؤقتة.",
        "en": "User-visible registers hold data, addresses and intermediate results, reducing memory references."
      },
      {
        "term": "Control and status",
        "ar": "Control/status registers: تتابع التنفيذ وتحفظ حالته. السؤال عن الدور مش اسم كل Register.",
        "en": "Control and status registers direct execution and hold processor state for the CPU and operating system."
      }
    ]
  },
  {
    "number": "14.2",
    "chapter": 14,
    "page": 4,
    "blocks": [
      {
        "text": "What is the function of condition codes?"
      }
    ],
    "task": "قول إيه اللي بيتسجّل وإزاي Branch يستفيد منه. Carry مش هو Signed Overflow.",
    "explain": [
      "Condition codes بتصف خصائص ناتج زي Zero وSign وCarry وOverflow.",
      "الأوامر الشرطية تقدر تستخدمها لاتخاذ قرار. Carry غير Signed Overflow."
    ],
    "answer": [
      "Condition codes record properties of an operation result, such as zero, sign, carry or overflow, for conditional decisions."
    ],
    "case": null,
    "topic": "processor-registers",
    "lecture": "6",
    "pairs": [
      {
        "term": "",
        "ar": "Condition codes بتصف خصائص ناتج زي Zero وSign وCarry وOverflow.\nالأوامر الشرطية تقدر تستخدمها لاتخاذ قرار. Carry غير Signed Overflow.",
        "en": "Condition codes record properties of an operation result, such as zero, sign, carry or overflow, for conditional decisions."
      }
    ]
  },
  {
    "number": "14.3",
    "chapter": 14,
    "page": 4,
    "blocks": [
      {
        "text": "What is a program status word (PSW)?"
      }
    ],
    "task": "مش Register للـInstruction الحالية، ده IR.",
    "explain": [
      "PSW يجمع Flags ومعلومات حالة وتحكم، زي Interrupt Enable حسب التصميم.",
      "فرّقه عن IR اللي فيه الأمر الجاري وعن PC اللي فيه عنوان الجلب."
    ],
    "answer": [
      "A register or register field set containing processor status and control information, including condition codes and, depending on the machine, interrupt-enable and mode bits."
    ],
    "case": null,
    "topic": "processor-registers",
    "lecture": "6",
    "pairs": [
      {
        "term": "",
        "ar": "PSW يجمع Flags ومعلومات حالة وتحكم، زي Interrupt Enable حسب التصميم.\nفرّقه عن IR اللي فيه الأمر الجاري وعن PC اللي فيه عنوان الجلب.",
        "en": "A register or register field set containing processor status and control information, including condition codes and, depending on the machine, interrupt-enable and mode bits."
      }
    ]
  },
  {
    "number": "14.4",
    "chapter": 14,
    "page": 4,
    "blocks": [
      {
        "text": "Describe the data flow during the:"
      },
      {
        "text": "Fetch cycle"
      },
      {
        "text": "Interrupt cycle"
      },
      {
        "text": "Indirect cycle"
      }
    ],
    "task": "في كل سطر اكتب المصدر ثم الوجهة، وما تخلطش عنوان الـOperand بقيمته.",
    "explain": [
      "Fetch: PC إلى MAR؛ قراءة إلى MBR ثم IR، وتجهيز PC للجاي.",
      "Interrupt: احفظ Return PC والـState المطلوبة ثم حمّل عنوان الـHandler.",
      "Indirect: اقرأ من عنوان موجود في IR عشان تحصل على Effective Address، مش على قيمة الـOperand النهائية."
    ],
    "answer": [
      "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction.",
      "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction.",
      "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address."
    ],
    "case": null,
    "topic": "subcycles",
    "lecture": "6",
    "pairs": [
      {
        "term": "Fetch cycle",
        "ar": "Fetch: PC إلى MAR؛ قراءة إلى MBR ثم IR، وتجهيز PC للجاي.",
        "en": "PC → MAR; read memory → MBR → IR; advance PC to the next sequential instruction."
      },
      {
        "term": "Interrupt cycle",
        "ar": "Interrupt: احفظ Return PC والـState المطلوبة ثم حمّل عنوان الـHandler.",
        "en": "Save the return PC (and required status), set PC to the interrupt-service routine, then fetch the handler’s first instruction."
      },
      {
        "term": "Indirect cycle",
        "ar": "Indirect: اقرأ من عنوان موجود في IR عشان تحصل على Effective Address، مش على قيمة الـOperand النهائية.",
        "en": "Instruction address field → MAR; read memory → MBR; use the fetched address as the effective address."
      }
    ]
  },
  {
    "number": "14.5",
    "chapter": 14,
    "page": 4,
    "blocks": [
      {
        "text": "What are Data Hazards and Structural Hazards? Give examples."
      }
    ],
    "task": "مثال Data لازم يبيّن الاعتماد؛ مثال Structural لازم يسمي المورد المتنازع عليه.",
    "explain": [
      "Data Hazard: أمر محتاج نتيجة أمر أقدم لسه مش جاهزة؛ زي قراءة R1 قبل وصول ناتج كتابتها.",
      "Structural Hazard: مرحلتين محتاجين نفس المورد في نفس اللحظة؛ زي منفذ Memory واحد للجلب وقراءة Operand."
    ],
    "answer": [
      "Data: a later instruction needs a result not yet available (e.g., reading R1 before a preceding update is ready).",
      "Structural: concurrent stages need one resource (e.g., fetch and load compete for a single memory port)."
    ],
    "case": null,
    "topic": "pipeline",
    "lecture": "6",
    "pairs": [
      {
        "term": "Data hazard",
        "ar": "أمر محتاج نتيجة أمر أقدم لسه مش جاهزة؛ زي قراءة R1 قبل وصول ناتج كتابتها.",
        "en": "Data: a later instruction needs a result not yet available (e.g., reading R1 before a preceding update is ready)."
      },
      {
        "term": "Structural hazard",
        "ar": "مرحلتين محتاجين نفس المورد في نفس اللحظة؛ زي منفذ Memory واحد للجلب وقراءة Operand.",
        "en": "Structural: concurrent stages need one resource (e.g., fetch and load compete for a single memory port)."
      }
    ]
  },
  {
    "number": "14.6",
    "chapter": 14,
    "page": 5,
    "blocks": [
      {
        "text": "List and briefly explain various ways in which an instruction pipeline can deal with conditional branch instructions."
      }
    ],
    "task": "الجمل القصيرة أوضح من سرد خمس أسامي من غير توضيح الفكرة.",
    "explain": [
      "Multiple streams: نجهّز المسارين.",
      "Prefetch target: نجيب الهدف بدري.",
      "Loop buffer: نعيد استخدام أوامر متخزنة قريب.",
      "Branch prediction: نتوقع ونصلح لو التوقع غلط.",
      "Delayed branch: نستغل Delay Slot بأمر آمن حسب قواعد الـISA."
    ],
    "answer": [
      "Multiple streams: fetch both possible paths.",
      "Prefetch branch target: prepare target instructions early.",
      "Loop buffer: reuse buffered instructions for nearby repeated targets.",
      "Branch prediction: choose a likely path and recover on a miss.",
      "Delayed branch: schedule a safe instruction in the defined delay slot."
    ],
    "case": null,
    "topic": "branch-handling",
    "lecture": "6",
    "pairs": [
      {
        "term": "Multiple streams",
        "ar": "نجهّز المسارين.",
        "en": "fetch both possible paths."
      },
      {
        "term": "Prefetch branch target",
        "ar": "Prefetch target: نجيب الهدف بدري.",
        "en": "prepare target instructions early."
      },
      {
        "term": "Loop buffer",
        "ar": "نعيد استخدام أوامر متخزنة قريب.",
        "en": "reuse buffered instructions for nearby repeated targets."
      },
      {
        "term": "Branch prediction",
        "ar": "نتوقع ونصلح لو التوقع غلط.",
        "en": "choose a likely path and recover on a miss."
      },
      {
        "term": "Delayed branch",
        "ar": "نستغل Delay Slot بأمر آمن حسب قواعد الـISA.",
        "en": "schedule a safe instruction in the defined delay slot."
      }
    ]
  },
  {
    "number": "14.7",
    "chapter": 14,
    "page": 5,
    "blocks": [
      {
        "text": "A pipelined processor has a clock rate of 2.5 GHz and executes a program with 1.5 million instructions. The pipeline has five stages, and instructions are issued at a rate of one per clock cycle. Ignore penalties due to branch instructions and out-of-sequence executions."
      },
      {
        "text": "a. What is the speedup of this processor for this program compared to a nonpipelined processor, making the same assumptions used in Section 14.4?"
      }
    ],
    "task": "اكتب افتراضات السؤال: مراحل متساوية، مفيش Stalls، ومقارنة لنفس البرنامج. خطوات الحل كاملة في قسم المسائل.",
    "explain": [],
    "answer": [
      "1. Clock period: 0.4 ns. The nonpipelined case takes 7,500,000 cycles, or 3 ms.",
      "2. Ideal pipeline: 1,500,004 cycles including fill, or 0.6000016 ms.",
      "3. Speedup: 7,500,000 / 1,500,004 ≈ 4.999987, approximately 5×."
    ],
    "case": "sheet-147",
    "topic": "pipeline-workshop",
    "lecture": "6"
  },
  {
    "number": "20.2",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "What is the relationship between instructions and micro-operations?"
      }
    ],
    "task": "Instruction واحدة مش بالضرورة Micro-operation واحدة ولا Clock Cycle واحدة.",
    "explain": [
      "Instruction واحدة تتنفّذ بتسلسل من Micro-operations: نقل أو قراءة أو عملية ALU مثلاً.",
      "الخطوات المستقلة ممكن تتداخل لو الموارد تسمح، لكن اعتماد البيانات يفرض ترتيب."
    ],
    "answer": [
      "An instruction is implemented by a sequence of elementary operations on registers, data paths, memory or the ALU. These elementary actions are micro-operations."
    ],
    "case": null,
    "topic": "micro-ops",
    "lecture": "7",
    "pairs": [
      {
        "term": "",
        "ar": "Instruction واحدة تتنفّذ بتسلسل من Micro-operations: نقل أو قراءة أو عملية ALU مثلاً.\nالخطوات المستقلة ممكن تتداخل لو الموارد تسمح، لكن اعتماد البيانات يفرض ترتيب.",
        "en": "An instruction is implemented by a sequence of elementary operations on registers, data paths, memory or the ALU. These elementary actions are micro-operations."
      }
    ]
  },
  {
    "number": "20.3",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "What is the overall function of a processor’s control unit?"
      }
    ],
    "task": "الـCU بتنظم الشغل، مش هي اللي بتحسب الناتج بدل الـALU.",
    "explain": [
      "الـCU تدير تنفيذ الأوامر: تحدد ترتيب الـMicro-operations وتولّد إشارات تفعيلها.",
      "الـALU تنفذ الحساب؛ الـCU تنظم مين يعمل إيه وإمتى."
    ],
    "answer": [
      "It directs the execution of instructions by sequencing micro-operations and generating the control signals that make them occur."
    ],
    "case": null,
    "topic": "control-signals",
    "lecture": "7",
    "pairs": [
      {
        "term": "",
        "ar": "الـCU تدير تنفيذ الأوامر: تحدد ترتيب الـMicro-operations وتولّد إشارات تفعيلها.\nالـALU تنفذ الحساب؛ الـCU تنظم مين يعمل إيه وإمتى.",
        "en": "It directs the execution of instructions by sequencing micro-operations and generating the control signals that make them occur."
      }
    ]
  },
  {
    "number": "20.5",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "What basic tasks does a control unit perform?"
      }
    ],
    "task": "فرّق اختيار ترتيب الخطوات عن تفعيل المسار فعلًا.",
    "explain": [
      "Sequencing: اختيار ترتيب الخطوات.",
      "Execution: إصدار الإشارات اللي تخلي الخطوة تحصل بالفعل."
    ],
    "answer": [
      "Sequencing: select the correct order of micro-operations.",
      "Execution: issue the control signals needed to perform each selected micro-operation."
    ],
    "case": null,
    "topic": "control-signals",
    "lecture": "7",
    "pairs": [
      {
        "term": "Sequencing",
        "ar": "اختيار ترتيب الخطوات.",
        "en": "select the correct order of micro-operations."
      },
      {
        "term": "Execution",
        "ar": "إصدار الإشارات اللي تخلي الخطوة تحصل بالفعل.",
        "en": "issue the control signals needed to perform each selected micro-operation."
      }
    ]
  },
  {
    "number": "20.6",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "Provide a typical list of the inputs and outputs of a control unit."
      }
    ],
    "task": "الـClock دخل، والـMemory Read خرج من الـCU للـBus.",
    "explain": [
      "Inputs: Clock، محتوى IR، Flags، وإشارات من الـControl Bus.",
      "Outputs: إشارات داخلية للـRegisters والـALU وإشارات خارجية لعمليات Memory وI/O."
    ],
    "answer": [
      "Inputs: clock, IR, flags, and control signals from the external bus.",
      "Outputs: control signals for internal processor operations and for external memory/I/O operations."
    ],
    "case": null,
    "topic": "control-signals",
    "lecture": "7",
    "pairs": [
      {
        "term": "Inputs",
        "ar": "Clock، محتوى IR، Flags، وإشارات من الـControl Bus.",
        "en": "clock, IR, flags, and control signals from the external bus."
      },
      {
        "term": "Outputs",
        "ar": "إشارات داخلية للـRegisters والـALU وإشارات خارجية لعمليات Memory وI/O.",
        "en": "control signals for internal processor operations and for external memory/I/O operations."
      }
    ]
  },
  {
    "number": "20.7",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "List three types of control signals."
      }
    ],
    "task": "دي ثلاث فئات وظيفية. Data وAddress وControl أنواع Bus Lines مش إجابة السؤال ده.",
    "explain": [
      "إشارة تختار وظيفة للـALU.",
      "إشارة تفتح Data Path داخلي.",
      "إشارة على الـSystem Bus أو واجهة خارجية. دي غير أسماء Data/Address/Control Lines."
    ],
    "answer": [
      "Signals activating ALU functions; signals activating data paths; signals on the external bus or other external interface."
    ],
    "case": null,
    "topic": "control-signals",
    "lecture": "7",
    "pairs": [
      {
        "term": "ALU control",
        "ar": "إشارة تختار وظيفة للـALU.",
        "en": "Activate an ALU function."
      },
      {
        "term": "Datapath control",
        "ar": "إشارة تفتح Data Path داخلي.",
        "en": "Enable a data path."
      },
      {
        "term": "External control",
        "ar": "إشارة على الـSystem Bus أو واجهة خارجية. دي غير أسماء Data/Address/Control Lines.",
        "en": "Signal the external system bus or another external interface."
      }
    ]
  },
  {
    "number": "20.8",
    "chapter": 20,
    "page": 5,
    "blocks": [
      {
        "text": "Briefly explain what is meant by a hardwired implementation of a control unit."
      }
    ],
    "task": "السؤال داخل لأنه في الشيت حتى لو تفاصيل تصميم الدواير بعد ص720. فرّق Hardwired Control Unit عن Hardwired Program.",
    "explain": [
      "المنطق الثابت يعتمد على الـOpcode والتوقيت والحالة عشان يولّد Control Signals.",
      "الثابت هو طريقة توليد الإشارات، مش البرنامج نفسه. الـCPU لسه يقدر ينفّذ برامج مختلفة."
    ],
    "answer": [
      "Fixed logic circuits generate the required control signals from instruction bits, timing and current state/flags, instead of fetching a microprogram."
    ],
    "case": null,
    "topic": "control-hardware",
    "lecture": "7",
    "pairs": [
      {
        "term": "",
        "ar": "المنطق الثابت يعتمد على الـOpcode والتوقيت والحالة عشان يولّد Control Signals.\nالثابت هو طريقة توليد الإشارات، مش البرنامج نفسه. الـCPU لسه يقدر ينفّذ برامج مختلفة.",
        "en": "Fixed logic circuits generate the required control signals from instruction bits, timing and current state/flags, instead of fetching a microprogram."
      }
    ]
  },
  {
    "number": "Comment Q1",
    "chapter": 10,
    "page": null,
    "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
    "sourceLabel": "تعليق د. نبيل لاشين · محاضرة 7 نوفمبر · نقل المستخدم",
    "blocks": [
      {
        "text": "Represent the number (9.5)₁₀ in IEEE 754, 32-bit floating-point format."
      }
    ],
    "task": "حوّل القيمة للحقول الثلاثة.",
    "explain": [
      "العدد موجب، فـs صفر. 9.5 بالعشري تساوي 1001.1 بالثنائي.",
      "طبّعها إلى 1.0011 في 2 أس 3. أضف Bias 127 للأس الحقيقي.",
      "130 في 8 بتات هي 10000010. خزّن 0011 بعد الواحد الضمني ثم كمّل أصفار لحد 23 بت."
    ],
    "answer": [
      "0 10000010 00110000000000000000000"
    ],
    "case": "fp-doctor-95",
    "topic": "fp-problems",
    "lecture": "8"
  },
  {
    "number": "10.8",
    "chapter": 10,
    "page": null,
    "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
    "sourceLabel": "تعليق د. نبيل لاشين · محاضرة 7 نوفمبر · نقل المستخدم",
    "blocks": [
      {
        "text": "What are the four essential elements of a number in floating-point notation?"
      }
    ],
    "task": "عدّ عناصر الـNotation، مش الحقول المخزنة فقط.",
    "explain": [
      "Sign: يختار علامة العدد كله، مش علامة الأس.",
      "Significand: الأرقام اللي شايلة الدقة.",
      "Radix: في Binary الأساس اتنين؛ موجود في معنى الصيغة حتى لو مش متخزّن في الكلمة.",
      "Exponent: يحدد عامل القياس ومكان النقطة. المطلوب أربع عناصر للـNotation، مش ثلاث حقول مخزّنة."
    ],
    "answer": [
      "Sign: determines whether the number is positive or negative.",
      "Significand: contains the significant digits.",
      "Radix (base): the base raised to the exponent, usually implicit in the format.",
      "Exponent: scales the significand by a power of the radix."
    ],
    "case": null,
    "topic": "fp-basics",
    "lecture": "8",
    "pairs": [
      {
        "term": "Sign",
        "ar": "يختار علامة العدد كله، مش علامة الأس.",
        "en": "determines whether the number is positive or negative."
      },
      {
        "term": "Significand",
        "ar": "الأرقام اللي شايلة الدقة.",
        "en": "contains the significant digits."
      },
      {
        "term": "Radix (base)",
        "ar": "Radix: في Binary الأساس اتنين؛ موجود في معنى الصيغة حتى لو مش متخزّن في الكلمة.",
        "en": "the base raised to the exponent, usually implicit in the format."
      },
      {
        "term": "Exponent",
        "ar": "يحدد عامل القياس ومكان النقطة. المطلوب أربع عناصر للـNotation، مش ثلاث حقول مخزّنة.",
        "en": "scales the significand by a power of the radix."
      }
    ]
  },
  {
    "number": "10.9",
    "chapter": 10,
    "page": null,
    "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
    "sourceLabel": "تعليق د. نبيل لاشين · محاضرة 7 نوفمبر · نقل المستخدم",
    "blocks": [
      {
        "text": "What is the benefit of using biased representation for the exponent portion of a floating-point number?"
      }
    ],
    "task": "اشرح فائدة الـBias في تمثيل وترتيب الأسس.",
    "explain": [
      "بدل بت إشارة منفصلة للأس، نضيف Bias ثابت. الأس السالب يبقى له كود موجب صغير.",
      "لو E الأولى أصغر من التانية، إضافة نفس الـBias للاتنين تحفظ الترتيب. ده يسهّل المقارنة كأعداد unsigned. ما نعمّمش على مقارنة كل IEEE patterns كـsigned integers."
    ],
    "answer": [
      "Adding a fixed bias encodes negative and nonnegative true exponents in an unsigned field.",
      "The unsigned ordering of normal exponent codes preserves the ordering of their true exponents, simplifying exponent comparison."
    ],
    "case": null,
    "topic": "fp-basics",
    "lecture": "8",
    "pairs": [
      {
        "term": "Representation",
        "ar": "بدل بت إشارة منفصلة للأس، نضيف Bias ثابت. الأس السالب يبقى له كود موجب صغير.",
        "en": "Adding a fixed bias encodes negative and nonnegative true exponents in an unsigned field."
      },
      {
        "term": "Comparison",
        "ar": "لو E الأولى أصغر من التانية، إضافة نفس الـBias للاتنين تحفظ الترتيب. ده يسهّل المقارنة كأعداد unsigned. ما نعمّمش على مقارنة كل IEEE patterns كـsigned integers.",
        "en": "The unsigned ordering of normal exponent codes preserves the ordering of their true exponents, simplifying exponent comparison."
      }
    ]
  },
  {
    "number": "10.10",
    "chapter": 10,
    "page": null,
    "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
    "sourceLabel": "تعليق د. نبيل لاشين · محاضرة 7 نوفمبر · نقل المستخدم",
    "blocks": [
      {
        "text": "What are the differences among positive overflow, exponent overflow, and significand overflow?"
      }
    ],
    "task": "عرّف الأنواع التلاتة وبيّن متى الـCarry يكون قابل للإصلاح.",
    "explain": [
      "Positive overflow بيحكم على قيمة موجبة نهائية خرجت فوق الحد.",
      "Exponent overflow بيحكم على الأس المطلوب بعد التطبيع؛ إشارة العدد ممكن تكون سالبة أو موجبة.",
      "Significand overflow هو Carry بعد جمع الـSignificands. ممكن يتصلّح بتطبيع واحد، فمش لازم العملية النهائية تكون overflow."
    ],
    "answer": [
      "Positive overflow: a positive result is larger than the largest positive finite representable number.",
      "Exponent overflow: the required true exponent exceeds the format’s upper limit; this can occur for a positive or negative result.",
      "Significand overflow: a carry out of the leading significand position, for example when adding like-signed values. Shift right and increase the exponent; exponent overflow occurs only if the adjusted exponent is too large."
    ],
    "case": null,
    "topic": "fp-range",
    "lecture": "8",
    "pairs": [
      {
        "term": "Positive overflow",
        "ar": "Positive overflow بيحكم على قيمة موجبة نهائية خرجت فوق الحد.",
        "en": "a positive result is larger than the largest positive finite representable number."
      },
      {
        "term": "Exponent overflow",
        "ar": "Exponent overflow بيحكم على الأس المطلوب بعد التطبيع؛ إشارة العدد ممكن تكون سالبة أو موجبة.",
        "en": "the required true exponent exceeds the format’s upper limit; this can occur for a positive or negative result."
      },
      {
        "term": "Significand overflow",
        "ar": "Significand overflow هو Carry بعد جمع الـSignificands. ممكن يتصلّح بتطبيع واحد، فمش لازم العملية النهائية تكون overflow.",
        "en": "a carry out of the leading significand position, for example when adding like-signed values. Shift right and increase the exponent; exponent overflow occurs only if the adjusted exponent is too large."
      }
    ]
  },
  {
    "number": "10.11",
    "chapter": 10,
    "page": null,
    "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
    "sourceLabel": "تعليق د. نبيل لاشين · محاضرة 7 نوفمبر · نقل المستخدم",
    "blocks": [
      {
        "text": "What are the basic elements of floating-point addition and subtraction?"
      }
    ],
    "task": "رتّب المراحل الأربع واكتب وظيفة كل مرحلة.",
    "explain": [
      "في الطرح اقلب إشارة Y عشان تتحوّل لجمع بإشارة. بعد فحص الصفر، اشتغل على قيم finite غير صفرية.",
      "لازم الخانات تتساوى في الوزن. حرّك Significand صاحب الأس الأصغر ناحية اليمين وارفع الأس.",
      "اجمع بعد المحاذاة. لو الناتج صفر ارجع صفر.",
      "طبّع الناتج غير الصفري: Carry يحرّك يمين ويرفع الأس؛ Cancellation قد يحتاج تحريك شمال. قرّب عند حدود الدقة."
    ],
    "answer": [
      "Check zeros; for subtraction, change the sign of the second operand.",
      "Align the significands by shifting the one with the smaller exponent right and increasing its exponent.",
      "Add the signed significands (or subtract as required).",
      "Normalize the result and round to the available precision."
    ],
    "case": null,
    "topic": "fp-math",
    "lecture": "8",
    "pairs": [
      {
        "term": "Check zeros",
        "ar": "في الطرح اقلب إشارة Y عشان تتحوّل لجمع بإشارة. بعد فحص الصفر، اشتغل على قيم finite غير صفرية.",
        "en": "Check zeros; for subtraction, change the sign of the second operand."
      },
      {
        "term": "Align",
        "ar": "لازم الخانات تتساوى في الوزن. حرّك Significand صاحب الأس الأصغر ناحية اليمين وارفع الأس.",
        "en": "Align the significands by shifting the one with the smaller exponent right and increasing its exponent."
      },
      {
        "term": "Combine",
        "ar": "اجمع بعد المحاذاة. لو الناتج صفر ارجع صفر.",
        "en": "Add the signed significands (or subtract as required)."
      },
      {
        "term": "Normalize and round",
        "ar": "طبّع الناتج غير الصفري: Carry يحرّك يمين ويرفع الأس؛ Cancellation قد يحتاج تحريك شمال. قرّب عند حدود الدقة.",
        "en": "Normalize the result and round to the available precision."
      }
    ]
  }
];
  const readings = {
  "final-trace": {
    "label": "Final · 31 December 2025 · Q3(a)",
    "style": "paper",
    "blocks": [
      {
        "text": "a) Suppose a hypothetical machine with a processor contains data register, accumulator and program counter. Instructions are 16 bits long. The instruction format provides 4 bits for the opcode."
      },
      {
        "text": "Consider the following instruction:"
      },
      {
        "text": "0010: Load data from memory to AC"
      },
      {
        "text": "0001: Store AC into memory"
      },
      {
        "text": "0011: ADD operation for AC and memory, and the result is saved in AC"
      },
      {
        "table": {
          "title": "",
          "headers": [
            "Address",
            "Memory content"
          ],
          "rows": [
            [
              "500",
              "2800"
            ],
            [
              "501",
              "3801"
            ],
            [
              "502",
              "3802"
            ],
            [
              "503",
              "1803"
            ],
            [
              "",
              ""
            ],
            [
              "800",
              "0004"
            ],
            [
              "801",
              "0003"
            ],
            [
              "802",
              "0005"
            ],
            [
              "803",
              "0001"
            ]
          ]
        }
      },
      {
        "text": "Note that: The memory status in table, data and addresses are in hexadecimal. The content of PC is 500."
      },
      {
        "text": "1) Explain the fetch and execute details for first two instructions?"
      },
      {
        "text": "2) What are the final values in PC, IR, MAR, AC, and location 803?"
      }
    ],
    "clues": [
      {
        "phrase": "The content of PC is 500.",
        "role": "بداية التتبّع",
        "use": "أول Fetch يقرأ العنوان 500. من صف 500 في الجدول نعرف إن الكلمة اللي هتدخل IR هي 2800، مش قيمة 800."
      },
      {
        "phrase": "Instructions are 16 bits long. The instruction format provides 4 bits for the opcode.",
        "role": "طريقة فكّ الأمر",
        "use": "أربع بتات يعني أول خانة Hex. نفصل 2800 إلى 2 | 800. الكود 0010 في الجدول LOAD، و800 عنوان الـOperand."
      },
      {
        "phrase": "800 → 0004; 801 → 0003",
        "role": "قيم من جدول الذاكرة",
        "use": "لما ننفّذ LOAD ناخد 0004. وفي 3801، الكود 3 ADD، فنجمع 0003. وجود 800 أو 801 في الأمر لا يعني إننا بنجمع العنوان نفسه."
      },
      {
        "phrase": "for first two instructions",
        "role": "المطلوب الأول",
        "use": "اكتب لكل أمر Fetch منفصل عن Execute، ووقف أول تتبّع بعد LOAD وADD."
      },
      {
        "phrase": "final values in PC, IR, MAR, AC, and location 803",
        "role": "المطلوب التاني",
        "use": "«final» ممكن ترجع لأول أمرين أو للبرنامج كله. سمّي نقطة التوقف في الإجابة؛ هنحسب الحالتين. البند ده بيسأل كمان عن MAR وعن محتوى مكان 803."
      }
    ],
    "ref": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7"
  },
  "sheet-38": {
    "label": "Dr. Nabil Lashin · Sheet 3 · Q3.8",
    "style": "paper",
    "blocks": [
      {
        "text": "Consider a hypothetical machine with the following specifications: The instruction format is 16 bits, with 4 bits for the opcode and 12 bits for the address. Numbers are represented in 16-bit sign-and- magnitude integer format. The CPU has 3 registers: PC (Program Counter — address of instruction), IR (Instruction Register — instruction being executed), and AC (Accumulator — temporary storage)."
      },
      {
        "table": {
          "title": "PARTIAL LIST OF OPCODES",
          "headers": [
            "Binary",
            "Hex",
            "Operation"
          ],
          "rows": [
            [
              "0011",
              "3",
              "Load AC from memory"
            ],
            [
              "0100",
              "4",
              "Store AC to memory"
            ],
            [
              "0111",
              "7",
              "Add to AC from memory"
            ]
          ]
        }
      },
      {
        "table": {
          "title": "INITIAL MEMORY CONTENTS (HEX)",
          "headers": [
            "Address",
            "Contents",
            "Type"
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
          ]
        }
      },
      {
        "text": "Initial State: PC = 215H , AC = 0H (all numbers in hexadecimal)."
      },
      {
        "text": "Required: Show the contents of memory and CPU registers for 3 instruction cycles (Fetch & Execute)."
      },
      {
        "text": "Hint: See Figure 3.4 (Characteristics of a Hypothetical Machine) and Figure 3.5 (Example of Program Execution — contents of memory and registers in hexadecimal)."
      }
    ],
    "clues": [
      {
        "phrase": "4 bits for the opcode and 12 bits for the address",
        "role": "تنسيق الـWord",
        "use": "أول خانة Hex تختار العملية. آخر تلات خانات عنوان، فـ3400 معناها كود 3 ومكان 400."
      },
      {
        "phrase": "PARTIAL LIST OF OPCODES",
        "role": "المعنى من جدول السؤال",
        "use": "3 هنا LOAD، و7 ADD، و4 STORE. دي مش أكواد مثال المحاضرة ولا أكواد الفاينل."
      },
      {
        "phrase": "PC = 215H , AC = 0H",
        "role": "البداية",
        "use": "ابدأ عند 215؛ الـAC قبل التحميل صفر. من الجدول M[215] أمر، بينما M[400] محتوى هنقراه أثناء التنفيذ."
      },
      {
        "phrase": "3 instruction cycles (Fetch & Execute)",
        "role": "شكل ورقة الإجابة",
        "use": "ثلاث دورات يعني ست لقطات: بعد Fetch وبعد Execute لكل أمر. دوّن الذاكرة حتى في السطر اللي ما اتغيرتش فيه."
      }
    ],
    "ref": "materials/arch/COA_Dr_Question_Sheets.pdf#page=2"
  },
  "sheet-39": {
    "label": "Dr. Nabil Lashin · Sheet 3 · Q3.9",
    "style": "paper",
    "blocks": [
      {
        "text": "Consider a system with three I/O devices: a printer, a disk, and a communications line, with increasing priorities of 1, 3, and 6, respectively. A user program begins at t = 0 . At t = 6 , a printer interrupt occurs; at t = 9 , a communications interrupt occurs; and at t = 18 , a disk interrupt occurs. Each ISR needs 10 time units to complete its task. The user program needs 20 time units to finish."
      },
      {
        "text": "Required:"
      },
      {
        "text": "1. Calculate the time at which each ISR begins and ends."
      },
      {
        "text": "2. Calculate the total time taken by the user program."
      },
      {
        "text": "3. Repeat the problem if all interrupts have equal priorities."
      },
      {
        "text": "Hint: See Figure 3.14 (Example Time Sequence of Multiple Interrupts)."
      }
    ],
    "clues": [
      {
        "phrase": "printer, a disk, and a communications line, with increasing priorities of 1, 3, and 6, respectively",
        "role": "الأولوية",
        "use": "اربط الأرقام بالأسماء بنفس ترتيب respectively: Printer=1، Disk=3، Communications=6. رتّب بالخدمة مش بأسماء الأجهزة."
      },
      {
        "phrase": "At t = 6 … at t = 9 … at t = 18",
        "role": "أوقات وصول",
        "use": "دي مش أوقات بداية مؤكدة. اكتب اللي وصل، وبعدين قارن أولويته باللي شغّال في اللحظة دي."
      },
      {
        "phrase": "Each ISR needs 10 time units … The user program needs 20",
        "role": "وقت شغل فعلي",
        "use": "احسب عشر وحدات تنفيذ لكل ISR وعشرين للـUser. لو حد اتقطع احفظ الوقت الباقي بدل ما تبدأ عدّه من الصفر."
      },
      {
        "phrase": "begins and ends … total time … equal priorities",
        "role": "ثلاثة مطالب",
        "use": "هات أول Start وآخر End، واحسب الزمن من البداية لحد نهاية الـUser، ثم أعد الجدولة من الصفر للأولويات المتساوية."
      }
    ],
    "ref": "materials/arch/COA_Dr_Question_Sheets.pdf#page=3"
  },
  "sheet-147": {
    "label": "Dr. Nabil Lashin · Sheet 14 · Q14.7",
    "style": "paper",
    "blocks": [
      {
        "text": "A pipelined processor has a clock rate of 2.5 GHz and executes a program with 1.5 million instructions. The pipeline has five stages, and instructions are issued at a rate of one per clock cycle. Ignore penalties due to branch instructions and out-of-sequence executions."
      },
      {
        "text": "a. What is the speedup of this processor for this program compared to a nonpipelined processor, making the same assumptions used in Section 14.4?"
      }
    ],
    "clues": [
      {
        "phrase": "clock rate of 2.5 GHz",
        "role": "التوقيت",
        "use": "هنحوّل التردد لزمن دورة لو محتاجين الأزمنة. ينفع كمان نقارن عدد الدورات لأن التردد واحد في الحالتين."
      },
      {
        "phrase": "1.5 million instructions … five stages",
        "role": "حجم البرنامج وعمق المسار",
        "use": "اكتب n = 1,500,000 وk = 5. ما تخلطش عدد الأوامر بعدد المراحل."
      },
      {
        "phrase": "one per clock cycle. Ignore penalties",
        "role": "فرض التشغيل",
        "use": "واحدة تدخل كل Cycle، لكن أول نتيجة لسه محتاجة ملء المراحل. مش هنضيف دورات تعطيل."
      },
      {
        "phrase": "speedup … compared to a nonpipelined processor",
        "role": "المطلوب",
        "use": "احسب baseline من غير تداخل، ثم زمن الـPipeline، واقسم الأول على التاني. النتيجة نسبة مش زمن."
      }
    ],
    "ref": "materials/arch/COA_Dr_Question_Sheets.pdf#page=5"
  },
  "cache-final": {
    "label": "Final · 31 December 2025 · Q4(b)",
    "style": "paper",
    "blocks": [
      {
        "text": "b) Consider a cache memory with 1024 bytes and main memory with 8192 bytes. If the memory is divided into 512 blocks, then"
      },
      {
        "text": "1) What is the size of each block (in bytes)?"
      },
      {
        "text": "2) How many lines in the cache?"
      },
      {
        "text": "3) Using direct mapping, what is the size of tag in bits?"
      }
    ],
    "clues": [
      {
        "phrase": "main memory with 8192 bytes … divided into 512 blocks",
        "role": "أول معطيين ليهم علاقة",
        "use": "الـ512 تخص تقسيم Main Memory. اقسم 8192 على 512 عشان تجيب حجم البلوك."
      },
      {
        "phrase": "cache memory with 1024 bytes",
        "role": "المعطى اللي هنستخدمه بعد كده",
        "use": "بعد ما عرفت حجم البلوك، كل Cache Line بتشيله؛ اقسم 1024 على حجم البلوك."
      },
      {
        "phrase": "Using direct mapping … tag in bits",
        "role": "المطلوب الأخير",
        "use": "بافتراض Byte addressing، طلع طول العنوان، اطرح منه عدد Line Bits وOffset Bits. السؤال طلب bits مش عدد Tags."
      }
    ],
    "ref": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7"
  },
  "jan25-cache": {
    "label": "Final · 5 January 2025 · Q42–Q44",
    "style": "paper",
    "blocks": [
      {
        "text": "42) Consider a cache memory with 1024 bytes and main memory with 8096 bytes. If the memory is divided into 512 blocks, then what is the size of each block (in bytes)"
      },
      {
        "text": "a) 2     b) 8     c) 64     d) 16"
      },
      {
        "text": "43) For Problem 42, how many lines in the cache"
      },
      {
        "text": "a) 8     b) 64     c) 2     d) 16"
      },
      {
        "text": "44) For problem 42, Using Direct mapping, the size of tag bits is"
      },
      {
        "text": "a) 13     b) 6     c) 9     d) 3"
      }
    ],
    "clues": [
      {
        "phrase": "8096 bytes … 512 blocks",
        "role": "اختبار المعطيات",
        "use": "هنا الرقم المطبوع 8096 فعلًا. القسمة لازم تدّي حجم صحيح بالـBytes؛ لو ما حصلش، نبين التعارض بدل ما نقرّب."
      },
      {
        "phrase": "For Problem 42",
        "role": "تتابع الأسئلة",
        "use": "43 و44 معتمدين على إجابة 42، فمينفعش نقدّم إجابة رقمية نهائية من غير ما نذكر الفرض."
      },
      {
        "phrase": "Using Direct mapping",
        "role": "الطريقة المطلوبة",
        "use": "في الحل المشروط على 8192، اقسم العنوان Tag / line / offset. ده مش تصحيح رسمي للورقة."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=3"
  },
  "cache-tiny": {
    "label": "Slide 15 · printed example",
    "style": "example",
    "blocks": [
      {
        "text": "Suppose we have 16 byte Main Memory and 4 byte cache"
      },
      {
        "practice": "Using the slide’s one-byte lines, map address 4."
      }
    ],
    "clues": [
      {
        "phrase": "16 byte Main Memory",
        "role": "عرض العنوان",
        "use": "بما إن المثال Byte-addressed، هنختار بين 16 مكان."
      },
      {
        "phrase": "4 byte cache",
        "role": "عدد الخطوط",
        "use": "الجدول في السلايد بيعرض أربع خانات، Byte واحدة في كل Line. ده سبب وجود Index من غير Offset."
      },
      {
        "phrase": "address 4",
        "role": "المطلوب التدريبي",
        "use": "هنطبّق قاعدة السلايد على العنوان 4؛ ده تطبيق على المثال مش سؤال مستقل مطبوع."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Slides.pdf#page=15"
  },
  "cache-ways": {
    "label": "Slides 17 and 20 · original example statements",
    "style": "example",
    "blocks": [
      {
        "text": "Suppose we have 4 GB of memory. To address it we need 32 bits."
      },
      {
        "text": "If it is made into 64 byte blocks, the last (lsb) six bits (000000) will be used to indicate byte offsets, 000 001 010 011 100…111111)."
      },
      {
        "text": "If we have 32KB of Cache, we will have 512 lines (divide 2^15 by 2^6 which gives us 2^9)."
      },
      {
        "text": "The number of cache lines are divided into sets. In the previous example we had 512 lines. We will make 128 sets of 4 lines each."
      },
      {
        "practice": "Compare the address fields for direct, fully associative and four-way set-associative placement."
      }
    ],
    "clues": [
      {
        "phrase": "4 GB of memory",
        "role": "عرض عنوان الـByte",
        "use": "نستخدم 32 بت للعنوان زي ما السلايد محدد."
      },
      {
        "phrase": "64 byte blocks",
        "role": "حجم البلوك",
        "use": "منه نطلع Offset Bits، وهو ثابت في الطرق التلاتة."
      },
      {
        "phrase": "32KB of Cache … 4 lines each",
        "role": "الفهرس حسب الطريقة",
        "use": "اقسم الكاش على حجم الخط. لو Four-way اقسم الخطوط على 4 قبل ما تحسب Bits المجموعة."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Slides.pdf#page=17"
  },
  "cache-address-example": {
    "label": "Slide 18 · original address",
    "style": "example",
    "blocks": [
      {
        "text": "Memory 4Gb 32bit address. We need to make 3 fields:tag, Index, offset."
      },
      {
        "text": "Given an address of 1010 1100 1011 0011 0101 1000 0101 1110"
      },
      {
        "practice": "Decode the address with the cache geometry given in slides 17–20."
      }
    ],
    "clues": [
      {
        "phrase": "1010 1100 1011 0011 0101 1000 0101 1110",
        "role": "العنوان الفعلي",
        "use": "كل أربع Bits خانة Hex، فيبقى ACB3585E. دي قيمة العنوان مش سعة الذاكرة."
      },
      {
        "phrase": "tag, Index, offset",
        "role": "المطلوب",
        "use": "نحدد عرض الحقول أولًا ثم نقرا القيم نفسها. تطبيق الطرق الأخرى مقارنة إضافية مبنية على أمثلة السلايدات 17–20."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Slides.pdf#page=18"
  },
  "cache-i7": {
    "label": "Slide 21 · Example problems",
    "style": "slide-question",
    "blocks": [
      {
        "text": "Now let’s try some examples (say, Intel I7):"
      },
      {
        "text": "Memory Address Size: 64 bits (can access 16 exabytes)"
      },
      {
        "text": "Cache Size: 8 MB (8,388,608 bytes), each line of 64 bytes."
      },
      {
        "text": "Calculate Tag, Index and Offset for Direct Mapping."
      }
    ],
    "clues": [
      {
        "phrase": "Memory Address Size: 64 bits",
        "role": "عرض العنوان",
        "use": "الـ64 مكتوبة كعدد bits للعنوان، مش حجم بلوك."
      },
      {
        "phrase": "8 MB (8,388,608 bytes), each line of 64 bytes",
        "role": "عدد الخطوط",
        "use": "اقسم سعة الكاش بالبايت على حجم الخط بالبايت."
      },
      {
        "phrase": "Calculate Tag, Index and Offset for Direct Mapping.",
        "role": "المطلوب",
        "use": "ابدأ بـDirect. السلايد بيكمل بمقارنة 8-way وFully associative ففصلناهم كحالتين تانيين."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Slides.pdf#page=21"
  },
  "cache-64k": {
    "label": "Slide 21 · Another Example",
    "style": "slide-question",
    "blocks": [
      {
        "text": "Another Example: RAM 4GB. Cache 64KB, Block/line size: 64 bytes."
      },
      {
        "text": "Find Tag Index and offset for Direct, 4-way set associative, and associative"
      }
    ],
    "clues": [
      {
        "phrase": "RAM 4GB",
        "role": "عرض العنوان",
        "use": "حوّل السعة لعدد عناوين Byte، ومنه عدد البتات."
      },
      {
        "phrase": "Cache 64KB, Block/line size: 64 bytes",
        "role": "هندسة الكاش",
        "use": "احسب عدد الـLines وحجم Offset."
      },
      {
        "phrase": "Direct, 4-way set associative, and associative",
        "role": "ثلاث إجابات",
        "use": "اسأل فين البلوك يقدر يتحط في كل طريقة. في Fully associative مفيش Index."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Slides.pdf#page=21"
  },
  "address-bits": {
    "label": "Past papers · separate question wordings",
    "style": "paper",
    "blocks": [
      {
        "text": "A memory with a size of 256 bytes; has how many address bits?"
      },
      {
        "text": "A memory with a size of 4-Kbytes; has ……… address bits"
      },
      {
        "text": "A memory with a size of 64-Kbytes; has …… address bits"
      }
    ],
    "clues": [
      {
        "phrase": "size … bytes",
        "role": "عدد الأماكن",
        "use": "نفترض Byte-addressable. السعة بالـBytes تدينا عدد الأماكن المختلفة."
      },
      {
        "phrase": "Kbytes",
        "role": "وحدة السعة",
        "use": "في أسئلة المقرر K ثنائية؛ حوّلها لـBytes قبل ما تعدّ البتات."
      },
      {
        "phrase": "address bits",
        "role": "المطلوب",
        "use": "اختار أقل عدد Bits يميّز الأماكن كلها. في الصياغة العكسية اللي بتدي عدد الـLines اعمل العكس."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=6"
  },
  "opcode-count": {
    "label": "Mid 2022 · Q12 / Final 2020–21 · Q19",
    "style": "paper",
    "blocks": [
      {
        "text": "If the op-code of the instruction format is 4-bits wide, then the number of different instructions is"
      },
      {
        "text": "A machine with 3-bits op-code, its architecture has up to ……… different instructions"
      }
    ],
    "clues": [
      {
        "phrase": "op-code … bits",
        "role": "المعطى",
        "use": "عرض الحقل بيديك عدد الأنماط الممكنة، مش طول الـOperand."
      },
      {
        "phrase": "number of different instructions / up to",
        "role": "المطلوب",
        "use": "عدّ اختيارين لكل Bit. الأربع Bits تخص سؤال، والتلاتة تخص سؤال تاني."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=17"
  },
  "bus-units": {
    "label": "Final Jan 2024 · Q23",
    "style": "paper",
    "blocks": [
      {
        "text": "If the the width of the address bus is 4 lines, and the data bus is 12 lines; the memory word length is"
      }
    ],
    "clues": [
      {
        "phrase": "address bus is 4 lines",
        "role": "حد العنونة",
        "use": "ده عدد اختيارات العناوين، مش طول محتوى الـWord."
      },
      {
        "phrase": "data bus is 12 lines",
        "role": "عرض النقل",
        "use": "في نموذج الورقة الكلمة بتتنقل مرة واحدة، فالمطلوب مرتبط بعرض الـData Bus."
      },
      {
        "phrase": "memory word length",
        "role": "المطلوب",
        "use": "ما تخلطش مثال الفاينل بمثال المحاضرة عن عدد النقلات لجلب أمر 64 بت فوق باص 32 بت."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=8"
  },
  "cache-average": {
    "label": "Book · Example 4.1 and Final Jan 2025 · Q15",
    "style": "example",
    "blocks": [
      {
        "text": "Suppose that the processor has access to two levels of memory. Level 1 contains 1000 words and has an access time of 0.01 μs; level 2 contains 100,000 words and has an access time of 0.1 μs."
      },
      {
        "text": "In our example, suppose 95% of the memory accesses are found in the first level."
      },
      {
        "text": "If the hit ratio is 100% in cache memory, the average access time will be equal to"
      }
    ],
    "clues": [
      {
        "phrase": "95% … in the first level",
        "role": "احتمال Hit",
        "use": "يبقى 5% من الطلبات Miss. ما ناخدش متوسط الزمنين بالتساوي."
      },
      {
        "phrase": "0.01 μs … 0.1 μs",
        "role": "زمن كل فرع",
        "use": "في نموذج الكتاب، الـMiss يدفع الوصول للمستوى الأبطأ ثم الوصول للمستوى الأول. الوحدات ميكروثانية."
      },
      {
        "phrase": "hit ratio is 100%",
        "role": "تغيير في سؤال الورقة",
        "use": "دلوقتي فرع Miss احتماله صفر. متستخدمش نسبة 95% بتاعة المثال هنا."
      }
    ],
    "ref": "materials/arch/Arch_Ch04_Book.pdf#page=7"
  },
  "nine-pipeline": {
    "label": "Final 2022 · Q38",
    "style": "paper",
    "blocks": [
      {
        "text": "The total time required for a pipeline with k stages (assuming each stage needs T time) to execute n-instructions"
      }
    ],
    "clues": [
      {
        "phrase": "k stages",
        "role": "زمن أول نتيجة",
        "use": "أول أمر يحتاج k فترات مرحلة."
      },
      {
        "phrase": "n-instructions",
        "role": "عدد النتائج",
        "use": "بعد الأولى في n−1 نتيجة. في الحالة المثالية كل نتيجة إضافية تحتاج T."
      },
      {
        "phrase": "total time",
        "role": "المطلوب",
        "use": "اكتب الصيغة أولًا، وبعدها طبّق على 6 مراحل و9 أوامر في شكل 14.10. الأرقام دي من شكل الكتاب مش من نص سؤال الفاينل."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=21"
  },
  "fp-encode-7125": {
    "label": "Final Jan 2025 · Q58",
    "style": "paper",
    "blocks": [
      {
        "text": "Convert the binary number (0111.001) into IEEE 754 32-bit floating representation"
      }
    ],
    "clues": [
      {
        "phrase": "binary number (0111.001)",
        "role": "المعطى",
        "use": "النقطة Binary أصلًا. نطبّع العدد ونحسب كام خانة اتحركت."
      },
      {
        "phrase": "IEEE 754 32-bit",
        "role": "اختيار الصيغة",
        "use": "البنود 1/8/23، والـBias 127. متستخدمش مدى النموذج المبسّط."
      },
      {
        "phrase": "Convert",
        "role": "المطلوب",
        "use": "اكتب s ثم e ثم F؛ مش كفاية تكتب القيمة بالعشري."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=4"
  },
  "fp-decode-finals": {
    "label": "Final Jan 2024 · Q57–Q59 / Final Jan 2025 · Q53–Q55",
    "style": "paper",
    "blocks": [
      {
        "text": "57) “0 10010010 10100000000000000000000” is a typical 32-bits floating point number, what is the value of its exponent."
      },
      {
        "text": "58) For the number in Question 57, what is the value of its significand?"
      },
      {
        "text": "59) The number in problem 57 is"
      },
      {
        "text": "53) “0 00110011 00100000000000000000000” is a typical 32-bits floating point number, what is the value of its exponent."
      },
      {
        "text": "54) For the number in Question 53, what is the value of its significand?"
      },
      {
        "text": "55) The number in problem 53 is"
      }
    ],
    "clues": [
      {
        "phrase": "0 10010010 101… / 0 00110011 001…",
        "role": "الحالات دي ورقتين",
        "use": "افصل كل نمط إلى إشارة وأس وFraction؛ ما تركبش حقل من ورقة على التانية."
      },
      {
        "phrase": "value of its exponent",
        "role": "أول مطلوب",
        "use": "فرّق الرقم المخزّن e عن E الحقيقي. هنفسر e كـUnsigned ونطرح 127."
      },
      {
        "phrase": "value of its significand … The number",
        "role": "باقي المطلوب",
        "use": "رجّع 1 قبل النقطة لأن الحقل مش محجوز، ثم اضرب بالأس الحقيقي وحط الإشارة."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=10"
  },
  "fp-bias20": {
    "label": "Final Jan 2023 · Q34",
    "style": "paper",
    "blocks": [
      {
        "text": "To represent the number 1.6328125 × 2²⁰ in the IEEE 754, 32-bit format, the biased exponent is"
      }
    ],
    "clues": [
      {
        "phrase": "1.6328125 × 2²⁰",
        "role": "أس حقيقي جاهز",
        "use": "الـSignificand بين واحد واتنين، فالصيغة Normal والأس الحقيقي 20."
      },
      {
        "phrase": "biased exponent",
        "role": "المطلوب",
        "use": "المطلوب حقل e مش البتات بعد العلامة؛ أضف 127 ثم اكتب بثمان bits."
      },
      {
        "phrase": "Figure 10.18",
        "role": "تكملة من الكتاب",
        "use": "حالات الإشارة والأس السالب من شكل الكتاب، مش بنود زيادة مكتوبة في سؤال الامتحان."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=15"
  },
  "fp-263": {
    "label": "Final 2022 · Q29 / Final Jan 2023 · Q4",
    "style": "paper",
    "blocks": [
      {
        "text": "(263.3)₁₀ = (100000111.01001100110011)₂; in (floating point) normalized form is"
      },
      {
        "text": "(263.3)₁₀ = (100000111.01001100110011)₂, represented in IEEE 754 format, has a significand"
      }
    ],
    "clues": [
      {
        "phrase": "normalized form",
        "role": "الاختيار الأول",
        "use": "حرّك النقطة بعد أول 1 وعدّ كام مكان؛ العدد ثنائي من البداية."
      },
      {
        "phrase": "IEEE 754 … has a significand",
        "role": "الاختيار التاني",
        "use": "بص على شكل الاختيارات: لو كلها سلاسل بتات للحقل الكسري، اكتب Trailing Fraction، ووضّح الفرق بينها وبين 1.f."
      },
      {
        "phrase": "263.3",
        "role": "فرض الدقة",
        "use": "0.3 ليس كسرًا ثنائيًا منتهيًا. تكملة الـ32 بت هنا فحص إضافي تحت فرض Round to nearest؛ مش نص سؤال آخر."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=20"
  },
  "fp-bounds": {
    "label": "Final Jan 2024 · Q28 / Q44 / Q54 / Q62",
    "style": "paper",
    "blocks": [
      {
        "text": "In typical 32-bit floating point fomat, the positive under-flow occures if the number is"
      },
      {
        "text": "In typical 32-bit floating point format, the largest positive number that can be represented is"
      },
      {
        "text": "We can represent \"0\" in the general 32-bit floating number as"
      },
      {
        "text": "In IEEE 754 32-bit floating point fomat, the exponent value ranges from"
      }
    ],
    "clues": [
      {
        "phrase": "typical … / IEEE 754",
        "role": "حدّد النموذج",
        "use": "كلمة IEEE تحجز الحقلين صفر وكل آحاد. النموذج التمهيدي في شكل 10.18 لا يحجزهم."
      },
      {
        "phrase": "largest positive / under-flow",
        "role": "الطرف المطلوب",
        "use": "أقصى finite غير Infinity. قرب الصفر فرّق بين أصغر Normal وأصغر Subnormal."
      },
      {
        "phrase": "exponent value ranges",
        "role": "المطلوب عن الأس",
        "use": "فرّق True exponent للأعداد Normal عن القيمة الخام للحقل. وضّح الافتراض لو صياغة الاختيارات ملتبسة."
      }
    ],
    "ref": "materials/arch/COA_Past_Papers.pdf#page=8"
  },
  "lecture-trace": {
    "label": "Lecture · slide 12",
    "style": "example",
    "blocks": [
      {
        "text": "Figure 3.5 Example of Program Execution (contents of memory and registers in hexadecimal)."
      },
      {
        "practice": "اكتب PC وIR وAC وحالة الذاكرة بعد الجلب، ثم بعد التنفيذ، لكل أمر من التلاتة."
      }
    ],
    "clues": [
      {
        "phrase": "Instructions at 300H–302H",
        "role": "قراءة الأصل",
        "use": "نقرا من عمود Memory، ونرجع لجدول الـOpcodes في شكل 3.4. كل لقطة في الشكل جزء من Trace مش سؤال إضافي."
      }
    ],
    "ref": "materials/arch/Arch_Ch03_Slides.pdf#page=12"
  },
  "lecture-timeline": {
    "label": "Lecture · slide 21",
    "style": "example",
    "blocks": [
      {
        "text": "Figure 3.14 Example Time Sequence of Multiple Interrupts"
      },
      {
        "practice": "حدّد مين اشتغل في كل فترة وإمتى نرجع للـUser Program. مش مطلوب وقت نهاية البرنامج."
      }
    ],
    "clues": [
      {
        "phrase": "t = 10, 15, 25, 35, 40",
        "role": "قراءة الأصل",
        "use": "الأسهم بتحدد وقت نقل التحكم. لحظة 40 رجوع للـUser مش نهاية برنامج ما نعرفش زمنه."
      }
    ],
    "ref": "materials/arch/Arch_Ch03_Slides.pdf#page=21"
  },
  "chip-worked": {
    "label": "Dr. Nabil · Sheet 5 · Q5.8",
    "style": "sheet-application",
    "blocks": [
      {
        "text": "Explain the function of each pin in Figure 5.3."
      },
      {
        "practice": "احسب عدد الأماكن، وعدد بتات العنوان المنطقي، وعدد Address Pins الفعلية، والسعة."
      }
    ],
    "clues": [
      {
        "phrase": "each pin in Figure 5.3",
        "role": "قراءة الأصل",
        "use": "المطلوب الأصلي معنى كل Pin. حساب السعة وعدد خطوط العنوان تطبيق توضيحي على نفس الرسمة، مش صيغة السؤال المكتوب."
      }
    ],
    "ref": "materials/arch/COA_Dr_Question_Sheets.pdf#page=4"
  },
  "build-module": {
    "label": "Lecture/book · Figures 5.5–5.6",
    "style": "example",
    "blocks": [
      {
        "text": "Figure 5.5 256-KByte Memory Organization; Figure 5.6 1M-Byte Memory Organization"
      },
      {
        "practice": "حدّد عدد الشرائح اللي تشتغل مع بعض، وعدد المجموعات، وإزاي يتوزّع العنوان."
      }
    ],
    "clues": [
      {
        "phrase": "256K×1 / 1M×8",
        "role": "قراءة الأصل",
        "use": "الرقم الأول في التنظيم عدد الكلمات، والتاني عرض الكلمة. ابني العرض الأول ثم العمق."
      }
    ],
    "ref": "materials/arch/Arch_Ch05_Slides.pdf#page=15"
  },
  "dma-crossings": {
    "label": "Book · §7.5",
    "style": "example",
    "blocks": [
      {
        "text": "Figure 7.14 Alternative DMA Configurations"
      },
      {
        "practice": "أربع Words داخلة من جهاز للذاكرة. احسب عدد نقلات الـPayload على الـSystem Bus لكل توصيل."
      }
    ],
    "clues": [
      {
        "phrase": "System bus",
        "role": "قراءة الأصل",
        "use": "الرسم يقارن مسارات النقل. الأربع Words معطى تدريبي اخترناه لتطبيق الفرق؛ مش رقم مكتوب في رسم الكتاب."
      }
    ],
    "ref": "materials/arch/Arch_Ch07_Book.pdf#page=24"
  },
  "cu-fetch-example": {
    "label": "Book · p. 719",
    "style": "example",
    "blocks": [
      {
        "text": "Table 20.1 Micro-operations and Control Signals"
      },
      {
        "practice": "اكتب النقلات في t1 وt2 وt3 بالترتيب. استخدم أرقام الإشارات الخاصة بجدول 20.1 فقط."
      }
    ],
    "clues": [
      {
        "phrase": "Fetch: t1, t2, t3",
        "role": "قراءة الأصل",
        "use": "صفوف الجدول تحدد النبضات؛ نميّز نقل القيمة عن إشارات التمكين. هنشرح التسلسل بدل اختراع أمر جديد."
      }
    ],
    "ref": "materials/arch/Arch_Ch20_Book.pdf#page=13"
  },
  "cu-isz": {
    "label": "Book · p. 713",
    "style": "example",
    "blocks": [
      {
        "text": "ISZ X"
      },
      {
        "practice": "زوّد M[X] بواحد، واكتب الناتج. حدّد إمتى نتخطّى الأمر التالي."
      }
    ],
    "clues": [
      {
        "phrase": "ISZ X",
        "role": "قراءة الأصل",
        "use": "ISZ يعني زوّد محتوى X واكتب الناتج؛ شرط الصفر يحكم تخطي الأمر الجاي بس."
      }
    ],
    "ref": "materials/arch/Arch_Ch20_Book.pdf#page=7"
  },
  "cu-bsa": {
    "label": "Book · p. 713",
    "style": "example",
    "blocks": [
      {
        "text": "BSA X"
      },
      {
        "practice": "تتبّع مكان حفظ عنوان الرجوع، وحدّد عنوان أول أمر في الروتين."
      }
    ],
    "clues": [
      {
        "phrase": "BSA X",
        "role": "قراءة الأصل",
        "use": "الرمز X هو مكان حفظ الـReturn Address. بداية الروتين بعدها، مش نفس المكان."
      }
    ],
    "ref": "materials/arch/Arch_Ch20_Book.pdf#page=7"
  },
  "indirect-interrupt-trace": {
    "label": "Sheet 14 · Q14.4 / Book Table 20.1",
    "style": "sheet-application",
    "blocks": [
      {
        "text": "Describe the data flow during the: Fetch cycle Interrupt cycle Indirect cycle"
      },
      {
        "practice": "اكتب مسار الذاكرة في كل دورة: بنقرا عنوان لإكمال الأمر ولا بنكتب عنوان الرجوع؟"
      }
    ],
    "clues": [
      {
        "phrase": "Fetch cycle / Interrupt cycle / Indirect cycle",
        "role": "قراءة الأصل",
        "use": "السؤال في الشيت بيطلب التلاتة. الـFetch موضّح في المثال السابق، وهنا نفصل Indirect وInterrupt بالتوقيت والإشارات من جدول الكتاب."
      }
    ],
    "ref": "materials/arch/COA_Dr_Question_Sheets.pdf#page=4"
  },
  "fp-align": {
    "label": "Book · p. 359",
    "style": "example",
    "blocks": [
      {
        "text": "To see the need for aligning exponents, consider the following decimal addition: (123 × 10⁰) + (456 × 10⁻²)"
      },
      {
        "practice": "اكتب العددين بنفس الأس قبل ما تجمع الخانات."
      }
    ],
    "clues": [
      {
        "phrase": "decimal addition",
        "role": "قراءة الأصل",
        "use": "حدد الأس الأكبر ثم حرّك Significand الأصغر مع تعويض تغيير الأس. بعد المحاذاة فقط اجمع."
      }
    ],
    "ref": "materials/arch/Arch_Ch10_Book.pdf#page=10"
  },
  "cache-new-penalty": {
    "label": "Practice · original teaching example",
    "style": "authored",
    "blocks": [
      {
        "text": "Practice: a hit takes 10 ns. On a miss a further 90 ns is required. The hit ratio is 80%."
      },
      {
        "text": "Find average access time and distinguish total miss time from extra miss penalty."
      }
    ],
    "clues": [
      {
        "phrase": "Hit ratio",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: 80%"
      },
      {
        "phrase": "Level-1 lookup",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: 10 ns"
      },
      {
        "phrase": "Extra miss cost",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: 90 ns"
      },
      {
        "phrase": "احسب متوسط زمن القراءة بعد ما تحدّد الزمن الكلي لكل احتمال.",
        "role": "المطلوب",
        "use": "دي مش طريقتين نختار واحدة منهم. الطلب الواحد يا Hit يا Miss، والمتوسط لازم يحسب مساهمة الاتنين."
      }
    ],
    "ref": ""
  },
  "pipeline-stage-clock": {
    "label": "Practice · original teaching example",
    "style": "authored",
    "blocks": [
      {
        "text": "Practice: three stages have logic delays of 2, 3 and 5 ns. Latch overhead is 1 ns per cycle. Assume ideal issue after fill."
      },
      {
        "text": "Find the synchronous clock period, the latency of the first result, and the steady-state result interval."
      }
    ],
    "clues": [
      {
        "phrase": "Stage delays",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: 2 ns · 3 ns · 5 ns"
      },
      {
        "phrase": "Latch overhead",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: 1 ns per cycle"
      },
      {
        "phrase": "Issue",
        "role": "المعطى",
        "use": "استخدم القيمة المكتوبة لهذا البند: One instruction per cycle, no stalls"
      },
      {
        "phrase": "احسب فترة الساعة، ثم زمن أول نتيجة، ثم المسافة الزمنية بين نتيجتين بعد الملء.",
        "role": "المطلوب",
        "use": "الساعتين مش مختلفتين؛ ده نفس الجهاز. اللي بيتغيّر هو إيه اللي بنقيسه: مرور أمر كامل ولا الفرق بين اكتمال أمرين."
      }
    ],
    "ref": ""
  },
  "fp-doctor-95": {
    "label": "Dr. Nabil Lashin · November 7 lecture comment",
    "style": "paper",
    "blocks": [
      {
        "text": "Represent the number (9.5)₁₀ in IEEE 754, 32-bit floating-point format."
      }
    ],
    "clues": [
      {
        "phrase": "(9.5)₁₀",
        "role": "القيمة والأساس",
        "use": "العدد في Decimal. 9 جزء صحيح و0.5 كسر لازم يتحولوا للثنائي."
      },
      {
        "phrase": "IEEE 754, 32-bit",
        "role": "القالب المطلوب",
        "use": "صيغة binary32 لها Sign واحدة و8 Bits للأس و23 للـFraction، والـBias 127."
      },
      {
        "phrase": "Represent",
        "role": "شكل الإجابة",
        "use": "هنكتب بتات الحقول كاملة ونراجع إنها بترجع 9.5. المصدر هنا نص التعليق اللي نقلته الدفعة."
      }
    ],
    "ref": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
  },
  "external-cache-a": {
    "label": "Tarek Negm · Worksheet problem A · cache address fields",
    "style": "external",
    "blocks": [
      {
        "text": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units."
      },
      {
        "text": "The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex)."
      },
      {
        "text": "Problem A · How many bits does one main-memory address have?"
      },
      {
        "text": "Problem A · How wide is the word (byte-offset) field?"
      },
      {
        "text": "Problem A · How many cache lines are there?"
      },
      {
        "text": "Problem A · In direct mapping, the tag, line and word fields are"
      },
      {
        "text": "Problem A · In fully associative mapping, the tag and word fields are"
      },
      {
        "text": "Problem A · In 4-way set-associative mapping, the tag, set and word fields are"
      },
      {
        "text": "Problem A · In 2-way set-associative mapping, the tag, set and word fields are"
      },
      {
        "text": "Problem A · For address 1A2B3C, the direct-mapped tag, line and word in hex are"
      },
      {
        "text": "Problem A · For address 1A2B3C, the direct-mapped tag, line and word in binary are"
      },
      {
        "text": "Problem A · For address 1A2B3C, the 4-way set-associative tag, set and word in hex are"
      },
      {
        "text": "Problem A · For address 1A2B3C, the 2-way set-associative tag, set and word in hex are"
      }
    ],
    "clues": [
      {
        "phrase": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units.",
        "role": "السعة والتنظيم",
        "use": "اقرا السعات بالوحدات الثنائية. الفرق بين حجم الذاكرة وحجم الكاش يحدد عرض العنوان وعدد الخطوط في خطوتين منفصلتين."
      },
      {
        "phrase": "The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex).",
        "role": "العنوان والـOffset",
        "use": "word هنا معناها byte offset زي ما المصدر محدد. هنقسّم العنوان الـHex نفسه لأكتر من صيغة."
      },
      {
        "phrase": "direct / fully associative / 4-way / 2-way",
        "role": "المطلوب المتكرر",
        "use": "غيّر الـIndex حسب عدد الـSets، وخلي الـOffset ثابت. بعد حساب أحجام الحقول استخرج قيمها في العنوان المعطى."
      }
    ],
    "ref": "https://computer-architecture-tareknegm.vercel.app/"
  },
  "external-cache-b": {
    "label": "Tarek Negm · Worksheet problem B · cache address fields",
    "style": "external",
    "blocks": [
      {
        "text": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units."
      },
      {
        "text": "The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex)."
      },
      {
        "text": "Problem B · How many bits does one main-memory address have?"
      },
      {
        "text": "Problem B · How wide is the word (byte-offset) field?"
      },
      {
        "text": "Problem B · How many cache lines are there?"
      },
      {
        "text": "Problem B · In direct mapping, the tag, line and word fields are"
      },
      {
        "text": "Problem B · In fully associative mapping, the tag and word fields are"
      },
      {
        "text": "Problem B · In 4-way set-associative mapping, the tag, set and word fields are"
      },
      {
        "text": "Problem B · In 2-way set-associative mapping, the tag, set and word fields are"
      },
      {
        "text": "Problem B · For address 5D7A96, the direct-mapped tag, line and word in hex are"
      },
      {
        "text": "Problem B · For address 5D7A96, the direct-mapped tag, line and word in binary are"
      },
      {
        "text": "Problem B · For address 5D7A96, the 4-way set-associative tag, set and word in hex are"
      },
      {
        "text": "Problem B · For address 5D7A96, the 2-way set-associative tag, set and word in hex are"
      }
    ],
    "clues": [
      {
        "phrase": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units.",
        "role": "السعة والتنظيم",
        "use": "اقرا السعات بالوحدات الثنائية. الفرق بين حجم الذاكرة وحجم الكاش يحدد عرض العنوان وعدد الخطوط في خطوتين منفصلتين."
      },
      {
        "phrase": "The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex).",
        "role": "العنوان والـOffset",
        "use": "word هنا معناها byte offset زي ما المصدر محدد. هنقسّم العنوان الـHex نفسه لأكتر من صيغة."
      },
      {
        "phrase": "direct / fully associative / 4-way / 2-way",
        "role": "المطلوب المتكرر",
        "use": "غيّر الـIndex حسب عدد الـSets، وخلي الـOffset ثابت. بعد حساب أحجام الحقول استخرج قيمها في العنوان المعطى."
      }
    ],
    "ref": "https://computer-architecture-tareknegm.vercel.app/"
  }
};
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function blocks(rows) {
    return rows.map(row=>{
      if(row.table){const t=row.table;return `<div class="cw-table ws-source-table" dir="ltr" lang="en" tabindex="0"><table>${t.title?`<caption>${esc(t.title)}</caption>`:''}<thead><tr>${t.headers.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
      if(row.practice)return `<p class="ws-based-on" dir="auto"><strong>تطبيق للمذاكرة، مش من نص السؤال:</strong> <bdi>${esc(row.practice)}</bdi></p>`;
      return `<p dir="ltr" lang="en">${esc(row.text)}</p>`;
    }).join('');
  }
  function question(id,base) {
    const r=readings[id];
    if(!r)return '';
    const label = {paper:'نص السؤال في الورقة', 'slide-question':'نص السؤال في السلايد',example:'العبارة أو المثال في المصدر',
      'sheet-application':'السؤال الأصلي والتطبيق المرتبط بيه', authored:'نص التدريب — من إعدادنا',external:'نص تمرين المصدر الخارجي'}[r.style];
    return `<div class="ws-original"><h5>${esc(label||'نص المصدر')}</h5><small><bdi dir="ltr">${esc(r.label)}</bdi></small>
      <blockquote>${blocks(r.blocks)}</blockquote>${r.ref?`<a href="${esc(/^https:\/\//.test(r.ref)?r.ref:base+r.ref)}" target="_blank" rel="noopener">اقرأ الأصل ↗</a>`:''}</div>
      <section class="ws-extract"><h5>استخرجنا المعطيات والمطلوب إزاي؟</h5><ol>${r.clues.map(h=>`<li><small>${esc(h.role)}</small><bdi dir="auto">${esc(h.phrase)}</bdi><p dir="rtl">${esc(h.use)}</p></li>`).join('')}</ol></section>`;
  }
  window.COAPapers={professor,readings,blocks,question};
})();
