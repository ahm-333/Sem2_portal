/* New edition only. The original lecture packs are unchanged. */
window.COA_STUDIO_DATA = {
  "checkedOn": "2026-12-31",
  "chapters": {
    "1": {
      "id": "1",
      "lecture": "1",
      "title": "Basic Concepts and Computer Evolution",
      "scope": "Sections 1.1–1.8 · full chapter",
      "scopeNote": "الفصل الأول كامل من 1.1 لحد 1.8. الشيت فيه عشر أسئلة. مفيش قسم مسائل كتاب مضاف هنا.",
      "book": "materials/arch/Arch_Ch01_Book.pdf",
      "bookOffset": 0,
      "lab": "Design Review",
      "labAr": "حدّد مستوى القرار",
      "mission": "نفس البرنامج ممكن يشتغل على جهازين تنظيمهم مختلف. دورك تميّز إمتى تغيير التصميم يمسّ البرنامج، وإمتى يغيّر بس طريقة تنفيذ نفس الشغل.",
      "route": [
        "حدّد المستوى: Computer ولا CPU؟",
        "اسأل إيه اللي البرنامج يقدر يلاحظه.",
        "اكتب أثر القرار، مش اسم المصطلح بس."
      ],
      "topicLinks": [
        "design",
        "inside",
        "execution"
      ],
      "covered": "اتراجع تعريف Architecture وOrganization، الوظائف والبنية، IAS، تطور المعالجات، Embedded وARM وCloud، مع أسئلة 1.1–1.10.",
      "auditFinding": "المفاهيم الأساسية موجودة. اللي احتاج توضيح هو الفصل بين وجود أمر وطريقة تنفيذه، وإزاي نقرأ شرط قفزة IAS من جدول الأوامر بدل ما نعمّمه من رسمة جزئية.",
      "videoVerdict": "الفيديوهين مقدمة مفيدة، لكن وصفهم المعلن مش مفصّل كفاية عشان نعتبرهم بديل لكل أجزاء الفصل الأول في الطبعة دي.",
      "videoChecks": [
        {
          "label": "Introduction",
          "status": "عام",
          "why": "الناشر بيسمي المقاطع Part 1 وPart 2 من مقدمة Stallings، من غير تفصيل كل موضوع.",
          "to": "design"
        },
        {
          "label": "IAS formats and control flow",
          "status": "غير موثّق",
          "why": "الوصفين ما بيحدّدوش شرح الـIBR ونصّي الـWord أو شرط الـJUMP+.",
          "to": "execution"
        },
        {
          "label": "ARM, embedded systems and cloud",
          "status": "غير موثّق",
          "why": "مفيش دليل من الوصف على تغطية الفرق بين Cortex-A/R/M أو مسؤولية IaaS وPaaS وSaaS.",
          "to": "cloud"
        }
      ],
      "sheetCount": 10,
      "sheetPage": 1,
      "extensions": [
        {
          "id": "insight-visible",
          "topic": "design",
          "title": "Change the implementation, keep the contract",
          "ar": "غيّر طريقة التنفيذ من غير ما تغيّر اللي البرنامج بيعتمد عليه",
          "body": [
            "اسأل سؤال قابل للاختبار: هل نفس Machine Code لسه يقدر يطلب نفس العملية وياخد نفس النتيجة الظاهرة؟ لو شيلنا MUL من الـInstruction Set فالبرنامج اللي كتبها ممكن ما يشتغلش. ده تغيير في Architecture.",
            "لو MUL لسه موجودة، بس مرّة بتتنفّذ بدائرة مخصّصة ومرّة بـRepeated Addition، طريقة التنفيذ هي اللي اتغيّرت. زمن مختلف لوحده مش دليل إن معنى الأمر اتغيّر. أمّا وصف سلك بين وحدتين فهو Structure، ووصف اللي الوحدة بتعمله هو Function."
          ],
          "answer": "Providing a multiply instruction is architectural. Implementing that instruction with a dedicated multiplier or repeated addition is organizational.",
          "page": 3,
          "ref": "§1.1 · الشيت 1.1",
          "tag": "تمييز في صياغة السؤال"
        },
        {
          "id": "insight-ias-branch",
          "topic": "execution",
          "title": "IAS: test the condition that is actually specified",
          "ar": "مين اللي بيحدّد إذا كان الصفر يعدّي؟",
          "body": [
            "في جدول IAS، وصف JUMP+ بيقول nonnegative: الشرط يشمل الصفر. وفي شكل التشغيل الجزئي فيه مسار مرسوم بشرط صريح AC > 0. دول مش نفس الاختبار عند الصفر؛ ما تستنتجش شرط أي Opcode من اسم «positive» أو من سهم لوحده.",
            "لو السؤال سأل عن الـInstruction الموجودة في الجدول، اتبع تعريف الصف المختص بالـOpcode. ولو طلب تتبّع مسار في Flowchart بشرط مكتوب، التزم بالشرط اللي على السهم. كمان حدّد هل الهدف النصف الشمال ولا اليمين من الكلمة."
          ],
          "answer": "For IAS JUMP+ in the instruction table, a nonnegative AC includes zero. For a flowchart trace, evaluate the predicate printed on that specific branch.",
          "page": 16,
          "ref": "Table 1.1 · قارن مع Figure 1.8",
          "tag": "تنبيه على فرق بين الجدول والرسم"
        }
      ],
      "drills": [
        {
          "id": "isa-result",
          "skill": "Classify a change",
          "q": "A processor replaces a dedicated multiplier with repeated addition. The ISA and the specified result of MUL are unchanged. What changed?",
          "options": [
            "Organization",
            "The instruction set",
            "The meaning of MUL"
          ],
          "why": [
            "اتغيّر المسار اللي يحقق الضرب، مش اللي يقدر البرنامج يطلبه.",
            "السؤال ثبّت وجود الأمر في الـISA صراحة.",
            "لو نتيجة الأمر الظاهرة اتغيّرت، ساعتها المعنى مش هيبقى محفوظ؛ هنا النتيجة ثابتة."
          ],
          "right": 0,
          "model": "The implementation changed, so this is an organizational change.",
          "topic": "design"
        },
        {
          "id": "ias-right",
          "skill": "Predict the next access",
          "q": "In the IAS example, the right instruction is already in IBR and no branch occurs. Which access is not required next?",
          "options": [
            "All subsequent operand reads",
            "A second instruction-word fetch for that right half",
            "Every access to main memory for the rest of the program"
          ],
          "why": [
            "لو الـOpcode محتاج Operand من الذاكرة لسه هنقراه.",
            "النصف اليمين جاهز بالفعل؛ بنستخدمه بدل إعادة جلب الكلمة عشان الأمر ده.",
            "وجود نص في IBR يفيد الـInstruction دي بس."
          ],
          "right": 1,
          "model": "The buffered right instruction needs no second instruction-word read; its operand may still require a memory access.",
          "topic": "execution"
        },
        {
          "id": "service-owner",
          "skill": "Work from responsibility",
          "q": "A customer deploys application code while the provider operates the runtime and the underlying infrastructure. Which service fits best?",
          "options": [
            "IaaS",
            "SaaS",
            "PaaS"
          ],
          "why": [
            "في IaaS العميل عادة بيدير الـOS والـRuntime كمان.",
            "هنا العميل بينشر كود؛ مش مجرد مستخدم لتطبيق جاهز.",
            "توفير Platform لتشغيل كود العميل هو الفارق."
          ],
          "right": 2,
          "model": "PaaS lets the customer deploy code on a provider-managed platform.",
          "topic": "cloud"
        }
      ],
      "videos": [
        {
          "id": "_Z4BcXL1n7Y",
          "title": "COA |Chapter 01 Part 01 بالعربي",
          "url": "https://www.youtube.com/watch?v=_Z4BcXL1n7Y",
          "publisher": "ElhosseiniAcademy",
          "lang": "عربي",
          "length": "",
          "basis": "بيانات عامة",
          "topic": "الناشر بيقول إن ده الجزء الأول من مقدمة Chapter 1؛ الوصف مش فهرس للفصل المعتمد."
        },
        {
          "id": "m_pX0JqZHgk",
          "title": "COA |Chapter 01 Part 02 بالعربي",
          "url": "https://www.youtube.com/watch?v=m_pX0JqZHgk",
          "publisher": "ElhosseiniAcademy",
          "lang": "عربي",
          "length": "",
          "basis": "بيانات عامة",
          "topic": "الجزء التاني من المقدمة. كلمة final part تخص سلسلة الناشر، مش إثبات إن كل شيت الدكتور اتغطّى."
        }
      ],
      "extras": [],
      "sourceReview": {
        "pages": "1–44",
        "slideRange": "1–57",
        "missingPages": [],
        "missingSlides": [],
        "topics": 9
      }
    },
    "3": {
      "id": "3",
      "lecture": "2",
      "title": "Computer Function and Interconnection",
      "scope": "Chapter 3 · Sections 3.1–3.4 only",
      "scopeNote": "المقرر هو 3.1 لحد آخر 3.4 بس: سلايدات الشرح لحد سلايد 28، وفي الكتاب لحد ما يبدأ عنوان 3.5 في صفحة 102. الـPoint-to-Point وQPI وPCIe مش ضمن الشرح.",
      "book": "materials/arch/Arch_Ch03_Book.pdf",
      "bookOffset": 79,
      "lab": "Execution Trace",
      "labAr": "تتبّع الجهاز بنفسك",
      "mission": "بدل ما تحفظ جدول نهائي، امشِ Fetch وExecute وشوف الخانة اللي اتغيّرت. بعدها فرّق بين وقت وصول الـInterrupt ووقت ما خد الـCPU فعلاً.",
      "route": [
        "اقرأ جدول الـOpcodes الخاص بالسؤال.",
        "ثبّت لحظة القياس: بعد Fetch ولا بعد Execute؟",
        "اختبر النتيجة عن طريق مكان الكتابة أو زمن الخدمة."
      ],
      "topicLinks": [
        "registers",
        "cycle",
        "priority"
      ],
      "covered": "اتراجع النطاق 3.1–3.4 لحد سلايد 28 وجزء صفحة 102 قبل 3.5. الشيت كامل، ومسألتا 3.8 و3.9 موجودتان مع أمثلة المحاضرة والميد والفاينل.",
      "auditFinding": "المسألتان كان ليهم حل. كان ناقص تجربة تفصل بين الـContext المحفوظ وطلب Pending، وتوضح ازاي تتبدّل الـOpcodes بين المحاضرة والشيت من غير ما تتغيّر طريقة الحل.",
      "videoVerdict": "وصف الناشر بيدعم Fetch/Execute وموضوع المقاطعات ومقدمة الباص. ما يثبتش تدريب الطالب على جداول الدكتور أو كل Control Lines المطلوبة.",
      "videoChecks": [
        {
          "label": "Hardware/software and Fetch/Execute",
          "status": "مذكور في الوصف",
          "why": "وصف الجزء الأول بيسمّي Hardwired Program وInstruction Decoder وFetch and Execute.",
          "to": "cycle"
        },
        {
          "label": "Interrupts and I/O waits",
          "status": "مذكور في الوصف",
          "why": "الوصف بيسمّي الأنواع وShort/Long I/O Wait. ده مش توثيق لحل Q3.9 بأرقام الشيت.",
          "to": "priority"
        },
        {
          "label": "Ten control lines and complete traces",
          "status": "تغطية جزئية",
          "why": "فيديو الباص مقدمة. لازم تكمل أسماء العشرة ووظائفهم وتجرّب Trace وTimeline بدون فتح الإجابات.",
          "to": "bus"
        }
      ],
      "sheetCount": 11,
      "sheetPage": 2,
      "extensions": [
        {
          "id": "insight-word-address",
          "topic": "components",
          "title": "Addressable locations are not automatically bytes",
          "ar": "عدد الأماكن مش هو السعة بالبايت دايمًا",
          "body": [
            "الـ12 Address Bits تختار 4096 رقم مختلف. في جهاز شكل 3.4 الوصول بكلمة من 16 bits؛ يبقى فيه 4096 Word ممكن نعنونها. لو حسبت سعة الـData بالـBytes، كل Word فيها 2 Bytes، فالسعة هنا 8192 Bytes. ده استنتاج من وحدة العنونة، مش من الـOpcode.",
            "في جهاز تاني بنفس عدد Address Bits لكن Byte-addressable، نفس عدد العناوين يدي 4096 Bytes بس. اكتب الوحدة قبل أي ناتج. في مسألة الدكتور PC يزيد Word واحدة لكل Instruction؛ ما تضيفش 2 لمجرد إن الـInstruction فيها بايتين."
          ],
          "answer": "Address bits determine the number of distinct locations. Multiply by bytes per location to obtain byte capacity; increment PC in the machine’s addressing units.",
          "page": 7,
          "ref": "Figures 3.4–3.5 · الشيت 3.8",
          "tag": "توسيع من المقرر"
        },
        {
          "id": "insight-pending-context",
          "topic": "priority",
          "title": "Pending request or saved context?",
          "ar": "طلب مستنّي مش هو برنامج اتوقّف",
          "body": [
            "في شكل 3.14 الـPrinter بدأ خدمة فعلًا وبعدين اتقطع، فلازم نحتفظ بمكان استكماله. الـDisk عند وقت 20 ما بدأش خدمة أصلًا: عنده Pending Request، لكن مفيش جزء من Disk ISR محتاج يستأنف من نصّه.",
            "عند وقت 25 الـCommunications خلص. حتى لو رجّعنا سياق الـPrinter، الطلب الأعلى بتاع الـDisk يتخدم قبل ما الـPrinter يستهلك أي CPU Time إضافي. عشان كده جمع زمن الخدمة يعتمد على الفترات المنفّذة، مش على عدد مرات حفظ أو استرجاع الـState."
          ],
          "answer": "A pending request has not necessarily started service. A suspended ISR has already run and needs its context restored before it can resume.",
          "page": 16,
          "ref": "§3.2 · Figure 3.14",
          "tag": "تفصيل خطوة ملتبسة"
        }
      ],
      "drills": [
        {
          "id": "trace-boundary",
          "skill": "Track the destination",
          "q": "In Sheet 3.8, the ADD has finished but STORE has not been fetched. Which pair is correct (hex)?",
          "options": [
            "AC = 101A; M[401] = 101A",
            "AC = 101A; M[401] = 1008",
            "AC = 0012; M[401] = 101A"
          ],
          "why": [
            "ADD بيكتب الـResult في AC، مش في الـMemory.",
            "المحتوى المقروء من 401 فضل ثابت لحد الـSTORE.",
            "ده بيخلط بين لحظتين: قبل الجمع وبعد الكتابة."
          ],
          "right": 1,
          "model": "ADD updates AC only. Before STORE, the memory word is unchanged.",
          "topic": "problems"
        },
        {
          "id": "pending-service",
          "skill": "Distinguish arrival from running",
          "q": "In Sheet 3.9 a disk request arrives at t = 18 while the higher-priority communications ISR is running. At that instant the disk ISR has received how much CPU service?",
          "options": [
            "Zero",
            "One unit",
            "Its full ten units"
          ],
          "why": [
            "وصول الـRequest ما استهلكش زمن تنفيذ للـDisk؛ بتبدأ وحداته بعد انتهاء الأعلى.",
            "كونها وصلت قبل انتهاء الأعلى بوحدة مش معناه إنها اشتغلت الوحدة دي.",
            "العشرة هي زمن الخدمة المطلوب كله، مش اللي حصل بمجرد الوصول."
          ],
          "right": 0,
          "model": "The disk request is pending and has received no service at t = 18.",
          "topic": "priority"
        },
        {
          "id": "bus-destination",
          "skill": "Separate address from data",
          "q": "At a fixed byte-addressed capacity, doubling the data-bus width directly changes which quantity?",
          "options": [
            "Number of distinct addresses",
            "Length of every instruction",
            "Maximum bits carried in one transfer"
          ],
          "why": [
            "عدد العناوين يحدده Address Width، مش Data Width.",
            "عرض الباص مش هو ترميز الـISA.",
            "مزيد من Data Lines يسمح بنقل Bits أكتر معًا؛ الزمن بالـClocks له عوامل تانية."
          ],
          "right": 2,
          "model": "Data-bus width sets bits per transfer, not the number of addresses.",
          "topic": "bus"
        }
      ],
      "videos": [
        {
          "id": "4wSaGD1trZw",
          "title": "COA |Chapter 03 A Top-level View of Computer Function And Interconnection  Part 01 بالعربي",
          "url": "https://www.youtube.com/watch?v=4wSaGD1trZw",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "45:22",
          "basis": "وصف صريح",
          "topic": "Instruction Fetch and Execute، Hardwired Program، وفهم الـInstruction Decoder مذكورين في وصف الفيديو."
        },
        {
          "id": "r0aiAc-_diQ",
          "title": "COA |Chapter 03  Part 02 | Interrupt بالعربي",
          "url": "https://www.youtube.com/watch?v=r0aiAc-_diQ",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "43:40",
          "basis": "وصف صريح",
          "topic": "الـPorts ووظيفة الـInterrupt وأنواعه، ومقارنة فترات انتظار الـI/O مذكورة."
        },
        {
          "id": "Q16xDUx7BZQ",
          "title": "COA |Chapter 03  Part 03 |  Intro to Buses بالعربي",
          "url": "https://www.youtube.com/watch?v=Q16xDUx7BZQ",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "25:37",
          "basis": "وصف صريح",
          "topic": "أساسيات الـBus وأنواع النقل والربط الداخلي والخارجي. مفيش تأكيد للعشرة Control Lines حرفيًا."
        }
      ],
      "extras": [
        {
          "title": "COA |Chapter 03  Part 03 | Buses بالعربي",
          "url": "https://www.youtube.com/watch?v=XAHDnVKP-ZI",
          "basis": "تكملة موضوعية · عنوان الناشر",
          "note": "تكملة شرح الباص بعد المقدمة، مش بديل عن اختبار العشرة Control Lines.",
          "publisher": "ElhosseiniAcademy"
        }
      ],
      "sourceReview": {
        "pages": "80–102",
        "slideRange": "1–28",
        "missingPages": [],
        "missingSlides": [],
        "topics": 9
      }
    },
    "4": {
      "id": "4",
      "lecture": "3",
      "title": "Cache Memory",
      "scope": "Sections 4.1–4.3 only",
      "scopeNote": "من أول 4.1 لآخر 4.3. نقف قبل Pentium 4 Cache Organization في 4.4. سلايدات الدكتور لحد 52 مرتبطة بالمقرر.",
      "book": "materials/arch/Arch_Ch04_Book.pdf",
      "bookOffset": 119,
      "lab": "Address Workbench",
      "labAr": "جرّب عنوان وشوف البلوك هيروح فين",
      "mission": "هنسيب العنوان ثابت ونغيّر طريقة الـMapping. تابع إيه اللي اتغيّر في الـTag والـIndex، وليه الـOffset ما اتغيّرش.",
      "route": [
        "ثبّت وحدة العنونة وحجم البلوك.",
        "احسب عدد المجموعات قبل ما تقسّم الـBits.",
        "تحقّق إن مجموع الحقول هو طول العنوان."
      ],
      "topicLinks": [
        "cache-locality",
        "cache-mapping",
        "cache-workshop"
      ],
      "covered": "اتراجع 4.1–4.3: مواصفات الذاكرة، Locality، Lookup، طرق الـMapping، Replacement، الكتابة وحجم الخط والمستويات، ومعاهم 4.1–4.8 ومسألة الفاينل.",
      "auditFinding": "كان فيه شرح للـHit والـMiss، لكن مفيش حل صريح لمتوسط زمن الذاكرة ولا تفصيل للطرق الثلاث للحفاظ على اتساق نسخ الكاش. الاتنين في نطاق الكتاب.",
      "videoVerdict": "المجموعة دي أقوى تغطية للـMapping وسياسات الكتابة. لسه ما نقدرش نقول إن الفيديوهات الستة وحدها تكفي لحساب الزمن أو لحل كل مسائل تقسيم العنوان.",
      "videoChecks": [
        {
          "label": "Hierarchy and cache reads",
          "status": "مذكور في الوصف",
          "why": "الوصف بيذكر خصائص الذاكرة والهرم، وقراءة Word، والفرق بين Line وBlock.",
          "to": "cache-locality"
        },
        {
          "label": "Mapping, replacement and writes",
          "status": "مذكور في الوصف",
          "why": "في مقطع منفصل لكل Mapping، ووصف صريح لـReplacement وWrite Policy.",
          "to": "cache-mapping"
        },
        {
          "label": "Average access time and coherency",
          "status": "تغطية جزئية",
          "why": "مش ظاهر في وصف الستة حل مثال متوسط الزمن أو كل بدائل الـCoherency. شوف الإضافة وطبّق بنفسك.",
          "to": "insight-cache-time"
        }
      ],
      "sheetCount": 8,
      "sheetPage": 3,
      "extensions": [
        {
          "id": "insight-cache-time",
          "topic": "cache-locality",
          "title": "Average memory access time",
          "ar": "احسب زمن الطلب من غير ما تعدّ تكلفة البحث مرتين",
          "body": [
            "قبل التعويض، اكتب فرعين: عند Hit الزمن كام؟ وعند Miss الزمن الكلي كام؟ الـHit Ratio هو نسبة الطلبات اللي اتخدمت من المستوى السريع. المتوسط يوزن زمن كل فرع باحتماله، مش المتوسط الحسابي المباشر للزمنين.",
            "تدريب من إعدادنا: فحص المستوى الأول بياخد 10 ns. في الـMiss فيه 90 ns إضافية. عند Hit Ratio مقداره 80%، زمن الـHit هو 10 ns، وزمن الـMiss الكلي 100 ns، والمتوسط 28 ns. لو السؤال ادّاك 100 ns على إنه إجمالي الـMiss، ما تضيفش الـ10 عليه تاني."
          ],
          "answer": "Average time = hit probability × hit time + miss probability × total miss time. Use extra miss penalty only when the first-level lookup is already included once.",
          "page": 7,
          "ref": "§4.1 · Figure 4.2؛ الأرقام هنا تدريب جديد",
          "tag": "نقطة كانت ناقصة"
        },
        {
          "id": "insight-coherence",
          "topic": "cache-policies",
          "title": "Main memory is current. Is every cache current?",
          "ar": "تحديث الذاكرة مش دليل إن كل نسخة بقت صحيحة",
          "body": [
            "لو معالجين عندهم نسختين من نفس البلوك، كتابة الأول للـMain Memory مش بتصلّح تلقائيًا نسخة التاني القديمة. Write-through يحدّث الذاكرة، لكن لسه محتاجين نتعامل مع النسخ اللي في الكاش.",
            "الكتاب بيعرض ثلاث أفكار: Bus watching with write-through يخلي الكاش تلاحظ الكتابة وتبطل النسخة المطابقة؛ Hardware transparency يحدّث النسخ المطابقة بهاردوير إضافي؛ Noncacheable shared memory يمنع أصلًا تخزين المنطقة المشتركة في الكاش. قارن إسقاط النسخة بتحديثها بمنع وجودها."
          ],
          "answer": "Coherency concerns agreement among copies. Bus watching can invalidate stale entries, hardware can propagate updates, or shared regions can be designated noncacheable.",
          "page": 27,
          "ref": "§4.3 · Write policy and cache coherency",
          "tag": "نقطة كانت ناقصة"
        }
      ],
      "drills": [
        {
          "id": "same-line",
          "skill": "Reason about a conflict",
          "q": "Use the final’s cache: 8192-byte memory, 1024-byte cache, 16-byte lines. With direct mapping, what do byte addresses 0 and 1024 share?",
          "options": [
            "Tag and offset, but not the line",
            "Line and offset, but not the tag",
            "All three fields"
          ],
          "why": [
            "الـTag مختلف لأن رقم البلوك مختلف في الأجزاء العليا.",
            "Block 0 وBlock 64 يرجعوا لنفس Line 0، والاتنين عند أول Byte من البلوك.",
            "لو الحقول التلاتة متطابقة كانوا نفس العنوان."
          ],
          "right": 1,
          "model": "Both map to line zero with offset zero, but their tags differ.",
          "topic": "cache-workshop"
        },
        {
          "id": "miss-cost",
          "skill": "Check the assumption",
          "q": "A hit takes 10 ns and a miss takes 100 ns in total. For 80% hits, what is the average?",
          "options": [
            "28 ns",
            "30 ns",
            "55 ns"
          ],
          "why": [
            "نوزن الزمنين بنسبتهم؛ الـ100 هنا إجمالي زمن الفرع البطيء.",
            "ده يحصل لو اعتبرت الـ100 تكلفة إضافية فوق الـ10، مش إجمالية.",
            "ده متوسط غير موزون، كأنه الـHit والـMiss متساويين في التكرار."
          ],
          "right": 0,
          "model": "Weight the hit and miss totals separately: the mean is 28 ns.",
          "topic": "insight-cache-time"
        },
        {
          "id": "dirty-meaning",
          "skill": "Correct a near miss",
          "q": "A line is valid and dirty in a write-back cache. What does dirty establish?",
          "options": [
            "Its tag is unusable",
            "It is compulsory to evict it immediately",
            "Its modified data may need writing back before replacement"
          ],
          "why": [
            "Valid لسه بتقول إن الـLine مؤهلة للمطابقة.",
            "Dirty مش اختيار للضحية؛ دي معلومة عن النسخة.",
            "الـMemory الأبعد ممكن تكون لسه على القيمة القديمة."
          ],
          "right": 2,
          "model": "Dirty marks modified data; it does not invalidate the line.",
          "topic": "cache-policies"
        }
      ],
      "videos": [
        {
          "id": "tM76zNo98SE",
          "title": "COA |Chapter 04  Cache Memory Part 01 | Memory Hierarchy  بالعربي",
          "url": "https://www.youtube.com/watch?v=tM76zNo98SE",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "24:32",
          "basis": "وصف صريح",
          "topic": "خصائص الذاكرة والـMemory Hierarchy."
        },
        {
          "id": "H4trvE-YiJY",
          "title": "COA |Chapter 04  Cache Memory Part 03 | Cache Principles  بالعربي",
          "url": "https://www.youtube.com/watch?v=H4trvE-YiJY",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "16:16",
          "basis": "وصف صريح",
          "topic": "قراءة كلمة من Cache/RAM، والفرق بين Cache Line وMemory Block."
        },
        {
          "id": "Y9MP_K-JkdA",
          "title": "COA |Chapter 04  Cache Memory Part 05 | Direct Mapping  بالعربي",
          "url": "https://www.youtube.com/watch?v=Y9MP_K-JkdA",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "46:13",
          "basis": "وصف صريح",
          "topic": "Direct Mapping. حل الفاينل بنفس أرقامه مش مذكور."
        },
        {
          "id": "uxCwjzqmuXY",
          "title": "COA |Chapter 04  Cache Memory Part 06 | Associative Mapping  بالعربي",
          "url": "https://www.youtube.com/watch?v=uxCwjzqmuXY",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "30:06",
          "basis": "وصف صريح",
          "topic": "Associative Mapping؛ وجود المصطلح لا يثبت إن المتعلم أتقن حساب الـTag."
        },
        {
          "id": "6jh__PTsX6s",
          "title": "COA |Chapter 04  Cache Memory Part 07 | Set Associative Mapping  بالعربي",
          "url": "https://www.youtube.com/watch?v=6jh__PTsX6s",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "19:11",
          "basis": "وصف صريح",
          "topic": "Set-associative Mapping. طبّق بعدها على أكتر من عدد Ways."
        },
        {
          "id": "KNkJu82ldVg",
          "title": "COA |Chapter 04  Cache Memory Part 08 | Replacement Algorithms Write Policy  بالعربي",
          "url": "https://www.youtube.com/watch?v=KNkJu82ldVg",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "21:43",
          "basis": "وصف صريح",
          "topic": "Replacement Algorithms وWrite Policy."
        }
      ],
      "extras": [
        {
          "title": "COA |Chapter 04  Cache Memory Part 02 | Hit Ratio  بالعربي",
          "url": "https://www.youtube.com/watch?v=hhbbeUcjaMU",
          "basis": "تكملة موضوعية · عنوان الناشر",
          "note": "مكمّل للـHit Ratio؛ حل متوسط الزمن يعتمد برضه على فرض تكلفة الـMiss في السؤال.",
          "publisher": "ElhosseiniAcademy"
        }
      ],
      "sourceReview": {
        "pages": "120–149",
        "slideRange": "1–52",
        "missingPages": [],
        "missingSlides": [],
        "topics": 5
      }
    },
    "5": {
      "id": "5",
      "lecture": "4",
      "title": "Internal Memory",
      "scope": "Section 5.1 only",
      "scopeNote": "المقرر 5.1 بس، بما فيه شكل 5.3 والـChip Packaging والـInterleaving. بنقف قبل Error Correction. مش هندخل على DDR أو تفاصيل Flash في 5.4.",
      "book": "materials/arch/Arch_Ch05_Book.pdf",
      "bookOffset": 164,
      "lab": "Memory Chip Bench",
      "labAr": "اختار الإشارة الصح على شريحة الذاكرة",
      "mission": "الشريحة ما بيجيلهاش العنوان كامل دفعة واحدة. هتحدد إمتى نمسك الصف وإمتى نمسك العمود، ومين بيحط الأربع Bits على الخطوط في القراية والكتابة.",
      "route": [
        "حدّد عدد المواقع قبل حساب عدد الأطراف.",
        "ثبّت Row ثم Column على نفس الخطوط.",
        "فرّق بين توسيع عرض الكلمة وزيادة عدد الكلمات."
      ],
      "topicLinks": [
        "cell",
        "ram-types",
        "chip-layout"
      ],
      "covered": "اتراجع 5.1 بس: الخلية، DRAM/SRAM، عائلة ROM، تنظيم الشريحة والـPackage والتوسعة والـInterleaving. أسئلة الشيت 5.1–5.8 موجودة؛ مفيش ECC أو DDR مفروض كمقرر.",
      "auditFinding": "شكل 5.3 وأطرافه كانوا موجودين. اللي احتاج إضافة هو مثال الكتاب على بناء Module من شرائح 256K×1، والفرق بين CE وVpp في التغليف وبين RAS/CAS في شكل الـDRAM.",
      "videoVerdict": "وصف المقاطع يغطي التنظيم والأنواع وتوسعة العرض والعمق. مش دليل كفاية إن الطالب يقدر يسمّي كل Pin في شكل 5.3 أو يفسّر الـInterleaving.",
      "videoChecks": [
        {
          "label": "Cell, RAM and ROM families",
          "status": "مذكور في الوصف",
          "why": "الوصف بيسمّي organization وDRAM/SRAM وROM family.",
          "to": "ram-types"
        },
        {
          "label": "Width and capacity expansion",
          "status": "مذكور في الوصف",
          "why": "ناشر فيديو Memory Expansion بيفرّق صراحة بين توسيع طول الكلمة وتوسيع السعة.",
          "to": "insight-chip-array"
        },
        {
          "label": "Figure 5.3: every pin",
          "status": "غير موثّق",
          "why": "الوصف ما يثبتش شرح A0–A10 وRAS/CAS وWE/OE وD1–D4 واحد واحد؛ استخدم الشكل الأصلي والمعمل.",
          "to": "chip-layout"
        }
      ],
      "sheetCount": 8,
      "sheetPage": 3,
      "extensions": [
        {
          "id": "insight-chip-array",
          "topic": "chip-layout",
          "title": "Width expansion versus depth expansion",
          "ar": "مثال الكتاب: كام شريحة عشان نبني الموديول؟",
          "body": [
            "في مثال 256K×1، الشريحة بترجع Bit واحدة عند كل Address. لو محتاج Word بعرض 8 bits، شغّل 8 شرائح على نفس الـ18 Address Bits: كل شريحة تساهم ببت في نفس الكلمة. زوّدنا العرض، لكن لسه عندنا 256K عنوان.",
            "لو المطلوب 1M×8، نحتاج أربع مجموعات من التنظيم السابق، يعني 32 شريحة. الـ18 bits الأقل تروح للشرائح، والـ2 bits الأعلى تختار مجموعة واحدة بـChip Enable. النتيجة 20 Address Bits منطقيين. اختيار المجموعة مش إضافة 2 Data Pins."
          ],
          "answer": "Eight 256K×1 chips in parallel give 256K×8. Four such groups give 1M×8: 32 chips, 18 within-group address bits and two group-select bits.",
          "page": 9,
          "ref": "§5.1 · Figures 5.5–5.6",
          "tag": "مثال من الكتاب كان مختصر"
        },
        {
          "id": "insight-chip-pins",
          "topic": "chip-layout",
          "title": "Select the chip, select a row, drive the output",
          "ar": "اختيار الشريحة والصف وتمكين الخرج ثلاث حاجات مختلفة",
          "body": [
            "CE يختار الشريحة من بين شرائح مشتركة في التوصيل. RAS وCAS في الـDRAM يميّزوا أنهي جزء من العنوان المُضاعَف زمنيًا دخل دلوقتي. OE يمكّن الخرج؛ مش هو اللي بيختار الصف.",
            "خد بالك من الشكل: Vpp جهد برمجة في مثال EPROM Package. Vcc للتغذية وVss للأرضي. ما تضيفش Vpp كأنه من أطراف شكل DRAM 5.3، وما تعدّش الـRefresh Counter الداخلي على إنه Pin. ابدأ الإجابة باسم الشكل المطلوب."
          ],
          "answer": "CE selects a chip; RAS/CAS latch the row/column; OE enables the output. Vpp belongs to the EPROM programming example, not the DRAM data path.",
          "page": 8,
          "ref": "§5.1 · Chip packaging، Figures 5.3–5.4",
          "tag": "توسيع من المقرر"
        }
      ],
      "drills": [
        {
          "id": "pins-address",
          "skill": "Explain the pin count",
          "q": "In the 2048 × 2048 × 4 DRAM example, why do eleven physical address pins suffice?",
          "options": [
            "The four data pins provide the remaining address bits",
            "Rows and columns share the address pins at different times",
            "Only eleven bits are needed to name all locations"
          ],
          "why": [
            "D1–D4 للمحتوى، مش نص عنوان زيادة.",
            "نبعت رقم الصف ثم العمود على نفس الأطراف؛ RAS وCAS بيميزوا المرحلتين.",
            "إجمالي المواقع يحتاج 22 Address Bits منطقيين، مش 11."
          ],
          "right": 1,
          "model": "Eleven row bits and eleven column bits are time-multiplexed onto the same eleven pins.",
          "topic": "chip-layout"
        },
        {
          "id": "group-count",
          "skill": "Scale a design",
          "q": "How many 256K×1 chips implement 1M×8, assuming no redundancy?",
          "options": [
            "8",
            "4",
            "32"
          ],
          "why": [
            "ثمانية يحققوا العرض المطلوب لمجموعة واحدة بس.",
            "أربعة عدد المجموعات في العمق، مش عدد الشرائح.",
            "ثمانية للعرض في كل مجموعة، وأربع مجموعات للعمق."
          ],
          "right": 2,
          "model": "Use eight chips per word-wide group and four groups, for 32 chips.",
          "topic": "insight-chip-array"
        },
        {
          "id": "read-mostly",
          "skill": "Compare two constraints",
          "q": "Which technology matches electrical erasure in blocks rather than ultraviolet whole-chip erasure?",
          "options": [
            "Flash",
            "EPROM",
            "Mask ROM"
          ],
          "why": [
            "ده معيار Flash في المقارنة.",
            "EPROM تستخدم UV لمسح الشريحة قبل إعادة البرمجة.",
            "Mask ROM محتواها بيتحدد في التصنيع."
          ],
          "right": 0,
          "model": "Flash uses electrical block erasure; EPROM typically uses whole-chip UV erasure.",
          "topic": "rom"
        }
      ],
      "videos": [
        {
          "id": "yrxLtLj8sJQ",
          "title": "COA |Chapter 05 Internal Memory Part 01 | Organization  بالعربي",
          "url": "https://www.youtube.com/watch?v=yrxLtLj8sJQ",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "39:57",
          "basis": "وصف صريح",
          "topic": "Bits وBytes وMemory Cells والتنظيم وطرق الوصول."
        },
        {
          "id": "PAeflaO2_xQ",
          "title": "COA |Chapter 05 Internal Memory Part 03 | DRAM - SRAM  بالعربي",
          "url": "https://www.youtube.com/watch?v=PAeflaO2_xQ",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "20:12",
          "basis": "وصف صريح",
          "topic": "مقارنة تنظيم DRAM وSRAM."
        },
        {
          "id": "FIQ8Zkyb8v0",
          "title": "COA |Chapter 05 Internal Memory Part 04 | ROM Family  بالعربي",
          "url": "https://www.youtube.com/watch?v=FIQ8Zkyb8v0",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "20:56",
          "basis": "وصف صريح",
          "topic": "ROM Family وMask ROM والـRead-mostly Memory."
        },
        {
          "id": "LgrENuq2-do",
          "title": "COA |Chapter 05 Internal Memory Part 05 | Memory Expansion  بالعربي",
          "url": "https://www.youtube.com/watch?v=LgrENuq2-do",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "42:56",
          "basis": "وصف صريح",
          "topic": "Word-length expansion وWord-capacity expansion، أي العرض والعمق."
        }
      ],
      "extras": [
        {
          "title": "COA |Chapter 05 Internal Memory Part 02 | Read/Write  بالعربي",
          "url": "https://www.youtube.com/watch?v=0djDbmOtpPY",
          "basis": "تكملة موضوعية · عنوان الناشر",
          "note": "مكمّل لمسار القراية والكتابة. ارجع لشكل 5.3 عشان تحدد الأطراف حرفيًا.",
          "publisher": "ElhosseiniAcademy"
        }
      ],
      "sourceReview": {
        "pages": "165–174",
        "slideRange": "1–16",
        "missingPages": [],
        "missingSlides": [],
        "topics": 4
      }
    },
    "7": {
      "id": "7",
      "lecture": "5",
      "title": "Input/Output",
      "scope": "Sections 7.1–7.5 only",
      "scopeNote": "من External Devices لحد نهاية DMA في 7.5، بما فيه مثال 8237A. بنقف قبل 7.6 Direct Cache Access؛ السلايدات 1–31 هي نطاق الشرح.",
      "book": "materials/arch/Arch_Ch07_Book.pdf",
      "bookOffset": 227,
      "lab": "Transfer Director",
      "labAr": "تتبّع مين بينتظر ومين بينقل",
      "mission": "نفس عملية إدخال البيانات ممكن تحصل بثلاث طرق. هنثبّت المطلوب ونبدّل الطريقة: مين عرف الجاهزية؟ مين نقل القيمة؟ ومتى يقدر الـCPU يعمل شغل تاني؟",
      "route": [
        "اكتب صاحب الطلب ومصدر الـData بشكل منفصل.",
        "بدّل طريقة الانتظار وبص إذا كان الناقل اتبدّل.",
        "راجع لو كان في CPU copy لكل Word."
      ],
      "topicLinks": [
        "io-programmed",
        "io-interrupt",
        "io-dma"
      ],
      "covered": "اتراجع من 7.1 لحد نهاية 7.5، مع Intel 8259A/8255A و8237A كما في المصدر و7.1–7.6 في الشيت. 7.6 هنا رقم سؤال، مش Section 7.6 الخاصة بـDCA.",
      "auditFinding": "الأدوار الأساسية كانت متغطية. كان ناقص عدّ النقلات على الـSystem Bus في تصميمات DMA، وفصل إقرار طلب الجهاز عن منح المعالج للباص في مثال 8237A.",
      "videoVerdict": "العناوين مناسبة للـProgrammed والـInterrupt-driven والـDMA. الأوصاف المتاحة عامة، فلا نعتبر IRA أو طرق تحديد المصدر الأربعة أو تفاصيل الباص متغطّية تلقائيًا.",
      "videoChecks": [
        {
          "label": "Three I/O techniques",
          "status": "مذكور في العنوان",
          "why": "العناوين مخصصة للطرق الثلاث. وصف الفيديو المتاح لا يسرد كل خطوات النقل.",
          "to": "io-programmed"
        },
        {
          "label": "Controller and port examples",
          "status": "مذكور في العنوان",
          "why": "عنوان أحد المقاطع يسمّي 82C59A و82C55A؛ ما يثبتش تفاصيل كل إشارة في 8237A.",
          "to": "io-interrupt"
        },
        {
          "label": "IRA, identification, DMA bus paths",
          "status": "غير موثّق",
          "why": "لم نلاقي في الوصف تفصيل IRA والطرق الأربع أو عدّ نقلات الباص. دي موجودة في الشرح والشيت.",
          "to": "insight-dma-bus"
        }
      ],
      "sheetCount": 6,
      "sheetPage": 4,
      "extensions": [
        {
          "id": "insight-dma-bus",
          "topic": "io-dma",
          "title": "Count payload crossings of the system bus",
          "ar": "عدّ عبور البيانات على الباص المطلوب، مش كل الإشارات",
          "body": [
            "في التنظيم المنفصل، الـDMA يستلم Word من I/O Module على الـSystem Bus، وبعدها يبعتها للـMemory على نفس الـBus: نقلتين للـWord في المثال. ده غير رسائل طلب ومنح استخدام الباص.",
            "لو الـDMA متكامل مع الـI/O أو فيه I/O Bus مستقلة بينهما، مرحلة الجهاز والـDMA ما بتستهلكش نفس الـSystem Bus. في نموذج الكتاب يتبقى نقل واحد للـWord على الـSystem Bus. الرقم مش زمن بالـClock يصلح لأي Bus: إحنا بنعدّ مرات عبور البيانات على المسار المسمّى."
          ],
          "answer": "A separate DMA module can require two system-bus transfers per word. Integrating I/O with DMA or using a separate I/O bus reduces system-bus payload transfers to one per word in these configurations.",
          "page": 23,
          "ref": "§7.5 · Figure 7.14",
          "tag": "فرق كان مختصر"
        },
        {
          "id": "insight-dma-grants",
          "topic": "io-dma",
          "title": "8237A: two request–acknowledge pairs",
          "ar": "الجهاز بيطلب من مين، ومين يمنح الباص؟",
          "body": [
            "في المثال الـPeripheral يبعث DREQ للـDMA. الـDMA يطلب من الـCPU سيطرة على الباص بـHRQ، والـCPU يرد HLDA لما يقدر يسيب الباص. بعدها DACK من الـDMA للجهاز معناه إن خدمته بدأت. الإقرارين رايحين لطرفين مختلفين.",
            "في اتجاه Memory → device المعلومة تتقرا من الـMemory وتُكتب للـI/O: MEMR مع IOW. للاتجاه العكسي يبقى IOR مع MEMW. الـDMA يحدّث العنوان والعدّاد. Cycle stealing مش محتاج يحفظ PC ويدخل ISR لكل Word."
          ],
          "answer": "DREQ/DACK link the peripheral and DMA controller; HRQ/HLDA link DMA and CPU. A memory-to-I/O transfer uses a memory read and an I/O write.",
          "page": 25,
          "ref": "§7.5 · Figure 7.15",
          "tag": "توسيع من المقرر"
        }
      ],
      "drills": [
        {
          "id": "notify-copy",
          "skill": "Compare two jobs",
          "q": "An interface interrupts the CPU when a word is ready; the handler then reads the word and stores it in memory. Which method is described?",
          "options": [
            "DMA",
            "Interrupt-driven I/O",
            "Programmed polling"
          ],
          "why": [
            "وصول Interrupt وحده مش دليل على إن Controller نقل الـWord مباشرة للـMemory.",
            "انتظار الجاهزية اتبدّل، لكن الـCPU لسه في Data Path.",
            "السيناريو فيه تنبيه مش حلقة فحص متكرر."
          ],
          "right": 1,
          "model": "The notification is interrupt-driven; the CPU still copies the data.",
          "topic": "io-interrupt"
        },
        {
          "id": "grant-pair",
          "skill": "Follow a signal",
          "q": "In the 8237A example, the peripheral has issued DREQ. Which signal grants bus ownership from the CPU side?",
          "options": [
            "DACK",
            "DREQ again",
            "HLDA"
          ],
          "why": [
            "DACK راجع للـDevice من الـDMA، مش من الـCPU.",
            "ده طلب الجهاز مش رد منح الباص.",
            "HLDA رد الـCPU على HRQ بتاع الـDMA."
          ],
          "right": 2,
          "model": "HLDA acknowledges the DMA controller’s hold request; DACK acknowledges the peripheral.",
          "topic": "insight-dma-grants"
        },
        {
          "id": "transfer-count",
          "skill": "Choose what is counted",
          "q": "For four words with separate DMA and I/O modules, each word crosses the same system bus twice in the textbook configuration. How many system-bus payload transfers occur?",
          "options": [
            "Eight",
            "Four",
            "It must be four clock cycles"
          ],
          "why": [
            "عدد مرات عبور الباص للـData هو اتنين لكل Word.",
            "ده ينطبق لو مسار I/O–DMA مستقل عن الباص المحسوب.",
            "عدد النقلات مش قاعدة ثابتة لعدد الـClock Cycles."
          ],
          "right": 0,
          "model": "Four words require eight system-bus payload transfers under the stated two-crossing model.",
          "topic": "insight-dma-bus"
        }
      ],
      "videos": [
        {
          "id": "lQ4DoNQnSdk",
          "title": "COA |Chapter 07 Input Output Module Part 01 |  بالعربي",
          "url": "https://www.youtube.com/watch?v=lQ4DoNQnSdk",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "19:50",
          "basis": "بيانات عامة",
          "topic": "مقدمة عن I/O Module. الوصف العام مش بيأكد IRA بالتفصيل."
        },
        {
          "id": "sOdNUU8OPOU",
          "title": "COA |Chapter 07 Input Output Module Part 02 |  Programmed I O بالعربي",
          "url": "https://www.youtube.com/watch?v=sOdNUU8OPOU",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "18:13",
          "basis": "عنوان واضح",
          "topic": "العنوان Programmed I/O؛ الوصف المنشور نفسه عام."
        },
        {
          "id": "PsbWLjCtRHY",
          "title": "COA |Chapter 07 Input Output Module Part 03 |  Interrupt I O module بالعربي",
          "url": "https://www.youtube.com/watch?v=PsbWLjCtRHY",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "20:07",
          "basis": "عنوان واضح",
          "topic": "العنوان Interrupt I/O Module؛ مدى تفصيل طرق التعرف الأربع مش موثّق."
        },
        {
          "id": "162q3z8RXDE",
          "title": "COA |Chapter 07 Input Output Module Part 04 |  INTEL 82C59A 82C55A بالعربي",
          "url": "https://www.youtube.com/watch?v=162q3z8RXDE",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "11:02",
          "basis": "عنوان واضح",
          "topic": "العنوان يذكر 82C59A و82C55A. دول مثالين مختلفين عن 8237A DMA."
        },
        {
          "id": "DSYGu1iMQUY",
          "title": "COA |Chapter 07 Input Output Module Part 05 |  DMA  بالعربي",
          "url": "https://www.youtube.com/watch?v=DSYGu1iMQUY",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "15:08",
          "basis": "عنوان واضح",
          "topic": "العنوان DMA؛ أزواج DREQ/DACK وHRQ/HLDA مش مؤكدة من الوصف العام."
        }
      ],
      "extras": [],
      "sourceReview": {
        "pages": "228–254",
        "slideRange": "1–31",
        "missingPages": [],
        "missingSlides": [],
        "topics": 5
      }
    },
    "14": {
      "id": "14",
      "lecture": "6",
      "title": "Processor Structure and Function",
      "scope": "Sections 14.1–14.4 · pp. 489–514",
      "scopeNote": "اقرأ من صفحة 489 لحد 514 من الجزء المرفق. أسئلة شيت 14 كلها موجودة، بما فيها طرق التعامل مع الـBranch ومسألة 14.7. مش بنفتح باقي الفصل كأنه مقرر.",
      "book": "materials/arch/Arch_Ch14_Book.pdf",
      "bookOffset": 487,
      "lab": "Pipeline Timing Board",
      "labAr": "شوف الأوامر وهي متداخلة على خط الزمن",
      "mission": "خلّي المراحل تشتغل قدامك. فرّق بين وقت أول نتيجة وعدد النتائج بعد الامتلاء، وجرّب أثر Bubble واحدة من غير ما تخلطها بمرحلة جديدة.",
      "route": [
        "ارسم زمن أول Instruction لوحدها.",
        "عدّ النتائج اللي بعدها، مش المراحل من جديد.",
        "قارن زمنين لنفس الشغل ونفس الفروض."
      ],
      "topicLinks": [
        "subcycles",
        "pipeline",
        "pipeline-workshop"
      ],
      "covered": "اتراجع الجزء 489–514، وأمثلة الـRegisters والـPSW والدورات الفرعية والـHazards وطرق التعامل مع الـBranch وأسئلة 14.1–14.7.",
      "auditFinding": "القانون المثالي كان موجود. اللي احتاج توضيح هو تأثير أبطأ مرحلة وزمن الـLatch، وإزاي خطر WAR أو WAW يتحدّد من ترتيب القراءة والكتابة مش من اسم الـRegister.",
      "videoVerdict": "فيديو PSW مع فيديو Hazards مش كورس للفصل كله. خصوصًا Data Flow في 14.4 من الشيت، وطرق الفروع الخمسة، وSpeedup في 14.7.",
      "videoChecks": [
        {
          "label": "PSW and flags",
          "status": "مذكور في الوصف",
          "why": "وصف الفيديو العربي بيقول إنه بيشرح معنى ووظيفة الـFlag Bits.",
          "to": "processor-registers"
        },
        {
          "label": "Pipeline hazards",
          "status": "مذكور في العنوان",
          "why": "عنوان NPTEL بيحدّد Hazards؛ الوصف العام ما يقدّمش فهرس يثبت كل نوع ومثال.",
          "to": "pipeline"
        },
        {
          "label": "Subcycles, branches and finite speedup",
          "status": "غير موثّق",
          "why": "الفيديوهين مش دليل على تغطية الدورات الفرعية وقائمة التعامل مع الفروع ومسألة الشيت.",
          "to": "pipeline-workshop"
        }
      ],
      "sheetCount": 7,
      "sheetPage": 4,
      "extensions": [
        {
          "id": "insight-pipeline-clock",
          "topic": "pipeline",
          "title": "The slowest stage sets the clock",
          "ar": "ساعة الـPipeline مش متوسط أزمنة المراحل",
          "body": [
            "مرحلتين خلصوا بدري ما يسمحش ببدء الـTick الجاية قبل أبطأ مرحلة. كمان الـLatch اللي بين المراحل ليه زمن. في نموذج الكتاب فترة الـClock تتحدد بأكبر Stage Delay زائد Latch Delay، مش ناتج قسمة مجموع الأزمنة على عدد المراحل.",
            "تدريب جديد: مراحل 2 و3 و5 ns وتأخير Latch مقداره 1 ns، يبقى الـTick 6 ns. بعد الامتلاء ممكن نتيجة كل 6 ns في الحالة المثالية. أول نتيجة تعدّي الثلاث مراحل فتحتاج 18 ns في التنفيذ المتزامن ده. ده فرق Latency عن Throughput. متطبّقش Speedup = عدد المراحل كقانون مطلق."
          ],
          "answer": "The pipeline period is set by the slowest stage plus latch overhead. Latency counts all stages; steady-state throughput counts completed results per unit time.",
          "page": 18,
          "ref": "§14.4 · Pipeline performance؛ الأرقام تدريب جديد",
          "tag": "تفصيل زمني كان مختصر"
        },
        {
          "id": "insight-dependencies",
          "topic": "pipeline",
          "title": "Read/write order: RAW, WAR and WAW",
          "ar": "اقرأ الحروف من منظور العملية اللي بعدها",
          "body": [
            "لو الأولى تكتب R1 والتانية تقراه، التانية محتاجة القيمة الجديدة: RAW. لو الأولى تقرا R1 والتانية تكتب فيه، الكتابة المبكرة ممكن تضيع القيمة القديمة على الأولى: WAR. لو الاتنين بيكتبوا نفس المكان، آخر قيمة لازم تبقى بتاعة الأحدث: WAW.",
            "مجرد رؤية اسم R1 مرتين مش كفاية عشان تقول حصل Stall. لازم التداخل الفعلي يهدّد ترتيبًا مطلوبًا. والكتاب يركّز على RAW في المسار البسيط؛ WAR وWAW ما يلزمش يسببوا مشكلة في Pipeline بتنهي القراءة والكتابة بالترتيب المناسب."
          ],
          "answer": "A dependency names a required order; a hazard occurs if overlapping execution threatens that order. Two reads of the same register alone create no such hazard.",
          "page": 22,
          "ref": "§14.4 · Data hazards",
          "tag": "توسيع من المقرر"
        }
      ],
      "drills": [
        {
          "id": "fill-count",
          "skill": "Find the completion boundary",
          "q": "In a six-stage ideal pipeline issuing one instruction each cycle, at the end of which cycle does instruction 9 finish?",
          "options": [
            "9",
            "14",
            "54"
          ],
          "why": [
            "دي بتتجاهل زمن ملء المراحل.",
            "أول نتيجة في السادسة، وبعدها ثمان نتائج إضافية.",
            "ده عدد أزمنة المراحل بدون أي تداخل."
          ],
          "right": 1,
          "model": "Nine instructions finish after 14 cycles including fill.",
          "topic": "pipeline-workshop"
        },
        {
          "id": "clock-limit",
          "skill": "Distinguish time from rate",
          "q": "Three stages take 2 ns, 3 ns and 5 ns, with 1 ns latch overhead. What is the ideal steady-state interval between completed results?",
          "options": [
            "6 ns",
            "10 ns",
            "18 ns"
          ],
          "why": [
            "أبطأ مرحلة مع زمن فصل المراحل هي اللي تحكم فترة الـClock.",
            "ده مجموع أزمنة المنطق بس من غير تداخل.",
            "ده زمن عبور المراحل التلاتة لأول Instruction في النموذج، مش الفترة بين النتايج بعد الملء."
          ],
          "right": 0,
          "model": "The result interval is 6 ns; one result’s traversal latency is 18 ns under these assumptions.",
          "topic": "insight-pipeline-clock"
        },
        {
          "id": "war-case",
          "skill": "Name the threatened ordering",
          "q": "I1 reads R2. Later I2 writes R2. If I2 writes before I1 reads the old value, what ordering was violated?",
          "options": [
            "RAW",
            "WAW",
            "WAR"
          ],
          "why": [
            "RAW محتاجة الأول يكتب ثم التاني يقرا.",
            "WAW محتاجة عمليتين كتابة.",
            "الكتابة كان المفروض تيجي بعد القراءة الأقدم."
          ],
          "right": 2,
          "model": "This is a write-after-read hazard: the earlier instruction needs the old value.",
          "topic": "insight-dependencies"
        }
      ],
      "videos": [
        {
          "id": "ffgBw1Q2BJw",
          "title": "COA | Flag Register (Program Status Word PSW)  بالعربي",
          "url": "https://www.youtube.com/watch?v=ffgBw1Q2BJw",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "24:22",
          "basis": "وصف صريح",
          "topic": "معنى الـFlag Register ووظيفة البتات فيه."
        },
        {
          "id": "pbY2D_0GwGE",
          "title": "Mod-05 Lec-22 Pipeline hazards",
          "url": "https://www.youtube.com/watch?v=pbY2D_0GwGE",
          "publisher": "NPTEL",
          "lang": "English",
          "length": "",
          "basis": "عنوان واضح",
          "topic": "درس NPTEL عنوانه Pipeline Hazards. صفحة الفيديو بتعرّف السلسلة وما بتسردش حل مسألة 14.7."
        }
      ],
      "extras": [
        {
          "title": "Latency and Throughput · MIT 6.004",
          "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/resources/latency-and-throughput-6-17-/",
          "publisher": "MIT OpenCourseWare",
          "basis": "تفريغ رسمي اتراجع",
          "transcript": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/e36129825029582c89e15e16a056cd07_3HIV4MnLGCw.vtt",
          "note": "بيفرّق بين وقت عبور مدخل واحد ومعدل خروج نتائج. مرجع للفكرة، مش شرح لمسألة الدكتور بأرقامها."
        }
      ],
      "sourceReview": {
        "pages": "489–514",
        "slideRange": "",
        "missingPages": [],
        "missingSlides": [],
        "topics": 5
      }
    },
    "20": {
      "id": "20",
      "lecture": "7",
      "title": "Control Unit Operation",
      "scope": "Assigned pp. 708–720 + Sheet 20",
      "scopeNote": "المقرر من صفحة 708 لحد 720. أضفنا تعريف Hardwired Control المطلوب صراحة في شيت 20.8؛ ده مش معناه إن بقية الفصل كلها مطلوبة.",
      "book": "materials/arch/Arch_Ch20_Book.pdf",
      "bookOffset": 706,
      "lab": "Control Sequencer",
      "labAr": "اختار النقلات اللي تنفع في نفس النبضة",
      "mission": "دورك تمشّي الـDatapath خطوة بخطوة. قبل تفعيل الإشارة، اسأل: العنوان جاهز؟ القيمة وصلت؟ وهل الاتنين محتاجين نفس المورد؟",
      "route": [
        "اكتب المصدر والوجهة لكل Micro-operation.",
        "حدّد الاعتماد على نتيجة أو مسار مشترك.",
        "اختر أمر الباص المناسب واقرأ الحالة التالية."
      ],
      "topicLinks": [
        "micro-ops",
        "control-signals",
        "control-hardware"
      ],
      "covered": "اتراجع نطاق صفحات 708–720، مع سؤال الشيت 20.8 عن Hardwired Control صراحة. أرقام الدكتور محفوظة: 20.2 و20.3 و20.5 و20.6 و20.7 و20.8.",
      "auditFinding": "كان فيه مثال Fetch وISZ وBSA. الإضافة تقرأ إشارات Table 20.1 حسب الـDatapath المحدد، وتفصل ICC عن الـOpcode والـFlags عند اختيار الدورة التالية.",
      "videoVerdict": "الفيديو العربي مثال Datapath، والإنجليزي عن تصميم Controller. دول مفيدين، لكن مش بديل عن تسلسل الكتاب ولا حفظ الفئات والأطراف المطلوبة في الشيت.",
      "videoChecks": [
        {
          "label": "Datapath and control",
          "status": "مذكور في الوصف",
          "why": "وصف المقطع العربي يربط Datapath بالـControl. ترقيم الفصل عند الناشر مش ترقيم Stallings هنا.",
          "to": "control-hardware"
        },
        {
          "label": "Hardwired versus microprogrammed",
          "status": "مذكور في العنوان",
          "why": "اسم درس NPTEL يثبت موضوع المقارنة. خُد المطلوب في 20.8؛ التفصيل في Microprogramming مش مطلوب.",
          "to": "control-hardware"
        },
        {
          "label": "Clock-by-clock signals and ICC",
          "status": "غير موثّق",
          "why": "مافيش دليل من الوصف على جدول 20.1 أو اختيار الدور التالي في شكل 20.3 أو حل ISZ وBSA.",
          "to": "insight-control-table"
        }
      ],
      "sheetCount": 6,
      "sheetPage": 5,
      "extensions": [
        {
          "id": "insight-control-table",
          "topic": "control-signals",
          "title": "Table 20.1: same action, named control lines",
          "ar": "اقرأ رقم الإشارة على الرسم مش على إنه تعريف عالمي",
          "body": [
            "في مسار الـFetch بجدول 20.1، t1 تنقل PC إلى MAR وتظهر C2. في t2 القراءة من الـMemory تستخدم C5 مع CR، والـPC يتقدّم في نفس الفترة في النموذج. في t3 ينتقل MBR إلى IR بإشارة C4. CR هنا أمر قراءة على الباص الخارجي؛ مش اسم Register.",
            "قارن Indirect: أول عنوان ييجي من حقل IR، مش من PC، فتظهر C8 بدل C2. ممكن خطوتين يتشابهوا في إن وجهتهم MAR ومع ذلك يحتاجوا إشارتين مختلفتين، لأن المصدر مختلف. أسماء C مرتبطة بالشكل 20.5 ومش قانون لأي CPU."
          ],
          "answer": "In the supplied datapath, C2 routes PC to MAR; C8 selects the instruction address field instead. CR is an external memory-read command. Name the transfer before naming the drawing-specific signal.",
          "page": 13,
          "ref": "§20.2 · Figure 20.5 / Table 20.1",
          "tag": "تفصيل في جدول المصدر"
        },
        {
          "id": "insight-icc",
          "topic": "micro-ops",
          "title": "Instruction cycle code versus instruction opcode",
          "ar": "نفس الأمر يعدّي بحالات مختلفة وإشارات مختلفة",
          "body": [
            "الـOpcode بيقول نوع الأمر. الـICC في نموذج الكتاب بيقول إحنا في أنهي جزء من الدورة: 00 Fetch، 01 Indirect، 10 Execute، 11 Interrupt. الـClock بيقول إمتى تتحرك الخطوة. ماينفعش تستبدل التلات معلومات ببعض.",
            "بعد Fetch، لو الأمر محتاج Indirect Address بنروح لدورة Indirect ثم Execute؛ وإلا نروح Execute. بعد التنفيذ نفحص المقاطعة المسموحة، وإلا نرجع Fetch. في Interrupt نحفظ عنوان الرجوع قبل استبدال PC؛ عشان كده الترتيب جزء من وظيفة الـControl Unit ومش مجرد أسماء إشارات."
          ],
          "answer": "The opcode identifies the operation; the cycle code selects a subcycle; timing selects the microstep. Together with flags and external inputs they determine the active signals.",
          "page": 8,
          "ref": "§20.1 · Figure 20.3",
          "tag": "توسيع من المقرر"
        }
      ],
      "drills": [
        {
          "id": "register-route",
          "skill": "Control a path",
          "q": "In Table 20.1, what distinguishes the first indirect-cycle step from the first fetch-cycle step?",
          "options": [
            "They both load MAR, but from different sources",
            "Both first read MBR into IR",
            "The clock is replaced by the opcode"
          ],
          "why": [
            "Fetch يستخدم PC؛ Indirect يستخدم حقل عنوان من IR. عشان كده إشارة المسار بتختلف.",
            "قراءة/نقل الكلمة تيجي بعد تجهيز العنوان.",
            "الـOpcode معلومة والـClock توقيت؛ مش بديلين."
          ],
          "right": 0,
          "model": "The destination is MAR in both cases; the selected source changes from PC to the IR address field.",
          "topic": "insight-control-table"
        },
        {
          "id": "isz-result",
          "skill": "Test the new value",
          "q": "In ISZ X the incremented value is nonzero. Which action still occurs?",
          "options": [
            "Skip the next instruction",
            "Write the incremented value back to X",
            "Save the PC in X instead"
          ],
          "why": [
            "الـSkip مشروط بأن الناتج يبقى صفر.",
            "الكتابة جزء من ISZ في الحالتين. الشرط يخص الزيادة الإضافية للـPC.",
            "ده خلط مع Branch-and-save."
          ],
          "right": 1,
          "model": "ISZ always writes the incremented value back; only the skip is conditional.",
          "topic": "cu-isz"
        },
        {
          "id": "icc-check",
          "skill": "Choose the subcycle",
          "q": "The indirect subcycle has just supplied an effective address. Which subcycle follows in the textbook ICC model?",
          "options": [
            "Fetch another instruction",
            "Interrupt unconditionally",
            "Execute the current instruction"
          ],
          "why": [
            "لسه الأمر الحالي ما خلصش.",
            "مش أي خطوة عنوان تتحوّل لمقاطعة.",
            "العنوان بقى متاح عشان ننفّذ العملية الحالية."
          ],
          "right": 2,
          "model": "Indirect leads to execute; the effective address belongs to the current instruction.",
          "topic": "insight-icc"
        }
      ],
      "videos": [
        {
          "id": "HJZh_YtrYm0",
          "title": "From Datapath to Control  | Building a Real CPU (Chapter 4 – Lecture 4)",
          "url": "https://www.youtube.com/watch?v=HJZh_YtrYm0",
          "publisher": "Prof. Mostafa A. Elhosseini",
          "lang": "عربي",
          "length": "1:00:38",
          "basis": "وصف صريح",
          "topic": "ربط الـDatapath بوحدة التحكم في مثال الناشر؛ مش ادعاء إنه شرح صفحات 708–720."
        },
        {
          "id": "6CCwWCstDGc",
          "title": "Lecture - 9 Controller Design: Microprogrammed and Hardwired",
          "url": "https://www.youtube.com/watch?v=6CCwWCstDGc",
          "publisher": "NPTEL",
          "lang": "English",
          "length": "",
          "basis": "عنوان واضح",
          "topic": "عنوان NPTEL يحدّد Microprogrammed and Hardwired Controller Design. مش كل المقاطع داخلة في مقررنا."
        }
      ],
      "extras": [],
      "sourceReview": {
        "pages": "708–720",
        "slideRange": "",
        "missingPages": [],
        "missingSlides": [],
        "topics": 3
      }
    },
    "10": {
      "id": "10",
      "lecture": "8",
      "title": "Computer Arithmetic",
      "scope": "§10.4 only + explicit November 7 questions",
      "scopeNote": "عنوان المقرر حسب الدرايف اللي نقلته الدفعة: 10.4 Only. نراجع تمثيل الأعداد، ونشرح الـOverflow والجمع والطرح بالقدر المطلوب في 10.10 و10.11 من تعليق محاضرة 7 نوفمبر. ملف ص350–360 فيه سياق إضافي؛ مثال القسمة الصحيحة وبقية 10.5 مش مقررَين تلقائيًا.",
      "book": "materials/arch/Arch_Ch10_Book.pdf",
      "bookOffset": 349,
      "lab": "Binary32 Field Reader",
      "labAr": "اقرأ نوع النمط قبل فكّه",
      "mission": "ابدأ بحقل الأس، وبعده الـFraction. قارن بين Normal وSubnormal وZero وInfinity وNaN.",
      "route": [
        "بص على e.",
        "لو محجوز، افحص F.",
        "لو Normal اطرح الـBias واسترجع الـHidden 1."
      ],
      "topicLinks": [
        "fp-basics",
        "fp-ieee",
        "fp-math"
      ],
      "covered": "10.4 حسب عنوان الدرايف المنقول، مع أسئلة الدكتور الخمسة في تعليق 7 نوفمبر. اتراجع المطلوب من 10.5 عشان 10.10 و10.11 فقط.",
      "auditFinding": "اتعزلت القسمة الصحيحة وبقية العمليات غير المطلوبة عن الجزء اللي هيتسأل عليه.",
      "videoVerdict": "الفيديو المساعد عنوانه عن Single Precision. ده مش إثبات إنه بيغطّي كل الحالات الخاصة أو Binary64 وBinary128 أو خريطة الجمع في 10.5. كمّلهم من ص355–360 ومن المسائل المكتوبة.",
      "videoChecks": [
        {
          "label": "Single precision",
          "status": "مذكور في العنوان",
          "why": "اسم الفيديو يحدد شرح Single Precision.",
          "to": "fp-basics"
        },
        {
          "label": "Special values and arithmetic",
          "status": "غير موثّق كله",
          "why": "عنوان الفيديو لا يثبت تغطية كل Table 10.5 وعمليات 10.5.",
          "to": "fp-ieee"
        }
      ],
      "sheetCount": 5,
      "sheetPage": null,
      "sourceReview": {
        "pages": "350–360",
        "slideRange": "",
        "missingPages": [],
        "missingSlides": [],
        "topics": 5
      },
      "extensions": [
        {
          "id": "fp-split-ranges",
          "topic": "fp-range",
          "title": "Typical versus IEEE",
          "ar": "حدّد القاعدة الأول",
          "body": [
            "النموذج البسيط يستخدم كل قيم e كأعداد عادية. IEEE يحجز صفر وكل آحاد، فماينفعش نستخدم نفس الحدين."
          ],
          "answer": "Specify the model before quoting bounds.",
          "page": 6,
          "ref": "p. 355",
          "tag": "من الجزء المرفق"
        },
        {
          "id": "fp-hidden",
          "topic": "fp-ieee",
          "title": "Restore the right leading bit",
          "ar": "حدّد القاعدة الأول",
          "body": [
            "لو e صفر وF مش صفر، العدد Subnormal؛ استخدم أس −126 في Binary32 من غير ما تحط Hidden 1."
          ],
          "answer": "Normal uses a leading 1; subnormal uses a leading 0.",
          "page": 8,
          "ref": "p. 357",
          "tag": "من الجزء المرفق"
        }
      ],
      "drills": [
        {
          "id": "fp-check-s1",
          "skill": "Read the format",
          "q": "If e is zero but F is not zero in binary32, what leading bit and scaling exponent are used?",
          "options": [
            "1 and −127",
            "0 and −127",
            "1 and −126",
            "0 and −126"
          ],
          "why": [
            "1 and −127: مش الإجابة — لا تستخدم 1 في Subnormal.",
            "0 and −127: مش الإجابة — في Subnormal الأس الفعّال 1−bias.",
            "1 and −126: مش الإجابة — الأس صحيح لكن الـLeading Bit غلط.",
            "0 and −126: صح — ده اللي يسمح بالتدرّج ناحية الصفر."
          ],
          "right": 3,
          "model": "0 and −126",
          "topic": "fp-ieee"
        },
        {
          "id": "fp-check-q62",
          "skill": "Read the format",
          "q": "For finite normal binary32 numbers, what is the range of true exponents?",
          "options": [
            "−128 to +127",
            "−127 to +128",
            "−126 to +127",
            "−127 to +126"
          ],
          "why": [
            "−128 to +127: مش الإجابة — ده مدى Two’s complement لثمان بتات مش هنا.",
            "−127 to +128: مش الإجابة — ده المدى الخام لو استخدمت كل الأكواد بدون حجز.",
            "−126 to +127: صح — الحقل الطبيعي من 1 لحد 254 وبعد طرح 127 يبقى −126 لحد +127.",
            "−127 to +126: مش الإجابة — لا يطابق طرح الـBias من الحدين الطبيعيين."
          ],
          "right": 2,
          "model": "−126 to +127",
          "topic": "fp-ieee"
        },
        {
          "id": "fp-check-a1",
          "skill": "Read the format",
          "q": "During alignment for addition, what is done to the operand with the smaller exponent?",
          "options": [
            "Shift its significand right and increment its exponent",
            "Shift its significand left without changing the exponent",
            "Replace its sign by zero",
            "Add the two biased exponent fields"
          ],
          "why": [
            "Shift its significand right and increment its exponent: صح — كده القيمة تفضل على نفس الوزن لحد فقد البتات بسبب الدقة المحدودة.",
            "Shift its significand left without changing the exponent: مش الإجابة — ده يغير القيمة.",
            "Replace its sign by zero: مش الإجابة — الإشارة مش وسيلة محاذاة.",
            "Add the two biased exponent fields: مش الإجابة — الجمع مش بيجمع الأسس."
          ],
          "right": 0,
          "model": "Shift its significand right and increment its exponent",
          "topic": "fp-math"
        }
      ],
      "videos": [
        {
          "id": "GC3-n156N2s",
          "title": "COA | Understanding Single Precision Floating - Point بالعربي",
          "url": "https://www.youtube.com/watch?v=GC3-n156N2s",
          "publisher": "ElhosseiniAcademy",
          "lang": "عربي",
          "length": "27:29",
          "basis": "عنوان الناشر",
          "topic": "Binary32؛ باقي الفصل يحتاج الصفحات المرفقة."
        }
      ],
      "extras": []
    }
  }
};
