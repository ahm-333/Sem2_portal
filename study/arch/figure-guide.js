/* Original COA figures, captions and worked interpretation. Coordinates are pixel rectangles in the supplied-source atlases. */
(function () {
  'use strict';
  const figures = {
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 1,
    "readAr": "ابدأ من دايرة Computer. انزل للـCPU بس: هتلاقي ALU وRegisters وControl Unit. التكبير التالت بيفتح الـCU نفسها. الرسم بينقلنا بين مستويات تركيب، مش بين مراحل زمنية.",
    "pointAr": "لو السؤال قال مكوّنات الكمبيوتر ما تجاوبش بمكوّنات الـCPU. الخطوط في الرسم علاقات Structure؛ اللي كل جزء بيعمله هو Function.",
    "answerEn": "Each zoom changes the structural level; it is not an instruction sequence."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 1,
    "readAr": "تابع مسارين مختلفين: MAR يحدد عنوان الكلمة في Main Memory؛ والـMBR يعدّي من خلاله المحتوى. فوق هتلاقي AC وMQ مع الـALU، وتحت PC وIR وIBR مع التحكم.",
    "pointAr": "الـIR هنا للكود الجاري، والـIBR يحفظ الأمر اليمين مؤقتًا. ما تنقلش وظيفة IBR لأي جهاز افتراضي لمجرد إن فيه PC وIR.",
    "answerEn": "In IAS, MAR addresses memory, MBR carries the word, and IBR can hold the pending right-hand instruction."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 1,
    "readAr": "ابدأ بقرار الـIBR. لو الأمر اليمين متاح نستخدمه بدل قراءة نفس كلمة الأوامر تاني. لو مش متاح، الـPC يدي العنوان ثم الـMBR يستقبل الكلمة. بعد الفصل، الـIR للكود والـMAR للعنوان.",
    "pointAr": "تحت خط الـDecode الأسهم بتتفرّع حسب العملية: LOAD غير ADD غير JUMP. اقرا الشرط المكتوب على السهم؛ ووصف JUMP+ في جدول IAS بيقول nonnegative ويشمل الصفر.",
    "answerEn": "Fetch may use IBR or memory; execution then follows the operation and the branch predicate specified."
  },
  "3.1": {
    "number": "3.1",
    "title": "Hardware and software approaches",
    "captionAr": "فوق: الـData داخلة على ترتيب دواير ثابت. تحت: أكواد الـInstructions داخلة على Interpreter؛ السهم النازل منه هو الـControl Signals، مش الـData.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=4",
    "rect": [
      0,
      908,
      792,
      900
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "قارن بين مدخلات الرسمتين: فوق Data داخلة على ترتيب دوائر ثابت. تحت فيه طريق منفصل للـInstruction Codes للـInterpreter، وطريق Data داخل على وحدات الحساب والمنطق.",
    "pointAr": "السهم النازل من الـInterpreter هو Control Signals. الـOpcode مش نفس سلك الإشارة؛ الـCU تفسّره وتنظم الإشارات اللي تنفذ العملية.",
    "answerEn": "Fixed wiring specifies an operation sequence; interpreted instruction codes control general-purpose hardware."
  },
  "3.2": {
    "number": "3.2",
    "title": "Top-level computer components",
    "captionAr": "الجزء اللي فيه PC وIR هو الـCPU. تتبّع العنوان والمحتوى لحدّ الـMemory أو وحدة الـI/O عبر الـSystem Bus.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=7",
    "rect": [
      1024,
      908,
      1010,
      772
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "داخل صندوق الـCPU قارن PC وIR، ثم MAR وMBR، ثم I/O AR وI/O BR. الـBus يوصلها بالـMemory أو بالـI/O Module. سهم عنوان بيفتح مكان؛ سهم Data ينقل محتواه.",
    "pointAr": "لو السؤال بيقول next instruction address فده PC. لو عنوان القراية أو الكتابة الحالية فده MAR. ولو بيسأل عن الكلمة المتنقلة فده MBR.",
    "answerEn": "PC identifies the next fetch; address registers select locations and buffer registers carry their contents."
  },
  "3.3": {
    "number": "3.3",
    "title": "Basic instruction cycle",
    "captionAr": "السهم الراجع من Execute لـFetch معناه نجيب أمر جديد، مش نعيد تنفيذ نفس الـInstruction.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=8",
    "rect": [
      2048,
      908,
      1010,
      310
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "ابدأ من START: Fetch تجيب الأمر وبعدين Execute تعمل المطلوب. السهم الراجع يجيب الأمر اللي الـPC بيشاور عليه بعد التنفيذ.",
    "pointAr": "الـLoop هنا مش معناه تكرار نفس الأمر؛ Branch ممكن يكون غيّر الـPC. HALT هو الخروج من دورة التنفيذ في النموذج.",
    "answerEn": "Fetch and execute repeat until execution halts; the PC determines the next fetch address."
  },
  "3.4": {
    "number": "3.4",
    "title": "Hypothetical machine format",
    "captionAr": "اتفرّج على تقسيم الـ16 bits: نفس الـWord ليها تفسير مختلف لو هي Instruction أو رقم.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=11",
    "rect": [
      0,
      1816,
      1010,
      835
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "الـWord ذات الـ16 bits ليها رسمتين حسب التفسير. لما تكون Instruction فأول 4 bits Opcode والباقي Address. لما تكون رقم فالأعلى Sign والباقي Magnitude.",
    "pointAr": "قائمة الأكواد جزء من تعريف الجهاز ده: LOAD وADD وSTORE بأرقام مثال الكتاب. سؤال 3.8 مديك جدول تاني؛ خُد جدول السؤال اللي بتحلّه.",
    "answerEn": "The 16-bit instruction format is distinct from the sign-and-magnitude number format."
  },
  "3.5": {
    "number": "3.5",
    "title": "Program execution trace",
    "captionAr": "اقرا كل زوج Fetch ثم Execute. الـAC يتغيّر مع LOAD وADD، والـMemory تتغيّر عند STORE بس.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=12",
    "rect": [
      1024,
      1816,
      1010,
      868
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "اقرأ الست لقطات كأزواج: Fetch ثم Execute. نجيب أمر من 300H، نحمّل محتوى 940H، ثم نجمع محتوى 941H، وفي الآخر نكتب الناتج في 941H.",
    "pointAr": "الـADD يغيّر AC؛ مكان النتيجة في الـMemory يتغيّر في STORE بس. عند مقارنة اللقطات حدّد هل بتقرأ بداية الجلب ولا نهاية الخطوة.",
    "answerEn": "In the lecture trace, the accumulator becomes 0005H before the final store writes that value to M[941H]."
  },
  "3.6": {
    "number": "3.6",
    "title": "Instruction cycle state diagram",
    "captionAr": "امشِ مع الأسهم، وخد بالك من الـOAC ناحية الدخل وناحية الناتج. الأسهم الراجعة بتفسّر تكرار الـOperands.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=13",
    "rect": [
      2048,
      1816,
      1010,
      566
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "الشكل بيفتح Fetch وExecute من جوّه: تحديد عنوان الأمر، جلبه، فكّه؛ ثم عنوان الـOperand، جلب القيمة، الشغل عليها وتخزين الناتج حسب الطلب.",
    "pointAr": "تكرار OAC مهم لأن عنوان المدخل غير وجهة النتيجة. الأسهم الراجعة تخص تعدد القيم أو النتائج أو عناصر String/Vector، مش جلب أمر جديد كل مرة.",
    "answerEn": "Address calculation, operand fetch, data operation and result store are distinct states; not every instruction needs each state."
  },
  "3.7": {
    "number": "3.7",
    "title": "Program flow with and without interrupts",
    "captionAr": "قارن الحالة الأولى بالتانية والتالتة: فين الـCPU واقف مستني وفين كمل شغل الـUser Program؟",
    "kind": "Book",
    "source": "../../materials/arch/Arch_Ch03_Book.pdf#page=11",
    "rect": [
      0,
      2692,
      1010,
      718
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "قارن الأعمدة التلاتة لنفس عمليات WRITE. من غير Interrupts بيبقى فيه انتظار طويل. مع انتظار قصير، الـUser Code يكمل لحد التنبيه ثم يستأنف. مع انتظار أطول، الطلب التالي ممكن يلاقي الجهاز مشغول.",
    "pointAr": "الـInterrupt بيستغل وقت الـCPU، مش بيزود سرعة الجهاز نفسه. القطع قبل وبعد الـHandler أجزاء من نفس البرنامج.",
    "answerEn": "Interrupts overlap device activity with useful processor work; a later request can still have to wait."
  },
  "3.8": {
    "number": "3.8",
    "title": "Transfer of control via interrupts",
    "captionAr": "السهم بيروح من الـUser Program للـHandler، وسهم الرجوع بيوصّل لنقطة استكمال البرنامج.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=15",
    "rect": [
      1024,
      2692,
      1010,
      657
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "في عمود الـUser Program العلامة بتحدد مكان تحويل التحكم للـHandler. السهم الأول يبدأ خدمة الحدث، وسهم الرجوع يكمل من عنوان العودة المحفوظ.",
    "pointAr": "احفظ الـReturn PC قبل ما تغيّر PC لبداية الـHandler. الرجوع مش من أول الـProgram.",
    "answerEn": "Save the return context, transfer control to the handler, then restore and resume."
  },
  "3.9": {
    "number": "3.9",
    "title": "Instruction cycle with interrupts",
    "captionAr": "الفحص بين الأوامر: لو فيه طلب مسموح نروح للـHandler، وإلا نرجع للـFetch.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=16",
    "rect": [
      2048,
      2692,
      1010,
      517
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "بعد Execute فيه فحص لطلب مسموح ومعلّق. لو مفيش، الجلب الجاي عادي. لو فيه، ننفذ Interrupt Cycle ونخلي الجلب من بداية الـHandler.",
    "pointAr": "الطلب ممكن يوصل والـInstruction شغّالة؛ ده غير وقت قبول الطلب عند الحد بين الأوامر في نموذج الـI/O.",
    "answerEn": "An enabled pending interrupt changes the next fetch at an instruction boundary."
  },
  "3.10": {
    "number": "3.10",
    "title": "Short I/O wait",
    "captionAr": "الأجزاء اللي الـCPU اشتغل فيها أثناء الـI/O هي المكسب؛ الجهاز نفسه ما بقاش أسرع.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=17",
    "rect": [
      0,
      3418,
      1010,
      792
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "قارن عمود الزمن من غير تنبيه بالعمود مع التنبيه. في Short Wait جزء من كود المستخدم ممكن يشتغل في نفس فترة عمل الجهاز.",
    "pointAr": "زمن الـHandler مجهود فعلي على الـCPU. الوقت اللي الجهاز اشتغل فيه بالتوازي مش كله مضاف لزمن البرنامج.",
    "answerEn": "Useful CPU work can overlap a short I/O wait; interrupt handling still has a cost."
  },
  "3.11": {
    "number": "3.11",
    "title": "Long I/O wait",
    "captionAr": "الطلب اللي بعده ممكن يلاقي الجهاز مشغول، حتى لو الـCPU اشتغل شوية بدل ما يستنى طول الوقت.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=18",
    "rect": [
      1024,
      3418,
      1010,
      782
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "تابع لحظة WRITE التانية: الجهاز ممكن يفضل مشغول من الأولى، فساعتها البرنامج يستنى رغم وجود Interrupts.",
    "pointAr": "الفرق عن شكل الانتظار القصير في مدة عمل الجهاز بالنسبة للشغل المتاح بين الطلبين، مش في تعريف المقاطعة.",
    "answerEn": "Long I/O latency can expose idle time when the next dependent I/O request arrives too early."
  },
  "3.12": {
    "number": "3.12",
    "title": "Cycle states with interrupts",
    "captionAr": "بعد خطوات الـOperands فيه Interrupt Check، مش لازم يحصل Interrupt في كل دورة.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=19",
    "rect": [
      2048,
      3418,
      1010,
      461
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "ده نفس مسار حالات الـInstruction ومعاه Interrupt Check وحالة خدمة الدخول للمقاطعة. لو مفيش Interrupt مقبول، المسار يعود لحساب عنوان الأمر التالي.",
    "pointAr": "ميّز Check عن خدمة فعلية: الفحص مش معناه إن الـCPU لازم يدخل Handler مع كل أمر.",
    "answerEn": "Checking for an interrupt does not imply servicing one on every cycle."
  },
  "3.13": {
    "number": "3.13",
    "title": "Sequential and nested service",
    "captionAr": "فوق الـHandler تخلص قبل التانية؛ تحت فيه Handler أعلى بتقطع الأولى وبعدين نرجع.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=20",
    "rect": [
      0,
      4218,
      945,
      900
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "اقرأ الرسم العلوي: X تخلص قبل Y. في السفلي Y يقدر يقطع X؛ لما Y تخلص نرجّع سياق X قبل الرجوع للـUser.",
    "pointAr": "نسميها Nested لما فيه مقاطعة للـHandler نفسها بسبب أولوية تسمح. الوصول في النص وحده مش كفاية.",
    "answerEn": "Sequential service completes a handler first; nested service permits priority preemption and later resumption."
  },
  "3.14": {
    "number": "3.14",
    "title": "Nested interrupt timing",
    "captionAr": "تابع الزمن المكتوب على السهم. عند 20 الـDisk مستنّي؛ شغله على الـCPU يبدأ عند 25.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=21",
    "rect": [
      1024,
      4218,
      1010,
      610
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "ابدأ من عمود الـUser واتبع الزمن على الأسهم. في مثال المحاضرة Printer يبدأ عند 10، Communications يقطعه عند 15. Disk يصل عند 20 ويستنى لحد 25، ثم يرجع الدور للـPrinter بعد الـDisk.",
    "pointAr": "عند 40 رجع التحكم للـUser؛ الشكل ماحددش وقت نهاية البرنامج. دي مش معطيات شيت 3.9: متبدّلش أوقات الوصول أو الأولويات بين المثالين.",
    "answerEn": "The lecture user program resumes at 40; the figure alone does not give its completion time."
  },
  "3.15": {
    "number": "3.15",
    "title": "Computer module interfaces",
    "captionAr": "شوف اتجاه السهم لكل Module؛ سهم طلب Read مش هو سهم الـData الراجعة.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=23",
    "rect": [
      2048,
      4218,
      839,
      900
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "قارن حدود الوحدات: الـCPU يبعت عناوين وأوامر ويتبادل Data، الـMemory تستقبل عنوان وRead/Write، والـI/O Module ليها ناحية للجهاز وناحية للنظام.",
    "pointAr": "صاحب طلب القراية مش لازم يبقى مصدر الـData. سمّي اتجاه النقل من القيمة اللي بتتحرك، مش من إشارة الطلب.",
    "answerEn": "Memory, I/O and CPU modules expose different address, data, control and interrupt paths."
  },
  "3.16": {
    "number": "3.16",
    "title": "Bus interconnection scheme",
    "captionAr": "الـModules مشتركة في الخطوط. الـAddress يختار المكان، الـData تنقل القيمة، والـControl يحدّد العملية والتوقيت.",
    "kind": "Slides",
    "source": "../../materials/arch/Arch_Ch03_Slides.pdf#page=28",
    "rect": [
      0,
      5126,
      1010,
      353
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Chapter_Figures.webp",
      "width": 3072,
      "height": 5487
    },
    "chapter": 3,
    "readAr": "كل وحدة متوصلة بالمجموعات التلاتة. حدّد عنوان المصدر أو الوجهة على Address Lines، العملية والتوقيت على Control Lines، ثم اقرأ اتجاه المحتوى على Data Lines.",
    "pointAr": "عرض الـData Bus يحدد Bits في النقلة؛ عرض الـAddress Bus يحدد عدد الأماكن. ما تساويش عدد النقلات بعدد نبضات الساعة من غير فرض عن البروتوكول.",
    "answerEn": "Data lines carry the payload, address lines select, and control lines command and coordinate the transfer."
  },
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 4,
    "readAr": "ابدأ بعنوان الـCPU واتبع قرار Hit. لازم Valid يبقى صحيح والـTag يطابق. في الـHit ناخد الكلمة بالـOffset؛ في الـMiss نحجز Line مناسبة ونجيب البلوك من الـMemory.",
    "pointAr": "في الحالتين الهدف تسليم الكلمة المطلوبة، لكن مش كل Read يستدعي ملء Block. لو السؤال عن الـTag متعتبرش تطابق الـIndex لوحده كفاية.",
    "answerEn": "A valid tag match supplies the requested word; a miss requires a block fetch and cache fill."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 4,
    "readAr": "قارن الرسمتين لنفس Main Memory: في Direct كل Block مربوط بمكان واحد مسموح في Cache. في Fully Associative المكان مش ثابت، والبحث بيحتاج مقارنة Tags للخطوط المؤهلة.",
    "pointAr": "Direct مش معناه إن كل Line تخص بلوك واحد للأبد؛ بلوكات مختلفة تتنافس على نفس الـLine، والـTag يميّز الموجود حاليًا.",
    "answerEn": "Direct mapping fixes the candidate line; fully associative placement permits any line."
  },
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 5,
    "readAr": "ابعث الصف ثم العمود على A0–A10؛ RAS وCAS يحددوا توقيت كل جزء. الـDecoders تختار التقاطع، وD1–D4 ينقلوا أربع Bits. WE لتمكين الكتابة وOE لتمكين خرج القراءة.",
    "pointAr": "في 5.8 اشرح الـPins مش كل صندوق داخل الشريحة. الـRefresh Counter داخلي. Vcc وVss تغذية وأرضي مذكورين في النص، مش مرسومين كمسار Data في الشكل.",
    "answerEn": "Eleven address pins carry two address phases. Four bidirectional data pins transfer a four-bit word."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 5,
    "readAr": "الجزء الأول Package لـEPROM والتاني لـDRAM. بص على وظيفة الطرف: عنوان، Data، اختيار/تمكين، تغذية، أو NC. عدد أرجل العنوان الفيزيائية مش لازم يساوي عدد بتات العنوان المنطقي.",
    "pointAr": "Vpp للبرمجة في مثال EPROM. ما تنقلش أسماء أطراف من الـPackage اليمين للشمال أو لشكل 5.3 من غير ما تراجع الرسم المطلوب.",
    "answerEn": "A package pinout lists external connections; internal blocks and programming pins are not interchangeable."
  },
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 7,
    "readAr": "على الشمال واجهة الـSystem Bus: عنوان وتحكم وData. الموديول جواه Data Registers وStatus/Control وI/O Logic. على اليمين واجهات الأجهزة اللي لكل منها Data وStatus وControl.",
    "pointAr": "Data Buffer يمسك قيمة؛ Status يبلّغ Ready أو Error. اقرأ السهم قبل ما تقول إن الـCPU نقل البيانات أو قرأ الحالة.",
    "answerEn": "An I/O module bridges device-specific interfaces and the system bus through control, status and buffering."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 7,
    "readAr": "العلامات على امتداد دورة الأمر بتبيّن إمتى الـDMA يقدر ياخد دورة Bus متاحة. فحص الـInterrupt في الرسم بيظهر عند حدّ تنفيذ الأمر.",
    "pointAr": "Cycle stealing مش دخول ISR لكل Word: الـCPU ممكن يتأخر عن استخدام الباص، لكن مش لازم يحفظ PC وينفّذ Handler مع كل نقلة.",
    "answerEn": "DMA may take a bus cycle at a bus-use boundary; interrupt service changes the instruction stream."
  },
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 14,
    "readAr": "كل صف Instruction وكل عمود وحدة زمن. اتبع أمر واحد أفقيًا من FI لحد WO عشان تفهم Latency؛ وبص على عمود واحد عشان تشوف أوامر مختلفة في مراحل مختلفة.",
    "pointAr": "بعد ملء الـPipeline ممكن نتيجة تكمل كل Tick، لكن أول نتيجة لسه محتاجة كل المراحل. دي النقطة اللي تمنع إجابة Speedup بعدد المراحل بالضبط لبرنامج محدود.",
    "answerEn": "A row shows one instruction’s latency; a column shows overlapping stages of different instructions."
  },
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 20,
    "readAr": "شايف الأسهم داخلة من Clock وIR وFlags وإشارات الباص. الـCU تستخدمهم لتحديد الـMicro-operation الحالية، ثم تطلّع إشارات للمعالج من جوّه وللباص من برّه.",
    "pointAr": "لو السؤال Inputs/Outputs اذكر الاتجاه. لو بيسأل عن الأنواع التلاتة للإشارات، فرّق تفعيل ALU وتفعيل Data Path وإشارة External Bus.",
    "answerEn": "Inputs inform the control unit; outputs activate datapaths, ALU operations and external transfers."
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
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Assigned_Figures.webp",
      "width": 3072,
      "height": 2240
    },
    "chapter": 20,
    "readAr": "ابدأ بالفعل المطلوب قبل اختيار C. Fetch في أول Tick محتاج PC → MAR؛ في المسار ده C2. بعد تثبيت العنوان، Memory Read يوصل القيمة لـMBR، ثم C4 ينقلها لـIR.",
    "pointAr": "أرقام C تخص الرسم ده. لو الـMAR هيتحمّل من IR(address) في Indirect، المصدر اتغيّر فالمسار مختلف رغم إن الوجهة لسه MAR.",
    "answerEn": "Control lines enable a transfer; they do not carry the data word. Identify source and destination before naming a line."
  },
  "1.2": {
    "number": "1.2",
    "title": "Simplified view of a multicore computer",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=12",
    "rect": [
      0,
      0,
      912,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "اقرا من فوق لتحت: Motherboard عليها أكتر من جزء، ثم Processor Chip جواها Cores، ثم الأجزاء اللي جوّه Core واحدة. الحدود هي اللي تقول لك بتعدّ إيه.",
    "pointAr": "الـSocket أو الـChip مش مرادف للـCore. وجود كذا Core على شريحة واحدة ما يضاعفش تلقائيًا عدد الشرائح على اللوحة.",
    "answerEn": "A processor package may contain multiple cores; each core has its own execution resources."
  },
  "1.3": {
    "number": "1.3",
    "title": "Motherboard with two quad-core processors",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=13",
    "rect": [
      1218,
      0,
      1210,
      598
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "دي صورة لمكوّنات حقيقية، مش مخطط تدفق. حدّد موضعي المعالجين على اللوحة، ثم أماكن الذاكرة والتوصيلات المحيطة. المشتت أو المروحة مش Core.",
    "pointAr": "العنوان بيقول Dual Quad-Core: اللوحة فيها معالجين، وكل واحد فيه أربع Cores. العدد الكلي للأنوية غير عدد الـPackages.",
    "answerEn": "Two quad-core processors are two packages containing eight cores in total."
  },
  "1.4": {
    "number": "1.4",
    "title": "zEnterprise EC12 processor unit chip diagram",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=14",
    "rect": [
      2436,
      0,
      1210,
      792
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "ابحث عن المساحات المكتوب عليها CORE، وبعدها مساحات L3 Cache وControl. كلهم أجزاء من نفس الـChip؛ المساحة في الصورة مش مقياس لزمن التنفيذ.",
    "pointAr": "في المثال ست Cores بتشارك موارد على نفس الشريحة. لا تخلط بين Core ينفّذ أوامر وCache تحتفظ بنسخ من البيانات.",
    "answerEn": "The chip layout shows multiple cores alongside shared on-chip cache and control resources."
  },
  "1.5": {
    "number": "1.5",
    "title": "zEnterprise EC12 core layout",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=15",
    "rect": [
      0,
      986,
      1210,
      792
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "هنا التكبير جوّه Core واحدة. مناطق جلب الأوامر وتجهيزها غير وحدات التنفيذ وغير المناطق المكتوب عليها I-cache أو Data. الصورة بتحدّد وحدات موجودة مش جدول دورات.",
    "pointAr": "وجود أكتر من وحدة بيساعد التداخل، لكنه مش معناه إن كل أمر يشتغل على كل الوحدات أو إن الأداء يتضاعف بنفس عددها.",
    "answerEn": "A core contains distinct fetch, scheduling, execution and cache resources."
  },
  "1.7": {
    "number": "1.7",
    "title": "IAS memory formats",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=18",
    "rect": [
      1218,
      986,
      1210,
      557
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "السطر العلوي لرقم: أول Bit للإشارة والباقي للمقدار. السطر السفلي لنفس عرض الكلمة لما تتفسّر كأوامر: نصف شمال ونصف يمين؛ كل نصف فيه Opcode ثم Address.",
    "pointAr": "الكلمة 40 bits. لو هي كود ففيها أمران طول كل واحد 20 bits: ثمانية للكود و12 للعنوان. أرقام مواضع الـBits بتبدأ بصفر؛ آخر رقم مش هو طول الحقل.",
    "answerEn": "One 40-bit IAS word holds either a signed number or two 20-bit instructions, each with an 8-bit opcode and 12-bit address."
  },
  "1.9": {
    "number": "1.9",
    "title": "IBM 7094 configuration",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=25",
    "rect": [
      2436,
      986,
      1169,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "افصل بين الـCPU والـData Channels ووحدات الأجهزة. المعالج يبدأ الشغل، والـChannel يتابع مجموعة الأجهزة والنقل بدل ما الـCPU يشرف بنفسه على كل حركة.",
    "pointAr": "ده مثال على توزيع شغل الـI/O. وجود مسارات منفصلة في الشكل مش معناه إن الـPeripheral نفسه بقى المعالج الرئيسي.",
    "answerEn": "Data channels take over I/O activity so the central processor need not supervise every transfer."
  },
  "1.10": {
    "number": "1.10",
    "title": "Fundamental computer elements: gate and memory cell",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=27",
    "rect": [
      0,
      1972,
      1210,
      513
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "ناحية الـGate: Inputs مع إشارة التفعيل تطلع نتيجة منطقية. ناحية الـMemory Cell: فيه حالة تتكتب وتفضل محفوظة ونقراها بعدين.",
    "pointAr": "فرّق بين حساب Output من الدخل الحالي وبين الاحتفاظ ببت لوقت لاحق. الرسمة بتربط بين فكرة المعالجة وفكرة التخزين.",
    "answerEn": "A logic gate transforms inputs; a memory cell retains a state that can be written and read."
  },
  "1.11": {
    "number": "1.11",
    "title": "Wafer, chip, gate and package",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=29",
    "rect": [
      1218,
      1972,
      948,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "ابدأ بالـWafer الكبيرة. منها بنتوقّع Chips كتير؛ وكل Chip بتضم عناصر وGates جوّاها. الـPackage هو الغلاف والوصلات الخارجية للشريحة.",
    "pointAr": "الـWafer مش اسم للغلاف، والـChip مش Gate واحدة. الرسم بيعبر عن مستويات التصنيع والتجميع، مش مستويات Memory Hierarchy.",
    "answerEn": "Many chips are fabricated on a wafer; a chip contains circuits and is mounted in a package."
  },
  "1.12": {
    "number": "1.12",
    "title": "Growth in transistor count on integrated circuits",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=30",
    "rect": [
      2436,
      1972,
      1210,
      571
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "المحور الأفقي سنين والرأسي عدد الترانزستورات. المسافات الرأسية بتعبّر عن رتب عددية مش زيادة ثابتة في عدد الترانزستورات مع كل خط.",
    "pointAr": "استنتج اتجاه زيادة التكامل مع الزمن. قانون مور ملاحظة عن عدد الترانزستورات، مش وعد بمضاعفة سرعة أي برنامج.",
    "answerEn": "The plot illustrates growth in integration over time, not a guaranteed doubling of program speed."
  },
  "1.13": {
    "number": "1.13",
    "title": "PDP-8 bus structure",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=34",
    "rect": [
      0,
      2958,
      1210,
      349
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "الـCPU والـMain Memory ووحدات الـI/O كلهم متوصلين على خط الـOmnibus. عشان يوصل محتوى من طرف للتاني لازم تتحدد وجهته ويتنظم استخدام المسار المشترك.",
    "pointAr": "الـBus طريق ربط مش مكان تخزين، ومشاركة الطريق مش معناها إن كل وحدة ينفع تبعت بيانات مختلفة عليه في نفس اللحظة.",
    "answerEn": "PDP-8 modules communicate through a shared bus rather than a separate private link for each pair."
  },
  "1.14": {
    "number": "1.14",
    "title": "Possible organization of an embedded system",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=46",
    "rect": [
      1218,
      2958,
      1210,
      927
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "تابع اتجاه المعلومة: Sensor يلقط إشارة من البيئة، وA/D يحولها لقيمة رقمية لو لزم. المعالج يستخدمها مع البرنامج والذاكرة؛ الناتج ممكن يطلع عبر D/A إلى Actuator.",
    "pointAr": "حافظ على اتجاه السهم: الـSensor يدخل قياس؛ والـActuator يعمل تأثير. مش كل Embedded System لازم يستخدم كل المكوّنات المرسومة.",
    "answerEn": "Sensors provide inputs and actuators affect the environment; converters connect analog signals to digital processing."
  },
  "1.15": {
    "number": "1.15",
    "title": "Typical microcontroller chip elements",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=49",
    "rect": [
      2436,
      2958,
      1210,
      874
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "حدود الصندوق تمثل Microcontroller Chip واحدة. جوّاها Processor وRAM وROM ووحدات زي A/D وTimers وواجهات اتصال؛ الخطوط على الجنب رايحة للعالم الخارجي.",
    "pointAr": "اللي بيميّز المتحكّم هنا دمج موارد الخدمة والتحكم على شريحة، مش إن الـCPU لوحدها لازم تكون أسرع.",
    "answerEn": "A microcontroller integrates processor, memory and peripheral interfaces on one chip."
  },
  "1.16": {
    "number": "1.16",
    "title": "Cortex-M3 microcontroller structure",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=53",
    "rect": [
      0,
      3891,
      891,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "اقرا مستويات Cortex-M3: الـCore جوّه الـProcessor، وده جوّه متحكّم فيه Memory وPeripherals وباصات. مسارات الأوامر والبيانات تخدم وظائف مختلفة داخل التنظيم.",
    "pointAr": "الرسمة تخص مثال Cortex-M3. عدم وجود Cache في المثال أو تفاصيل مساراته مش قاعدة لكل عيلة ARM.",
    "answerEn": "Distinguish the Cortex-M3 core, processor and complete microcontroller shown around it."
  },
  "1.17": {
    "number": "1.17",
    "title": "Alternative information technology architectures",
    "kind": "Slides",
    "chapter": 1,
    "source": "../../materials/arch/Arch_Ch01_Slides.pdf#page=56",
    "rect": [
      1218,
      3891,
      1210,
      878
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "كل عمود بديل لإدارة نفس طبقات النظام. امشِ من Networking تحت لحد Applications فوق، وشوف الخط اللي بيفصل الجزء اللي العميل بيديره عن الجزء اللي المزوّد بيتولّاه.",
    "pointAr": "في IaaS العميل لسه بيدير النظام والتطبيق؛ في PaaS ينشر كوده فوق Runtime جاهز؛ في SaaS يستخدم التطبيق. السهم تحت بيوضّح اتجاه المقايضات مش مراحل لازم تمشي بالترتيب.",
    "answerEn": "From IaaS through PaaS to SaaS, the provider manages progressively more of the stack."
  },
  "4.2": {
    "number": "4.2",
    "title": "Two-level memory access time and hit ratio",
    "kind": "Book",
    "chapter": 4,
    "source": "../../materials/arch/Arch_Ch04_Book.pdf#page=7",
    "rect": [
      2436,
      3891,
      810,
      696
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "اقرا المحور الأفقي كنسبة Hit في المستوى الأول. عند نسبة أعلى معظم الطلبات بتخلص بسرعة، فمتوسط الزمن يقرب من زمن المستوى الأول؛ عند Miss بندفع تكلفة المستوى الأبطأ حسب نموذج الكتاب.",
    "pointAr": "لما تحسب المتوسط افصل زمن الـHit عن زمن الـMiss الكلي. لو الرقم المعطى تكلفة إضافية فقط، ضيفها على زمن الفحص مرة واحدة.",
    "answerEn": "Weight hit time and total miss time by their probabilities; do not double-count the first-level lookup."
  },
  "4.3": {
    "number": "4.3",
    "title": "Cache and main memory",
    "kind": "Book",
    "chapter": 4,
    "source": "../../materials/arch/Arch_Ch04_Book.pdf#page=9",
    "rect": [
      0,
      4877,
      946,
      728
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في الرسم العلوي فرّق بين السهم CPU–Cache والسهم Cache–Memory. الأول طلب Word؛ ملء الكاش من الذاكرة بيجيب Block. الرسم التاني بيبيّن وجود أكتر من مستوى Cache.",
    "pointAr": "في فاينل ديسمبر Q1.11 السؤال عن Cache وMain Memory: الاختيار Block مش Word، لأن الطرفين هما اللي يحددوا وحدة النقل في الشكل.",
    "answerEn": "CPU–cache transfer is typically word-oriented; cache–main-memory transfer uses a block."
  },
  "4.13": {
    "number": "4.13",
    "title": "k-way set-associative placement",
    "kind": "Book",
    "chapter": 4,
    "source": "../../materials/arch/Arch_Ch04_Book.pdf#page=22",
    "rect": [
      1218,
      4877,
      999,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "الخطوط متقسّمة Sets وكل مجموعة فيها أكتر من Way. فهرس المجموعة يختار Set واحدة، وبعدين نطابق الـTag بين الخطوط جوّاها ونستخدم الـOffset للكلمة أو الـByte.",
    "pointAr": "عدد الخطوط غير عدد المجموعات. متخصّصش Way bits في العنوان كأن العنوان بيختار الخط بعينه؛ الـHit هو اللي يبيّن أنهي Way فيها البلوك.",
    "answerEn": "Set index selects a set; tag comparisons select a matching way; offset selects the item."
  },
  "5.2": {
    "number": "5.2",
    "title": "Dynamic and static memory cells",
    "kind": "Slides",
    "chapter": 5,
    "source": "../../materials/arch/Arch_Ch05_Slides.pdf#page=6",
    "rect": [
      2436,
      4877,
      1210,
      717
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في Dynamic Cell، خط الاختيار يوصل الـCapacitor بخط البيانات عشان نكتب شحنة أو نحسّها. في Static Cell بنختار الدائرة اللي فيها حالتين ثابتتين طالما الكهرباء موجودة.",
    "pointAr": "الاتنين بيرجعوا Bit رقمية. وصف DRAM بأنها analog يخص الشحنة نفسها، مش نوع البيانات الخارجة؛ وSRAM مش Nonvolatile.",
    "answerEn": "DRAM senses stored charge and needs refresh; SRAM maintains a powered bistable state."
  },
  "5.5": {
    "number": "5.5",
    "title": "256-KByte memory organization",
    "kind": "Book",
    "chapter": 5,
    "source": "../../materials/arch/Arch_Ch05_Book.pdf#page=10",
    "rect": [
      0,
      5863,
      938,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "كل شريحة في المجموعة 256K×1. نفس العنوان يروح للثمان شرائح في نفس الوقت، وكل شريحة تساهم ببت واحدة في الكلمة اللي راجعة للـMBR.",
    "pointAr": "بكده العرض بقى 8 bits، لكن عدد العناوين فضل 256K. وصل الشرائح للتوازي زوّد العرض مش العمق.",
    "answerEn": "Eight 256K×1 chips in parallel provide 256K×8, sharing the same 18 address bits."
  },
  "5.6": {
    "number": "5.6",
    "title": "1-MByte memory organization",
    "kind": "Slides",
    "chapter": 5,
    "source": "../../materials/arch/Arch_Ch05_Slides.pdf#page=15",
    "rect": [
      1218,
      5863,
      1210,
      655
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "ابدأ من MAR: البتات الأقل تحدد الموقع داخل الشرائح. البتان الأعلى يدخلوا Group Enable فيشتغل عمود واحد من A إلى D. الثماني شرائح في العمود المختار تبني الـWord مع بعض.",
    "pointAr": "الفرق عن شكل 5.5 إننا زوّدنا عمق الذاكرة لأربع مجموعات. كل المجموعات شايفة العنوان، لكن مجموعة واحدة بس مفعّلة؛ الإجمالي 32 شريحة.",
    "answerEn": "Four groups of eight 256K×1 chips provide 1M×8. Two high bits select a group."
  },
  "7.4": {
    "number": "7.4",
    "title": "Three techniques for input of a block of data",
    "kind": "Book",
    "chapter": 7,
    "source": "../../materials/arch/Arch_Ch07_Book.pdf#page=10",
    "rect": [
      2436,
      5863,
      1210,
      922
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "قارن الأعمدة التلاتة: في Programmed I/O المعالج يلفّ على Status وينقل كل عنصر. في Interrupt-driven الجهاز ينبّه لكن المعالج لسه بينقل. في DMA المعالج يجهز الطلب ويسيب المتحكم ينقل البلوك.",
    "pointAr": "دي مقارنة سؤال الميد Q15. جاوب عن مين بيتابع الجاهزية ومين بينسخ المحتوى؛ مجرد وجود Interrupt ما يثبتش إن ده DMA.",
    "answerEn": "Polling, interrupt notification, and direct block transfer describe different CPU roles."
  },
  "7.14": {
    "number": "7.14",
    "title": "Alternative DMA configurations",
    "kind": "Book",
    "chapter": 7,
    "source": "../../materials/arch/Arch_Ch07_Book.pdf#page=24",
    "rect": [
      0,
      6849,
      975,
      980
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في الشكل الأول الـDMA والـI/O وحدات منفصلة على نفس الـSystem Bus؛ الكلمة تعبره مرتين. لما ندمج الوحدتين أو نخصّص I/O Bus، المسار بين الجهاز والـDMA مش فوق نفس الباص المحسوب.",
    "pointAr": "عدّ عبور الـPayload على الـSystem Bus المسمّى، مش طلبات الإذن أو كل نبضات الساعة. في النموذجين الأخيرين عبور Payload واحد لكل Word على الـSystem Bus.",
    "answerEn": "Integration or a separate I/O bus reduces system-bus payload crossings in the illustrated configurations."
  },
  "7.15": {
    "number": "7.15",
    "title": "8237 DMA usage of system bus",
    "kind": "Book",
    "chapter": 7,
    "source": "../../materials/arch/Arch_Ch07_Book.pdf#page=25",
    "rect": [
      1218,
      6849,
      1210,
      784
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "الـPeripheral يطلب بـDREQ؛ الـDMA يطلب الباص من CPU بـHRQ ويتلقى HLDA، ثم يرد للجهاز بـDACK. الـAddress وCount بيتحدثوا أثناء النقل.",
    "pointAr": "في Memory → I/O تختار Memory Read وI/O Write. في الاتجاه التاني I/O Read وMemory Write. الـControl Signals مش هي البيانات اللي بتعدّي على الـData Bus.",
    "answerEn": "DREQ/DACK connect peripheral and DMA; HRQ/HLDA connect DMA and CPU. The payload follows the shared data path."
  },
  "14.3": {
    "number": "14.3",
    "title": "Example microprocessor register organizations",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=8",
    "rect": [
      2436,
      6849,
      1210,
      848
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "اقرا الشكل كـ3 تنظيمات مختلفة، مش خطوات تنفيذ. على الشمال MC68000 فاصل Data Registers عن Address Registers. في النص 8086: AX وBX وCX وDX، وبعدهم Pointers/Index وSegment Registers وFlags وIP. على اليمين عائلة 80386–Pentium 4 بتبيّن الامتداد زي EAX وعلاقته بـAX.",
    "pointAr": "للفاينل Q2.a اذكر إنك بتستخدم مثال 8086، ثم الدور: AX للحساب، BX للـBase، CX للعدّ، وDX للبيانات واستخدامات خاصة. وفي Q1.8 المطلوب أقل 8 bits من DX: ده DL؛ DI اسم Register تاني. الشكل كاتب DX كامل، مش كل أسماء أنصافه.",
    "answerEn": "Register organization is architecture-specific. In the 8086 example DX is 16 bits; DL is its low byte, while DI is a separate index register."
  },
  "14.6": {
    "number": "14.6",
    "title": "Data flow during fetch",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=11",
    "rect": [
      0,
      7835,
      813,
      545
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في الـFetch، PC يدي عنوان الأمر لـMAR. العنوان يطلع للـMemory التي ترجع الـWord على Data Bus لـMBR، ومنه للـIR. الـPC يتقدّم لعنوان الجلب الجاي.",
    "pointAr": "3.4 شيت بيطلب وصف عام لكن 14.4 والميد Q12 بيطلبوا Data Flow: اكتب المصدر والوجهة، مش كلمة Fetch لوحدها.",
    "answerEn": "Fetch: PC → MAR; memory → MBR → IR; advance PC to the next sequential instruction."
  },
  "14.7": {
    "number": "14.7",
    "title": "Data flow during indirect addressing",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=12",
    "rect": [
      1218,
      7835,
      782,
      495
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في الـIndirect، المصدر الأول مش PC لكن حقل العنوان اللي في الـIR. يوصل لـMAR فنقرا Memory. اللي بيرجع في MBR بيدينا الـEffective Address اللي التنفيذ محتاجه.",
    "pointAr": "ميّز عنوان الـOperand عن قيمته. دي قراية زيادة للحصول على عنوان، ومش مرحلة لازم تعدّي عليها كل Instructions.",
    "answerEn": "Indirect addressing fetches an effective address; it does not fetch the final operand value in this subcycle."
  },
  "14.8": {
    "number": "14.8",
    "title": "Data flow during interrupt entry",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=12",
    "rect": [
      2436,
      7835,
      787,
      519
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "في دخول الـInterrupt، نحافظ على عنوان الرجوع من PC في مسار الحفظ، وMAR يحدد المكان اللي هيتكتب فيه. الـPC يتحمّل بعنوان بداية الـHandler عشان الـFetch التالي يبدأ منها.",
    "pointAr": "اكتب Save قبل Transfer في الإجابة. العنوان اللي بنحفظه غير عنوان الـHandler، والبنية الفعلية للحفظ ممكن تختلف عن نموذج الرسم.",
    "answerEn": "Interrupt entry saves the return address and redirects the PC to the interrupt-service routine."
  },
  "14.15": {
    "number": "14.15",
    "title": "Example of a resource hazard",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=20",
    "rect": [
      0,
      8386,
      812,
      830
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "قارن توقيت المثالين. لما مرحلتين محتاجين نفس المورد في نفس الوقت، واحدة تضطر تستنى؛ الفراغ في الصف مش Instruction جديدة.",
    "pointAr": "اسأل اسم المورد المتنازع عليه. لو الخلاف على منفذ Memory واحد، ده Structural Hazard، مش اعتماد على قيمة من Instruction سابقة.",
    "answerEn": "A resource conflict introduces waiting even when the instructions have no data dependency."
  },
  "14.16": {
    "number": "14.16",
    "title": "Example of a data hazard",
    "kind": "Book",
    "chapter": 14,
    "source": "../../materials/arch/Arch_Ch14_Book.pdf#page=21",
    "rect": [
      1218,
      8386,
      1034,
      344
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "شوف مين بيكتب في Register ومين عايز يقراها بعدها. لو القراية سبقت جاهزية النتيجة هتاخد قيمة قديمة، فالتوقيت لازم يحترم الاعتماد.",
    "pointAr": "ده الفرق عن شكل تعارض الموارد. RAW تعني قراية لنتيجة كتابة أقدم؛ مجرد تكرار اسم Register من غير مقارنة اتجاه وترتيب الوصول مش كفاية.",
    "answerEn": "A data hazard occurs when overlap threatens the required order of accesses to a value."
  },
  "20.3": {
    "number": "20.3",
    "title": "Flowchart for the instruction cycle",
    "kind": "Book",
    "chapter": 20,
    "source": "../../materials/arch/Arch_Ch20_Book.pdf#page=8",
    "rect": [
      2436,
      8386,
      1210,
      803
    ],
    "atlas": {
      "src": "../../materials/arch/COA_Figure_Details.webp",
      "width": 3654,
      "height": 9222
    },
    "readAr": "ابدأ من Fetch. لو العنوان محتاج Indirect ناخد المسار ده قبل Execute. بعد التنفيذ نفحص المقاطعة المسموحة، وإلا نرجع لجلب الأمر التالي.",
    "pointAr": "ICC يحدد أنهي دورة إحنا فيها؛ Opcode يحدد نوع الأمر. نفس البتات في الـIR ما تعنيش إن إشارات Fetch هي إشارات Execute.",
    "answerEn": "Cycle state, instruction fields, timing and flags jointly determine the required micro-operations."
  },
  "10.18": {
    "number": "10.18",
    "chapter": 10,
    "kind": "Book",
    "title": "Typical 32-bit format and four sign/exponent combinations",
    "source": "../../materials/arch/Arch_Ch10_Book.pdf#page=2",
    "readAr": "اقرا كل سطر من الشمال لليمين: العدد بصيغته العلمية، وبعده الحقول اللي هتتخزّن، ثم نفس القيمة بصيغة تانية. أول Bit لإشارة العدد، مش لإشارة الـExponent؛ الـExponent له Bias مستقل.",
    "pointAr": "قارن سطر الموجب بالسالب لنفس المقدار: الـSign بس يتغيّر. لو غيّرنا الأس من زائد 20 لسالب 20، حقل الأس هو اللي يتغيّر. الـ1 اللي قبل النقطة مش مكتوبة في الـFraction.",
    "answerEn": "A normal value stores the sign, a biased exponent, and the trailing significand bits. The leading 1 is implicit.",
    "captionAr": "اقرا كل سطر من الشمال لليمين: العدد بصيغته العلمية، وبعده الحقول اللي هتتخزّن، ثم نفس القيمة بصيغة تانية. أول Bit لإشارة العدد، مش لإشارة الـExponent؛ الـExponent له Bias مستقل.",
    "rect": [
      0,
      0,
      1037,
      420
    ],
    "atlas": {
      "src": "../../materials/arch/COA_FloatingPoint_Figures.webp",
      "width": 1400,
      "height": 2932
    }
  },
  "10.19": {
    "number": "10.19",
    "chapter": 10,
    "kind": "Book",
    "title": "Representable ranges: integers and the illustrative normalized format",
    "source": "../../materials/arch/Arch_Ch10_Book.pdf#page=3",
    "readAr": "في خط الأعداد فوق، الأعداد الصحيحة متتابعة جوّه حدّين. تحت، الرقم الموجب له أصغر مقدار طبيعي وأكبر مقدار، وبالمثل الناحية السالبة. الفراغ ناحية الصفر صغير في المقدار؛ الخارج ناحية الطرفين كبير.",
    "pointAr": "الرسم خاص بالنموذج المبسّط اللي بيستخدم كل أكواد الأس لأعداد Normal، مش حدود IEEE binary32. الصفر نفسه محتاج معالجة خاصة. «أكبر عدد سالب» عدديًا يعني الأقرب للصفر، مش الأبعد.",
    "answerEn": "Use the stated format before quoting bounds. Underflow concerns magnitudes near zero; overflow concerns magnitudes beyond the finite range.",
    "captionAr": "في خط الأعداد فوق، الأعداد الصحيحة متتابعة جوّه حدّين. تحت، الرقم الموجب له أصغر مقدار طبيعي وأكبر مقدار، وبالمثل الناحية السالبة. الفراغ ناحية الصفر صغير في المقدار؛ الخارج ناحية الطرفين كبير.",
    "rect": [
      0,
      428,
      1095,
      615
    ],
    "atlas": {
      "src": "../../materials/arch/COA_FloatingPoint_Figures.webp",
      "width": 1400,
      "height": 2932
    }
  },
  "10.20": {
    "number": "10.20",
    "chapter": 10,
    "kind": "Book",
    "title": "Spacing of representable floating-point numbers",
    "source": "../../materials/arch/Arch_Ch10_Book.pdf#page=4",
    "readAr": "العلامات على خط الأعداد قيم نقدر نمثّلها. كل ما نتحرك لمدى أس أعلى، الفرق المطلق بين القيم المتجاورة بيكبر. دي مش مسافات متساوية زي عدّ الأعداد الصحيحة.",
    "pointAr": "تكبير مجال القيم مش معناه إن فيه أنماط بتات أكتر لو الطول ثابت. Bits أكتر للأس على حساب الـFraction تزود المدى وتقلّل الدقة المتاحة.",
    "answerEn": "With fixed precision, absolute spacing grows as the exponent increases.",
    "captionAr": "العلامات على خط الأعداد قيم نقدر نمثّلها. كل ما نتحرك لمدى أس أعلى، الفرق المطلق بين القيم المتجاورة بيكبر. دي مش مسافات متساوية زي عدّ الأعداد الصحيحة.",
    "rect": [
      0,
      1051,
      967,
      169
    ],
    "atlas": {
      "src": "../../materials/arch/COA_FloatingPoint_Figures.webp",
      "width": 1400,
      "height": 2932
    }
  },
  "10.21": {
    "number": "10.21",
    "chapter": 10,
    "kind": "Book",
    "title": "IEEE binary32, binary64 and binary128 layouts",
    "source": "../../materials/arch/Arch_Ch10_Book.pdf#page=6",
    "readAr": "في كل سطر نفس الترتيب: Sign ثم Biased exponent ثم Trailing significand. من فوق لتحت العرض الكلي 32 ثم 64 ثم 128. الرقم المكتوب تحت الـFraction هو عدد البتات المخزّنة فعلًا.",
    "pointAr": "في Binary32 فيه 23 Fraction Bits، لكن دقة العدد الـNormal هي 24 Significant Bits بسبب الـHidden 1. نفس الفرق يدي 53 و113 في الصيغتين الأكبر.",
    "answerEn": "The three layouts use 1/8/23, 1/11/52, and 1/15/112 stored bits. Normal precision includes one additional implicit bit.",
    "captionAr": "في كل سطر نفس الترتيب: Sign ثم Biased exponent ثم Trailing significand. من فوق لتحت العرض الكلي 32 ثم 64 ثم 128. الرقم المكتوب تحت الـFraction هو عدد البتات المخزّنة فعلًا.",
    "rect": [
      0,
      1228,
      1004,
      737
    ],
    "atlas": {
      "src": "../../materials/arch/COA_FloatingPoint_Figures.webp",
      "width": 1400,
      "height": 2932
    }
  },
  "10.22": {
    "number": "10.22",
    "chapter": 10,
    "kind": "Book",
    "title": "Floating-point addition and subtraction flowchart",
    "source": "../../materials/arch/Arch_Ch10_Book.pdf#page=11",
    "readAr": "لو العملية SUBTRACT اقلب إشارة Y وكمّلها كجمع. افحص الصفر، ثم وحّد الأسين بتحريك الـSignificand صاحب الأس الأصغر يمين. بعد جمع القيم بإشاراتها شوف الناتج محتاج تطبيع ولا لأ.",
    "pointAr": "Carry بعد الجمع يحرّك الـSignificand يمين ويزوّد الأس. إلغاء بعض البتات ممكن يحتاج Shift شمال وتقليل الأس. الناتج الصفري يرجع صفر؛ أما النتيجة غير الصفرية فتتطبّع ثم تتقرّب حسب الدقة.",
    "answerEn": "Check zeros, align exponents, add signed significands, then normalize and round. Subtraction changes the sign of the second operand.",
    "captionAr": "لو العملية SUBTRACT اقلب إشارة Y وكمّلها كجمع. افحص الصفر، ثم وحّد الأسين بتحريك الـSignificand صاحب الأس الأصغر يمين. بعد جمع القيم بإشاراتها شوف الناتج محتاج تطبيع ولا لأ.",
    "rect": [
      0,
      1973,
      1400,
      951
    ],
    "atlas": {
      "src": "../../materials/arch/COA_FloatingPoint_Figures.webp",
      "width": 1400,
      "height": 2932
    }
  }
};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const digits = value => String(value).replace(/[٠-٩]/g, n => '٠١٢٣٤٥٦٧٨٩'.indexOf(n)).replace(/٫/g,'.');
  const pattern = /(?:الأشكال|الاشكال|أشكال|اشكال|(?:ال)?شكل(?:ين|ي|ا)?|\bFigures?\.?|\bFigs?\.?)\s*[:#(]?\s*((?:\d+\.\d+)(?:[a-c]|\([a-c]\))?(?:\s*(?:[–—,،&]|\band\b|\bto\b|و|-)\s*(?:\d+\.\d+(?:[a-c]|\([a-c]\))?))*)/gi;
  function refs(...values) {
    const found = new Set();
    function walk(value) {
      if (!value) return;
      if (Array.isArray(value)) { value.forEach(walk); return; }
      if (typeof value === 'object') { Object.values(value).forEach(walk); return; }
      for (const match of digits(value).matchAll(pattern)) {
        for (const id of match[1].match(/\d+\.\d+/g) || []) if (figures[id]) found.add(id);
      }
    }
    values.forEach(walk);
    return [...found];
  }
  function sourcePath(path, base) { return base + path.replace(/^(?:\.\.\/){2}/, ''); }
  function artwork(fig, base = '../../') {
    const [x,y,w,h] = fig.rect;
    return `<svg class="rr-source-image" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escape(`Figure ${fig.number}: ${fig.title}`)}">
      <image href="${escape(sourcePath(fig.atlas.src,base))}" width="${fig.atlas.width}" height="${fig.atlas.height}" /></svg>`;
  }
  function explanation(fig) {
    return `<div class="coa-figure-reading" lang="ar" dir="rtl">
      <div class="arch-ar"><strong>اقرا الرسمة كده</strong><p>${escape(fig.readAr)}</p></div>
      <div class="arch-ar"><strong>خد بالك من الفرق</strong><p>${escape(fig.pointAr)}</p></div>
      <p class="coa-figure-english" lang="en" dir="ltr">${escape(fig.answerEn)}</p></div>`;
  }
  function card(number, base = '../../') {
    const fig = figures[number];
    if (!fig) return '';
    return `<figure class="rr-source-figure coa-annotated" data-figure-number="${escape(number)}">
      <figcaption dir="ltr" lang="en">Figure ${escape(number)} · ${escape(fig.title)}</figcaption>
      <button type="button" class="rr-figure-button" data-view-figure="${escape(number)}" aria-label="تكبير شكل ${escape(number)}">${artwork(fig,base)}</button>
      ${explanation(fig)}
      <div class="rr-figure-tools"><button type="button" data-view-figure="${escape(number)}">كبّر الرسمة</button>
        <a href="${escape(sourcePath(fig.source,base))}" target="_blank" rel="noopener">الصفحة الأصلية ↗</a></div></figure>`;
  }
  function many(numbers,base='../../') { return [...new Set(numbers.filter(Boolean))].map(n=>card(n,base)).join(''); }
  function enable(root, base = '../../') {
    if (!root || root.dataset.coaFigureViewer) return;
    root.dataset.coaFigureViewer = '1';
    let dialog;
    let opener;
    root.addEventListener('click',event=>{
      const button=event.target.closest('[data-view-figure]');
      const fig=figures[button?.dataset.viewFigure];
      if (!fig || !root.contains(button)) return;
      event.preventDefault();
      if (!dialog || !dialog.isConnected) {
        dialog=document.createElement('dialog');
        dialog.className='rr-figure-dialog coa-figure-dialog';
        dialog.setAttribute('aria-label','عرض الرسم الأصلي وشرحه');
        root.append(dialog);
        dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
        dialog.addEventListener('click',e=>{
          if(e.target.closest('[data-close-figure]')) dialog.close();
          const zoom=e.target.closest('[data-full-figure]');
          if(!zoom) return;
          const big=dialog.classList.toggle('is-expanded');
          zoom.setAttribute('aria-pressed',String(big));
          zoom.textContent=big?'ملاءمة للشاشة':'الحجم الكبير';
        });
      }
      opener=button;
      dialog.classList.remove('is-expanded');
      dialog.innerHTML=`<header><b dir="ltr" lang="en">Figure ${escape(fig.number)} · ${escape(fig.title)}</b><button type="button" data-close-figure>إغلاق ×</button></header>
        <div class="rr-figure-viewport" tabindex="0">${artwork(fig,base)}</div>${explanation(fig)}<footer>
        <button type="button" data-full-figure aria-pressed="false">الحجم الكبير</button><a href="${escape(sourcePath(fig.source,base))}" target="_blank" rel="noopener">افتح المصدر ↗</a></footer>`;
      dialog.showModal();
      dialog.querySelector('[data-close-figure]').focus();
    });
  }
  function question(q, revealed) {
    const ids = refs(q.q,q.context, ...(revealed ? [q.origin,q.modelAnswerEn,q.whyPoints] : []));
    return ids.map(id => {
      if (revealed) return card(id);
      const fig=figures[id];
      return `<figure class="rr-source-figure coa-annotated" data-figure-number="${id}"><figcaption dir="ltr" lang="en">Figure ${id} · ${escape(fig.title)}</figcaption>
        <button type="button" data-view-figure="${id}" class="rr-figure-button" aria-label="تكبير الرسم">${artwork(fig)}</button>
        <details><summary>تفسير الرسم بعد ما تحاول تجاوب</summary>${explanation(fig)}</details></figure>`;
    }).join('');
  }
  window.COAVisuals = {figures, refs, card, many, artwork, explanation, enable, question};
})();
