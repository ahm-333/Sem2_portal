/* Read-only course workbook. It reuses the canonical sheet/lecture solutions; no quiz state is read or written. */
(function () {
  'use strict';
  const extra = [
  {
    "chapter": 3,
    "id": "address-bits",
    "title": "Address lines · capacity in bytes or words",
    "titleAr": "من السعة لعدد خطوط العنوان والعكس",
    "given": "Original paper variants: 256 bytes, 4 KiB and 64 KiB. Assume byte-addressable memory unless the question specifies words.",
    "question": "How many address bits are needed? What does a four-line address bus actually tell us?",
    "read": "اكتب أصغر Location ليها Address. لو Byte-addressable يبقى عدد الـBytes هو عدد الأماكن؛ لو Word-addressed لازم تفرّق الكلمة عن حجمها.",
    "steps": [
      {
        "label": "Count locations",
        "ar": "256 عنوان مختلف محتاج 8 Bits. آخر Address رقمه 255، مش 256.",
        "en": "256 bytes → 256 locations → 8 address bits."
      },
      {
        "label": "Use binary capacities",
        "ar": "4 KiB يعني 4096 مكان في فرض الـByte. و64 KiB يعني 65536 مكان. ما تكتبش 64 عنوان لمجرد إن الرقم مكتوب 64K.",
        "en": "4 KiB → 12 bits. 64 KiB → 16 bits."
      },
      {
        "label": "Reverse the question",
        "ar": "أربع Address Lines يميزوا 16 مكان. لو كل مكان Word، يبقى 16 Words. من غير معرفة حجم المكان ما نعرفش السعة بالـBytes.",
        "en": "4 address bits → 16 addressable locations, not a 4-bit word length."
      }
    ],
    "check": "First state the addressable unit, then count distinct locations. Data-bus width is a separate property.",
    "source": "Mid Nov 2024 · Model B · Q1.2",
    "sources": [
      {
        "label": "Mid Nov 2024 · Model B · Q1.2",
        "url": "materials/arch/COA_Past_Papers.pdf#page=6"
      },
      {
        "label": "Mid 2022/23 · Model 3 · Q6",
        "url": "materials/arch/COA_Past_Papers.pdf#page=11"
      },
      {
        "label": "Final Jan 2024 · Model 2 · Q29",
        "url": "materials/arch/COA_Past_Papers.pdf#page=8"
      },
      {
        "label": "Final 2020/21 · Model 3 · Q12",
        "url": "materials/arch/COA_Past_Papers.pdf#page=27"
      },
      {
        "label": "Final 2020/21 · Model 5 · Q20",
        "url": "materials/arch/COA_Past_Papers.pdf#page=24"
      },
      {
        "label": "Mid 2022 · Q14",
        "url": "materials/arch/COA_Past_Papers.pdf#page=18"
      }
    ],
    "tables": []
  },
  {
    "chapter": 3,
    "id": "opcode-count",
    "title": "Opcode width · how many instructions?",
    "titleAr": "عدد الأكواد الممكنة مش عدد خانات الذاكرة",
    "given": "Older questions give a 3-bit or 4-bit opcode. The lecture machine uses a 4-bit opcode and a 12-bit word address.",
    "question": "Find the maximum number of opcode patterns and distinguish it from address capacity.",
    "read": "عدّ اختيارين لكل Bit. حدّ «up to» مش معناه إن كل نمط موجود كأمر مختلف فعلًا.",
    "steps": [
      {
        "label": "3-bit field",
        "ar": "العرض ثلاث بتات، فعدد الأنماط من 000 لحد 111 هو ثمانية.",
        "en": "Up to 8 distinct opcode patterns."
      },
      {
        "label": "4-bit field",
        "ar": "نفس الفكرة تدّي 16 نمط. لو جدول السؤال مذكور فيه ثلاثة أكواد بس، دي قائمة جزئية، مش تعارض مع الحد الأقصى.",
        "en": "A 4-bit field encodes up to 16 patterns."
      },
      {
        "label": "Do not swap fields",
        "ar": "في جهاز الـ16-bit، حقل العنوان 12 bits يدي 4096 Word. لو كل Word ستاشر بت يبقى كل Address يشاور على بايتين.",
        "en": "Maximum word-addressable data capacity in this model: 8192 bytes, or 8 KiB."
      }
    ],
    "check": "Opcode bits count operation patterns; address bits count locations.",
    "source": "Mid 2022 · Q12",
    "sources": [
      {
        "label": "Mid 2022 · Q12",
        "url": "materials/arch/COA_Past_Papers.pdf#page=17"
      },
      {
        "label": "Final 2020/21 · Model 3 · Q19",
        "url": "materials/arch/COA_Past_Papers.pdf#page=28"
      },
      {
        "label": "Final 2020/21 · Model 5 · Q30",
        "url": "materials/arch/COA_Past_Papers.pdf#page=24"
      },
      {
        "label": "Chapter 3 · Figure 3.4",
        "url": "materials/arch/Arch_Ch03_Slides.pdf#page=11"
      }
    ],
    "tables": []
  },
  {
    "chapter": 3,
    "id": "bus-units",
    "title": "Data width versus address width",
    "titleAr": "حجم النقلة غير عدد الأماكن",
    "given": "Lecture example: a 32-bit data bus fetches a 64-bit instruction. A previous paper gives 4 address lines and 12 data lines.",
    "question": "Count data transfers, then interpret the two widths in the old question.",
    "read": "اقرا الاسم اللي قبل width. Data بتقول كام Bit على المسار في النقلة. Address بتقول نختار من كام مكان.",
    "steps": [
      {
        "label": "Fetch transfers",
        "ar": "هنجزّأ الـInstruction إلى جزئين 32-bit، فنحتاج نقلتين. السؤال ما ادّاناش زمن البروتوكول عشان نحدد Clock Cycles.",
        "en": "A 64-bit instruction requires two 32-bit data transfers."
      },
      {
        "label": "Old paper",
        "ar": "أربع Address Lines تدي 16 عنوان. و12 Data Lines تنقل 12 bits في المرة. في نموذج السؤال اللي الكلمة فيه بتتنقل مرة واحدة، طول الـWord هو 12 bits.",
        "en": "Under the one-word-per-transfer assumption: 16 locations and a 12-bit word."
      },
      {
        "label": "Check the units",
        "ar": "لو قال إن كل Location هي الـWord دي، يبقى إجمالي البيانات 192 bit أو 24 Byte. ما تستخدمش النتيجة دي من غير فرض وحدة العنونة.",
        "en": "Bus width alone does not determine word length in all machines."
      }
    ],
    "check": "Report two transfers, not necessarily two clock cycles; distinguish addressability from word or bus width.",
    "source": "Chapter 3 · §3.4",
    "sources": [
      {
        "label": "Chapter 3 · §3.4",
        "url": "materials/arch/Arch_Ch03_Book.pdf#page=22"
      },
      {
        "label": "Final Jan 2024 · Model 2 · Q23",
        "url": "materials/arch/COA_Past_Papers.pdf#page=8"
      }
    ],
    "tables": [],
    "figure": "3.16"
  },
  {
    "chapter": 4,
    "id": "cache-address-example",
    "title": "Slide 18 · Decode the actual hexadecimal address",
    "titleAr": "نفصل عنوان واحد بدل ما نحفظ أحجام الحقول بس",
    "given": "Byte address ACB3585EH, a 32-bit address space, a 32 KiB cache, and 64-byte blocks.",
    "question": "For direct, four-way and fully associative mapping, give tag, index and offset for this address.",
    "read": "ابدأ من اليمين. عدد بتات الـOffset ثابت. بعده ناخد عدد بتات الـIndex اللي يخص الطريقة، والباقي يبقى Tag. في الجدول قيم الحقول بالعشري.",
    "steps": [
      {
        "label": "Geometry",
        "ar": "داخل 64 Byte محتاجين ست بتات، وقيمة الست بتات الأخيرة 011110 يعني 30. عدد الخطوط 512.",
        "en": "Byte offset = 30; the block number is 45,272,417."
      },
      {
        "label": "Direct mapping",
        "ar": "اقسم رقم البلوك على 512. الباقي هو الـLine والجزء الصحيح هو الـTag.",
        "en": "17/9/6 bits: tag 88,422; line 353; offset 30."
      },
      {
        "label": "Four-way mapping",
        "ar": "512 Line على أربع Ways تدّي 128 Set. نقسم رقم البلوك على 128 لتحديد الـSet والـTag.",
        "en": "19/7/6 bits: tag 353,690; set 97; offset 30."
      },
      {
        "label": "Fully associative",
        "ar": "مفيش Index. رقم البلوك نفسه هو الـTag، والـOffset ما اتغيّرش.",
        "en": "26/0/6 bits: tag 45,272,417; no line index; offset 30."
      }
    ],
    "check": "Reconstruct the block from tag and index, then append the same six-bit offset to reproduce ACB3585EH.",
    "source": "Lecture · slides 17–20",
    "sources": [
      {
        "label": "Lecture · slides 17–20",
        "url": "materials/arch/Arch_Ch04_Slides.pdf#page=18"
      },
      {
        "label": "Chapter 4 · set-associative version",
        "url": "materials/arch/Arch_Ch04_Slides.pdf#page=20"
      }
    ],
    "tables": []
  },
  {
    "chapter": 4,
    "id": "cache-average",
    "title": "Two-level memory · Average access time",
    "titleAr": "زمن الـHit وزمن الـMiss قبل ما تاخد المتوسط",
    "given": "Book Example 4.1: level 1 takes 0.01 μs, level 2 takes an additional 0.10 μs on a miss, and the hit ratio is 95%.",
    "question": "Find the average access time; explain the 100%-hit special case in the old final.",
    "read": "الوحدة في صورة الكتاب ميكروثانية. عند الـMiss هنحسب زمن المستوى الأول والتكلفة الإضافية للتاني. لو السؤال مدي زمن Miss إجمالي متضيفش عليه تكلفة القراية مرتين.",
    "steps": [
      {
        "label": "Write both outcomes",
        "ar": "فرع الـHit زمنه 0.01 μs، وفرع الـMiss الكامل 0.11 μs. احتمال الـMiss هو 5%.",
        "en": "Hit: 0.01 μs. Miss: 0.11 μs."
      },
      {
        "label": "Weight the branches",
        "ar": "نضرب زمن كل فرع في نسبته: مساهمة الـHits هي 0.0095 μs، ومساهمة الـMisses هي 0.0055 μs.",
        "en": "Mean access time = 0.015 μs = 15 ns."
      },
      {
        "label": "Check the limit",
        "ar": "لو Hit Ratio بقت 100%، مفيش وصول للمستوى الأبطأ في النموذج. الزمن المتوسط يساوي زمن الكاش، مش زمن الكاش زائد الذاكرة.",
        "en": "At 100% hits, average time = cache hit time."
      }
    ],
    "check": "The result lies between the hit and total miss times and is closer to the hit time for a 95% hit ratio.",
    "source": "Stallings · Example 4.1 · p. 126",
    "sources": [
      {
        "label": "Stallings · Example 4.1 · p. 126",
        "url": "materials/arch/Arch_Ch04_Book.pdf#page=7"
      },
      {
        "label": "Final Jan 2025 · Q15",
        "url": "materials/arch/COA_Past_Papers.pdf#page=2"
      }
    ],
    "tables": [],
    "figure": "4.2"
  },
  {
    "chapter": 4,
    "id": "jan25-cache",
    "title": "January 2025 · Q42–Q44 · printed-data check",
    "titleAr": "مسألة الكاش القديمة: نوضح التعارض بدل ما نغيّر الرقم بصمت",
    "given": "The January paper prints 8096 B of main memory, a 1024 B cache and 512 equal main-memory blocks. The December paper gives 8192 B.",
    "question": "Can the January values produce integral byte-sized blocks? What answers follow if 8192 B was intended?",
    "read": "دي ورقة يناير، مش فاينل 31 ديسمبر. أول خطوة نختبر المعطيات زي ما هي مطبوعة، وبعدها نكتب الافتراض لو استخدمنا الاختيارات للاستدلال.",
    "steps": [
      {
        "label": "As printed",
        "ar": "8096 على 512 يدي 15.8125 Byte. ما ينفعش يكون فيه 512 بلوك متساويين بالحجم ده في ذاكرة معنونة بالـByte. ما نقرّبش الرقم ونكمّل كأنه صحيح.",
        "en": "No consistent equal whole-byte block size from the printed values."
      },
      {
        "label": "Conditional solution",
        "ar": "لو المقصود 8192 Byte، وهو الافتراض الموافق للاختيارات ولنسخة ديسمبر، يبقى البلوك 16 Byte، وفي الكاش 64 Line.",
        "en": "Assuming 8192 B: block size 16 B; 64 lines."
      },
      {
        "label": "Tag",
        "ar": "شكل العنوان تحت الافتراض ده: 13 bits إجمالي، 6 Line و4 Offset، فيتبقى 3 Tag. ده حل مشروط، مش تصحيح رسمي من الدكتور.",
        "en": "Direct-mapped tag: 3 bits, conditional on 8192 B."
      }
    ],
    "check": "January as printed is inconsistent; the 16 B / 64 lines / 3 bits answers require an explicit 8192-byte assumption.",
    "source": "Final · 5 Jan 2025 · Q42–Q44",
    "sources": [
      {
        "label": "Final · 5 Jan 2025 · Q42–Q44",
        "url": "materials/arch/COA_Past_Papers.pdf#page=3"
      },
      {
        "label": "Compare: Final · 31 Dec 2025 · Q4.b",
        "url": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7"
      }
    ],
    "tables": []
  },
  {
    "chapter": 5,
    "id": "build-module",
    "title": "Memory expansion · 256K×1 chips to 1M×8",
    "titleAr": "نزوّد العرض الأول وبعده نزود العمق",
    "given": "Available chips: 256K×1 bit. Required module: 1M words × 8 bits. Use binary K and M.",
    "question": "Find chips per group, number of groups, total chips and address-line allocation.",
    "read": "ارسم في ذهنك صفّين من الحساب: الـWidth بيقول كام شريحة تشتغل مع بعض لكل كلمة، والـDepth بيقول كام مجموعة نختار بينها.",
    "steps": [
      {
        "label": "Width",
        "ar": "الشريحة الواحدة تطلع Bit واحدة. عشان نطلع 8 Bits من نفس العنوان هنشغّل ثماني شرائح بالتوازي. الناتج مجموعة 256K×8.",
        "en": "8 chips per word-wide group."
      },
      {
        "label": "Depth",
        "ar": "المطلوب مليون مكان ثنائي مقابل 256K في المجموعة. نحتاج أربع مجموعات؛ كل واحدة منها ثماني شرائح.",
        "en": "4 groups; 32 chips in total."
      },
      {
        "label": "Address split",
        "ar": "جوه المجموعة 18 Address Bits تختار الـ256K مكان. أعلى بتّين يحددوا أنهي واحدة من الأربع مجموعات هي اللي Enabled.",
        "en": "20 logical word-address bits: 2 group-select + 18 within-group. The word remains 8 bits wide."
      }
    ],
    "check": "The data width is 8 bits, not 32. Thirty-two counts chips, not data lines.",
    "source": "Chapter 5 · Figures 5.5 and 5.6",
    "sources": [
      {
        "label": "Chapter 5 · Figures 5.5 and 5.6",
        "url": "materials/arch/Arch_Ch05_Book.pdf#page=9"
      },
      {
        "label": "Lecture · 1-MByte organization",
        "url": "materials/arch/Arch_Ch05_Slides.pdf#page=15"
      }
    ],
    "tables": [],
    "figure": "5.6"
  },
  {
    "chapter": 7,
    "id": "dma-crossings",
    "title": "DMA · Count the system-bus transfers",
    "titleAr": "نعدّي على نفس الباص كام مرة؟",
    "given": "Use the three arrangements in Figure 7.14. Apply them to an illustrative four-word input block, ignoring requests, grants and setup traffic.",
    "question": "Compare system-bus payload transfers for separate and integrated DMA/I/O.",
    "read": "مثال تطبيقي على رسمة الكتاب، مش مسألة رقمية منسوبة للشيت. قبل العد سمّي الباص اللي السؤال بيحسبه.",
    "steps": [
      {
        "label": "Separate modules",
        "ar": "لو الـWord تعبر System Bus من I/O للـDMA وبعدين من DMA للـMemory على نفس الباص، يبقى نقلتين لكل Word.",
        "en": "4 words require 8 system-bus payload transfers."
      },
      {
        "label": "Integrated DMA or separate I/O bus",
        "ar": "لو المرحلة الأولى جوّه الوحدة أو فوق I/O Bus تانية، مش هتتحسب على الـSystem Bus. الكلمة تعبر الباص المطلوب مرة واحدة.",
        "en": "4 words require 4 system-bus payload transfers in these textbook configurations."
      },
      {
        "label": "Interpret",
        "ar": "ماتساويش الناتج بعدد Interrupts أو Clock Cycles. الـCPU ممكن يستنى الباص لكن مش بينفّذ عملية نسخ لكل Word.",
        "en": "Bus crossings, elapsed clock cycles and CPU interrupts are different counts."
      }
    ],
    "check": "Count only data crossings of the named system bus. The arrangements need not have identical elapsed time per transfer.",
    "source": "Stallings · §7.5 · Figure 7.14",
    "sources": [
      {
        "label": "Stallings · §7.5 · Figure 7.14",
        "url": "materials/arch/Arch_Ch07_Book.pdf#page=24"
      }
    ],
    "tables": [],
    "figure": "7.14"
  },
  {
    "chapter": 14,
    "id": "nine-pipeline",
    "title": "Pipeline timing · Figure 14.10 and old final",
    "titleAr": "نقرا آخر خانة من خط الزمن ونراجعها بالقانون",
    "given": "Nine instructions, six equal stages, one issue per cycle, no stalls. Let one stage time be T.",
    "question": "Find completion time and speedup against equal nonoverlapped execution, and interpret an ideal two-stage claim.",
    "read": "افصل زمن أول نتيجة عن وتيرة خروج النتايج اللي بعدها. المراحل بتتداخل بين أوامر مختلفة، مش بتختفي من عمر الأمر الواحد.",
    "steps": [
      {
        "label": "First completion",
        "ar": "أول أمر محتاج ست دورات. بعده لسه ثماني نتايج، واحدة كل دورة.",
        "en": "Pipelined time: 14T."
      },
      {
        "label": "Baseline",
        "ar": "من غير تداخل، التسعة أوامر كل واحد محتاج ستة أزمنة مراحل.",
        "en": "Nonpipelined time: 54T; speedup = 54/14 ≈ 3.86×."
      },
      {
        "label": "General form",
        "ar": "لنفس الفروض زمن الـPipeline يساوي زمن مرحلة مضروب في عدد الأوامر مضاف له عدد المراحل ناقص واحد. مع مرحلتين التسريع يقترب من اتنين لبرنامج طويل؛ مش لازم يساويه لبرنامج محدود.",
        "en": "For k equal stages and n instructions: pipelined time (k+n−1)T. Ideal two-stage finite speedup: 2n/(n+1)."
      }
    ],
    "check": "The ninth instruction completes at cycle 14. The theoretical bound is not automatically achieved by a finite program.",
    "source": "Chapter 14 · Figure 14.10 · p. 502",
    "sources": [
      {
        "label": "Chapter 14 · Figure 14.10 · p. 502",
        "url": "materials/arch/Arch_Ch14_Book.pdf#page=15"
      },
      {
        "label": "Final 2022 · Q38",
        "url": "materials/arch/COA_Past_Papers.pdf#page=21"
      },
      {
        "label": "Final 2022 · Q57",
        "url": "materials/arch/COA_Past_Papers.pdf#page=22"
      }
    ],
    "tables": [],
    "figure": "14.10"
  },
  {
    "chapter": 20,
    "id": "indirect-interrupt-trace",
    "title": "Micro-operation trace · indirect vs. interrupt",
    "titleAr": "نفس الـRegisters لكن الغرض والاتجاه مختلفين",
    "given": "Use the textbook datapath, Table 20.1. Begin indirect after instruction fetch; compare with the interrupt-entry subcycle.",
    "question": "Trace each subcycle and identify what the memory access transfers.",
    "read": "قبل أول سهم اكتب الهدف: في الـIndirect بندوّر على عنوان. في Interrupt Entry بنحفظ عنوان رجوع.",
    "steps": [
      {
        "label": "Indirect · t1–t3",
        "ar": "خد حقل العنوان من IR للـMAR، اطلب قراية، ثم انقل العنوان اللي رجع في MBR لحقل العنوان في IR. الـOpcode نفسه مش بنستبدله.",
        "en": "MAR ← IR(address); MBR ← M[MAR]; IR(address) ← MBR(address). Then execute."
      },
      {
        "label": "Interrupt · preserve the return address",
        "ar": "انسخ PC للـMBR. حضّر MAR بعنوان مكان الحفظ، وPC بعنوان بداية الـHandler. بعدها اكتب محتوى MBR في مكان الحفظ.",
        "en": "MBR ← PC; prepare MAR and handler PC; M[MAR] ← MBR. Next fetch begins in the handler."
      },
      {
        "label": "Named lines",
        "ar": "في الجدول، أول Indirect يستخدم C8 مش C2 لأن المصدر IR مش PC. قراءة الذاكرة فيها CR، بينما كتابة عنوان الرجوع فيها CW.",
        "en": "Use the named lines only for this datapath: indirect read uses C5 and CR; interrupt save uses C12 and CW."
      }
    ],
    "check": "The first subcycle reads an address for the current operation; the second writes a return address before servicing an event.",
    "source": "Book · Table 20.1 · p. 719",
    "sources": [
      {
        "label": "Book · Table 20.1 · p. 719",
        "url": "materials/arch/Arch_Ch20_Book.pdf#page=13"
      },
      {
        "label": "Sheet 14.4 · data flow",
        "url": "materials/arch/COA_Dr_Question_Sheets.pdf#page=4"
      },
      {
        "label": "Midterm 2026 · Q12",
        "url": "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=3"
      }
    ],
    "tables": [],
    "figure": "20.5"
  },
  {
    "chapter": 4,
    "id": "cache-new-penalty",
    "title": "Hit time versus extra miss penalty",
    "titleAr": "نفس الفكرة لو السؤال غيّر تعريف زمن الـMiss",
    "given": "Practice: a hit takes 10 ns. On a miss a further 90 ns is required. The hit ratio is 80%.",
    "question": "Find average access time and distinguish total miss time from extra miss penalty.",
    "read": "ده تدريب من إعدادنا على مقرر 4.1، مش رقم من الورقة. اكتب كلمة total أو extra جنب كل زمن قبل ما تعوّض.",
    "steps": [
      {
        "label": "Hit or miss",
        "ar": "في الـHit ندفع 10 ns بس. الـ90 ns في السؤال إضافية، يبقى إجمالي فرع الـMiss هو 100 ns.",
        "en": "Hit = 10 ns; total miss time = 100 ns."
      },
      {
        "label": "Weighted mean",
        "ar": "احسب 80% من زمن الـHit و20% من زمن الـMiss الكلي.",
        "en": "Average access time = 28 ns."
      },
      {
        "label": "Check the wording",
        "ar": "ينفع تبدأ بـ10 ns لكل طلب وتضيف 20% من 90 ns. ما تضيفش 100 ns كعقوبة إضافية وإلا تحسب وقت البحث مرتين.",
        "en": "Equivalent formulation: hit time plus miss rate times the additional miss penalty."
      }
    ],
    "check": "28 ns. If a question gives total miss time, do not add the hit time to that total again.",
    "source": "Studio · تطبيق إضافي على §4.1",
    "sources": [
      {
        "label": "Studio · تطبيق إضافي على §4.1",
        "url": "study/arch/studio.html?lecture=3&view=audit&insight=insight-cache-time"
      },
      {
        "label": "Book · Figure 4.2",
        "url": "materials/arch/Arch_Ch04_Book.pdf#page=7"
      }
    ],
    "tables": []
  },
  {
    "chapter": 14,
    "id": "pipeline-stage-clock",
    "title": "Unequal pipeline stages · latency and throughput",
    "titleAr": "أبطأ مرحلة والـLatch بيغيّروا الحساب",
    "given": "Practice: three stages have logic delays of 2, 3 and 5 ns. Latch overhead is 1 ns per cycle. Assume ideal issue after fill.",
    "question": "Find the synchronous clock period, the latency of the first result, and the steady-state result interval.",
    "read": "قبل الحساب حدد هل السؤال عن زمن أمر واحد، ولا الوقت بين ناتجين متتاليين. المراحل المتزامنة لازم تستنى أبطأ مرحلة.",
    "steps": [
      {
        "label": "Clock period",
        "ar": "أكبر زمن من التلاتة هو 5 ns. ضيف زمن الفصل بين المراحل مرة لفترة الـClock.",
        "en": "Clock period = 6 ns."
      },
      {
        "label": "Latency",
        "ar": "الأمر محتاج يعدّي ثلاث مراحل، يعني ثلاث دورات كاملة.",
        "en": "First-result latency = 18 ns."
      },
      {
        "label": "Steady throughput",
        "ar": "بعد الملء ومع عدم وجود Stalls، كل دورة ممكن تنتهي Instruction.",
        "en": "Completion interval = 6 ns; ideal throughput is one result per 6 ns."
      }
    ],
    "check": "18 ns is a traversal latency; 6 ns is the interval between results after fill.",
    "source": "Studio · تدريب مبني على p. 505",
    "sources": [
      {
        "label": "Studio · تدريب مبني على p. 505",
        "url": "study/arch/studio.html?lecture=6&view=audit&insight=insight-pipeline-clock"
      },
      {
        "label": "Book · Pipeline performance",
        "url": "materials/arch/Arch_Ch14_Book.pdf#page=18"
      }
    ],
    "tables": []
  },
  {
    "id": "external-cache-a",
    "chapter": 4,
    "title": "Worksheet problem A · cache address fields",
    "titleAr": "بنك طارق نجم · ورقة A: من نص السؤال لحقول العنوان",
    "source": "Tarek Negm · public cache worksheet",
    "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
    "sources": [
      {
        "label": "Worksheet problem A · cache address fields",
        "url": "https://computer-architecture-tareknegm.vercel.app/"
      }
    ],
    "given": "Main memory is 16 MB and byte-addressable. The cache is 64 KB with a block (line) size of 16 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 1A2B3C (hex).",
    "question": "Read the published worksheet prompts and solve for each mapping.",
    "read": "نبدأ من الكلمتين byte-addressable وbinary units: كل عنوان لبايت واحد، وK وM قوى للاتنين. استخرج عدد الخطوط مرة واحدة قبل فصل الحالات.",
    "steps": [],
    "tables": [
      {
        "title": "Final fields · hex values",
        "headers": [
          "Mapping",
          "Bits T/I/O",
          "Tag",
          "Index",
          "Offset"
        ],
        "rows": [
          [
            "Direct",
            "8/12/4",
            "1A",
            "2B3",
            "C"
          ],
          [
            "Fully associative",
            "20/0/4",
            "1A2B3",
            "—",
            "C"
          ],
          [
            "Four-way",
            "10/10/4",
            "68",
            "2B3",
            "C"
          ],
          [
            "Two-way",
            "9/11/4",
            "34",
            "2B3",
            "C"
          ]
        ]
      }
    ],
    "check": "24 address bits; 4 offset bits; 4,096 lines. In every mapping the byte offset is CH."
  },
  {
    "id": "external-cache-b",
    "chapter": 4,
    "title": "Worksheet problem B · cache address fields",
    "titleAr": "بنك طارق نجم · ورقة B: من نص السؤال لحقول العنوان",
    "source": "Tarek Negm · public cache worksheet",
    "sourceUrl": "https://computer-architecture-tareknegm.vercel.app/",
    "sources": [
      {
        "label": "Worksheet problem B · cache address fields",
        "url": "https://computer-architecture-tareknegm.vercel.app/"
      }
    ],
    "given": "Main memory is 16 MB and byte-addressable. The cache is 128 KB with a block (line) size of 32 bytes. Use binary units. The word field is the byte offset inside a block. Address to decode: 5D7A96 (hex).",
    "question": "Read the published worksheet prompts and solve for each mapping.",
    "read": "نبدأ من الكلمتين byte-addressable وbinary units: كل عنوان لبايت واحد، وK وM قوى للاتنين. استخرج عدد الخطوط مرة واحدة قبل فصل الحالات.",
    "steps": [],
    "tables": [
      {
        "title": "Final fields · hex values",
        "headers": [
          "Mapping",
          "Bits T/I/O",
          "Tag",
          "Index",
          "Offset"
        ],
        "rows": [
          [
            "Direct",
            "7/12/5",
            "2E",
            "BD4",
            "16"
          ],
          [
            "Fully associative",
            "19/0/5",
            "2EBD4",
            "—",
            "16"
          ],
          [
            "Four-way",
            "9/10/5",
            "BA",
            "3D4",
            "16"
          ],
          [
            "Two-way",
            "8/11/5",
            "5D",
            "3D4",
            "16"
          ]
        ]
      }
    ],
    "check": "24 address bits; 5 offset bits; 4,096 lines. In every mapping the byte offset is 16H."
  }
];
  const sources = {
  "lecture-trace": [
    [
      "Lecture · Figures 3.4–3.5",
      "materials/arch/Arch_Ch03_Slides.pdf#page=12"
    ]
  ],
  "sheet-38": [
    [
      "Dr. Nabil · Sheet Q3.8",
      "materials/arch/COA_Dr_Question_Sheets.pdf#page=2"
    ]
  ],
  "lecture-timeline": [
    [
      "Lecture · Figure 3.14",
      "materials/arch/Arch_Ch03_Slides.pdf#page=21"
    ]
  ],
  "sheet-39": [
    [
      "Dr. Nabil · Sheet Q3.9",
      "materials/arch/COA_Dr_Question_Sheets.pdf#page=3"
    ],
    [
      "Past paper · Q3(b) · السنة مش ظاهرة",
      "study/arch/quiz.html?chapter=3&set=archive&q=c3-past-time"
    ]
  ],
  "final-trace": [
    [
      "Final · 31 Dec 2025 · Q3.a",
      "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7"
    ]
  ],
  "cache-tiny": [
    [
      "Lecture · slide 15",
      "materials/arch/Arch_Ch04_Slides.pdf#page=15"
    ]
  ],
  "cache-ways": [
    [
      "Lecture · slides 17–20",
      "materials/arch/Arch_Ch04_Slides.pdf#page=17"
    ]
  ],
  "cache-i7": [
    [
      "Lecture · slide 21",
      "materials/arch/Arch_Ch04_Slides.pdf#page=21"
    ]
  ],
  "cache-64k": [
    [
      "Lecture · slide 21, second example",
      "materials/arch/Arch_Ch04_Slides.pdf#page=21"
    ]
  ],
  "cache-final": [
    [
      "Final · 31 Dec 2025 · Q4.b",
      "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=7"
    ]
  ],
  "chip-worked": [
    [
      "Figure 5.3 · الشريحة المطلوبة في سؤال 5.8",
      "materials/arch/Arch_Ch05_Slides.pdf#page=12"
    ],
    [
      "Dr. Nabil · Sheet Q5.8 (pin functions)",
      "materials/arch/COA_Dr_Question_Sheets.pdf#page=4"
    ]
  ],
  "sheet-147": [
    [
      "Dr. Nabil · Sheet Q14.7",
      "materials/arch/COA_Dr_Question_Sheets.pdf#page=5"
    ],
    [
      "Midterm · Nov 2026 · Q11",
      "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=2"
    ]
  ],
  "cu-fetch-example": [
    [
      "Book · Table 20.1",
      "materials/arch/Arch_Ch20_Book.pdf#page=13"
    ],
    [
      "Midterm · Q12 (fetch and interrupt)",
      "materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=3"
    ]
  ],
  "cu-isz": [
    [
      "Book · p. 713 · ISZ",
      "materials/arch/Arch_Ch20_Book.pdf#page=7"
    ]
  ],
  "cu-bsa": [
    [
      "Book · p. 713 · BSA",
      "materials/arch/Arch_Ch20_Book.pdf#page=7"
    ]
  ]
};
  const chapters = [3,4,5,7,10,14,20];
  // These are course-lecture IDs, not positions inside the shorter problems tab.
  const lectureId = {3:2, 4:3, 5:4, 7:5, 10:8, 14:6, 20:7};
  const names = {"1": "Basic Concepts and Computer Evolution", "3": "Computer Function and Interconnection", "4": "Cache Memory", "5": "Internal Memory", "7": "Input/Output", "14": "Processor Structure and Function", "20": "Control Unit Operation", "10": "Computer Arithmetic"};
  const families = {
  "3": [
    [
      "Instruction trace",
      "تتبّع الأوامر",
      [
        "lecture-trace",
        "sheet-38",
        "final-trace"
      ]
    ],
    [
      "Interrupt timing",
      "توقيت الـInterrupts",
      [
        "lecture-timeline",
        "sheet-39"
      ]
    ],
    [
      "Bits and buses",
      "عدد الـBits وعرض الـBus",
      [
        "address-bits",
        "opcode-count",
        "bus-units"
      ]
    ]
  ],
  "4": [
    [
      "Direct mapping",
      "أساسيات الـMapping",
      [
        "cache-tiny",
        "cache-final",
        "jan25-cache"
      ]
    ],
    [
      "Compare mappings",
      "نفس الـCache بكذا طريقة",
      [
        "cache-ways",
        "cache-address-example",
        "cache-i7",
        "cache-64k",
        "external-cache-a",
        "external-cache-b"
      ]
    ],
    [
      "Access time",
      "متوسط وقت الوصول",
      [
        "cache-average",
        "cache-new-penalty"
      ]
    ]
  ],
  "5": [
    [
      "Memory organization",
      "الـChips وتوسيع الـMemory",
      [
        "chip-worked",
        "build-module"
      ]
    ]
  ],
  "7": [
    [
      "DMA transfers",
      "النقل بالـDMA",
      [
        "dma-crossings"
      ]
    ]
  ],
  "14": [
    [
      "Pipeline speedup",
      "حساب الـSpeedup",
      [
        "sheet-147",
        "nine-pipeline"
      ]
    ],
    [
      "Stage timing",
      "زمن الـClock",
      [
        "pipeline-stage-clock"
      ]
    ]
  ],
  "20": [
    [
      "Instruction subcycles",
      "خطوات كل دورة",
      [
        "cu-fetch-example",
        "indirect-interrupt-trace"
      ]
    ],
    [
      "Execute examples",
      "تنفيذ أمر كامل",
      [
        "cu-isz",
        "cu-bsa"
      ]
    ]
  ],
  "10": [
    [
      "Representation",
      "من الرقم للـBits، والعكس",
      [
        "fp-doctor-95",
        "fp-bias20",
        "fp-encode-7125",
        "fp-decode-finals",
        "fp-263",
        "fp-bounds"
      ]
    ],
    [
      "Addition and subtraction",
      "الجمع والطرح",
      [
        "fp-align"
      ]
    ]
  ]
};
  const teaching = {
  "lecture-trace": {
    "title": "مثال المحاضرة: LOAD وبعدها ADD وبعدها STORE",
    "ask": "اكتب قيمة PC وIR وAC والـMemory بعد كل Fetch وبعد كل Execute.",
    "givens": [
      [
        "Start (hex)",
        "PC = 300; AC = not given"
      ],
      [
        "Opcode table",
        "1 = LOAD   ·   5 = ADD   ·   2 = STORE"
      ],
      [
        "Instruction",
        "16 bits: opcode 4 | address 12"
      ]
    ],
    "first": "كل أمر عليه خطوتين. في الـ**Fetch**: هات الأمر من عنوان الـPC وحطه في الـIR، وزوّد 1 على الـPC.\nوفي الـ**Execute**: أول رقم في الأمر هو العملية، والتلات أرقام اللي بعده هم العنوان. وكل الأرقام Hex.",
    "answer": "After cycle 3: PC = 303H, IR = 2941H, AC = 0005H and M[941H] = 0005H.\nThe instruction words and M[940H] are unchanged.",
    "shared": [],
    "parts": [
      {
        "label": "الأمر الأول: LOAD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "الـPC فيه 300، فهات اللي في المكان 300 وحطه في الـIR. والـPC يزيد 1.",
            "line": "IR = 1940; PC = 301; AC = not given."
          },
          {
            "title": "Execute: حمّل القيمة",
            "why": "أول رقم 1 يعني LOAD، والباقي 940 هو العنوان. هات اللي جوّاه وحطه في الـAC.",
            "line": "AC ← M[940] = 0003. No memory write."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الأمر التاني: ADD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "هات الأمر من المكان اللي الـPC بيشاور عليه وحطه في الـIR. والـPC يزيد 1.",
            "line": "IR = 5941; PC = 302; AC = 0003."
          },
          {
            "title": "Execute: اجمع",
            "why": "أول رقم 5 يعني ADD، والعنوان 941. اجمع اللي جوّاه على الـAC. والـMemory لسه زي ما هي.",
            "line": "AC ← 0003H + 0002H = 0005H. M[941] is still 0002H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الأمر التالت: STORE",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "هات الأمر وحطه في الـIR، والـPC يزيد 1. لسه مفيش كتابة في الـMemory.",
            "line": "IR = 2941; PC = 303; AC = 0005."
          },
          {
            "title": "Execute: اكتب الناتج",
            "why": "أول رقم 2 يعني STORE، والعنوان 941. اكتب الـAC هناك، والـAC نفسه مش بيتغيّر.",
            "line": "M[941] ← 0005H; AC remains 0005H."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "kind": "sequence",
    "resultLabel": "جدول الإجابة · الحالة بعد كل مرحلة بالـHex"
  },
  "sheet-38": {
    "title": "مسألة الدكتور 3.8: القيم بعد كل Fetch وكل Execute",
    "ask": "اكتب قيمة PC وIR وAC والـMemory بعد كل Fetch وبعد كل Execute.",
    "givens": [
      [
        "Start (hex)",
        "PC = 215; AC = 0000"
      ],
      [
        "Opcode table",
        "3 = LOAD   ·   7 = ADD   ·   4 = STORE"
      ],
      [
        "Instruction",
        "16 bits: opcode 4 | address 12"
      ]
    ],
    "first": "كل أمر عليه خطوتين. في الـ**Fetch**: هات الأمر من عنوان الـPC وحطه في الـIR، وزوّد 1 على الـPC.\nوفي الـ**Execute**: أول رقم في الأمر هو العملية، والتلات أرقام اللي بعده هم العنوان. وكل الأرقام Hex.\nوالأكواد خدها من جدول السؤال، لأنها مختلفة عن أكواد مثال المحاضرة.",
    "answer": "After cycle 3: PC = 218H, IR = 4401H, AC = 101AH and M[401H] = 101AH.\nThe instruction words and M[400H] are unchanged.",
    "shared": [],
    "parts": [
      {
        "label": "الأمر الأول: LOAD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "الـPC فيه 215، فهات اللي في المكان 215 وحطه في الـIR. والـPC يزيد 1.",
            "line": "IR = 3400; PC = 216; AC = 0000."
          },
          {
            "title": "Execute: حمّل القيمة",
            "why": "أول رقم 3 يعني LOAD، والباقي 400 هو العنوان. هات اللي جوّاه وحطه في الـAC.",
            "line": "AC ← M[400] = 0012. No memory write."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الأمر التاني: ADD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "هات الأمر من المكان اللي الـPC بيشاور عليه وحطه في الـIR. والـPC يزيد 1.",
            "line": "IR = 7401; PC = 217; AC = 0012."
          },
          {
            "title": "Execute: اجمع",
            "why": "أول رقم 7 يعني ADD، والعنوان 401. اجمع اللي جوّاه على الـAC. والـMemory لسه زي ما هي. وفي أول خانة: 2 و8 يبقوا 10، يعني A بالـHex.",
            "line": "AC ← 0012H + 1008H = 101AH. M[401] is still 1008H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الأمر التالت: STORE",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر",
            "why": "هات الأمر وحطه في الـIR، والـPC يزيد 1. لسه مفيش كتابة في الـMemory.",
            "line": "IR = 4401; PC = 218; AC = 101A."
          },
          {
            "title": "Execute: اكتب الناتج",
            "why": "أول رقم 4 يعني STORE، والعنوان 401. اكتب الـAC هناك، والـAC نفسه مش بيتغيّر.",
            "line": "M[401] ← 101AH; AC remains 101AH."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "kind": "sequence",
    "resultLabel": "جدول الإجابة · الحالة بعد كل مرحلة بالـHex"
  },
  "final-trace": {
    "title": "فاينل ديسمبر: أربع أوامر، والقيم النهائية",
    "ask": "تتبّع أول أمرين خطوة خطوة. وبعدها اكتب القيم النهائية في PC وIR وMAR وAC والمكان 803.",
    "givens": [
      [
        "Start",
        "PC = 500H"
      ],
      [
        "Opcodes",
        "2 = LOAD · 3 = ADD · 1 = STORE"
      ],
      [
        "Unit",
        "All addresses and values: hex"
      ]
    ],
    "first": "نفس الطريقة: Fetch وبعدها Execute لكل أمر. والـMAR بياخد عنوان الأمر في الـFetch، وعنوان القيمة في الـExecute.\nوكلمة **final values** ممكن يقصد بيها بعد أمرين أو بعد الأربعة. اكتب الاتنين ووضّح كل واحدة.",
    "answer": "After two instructions: PC = 502, IR = 3801, MAR = 801, AC = 0007, M[803] = 0001.\nAfter all four: PC = 504, IR = 1803, MAR = 803, AC = 000C, M[803] = 000C.\nAll values are hexadecimal.",
    "shared": [],
    "parts": [
      {
        "label": "أول أمرين",
        "rule": "ده المطلوب الأول. ولسه موصلناش لأمر STORE.",
        "steps": [
          {
            "title": "Fetch: الأمر الأول",
            "why": "الـPC فيه 500، فالـMAR ياخد 500، والأمر 2800 يروح للـIR. والـPC بقى 501.",
            "line": "MAR ← 500; IR ← M[500] = 2800; PC ← 501."
          },
          {
            "title": "Execute: LOAD",
            "why": "أول رقم 2 يعني LOAD، والعنوان 800. هات اللي جوّاه وحطه في الـAC.",
            "line": "MAR ← 800; AC ← M[800] = 0004. IR remains 2800."
          },
          {
            "title": "Fetch: الأمر التاني",
            "why": "الـMAR ياخد 501، والأمر 3801 يروح للـIR. والـPC بقى 502.",
            "line": "MAR ← 501; IR ← M[501] = 3801; PC ← 502; AC = 0004."
          },
          {
            "title": "Execute: ADD",
            "why": "أول رقم 3 يعني ADD، والعنوان 801. اجمع اللي جوّاه على الـAC.",
            "line": "MAR ← 801; AC ← 0004H + 0003H = 0007H; M[803] = 0001H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "باقي البرنامج",
        "rule": "لو يقصد بعد الأربع أوامر، كمّل من هنا.",
        "steps": [
          {
            "title": "Fetch: الأمر التالت",
            "why": "الـMAR ياخد 502، والأمر 3802 يروح للـIR. والـPC بقى 503.",
            "line": "MAR ← 502; IR ← 3802; PC ← 503."
          },
          {
            "title": "Execute: ADD",
            "why": "العنوان 802 وجوّاه 5. اجمع 7 و5 يبقوا 12، يعني C بالـHex.",
            "line": "MAR ← 802; AC ← 0007H + 0005H = 000CH."
          },
          {
            "title": "Fetch: الأمر الرابع",
            "why": "الـMAR ياخد 503، والأمر 1803 يروح للـIR. والـPC بقى 504.",
            "line": "MAR ← 503; IR ← 1803; PC ← 504."
          },
          {
            "title": "Execute: STORE",
            "why": "أول رقم 1 يعني STORE، والعنوان 803. اكتب الـAC هناك.",
            "line": "MAR ← 803; M[803] ← AC = 000CH. IR = 1803; PC = 504."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "inputs": {
      "title": "Initial memory · hex",
      "headers": [
        "Address",
        "500",
        "501",
        "502",
        "503",
        "800",
        "801",
        "802",
        "803"
      ],
      "rows": [
        [
          "Contents",
          "2800",
          "3801",
          "3802",
          "1803",
          "0004",
          "0003",
          "0005",
          "0001"
        ]
      ]
    }
  },
  "lecture-timeline": {
    "title": "مثال المحاضرة: تلات Interrupts بأولويات مختلفة",
    "ask": "مين شغّال في كل فترة؟ وإمتى البرنامج الأصلي يرجع يكمّل؟",
    "givens": [
      [
        "Printer",
        "arrival 10 · priority 2"
      ],
      [
        "Communications",
        "arrival 15 · priority 5"
      ],
      [
        "Disk",
        "arrival 20 · priority 4"
      ],
      [
        "Service",
        "10 units per ISR"
      ]
    ],
    "first": "الرقم الأكبر أولويته أعلى. لما ييجي طلب جديد قارنه باللي شغّال دلوقتي: أعلى منه يقطعه، وأقل منه يستنى.\nواللي اتقطع بيرجع يكمّل الباقي بس، مش بيبدأ من الأول.",
    "answer": "Printer: 10–15 and 35–40.\nCommunications: 15–25.\nDisk: 25–35.\nThe user program resumes at t = 40; its finish time is not given.",
    "shared": [],
    "parts": [
      {
        "label": "الترتيب",
        "rule": "",
        "steps": [
          {
            "title": "من 0 لحد 15",
            "why": "البرنامج اشتغل لحد 10. وجه طلب الـPrinter، فاشتغل 5 من الـ10 بتوعه.",
            "line": "0–10 User; 10–15 Printer. Printer has 5 units left."
          },
          {
            "title": "من 15 لحد 25",
            "why": "Communications أولويته 5، أعلى من الـPrinter، فقطعه وخد الـ10 كلهم. والـDisk جه عند 20 وأولويته أقل، فاستنى.",
            "line": "15–25 Communications. Disk arrives at 20 and waits."
          },
          {
            "title": "من 25 لحد 40",
            "why": "الـDisk أعلى من الـPrinter فياخد دوره الأول. وبعده الـPrinter يكمّل الـ5 الباقيين.",
            "line": "25–35 Disk; 35–40 Printer; User resumes at 40."
          }
        ],
        "finish": "",
        "timeline": "lecture"
      }
    ]
  },
  "sheet-39": {
    "title": "مسألة الدكتور 3.9: أولويات مختلفة، وبعدها متساوية",
    "ask": "اكتب بداية ونهاية كل ISR، ووقت انتهاء الـUser Program. وبعدها حلها تاني والأولويات متساوية.",
    "givens": [
      [
        "User",
        "starts at 0 · needs 20 CPU units"
      ],
      [
        "Printer",
        "arrival 6 · priority 1"
      ],
      [
        "Communications",
        "arrival 9 · priority 6"
      ],
      [
        "Disk",
        "arrival 18 · priority 3"
      ],
      [
        "Each ISR",
        "10 CPU units"
      ]
    ],
    "first": "ارسم خط الزمن وامشي عليه من 0. عند كل طلب جديد اسأل: أعلى من اللي شغّال؟ لو أيوه يقطعه، ولو لأ يستنى.\nوكل ما حد يتقطع، اكتب جنبه فاضله كام، عشان بيكمّل الباقي بس.",
    "answer": "Different priorities (start–end): Printer 6–36, Communications 9–19, Disk 19–29.\nEqual priorities (start–end): Printer 6–16, Communications 16–26, Disk 26–36.\nThe user program needs 20 time units and finishes at t = 50 in both cases.",
    "shared": [],
    "parts": [
      {
        "label": "أولويات مختلفة (Nested)",
        "rule": "الأعلى يقطع الأقل، واللي اتقطع يكمّل الباقي.",
        "steps": [
          {
            "title": "من 0 لحد 9",
            "why": "الـUser اشتغل 6 وفاضله 14. والـPrinter بدأ عند 6 واشتغل 3 بس، ففاضله 7.",
            "line": "User 0–6 → Printer 6–9."
          },
          {
            "title": "من 9 لحد 19",
            "why": "Communications أولويته 6، أعلى واحد، فقطع الـPrinter وخد الـ10 كلهم. والـDisk جه عند 18 واستنى.",
            "line": "Communications 9–19. Disk is pending at 18."
          },
          {
            "title": "من 19 لحد 36",
            "why": "مستنّيين اتنين: الـDisk بأولوية 3 والـPrinter بأولوية 1. الـDisk ياخد 10، وبعده الـPrinter يكمّل الـ7.",
            "line": "Disk 19–29 → Printer 29–36."
          },
          {
            "title": "من 36 لحد الآخر",
            "why": "مفيش طلبات تانية، فالـUser يكمّل الـ14 الباقيين.",
            "line": "User 36–50."
          }
        ],
        "finish": "",
        "timeline": "nested"
      },
      {
        "label": "أولويات متساوية",
        "rule": "محدش بيقطع حد. اللي جه الأول يخلص الأول.",
        "steps": [
          {
            "title": "من 0 لحد 16",
            "why": "الـPrinter بدأ عند 6 وكمّل الـ10 كلهم. وCommunications جه عند 9 واستنى.",
            "line": "User 0–6 → Printer 6–16."
          },
          {
            "title": "من 16 لحد 36",
            "why": "Communications وصل قبل الـDisk، فياخد 10. وبعده الـDisk ياخد 10.",
            "line": "Communications 16–26 → Disk 26–36."
          },
          {
            "title": "من 36 لحد الآخر",
            "why": "الـUser يكمّل الـ14 الباقيين.",
            "line": "User 36–50."
          }
        ],
        "finish": "",
        "timeline": "equal"
      }
    ]
  },
  "address-bits": {
    "title": "من حجم الـMemory لعدد خطوط العنوان",
    "ask": "حجم الـMemory معروف، كام Address Bit تكفيه؟ ولو عندك عدد الخطوط، كام مكان؟",
    "givens": [
      [
        "Byte-addressed examples",
        "256 B · 4 KiB · 64 KiB"
      ],
      [
        "Reverse example",
        "4 address lines"
      ]
    ],
    "first": "دوّر على 2 أس كام يساوي عدد الأماكن. الأس ده هو عدد الـBits.\nوكل Byte ليها عنوان، إلا لو السؤال قال غير كده.",
    "answer": "256 bytes → 8 address bits.\n4 KiB → 12 address bits.\n64 KiB → 16 address bits.\n4 address lines → 16 locations.",
    "shared": [],
    "parts": [
      {
        "label": "من الحجم لعدد الـBits",
        "rule": "حوّل الحجم لـBytes، واكتبه 2 أس كام.",
        "steps": [
          {
            "title": "حجم `256 bytes`",
            "why": "256 مكان، و256 هي 2 أس 8، يبقى 8 bits.",
            "tex": "256=2^{8}"
          },
          {
            "title": "حجم `4 KB` و`64 KB`",
            "why": "الـK هنا 1024. اضرب الأول، وبعدها اكتب الناتج 2 أس كام.",
            "tex": "4\\times1024=2^{12};\\quad64\\times1024=2^{16}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "من عدد الخطوط لعدد الأماكن",
        "rule": "العكس: 2 أس عدد الخطوط.",
        "steps": [
          {
            "title": "4 خطوط",
            "why": "2 أس 4 بـ16، يعني عناوين من 0 لحد 15.",
            "tex": "N=2^{4}=16"
          },
          {
            "title": "لو عايز الحجم بالـBytes",
            "why": "اضرب عدد الأماكن في حجم المكان الواحد.",
            "line": "Locations × bytes per location = byte capacity."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "opcode-count": {
    "title": "الـOpcode فيه كام Bit، يبقى كام أمر؟",
    "ask": "احسب أكبر عدد أوامر من عرض الـOpcode، وعدد الأماكن من عرض العنوان.",
    "givens": [
      [
        "Opcode fields",
        "3 bits or 4 bits"
      ],
      [
        "Machine address field",
        "12 bits · 16-bit words"
      ]
    ],
    "first": "القانون واحد: 2 أس عدد الـBits. والفرق في المعنى: الـOpcode بيعدّ أوامر، والـAddress بيعدّ أماكن.",
    "answer": "3-bit opcode: up to 8 instructions.\n4-bit opcode: up to 16 instructions.\n12-bit address: up to 4096 words = 8 KiB (2 bytes per word).",
    "shared": [],
    "parts": [
      {
        "label": "حقل الـOpcode",
        "rule": "الناتج عدد أوامر.",
        "steps": [
          {
            "title": "عدد الأوامر",
            "why": "3 bits يبقى 8 أوامر، و4 bits يبقى 16. ده أقصى عدد، مش لازم كلهم مستخدمين.",
            "tex": "2^{3}=8;\\quad 2^{4}=16"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "حقل الـAddress",
        "rule": "الناتج عدد أماكن.",
        "steps": [
          {
            "title": "عدد الأماكن",
            "why": "العنوان في مثال المحاضرة 12 bits، وكل مكان فيه Word.",
            "tex": "2^{12}=4096\\ \\mathrm{words}"
          },
          {
            "title": "الحجم بالـBytes",
            "why": "الـWord هنا 16 bits، يعني 2 bytes. اضرب في 2.",
            "tex": "4096\\times2=8192\\ \\mathrm{bytes}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "bus-units": {
    "title": "عرض الـData Bus وعرض الـAddress Bus",
    "ask": "في مثال المحاضرة: كام نقلة تجيب الأمر؟ وفي سؤال الفاينل: الـWord كام Bit، وفيه كام مكان؟",
    "givens": [
      [
        "Lecture",
        "64-bit instruction · 32-bit data bus"
      ],
      [
        "Old paper",
        "4 address lines · 12 data lines"
      ]
    ],
    "first": "الـData Bus بيقولك كام Bit في النقلة الواحدة. والـAddress Bus بيقولك كام مكان.\nوالمثالين منفصلين، فمتخلطش أرقامهم.",
    "answer": "Lecture: two data transfers.\nFinal Jan 2024: the word length is 12 bits, and the 4 address lines select 16 locations.",
    "shared": [],
    "parts": [
      {
        "label": "مثال المحاضرة",
        "rule": "طول الأمر على عرض الـData Bus.",
        "steps": [
          {
            "title": "عدد النقلات",
            "why": "الأمر 64 bits، والـBus بيشيل 32 bits في المرة.",
            "tex": "\\frac{64}{32}=2\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "سؤال الفاينل",
        "rule": "4 خطوط للعنوان، و12 خط للـData.",
        "steps": [
          {
            "title": "عدد الأماكن",
            "why": "4 خطوط يعني 2 أس 4، يبقى 16 مكان.",
            "tex": "2^{4}=16\\ \\mathrm{locations}"
          },
          {
            "title": "طول الـWord",
            "why": "الـData Bus فيه 12 خط، يبقى الـWord 12 bits.",
            "line": "If one location is one 12-bit word, total data capacity is 192 bits = 24 bytes."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-ways": {
    "title": "مثال السلايدات: نفس الـCache بتلات طرق",
    "ask": "احسب الـTag والـIndex والـOffset فيهم كام Bit، في كل طريقة.",
    "givens": [
      [
        "Address width",
        "32 bits · byte-addressed"
      ],
      [
        "Cache data",
        "32,768 bytes"
      ],
      [
        "Block/line",
        "64 bytes"
      ],
      [
        "Methods",
        "Direct · 4-way · Fully associative"
      ]
    ],
    "first": "الـOffset وعدد الـLines واحد في التلات طرق، فاحسبهم مرة واحدة. واللي بيتغيّر هو الـIndex، ومعاه الـTag.",
    "answer": "The offset is the same in all three methods; only the index and the tag change.",
    "shared": [
      {
        "title": "الـOffset",
        "why": "الـBlock فيه 64 bytes، و64 هي 2 أس 6.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines",
        "why": "حجم الـCache على حجم الـBlock.",
        "tex": "\\frac{32768}{64}=512\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "بنختار Line من الـ512.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "512 هي 2 أس 9.",
            "tex": "I=\\log_{2}(512)=9"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-9-6=17"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Lines، وبنختار Set.",
        "steps": [
          {
            "title": "عدد الـSets",
            "why": "عدد الـLines على 4.",
            "tex": "S=\\frac{512}{4}=128"
          },
          {
            "title": "الـIndex",
            "why": "128 هي 2 أس 7.",
            "tex": "I=\\log_{2}(128)=7"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-7-6=19"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "مفيش مكان نختاره، يبقى صفر bits.",
            "tex": "I=0"
          },
          {
            "title": "الـTag",
            "why": "العنوان كله ناقص الـOffset.",
            "tex": "T=32-0-6=26"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final comparison",
        "headers": [
          "Mapping",
          "Tag bits",
          "Index bits",
          "Offset bits"
        ],
        "rows": [
          [
            "Direct mapping",
            "17",
            "9",
            "6"
          ],
          [
            "4-way set associative",
            "19",
            "7",
            "6"
          ],
          [
            "Fully associative",
            "26",
            "0",
            "6"
          ]
        ]
      }
    ],
    "caution": "سلايد 18 فيها مثال تاني منفصل: Cache فيها 64 Line، والـBlock رقم 963 بيروح Line 3. متخلطش الـ64 دي بالـ512 اللي هنا."
  },
  "cache-address-example": {
    "title": "سلايد 18: قسّم العنوان `ACB3585E`",
    "ask": "قسّم العنوان ده لتلات حقول، واكتب قيمة كل حقل في كل طريقة.",
    "givens": [
      [
        "Address width",
        "32 bits · byte-addressed"
      ],
      [
        "Cache data",
        "32,768 bytes"
      ],
      [
        "Block/line",
        "64 bytes"
      ],
      [
        "Methods",
        "Direct · 4-way · Fully associative"
      ],
      [
        "Address",
        "ACB3585EH"
      ]
    ],
    "first": "اعرف عرض كل حقل الأول، زي مثال السلايدات. وبعدها قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
    "answer": "The offset is 30 in all three methods; only the index and the tag change.",
    "shared": [
      {
        "title": "الـOffset",
        "why": "الـBlock فيه 64 bytes، و64 هي 2 أس 6.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines",
        "why": "حجم الـCache على حجم الـBlock.",
        "tex": "\\frac{32768}{64}=512\\ \\mathrm{lines}"
      },
      {
        "title": "رقم الـBlock",
        "why": "اقسم العنوان على 64: الناتج رقم الـBlock، والباقي هو الـOffset.",
        "line": "Address ACB3585EH → block 45,272,417, byte offset 30."
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "بنختار Line من الـ512.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "512 هي 2 أس 9.",
            "tex": "I=\\log_{2}(512)=9"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-9-6=17"
          },
          {
            "title": "قيم الحقول",
            "why": "اقسم رقم الـBlock على عدد الـLines: الناتج هو الـTag، والباقي هو الـIndex.",
            "line": "Tag = 88,422; index = 353; offset = 30."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Lines، وبنختار Set.",
        "steps": [
          {
            "title": "عدد الـSets",
            "why": "عدد الـLines على 4.",
            "tex": "S=\\frac{512}{4}=128"
          },
          {
            "title": "الـIndex",
            "why": "128 هي 2 أس 7.",
            "tex": "I=\\log_{2}(128)=7"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-7-6=19"
          },
          {
            "title": "قيم الحقول",
            "why": "اقسم رقم الـBlock على عدد الـSets: الناتج هو الـTag، والباقي هو الـIndex.",
            "line": "Tag = 353,690; index = 97; offset = 30."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "مفيش مكان نختاره، يبقى صفر bits.",
            "tex": "I=0"
          },
          {
            "title": "الـTag",
            "why": "العنوان كله ناقص الـOffset.",
            "tex": "T=32-0-6=26"
          },
          {
            "title": "قيم الحقول",
            "why": "رقم الـBlock كله هو الـTag.",
            "line": "Tag = 45,272,417; index absent; offset = 30."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final comparison",
        "headers": [
          "Method",
          "Bits (T/I/O)",
          "Tag value",
          "Index value",
          "Offset value"
        ],
        "rows": [
          [
            "Direct mapping",
            "17/9/6",
            "88422",
            "353",
            "30"
          ],
          [
            "4-way set associative",
            "19/7/6",
            "353690",
            "97",
            "30"
          ],
          [
            "Fully associative",
            "26/0/6",
            "45272417",
            "—",
            "30"
          ]
        ]
      }
    ]
  },
  "cache-i7": {
    "title": "سلايد 21: عنوان `64 bits` وCache حجمها `8 MB`",
    "ask": "احسب الـTag والـIndex والـOffset فيهم كام Bit، في كل طريقة.",
    "givens": [
      [
        "Address width",
        "64 bits · byte-addressed"
      ],
      [
        "Cache data",
        "8,388,608 bytes"
      ],
      [
        "Block/line",
        "64 bytes"
      ],
      [
        "Methods",
        "Direct · 8-way · Fully associative"
      ]
    ],
    "first": "طول العنوان جاهز في السؤال: 64 bits. احسب الـOffset وعدد الـLines مرة واحدة، وبعدها الـIndex والـTag لكل طريقة.",
    "answer": "The offset is the same in all three methods; only the index and the tag change.",
    "shared": [
      {
        "title": "الـOffset",
        "why": "الـLine فيها 64 bytes، و64 هي 2 أس 6.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines",
        "why": "حجم الـCache على حجم الـLine، والاتنين بالـBytes.",
        "tex": "\\frac{8388608}{64}=131072\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "بنختار Line من الـ131072.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "131072 هي 2 أس 17.",
            "tex": "I=\\log_{2}(131072)=17"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=64-17-6=41"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "8-way set associative",
        "rule": "كل Set فيها 8 Lines، وبنختار Set.",
        "steps": [
          {
            "title": "عدد الـSets",
            "why": "عدد الـLines على 8.",
            "tex": "S=\\frac{131072}{8}=16384"
          },
          {
            "title": "الـIndex",
            "why": "16384 هي 2 أس 14.",
            "tex": "I=\\log_{2}(16384)=14"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=64-14-6=44"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "مفيش مكان نختاره، يبقى صفر bits.",
            "tex": "I=0"
          },
          {
            "title": "الـTag",
            "why": "العنوان كله ناقص الـOffset.",
            "tex": "T=64-0-6=58"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final comparison",
        "headers": [
          "Mapping",
          "Tag bits",
          "Index bits",
          "Offset bits"
        ],
        "rows": [
          [
            "Direct mapping",
            "41",
            "17",
            "6"
          ],
          [
            "8-way set associative",
            "44",
            "14",
            "6"
          ],
          [
            "Fully associative",
            "58",
            "0",
            "6"
          ]
        ]
      }
    ]
  },
  "cache-64k": {
    "title": "سلايد 21: `RAM 4 GB` وCache حجمها `64 KB`",
    "ask": "احسب الـTag والـIndex والـOffset فيهم كام Bit، في كل طريقة.",
    "givens": [
      [
        "Address width",
        "32 bits · byte-addressed"
      ],
      [
        "Cache data",
        "65,536 bytes"
      ],
      [
        "Block/line",
        "64 bytes"
      ],
      [
        "Methods",
        "Direct · 4-way · Fully associative"
      ]
    ],
    "first": "ابدأ بطول العنوان: 4 GB هي 2 أس 32، يبقى 32 bits. وبعدها الـOffset وعدد الـLines، وبعدها الـIndex والـTag لكل طريقة.",
    "answer": "The offset is the same in all three methods; only the index and the tag change.",
    "shared": [
      {
        "title": "الـOffset",
        "why": "الـBlock فيه 64 bytes، و64 هي 2 أس 6.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines",
        "why": "حجم الـCache على حجم الـBlock.",
        "tex": "\\frac{65536}{64}=1024\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "بنختار Line من الـ1024.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "1024 هي 2 أس 10.",
            "tex": "I=\\log_{2}(1024)=10"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-10-6=16"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Lines، وبنختار Set.",
        "steps": [
          {
            "title": "عدد الـSets",
            "why": "عدد الـLines على 4.",
            "tex": "S=\\frac{1024}{4}=256"
          },
          {
            "title": "الـIndex",
            "why": "256 هي 2 أس 8.",
            "tex": "I=\\log_{2}(256)=8"
          },
          {
            "title": "الـTag",
            "why": "طول العنوان ناقص الـIndex وناقص الـOffset.",
            "tex": "T=32-8-6=18"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "الـIndex",
            "why": "مفيش مكان نختاره، يبقى صفر bits.",
            "tex": "I=0"
          },
          {
            "title": "الـTag",
            "why": "العنوان كله ناقص الـOffset.",
            "tex": "T=32-0-6=26"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final comparison",
        "headers": [
          "Mapping",
          "Tag bits",
          "Index bits",
          "Offset bits"
        ],
        "rows": [
          [
            "Direct mapping",
            "16",
            "10",
            "6"
          ],
          [
            "4-way set associative",
            "18",
            "8",
            "6"
          ],
          [
            "Fully associative",
            "26",
            "0",
            "6"
          ]
        ]
      }
    ],
    "caution": "لو السؤال قال 2-way بدل 4-way، يبقى عندنا 512 Set: الـTag 17، والـIndex 9، والـOffset 6."
  },
  "cache-tiny": {
    "title": "Direct Mapping: العنوان 4 يروح أنهي Line؟",
    "ask": "حدد الـLine والـTag للعنوان 4، وكل Line بتشيل Byte واحدة.",
    "givens": [
      [
        "Main memory",
        "16 B"
      ],
      [
        "Cache",
        "4 B"
      ],
      [
        "Line size",
        "1 B"
      ],
      [
        "Address",
        "4 (decimal)"
      ]
    ],
    "first": "اكتب العنوان Binary وقسّمه من اليمين: الـLine الأول، والباقي هو الـTag. ومفيش Offset، لأن الـLine فيها Byte واحدة.",
    "answer": "Address 4 = 0100₂.\nTag = 01₂, line = 00₂ (line 0). There is no offset field.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "اكتب العنوان Binary",
            "why": "الـMemory فيها 16 مكان، يعني العنوان 4 bits.",
            "line": "4 → 0100₂."
          },
          {
            "title": "كام Bit للـLine؟",
            "why": "عندنا 4 Lines، و4 هي 2 أس 2.",
            "tex": "I=\\log_{2}(4)=2"
          },
          {
            "title": "قسّم العنوان",
            "why": "آخر 2 bits هم الـLine، والـ2 اللي قبلهم هم الـTag.",
            "line": "Tag 01 | line 00."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-final": {
    "title": "فاينل ديسمبر: حجم الـBlock، وعدد الـLines، والـTag",
    "ask": "احسب حجم الـBlock، وبعده عدد الـLines، وبعده الـTag فيه كام Bit في Direct Mapping.",
    "givens": [
      [
        "Main memory",
        "8192 B"
      ],
      [
        "Memory blocks",
        "512"
      ],
      [
        "Cache data",
        "1024 B"
      ],
      [
        "Placement",
        "Direct · byte-addressed"
      ]
    ],
    "first": "كل إجابة بتستخدمها في اللي بعدها. حجم الـBlock من الـMain Memory، وبعده عدد الـLines من الـCache، وبعدها قسّم العنوان.",
    "answer": "1) Block size = 16 bytes.\n2) Cache lines = 64.\n3) Tag = 3 bits (13 address bits = tag 3 | line 6 | offset 4).",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "حجم الـBlock",
            "why": "حجم الـMain Memory على عدد الـBlocks بتاعتها.",
            "tex": "B=\\frac{8192}{512}=16\\ \\mathrm{bytes}"
          },
          {
            "title": "عدد الـLines",
            "why": "كل Line بتشيل Block واحد، فاقسم حجم الـCache على حجم الـBlock.",
            "tex": "L=\\frac{1024}{16}=64\\ \\mathrm{lines}"
          },
          {
            "title": "طول العنوان وحقوله",
            "why": "8192 هي 2 أس 13، فالعنوان 13 bits. و64 Line محتاجة 6. و16 bytes محتاجة 4.",
            "line": "Address 13 bits · index 6 bits · offset 4 bits."
          },
          {
            "title": "الـTag",
            "why": "اللي فاضل من العنوان بعد الـLine والـOffset.",
            "tex": "T=13-6-4=3\\ \\mathrm{bits}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "jan25-cache": {
    "title": "فاينل يناير 2025: الرقم 8096 مش بيتقسم",
    "ask": "حل الأسئلة 42 و43 و44، بس اتأكد الأول إن القسمة تنفع.",
    "givens": [
      [
        "January paper",
        "8096 B printed"
      ],
      [
        "Blocks",
        "512 equal blocks"
      ],
      [
        "Cache",
        "1024 B · direct"
      ],
      [
        "December version",
        "8192 B"
      ]
    ],
    "first": "السؤال مكتوب فيه 8096، والقسمة على 512 بتطلع كسر. غالبًا المقصود 8192 زي فاينل ديسمبر.\nاكتب في إجابتك إنك فرضت 8192، وكمّل عادي.",
    "answer": "As printed (8096 bytes): inconsistent, because 8096 / 512 is not a whole number of bytes.\nAssuming 8192 bytes: 42) d, 16 bytes per block. 43) b, 64 lines. 44) d, 3 tag bits.\nThis assumes a printing mistake; it is not an official correction.",
    "shared": [],
    "parts": [
      {
        "label": "بالرقم المكتوب 8096",
        "rule": "جرّب القسمة الأول.",
        "steps": [
          {
            "title": "اقسم على عدد الـBlocks",
            "why": "الناتج فيه كسر، ومينفعش Block يبقى 15 byte وكسر.",
            "tex": "\\frac{8096}{512}=15.8125\\ \\mathrm{bytes}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو المقصود 8192",
        "rule": "نفس حل فاينل ديسمبر بالظبط.",
        "steps": [
          {
            "title": "حجم الـBlock وعدد الـLines",
            "why": "اقسم الـMemory على 512، وبعدها الـCache على الناتج.",
            "tex": "B=\\frac{8192}{512}=16;\\quad L=\\frac{1024}{16}=64"
          },
          {
            "title": "الـTag",
            "why": "العنوان 13 bits، ناقص 6 للـLine، وناقص 4 للـOffset.",
            "tex": "T=13-6-4=3"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-average": {
    "title": "متوسط وقت الوصول: مثال الكتاب وسؤال الفاينل",
    "ask": "احسب متوسط الوقت لو 95% من الطلبات Hits. وكام يبقى لو الـHit Ratio كانت 100%؟",
    "givens": [
      [
        "Hit ratio",
        "95%"
      ],
      [
        "Level-1 lookup",
        "0.01 μs"
      ],
      [
        "Extra miss cost",
        "0.10 μs"
      ]
    ],
    "first": "الـHit وقته وقت المستوى الأول بس. والـMiss وقته وقت الاتنين مع بعض. اضرب كل وقت في نسبته، واجمع.",
    "answer": "Average access time = 0.015 μs (15 ns).\nWith a 100% hit ratio, the average access time equals the cache access time.",
    "shared": [],
    "parts": [
      {
        "label": "الـHits",
        "rule": "لقينا المطلوب في المستوى الأول.",
        "steps": [
          {
            "title": "اضرب في النسبة",
            "why": "95% من الطلبات بتاخد 0.01.",
            "tex": "0.95\\times0.01=0.0095\\ \\mu\\mathrm{s}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الـMisses",
        "rule": "ملقيناش المطلوب في الأول، فروحنا للتاني.",
        "steps": [
          {
            "title": "وقت الـMiss الواحد",
            "why": "وقت المستوى الأول، وزيادة عليه وقت التاني.",
            "tex": "0.01+0.10=0.11\\ \\mu\\mathrm{s}"
          },
          {
            "title": "اضرب في النسبة",
            "why": "الباقي بعد الـ95% هو 5%.",
            "tex": "0.05\\times0.11=0.0055\\ \\mu\\mathrm{s}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "اجمع الاتنين",
        "why": "الناتج لازم يطلع بين وقت الـHit ووقت الـMiss.",
        "tex": "0.0095+0.0055=0.015\\ \\mu\\mathrm{s}"
      }
    ],
    "caution": "لو السؤال مدّيك وقت الـMiss كله على بعضه، متجمعش عليه وقت الـCache تاني."
  },
  "cache-new-penalty": {
    "title": "متوسط وقت الوصول: تدريب بأرقام تانية",
    "ask": "احسب متوسط الوقت، ووقت الـMiss الواحد كله.",
    "givens": [
      [
        "Hit ratio",
        "80%"
      ],
      [
        "Level-1 lookup",
        "10 ns"
      ],
      [
        "Extra miss cost",
        "90 ns"
      ]
    ],
    "first": "نفس الفكرة: كل وقت في نسبته، واجمع. وخد بالك إن الـ90 زيادة على الـ10، مش بدلها.",
    "answer": "Average access time = 28 ns.\nOne miss takes 100 ns in total (10 + 90).",
    "shared": [],
    "parts": [
      {
        "label": "الـHits",
        "rule": "لقينا المطلوب في الـCache.",
        "steps": [
          {
            "title": "اضرب في النسبة",
            "why": "80% من الطلبات بتاخد 10.",
            "tex": "0.8\\times10=8\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الـMisses",
        "rule": "ملقيناش المطلوب، فروحنا للـMemory.",
        "steps": [
          {
            "title": "وقت الـMiss الواحد",
            "why": "10 نشوف في الـCache، وزيادة عليهم 90.",
            "tex": "10+90=100\\ \\mathrm{ns}"
          },
          {
            "title": "اضرب في النسبة",
            "why": "الباقي بعد الـ80% هو 20%.",
            "tex": "0.2\\times100=20\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "اجمع الاتنين",
        "why": "الناتج لازم يطلع بين وقت الـHit ووقت الـMiss.",
        "tex": "8+20=28\\ \\mathrm{ns}"
      }
    ]
  },
  "chip-worked": {
    "title": "الـChip اللي في شكل 5.3: كام مكان وكام Pin؟",
    "ask": "احسب عدد الأماكن، وطول العنوان، وعدد الـAddress Pins، والحجم.",
    "givens": [
      [
        "Rows",
        "2048"
      ],
      [
        "Columns",
        "2048"
      ],
      [
        "Width",
        "4 data bits per word"
      ]
    ],
    "first": "اضرب الصفوف في الأعمدة تطلع الأماكن. والعنوان بيتبعت على مرتين، فعدد الـPins نص عدد الـBits.",
    "answer": "4,194,304 words × 4 bits = 16 Mibit = 2 MiB.\nAddress = 22 bits, sent over 11 address pins.\nData pins = 4.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "عدد الأماكن",
            "why": "الصفوف في الأعمدة. وكل واحد منهم 2 أس 11.",
            "tex": "N=2048\\times2048=2^{22}\\ \\mathrm{words}"
          },
          {
            "title": "العنوان والـPins",
            "why": "11 bits للصف و11 للعمود، وبيتبعتوا ورا بعض على نفس الـ11 Pin.",
            "line": "22 logical address bits, sent over 11 physical address pins."
          },
          {
            "title": "الحجم",
            "why": "كل مكان فيه 4 bits. اضرب، وبعدها اقسم على 8 عشان تبقى Bytes.",
            "tex": "2^{22}\\times4\\ \\mathrm{bits}=2^{21}\\ \\mathrm{bytes}=2\\ \\mathrm{MiB}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "build-module": {
    "title": "ابني `1M × 8` من Chips حجمها `256K × 1`",
    "ask": "كام Chip هتحتاج؟ والعنوان بيتقسم إزاي؟",
    "givens": [
      [
        "Chip",
        "256K words × 1 bit"
      ],
      [
        "Target",
        "1M words × 8 bits"
      ],
      [
        "Unit",
        "Binary K and M"
      ]
    ],
    "first": "عندك نقصين، حل كل واحد لوحده. الأول الـWord: محتاج 8 bits والـChip بتدّي 1. والتاني الأماكن: محتاج 1M والـChip فيها 256K.",
    "answer": "8 chips per group × 4 groups = 32 chips.\nAddress = 20 bits: 2 select the group and 18 select the location inside the chips.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "كمّل عرض الـWord",
            "why": "كل Chip بتدّي Bit واحدة، فحط 8 Chips جنب بعض على نفس العنوان. دي مجموعة.",
            "tex": "\\frac{8}{1}=8\\ \\mathrm{chips\\ per\\ group}"
          },
          {
            "title": "كمّل عدد الأماكن",
            "why": "المجموعة فيها 256K مكان، وإحنا عايزين 1M، يبقى 4 مجموعات.",
            "tex": "\\frac{2^{20}}{2^{18}}=4\\ \\mathrm{groups}"
          },
          {
            "title": "عدد الـChips والعنوان",
            "why": "8 في 4 يبقى 32. و18 bits للمكان جوّه الـChip، و2 يختاروا المجموعة.",
            "tex": "8\\times4=32\\ \\mathrm{chips};\\quad 18+2=20\\ \\mathrm{address\\ bits}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "dma-crossings": {
    "title": "الـDMA: كل Word بتعدّي على الـSystem Bus كام مرة؟",
    "ask": "4 Words رايحين من الجهاز للـMemory. كام نقلة على الـSystem Bus في كل توصيلة؟",
    "givens": [
      [
        "Direction",
        "I/O → memory"
      ],
      [
        "Block",
        "4 words"
      ],
      [
        "Count",
        "Payload transfers only; no setup or grants"
      ]
    ],
    "first": "بص على الرسمة واسأل: الـWord الواحدة مشيت على الـSystem Bus كام مرة؟ واضرب في 4.",
    "answer": "Separate DMA and I/O modules: 8 system-bus transfers.\nIntegrated DMA and I/O: 4 system-bus transfers.\nSeparate I/O bus: 4 system-bus transfers.",
    "shared": [],
    "parts": [
      {
        "label": "الـDMA لوحده والـI/O لوحده",
        "rule": "مرتين: من الجهاز للـDMA، وبعدها من الـDMA للـMemory.",
        "steps": [
          {
            "title": "اضرب في 2",
            "why": "4 Words، وكل واحدة بتعدّي مرتين.",
            "tex": "4\\times2=8\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الاتنين في وحدة واحدة",
        "rule": "مرة واحدة، لأن أول نقلة بتحصل جوّه الوحدة.",
        "steps": [
          {
            "title": "اضرب في 1",
            "why": "4 Words، وكل واحدة بتعدّي مرة.",
            "tex": "4\\times1=4\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "فيه I/O Bus منفصل",
        "rule": "مرة واحدة، لأن أول نقلة بتحصل على الـBus التاني.",
        "steps": [
          {
            "title": "اضرب في 1",
            "why": "نفس الناتج، بس السبب مختلف.",
            "tex": "4\\times1=4\\ \\mathrm{system\\ bus\\ transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "sheet-147": {
    "title": "مسألة الدكتور 14.7 وسؤال الميد: الـSpeedup",
    "ask": "لنفس البرنامج، الـPipeline أسرع بكام مرة من غيره؟",
    "givens": [
      [
        "Instructions",
        "1,500,000"
      ],
      [
        "Stages",
        "5 equal stages"
      ],
      [
        "Clock",
        "2.5 GHz"
      ],
      [
        "Assumptions",
        "One issue per cycle; no stalls or branch penalties"
      ]
    ],
    "first": "احسب الوقت مرتين لنفس البرنامج: مرة من غير Pipeline ومرة معاه. وبعدها اقسم الكبير على الصغير.\nولو مستعجل اقسم عدد الدورات على طول، لأن الـClock واحد في الحالتين.",
    "answer": "Nonpipelined time = 3 ms.\nPipelined time = 0.6000016 ms.\nSpeedup = 3 / 0.6000016 ≈ 4.999987, just below 5.",
    "shared": [
      {
        "title": "زمن الدورة",
        "why": "واحد على الـClock Rate.",
        "tex": "T=\\frac{1}{2.5\\times10^{9}}\\ \\mathrm{s}=0.4\\ \\mathrm{ns}"
      }
    ],
    "parts": [
      {
        "label": "من غير Pipeline",
        "rule": "كل أمر بياخد الـ5 مراحل لوحده.",
        "steps": [
          {
            "title": "عدد الدورات",
            "why": "عدد الأوامر في 5.",
            "tex": "C=1500000\\times5=7500000"
          },
          {
            "title": "الوقت",
            "why": "اضرب في زمن الدورة.",
            "tex": "7500000\\times0.4\\ \\mathrm{ns}=3\\ \\mathrm{ms}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "مع Pipeline",
        "rule": "أول أمر بياخد 5 دورات، وكل أمر بعده دورة واحدة.",
        "steps": [
          {
            "title": "عدد الدورات",
            "why": "5 لأول أمر، ودورة لكل واحد من الباقيين.",
            "tex": "C=5+(1500000-1)=1500004"
          },
          {
            "title": "الوقت",
            "why": "اضرب في نفس زمن الدورة.",
            "tex": "1500004\\times0.4\\ \\mathrm{ns}=0.6000016\\ \\mathrm{ms}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "زمن الدورة، وهو واحد في الحالتين",
    "combine": [
      {
        "title": "الـSpeedup",
        "why": "الوقت من غير Pipeline على الوقت معاه. والناتج رقم من غير وحدة.",
        "tex": "S=\\frac{3}{0.6000016}\\approx4.999987"
      }
    ]
  },
  "nine-pipeline": {
    "title": "قانون الـPipeline على رسمة الكتاب: 9 أوامر و6 مراحل",
    "ask": "اكتب القانون، واحسب وقت الـ9 أوامر مع Pipeline ومن غيره.",
    "givens": [
      [
        "Instructions",
        "9"
      ],
      [
        "Stages",
        "6, each of duration T"
      ],
      [
        "Pipeline",
        "Ideal issue; no stalls"
      ]
    ],
    "first": "أول أمر بياخد k دورات، وكل أمر بعده بياخد دورة واحدة. يبقى المجموع `k + (n − 1)`.",
    "answer": "With a pipeline: [k + (n − 1)] T = 14T.\nWithout a pipeline: n k T = 54T.\nSpeedup = 54 / 14 ≈ 3.86.",
    "shared": [],
    "parts": [
      {
        "label": "من غير Pipeline",
        "rule": "كل أمر بياخد المراحل كلها لوحده.",
        "steps": [
          {
            "title": "اضرب",
            "why": "9 أوامر في 6 مراحل.",
            "tex": "T_{serial}=9\\times6T=54T"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "مع Pipeline",
        "rule": "الأوامر بتعدّي ورا بعض.",
        "steps": [
          {
            "title": "عوّض في القانون",
            "why": "6 لأول أمر، و8 للباقيين.",
            "tex": "T_{pipe}=(6+9-1)T=14T"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "الـSpeedup",
        "why": "اقسم الوقت الأول على التاني.",
        "tex": "S=\\frac{54T}{14T}\\approx3.86"
      }
    ],
    "caution": "لو الـPipeline مرحلتين بس، الـSpeedup عمره ما يعدّي 2، وبيقرّب منها لما الأوامر تكتر."
  },
  "pipeline-stage-clock": {
    "title": "تدريب: كل مرحلة وقتها مختلف",
    "ask": "احسب زمن الـClock، ووقت أول نتيجة، والوقت بين كل نتيجة واللي بعدها.",
    "givens": [
      [
        "Stage delays",
        "2 ns · 3 ns · 5 ns"
      ],
      [
        "Latch overhead",
        "1 ns per cycle"
      ],
      [
        "Issue",
        "One instruction per cycle, no stalls"
      ]
    ],
    "first": "الـClock لازم يكفي أبطأ مرحلة ومعاها الـLatch. وبعدها كل مرحلة بتاخد Clock كامل، حتى لو هي أسرع.",
    "answer": "Clock period: 6 ns.\nFirst-result latency: 18 ns.\nSteady-state result interval: 6 ns.",
    "shared": [
      {
        "title": "أبطأ مرحلة ومعاها الـLatch",
        "why": "أبطأ واحدة 5، وزوّد عليها 1.",
        "tex": "T=5+1=6\\ \\mathrm{ns}"
      }
    ],
    "parts": [
      {
        "label": "أول نتيجة",
        "rule": "الأمر بيعدّي على التلات مراحل.",
        "steps": [
          {
            "title": "اضرب في 3",
            "why": "3 مراحل، وكل واحدة Clock.",
            "tex": "3\\times6=18\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "بين كل نتيجة واللي بعدها",
        "rule": "بعد ما كل المراحل تشتغل.",
        "steps": [
          {
            "title": "Clock واحد",
            "why": "كل Clock بيخلص أمر.",
            "tex": "1\\times6=6\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "زمن الـClock"
  },
  "cu-fetch-example": {
    "title": "الـFetch في تلات خطوات، ومعاهم الإشارات",
    "ask": "اكتب الـMicro-operations في t1 وt2 وt3، وجنبهم الـControl Signals من جدول 20.1.",
    "givens": [
      [
        "Start",
        "PC holds the next instruction address"
      ],
      [
        "Registers",
        "PC · MAR · MBR · IR"
      ],
      [
        "Model",
        "One memory read fits t2"
      ]
    ],
    "first": "نفس ترتيب الـFetch: العنوان، وبعده القراية، وبعده الـIR. وجنب كل خطوة الإشارة اللي بتفتح الطريق.",
    "answer": "t1: MAR ← (PC). Signal: C2.\nt2: MBR ← Memory, PC ← (PC) + 1. Signals: C5, CR.\nt3: IR ← (MBR). Signal: C4.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "العنوان، في t1",
            "why": "الـPC يروح للـMAR. والإشارة C2.",
            "line": "MAR ← PC."
          },
          {
            "title": "القراية، في t2",
            "why": "الأمر ييجي في الـMBR بإشارتين: C5 وCR. وفي نفس الوقت الـPC يزيد.",
            "line": "MBR ← M[MAR] (C5, CR); PC ← PC + instruction increment."
          },
          {
            "title": "الأمر للـIR، في t3",
            "why": "الـMBR يروح للـIR. والإشارة C4.",
            "line": "IR ← MBR (C4)."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cu-isz": {
    "title": "الأمر `ISZ X`: زوّد 1، ولو طلع صفر عدّي أمر",
    "ask": "اكتب الـMicro-operations بتاعة الأمر ده.",
    "givens": [
      [
        "Instruction",
        "ISZ X"
      ],
      [
        "Test",
        "Compare the updated value with zero"
      ],
      [
        "Write-back",
        "Required in both cases"
      ]
    ],
    "first": "الاسم بيقولك: Increment and Skip if Zero. هات القيمة، وزوّدها 1، ورجّعها مكانها. ولو بقت صفر، عدّي الأمر اللي بعده.",
    "answer": "t1: MAR ← (IR(address))\nt2: MBR ← Memory\nt3: MBR ← (MBR) + 1\nt4: Memory ← (MBR); if (MBR) = 0 then PC ← (PC) + I",
    "shared": [
      {
        "title": "هات القيمة، في t1 وt2",
        "why": "العنوان X يروح للـMAR، واللي جوّاه ييجي في الـMBR.",
        "line": "t1: MAR ← X.   t2: MBR ← M[MAR]."
      },
      {
        "title": "زوّد واكتب، في t3 وt4",
        "why": "زوّد 1 على الـMBR، وبعدها اكتبه في نفس المكان.",
        "line": "t3: MBR ← MBR + 1.   t4: M[MAR] ← MBR; test updated MBR."
      }
    ],
    "parts": [
      {
        "label": "لو الناتج صفر",
        "rule": "نعدّي الأمر الجاي.",
        "steps": [
          {
            "title": "زوّد الـPC",
            "why": "في t4 برضه، فالـPC يعدّي الأمر اللي كان عليه الدور.",
            "line": "At t4: PC ← PC + one instruction increment."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو الناتج مش صفر",
        "rule": "نكمّل عادي.",
        "steps": [
          {
            "title": "سيب الـPC زي ما هو",
            "why": "الأمر الجاي هو اللي عليه الدور.",
            "line": "No extra PC increment at t4."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "بيحصلوا في كل الأحوال"
  },
  "cu-bsa": {
    "title": "الأمر `BSA X`: احفظ الرجوع، وروح للـSubroutine",
    "ask": "اكتب الـMicro-operations بتاعة الأمر، وقول أول أمر في الـSubroutine فين.",
    "givens": [
      [
        "Instruction",
        "BSA X"
      ],
      [
        "Before execute",
        "PC already holds the return address"
      ],
      [
        "Save slot",
        "Memory location X"
      ]
    ],
    "first": "عنوان الرجوع بيتحفظ في المكان X نفسه، والـSubroutine بتبدأ من المكان اللي بعده.",
    "answer": "t1: MAR ← (IR(address)), MBR ← (PC)\nt2: PC ← (IR(address)), Memory ← (MBR)\nt3: PC ← (PC) + I\nThe return address is saved in X, and the subroutine starts at X + I.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "جهّز، في t1",
            "why": "X يروح للـMAR. والـPC يروح للـMBR، لأنه عنوان الرجوع.",
            "line": "MAR ← X; MBR ← PC."
          },
          {
            "title": "احفظ، في t2",
            "why": "اكتب الـMBR في المكان X. والـPC ياخد X.",
            "line": "M[X] ← MBR; PC ← X."
          },
          {
            "title": "ادخل، في t3",
            "why": "الـPC يزيد 1، فيبقى على أول أمر في الـSubroutine.",
            "line": "PC ← X + one instruction increment."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "indirect-interrupt-trace": {
    "title": "الـIndirect والـInterrupt، ومعاهم الإشارات",
    "ask": "اكتب خطوات الدورتين بالترتيب، وجنبهم الـControl Signals.",
    "givens": [
      [
        "Datapath",
        "PC · IR · MAR · MBR"
      ],
      [
        "Reference",
        "Table 20.1"
      ],
      [
        "Key distinction",
        "Memory READ or memory WRITE?"
      ]
    ],
    "first": "الاتنين بيستخدموا نفس الـRegisters، والفرق في الاتجاه: الـIndirect بتقرا من الـMemory، والـInterrupt بتكتب فيها.",
    "answer": "Indirect: MAR ← (IR(Address)); MBR ← Memory; IR(Address) ← (MBR(Address)).\nInterrupt: MBR ← (PC); MAR ← Save_Address, PC ← Routine_Address; Memory ← (MBR).",
    "shared": [],
    "parts": [
      {
        "label": "Indirect",
        "rule": "بنقرا عنوان القيمة.",
        "steps": [
          {
            "title": "العنوان للـMAR",
            "why": "العنوان جاي من الأمر اللي في الـIR. والإشارة C8.",
            "line": "MAR ← IR(address)."
          },
          {
            "title": "اقرا، وحدّث العنوان",
            "why": "اللي رجع هو العنوان الحقيقي، فحطه مكان العنوان القديم في الـIR. والـOpcode زي ما هو.",
            "line": "MBR ← M[MAR] (C5, CR); IR(address) ← MBR(address) (C4)."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Interrupt",
        "rule": "بنحفظ مكان الرجوع.",
        "steps": [
          {
            "title": "احفظ الـPC وجهّز العناوين",
            "why": "الـPC يروح للـMBR الأول. وبعدها الـMAR ياخد مكان الحفظ، والـPC ياخد عنوان الـRoutine.",
            "line": "MBR ← PC (C1); MAR ← save address; PC ← handler address."
          },
          {
            "title": "اكتب في الـMemory",
            "why": "دي كتابة مش قراية، فالإشارة CW مش CR.",
            "line": "M[MAR] ← MBR (C12, CW)."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-bias20": {
    "title": "نفس الأرقام، والأس مرة 20 ومرة سالب 20",
    "ask": "اكتب الـSign وحقل الأس في كل حالة: الرقم موجب أو سالب، والأس 20 أو سالب 20.",
    "givens": [
      [
        "Magnitude",
        "1.1010001₂"
      ],
      [
        "True E",
        "+20 or −20"
      ],
      [
        "Bias",
        "127"
      ]
    ],
    "first": "الـSign بتاع الرقم بس، والأس ليه حقل لوحده. فغيّر اللي اتغيّر، وسيب الباقي زي ما هو.",
    "answer": "E = +20: exponent field 10010011.\nE = −20: exponent field 01101011.\nSign: 0 for a positive number, 1 for a negative number.\nFraction: 10100010000000000000000 in every case.",
    "shared": [
      {
        "title": "اكتب الـFraction",
        "why": "خد اللي بعد النقطة من `1.1010001`، وكمّله أصفار لحد 23 bits.",
        "line": "F = 10100010000000000000000."
      }
    ],
    "parts": [
      {
        "label": "الأس 20",
        "rule": "زوّد 127.",
        "steps": [
          {
            "title": "حقل الأس",
            "why": "147 بالـBinary هي 10010011.",
            "tex": "e=20+127=147"
          },
          {
            "title": "الـSign",
            "why": "رقم موجب يبقى 0، ورقم سالب يبقى 1. والباقي مش بيتغيّر.",
            "line": "Positive: 0 | 10010011 | F. Negative: 1 | 10010011 | F."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الأس سالب 20",
        "rule": "برضه زوّد 127.",
        "steps": [
          {
            "title": "حقل الأس",
            "why": "107 بالـBinary هي 01101011.",
            "tex": "e=-20+127=107"
          },
          {
            "title": "الـSign",
            "why": "حسب إشارة الرقم، مش إشارة الأس.",
            "line": "Positive: 0 | 01101011 | F. Negative: 1 | 01101011 | F."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الـFraction واحدة في كل الحالات"
  },
  "fp-encode-7125": {
    "title": "فاينل يناير 2025: حوّل `0111.001` لـIEEE 754",
    "ask": "اكتب الـ32 bits بالترتيب: Sign، وبعده Exponent، وبعده Fraction.",
    "givens": [
      [
        "Input",
        "0111.001₂"
      ],
      [
        "Format",
        "IEEE binary32"
      ],
      [
        "Field widths",
        "1 | 8 | 23"
      ]
    ],
    "first": "الرقم جاهز Binary، فابدأ من تحريك النقطة على طول. وبعدها زوّد 127 على الأس، واكتب اللي بعد النقطة.",
    "answer": "0 | 10000001 | 11001000000000000000000\nHex: 0x40E40000. The value is exactly 7.125.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "حرّك النقطة",
            "why": "اتحركت خانتين شمال، يبقى الأس 2. والرقم موجب، يبقى الـSign بـ0.",
            "line": "0111.001₂ = 1.11001₂ × 2²; s = 0."
          },
          {
            "title": "زوّد 127 على الأس",
            "why": "129 بالـBinary هي 10000001.",
            "tex": "e=2+127=129"
          },
          {
            "title": "اكتب الـFraction",
            "why": "اللي بعد النقطة 11001، وكمّله أصفار لحد 23 bits.",
            "line": "F = 11001000000000000000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-decode-finals": {
    "title": "فاينل 2024 وفاينل 2025: من الـBits للرقم",
    "ask": "لكل رقم احسب الأس، وقيمة الـSignificand، والقيمة كلها.",
    "givens": [
      [
        "January 2024 · Q57–59",
        "0 | 10010010 | 10100000000000000000000"
      ],
      [
        "January 2025 · Q53–55",
        "0 | 00110011 | 00100000000000000000000"
      ]
    ],
    "first": "قسّم الـBits: 1، وبعدها 8، وبعدها 23. الأس اطرح منه 127. والـSignificand حط قبلها 1.",
    "answer": "January 2024: exponent = 19, significand = 1.625, value = 1.625 × 2¹⁹.\nJanuary 2025: exponent = −76, significand = 1.125, value = 1.125 × 2⁻⁷⁶.",
    "shared": [],
    "parts": [
      {
        "label": "فاينل يناير 2024",
        "rule": "حقل الأس `10010010`، والـFraction بتبدأ بـ`101`.",
        "steps": [
          {
            "title": "الأس",
            "why": "`10010010` هي 146. اطرح منها 127.",
            "tex": "E=146-127=19"
          },
          {
            "title": "الـSignificand",
            "why": "الخانات بعد النقطة نص، وربع، وتُمن. عندنا 1 في النص و1 في التُمن، وزوّد الـ1 اللي قبل النقطة.",
            "tex": "S=1+\\frac{1}{2}+\\frac{1}{8}=1.625"
          },
          {
            "title": "القيمة",
            "why": "الـSign بـ0، يبقى موجب. اضرب الـSignificand في 2 أس الأس.",
            "tex": "x=1.625\\times2^{19}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "فاينل يناير 2025",
        "rule": "حقل الأس `00110011`، والـFraction بتبدأ بـ`001`.",
        "steps": [
          {
            "title": "الأس",
            "why": "`00110011` هي 51. اطرح منها 127، هيطلع سالب.",
            "tex": "E=51-127=-76"
          },
          {
            "title": "الـSignificand",
            "why": "عندنا 1 في خانة التُمن بس، وزوّد الـ1 اللي قبل النقطة.",
            "tex": "S=1+\\frac{1}{8}=1.125"
          },
          {
            "title": "القيمة",
            "why": "الـSign بـ0، يبقى الرقم موجب. والأس السالب معناه إنه صغير بس.",
            "tex": "x=1.125\\times2^{-76}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-bounds": {
    "title": "أكبر وأصغر رقم: النموذج البسيط وIEEE",
    "ask": "احسب أصغر وأكبر رقم موجب في النموذجين، ووضّح الصفر بيتكتب إزاي.",
    "givens": [
      [
        "Sign",
        "1 bit"
      ],
      [
        "Stored exponent",
        "8 bits; bias 127"
      ],
      [
        "Fraction",
        "23 bits"
      ]
    ],
    "first": "الحقول واحدة في الاتنين، بس IEEE حجزت أول أس وآخر أس.\nلو السؤال قال **typical** استخدم النموذج البسيط. ولو قال **IEEE 754** استخدم التاني.",
    "answer": "Typical format: 2⁻¹²⁷ to (2 − 2⁻²³) × 2¹²⁸. Zero cannot be represented.\nIEEE binary32 normal numbers: 2⁻¹²⁶ to (2 − 2⁻²³) × 2¹²⁷, with exponents from −126 to +127.\nSmallest positive subnormal: 2⁻¹⁴⁹.\nZero in IEEE: the exponent and the fraction are all 0.",
    "shared": [],
    "parts": [
      {
        "label": "النموذج البسيط (typical)",
        "rule": "كل الأسس متاحة، من 0 لحد 255.",
        "steps": [
          {
            "title": "أصغر وأكبر أس",
            "why": "اطرح 127 من 0، واطرحها من 255.",
            "line": "Emin = −127; Emax = +128."
          },
          {
            "title": "أصغر وأكبر رقم",
            "why": "الأصغر هو 1.0 مع أصغر أس. والأكبر كل اللي بعد النقطة 1، مع أكبر أس.",
            "tex": "x_{min}=2^{-127};\\quad x_{max}=(2-2^{-23})\\times2^{128}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "IEEE 754",
        "rule": "المتاح من 1 لحد 254 بس.",
        "steps": [
          {
            "title": "أصغر وأكبر رقم عادي",
            "why": "أصغر أس هو 1 ناقص 127، وأكبر أس هو 254 ناقص 127.",
            "tex": "x_{min}=2^{-126};\\quad x_{max}=(2-2^{-23})\\times2^{127}"
          },
          {
            "title": "أصغر Subnormal",
            "why": "آخر Bit بس بـ1، والأس سالب 126.",
            "tex": "2^{-23}\\times2^{-126}=2^{-149}"
          },
          {
            "title": "الصفر",
            "why": "الأس والـFraction كلهم أصفار. والـSign بيقول موجب ولا سالب.",
            "line": "Positive zero: 0x00000000. Negative zero: 0x80000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "caution": "أسئلة الفاينل القديم بتبدّل بين النموذجين. دوّر على كلمة typical أو IEEE قبل ما تختار."
  },
  "fp-263": {
    "title": "فاينل 2022 و2023: الرقم 263.3",
    "ask": "اكتب الرقم في الـNormalized Form، وبعدها الـ23 bits بتوع الـFraction.",
    "givens": [
      [
        "Integer part",
        "263 = 100000111₂"
      ],
      [
        "Fraction",
        "0.3 has a recurring binary expansion"
      ],
      [
        "Assumption",
        "Round to nearest, ties to even for the binary32 check"
      ]
    ],
    "first": "الرقم جاهز Binary. حرّك النقطة لحد ما يفضل قبلها 1، وبعدها نفس خطوات 9.5.\nولو الاختيارات كلها 23 bits، يبقى عايز اللي بعد النقطة بس.",
    "answer": "Normalized form: 1.0000011101001100110011…₂ × 2⁸.\nBinary32: 0 | 10000111 | 00000111010011001100110 (0x4383A666).",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "حرّك النقطة",
            "why": "اتحركت 8 خانات شمال، يبقى الأس 8.",
            "line": "1.0000011101001100110011…₂ × 2⁸."
          },
          {
            "title": "زوّد 127 على الأس",
            "why": "135 بالـBinary هي 10000111.",
            "tex": "e=8+127=135"
          },
          {
            "title": "اكتب الـFraction",
            "why": "خد أول 23 bits بعد النقطة. والـ0.3 بتتكرر ومش بتخلص، فبنقرّب آخر خانة.",
            "line": "s = 0; e = 10000111; F = 00000111010011001100110."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-align": {
    "title": "جمع 123 و4.56: وحّد الأس الأول",
    "ask": "اجمع الرقمين بعد ما تخلّي الأس بتاعهم واحد.",
    "givens": [
      [
        "Operand X",
        "123 × 10⁰"
      ],
      [
        "Operand Y",
        "456 × 10⁻²"
      ],
      [
        "Assumption",
        "Sufficient precision for this exact example"
      ]
    ],
    "first": "مينفعش تجمع 123 و456 على طول، لأن كل واحد ليه أس. حرّك الأصغر لحد ما الأسين يتساووا.",
    "answer": "(123 × 10⁰) + (4.56 × 10⁰) = 127.56 × 10⁰ = 127.56",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "الفرق بين الأسين",
            "why": "واحد 0 والتاني سالب 2، يبقى الفرق خانتين.",
            "tex": "0-(-2)=2"
          },
          {
            "title": "حرّك الأصغر",
            "why": "حرّك 456 خانتين يمين، وزوّد أسّه 2.",
            "tex": "456\\times10^{-2}=4.56\\times10^{0}"
          },
          {
            "title": "اجمع",
            "why": "دلوقتي الأس واحد، فاجمع عادي.",
            "tex": "(123+4.56)\\times10^{0}=127.56"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-doctor-95": {
    "title": "مسألة الدكتور: حوّل 9.5 لـIEEE 754",
    "ask": "اكتب الـ32 bits بالترتيب: Sign، وبعده Exponent، وبعده Fraction.",
    "givens": [
      [
        "Value",
        "(9.5)₁₀"
      ],
      [
        "Format",
        "IEEE 754 · binary32"
      ],
      [
        "Widths",
        "1 | 8 | 23"
      ]
    ],
    "first": "أربع خطوات بالترتيب: حوّله Binary، وحرّك النقطة، وزوّد 127 على الأس، واكتب اللي بعد النقطة.",
    "answer": "0 10000010 00110000000000000000000\nHex check: 0x41180000.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "حوّله Binary",
            "why": "9 هي 1001، و0.5 هي أول خانة بعد النقطة.",
            "tex": "9.5_{10}=1001.1_{2}"
          },
          {
            "title": "حرّك النقطة",
            "why": "سيب قبلها 1 بس. اتحركت 3 خانات شمال، يبقى الأس 3. والرقم موجب، يبقى الـSign بـ0.",
            "tex": "1001.1_{2}=1.0011_{2}\\times2^{3}"
          },
          {
            "title": "زوّد 127 على الأس",
            "why": "130 بالـBinary هي 10000010.",
            "tex": "e=3+127=130"
          },
          {
            "title": "اكتب الـFraction",
            "why": "خد اللي بعد النقطة وهو 0011، وكمّله أصفار لحد 23 bits. والـ1 اللي قبل النقطة مش بيتكتب.",
            "line": "s = 0 | e = 10000010 | F = 00110000000000000000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "external-cache-a": {
    "title": "تدريب خارجي A: من الأحجام لقيم الحقول",
    "ask": "احسب طول العنوان والـOffset وعدد الـLines. وبعدها قسّم العنوان المعطى بكل طريقة.",
    "givens": [
      [
        "Address space",
        "16 MiB · byte-addressed"
      ],
      [
        "Cache",
        "64 KiB"
      ],
      [
        "Block / line",
        "16 B"
      ],
      [
        "Address",
        "1A2B3CH"
      ]
    ],
    "first": "احسب الأحجام مرة واحدة. وبعدها في كل طريقة: اعرف عدد الـSets، وطلّع منه الـIndex، وقص العنوان من اليمين.",
    "answer": "24 address bits; 4 offset bits; 4,096 lines.\nThe offset value is CH in every method.",
    "shared": [
      {
        "title": "طول العنوان",
        "why": "16 MB هي 2 أس 24، وكل Byte ليها عنوان.",
        "tex": "A=24\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines والـOffset",
        "why": "اقسم حجم الـCache على حجم الـBlock. والـBlock 16 bytes، يعني 2 أس 4.",
        "tex": "L=\\frac{65536}{16}=4096;\\quad O=4"
      }
    ],
    "parts": [
      {
        "label": "Direct",
        "rule": "كل Line لوحدها، فعدد الـSets هو عدد الـLines.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 4096; T/I/O widths: 8/12/4 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 1AH; index 2B3H; offset CH."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "00011010 | 001010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 1; T/I/O widths: 20/0/4 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 1A2B3H; no index; offset CH."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "00011010001010110011 | — | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Four-way",
        "rule": "اقسم عدد الـLines على 4.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 1024; T/I/O widths: 10/10/4 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 68H; index 2B3H; offset CH."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "0001101000 | 1010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Two-way",
        "rule": "اقسم عدد الـLines على 2.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 2048; T/I/O widths: 9/11/4 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 34H; index 2B3H; offset CH."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "000110100 | 01010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final fields · hex values",
        "headers": [
          "Mapping",
          "Bits T/I/O",
          "Tag",
          "Index",
          "Offset"
        ],
        "rows": [
          [
            "Direct",
            "8/12/4",
            "1A",
            "2B3",
            "C"
          ],
          [
            "Fully associative",
            "20/0/4",
            "1A2B3",
            "—",
            "C"
          ],
          [
            "Four-way",
            "10/10/4",
            "68",
            "2B3",
            "C"
          ],
          [
            "Two-way",
            "9/11/4",
            "34",
            "2B3",
            "C"
          ]
        ]
      }
    ]
  },
  "external-cache-b": {
    "title": "تدريب خارجي B: من الأحجام لقيم الحقول",
    "ask": "احسب طول العنوان والـOffset وعدد الـLines. وبعدها قسّم العنوان المعطى بكل طريقة.",
    "givens": [
      [
        "Address space",
        "16 MiB · byte-addressed"
      ],
      [
        "Cache",
        "128 KiB"
      ],
      [
        "Block / line",
        "32 B"
      ],
      [
        "Address",
        "5D7A96H"
      ]
    ],
    "first": "نفس طريقة التدريب A بأرقام تانية. احسب الأحجام، وبعدها عدد الـSets لكل طريقة، وقص العنوان من اليمين.",
    "answer": "24 address bits; 5 offset bits; 4,096 lines.\nThe offset value is 16H in every method.",
    "shared": [
      {
        "title": "طول العنوان",
        "why": "16 MB هي 2 أس 24، وكل Byte ليها عنوان.",
        "tex": "A=24\\ \\mathrm{bits}"
      },
      {
        "title": "عدد الـLines والـOffset",
        "why": "اقسم حجم الـCache على حجم الـBlock. والـBlock 32 bytes، يعني 2 أس 5.",
        "tex": "L=\\frac{131072}{32}=4096;\\quad O=5"
      }
    ],
    "parts": [
      {
        "label": "Direct",
        "rule": "كل Line لوحدها، فعدد الـSets هو عدد الـLines.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 4096; T/I/O widths: 7/12/5 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 2EH; index BD4H; offset 16H."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "0101110 | 101111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "أي Line تنفع، فمفيش Index.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 1; T/I/O widths: 19/0/5 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 2EBD4H; no index; offset 16H."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "0101110101111010100 | — | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Four-way",
        "rule": "اقسم عدد الـLines على 4.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 1024; T/I/O widths: 9/10/5 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag BAH; index 3D4H; offset 16H."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "010111010 | 1111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Two-way",
        "rule": "اقسم عدد الـLines على 2.",
        "steps": [
          {
            "title": "عرض كل حقل",
            "why": "الـIndex من عدد الـSets، والباقي من العنوان هو الـTag.",
            "line": "Sets 2048; T/I/O widths: 8/11/5 bits."
          },
          {
            "title": "القيم بالـHex",
            "why": "قص العنوان من اليمين: الـOffset، وبعده الـIndex، والباقي Tag.",
            "line": "Tag 5DH; index 3D4H; offset 16H."
          },
          {
            "title": "القيم بالـBinary",
            "why": "نفس الحقول مكتوبة bits. متشيلش الأصفار اللي في أول كل حقل.",
            "line": "01011101 | 01111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "الحسابات اللي مش بتتغيّر",
    "tables": [
      {
        "title": "Final fields · hex values",
        "headers": [
          "Mapping",
          "Bits T/I/O",
          "Tag",
          "Index",
          "Offset"
        ],
        "rows": [
          [
            "Direct",
            "7/12/5",
            "2E",
            "BD4",
            "16"
          ],
          [
            "Fully associative",
            "19/0/5",
            "2EBD4",
            "—",
            "16"
          ],
          [
            "Four-way",
            "9/10/5",
            "BA",
            "3D4",
            "16"
          ],
          [
            "Two-way",
            "8/11/5",
            "5D",
            "3D4",
            "16"
          ]
        ]
      }
    ]
  }
};
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const rich = value => window.COAVisuals.rich(value);
  const plain = value => String(value ?? '').replace(/[`*]/g, '');
  const arabic = value => String(value ?? '').split('\n').filter(Boolean).map(line => `<p dir="rtl" lang="ar" class="arch-ar">${rich(line)}</p>`).join('');
  const src = (base, value) => /^https:\/\//.test(String(value)) ? String(value) : base + String(value).replace(/^(?:\.\.\/){2}/,'');
  const pair = (en,ar) => `<span class="cw-pair"><bdi dir="ltr" lang="en">${escape(en)}</bdi>${ar?`<small class="arch-ar" lang="ar" dir="rtl">${escape(ar)}</small>`:''}</span>`;
  function answerTable(table) {
    if(!table) return '';
    return `<div class="rr-result-table cw-table" role="region" tabindex="0" aria-label="${escape(table.title)}" lang="en" dir="ltr"><table>
      <caption>${pair(table.title,table.titleAr)}</caption><thead><tr>${table.headers.map(key=>`<th scope="col">${escape(key)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map(row=>`<tr>${row.map((value,i)=>i?`<td>${escape(value)}</td>`:`<th scope="row">${escape(value)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function timeline(segments,label) {
    return `<figure class="cw-time" lang="en" dir="ltr"><figcaption>${escape(label)}</figcaption><ol>${segments.map(([who,a,b])=>`<li style="flex-grow:${b-a}"><strong>${who}</strong><span>${a}–${b}</span></li>`).join('')}</ol>
      <p class="arch-ar" dir="rtl" lang="ar">الخط من الشمال لليمين: مين كان على الـCPU، ومن إمتى لإمتى.</p></figure>`;
  }
  // Render an offline, limited LaTeX vocabulary as native MathML; no CDN or image-based equations.
  function equation(tex) {
    if (!tex) return '';
    let at = 0;
    const symbols = {times:'×',div:'÷',approx:'≈',mu:'μ',quad:' ',cdot:'·',le:'≤',ge:'≥'};
    function argument() {
      if (tex[at] === '{') { at++; const html = row(); if (tex[at] === '}') at++; return html; }
      return atom();
    }
    function atom() {
      const char = tex[at++];
      if (char === undefined) return '';
      if (char === '\\') {
        const cmd = /^[A-Za-z]+/.exec(tex.slice(at))?.[0] || tex[at++] || '';
        if (/^[A-Za-z]+$/.test(cmd)) at += cmd.length;
        if (cmd === 'frac') return `<mfrac>${argument()}${argument()}</mfrac>`;
        if (cmd === 'log') return '<mi mathvariant="normal">log</mi>';
        if (cmd === 'mathrm' || cmd === 'text') {
          if (tex[at] !== '{') return '';
          const end = tex.indexOf('}', ++at);
          const value = tex.slice(at, end < 0 ? tex.length : end).replace(/\\ /g,' ');
          at = end < 0 ? tex.length : end+1;
          return `<mtext>${escape(value)}</mtext>`;
        }
        if (cmd === ' ' || cmd === 'quad') return '<mspace width=".36em"/>';
        return `<mo>${escape(symbols[cmd] || cmd)}</mo>`;
      }
      if (/[0-9]/.test(char)) {
        const tail = /^[0-9.]*/.exec(tex.slice(at))[0];
        at += tail.length;
        return `<mn>${char}${tail}</mn>`;
      }
      if (/[A-Za-z]/.test(char)) {
        const tail = /^[A-Za-z]*/.exec(tex.slice(at))[0];
        at += tail.length;
        return `<mi>${char}${tail}</mi>`;
      }
      if (/\s/.test(char)) return '';
      return `<mo>${escape(char === '-' ? '−' : char)}</mo>`;
    }
    function row() {
      const items = [];
      while (at < tex.length && tex[at] !== '}') {
        if (tex[at] === '^' || tex[at] === '_') {
          const tag = tex[at++] === '^' ? 'msup' : 'msub';
          const name = items.pop() || '<mi></mi>';
          items.push(`<${tag}>${name}${argument()}</${tag}>`);
        } else if (tex[at] === '{') {
          items.push(argument());
        } else {
          const rendered = atom();
          if (rendered) items.push(rendered);
        }
      }
      return `<mrow>${items.join('')}</mrow>`;
    }
    return `<div class="ws-equation" dir="ltr"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block" dir="ltr"><semantics>${row()}<annotation encoding="application/x-tex">${escape(tex)}</annotation></semantics></math></div>`;
  }
  function schedule(which) {
    if (which === 'nested') return timeline([['User',0,6],['Printer',6,9],['Comm.',9,19],['Disk',19,29],['Printer',29,36],['User',36,50]],'Nested · actual CPU intervals');
    if (which === 'equal') return timeline([['User',0,6],['Printer',6,16],['Comm.',16,26],['Disk',26,36],['User',36,50]],'Equal priority · arrival order');
    if (which === 'lecture') return timeline([['User',0,10],['Printer',10,15],['Comm.',15,25],['Disk',25,35],['Printer',35,40]],'Lecture timeline · user resumes at 40');
    return '';
  }
  // One line for each step: what to do on the right, its calculation on the left.
  function stepList(steps) {
    if (!steps?.length) return '';
    return `<ol class="cw-steps ws-steps">${steps.map((step,index)=>`<li><span class="ws-step-num" aria-hidden="true">${index+1}</span>
      <div class="ws-step-text"><h6>${rich(step.title)}</h6>${arabic(step.why)}</div>
      ${step.tex || step.line ? `<div class="ws-step-result">${equation(step.tex)}${step.line ? `<p class="ws-state" lang="en" dir="ltr">${escape(step.line)}</p>` : ''}</div>` : ''}</li>`).join('')}</ol>`;
  }
  function article(item, chapter, {base='',local=false,number='',shown=[]}={}) {
    const p = teaching[item.id];
    if (!p || !chapters.includes(chapter)) return '';
    const originals = item.sources || (sources[item.id]||[]).map(([label,url])=>({label,url}));
    const ref = local ? item.id : 'p-'+item.id;
    const uid = escape(ref);
    const split = p.parts.length > 1 && p.kind !== 'sequence';
    const inputs = p.inputs || item.inputs;
    const tables = p.tables || item.tables || [];
    // A lesson shows a drawing once: with the explanation when it opens the topic, here otherwise.
    const images = [...(item.figure ? [item.figure] : []), ...window.COAVisuals.refs(item.source,item.given,item.read,item.steps)].filter(number => !shown.includes(number));
    const sourcesHtml = originals.map(s=>`<a href="${escape(src(base,s.url))}" target="_blank" rel="noopener">${escape(s.label)} ↗</a>`).join('');
    const question = `<section class="ws-question" aria-labelledby="${uid}-question"><h4 id="${uid}-question">السؤال</h4>
      ${window.COAPapers.question(item.id,base)}
      <dl class="ws-data" dir="ltr" lang="en">${p.givens.map(([a,b])=>`<div><dt>${escape(a)}</dt><dd>${escape(b)}</dd></div>`).join('')}</dl>
      ${window.COAPapers.readings[item.id]?.blocks.some(b=>b.table) ? '' : answerTable(inputs)}
      <p class="ws-ask-ar arch-ar" dir="rtl"><strong>المطلوب:</strong> ${rich(p.ask)}</p>
      ${window.COAPapers.clues(item.id)}</section>`;
    const orientation = `<section class="ws-method" aria-labelledby="${uid}-method"><h4 id="${uid}-method">طريقة الحل</h4>
      ${arabic(p.first)}${split ? `<ul>${p.parts.map(part=>`<li><b><bdi dir="auto">${rich(part.label)}</bdi></b><span class="arch-ar">${rich(part.rule)}</span></li>`).join('')}</ul>` : ''}</section>`;
    const solution = `<section class="ws-solution" aria-labelledby="${uid}-solution"><h4 id="${uid}-solution">الحل</h4>
      ${p.shared.length?`<div class="ws-shared"><h5>${rich(p.commonTitle||'المشترك بين الحالات')}</h5>${stepList(p.shared)}</div>`:''}
      ${p.parts.map((part,i)=>`<section class="ws-run" ${split?`data-case-number="${i+1}"`:''}>
        ${split || p.kind==='sequence' ? `<h5 class="ws-run-title"><bdi dir="auto">${rich(part.label)}</bdi></h5>`:''}
        ${stepList(part.steps)}${schedule(part.timeline)}</section>`).join('')}
      ${p.combine?.length?`<div class="ws-shared ws-combine"><h5>آخر خطوة</h5>${stepList(p.combine)}</div>`:''}</section>`;
    const result = `<section class="rr-case-result cw-result ws-result" aria-labelledby="${uid}-result"><h4 id="${uid}-result">الإجابة اللي تتكتب</h4>
      ${tables.map(answerTable).join('')}<div class="cw-answer" dir="ltr" lang="en">${p.answer.split('\n').map(line=>`<p>${escape(line)}</p>`).join('')}</div></section>`;
    return `<article id="${uid}" class="rr-case cw-case ws-problem" data-case-id="${escape(item.id)}" data-chapter="${chapter}">
      <header class="cw-case-head ws-title"><h3>${number?`<span class="ws-number">${escape(number)}</span>`:''}${rich(p.title)}</h3>
        <small dir="ltr" lang="en">${escape(originals[0]?.label||item.source)}</small></header>
      <div class="rr-case-body cw-body">${question}${orientation}${solution}${result}
      ${p.caution?`<p class="ws-caution arch-ar" dir="rtl"><b>خد بالك:</b> ${rich(p.caution)}</p>`:''}
      ${images.length ? `<aside class="ws-source-figure"><h4>الرسم المرتبط بالحل</h4>${window.COAVisuals.many(images,base)}</aside>` : ''}
      <footer class="cw-foot"><span>المصدر</span>${sourcesHtml}
        ${local?`<a href="../../subject.html?id=computer-architecture&amp;tab=problems#p-${escape(item.id)}">افتح في مسائل المادة ←</a>`:
        `<a href="study/arch/lesson.html?lecture=${lectureId[chapter]}${item.originAnchor?'#'+escape(item.originAnchor):''}">شرح الفصل ←</a>`}</footer></div></article>`;
  }
  const pending = new Map();
  function load(path) {
    if(!pending.has(path)) pending.set(path,new Promise((resolve,reject)=>{
      const script=document.createElement('script');script.src=path;script.onload=resolve;
      script.onerror=()=>{pending.delete(path);reject(new Error('ملف من ملفات المسائل ما فتحش.'));};document.head.append(script);
    }));
    return pending.get(path);
  }
  function collect() {
    const result = [];
    for (const ch of chapters) {
      const lesson = window.ARCH_SLIDE_LESSONS?.[String(lectureId[ch])];
      const fromChapter = (lesson?.topics||[]).flatMap(t=>(t.cases||[]).map(c=>({...c,chapter:ch,originAnchor:c.id})));
      const byId = new Map([...fromChapter,...extra.filter(c=>c.chapter===ch)].map(c=>[c.id,c]));
      for(const [name,title,ids] of families[ch]) {
        for(const id of ids) {
          const chosen = byId.get(id);
          if(chosen) result.push({...chosen,family:name,familyAr:title});
        }
      }
    }
    return result;
  }
  async function mount(host) {
    try {
      await Promise.all(['figure-guide.js','source-papers.js','data/lec-2.js','data/assigned-chapters.js','data/lec-8.js'].map(p=>load('study/arch/'+p)));
      if(!host.isConnected) return;
      const all = collect();
      const lookup = new Map(all.map(item=>[item.id,item]));
      const picker = chapters.map(ch=>`<optgroup label="Chapter ${ch} · ${escape(names[ch])}">${families[ch].flatMap(([, , ids])=>ids).map(id=>`<option value="p-${escape(id)}">${escape(plain(teaching[id].title))}</option>`).join('')}</optgroup>`).join('');
      host.innerHTML=`<header class="cw-cover ws-cover"><div><small lang="en" dir="ltr">CS221 / WORKED PROBLEMS</small><h2>مسائل المادة</h2>
        <p>${all.length.toLocaleString('ar-EG')} مسألة محلولة في ${chapters.length.toLocaleString('ar-EG')} فصول. السؤال الأول، وبعده الحل كامل من غير تقليب.</p></div>
        <label class="ws-jump" for="ws-problem-jump">روح لمسألة<select id="ws-problem-jump"><option value="">اختار من القائمة</option>${picker}</select></label></header>
        ${chapters.map(ch=>{const rows=all.filter(item=>item.chapter===ch);let pos=0;return `<section id="wb-ch-${ch}" class="cw-section ws-chapter">
          <header class="cw-section-head ws-chapter-title"><small dir="ltr" lang="en">CHAPTER ${ch}</small><h2 dir="ltr" lang="en">${escape(names[ch])}</h2><span>${rows.length.toLocaleString('ar-EG')} مسائل وأمثلة</span></header>
          ${families[ch].map(([en,ar,ids])=>`<section class="ws-family"><header><span class="ws-family-rule"></span><h3>${escape(ar)}</h3><small dir="ltr" lang="en">${escape(en)}</small></header>
            ${ids.map(id=>article(lookup.get(id),ch,{number:String(++pos).padStart(2,'0')})).join('')}</section>`).join('')}
          </section>`;}).join('')}`;
      window.COAVisuals.enable(host,'');
      const jump = host.querySelector('#ws-problem-jump');
      jump.addEventListener('change',()=>{
        const target = document.getElementById(jump.value);
        if (!target || !host.contains(target)) return;
        try { window.history.replaceState(window.history.state,'','#'+target.id); } catch { /* The current file can still scroll. */ }
        target.scrollIntoView({block:'start',behavior:'instant'});
        target.setAttribute('tabindex','-1');
        target.focus({preventScroll:true});
      });
      const target=document.getElementById(window.location.hash.slice(1));
      if(target && host.contains(target)) {
        if(target.hasAttribute('data-case-id')) jump.value=target.id;
        target.scrollIntoView({block:'start',behavior:'instant'});
      }
    } catch {
      if(host.isConnected)host.innerHTML='<p role="alert">ملف المسائل ما اتحمّلش. افتح التاب تاني أو ارجع لشرح الفصل.</p>';
    }
  }
  function inChapter(items,ch,shown=[]) {
    const present = new Map(items.map(item => [item.id,item]));
    return (families[ch] || []).map(([en,ar,ids]) => {
      const selected=ids.filter(id=>present.has(id));
      if (!selected.length) return '';
      return `<section class="ws-family"><header><h3>${escape(ar)}</h3><small dir="ltr" lang="en">${escape(en)}</small></header>
        ${selected.map(id=>article(present.get(id),ch,{base:'../../',local:true,shown})).join('')}</section>`;
    }).join('');
  }
  async function mountDoctor(host) {
    try {
      await Promise.all(['source-papers.js','figure-guide.js','data/lec-2.js','data/assigned-chapters.js','data/lec-8.js'].map(path=>load('study/arch/'+path)));
      if(!host.isConnected)return;
      const sheets=window.COAPapers.professor;
      const worked=new Map(collect().map(item=>[item.id,item]));
      const items=sheets.map(q=>{
        if(q.case)return `<section class="ds-question" id="dr-${q.number.replace(/[^A-Za-z0-9]+/g,'-')}"><h3><bdi>${q.chapter===10?'November 7 · ':'Sheet '}${escape(q.number)}</bdi> · مسألة محلولة</h3>${article(worked.get(q.case),q.chapter)}</section>`;
        const figNumbers=window.COAVisuals.refs(q.blocks);
        const attribution=q.sourceLabel || 'د. نبيل لاشين · الشيت الأصلي';
        const origin=q.sourceUrl || `materials/arch/COA_Dr_Question_Sheets.pdf#page=${q.page}`;
        return `<article class="ds-question" id="dr-${q.number.replace(/[^A-Za-z0-9]+/g,'-')}"><header><small>${escape(attribution)}</small><h3 lang="en" dir="ltr">Question ${escape(q.number)}</h3></header>
          <section class="ds-paper"><h4>السؤال زي ما اتكتب</h4>${window.COAPapers.blocks(q.blocks)}</section>
          <section class="ds-intent"><h4>المطلوب منك</h4>${arabic(q.task)}</section>
          <div class="ds-concepts">${q.pairs.map(unit => `<section class="ds-concept">
            ${unit.term ? `<h5 dir="ltr" lang="en">${escape(unit.term)}</h5>` : ''}
            <div class="ds-in-ar" dir="rtl" lang="ar"><small>بالمصري</small>${arabic(unit.ar)}</div>
            <div class="ds-in-en" dir="ltr" lang="en"><small>EXAM ANSWER</small>${unit.en.split('\n').map(line=>`<p>${escape(line)}</p>`).join('')}</div>
          </section>`).join('')}</div>${window.COAVisuals.many(figNumbers,'')}
          <footer><a href="${escape(origin)}" target="_blank" rel="noopener">${q.sourceUrl ? 'رابط التعليق المنقول' : 'الأصل · ص '+q.page} ↗</a><a href="study/arch/lesson.html?lecture=${q.lecture}#${escape(q.topic)}">شرح الجزء ←</a></footer></article>`;
      });
      const chapters=[...new Set(sheets.map(q=>q.chapter))].sort((a,b)=>a-b);
      host.innerHTML=`<header class="cw-cover ws-cover"><div><small dir="ltr">PROFESSOR’S SHEETS / CS221</small><h2>أسئلة الدكتور وإجاباتها</h2>
        <p>56 سؤال من ملف الشيت، وخمسة من تعليق محاضرة 7 نوفمبر زي ما نقلته الدفعة. كل نقطة تحتها فهمها بالمصري ثم صياغتها بالإنجليزي. الإجابات شروح مقترحة، مش نموذج تصحيح رسمي.</p></div>
        <label class="ws-jump">روح لسؤال<select data-dr-jump><option value="">اختار رقم السؤال</option>${chapters.map(ch=>`<optgroup label="${ch===10?'Chapter 10 · Nov 7 comment':'Sheet '+ch}">${sheets.filter(q=>q.chapter===ch).map(q=>`<option value="dr-${q.number.replace(/[^A-Za-z0-9]+/g,'-')}">Question ${q.number}</option>`).join('')}</optgroup>`).join('')}</select></label></header>
        ${chapters.map(ch=>`<section class="ds-chapter"><h2 dir="ltr" lang="en">${ch===10?'November 7 comment':'Sheet '+ch} · ${escape(names[ch] || 'Basic Concepts and Computer Evolution')}</h2>${items.filter((_,i)=>sheets[i].chapter===ch).join('')}</section>`).join('')}`;
      window.COAVisuals.enable(host,'');
      host.querySelector('[data-dr-jump]').addEventListener('change',event=>{
        const target=document.getElementById(event.target.value);
        if(target && host.contains(target)){try {history.replaceState(history.state,'','#'+target.id);} catch{} target.scrollIntoView({block:'start'});}
      });
      const target=document.getElementById(location.hash.slice(1));
      if(target && host.contains(target))target.scrollIntoView({block:'start'});
    } catch {
      if(host.isConnected)host.innerHTML='<a href="materials/arch/COA_Dr_Question_Sheets.pdf">افتح شيت الدكتور الأصلي</a>';
    }
  }
  window.COAWorkbook={article,collect,mount,mountDoctor,inChapter,equation,count:36};
})();
