/* CS221 · Chapter 3 · §§3.1–3.4. The numeric lecture ID is stable routing metadata. */
window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['2'] = {
  "id": "2",
  "chapterId": "3",
  "courseId": "computer-architecture",
  "title": "Chapter 3 · Computer Function and Interconnection",
  "subtitle": "Computer Function and Interconnection",
  "scope": "Chapter 3 · Sections 3.1–3.4 only",
  "scopeNote": "المقرر هو 3.1 لحد آخر 3.4 بس: سلايدات الشرح لحد سلايد 28، وفي الكتاب لحد ما يبدأ عنوان 3.5 في صفحة 102. الـPoint-to-Point وQPI وPCIe مش ضمن الشرح.",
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
      "intro": "الـProgram عبارة عن Instructions، مش عن الـData اللي هيشتغل عليها. الـInstruction بتحدّد عملية؛ والـData هي القيم اللي العملية هتستخدمها أو هتغيّرها. الاتنين بيتخزّنوا في الـMemory على شكل Bits. الفرق مش في شكل الـBits لوحده؛ الفرق في **الـCPU طلبها ليه**.",
      "bridge": "",
      "subheading": "Fixed wiring or stored instructions?",
      "idea": "في شكل 3.1، فوق، مسار الـData بيمرّ على دواير مترتّبة لشغل معيّن. لو عايز تغيّر تسلسل الشغل في الـHardwired Program، لازم تغيّر التوصيلات اللي محدّداه.\nتحت، فيه مسارين مختلفين: مسار للـData ومسار لأكواد الـInstructions. **الـOpcode بيعرّف نوع العملية**، زي LOAD أو ADD؛ وباقي الـInstruction ممكن يحدّد الـOperand أو مكانه. الـControl Unit بتفكّ الكود وبتطلّع الـControl Signals بتوقيت مناسب. الكود مش هو الإشارات نفسها: أمر واحد ممكن يحتاج أكتر من إشارة على كذا خطوة.\nكده تقدر تغيّر البرنامج بتغيير الـInstructions المتخزّنة بدل إعادة توصيل الدواير. الـCPU غالبًا بيجيبهم بالترتيب، لكن Branch يقدر يغيّر الـPC وبالتالي يغيّر مين يتنفّذ بعده.",
      "termTitle": "The von Neumann model and the hardware alternative",
      "terms": [
        {
          "term": "Shared read-write memory",
          "ar": "الـInstructions والـData بيتخزّنوا مع بعض في نفس الـMemory. لما الـCPU يعمل Fetch، بيفسّر المحتوى كـInstruction؛ ولما يطلب Operand، بيتعامل معاه كـData.\nكلمة مشتركة هنا بتوصف الـMain Memory في نموذج الكتاب، مش معناها إن كل جزء جوّه الكاش لازم يكون مشترك.",
          "en": "Instructions and data share the same read-write memory.",
          "keys": [
            "same read-write memory"
          ],
          "titleAr": "ذاكرة واحدة للقراية والكتابة"
        },
        {
          "term": "Addressable locations",
          "ar": "الـAddress بيختار المكان، مش نوع المحتوى. مفيش Address مخصوص لازم يبقى رقم لمجرد إن اللي متخزّن فيه دلوقتي Data.\nنفس Location ممكن تحتفظ بـOpcode في برنامج وبقيمة في وقت تاني؛ الـAddress يحدّد المكان مش كيفية تفسير البتات.",
          "en": "Memory is addressed by location, regardless of the type of its contents.",
          "keys": [
            "by location"
          ],
          "titleAr": "كل مكان ليه عنوان"
        },
        {
          "term": "Sequential execution",
          "ar": "العادي إن الـCPU يكمّل على الـInstruction اللي بعدها. لو فيه Branch أو Jump، الـProgram هو اللي بيغيّر الترتيب ده.\nالـPC بيتقدّم حسب وحدة العنونة وطول الـInstruction. لو حصل انتقال صريح، القيمة الجديدة للـPC هي اللي تحكم.",
          "en": "Instructions execute in sequence unless the program explicitly changes that sequence.",
          "keys": [
            "unless"
          ],
          "titleAr": "تنفيذ الأوامر بالترتيب"
        },
        {
          "term": "Hardwired program vs. software",
          "ar": "في الـHardwired Program الوصلات بين الدواير نفسها هي اللي محدّدة تسلسل العمليات. في الـSoftware نفس الـHardware ينفّذ تسلسلات مختلفة لأنه بيقرأ أكواد مختلفة.\nHardwired Program بيصف تثبيت شغل البرنامج بالتوصيل. ماتخلطوش مع Hardwired Control Unit في 20.8 اللي تقدر تنفّذ برامج Software مختلفة.",
          "en": "A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware.",
          "keys": [
            "circuit interconnections"
          ],
          "titleAr": "برنامج ثابت بالتوصيلات أو برنامج متخزّن"
        }
      ],
      "takeaway": "لو السؤال قال **three concepts**، اكتب: تخزين مشترك، اختيار المكان بالـAddress بغض النظر عن نوع المحتوى، وتنفيذ بالترتيب إلا لو الـProgram غيّره. وجود Memory لوحده مش تعريف كفاية.",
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
          "how": "مكان واحد؛ Address يختار المكان؛ والـPC يمشي بالترتيب إلا لو الـProgram غيّره.",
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
          "how": "اربط Operation Sequence بالتوصيلات الثابتة.",
          "cues": [
            "Sequence",
            "Logic",
            "Interconnections"
          ],
          "answer": "A hardwired program fixes the operation sequence in the circuit interconnections. Software supplies a sequence of instructions to general-purpose hardware.",
          "titleAr": "برنامج بتوصيلات ثابتة"
        }
      ],
      "examTip": "زود طريقة الوصول بالـAddress وترتيب التنفيذ.",
      "examFocus": "في سؤال الميد مطلوب تميّز الـStored Program من بين اختيارات. في شيت 3.1 المطلوب أوسع: تكتب التلات أفكار كلهم.",
      "walk": {
        "ref": "c3-mid-3",
        "cue": "defining principle",
        "reason": "السؤال طلب مبدأ واحد، مش التلات نقط. اختار الجملة اللي بتجمع Instructions وData في نفس Read-write Memory.",
        "contrast": "If asked for all three concepts?",
        "tip": "زود طريقة الوصول بالـAddress وترتيب التنفيذ.",
        "contrastResult": "Shared memory; address by location; sequential execution unless changed."
      },
      "titleAr": "مكوّنات الكمبيوتر وفكرة البرنامج المتخزّن",
      "openingQuestion": "إزاي نفس الـHardware ينفّذ برنامج مختلف من غير ما نغيّر التوصيلات؟",
      "subheadingAr": "ترتيب الشغل جوّه الوصلات ولا جوّه البرنامج؟",
      "termTitleAr": "فكرة فون نيومان والفرق عن التوصيل الثابت",
      "detailRun": {
        "title": "From a code to a result",
        "arTitle": "من كود العملية لحدّ النتيجة",
        "sourceSlide": 4,
        "steps": [
          {
            "heading": "Supply the program and data",
            "arHeading": "ندخّل اللي الجهاز محتاجه",
            "body": "الـInput Module بياخد اللي جاي من برّه ويحوّله لشكل الجهاز يقدر يتعامل معاه. الـMemory بتحتفظ بالـInstructions وبالـData؛ مش لازم كل Input يتنفّذ أو يتعرض لحظة دخوله.",
            "en": "Input supplies program codes and data in a usable form; memory holds them until needed."
          },
          {
            "heading": "Select the operation",
            "arHeading": "نحدّد المطلوب يتعمل",
            "body": "لما الـCPU يقرا Word على إنها Instruction، بيبص على كود العملية. لو نفس الـMemory اتقرت عشان تجيب Operand، المطلوب قيمتها مش تفسيرها كأمر.",
            "en": "During instruction fetch, the word is interpreted as an instruction. During operand fetch, its value is used as data."
          },
          {
            "heading": "Keep or send the result",
            "arHeading": "نحتفظ بالنتيجة أو نطلّعها",
            "body": "الناتج ممكن يفضل جوّه الـCPU لخطوة بعدها، أو يتكتب في الـMemory، أو يروح للـOutput. الـOutput Module بيوصّل النتيجة للعالم الخارجي بالشكل المناسب. مش كل عملية حساب لازم تطلّع Output على طول.",
            "en": "A result may remain in the CPU, be stored in memory or be sent to an output device."
          }
        ],
        "english": "In a hardwired program, connections determine the sequence. In a stored program, the processor interprets instruction codes to generate the required control signals.",
        "figure": null
      },
      "leadFigure": "3.1",
      "pastRefs": [
        "mid-2026-q3"
      ]
    },
    {
      "id": "registers",
      "section": "3.1",
      "title": "CPU Registers and I/O Buffers",
      "enTitle": "CPU Registers and I/O Buffers",
      "intro": "الـRegister مكان تخزين صغير وسريع جوّه الـCPU. مش كل الـRegisters بتحتفظ بنفس نوع المعلومة. فيه مكان بيقول نروح **فين**، ومكان ما يستقبلش حاجة غير لما الـWord نفسها ترجع. عشان تفهم أسامي الشكل 3.2، اسأل الأول: بنتعامل مع Memory ولا I/O؟ ومع Address ولا Contents؟",
      "bridge": "بعد ما عرفنا إن الوصول حسب الـAddress، محتاجين نعرف مين بيشيل الـAddress ومين بيشيل المحتوى.",
      "subheading": "A memory access has two sides",
      "idea": "في الـRead، الـCPU يحدّد مكان في الـMAR ويطلب القراية. عنوان المكان مش بيتحوّل للقيمة؛ الـMemory بتستخدمه عشان تختار الـWord وبترجّع محتواها للـMBR. في الـWrite، نفس الـMAR يحدّد المكان بس المرادي الـMBR فيه القيمة اللي رايحة تتكتب.\nمع جهاز I/O بنتعامل مع Port بدل مكان في الـMemory. نفس التقسيمة تنفع: الـI/O AR للاختيار، والـI/O BR للحاجة اللي اتنقلت. الـI/O Module كمان ممكن يبقى ليه Buffer عنده؛ ده مش هو بالضرورة الـI/O BR اللي الشكل راسمه جوّه الـCPU.",
      "termTitle": "Six registers, three pairs",
      "terms": [
        {
          "term": "PC — Program Counter",
          "ar": "بيحتفظ بعنوان الـInstruction الجاية للـFetch. وقت الـFetch العنوان بيروح للـMemory، وبعدها الـPC يتقدّم للمكان اللي بعده حسب طول الـInstruction.\nأثناء الـExecute يفضل عنوان الجاي محفوظ حتى لو احتجنا عنوان تاني للـOperand.",
          "en": "Holds the address of the next instruction to be fetched.",
          "keys": [
            "next instruction"
          ],
          "titleAr": "عنوان الأمر اللي هيتجاب بعد كده"
        },
        {
          "term": "IR — Instruction Register",
          "ar": "بيمسك الـInstruction اللي اتجابت عشان الـCPU يفكّها وينفّذها. بيمسك المحتوى، مش عنوان الـInstruction الجاية.\nالـWord في الـMBR ممكن تتبدّل لما نجيب Operand، لكن وجود الأمر الحالي في IR يسمح للـCPU يفضل عارف هو بينفّذ إيه.",
          "en": "Holds the instruction being decoded or executed.",
          "keys": [
            "instruction being decoded or executed"
          ],
          "titleAr": "الأمر اللي المعالج شغّال عليه"
        },
        {
          "term": "MAR — Memory Address Register",
          "ar": "لو هنعمل Memory Read أو Memory Write، بنحط عنوان المكان هنا. مش بنحط فيه القيمة اللي طالعة من المكان.\nفي نفس الدورة يقدر الـMAR يشيل عنوان الأمر أولًا، ثم عنوان الـOperand؛ ده مش تغيير في وظيفة الـRegister.",
          "en": "Specifies the address of the next memory read or write.",
          "keys": [
            "address"
          ],
          "titleAr": "عنوان المكان اللي هنقراه أو نكتب فيه"
        },
        {
          "term": "MBR — Memory Buffer Register",
          "ar": "في الـRead بيستقبل الـWord اللي راجعة من الـMemory. في الـWrite بيمسك الـWord اللي هتروح لها.\nاختبار بسيط: مين هيشيل 0003H الراجعة من 940H؟ اللي بيشيل المحتوى، مش اللي اختار العنوان.",
          "en": "Holds data to be written to memory or receives data read from memory.",
          "keys": [
            "data"
          ],
          "titleAr": "الكلمة اللي رايحة للذاكرة أو جاية منها"
        },
        {
          "term": "I/O AR — I/O Address Register",
          "ar": "ده للـI/O مش للـMemory. الـCPU بيحدّد عنوان الـDevice أو الـPort اللي هيتعامل معاه.\nتحديد الـPort خطوة اختيار الوجهة؛ الإشارة اللي بتقول Read أو Write هي اللي تحدد اتجاه النقل.",
          "en": "Specifies the I/O device or port for the transfer.",
          "keys": [
            "device or port"
          ],
          "titleAr": "عنوان منفذ الإدخال أو الإخراج"
        },
        {
          "term": "I/O BR — I/O Buffer Register",
          "ar": "بيمسك الـData اللي رايحة للـDevice أو جاية منه مؤقتًا. ده المحتوى نفسه، مش الـPort Address.\nالـBuffer يساعد التبادل بين طرفين بسرعات مختلفة. لو السؤال عن رقم الجهاز مش هتختار Buffer.",
          "en": "Temporarily holds data exchanged between the CPU and an I/O module.",
          "keys": [
            "data exchanged"
          ],
          "titleAr": "البيانات المتنقلة من الجهاز أو ليه"
        }
      ],
      "takeaway": "رتّب الستة: PC وIR للجاي والحالي؛ MAR وMBR لعنوان ومحتوى الـMemory؛ وI/O AR وI/O BR للـPort والـData بتاعته. كلمة **next** لوحدها مش كفاية: next instruction غير next memory read or write.",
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
          "how": "اسأل: عايز أجيب منين ولا أنا ماسك إيه دلوقتي؟",
          "cues": [
            "Next address",
            "Current instruction"
          ],
          "answer": "PC: next instruction address. IR: current instruction.",
          "titleAr": "عنوان الجاي والأمر الحالي"
        },
        {
          "label": "MAR vs. MBR",
          "how": "A مع Address وB مع Buffer. عنوان الحاجة غير الحاجة نفسها.",
          "cues": [
            "Address",
            "Transferred word"
          ],
          "answer": "MAR: address of the memory access. MBR: data read or data to write.",
          "titleAr": "العنوان ومحتوى الذاكرة"
        },
        {
          "label": "I/O AR vs. BR",
          "how": "نفس فرق العنوان والمحتوى بس المرادي مع الـPort.",
          "cues": [
            "Port",
            "Payload"
          ],
          "answer": "I/O AR selects the port. I/O BR holds the transferred data.",
          "titleAr": "المنفذ والبيانات اللي اتنقلت"
        }
      ],
      "examTip": "Contents غير Address. الـMBR بيمسك اللي راجع من الـMemory.",
      "examFocus": "ابدأ بالكلمة اللي بعد Address. سؤال الـPC وسؤال الـMAR شبه بعض لو وقفت قراية عند كلمة Address.",
      "walk": {
        "ref": "c3-mid-4",
        "cue": "next instruction",
        "reason": "الأهم هنا next instruction. لو كان مطلوب الـWord نفسها، PC ماكانتش هتنفع.",
        "contrast": "What holds the contents just read from memory?",
        "tip": "Contents غير Address. الـMBR بيمسك اللي راجع من الـMemory.",
        "contrastResult": "Memory Buffer Register (MBR)."
      },
      "titleAr": "أماكن التخزين السريعة جوّه المعالج ومخازن الإدخال والإخراج المؤقتة",
      "openingQuestion": "إزاي الـCPU يحتفظ بمكان الأمر الجاي وفي نفس الوقت يشتغل بالأمر الحالي؟",
      "subheadingAr": "كل تعامل مع الذاكرة فيه عنوان ومحتوى",
      "termTitleAr": "ست أماكن تخزين: افهمهم تلات أزواج",
      "detailRun": {
        "title": "One instruction, two memory addresses",
        "arTitle": "أمر واحد محتاج عنوانين مختلفين",
        "sourceSlide": 7,
        "steps": [
          {
            "heading": "Fetch from 300H",
            "arHeading": "نجيب الأمر منين؟",
            "body": "في مثال شكل 3.5 الـPC بيبدأ عند 300H. لو فسّرنا الـFetch بالمسار العام بتاع شكل 3.2، العنوان 300H يروح للـMAR والـMemory ترجع `1940H` في الـMBR. المحتوى يروح للـIR والـPC يتقدّم لـ301H. شكل 3.5 نفسه بيعرض PC وIR وAC بس.",
            "en": "In the lecture example, fetch M[300H] = 1940H into IR; the next sequential PC is 301H."
          },
          {
            "heading": "Read from 940H",
            "arHeading": "نجيب القيمة منين؟",
            "body": "نفكّ `1940H`: الكود 1 في جدول المحاضرة معناه LOAD، و940H عنوان الـOperand. الـMAR دلوقتي محتاج 940H، مش 301H. الـMBR يجيب `0003H`، وبعدها الـAC يمسكها. الـPC لسه محفوظ للـFetch الجاي.",
            "en": "Decode 1940H as LOAD from 940H. Read M[940H] = 0003H into AC; PC still points to 301H."
          },
          {
            "heading": "Compare at the boundary",
            "arHeading": "نبص بعد ما الخطوة تخلص",
            "body": "بعد الـLOAD عندنا IR فيه الأمر `1940H`، وAC فيه القيمة `0003H`، وPC فيه عنوان الجاي `301H`. عشان كده **next instruction address** غير **contents of the addressed location** حتى لو الاتنين جُم في سؤال عن نفس الخطوة.",
            "en": "At the end of LOAD: IR = 1940H, AC = 0003H, PC = 301H. A value is not its address."
          }
        ],
        "english": "PC supplies the next fetch address. MAR selects a location for a memory access. MBR carries the word; IR keeps the current instruction.",
        "figure": null
      },
      "leadFigure": "3.2",
      "pastRefs": [
        "mid-2026-q4"
      ]
    },
    {
      "id": "cycle",
      "section": "3.2",
      "title": "Fetch and Execute",
      "enTitle": "Fetch and Execute",
      "intro": "كل Instruction بتبدأ بسؤال واحد: الأمر الجاي فين؟ الـFetch بيرد على السؤال ده ويجيب الـInstruction. بعد ما توصل، الـCPU يقدر يسأل سؤال تاني: **الأمر ده طالب إيه؟** والإجابة هي اللي بتحدد شغل الـExecute. عشان كده الـFetch شبه ثابت، لكن الـExecute بتختلف من أمر للتاني.",
      "bridge": "دلوقتي بدل ما نحفظ أسماء الـRegisters منفصلة، هنمشي على الـFetch ونشوف كل واحد بيستخدم إمتى.",
      "subheading": "Follow the PC, then the opcode",
      "idea": "في بداية الدورة، الـPC فيه عنوان الـInstruction الجاية. الـCPU يقراها من الـMemory، يحطها في الـIR، ويجهّز الـPC للعنوان اللي بعده. التقدّم بيبقى على قدّ طول الـInstruction بوحدة العنونة المستخدمة؛ في جهاز المثال كل Instruction واخدة Word واحدة، فبنتقدّم عنوان واحد.\nبعد الـFetch، الـOpcode يقول نعمل إيه وباقي الـInstruction يساعدنا نلاقي الـOperand. الـOperand ممكن يبقى قيمة هنقراها أو مكان هنكتب فيه. لو الأمر Branch، الـAddress ممكن يبقى هدف الـFetch الجاي بدل ما يبقى مكان Data.",
      "termTitle": "The cycle and its possible outcomes",
      "terms": [
        {
          "term": "Fetch",
          "ar": "بنقرا الـInstruction من المكان اللي الـPC بيشاور عليه. كلمة fetch هنا معناها read، مش decode ومش write.\nالمحتوى اللي جاي من عنوان الأمر بننسخه للـIR؛ مش بنعتبره نتيجة العملية حتى لو شكله رقم Hex.",
          "en": "Fetch the instruction addressed by the PC into the IR and advance the PC.",
          "keys": [
            "into the IR"
          ],
          "titleAr": "جلب الأمر من الذاكرة"
        },
        {
          "term": "Execute",
          "ar": "الـCPU يفك الـOpcode ويعمل العملية المطلوبة. ممكن ينقل بينه وبين الـMemory، أو بينه وبين الـI/O، أو يعمل حساب أو منطق، أو يغيّر ترتيب التنفيذ. Instruction واحدة ممكن تجمع أكتر من نوع.\nلو السؤال بيسأل عن Execute لازم تعرف الـOpcode الأول. قراءة Operand ممكن تكون جزء من تنفيذ LOAD أو ADD، مش Fetch لأمر جديد.",
          "en": "Execution may involve processor–memory transfer, processor–I/O transfer, data processing, or control.",
          "keys": [
            "or control"
          ],
          "titleAr": "تنفيذ العملية المطلوبة"
        },
        {
          "term": "Control transfer",
          "ar": "في مثال الكتاب لو الـInstruction عند 149 بتطلب الانتقال لـ182، الـFetch الجاي هيكون من 182، مش من 150. الـBranch غيّر الـPC، ما غيّرش مكان تخزين الـInstruction القديمة.\nالقفزة مش محتاجة تغيّر الـWord المتخزّنة في عنوان 149؛ هي بتعدل Address اللي الجلب الجاي هيستخدمه.",
          "en": "A branch changes the PC and therefore the next fetch address.",
          "keys": [
            "changes the PC"
          ],
          "titleAr": "نقل التنفيذ لعنوان تاني"
        },
        {
          "term": "Repeat or halt",
          "ar": "بعد الـExecute بنرجع نعمل Fetch تاني، إلا لو فيه HALT أو سبب يوقف التشغيل. ولو فيه Interrupt مسموح، الـCPU يتعامل معاه عند الحد بين الـInstructions.\nتكرار الدورة معناه الانتقال لأمر جديد حسب الـPC. الـHALT يمنع الرجوع العادي للـFetch.",
          "en": "Repeat fetch and execute until the processor halts or execution is otherwise stopped.",
          "keys": [
            "Repeat fetch and execute"
          ],
          "titleAr": "نكمل الدورة أو نوقّف التنفيذ"
        }
      ],
      "takeaway": "لو المطلوب **basic instruction cycle**، اكتب: Fetch، وبعدها Decode and execute، ثم كرّر إلا لو حصل Halt. لو المطلوب Data Flow، سمّي كمان مصدر العنوان، ومحتوى الـMemory راح فين، وإيه اللي اتحدّث.",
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
          "how": "اقرأ الجاية، نفّذها، وارجع هات اللي بعدها.",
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
          "how": "اربط المكانين Memory وI/O بنوعين من النقل، وبعدهم Processing وControl.",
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
      "examTip": "سمّي مصدر العنوان، ومرحلة القراية، ووجهة الـInstruction.",
      "examFocus": "الدكتور ممكن يطلب وصف الدورة، أو يطلب تتبّع الـData Flow جوّاها. طول إجابتك يتحدد بالفعل اللي في أول السؤال.",
      "walk": {
        "ref": "c3-dr-4",
        "cue": "basic instruction cycle",
        "reason": "اكتب فعل في كل خطوة: Fetch ينقل الـInstruction؛ Execute ينفّذ المطلوب. ما تكتبش أسماء الـRegisters بدل الخطوتين.",
        "contrast": "What if the question asks for fetch data flow?",
        "tip": "سمّي مصدر العنوان، ومرحلة القراية، ووجهة الـInstruction.",
        "contrastResult": "PC → MAR; memory → MBR → IR; advance the PC."
      },
      "titleAr": "جلب الأمر وتنفيذه",
      "openingQuestion": "ليه القراية اللي بتجيب الأمر مش هي نفس القراية اللي بتجيب البيانات؟",
      "subheadingAr": "تابع عنوان الجاي، وبعدها بص على كود العملية",
      "termTitleAr": "مرحلتين، بس النتيجة مش دايمًا حساب",
      "detailRun": {
        "title": "Four kinds of processor action",
        "arTitle": "أربع حاجات ممكن تحصل وقت التنفيذ",
        "sourceSlide": 10,
        "steps": [
          {
            "heading": "Processor–memory",
            "arHeading": "نقل بين المعالج والذاكرة",
            "body": "في LOAD وSTORE فيه Data بتعدّي بين الـCPU والـMemory. الـLOAD بيغيّر الوجهة جوّه الـCPU، والـSTORE بيغيّر مكان في الـMemory. الاتنين بدؤوا بـFetch عادي، لكن اتجاه النقل في الـExecute عكس بعض.",
            "en": "LOAD brings a value into the processor; STORE writes a value to memory."
          },
          {
            "heading": "Processor–I/O",
            "arHeading": "نقل بين المعالج ووحدة الإدخال والإخراج",
            "body": "لو الـInstruction بتقرا من Port أو بتكتب فيه، المصدر أو الوجهة هنا I/O Module. ده نقل Data مش حساب عليها.",
            "en": "An I/O read or write transfers data between a port and the processor."
          },
          {
            "heading": "Data processing",
            "arHeading": "شغل على القيمة نفسها",
            "body": "في ADD بننتج قيمة جديدة. لو الـOperand جاي من الـMemory يبقى نفس الـInstruction جمعت نقل ومعالجة؛ الأربع فئات **مش أربع مراحل إجبارية**.",
            "en": "ADD computes a new value and may first need to read an operand from memory."
          },
          {
            "heading": "Control",
            "arHeading": "تغيير ترتيب التنفيذ",
            "body": "في مثال الكتاب الـInstruction عند 149 ممكن تطلب الانتقال لـ182. ساعتها الـPC يتغيّر لـ182، والـFetch الجاي مش هيكون من 150. الـBranch غيّر المسار، مش برنامج الـMemory نفسه.",
            "en": "A branch at 149 to 182 selects 182, not 150, as the next fetch address."
          }
        ],
        "english": "Fetch obtains the instruction; execution performs the operation it specifies. An instruction can involve more than one category of action.",
        "figure": null
      },
      "leadFigure": "3.3",
      "pastRefs": []
    },
    {
      "id": "states",
      "section": "3.2",
      "title": "Instruction Cycle States",
      "enTitle": "Instruction Cycle States",
      "intro": "شكل 3.3 بيلخّص الدورة في Fetch وExecute. شكل 3.6 بيفتح نفس الدورة من جوّه. افصل بين تلات حاجات: **المكان فين؟ القيمة إيه؟ هنعمل فيها إيه؟** لما تفرّق بينهم، اتجاه السهم وسبب تكراره يبقوا مفهومين.",
      "bridge": "إحنا دلوقتي بنفصّل نفس الـFetch والـExecute اللي خدناهم، مش بندرس دورة تانية.",
      "subheading": "Separate the instruction path from the operand path",
      "idea": "أول جزء بيتعامل مع الـInstruction: نحدّد عنوانها، نجيبها، ونفكّ العملية. الجزء اللي بعده يتعامل مع الـOperands: نحدّد عناوينهم لو محتاجين، نجيب القيم، ننفّذ، ونوصل النتيجة لمكانها.\nفي الشكل فيه سبع حالات مختلفة بالاسم. هتشوف OAC قبل القراية وكمان ناحية الكتابة: الاسم واحد عشان الشغل واحد، وهو حساب عنوان، لكن العنوان المرادي لوجهة النتيجة. ولو الحاجة موجودة جوّه الـCPU، مش لازم يحصل Memory Access خارجي ليها.",
      "termTitle": "Read the seven state names",
      "terms": [
        {
          "term": "Instruction address calculation (IAC)",
          "ar": "بنحدّد عنوان الـInstruction اللي هتتجاب. لو الـInstruction طولها 16 bits، خطوة الـPC ممكن تكون Word واحدة في Word-addressed memory أو 2 Bytes في Byte-addressed memory.\nدي خطوة حساب/تحديد المكان قبل النقل، فلا تخلط بينها وبين ظهور محتوى الكلمة في IR.",
          "en": "Determine the address of the next instruction.",
          "keys": [
            "address"
          ],
          "titleAr": "تحديد عنوان الأمر الجاي"
        },
        {
          "term": "Instruction fetch (IF)",
          "ar": "بنقرا الـInstruction اللي عنوانها اتحدّد ونجيبها للـCPU.\nالـIF يتعامل مع الـInstruction كلها. لو بعده هنقرا A وB في مثال ADD، الاتنين Operand Fetch مش IF.",
          "en": "Read the instruction from memory into the processor.",
          "keys": [
            "instruction"
          ],
          "titleAr": "جلب الأمر من الذاكرة"
        },
        {
          "term": "Instruction operation decoding (IOD)",
          "ar": "نفك الـOpcode عشان نعرف العملية محتاجة إيه: كام Operand؟ وهنحتاج نروح للـMemory أو الـI/O؟\nفكّ الكود يحدد نحتاج مراحل الـOperands ولا ممكن نكمل داخليًا من غير زيارة Memory إضافية.",
          "en": "Decode the instruction to identify the operation and its operands.",
          "keys": [
            "Decode"
          ],
          "titleAr": "فكّ كود العملية"
        },
        {
          "term": "Operand address calculation (OAC)",
          "ar": "بنحسب مكان الـOperand أو مكان النتيجة. دي خطوة تحديد عنوان، مش قراءة القيمة.\nعنوان الـDestination ممكن ما يبقاش نفس عنوان الـSource. الشكل عشان كده بيعيد مرحلة حساب العنوان قبل Store.",
          "en": "Determine the address of an input operand or output destination.",
          "keys": [
            "address"
          ],
          "titleAr": "حساب عنوان القيمة أو وجهة الناتج"
        },
        {
          "term": "Operand fetch (OF)",
          "ar": "بعد العنوان، نجيب قيمة الـOperand من الـMemory أو الـI/O. لو القيمة جوّه الـCPU أصلًا مش لازم يحصل نقل خارجي.\nلو فيه أكتر من قيمة، الأولى لازم تفضل محفوظة وإحنا بنجيب التانية؛ وده يفسّر السهم الراجع لنفس مرحلة الـOperands.",
          "en": "Fetch the operand from memory or I/O when required.",
          "keys": [
            "operand"
          ],
          "titleAr": "جلب القيمة المطلوبة"
        },
        {
          "term": "Data operation (DO)",
          "ar": "هنا الشغل على القيم نفسها، سواء Arithmetic أو Logical أو عملية تانية محدداها الـInstruction.\nدي اللحظة اللي يحصل فيها التغيير الحسابي مش مجرد وصول البيانات للمكان الصحيح.",
          "en": "Perform the specified operation on the operands.",
          "keys": [
            "Perform"
          ],
          "titleAr": "تنفيذ العملية على القيم"
        },
        {
          "term": "Operand store (OS)",
          "ar": "لو النتيجة لازم تخرج من الـCPU، بنكتبها في المكان المطلوب في الـMemory أو الـI/O. لو فيه نتايج كتير ممكن نكرّر التخزين.\nالنتيجة لو اتحسبت جوّه الـCPU مش لازم تكون اتكتبت في نفس اللحظة في الـMemory؛ الـStore هو الخطوة المنفصلة اللي بتعمل كده.",
          "en": "Write the result to its destination in memory or I/O.",
          "keys": [
            "result"
          ],
          "titleAr": "تخزين الناتج في وجهته"
        }
      ],
      "takeaway": "ما تخلطش **Operand address calculation** مع **Operand fetch**: الأولى بتطلع عنوان، والتانية بترجع قيمة. ومش كل سهم في الشكل لازم يتاخد في كل Instruction.",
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
          "how": "أول تلاتة: عنوان الـInstruction، جلبها، وفكّها.",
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
          "how": "عنوان ثم قيمة ثم شغل ثم حفظ، حسب اللي الـInstruction محتاجاه.",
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
      "examTip": "ساعتها اتجاه النقل للخارج، مش حساب عنوان ولا جلب.",
      "examFocus": "خد بالك من الفعل: calculate غير fetch وغير store. مش كل سؤال فيه Operand يبقى بيسأل عن نفس الحالة.",
      "walk": {
        "ref": "c3-pr-4",
        "cue": "without yet reading",
        "reason": "لو بيحسب العنوان بس، نقف عند OAC. لما يجيب القيمة من المكان تبقى OF.",
        "contrast": "Which state writes the result back?",
        "tip": "ساعتها اتجاه النقل للخارج، مش حساب عنوان ولا جلب.",
        "contrastResult": "Operand store (OS)."
      },
      "titleAr": "الخطوات التفصيلية لدورة تنفيذ الأمر",
      "openingQuestion": "لو عندنا Instruction واحدة، ليه ممكن نروح للـMemory كذا مرة قبل الـFetch الجاي؟",
      "subheadingAr": "افصل جلب الأمر عن جلب القيم اللي هيستخدمها",
      "termTitleAr": "كل اسم من السبعة بيوصف شغل مختلف",
      "detailRun": {
        "title": "PDP-11 · ADD B,A",
        "arTitle": "مثال الكتاب: نجمع قيمتين ونرجّع الناتج في المكان الصح",
        "sourceSlide": 13,
        "steps": [
          {
            "heading": "Fetch and decode once",
            "arHeading": "نجيب الأمر ونفكّه مرة واحدة",
            "body": "هنا `ADD B,A` معناها نجمع محتوى A ومحتوى B ونكتب الناتج في A. الـCPU يجيب الـInstruction من عنوانها؛ لسه ماجبش قيمة A ولا قيمة B.",
            "en": "Fetch and decode the single ADD instruction. A is the destination in the book’s ADD B,A example."
          },
          {
            "heading": "Read both operands",
            "arHeading": "نقرا القيمتين من غير ما نضيّع الأولى",
            "body": "يقرا محتوى A ويحفظه مؤقتًا، وبعدين يقرا محتوى B. دي مرتين Operand Fetch، مش اتنين Instruction Fetch. لو محتاج يحسب عنوان كل Operand، هيعمل OAC قبل القراية.",
            "en": "Fetch the values of A and B, retaining the first while obtaining the second."
          },
          {
            "heading": "Operate, then store",
            "arHeading": "الحساب حاجة والكتابة حاجة تانية",
            "body": "يجمع القيمتين جوّه الـCPU، وبعدها يكتب النتيجة في A، مش في B. في الخطوات اللي الكتاب عارضها فيه جلب واحد للأمر، وقرايتين للقيم، وكتابة واحدة للنتيجة؛ كل ده **دورة Instruction واحدة**.",
            "en": "Add the operands internally; write the sum to A. The fetch, two operand reads and result write belong to a single instruction cycle."
          },
          {
            "heading": "Follow only the needed loops",
            "arHeading": "نفهم الأسهم الراجعة",
            "body": "سهم Multiple operands معناه لسه في قيمة محتاجين نجيبها. Multiple results معناه لسه في نتيجة محتاجة تتكتب. ولو العملية على String أو Vector، نقدر نكرّر شغل الـOperands لعناصر أكتر من غير ما نبدأ برنامج جديد.",
            "en": "Additional operands, results or vector elements can repeat parts of the operand path."
          }
        ],
        "english": "One instruction cycle may require several operand accesses. Address calculation, reading an operand, operating on it, and storing the result are distinct states.",
        "figure": null
      },
      "leadFigure": "3.6",
      "pastRefs": [
        "final-dec-2025-q2-b"
      ]
    },
    {
      "id": "interrupts",
      "section": "3.2",
      "title": "Interrupts and the Interrupt Cycle",
      "enTitle": "Interrupts and the Interrupt Cycle",
      "intro": "طلب الـI/O ووقت تنفيذه مش نفس الحاجة. الـCPU ممكن يبعث أمر للطابعة بسرعة، لكن الطباعة نفسها تاخد وقت. الـInterrupt بيدي الجهاز طريقة يقول للـCPU إن فيه حدث محتاج خدمة، بدل ما الـCPU يفضل مستنّي طول المدة. مش الهدف إن الطابعة تشتغل أسرع؛ الهدف إننا **نستفيد بوقت الـCPU**.",
      "bridge": "في آخر الـExecute كنا هنروح للـFetch الجاي. هنا بنضيف سؤال قبل الـFetch: فيه Interrupt مسموح ومستنّي؟",
      "subheading": "What changes at an instruction boundary?",
      "idea": "في نموذج الـI/O في شكل 3.9، بعد ما الـCPU يخلّص الـInstruction الحالية، بيشوف: فيه Interrupt مستنّي؟ ومسموح أخدمه دلوقتي؟ لو لأ، يجيب الـInstruction الجاية عادي. لو آه، اللي هيتغيّر هو الـPC اللي كان هيحدد الجلب الجاي.\nقبل ما يغيّر الـPC، لازم يحتفظ بعنوان الرجوع وبالـState اللي هيحتاجها لما يرجع. بعدها يبدأ Fetch من عنوان الـHandler. الـISR اختصار Interrupt Service Routine: دي شوية Instructions عادية، بس وظيفتها تخدم الحدث. بعد الخدمة نرجّع الـState ونكمّل. إشارة الـInterrupt نفسها **مش** الـISR، ومش الـData اللي الجهاز كان بينقلها.",
      "termTitle": "Identify the cause, not just the name",
      "terms": [
        {
          "term": "Program interrupt",
          "ar": "سببه حاجة حصلت وقت تنفيذ الـInstruction، زي Arithmetic Overflow أو Division by Zero أو Illegal Instruction. مش أي حدث جاي من Hardware يبقى Hardware Failure.\nالسبب هنا نوع الحدث، مش اسم القطعة اللي اكتشفته. تقسيم المقرر يفرّق بين غلط الحساب وعطل الجهاز.",
          "en": "Generated by a condition resulting from instruction execution, such as division by zero.",
          "keys": [
            "instruction execution"
          ],
          "titleAr": "مقاطعة سببها تنفيذ أمر"
        },
        {
          "term": "Timer interrupt",
          "ar": "الـTimer بينبّه الـOS في أوقات يحدّدها، عشان يقدر يعمل مهام دورية. مش سببه نتيجة عملية حساب غلط.\nالـOS يستفيد من الأحداث الدورية عشان مهام لازم ترجع في أوقات محددة، حتى لو البرنامج الحالي مابيطلبهاش.",
          "en": "Generated by a timer so the operating system can perform regular tasks.",
          "keys": [
            "timer"
          ],
          "titleAr": "مقاطعة من المؤقّت"
        },
        {
          "term": "I/O interrupt",
          "ar": "الـI/O Module بينبّه إن عملية خلصت، أو إنه جاهز، أو حصلت مشكلة في الـI/O.\nبعد التنبيه، الـHandler يراجع الحالة ويعمل المطلوب؛ نفس الإشارة مش لازم تشيل كل البيانات.",
          "en": "Generated by an I/O module to signal readiness, completion, or an I/O error.",
          "keys": [
            "I/O module"
          ],
          "titleAr": "مقاطعة من وحدة إدخال أو إخراج"
        },
        {
          "term": "Hardware failure interrupt",
          "ar": "ده عطل في الـHardware نفسه زي Power Failure أو Memory Parity Error.\nخطأ Parity في Memory مثال إن المحتوى اللي اتقرا مش موثوق، فمش مجرد نتيجة برنامج صفر أو Overflow.",
          "en": "Generated by hardware failure, such as a power failure or memory parity error.",
          "keys": [
            "hardware failure"
          ],
          "titleAr": "مقاطعة بسبب عطل في الجهاز"
        },
        {
          "term": "Short and long I/O waits",
          "ar": "في أشكال الـWRITE، جزء بيجهّز الطلب وجزء بيبدأ الـI/O وجزء بيخلّصه. مع الـInterrupts شغل الـCPU والـI/O ممكن يحصلوا في نفس الوقت. لو الـProgram احتاج الـDevice تاني قبل ما يخلص، لسه ممكن يستنى.\nفترة شغل مفيد أثناء الـI/O ممكن تقلّل الزمن الكلي، لكن دخول الـHandler والخروج منها لهم تكلفة برضه.",
          "en": "Interrupts overlap processing and I/O; they do not make a device faster or eliminate every wait.",
          "keys": [
            "overlap processing and I/O"
          ],
          "titleAr": "لما انتظار الجهاز يبقى قصير أو طويل"
        }
      ],
      "takeaway": "لما تقرا **cause** صنّف السبب: Divide by zero غير Timer، وMemory Parity Error غير نتيجة حساب غلط. ولما تقرا **data flow during the interrupt cycle**، ابدأ بحفظ مكان الرجوع قبل تغيير الـPC.",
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
          "how": "حدّد هنرجع لفين، نخدم مين، ونكمّل منين.",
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
          "how": "سمّي المصدر: Program، ساعة، جهاز I/O، أو عطل.",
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
      "examTip": "ده عطل في الـHardware، مش عملية حساب غلط.",
      "examFocus": "في الصح والغلط متحكمش من أول نص الجملة. اتأكد إن سبب الحدث راكب على نوع الـInterrupt المكتوب في آخرها.",
      "walk": {
        "ref": "c3-mid-8",
        "cue": "timer interrupt",
        "reason": "احكم من سبب الحدث. Division by zero حصل أثناء تنفيذ Instruction؛ الجملة اللي بتقول Timer غلط.",
        "contrast": "What if the cause is a memory parity error?",
        "tip": "ده عطل في الـHardware، مش عملية حساب غلط.",
        "contrastResult": "Hardware failure interrupt."
      },
      "titleAr": "المقاطعات وإزاي المعالج بيخدمها",
      "openingQuestion": "لو جهاز الـI/O لسه بيكتب، هل لازم الـCPU يقف معاه لحد ما يخلص؟",
      "subheadingAr": "إيه اللي بيتغيّر بين أمر والتاني؟",
      "termTitleAr": "اعرف نوع المقاطعة من سببها",
      "detailRun": {
        "title": "Read the WRITE timing figures",
        "arTitle": "نفهم رسومات توقيت الكتابة",
        "sourceSlide": 17,
        "steps": [
          {
            "heading": "Without interrupts",
            "arHeading": "لو مفيش تنبيه من الجهاز",
            "body": "في شكل 3.7، الـUser Program يوصل لـWRITE فيسلّم للـI/O Program. الجزء 4 بيحضّر للطلب ويبدأ الـI/O. من غير Interrupts، الـProgram في المثال مستنّي انتهاء العملية قبل ما الجزء 5 يخلّص الشغل ويرجّع التحكم.",
            "en": "After issuing the WRITE command, execution in this example waits for the device before completing the I/O routine."
          },
          {
            "heading": "Short I/O wait",
            "arHeading": "الجهاز يخلص وإحنا بنكمّل شغلنا",
            "body": "مع الـInterrupt، الـCPU يرجع يكمل الشغل بعد بدء الـI/O. لو الجهاز خلص وإحنا جوّه الجزء 2 من الـUser Program، ننفّذ الـHandler وبعدين نكمّل باقي الجزء 2. الجزء قبل المقاطعة وبعدها هما أجزاء من نفس الشغل.",
            "en": "Useful program work overlaps the device operation; the handler splits a user-code segment into two execution intervals."
          },
          {
            "heading": "Long I/O wait",
            "arHeading": "الطلب التاني يحتاج جهاز لسه مشغول",
            "body": "لو الـProgram وصل لـWRITE تانية والجهاز لسه بيخلص الأولى، ممكن يستنّى عند النقطة دي. بس الشغل اللي عمله بين الطلبين ما ضاعش. عشان كده وجود Interrupts يقلّل الانتظار، **مش شرط يلغيه كله**.",
            "en": "A later WRITE can still encounter a busy device; interrupts do not eliminate all waits."
          },
          {
            "heading": "Resume the interrupted program",
            "arHeading": "نرجع من غير ما نبدأ من الأول",
            "body": "بعد خدمة الحدث نستعيد عنوان الرجوع والـState المناسبة. في مثال الـI/O بنرجع للـInstruction الجاية اللي كانت هتتجاب، مش نعيد الـProgram كله. سلوك أخطاء تنفيذ الـInstructions موضوع مختلف عن مثال توقيت الـI/O ده.",
            "en": "After servicing the I/O event, restore the saved context and fetch from the saved return address."
          }
        ],
        "english": "An interrupt can overlap useful CPU work with device activity. Save the return context, service the event, then restore the context; the device itself is not made faster.",
        "figure": "3.7"
      },
      "leadFigure": "3.9",
      "pastRefs": [
        "mid-2026-q8",
        "final-dec-2025-q4-c"
      ]
    },
    {
      "id": "priority",
      "section": "3.2",
      "title": "Sequential and Nested Interrupts",
      "enTitle": "Sequential and Nested Interrupts",
      "intro": "الـCPU في المسائل دي بينفّذ حاجة واحدة في اللحظة نفسها. لو هو جوّه ISR ووصل طلب جديد، عندنا اختيارين: الجديد يفضل Pending، أو نوقّف الجاري مؤقتًا ونخدم الجديد. الـPolicy والـPriority هما اللي بيحددوا الاختيار، مش مين وصل آخر واحد.",
      "bridge": "عرفنا إزاي نخرج من الـProgram ونرجعله. دلوقتي نفس الفكرة ممكن تحصل وإحنا جوّه الـHandler نفسها.",
      "subheading": "Arrival, first service, completion",
      "idea": "وقت الـArrival هو اللحظة اللي الجهاز طلب فيها الخدمة، حتى لو الـCPU مشغول. وقت الـStart هو أول لحظة الـISR اشتغلت فيها فعلًا. وقت الـCompletion هو نهاية آخر جزء منها. لو اتقطعت في النص، الفرق بين البداية والنهاية بيشمل وقت ما كانت واقفة؛ ده مش كله CPU Time.\nفي Sequential بنخلّص الـHandler الجارية، وبعدها نبص على اللي مستني. في Nested طلب أعلى يقدر يقطع الجاري؛ نحفظ حالته ونرجع له بعد كده. الـISR اللي بترجع **بتكمّل الباقي**، مش بتاخد زمن الخدمة كله من جديد.",
      "termTitle": "Three service policies in the questions",
      "terms": [
        {
          "term": "Sequential processing",
          "ar": "بنمنع الـInterrupts أثناء الـHandler الحالية. اللي يوصل يستنّى لحد ما تخلص، وبعدها ناخد الطلب المستني.\nميزة البساطة إن مفيش Handler بتقطع Handler؛ العيب إن طلب حساس للوقت ممكن يفضل مستني.",
          "en": "Complete the current handler before servicing another pending interrupt.",
          "keys": [
            "Complete the current handler"
          ],
          "titleAr": "خدمة طلب بعد التاني"
        },
        {
          "term": "Nested processing",
          "ar": "الـInterrupt الأعلى في الـPriority ممكن يوقف الـISR الأقل. نحفظ مكانها، نشغّل الأعلى، وبعدين نرجع للباقي. الطلب الأقل مبيوقفش الأعلى.\nلازم نقدر نستعيد كل سياق اتوقف. من غير حفظ المكان والوقت المتبقي هنغلط في رجوع التنفيذ وفي الحساب.",
          "en": "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
          "keys": [
            "higher-priority"
          ],
          "titleAr": "طلب أعلى يقطع الخدمة الجارية"
        },
        {
          "term": "Equal priorities",
          "ar": "لو كلهم نفس الـPriority، مفيش طلب أعلى يقطع الجاري. في مسألة الدكتور هنخدم الطلبات المتساوية حسب ترتيب وصولها، ومش هنحسب وقت إضافي للتبديل.\nلو السؤال ماحدّدش ترتيب كسر التعادل، اكتب افتراضك بدل ما تعامل ترتيب الوصول كأنه قانون لكل تصميم.",
          "en": "For the worked equal-priority case, use nonpreemptive service in arrival order and neglect switching overhead.",
          "keys": [
            "arrival order"
          ],
          "titleAr": "لما الطلبات تبقى بنفس الأولوية"
        }
      ],
      "takeaway": "عند كل وقت وصول، اكتب: مين شغّال؟ مين مستنّي؟ وفاضل كام لكل ISR؟ في **Q3.9** الأرقام غير شكل المحاضرة، وفي حالة الأولويات المتساوية بنصرّح إن الخدمة حسب الوصول ومن غير وقت إضافي للتبديل.",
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
          "how": "واحدة تخلص قبل التانية.",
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
          "how": "الأعلى يقطع، والأقل يكمل بعدين.",
          "cues": [
            "Priority",
            "Preempt",
            "Resume"
          ],
          "answer": "A higher-priority interrupt can preempt a lower-priority handler; the suspended handler later resumes.",
          "titleAr": "واحدة تقطع التانية"
        }
      ],
      "examTip": "في افتراض المسألة مفيش Preemption بين أولويات متساوية.",
      "examFocus": "في المقارنة، اكتب الطلب الجديد يقدر يعمل إيه في الـHandler الجارية، وبأي شرط. مش كفاية تترجم Sequential وNested.",
      "walk": {
        "ref": "c3-dr-10",
        "cue": "nested interrupt processing",
        "reason": "مش أي طلب جديد يقطع القديم. اذكر شرط الـHigher Priority وإيه اللي يحصل للـHandler الموقوفة.",
        "contrast": "Can an equal-priority request preempt in our worked case?",
        "tip": "في افتراض المسألة مفيش Preemption بين أولويات متساوية.",
        "contrastResult": "No. It waits until the current handler finishes."
      },
      "titleAr": "خدمة المقاطعات واحدة واحدة أو جوّه بعض",
      "openingQuestion": "طلب وصل دلوقتي. هل معنى كده إنه بدأ ياخد وقت على الـCPU دلوقتي؟",
      "subheadingAr": "الوصول غير بداية الخدمة وغير نهايتها",
      "termTitleAr": "نعمل إيه حسب نظام الأولويات في السؤال؟",
      "detailRun": {
        "title": "Why does the disk wait?",
        "arTitle": "نمشي عند لحظة وصول طلب القرص",
        "sourceSlide": 21,
        "steps": [
          {
            "heading": "At t = 15: preempt",
            "arHeading": "هنا الطلب الجديد أعلى",
            "body": "في شكل 3.14 الـPrinter أولويته 2. عند 15 الـCommunications أولويته 5، فيوقف الـPrinter اللي اشتغل من 10 لـ15. نحتفظ إنه أخد 5 وحدات بس.",
            "en": "At t = 15 the communications ISR preempts the printer. The printer has received 5 units of service."
          },
          {
            "heading": "At t = 20: keep pending",
            "arHeading": "هنا الطلب وصل من غير ما يبدأ",
            "body": "الـDisk أولويته 4. صح إنه أعلى من الـPrinter، لكن مين اللي شغّال دلوقتي؟ الـCommunications بأولوية 5. عشان كده الـDisk يستنى. المقارنة مع الـISR **اللي شغّالة**، مش مع الـISR اللي واقفة.",
            "en": "At t = 20 the disk has lower priority than the running communications ISR, so the request stays pending."
          },
          {
            "heading": "At t = 25: choose the next handler",
            "arHeading": "نختار مين ياخد الدور بعد كده",
            "body": "الـCommunications خلص. الـDisk المستنّي أعلى من الـPrinter الموقوف، فيشتغل قبل ما الـPrinter ينفّذ أي خطوة تانية. في تفاصيل المسألة تحت هتلاقي ليه الـUser بيرجع عند 40، وليه ده مش وقت انتهاء الـProgram.",
            "en": "At t = 25 the pending disk outranks the suspended printer; the disk receives service first."
          }
        ],
        "english": "An arrival may remain pending. Only actual execution intervals count toward ISR service time; elapsed time also includes waits and preemptions.",
        "figure": "3.14"
      },
      "leadFigure": "3.13",
      "pastRefs": [
        "final-dec-2025-q3-c"
      ]
    },
    {
      "id": "transfers",
      "section": "3.2–3.3",
      "title": "I/O and Interconnection Structures",
      "enTitle": "I/O and Interconnection Structures",
      "intro": "آخر 3.2 بيشرح I/O Function، وبعده 3.3 بيجمع طرق النقل المطلوبة من الـInterconnection. بصّ على كل نقلة من ناحيتين: مين صاحب الطلب؟ ومين مصدر الـData؟ الاتنين مش لازم يبقوا نفس الطرف. في Memory Read مثلًا، الـCPU بيطلب، لكن الـMemory هي اللي بتبعت القيمة.",
      "bridge": "الـInterrupt بينبّه الـCPU. أمّا نقل الـData نفسها فده موضوع تاني: ممكن يعدّي على الـCPU، وممكن الـI/O Module يتبادلها مباشرة مع الـMemory.",
      "subheading": "Look at each module from the inside",
      "idea": "في شكل 3.15، الـMemory فيها عدد من الـWords ليهم نفس الطول، ولكل واحدة Address يميّزها. الـAddress يختار المكان، وRead أو Write يحدد اتجاه حركة الـData. الـI/O Module من ناحية الكمبيوتر شبهها في إن فيه Read وWrite، لكن من الناحية التانية متوصل بأجهزة برّه، وممكن يدير أكتر من Port لكل واحد عنوان.\nالـCPU هو اللي بيجيب Instructions، وبيقرا أو يكتب Data، وبيطلّع Control Signals. كمان ممكن يجيله Interrupt Signal من Module تانية. عشان توصف طريق نقل، اتبع **السهم بتاع الـData**، مش سهم الـAddress أو طلب الخدمة.",
      "termTitle": "The five required transfers",
      "terms": [
        {
          "term": "Memory → processor / processor → memory",
          "ar": "الأول Read: الـCPU بياخد Instruction أو Data من الـMemory. التاني Write: الـCPU بيحط Data في الـMemory.\nفي الـRead المعالج صاحب الطلب لكنه مستقبل القيمة. في الـWrite المعالج مصدر القيمة، وده اللي بيغير اتجاه السهم.",
          "en": "The processor reads instructions or data from memory and writes data to memory.",
          "keys": [
            "reads instructions or data"
          ],
          "titleAr": "نقل بين الذاكرة والمعالج في الاتجاهين"
        },
        {
          "term": "I/O → processor / processor → I/O",
          "ar": "الأول Input: الـCPU يقرا Data من Port. التاني Output: الـCPU يبعت Data للـPort المطلوب.\nفي كل اتجاه فرّق بين Data وStatus: Status ممكن تقول Ready من غير ما تكون هي بيانات المستخدم.",
          "en": "The processor reads data from an I/O module or writes data to it.",
          "keys": [
            "I/O module"
          ],
          "titleAr": "نقل بين وحدة الإدخال والإخراج والمعالج"
        },
        {
          "term": "I/O ↔ memory — DMA",
          "ar": "النوع الخامس يُحسب كفئة واحدة ويدعم الاتجاهين. الـCPU يسمح للـI/O Module ينقل بين الجهاز والـMemory من غير ما الـCPU يشيل كل Word بنفسه. الـCPU لسه ليه دور في بدء العملية.\nالـDMA محتاج حق استخدام مسار الـMemory. احترام المشاركة على الـBus هو اللي يخلّي النقل المباشر يمشي من غير تضارب.",
          "en": "Direct memory access allows an I/O module to exchange data directly with memory without the CPU copying each word.",
          "keys": [
            "directly with memory"
          ],
          "titleAr": "النقل المباشر بين الجهاز والذاكرة"
        }
      ],
      "takeaway": "لو المطلوب **five types of transfer**، اكتب Memory → CPU والعكس، وI/O → CPU والعكس، وآخر فئة I/O to or from memory. الكتاب بيعدّ الأخيرة فئة واحدة بتدعم الاتجاهين.",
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
          "how": "Memory رايح جاي، I/O رايح جاي، وبعدين DMA بين الاتنين.",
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
          "how": "مين بينقل؟ وبين مين؟ ومين مش بينسخ كل Word؟",
          "cues": [
            "I/O module",
            "Memory",
            "No per-word CPU copy"
          ],
          "answer": "Direct memory access allows an I/O module to exchange data directly with memory without the CPU copying each word.",
          "titleAr": "النقل المباشر للذاكرة"
        }
      ],
      "examTip": "النقل مش معناه إن الـCPU غايب عن الإعداد.",
      "examFocus": "قبل ما تختار، حدّد الطرفين اللي الـData نفسها بتتحرّك بينهم. بعد كده اسأل إذا كان الـCPU لازم ينسخ كل Word.",
      "walk": {
        "ref": "c3-pr-8",
        "cue": "without the CPU copying every word",
        "reason": "مش كل I/O بيستخدم المسار ده. وجود نقل مباشر مع Memory من غير Copy لكل Word هو المفتاح.",
        "contrast": "Who initially authorizes a DMA transfer?",
        "tip": "النقل مش معناه إن الـCPU غايب عن الإعداد.",
        "contrastResult": "The processor initiates or authorizes the transfer."
      },
      "titleAr": "الإدخال والإخراج وطرق الربط بين الوحدات",
      "openingQuestion": "لما نقول «الكمبيوتر بيقرا»، مين بالظبط بيبعت القيمة ومين بيستقبلها؟",
      "subheadingAr": "كل وحدة محتاجة إيه عشان تبعت وتستقبل؟",
      "termTitleAr": "الخمس اتجاهات اللي الربط لازم يدعمها",
      "detailRun": {
        "title": "Follow a read, a write, and a direct transfer",
        "arTitle": "نحدّد المصدر والوجهة في تلات حالات",
        "sourceSlide": 24,
        "steps": [
          {
            "heading": "Read an I/O port",
            "arHeading": "نقرا من منفذ جهاز",
            "body": "الـCPU يحدد الـPort ويطلب Read. وحدة الـI/O تجهّز القيمة اللي في الـBuffer وترجعها. يبقى الـRequest طلع من الـCPU، لكن اتجاه نقل الـData هو **I/O → processor**.",
            "en": "The processor requests the read, but the payload moves from the I/O module to the processor."
          },
          {
            "heading": "Write the result to memory",
            "arHeading": "نكتب نتيجة في الذاكرة",
            "body": "الـCPU يختار الـMemory Location ويقدّم القيمة وMemory Write. المرادي طلب الكتابة والـData الاتنين طالعين من الـCPU؛ تغيّر محتوى المكان المحدد هو اللي يثبت إن الكتابة حصلت.",
            "en": "The processor supplies the memory address, the data and the write command."
          },
          {
            "heading": "Use direct memory access",
            "arHeading": "نقل مباشر بين الجهاز والذاكرة",
            "body": "في DMA، الـCPU يبدأ أو يسمح بالنقل، وبعدها وحدة الـI/O تتعامل مع الـMemory من غير ما كل Word لازم تعدّي على CPU Register. كلمة Direct بتوصف **مسار البيانات**، مش معناها إن الـCPU مالوش دور خالص. والـInterrupt تنبيه، مش اسم للطريقة اللي الـWord اتنقلت بيها.",
            "en": "DMA carries data between I/O and memory; an interrupt signals an event. They describe different things."
          }
        ],
        "english": "Name a transfer by the direction of its data, not by the source of the request. DMA transfers data between I/O and memory without a CPU copy of each word.",
        "figure": null
      },
      "leadFigure": "3.15",
      "pastRefs": []
    },
    {
      "id": "bus",
      "section": "3.4",
      "title": "Bus Interconnection and Control Lines",
      "enTitle": "Bus Interconnection and Control Lines",
      "intro": "الـBus مش سلك واحد: هو مجموعة خطوط بتوصل الوحدات ببعض. كلمة Shared معناها إن أكتر من Module متوصلين بنفس مسار النقل. لو اتنين حاولوا يسوقوا نفس خطوط الـData في نفس الوقت، القيم تتداخل. فلازم نحدّد مين له حق يستخدم الـBus قبل ما نتكلم عن عنوان أو قيمة.",
      "bridge": "حددنا اتجاهات النقل بين الـModules. الـSystem Bus واحد من طرق تنفيذ الربط ده، وبنقسّم خطوطه حسب اللي بتنقله.",
      "subheading": "Bus ownership, destination, payload",
      "idea": "بعد ما الطرف ياخد استخدام الـBus، الـAddress Lines بتحدد المصدر أو الوجهة، والـData Lines بتشيل المحتوى، والـControl Lines بتوضح العملية وتوقيتها. في بعض الأنظمة فيه كمان خطوط كهربا؛ دي مش مجموعة رابعة لنقل معلومات البرنامج.\nافصل بين نوعين من الـControl: الـCommand بيقول نعمل **إيه**، زي Read أو Write. والـTiming بيقول العنوان أو القيمة صالحين **إمتى**. وجود Bits على الخطوط لوحده مش معناه إن الوحدة التانية تستقبلها في أي لحظة.",
      "termTitle": "Data, address and control are different jobs",
      "terms": [
        {
          "term": "Data bus — the contents",
          "ar": "كل Data Line بتنقل Bit واحدة في النقلة. لو الـInstruction طولها 64 bits والـData Bus عرضه 32 bits، يبقى محتاجين نقلتين عشان نجيبها. عدد النقلات مش بالضرورة هو عدد الـClock Cycles.\nاتساع المسار يحدد محتوى النقلة، أما الزمن فيحدده كمان التوقيت والبروتوكول.",
          "en": "Data bus width determines how many bits can be transferred at once.",
          "keys": [
            "bits can be transferred"
          ],
          "titleAr": "خطوط نقل المحتوى"
        },
        {
          "term": "Address bus — the location",
          "ar": "عرض الـAddress Bus بيحدد عدد العناوين الممكنة. السعة بالـBytes تعتمد كمان على حجم كل Location. في مثال الـ8-bit Bus أعلى Bit بتختار Memory أو I/O، والـ7 Bits الباقيين بيختاروا مكان من 128 جوّه الـModule.\nالعدد الأقصى للعناوين مش دايمًا عدد Bytes: لو كلمة كاملة هي وحدة العنونة، اضرب عدد الأماكن في حجم الكلمة عشان تجيب السعة.",
          "en": "With n address lines, up to 2ⁿ distinct locations can be selected.",
          "keys": [
            "distinct locations"
          ],
          "titleAr": "خطوط تحديد المكان"
        },
        {
          "term": "Control bus — operation and timing",
          "ar": "الـControl Lines بتنظّم مين يستخدم الـBus وعايز يعمل إيه وإمتى. الـBus Request غير الـInterrupt Request: الأول طلب امتلاك مسار النقل؛ التاني طلب انتباه الـCPU.\nالـBus Grant يسمح بالملكية؛ Transfer ACK بخصوص اكتمال مرحلة من نقل الـData. الاتنين Control بس السبب والتوقيت مختلفين.",
          "en": "Control signals specify operations and timing and coordinate use of the shared bus.",
          "keys": [
            "operations and timing"
          ],
          "titleAr": "خطوط الأوامر والتوقيت"
        }
      ],
      "takeaway": "لو السؤال بيسأل عن **عدد العناوين**، بص على عرض الـAddress Bus ووحدة العنونة. لو بيسأل عن كام Bit ينتقلوا **في المرة الواحدة**، بص على عرض الـData Bus. الكتاب بيذكر Reset كمان لتهيئة الوحدات؛ في سؤال الدكتور المطلوب عشرة خطوط بوظيفة كل واحدة.",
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
          "how": "المحتوى، رايح فين، وبأمر وتوقيت إيه؟",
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
          "how": "الطلب مش إذن، والإذن مش تأكيد استلام.",
          "cues": [
            "Request",
            "Grant",
            "Acknowledge"
          ],
          "answer": "Bus request asks for ownership; bus grant awards it. Transfer ACK confirms that data have been accepted or placed on the bus.",
          "titleAr": "طلب الخدمة وتأكيدها"
        }
      ],
      "examTip": "دي سعة النقلة، مش عدد الأماكن: بص على Data Lines.",
      "examFocus": "فرق كلمة واحدة يغيّر المطلوب: Capacity بتسأل عن الأماكن المتاحة، لكن Bits per transfer بتسأل عن حجم النقلة.",
      "referenceTable": {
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
        ],
        "titleAr": "عشرة خطوط تحكّم ووظيفة كل واحد",
        "notesAr": [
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
        ]
      },
      "walk": {
        "ref": "c3-mid-10",
        "cue": "address lines",
        "reason": "السؤال بيسأل كام مكان نقدر نعنونه، مش كام Bit في النقلة الواحدة.",
        "contrast": "Which width determines the number of bits transferred at once?",
        "tip": "دي سعة النقلة، مش عدد الأماكن: بص على Data Lines.",
        "contrastResult": "Data bus width."
      },
      "titleAr": "الناقل المشترك وخطوط التحكّم",
      "openingQuestion": "إزاي نفس السلك المشترك بين كذا وحدة يوصل القيمة للمكان الصح من غير ما اتنين يبعتوا عليه سوا؟",
      "subheadingAr": "مين له الدور؟ رايح فين؟ وهينقل إيه؟",
      "termTitleAr": "تلات مجموعات خطوط، وكل واحدة ليها دور",
      "detailRun": {
        "title": "Read the bus examples in the book",
        "arTitle": "نفكّ أمثلة الناقل في الكتاب",
        "sourceSlide": 28,
        "steps": [
          {
            "heading": "A read needs a request and a response",
            "arHeading": "القراية ليها طلب ورد",
            "body": "بعد السماح باستخدام الـBus، الطرف الطالب يحط العنوان ويبعث Memory Read. الـMemory هي اللي هتحط المحتوى على الـData Lines، فلازم الطالب يستنى الرد. في الـWrite الطرف الكاتب بيقدّم العنوان والقيمة وأمر الكتابة بدل ما يستنى قيمة راجعة.",
            "en": "A read sends an address and a request, followed by data from the selected module. A write supplies the value to be stored."
          },
          {
            "heading": "A wide instruction on a narrower bus",
            "arHeading": "أمر أطول من عرض مسار البيانات",
            "body": "في مثال الكتاب، الـInstruction طولها 64 bits والـData Bus يشيل 32 bits في النقلة. يبقى Fetch الأمر كله محتاج نقلتين. ده جواب «كام Data Transfer؟»؛ مش بنقدر نستنتج منه لوحده كام Clock Cycle.",
            "en": "Fetching a 64-bit instruction over a 32-bit data path requires two transfers, not necessarily two clock cycles."
          },
          {
            "heading": "Decode an 8-bit address",
            "arHeading": "نفصل اختيار الوحدة عن اختيار المكان",
            "body": "في مثال صفحة 101، أول Bit من ناحية الشمال بيختار الوحدة: 0 للـMemory و1 للـI/O. الباقي 7 Bits يختاروا المكان جوّه الوحدة. `01111111` آخر عنوان في مجموعة الـMemory، و`10000000` أول عنوان في مجموعة الـI/O. ده تقسيم المثال، مش قانون لازم كل جهاز يطبّقه.",
            "en": "In the book’s example, the high bit selects memory or I/O and the remaining seven bits select a location within that module."
          },
          {
            "heading": "Request, grant and acknowledge",
            "arHeading": "طلب استخدام وقبول مش نفس الإشارة",
            "body": "Bus Request معناه «محتاج أستخدم الطريق»، وBus Grant معناه «الدور بقى لك». Transfer ACK بخصوص الـData اللي اتقدّمت أو اتقبلت. Interrupt ACK معناه إن طلب المقاطعة اتعرف، مش إن الـISR خلصت. استخدم الفرق ده وإنت بتراجع العشرة اللي في شيت 3.11.",
            "en": "Request asks, grant permits, and acknowledge confirms a specific event. It does not imply an ISR has finished."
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
      ]
    },
    {
      "id": "problems",
      "section": "3.2",
      "title": "Worked Problems",
      "enTitle": "Worked Problems",
      "intro": "لو السؤال مدّيك PC وMemory Contents وOpcodes، يبقى المطلوب تتبّع **حالة الجهاز بعد كل خطوة**. لو مدّيك أوقات وصول وأولويات وزمن خدمة، يبقى المطلوب جدول يوضح **مين كان شغّال على الـCPU وإمتى**. في الحالتين ما تعتمدش على النتيجة النهائية لوحدها؛ كل سطر لازم تقدر تقول ليه اتغيّر عن اللي قبله.",
      "bridge": "بعد ما فرّقنا بين Address وData وControl، نقدر نتابع الـFetch والـExecute من غير ما نخلط بين عنوان ومحتوى. ومع الـInterrupts هنتابع وقت التنفيذ بنفس الدقّة.",
      "subheading": "Read the givens before you solve",
      "idea": "في جهاز الـTrace، الـInstruction طولها 16 bits. أول 4 bits هما الـOpcode، يعني أول خانة Hex. الـ12 bits اللي بعدها عنوان، يعني التلات خانات الباقيين. الـWord لو متفسّرة على إنها رقم مش Instruction، أعلى Bit للـSign وباقي الـ15 للـMagnitude. القيم اللي هنجمعها في المثالين موجبة. متخلطش تقسيم الرقم بتقسيم الـInstruction.\nأما في الـInterrupts، فرّق بين **Service time** اللي الـISR لازم تاخده بنفسها، و**Elapsed time** اللي عدّى على الساعة. الأولوية الأعلى ممكن تزود زمن الانتظار من غير ما تزود الشغل الفعلي المطلوب من أي ISR.",
      "termTitle": "Problem data",
      "terms": [],
      "takeaway": "قبل التسليم، راجع إنك كتبت الحالة **بعد** كل Fetch وExecute، أو كتبت أول بداية وآخر نهاية لكل ISR. لو زمن شغل الـUser مش مذكور، تقدر تطلع زمن الرجوع من الرسم، مش زمن انتهاء البرنامج.",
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
          "how": "اعزل الـFetch عن الـExecute في سطرين، وافتح جدول الأكواد الخاص بالسؤال.",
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
          "how": "عند كل وصول اسأل مين شغّال ومين أعلى وفاضل كام.",
          "cues": [
            "Arrival",
            "Priority",
            "Remaining time"
          ],
          "answer": "Compare priority at each arrival; resume interrupted work for its remaining service time only.",
          "titleAr": "خطّ زمن خدمة المقاطعات"
        }
      ],
      "examTip": "دلوقتي بس نسخنا نتيجة الـAC للمكان ده.",
      "examFocus": "في أسئلة التتبّع، وقت اللقطة مهم زي الرقم نفسه. المطلوب هنا قيمة في الـMemory عند حدّ بين مرحلتين.",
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
        "reason": "شوف مين اتغيّر في آخر Execute. الـADD كتب في الـAC بس، وده غير M[401].",
        "contrast": "Immediately after STORE, what is M[401]?",
        "tip": "دلوقتي بس نسخنا نتيجة الـAC للمكان ده.",
        "contrastResult": "101AH."
      },
      "titleAr": "مسائل المحاضرة وشيت الدكتور بالخطوات",
      "openingQuestion": "قبل ما أحسب، إزاي أعرف أعمل جدول قيم ولا خط زمني؟",
      "subheadingAr": "اقرأ معطيات المسألة قبل ما تبدأ",
      "termTitleAr": "معطيات المسائل",
      "detailRun": {
        "title": "Set up the answer sheet",
        "arTitle": "تجهّز ورقة الحل إزاي؟",
        "sourceSlide": 12,
        "steps": [
          {
            "heading": "Trace template",
            "arHeading": "للـFetch والـExecute",
            "body": "اكتب الأعمدة PC وIR وAC والعناوين اللي محتواها ممكن يهمّنا. في كل Fetch انقل الـWord كاملة للـIR وحدّث الـPC. في كل Execute افصل الـOpcode عن الـAddress واسأل «إيه الوجهة اللي هتتغيّر؟». في الحالات دي الـADD بيغيّر الـAC، والـSTORE بس هو اللي هيكتب في Data Memory.",
            "en": "Record PC, IR, AC and relevant memory locations separately after fetch and after execute."
          },
          {
            "heading": "Timeline template",
            "arHeading": "لمسألة الأولويات",
            "body": "اكتب Arrival وPriority وService لكل جهاز. ارسم سطر واحد للـCPU؛ عند كل وصول أو اكتمال حدّد مين يشتغل بعد كده. لو حصل قطع، سجّل الـRemaining Time. في الآخر اجمع أجزاء خدمة كل ISR لوحدها، وافصل وقت رجوع الـUser عن وقت انتهاء الـProgram.",
            "en": "Mark arrivals and completions; compare priorities and debit only the service actually supplied."
          },
          {
            "heading": "Keep the two sources separate",
            "arHeading": "ما تبدّلش معطيات المصدرين",
            "body": "شكل 3.5 بيستخدم أكواد LOAD/ADD/STORE مختلفة عن Q3.8. وشكل 3.14 بيقول إمتى الـUser يرجع، لكن Q3.9 بيدّيك كمان مقدار شغله عشان تقدر تحسب إمتى يخلص. اختار المثال من عنوانه وافتح خطوة واحدة كل مرة.",
            "en": "Use the opcode table and times printed with each problem. Do not borrow values from the other example."
          }
        ],
        "english": "For a trace, record register and memory contents at phase boundaries. For a timeline, count executed intervals and report service time separately from elapsed time.",
        "figure": null
      },
      "leadFigure": null,
      "pastRefs": [
        "final-dec-2025-q3-a-1",
        "final-dec-2025-q3-a-2"
      ]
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
      "لو السؤال قال **three concepts**، اكتب: تخزين مشترك، اختيار المكان بالـAddress بغض النظر عن نوع المحتوى، وتنفيذ بالترتيب إلا لو الـProgram غيّره. وجود Memory لوحده مش تعريف كفاية.",
      "Data and instructions share read-write memory; locations are addressed regardless of content; instructions execute sequentially unless the sequence is changed."
    ],
    [
      "CPU Registers and I/O Buffers",
      "رتّب الستة: PC وIR للجاي والحالي؛ MAR وMBR لعنوان ومحتوى الـMemory؛ وI/O AR وI/O BR للـPort والـData بتاعته. كلمة **next** لوحدها مش كفاية: next instruction غير next memory read or write.",
      "PC: next instruction address. IR: current instruction."
    ],
    [
      "Fetch and Execute",
      "لو المطلوب **basic instruction cycle**، اكتب: Fetch، وبعدها Decode and execute، ثم كرّر إلا لو حصل Halt. لو المطلوب Data Flow، سمّي كمان مصدر العنوان، ومحتوى الـMemory راح فين، وإيه اللي اتحدّث.",
      "Fetch the next instruction, execute it and repeat unless halted."
    ],
    [
      "Instruction Cycle States",
      "ما تخلطش **Operand address calculation** مع **Operand fetch**: الأولى بتطلع عنوان، والتانية بترجع قيمة. ومش كل سهم في الشكل لازم يتاخد في كل Instruction.",
      "Determine the instruction address, fetch the instruction and decode it."
    ],
    [
      "Interrupts and the Interrupt Cycle",
      "لما تقرا **cause** صنّف السبب: Divide by zero غير Timer، وMemory Parity Error غير نتيجة حساب غلط. ولما تقرا **data flow during the interrupt cycle**، ابدأ بحفظ مكان الرجوع قبل تغيير الـPC.",
      "Save the return context, service the event and restore the context to resume execution."
    ],
    [
      "Sequential and Nested Interrupts",
      "عند كل وقت وصول، اكتب: مين شغّال؟ مين مستنّي؟ وفاضل كام لكل ISR؟ في **Q3.9** الأرقام غير شكل المحاضرة، وفي حالة الأولويات المتساوية بنصرّح إن الخدمة حسب الوصول ومن غير وقت إضافي للتبديل.",
      "Complete the current handler before servicing another pending interrupt."
    ],
    [
      "I/O and Interconnection Structures",
      "لو المطلوب **five types of transfer**، اكتب Memory → CPU والعكس، وI/O → CPU والعكس، وآخر فئة I/O to or from memory. الكتاب بيعدّ الأخيرة فئة واحدة بتدعم الاتجاهين.",
      "Four CPU-facing directions plus a direct I/O-to/from-memory transfer."
    ],
    [
      "Bus Interconnection and Control Lines",
      "لو السؤال بيسأل عن **عدد العناوين**، بص على عرض الـAddress Bus ووحدة العنونة. لو بيسأل عن كام Bit ينتقلوا **في المرة الواحدة**، بص على عرض الـData Bus. الكتاب بيذكر Reset كمان لتهيئة الوحدات؛ في سؤال الدكتور المطلوب عشرة خطوط بوظيفة كل واحدة.",
      "Data lines carry contents; address lines select the source or destination; control lines carry command and timing information."
    ],
    [
      "Worked Problems",
      "قبل التسليم، راجع إنك كتبت الحالة **بعد** كل Fetch وExecute، أو كتبت أول بداية وآخر نهاية لكل ISR. لو زمن شغل الـUser مش مذكور، تقدر تطلع زمن الرجوع من الرسم، مش زمن انتهاء البرنامج.",
      "Fetch the addressed instruction, advance PC, then execute the opcode using its operand address."
    ]
  ],
  "subtitleAr": "وظائف الكمبيوتر والربط بين أجزائه",
  "overview": {
    "title": "How does the CPU run a program?",
    "arTitle": "إزاي المعالج بيشغّل برنامج؟",
    "paragraphs": [
      "في شابتر 1 عرفنا إن الـCPU بينفّذ الـProgram، وإن الـMemory بتحتفظ بالـInstructions والـData. هنا هنفكّ الجملة دي: الـCPU يعرف يجيب الأمر الجاي منين؟ وإزاي يفرّق بين **عنوان الحاجة والحاجة نفسها**؟",
      "هنبدأ بالمكوّنات، وبعدها نتتبّع Instruction من لحظة الـFetch لحد النتيجة. ولما يدخل طلب من جهاز I/O، هنشوف إمتى الـCPU يسيب اللي بيعمله وإزاي يرجع لنفس المكان. في الآخر هنربط ده كله بالـBus: نفس الطريق ممكن يشيل عنوان، أو قيمة، أو إشارة تحكّم، حسب الخطوط المستخدمة."
    ],
    "english": "Follow one instruction: find its address, fetch it, act on its operands, and write the result. Then see how an interrupt changes the next fetch and how the modules exchange information.",
    "route": [
      [
        "3.1",
        "Computer Components",
        "مين بيشارك في التنفيذ؟",
        "components",
        "الـCPU والـMemory والـI/O، وإيه اللي بيمسك العنوان أو المحتوى."
      ],
      [
        "3.2",
        "Computer Function",
        "إيه اللي بيحصل خطوة بخطوة؟",
        "cycle",
        "الـInstruction Cycle، وبعدها الـInterrupts وإزاي الـProgram بيكمّل."
      ],
      [
        "3.3",
        "Interconnection Structures",
        "مين بينقل لمين؟",
        "transfers",
        "اتجاهات النقل بين الوحدات، وإمتى الـData تروح للـMemory من غير ما الـCPU ينسخها."
      ],
      [
        "3.4",
        "Bus Interconnection",
        "النقل نفسه بيحصل إزاي؟",
        "bus",
        "الفرق بين Data وAddress وControl Lines، ودور كل مجموعة في الـRead والـWrite."
      ]
    ]
  },
  "figureAtlas": {
    "src": "../../materials/arch/COA_Chapter_Figures.webp",
    "width": 3072,
    "height": 5487
  },
  "figures": {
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
    }
  },
  "videoCoverage": {
    "note": "مساعدة للـInstruction Cycle والـInterrupts والباص. لشرح خطوات 3.8 و3.9 بأرقام الدكتور وخطوط التحكم العشرة ارجع للمسائل والشيت؛ الفيديوهات لوحدها مش كفاية.",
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
