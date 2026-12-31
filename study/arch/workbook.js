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
      "زمن المقاطعات",
      [
        "lecture-timeline",
        "sheet-39"
      ]
    ],
    [
      "Bits and buses",
      "العناوين وحجم النقل",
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
      "مقارنة طرق وضع البلوك",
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
      "متوسط زمن الوصول",
      [
        "cache-average",
        "cache-new-penalty"
      ]
    ]
  ],
  "5": [
    [
      "Memory organization",
      "الأطراف وتوسيع الذاكرة",
      [
        "chip-worked",
        "build-module"
      ]
    ]
  ],
  "7": [
    [
      "DMA transfers",
      "نقل البيانات بالـDMA",
      [
        "dma-crossings"
      ]
    ]
  ],
  "14": [
    [
      "Pipeline speedup",
      "زمن البرنامج والتسريع",
      [
        "sheet-147",
        "nine-pipeline"
      ]
    ],
    [
      "Stage timing",
      "زمن الأمر ومعدل خروج النتايج",
      [
        "pipeline-stage-clock"
      ]
    ]
  ],
  "20": [
    [
      "Instruction subcycles",
      "دورات المعالج",
      [
        "cu-fetch-example",
        "indirect-interrupt-trace"
      ]
    ],
    [
      "Execute examples",
      "تنفيذ أوامر الكتاب",
      [
        "cu-isz",
        "cu-bsa"
      ]
    ]
  ],
  "10": [
    [
      "Representation",
      "تمثيل الأعداد وفكّها",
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
      "المحاذاة في الجمع والطرح",
      [
        "fp-align"
      ]
    ]
  ]
};
  const teaching = {
  "lecture-trace": {
    "title": "مثال المحاضرة: تتبّع LOAD ثم ADD ثم STORE",
    "ask": "اكتب PC وIR وAC وحالة الذاكرة بعد الجلب، ثم بعد التنفيذ، لكل أمر من التلاتة.",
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
    "first": "لكل أمر سطرين ورا بعض، مش حلّين بديلين: في Fetch خد الأمر من عنوان PC وزوّد PC. في Execute اقرأ أول خانة للأمر وآخر تلات خانات للعنوان. كل الأرقام هنا Hex.",
    "answer": "After cycle 3: PC = 303H, IR = 2941H, AC = 0005H and M[941H] = 0005H. The instruction words and M[940H] are unchanged.",
    "shared": [],
    "parts": [
      {
        "label": "الدورة الأولى · LOAD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر الأول",
            "why": "اقرأ من 300، مش من عنوان البيانات 940. انسخ الكلمة كلها للـIR.",
            "line": "IR = 1940; PC = 301; AC = not given."
          },
          {
            "title": "Execute: حمّل القيمة في AC",
            "why": "الكود 1 يعني LOAD. روح للعنوان 940 وخد اللي جواه، مش رقم العنوان نفسه.",
            "line": "AC ← M[940] = 0003. No memory write."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الدورة التانية · ADD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات أمر الجمع",
            "why": "الـPC بيتقدّم دلوقتي. الـAC لسه محتفظ بنتيجة التحميل.",
            "line": "IR = 5941; PC = 302; AC = 0003."
          },
          {
            "title": "Execute: اجمع في AC بس",
            "why": "بنضيف محتوى المكان للـAC. مفيش حاجة اتكتبت في الذاكرة لسه.",
            "line": "AC ← 0003H + 0002H = 0005H. M[941] is still 0002H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الدورة التالتة · STORE",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات أمر الكتابة",
            "why": "جلب STORE لسه مش كتابة. القيمة القديمة في الذاكرة تفضل زي ما هي لحد التنفيذ.",
            "line": "IR = 2941; PC = 303; AC = 0005."
          },
          {
            "title": "Execute: انسخ الناتج للذاكرة",
            "why": "اكتب اللي في AC في المكان 941. النسخ ما بيمسحش AC.",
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
    "title": "مسألة الدكتور 3.8: اكتب الحالة بعد كل Fetch وExecute",
    "ask": "اكتب PC وIR وAC وحالة الذاكرة بعد الجلب، ثم بعد التنفيذ، لكل أمر من التلاتة.",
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
    "first": "لكل أمر سطرين ورا بعض، مش حلّين بديلين: في Fetch خد الأمر من عنوان PC وزوّد PC. في Execute اقرأ أول خانة للأمر وآخر تلات خانات للعنوان. كل الأرقام هنا Hex.",
    "answer": "After cycle 3: PC = 218H, IR = 4401H, AC = 101AH and M[401H] = 101AH. The instruction words and M[400H] are unchanged.",
    "shared": [],
    "parts": [
      {
        "label": "الدورة الأولى · LOAD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات الأمر الأول",
            "why": "اقرأ من 215، مش من عنوان البيانات 400. انسخ الكلمة كلها للـIR.",
            "line": "IR = 3400; PC = 216; AC = 0000."
          },
          {
            "title": "Execute: حمّل القيمة في AC",
            "why": "الكود 3 يعني LOAD. روح للعنوان 400 وخد اللي جواه، مش رقم العنوان نفسه.",
            "line": "AC ← M[400] = 0012. No memory write."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الدورة التانية · ADD",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات أمر الجمع",
            "why": "الـPC بيتقدّم دلوقتي. الـAC لسه محتفظ بنتيجة التحميل.",
            "line": "IR = 7401; PC = 217; AC = 0012."
          },
          {
            "title": "Execute: اجمع في AC بس",
            "why": "بنضيف محتوى المكان للـAC. مفيش حاجة اتكتبت في الذاكرة لسه. في خانة الآحاد، 2 مع 8 يدّوا A بالـHex.",
            "line": "AC ← 0012H + 1008H = 101AH. M[401] is still 1008H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "الدورة التالتة · STORE",
        "rule": "",
        "steps": [
          {
            "title": "Fetch: هات أمر الكتابة",
            "why": "جلب STORE لسه مش كتابة. القيمة القديمة في الذاكرة تفضل زي ما هي لحد التنفيذ.",
            "line": "IR = 4401; PC = 218; AC = 101A."
          },
          {
            "title": "Execute: انسخ الناتج للذاكرة",
            "why": "اكتب اللي في AC في المكان 401. النسخ ما بيمسحش AC.",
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
    "title": "فاينل ديسمبر: إمتى نقول دي القيم النهائية؟",
    "ask": "المطلوب الأول تتبّع أول أمرين. بعد كده اكتب القيم وحدّد هل وقفت بعد أمرين ولا كملت الأربع.",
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
    "first": "دي نقطتا توقف في نفس البرنامج، مش جدول أكواد جديد. كل Fetch يزوّد PC، وكل Execute يغيّر الوجهة اللي الأمر محددها.",
    "answer": "After two: PC 502, IR 3801, MAR 801, AC 0007, M[803] 0001. After four: PC 504, IR 1803, MAR 803, AC 000C, M[803] 000C. All values are hexadecimal.",
    "shared": [],
    "parts": [
      {
        "label": "بعد أول أمرين",
        "rule": "ده مكان الوقوف لو السؤال حدّد أول دورتين؛ لسه ما وصلناش لأمر STORE.",
        "steps": [
          {
            "title": "1 · Fetch من عنوان PC",
            "why": "لأن السؤال قال إن PC يبدأ عند 500، حط 500 في MAR واقرا الصف ده. الـWord هي 2800؛ تنسخ للـIR، والـPC يشاور على 501.",
            "line": "MAR ← 500; IR ← M[500] = 2800; PC ← 501."
          },
          {
            "title": "2 · فك 2800 ونفّذ LOAD",
            "why": "أول خانة 2 تعادل 0010 من الجدول، والتلاتة الباقيين عنوان 800. نغيّر MAR لـ800 ونقرأ المحتوى 0004 في AC.",
            "line": "MAR ← 800; AC ← M[800] = 0004. IR remains 2800."
          },
          {
            "title": "3 · Fetch الأمر التاني",
            "why": "الـPC اللي جهزناه هو 501. من صف 501 ناخد 3801. الـAC هنا ما اتغيّرش عشان لسه بنجيب الأمر.",
            "line": "MAR ← 501; IR ← M[501] = 3801; PC ← 502; AC = 0004."
          },
          {
            "title": "4 · فك 3801 ونفّذ ADD",
            "why": "3 تعادل 0011 وهي ADD. وجّه MAR إلى 801، واقرأ 0003، وضيفها للـ0004. لحد هنا مفيش STORE عشان يغيّر 803.",
            "line": "MAR ← 801; AC ← 0004H + 0003H = 0007H; M[803] = 0001H."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "بعد البرنامج كله",
        "rule": "كمّل من حالة أول أمرين. كلمة final لو تخص الأربع هتتضمن أثر STORE.",
        "steps": [
          {
            "title": "5 · Fetch الأمر عند 502",
            "why": "ناخد 3802 من الصف 502 ونقدّم PC لـ503. دي بداية الجزء الإضافي لو المقصود نهاية البرنامج كله.",
            "line": "MAR ← 502; IR ← 3802; PC ← 503."
          },
          {
            "title": "6 · اجمع محتوى 802",
            "why": "الكود 3 تاني. آخر تلات خانات بيدلّوا على 802، ومحتواه 0005. سبعة وخمسة يدّوا C بالـHex.",
            "line": "MAR ← 802; AC ← 0007H + 0005H = 000CH."
          },
          {
            "title": "7 · Fetch الأمر عند 503",
            "why": "نقرا 1803 في IR. بعد الجلب PC يبقى 504، ولسه مافيش كتابة لحد التنفيذ.",
            "line": "MAR ← 503; IR ← 1803; PC ← 504."
          },
          {
            "title": "8 · نفّذ STORE واقفل الجدول",
            "why": "1 تعادل 0001 يعني Store AC into memory. حط 803 في MAR واكتب قيمة AC هناك. الـAC يفضل محتفظ بنفسها.",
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
    "title": "مثال المحاضرة: إمتى يرجع الـUser بعد المقاطعات؟",
    "ask": "حدّد مين اشتغل في كل فترة وإمتى نرجع للـUser Program. مش مطلوب وقت نهاية البرنامج.",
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
    "first": "الرقم الأكبر هنا أولوية أعلى. عند كل وصول، قارن الجديد باللي شغّال في اللحظة دي؛ الطلب الأقل يستنّى.",
    "answer": "Printer: 10–15 and 35–40. Communications: 15–25. Disk: 25–35. The user resumes at t = 40; its finish time is not given.",
    "shared": [],
    "parts": [
      {
        "label": "ترتيب الخدمة",
        "rule": "",
        "steps": [
          {
            "title": "من البداية لحد 15",
            "why": "الـUser اشتغل لحد 10. الطابعة بدأت عند 10 وخدت 5 من وحداتها العشرة قبل ما تتقطع.",
            "line": "0–10 User; 10–15 Printer. Printer has 5 units left."
          },
          {
            "title": "عند 15 وعند 20",
            "why": "Communications أعلى من Printer، فتبدأ فورًا. لما Disk يوصل عند 20 يكون أقل من Communications فمابيقطعهاش.",
            "line": "15–25 Communications. Disk arrives at 20 and waits."
          },
          {
            "title": "بعد 25",
            "why": "Disk أعلى من Printer المستنية؛ ياخد العشرة بتوعه، وبعدها Printer تكمل الخمسة الباقيين.",
            "line": "25–35 Disk; 35–40 Printer; User resumes at 40."
          }
        ],
        "finish": "",
        "timeline": "lecture"
      }
    ]
  },
  "sheet-39": {
    "title": "مسألة الدكتور 3.9: الأولويات المختلفة والمتساوية",
    "ask": "اكتب أول بداية وآخر نهاية لكل ISR، ثم وقت انتهاء الـUser. أعد الحل لما تبقى الأولويات متساوية.",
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
    "first": "الـCPU بيشغّل طرف واحد في اللحظة نفسها. الوصول مش معناه بداية الخدمة، وهنهمل وقت التبديل. الحالتين بيستخدموا نفس المعطيات؛ اللي هيتغير بس هو السماح بالقطع.",
    "answer": "Nested — Printer: 6/36; Communications: 9/19; Disk: 19/29. Equal priority — Printer: 6/16; Communications: 16/26; Disk: 26/36. User CPU time: 20; elapsed finish time: 50 in both. Start/end pairs are shown.",
    "shared": [],
    "parts": [
      {
        "label": "Nested · أولويات مختلفة",
        "rule": "الطلب الأعلى يقدر يقطع الـISR الحالية. اللي اتقطعت بتكمل الزمن الباقي، مش بتبدأ من الأول.",
        "steps": [
          {
            "title": "0 إلى 9: احسب اللي اتنفّذ",
            "why": "الـUser اشتغل 6؛ فاضله 14. الطابعة بدأت عند 6 واتقطعت عند 9: اشتغلت 3 وفاضلها 7.",
            "line": "User 0–6 → Printer 6–9."
          },
          {
            "title": "9 إلى 19: شغّل الأعلى",
            "why": "Communications أولويتها 6، فتاخد عشر وحدات كاملة. Disk يوصل عند 18 لكن أولويته 3، فيستنى.",
            "line": "Communications 9–19. Disk is pending at 18."
          },
          {
            "title": "19 إلى 36: خلّص الاتنين اللي مستنّيين",
            "why": "Disk أعلى من الطابعة فيشتغل الأول. بعده الطابعة تكمل السبع الباقيين.",
            "line": "Disk 19–29 → Printer 29–36."
          },
          {
            "title": "36 إلى النهاية: رجّع الـUser",
            "why": "باقي للـUser 14 وحدة. دي أول لحظة يرجع فيها بعد المقاطعات.",
            "line": "User 36–50."
          }
        ],
        "finish": "",
        "timeline": "nested"
      },
      {
        "label": "Equal · أولويات متساوية",
        "rule": "هنا مفيش طلب مساوي يقطع اللي شغّال. نفترض خدمة الطلبات المعلّقة حسب ترتيب وصولها.",
        "steps": [
          {
            "title": "سيب الطابعة تخلص",
            "why": "تبدأ عند 6 وتاخد العشرة من غير قطع عند 9. طلب Communications يفضل معلّق.",
            "line": "User 0–6 → Printer 6–16."
          },
          {
            "title": "نفّذ بترتيب الوصول",
            "why": "Communications وصل قبل Disk؛ يبدأ عند 16. Disk يوصل عند 18 ويستنى لحد 26.",
            "line": "Communications 16–26 → Disk 26–36."
          },
          {
            "title": "كمّل الـUser",
            "why": "كمية الشغل ماتغيّرتش. الـUser كان أخد 6 قبل أول مقاطعة وفاضله 14.",
            "line": "User 36–50."
          }
        ],
        "finish": "",
        "timeline": "equal"
      }
    ]
  },
  "address-bits": {
    "title": "تحويل السعة لعدد خطوط العنوان",
    "ask": "لو مدّيك السعة، احسب Address Bits. ولو مدّيك عدد الخطوط، ارجع لعدد الأماكن.",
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
    "first": "اكتب الأول وحدة العنونة. الـByte والـWord مش نفس الوحدة إلا لو الـWord فعلًا Byte واحدة.",
    "answer": "256 B → 8 bits; 4 KiB → 12 bits; 64 KiB → 16 bits (byte-addressable). Four address lines select 16 locations.",
    "shared": [],
    "parts": [
      {
        "label": "لو المعطى عدد الأماكن",
        "rule": "ابدأ من عدد الـLocations ودور على قوة الاتنين اللي بتساويه.",
        "steps": [
          {
            "title": "256 بايت",
            "why": "كل Byte لها Address، فعدد الأماكن هو 256.",
            "tex": "256=2^{8}"
          },
          {
            "title": "لما السعة تبقى بالكيلو",
            "why": "في المسائل دي KiB معناها 1024 Byte. احسب عدد البتات بعد التحويل.",
            "tex": "4\\times1024=2^{12};\\quad64\\times1024=2^{16}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو المعطى عدد خطوط العنوان",
        "rule": "اعكس العملية: كل خط بيضاعف عدد الأماكن. ماتسميهاش Bytes إلا لو الوحدة معروفة.",
        "steps": [
          {
            "title": "أربع خطوط",
            "why": "العناوين تبدأ من صفر وتنتهي عند 15؛ يعني 16 مكانًا مختلفًا.",
            "tex": "N=2^{4}=16"
          },
          {
            "title": "حدّد وحدة الناتج",
            "why": "لو كل عنوان يشاور على Word، يبقى عندك 16 Words. السعة بالـBytes تحتاج حجم الـWord.",
            "line": "Locations × bytes per location = byte capacity."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "opcode-count": {
    "title": "عدد الـOpcodes ولا عدد عناوين الذاكرة؟",
    "ask": "احسب أقصى عدد أنماط Opcode، وميّزه عن عدد أماكن الـMemory اللي نقدر نعنونها.",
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
    "first": "القانون الحسابي واحد؛ معنى النتيجة بيتغير مع اسم الحقل. أقصى عدد أنماط مش وعد إن كلها مستخدمة في الـISA.",
    "answer": "3-bit opcode: up to 8 patterns. 4-bit opcode: up to 16. A 12-bit word address selects up to 4096 words (8 KiB at two bytes per word).",
    "shared": [],
    "parts": [
      {
        "label": "لو السؤال عن Opcode",
        "rule": "الأنماط هنا بتسمّي عمليات، مش عناوين.",
        "steps": [
          {
            "title": "عدّ الأكواد",
            "why": "من 000 إلى 111 ثمان تراكيب. إضافة Bit رابعة تضاعف الحد الأقصى.",
            "tex": "2^{3}=8;\\quad 2^{4}=16"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو السؤال عن Address",
        "rule": "الأنماط هنا بتختار أماكن. هنحتاج عرض المكان لو عايزين السعة بالـBytes.",
        "steps": [
          {
            "title": "عدّ الأماكن",
            "why": "العنوان 12 bits في جهاز المحاضرة يختار Word واحدة.",
            "tex": "2^{12}=4096\\ \\mathrm{words}"
          },
          {
            "title": "حوّل للسعة",
            "why": "الـ16-bit Word فيها 2 Bytes.",
            "tex": "4096\\times2=8192\\ \\mathrm{bytes}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "bus-units": {
    "title": "سؤال عرض الباص: كام نقلة ولا كام مكان؟",
    "ask": "احسب عدد نقلات الجلب، وبعدها فسّر عرض العنوان وعرض البيانات في سؤال الورقة القديمة.",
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
    "first": "افصل بين سعة النقلة وعدد العناوين. المثالين مستقلين؛ ما تنقلش عرض الباص من الأول للتاني.",
    "answer": "Lecture: two data transfers (not necessarily two clock cycles). Old paper: 16 addressable locations; 12 data bits per transfer under the stated model.",
    "shared": [],
    "parts": [
      {
        "label": "حجم اللي هيتنقل",
        "rule": "لو المطلوب «كام Transfer؟»، اقسم طول القيمة على عدد الـBits في النقلة.",
        "steps": [
          {
            "title": "قسّم الـInstruction",
            "why": "كل نقلة تشيل 32 bits؛ محتاجين نقلتين للـ64 bits.",
            "tex": "\\frac{64}{32}=2\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "عدد الأماكن وعرض الكلمة",
        "rule": "Address Width يحسب عدد الأماكن؛ Data Width يحدد حجم النقلة الواحدة.",
        "steps": [
          {
            "title": "عدّ العناوين",
            "why": "أربع خطوط للعنوان تعمل 16 تركيبة.",
            "tex": "2^{4}=16\\ \\mathrm{locations}"
          },
          {
            "title": "اقرأ عرض البيانات",
            "why": "12 خط بيانات ينقلوا 12 bits في النقلة. الكلمة 12 bits في نموذج السؤال اللي بينقل كلمة في نقلة واحدة فقط.",
            "line": "If one location is one 12-bit word, total data capacity is 192 bits = 24 bytes."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-ways": {
    "title": "32 KiB cache: قارن Direct و4-way وFully associative",
    "ask": "افصل حقول العنوان لكل طريقة، بالترتيب Tag ثم Index ثم Offset.",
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
    "first": "حجم البلوك وسعة الكاش مش بيتغيّروا بين الحالات. احسب الـOffset وعدد الـLines مرة واحدة. اللي هيتغيّر هو عدد الأماكن اللي الـIndex لازم يختار بينها.",
    "answer": "Same block size → same offset. Compare the cases in the table; a zero-bit index means no index field.",
    "shared": [
      {
        "title": "احسب الـOffset",
        "why": "ده الجزء اللي يختار الـByte جوّه البلوك.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "احسب عدد الخطوط",
        "why": "اقسم سعة البيانات في الكاش بالـBytes على حجم الخط بالـBytes.",
        "tex": "\\frac{32768}{64}=512\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "كل بلوك له Line واحدة. الـIndex هنا يختار من كل خطوط الكاش.",
        "steps": [
          {
            "title": "احسب فهرس الخط",
            "why": "عندنا نفس عدد الخطوط اللي طلعناه فوق.",
            "tex": "I=\\log_{2}(512)=9"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-9-6=17"
          }
        ],
        "finish": "Direct mapping: tag 17 bits, index 9 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Ways. الـIndex يختار Set، وبعدها نفحص الـTags جوّاها.",
        "steps": [
          {
            "title": "احسب عدد المجموعات",
            "why": "قسّم الخطوط على عدد الـWays، مش على حجم البلوك مرة تانية.",
            "tex": "S=\\frac{512}{4}=128"
          },
          {
            "title": "احسب بتات الـSet Index",
            "why": "المطلوب عدد البتات اللي تميّز المجموعات دي.",
            "tex": "I=\\log_{2}(128)=7"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-7-6=19"
          }
        ],
        "finish": "4-way set associative: tag 19 bits, index 7 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "البلوك مسموح في أي Line. مفيش Index لأننا مش بنختار مجموعة بعينها.",
        "steps": [
          {
            "title": "شيل الـIndex",
            "why": "كل الكاش تعتبر مجموعة واحدة؛ اختيار من احتمال واحد لا يحتاج بتات.",
            "tex": "I=0"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-0-6=26"
          }
        ],
        "finish": "Fully associative: tag 26 bits, index 0 bits, offset 6 bits.",
        "timeline": ""
      }
    ],
    "commonTitle": "حسابات مشتركة بين التلات حالات",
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
    "caution": "سلايد 18 فيها مثال Modulo منفصل بكاش فيها 64 Line: البلوك 963 يروح Line 3. ما تستخدمش الـ64 بدل الـ512 في المسألة اللي فوق."
  },
  "cache-address-example": {
    "title": "سلايد 18: فكّ العنوان ACB3585E فعليًا",
    "ask": "افصل العنوان الفعلي واحسب قيمة كل حقل لكل طريقة. قيم الحقول في الإجابة بالعشري، والعنوان المعطى Hex.",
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
    "first": "حجم البلوك وسعة الكاش مش بيتغيّروا بين الحالات. احسب الـOffset وعدد الـLines مرة واحدة. اللي هيتغيّر هو عدد الأماكن اللي الـIndex لازم يختار بينها.",
    "answer": "Same block size → same offset. Compare the cases in the table; a zero-bit index means no index field.",
    "shared": [
      {
        "title": "احسب الـOffset",
        "why": "ده الجزء اللي يختار الـByte جوّه البلوك.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "احسب عدد الخطوط",
        "why": "اقسم سعة البيانات في الكاش بالـBytes على حجم الخط بالـBytes.",
        "tex": "\\frac{32768}{64}=512\\ \\mathrm{lines}"
      },
      {
        "title": "حوّل العنوان لرقم بلوك وإزاحة",
        "why": "عند قسمة العنوان على حجم البلوك، الجزء الصحيح رقم البلوك والباقي رقم الـByte.",
        "line": "Address ACB3585EH → block 45,272,417, byte offset 30."
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "كل بلوك له Line واحدة. الـIndex هنا يختار من كل خطوط الكاش.",
        "steps": [
          {
            "title": "احسب فهرس الخط",
            "why": "عندنا نفس عدد الخطوط اللي طلعناه فوق.",
            "tex": "I=\\log_{2}(512)=9"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-9-6=17"
          },
          {
            "title": "احسب قيمة الحقول",
            "why": "اقسم رقم البلوك على عدد المجموعات؛ الصحيح Tag والباقي Index. الـOffset استخرجناه من العنوان قبل كده.",
            "line": "Tag = 88,422; index = 353; offset = 30."
          }
        ],
        "finish": "Tag = 88,422; index = 353; offset = 30.",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Ways. الـIndex يختار Set، وبعدها نفحص الـTags جوّاها.",
        "steps": [
          {
            "title": "احسب عدد المجموعات",
            "why": "قسّم الخطوط على عدد الـWays، مش على حجم البلوك مرة تانية.",
            "tex": "S=\\frac{512}{4}=128"
          },
          {
            "title": "احسب بتات الـSet Index",
            "why": "المطلوب عدد البتات اللي تميّز المجموعات دي.",
            "tex": "I=\\log_{2}(128)=7"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-7-6=19"
          },
          {
            "title": "احسب قيمة الحقول",
            "why": "اقسم رقم البلوك على عدد المجموعات؛ الصحيح Tag والباقي Index. الـOffset استخرجناه من العنوان قبل كده.",
            "line": "Tag = 353,690; index = 97; offset = 30."
          }
        ],
        "finish": "Tag = 353,690; index = 97; offset = 30.",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "البلوك مسموح في أي Line. مفيش Index لأننا مش بنختار مجموعة بعينها.",
        "steps": [
          {
            "title": "شيل الـIndex",
            "why": "كل الكاش تعتبر مجموعة واحدة؛ اختيار من احتمال واحد لا يحتاج بتات.",
            "tex": "I=0"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-0-6=26"
          },
          {
            "title": "احسب قيمة الحقول",
            "why": "اقسم رقم البلوك على عدد المجموعات؛ الصحيح Tag والباقي Index. الـOffset استخرجناه من العنوان قبل كده.",
            "line": "Tag = 45,272,417; index absent; offset = 30."
          }
        ],
        "finish": "Tag = 45,272,417; index absent; offset = 30.",
        "timeline": ""
      }
    ],
    "commonTitle": "حسابات مشتركة بين التلات حالات",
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
    "title": "سلايد 21: عنوان 64 bits وكاش 8 MiB",
    "ask": "افصل حقول العنوان لكل طريقة، بالترتيب Tag ثم Index ثم Offset.",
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
    "first": "حجم البلوك وسعة الكاش مش بيتغيّروا بين الحالات. احسب الـOffset وعدد الـLines مرة واحدة. اللي هيتغيّر هو عدد الأماكن اللي الـIndex لازم يختار بينها.",
    "answer": "Same block size → same offset. Compare the cases in the table; a zero-bit index means no index field.",
    "shared": [
      {
        "title": "احسب الـOffset",
        "why": "ده الجزء اللي يختار الـByte جوّه البلوك.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "احسب عدد الخطوط",
        "why": "اقسم سعة البيانات في الكاش بالـBytes على حجم الخط بالـBytes.",
        "tex": "\\frac{8388608}{64}=131072\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "كل بلوك له Line واحدة. الـIndex هنا يختار من كل خطوط الكاش.",
        "steps": [
          {
            "title": "احسب فهرس الخط",
            "why": "عندنا نفس عدد الخطوط اللي طلعناه فوق.",
            "tex": "I=\\log_{2}(131072)=17"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=64-17-6=41"
          }
        ],
        "finish": "Direct mapping: tag 41 bits, index 17 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "8-way set associative",
        "rule": "كل Set فيها 8 Ways. الـIndex يختار Set، وبعدها نفحص الـTags جوّاها.",
        "steps": [
          {
            "title": "احسب عدد المجموعات",
            "why": "قسّم الخطوط على عدد الـWays، مش على حجم البلوك مرة تانية.",
            "tex": "S=\\frac{131072}{8}=16384"
          },
          {
            "title": "احسب بتات الـSet Index",
            "why": "المطلوب عدد البتات اللي تميّز المجموعات دي.",
            "tex": "I=\\log_{2}(16384)=14"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=64-14-6=44"
          }
        ],
        "finish": "8-way set associative: tag 44 bits, index 14 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "البلوك مسموح في أي Line. مفيش Index لأننا مش بنختار مجموعة بعينها.",
        "steps": [
          {
            "title": "شيل الـIndex",
            "why": "كل الكاش تعتبر مجموعة واحدة؛ اختيار من احتمال واحد لا يحتاج بتات.",
            "tex": "I=0"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=64-0-6=58"
          }
        ],
        "finish": "Fully associative: tag 58 bits, index 0 bits, offset 6 bits.",
        "timeline": ""
      }
    ],
    "commonTitle": "حسابات مشتركة بين التلات حالات",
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
    "title": "سلايد 21: ذاكرة 4 GiB وكاش 64 KiB",
    "ask": "افصل حقول العنوان لكل طريقة، بالترتيب Tag ثم Index ثم Offset.",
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
    "first": "حجم البلوك وسعة الكاش مش بيتغيّروا بين الحالات. احسب الـOffset وعدد الـLines مرة واحدة. اللي هيتغيّر هو عدد الأماكن اللي الـIndex لازم يختار بينها.",
    "answer": "Same block size → same offset. Compare the cases in the table; a zero-bit index means no index field.",
    "shared": [
      {
        "title": "احسب الـOffset",
        "why": "ده الجزء اللي يختار الـByte جوّه البلوك.",
        "tex": "\\log_{2}(64)=6\\ \\mathrm{bits}"
      },
      {
        "title": "احسب عدد الخطوط",
        "why": "اقسم سعة البيانات في الكاش بالـBytes على حجم الخط بالـBytes.",
        "tex": "\\frac{65536}{64}=1024\\ \\mathrm{lines}"
      }
    ],
    "parts": [
      {
        "label": "Direct mapping",
        "rule": "كل بلوك له Line واحدة. الـIndex هنا يختار من كل خطوط الكاش.",
        "steps": [
          {
            "title": "احسب فهرس الخط",
            "why": "عندنا نفس عدد الخطوط اللي طلعناه فوق.",
            "tex": "I=\\log_{2}(1024)=10"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-10-6=16"
          }
        ],
        "finish": "Direct mapping: tag 16 bits, index 10 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "4-way set associative",
        "rule": "كل Set فيها 4 Ways. الـIndex يختار Set، وبعدها نفحص الـTags جوّاها.",
        "steps": [
          {
            "title": "احسب عدد المجموعات",
            "why": "قسّم الخطوط على عدد الـWays، مش على حجم البلوك مرة تانية.",
            "tex": "S=\\frac{1024}{4}=256"
          },
          {
            "title": "احسب بتات الـSet Index",
            "why": "المطلوب عدد البتات اللي تميّز المجموعات دي.",
            "tex": "I=\\log_{2}(256)=8"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-8-6=18"
          }
        ],
        "finish": "4-way set associative: tag 18 bits, index 8 bits, offset 6 bits.",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "البلوك مسموح في أي Line. مفيش Index لأننا مش بنختار مجموعة بعينها.",
        "steps": [
          {
            "title": "شيل الـIndex",
            "why": "كل الكاش تعتبر مجموعة واحدة؛ اختيار من احتمال واحد لا يحتاج بتات.",
            "tex": "I=0"
          },
          {
            "title": "خد باقي العنوان للـTag",
            "why": "اطرح الـIndex والـOffset من طول العنوان.",
            "tex": "T=32-0-6=26"
          }
        ],
        "finish": "Fully associative: tag 26 bits, index 0 bits, offset 6 bits.",
        "timeline": ""
      }
    ],
    "commonTitle": "حسابات مشتركة بين التلات حالات",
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
    "caution": "لو صياغة السؤال قالت Two-way بدل Four-way، ده سؤال مختلف: 512 Set، والتقسيم 17 / 9 / 6. الأرقام اللي في الجدول تخص الطرق المكتوبة فوقه."
  },
  "cache-tiny": {
    "title": "Direct Mapping: العنوان 4 يروح أنهي Line؟",
    "ask": "حدّد الـLine والـTag للعنوان 4. افترض إن كل خط يشيل Byte واحدة.",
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
    "first": "اكتب العنوان Binary الأول، وبعدها ابدأ التقسيم من اليمين. طالما كل Line فيها Byte واحدة مفيش اختيار جوّه الخط.",
    "answer": "Address 4 = 0100₂: tag 01₂, line index 00₂ (line 0), no offset field.",
    "shared": [],
    "parts": [
      {
        "label": "فك العنوان",
        "rule": "",
        "steps": [
          {
            "title": "اكتب العنوان بأربع بتات",
            "why": "ستاشر مكان محتاجين أربع بتات. ما تشيلش الصفر في أول العنوان وإنت بتقسّم الحقول.",
            "line": "4 → 0100₂."
          },
          {
            "title": "حدّد الـIndex",
            "why": "عندنا أربع Lines؛ آخر بتّين بيختاروا واحدة منهم. مفيش Offset لأن الخط Byte واحدة.",
            "tex": "I=\\log_{2}(4)=2"
          },
          {
            "title": "اقرأ الحقلين",
            "why": "قسّم 0100 إلى 01 ثم 00. العنوان صفر يروح نفس الخط لكن بالـTag 00 بدل 01.",
            "line": "Tag 01 | line 00."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-final": {
    "title": "فاينل ديسمبر Q4.b: البلوك، عدد الخطوط، والـTag",
    "ask": "في Direct Mapping احسب حجم البلوك، ثم عدد خطوط الكاش، ثم طول الـTag.",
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
    "first": "ابدأ من الـMain Memory عشان تطلع حجم البلوك. لما تعرفه تقدر تحسب خطوط الـCache. بعد كده بس قسّم العنوان.",
    "answer": "Block size = 16 B; 64 cache lines; direct-mapped address = 3 tag bits | 6 index bits | 4 offset bits.",
    "shared": [],
    "parts": [
      {
        "label": "الحل بالترتيب",
        "rule": "",
        "steps": [
          {
            "title": "حجم البلوك",
            "why": "اقسم بيانات الذاكرة الرئيسية على عدد بلوكاتها، مش على سعة الكاش.",
            "tex": "B=\\frac{8192}{512}=16\\ \\mathrm{bytes}"
          },
          {
            "title": "عدد الخطوط",
            "why": "الـLine يشيل بلوك واحد، فاقسم سعة الكاش على الـ16 اللي طلعوا في الخطوة الأولى.",
            "tex": "L=\\frac{1024}{16}=64\\ \\mathrm{lines}"
          },
          {
            "title": "احسب عرض العنوان والحقول",
            "why": "8192 مكان يحتاجوا 13 bits. الاختيار بين 64 خط يحتاج 6؛ والاختيار بين 16 Byte يحتاج 4.",
            "line": "Address 13 bits · index 6 bits · offset 4 bits."
          },
          {
            "title": "طلع الـTag",
            "why": "كل اللي فاضل بعد الـIndex والـOffset هو الـTag.",
            "tex": "T=13-6-4=3\\ \\mathrm{bits}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "jan25-cache": {
    "title": "فاينل يناير Q42–44: افحص الرقم المطبوع قبل الحل",
    "ask": "هل ينفع نكوّن 512 بلوك متساوي من الرقم المطبوع؟ ولو المقصود 8192 بدل 8096، إيه الإجابات؟",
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
    "first": "خلي الأرقام المطبوعة منفصلة عن الافتراض. ماتقرّبش حجم بلوك كسري وتتعامل معاه كأنه معطى صحيح.",
    "answer": "As printed: inconsistent for equal whole-byte blocks. Assuming 8192 B: 16 B/block, 64 lines, 3 tag bits. This is a conditional answer, not an official correction.",
    "shared": [],
    "parts": [
      {
        "label": "بالرقم المطبوع: 8096 B",
        "rule": "دي قراءة الورقة زي ما هي؛ بنختبر هل التقسيم ممكن أصلًا قبل حساب Tag.",
        "steps": [
          {
            "title": "اقسم بدون تقريب",
            "why": "الناتج مش عدد صحيح من الـBytes لكل بلوك، فمفيش تقسيم صالح بالمعطيات دي.",
            "tex": "\\frac{8096}{512}=15.8125\\ \\mathrm{bytes}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو المقصود 8192 B",
        "rule": "ده افتراض واضح يوافق الاختيارات ونسخة ديسمبر. ما تنسبش الافتراض لنموذج تصحيح رسمي.",
        "steps": [
          {
            "title": "احسب الحجم والخطوط",
            "why": "اعمل نفس قسمة ديسمبر، ثم استخدم حجم البلوك في الكاش.",
            "tex": "B=\\frac{8192}{512}=16;\\quad L=\\frac{1024}{16}=64"
          },
          {
            "title": "قسّم العنوان",
            "why": "عندنا 13 بت عنوان، 6 للفهرس و4 للإزاحة.",
            "tex": "T=13-6-4=3"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cache-average": {
    "title": "متوسط زمن الوصول في مثال الكتاب",
    "ask": "احسب متوسط زمن القراءة بعد ما تحدّد الزمن الكلي لكل احتمال. ثم حدّد الزمن لو كل الطلبات Hits.",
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
    "first": "دي مش طريقتين نختار واحدة منهم. الطلب الواحد يا Hit يا Miss، والمتوسط لازم يحسب مساهمة الاتنين.",
    "answer": "Average = 0.015 μs = 15 ns. At 100% hits the mean is the L1 hit time (0.01 μs in this example).",
    "shared": [],
    "parts": [
      {
        "label": "Hit · لقينا الكلمة",
        "rule": "هندفع زمن المستوى الأول بس؛ نوزنه بنسبة الـHits.",
        "steps": [
          {
            "title": "احسب مساهمة الـHits",
            "why": "الزمن ده يتدفع للفرع السريع، مش للطلبات كلها لو بتستخدم طريقة الفرعين.",
            "tex": "0.95\\times0.01=0.0095\\ \\mu\\mathrm{s}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Miss · احتجنا المستوى التاني",
        "rule": "هنا تكلفة الـMiss إضافية. اجمعها مع زمن الفحص مرة واحدة، وبعدين استخدم نسبة الـMisses.",
        "steps": [
          {
            "title": "كوّن زمن الـMiss الكلي",
            "why": "لو السؤال كتبه بالفعل total، استخدمه كما هو وما تضيفش زمن البحث تاني.",
            "tex": "0.01+0.10=0.11\\ \\mu\\mathrm{s}"
          },
          {
            "title": "احسب مساهمة الـMisses",
            "why": "نسبة الـMisses هي اللي فاضلة من نسبة الـHits.",
            "tex": "0.05\\times0.11=0.0055\\ \\mu\\mathrm{s}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "اجمع المساهمتين",
        "why": "راجع إن المتوسط بين زمن الـHit وزمن الـMiss. كل ما نسبة الـHits تعلى، المتوسط يقرب من زمن المستوى الأول.",
        "tex": "0.0095+0.0055=0.015\\ \\mu\\mathrm{s}"
      }
    ],
    "caution": "في سؤال فاينل يناير الـHit Ratio هي 100%، فمفيش مساهمة لفرع الـMiss خالص: اختار زمن الكاش بس."
  },
  "cache-new-penalty": {
    "title": "زمن الـMiss الكلي ولا العقوبة الإضافية؟",
    "ask": "احسب متوسط زمن القراءة بعد ما تحدّد الزمن الكلي لكل احتمال.",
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
    "first": "دي مش طريقتين نختار واحدة منهم. الطلب الواحد يا Hit يا Miss، والمتوسط لازم يحسب مساهمة الاتنين.",
    "answer": "Average = 28 ns. A miss takes 100 ns in total, not 110 ns.",
    "shared": [],
    "parts": [
      {
        "label": "Hit · لقينا الكلمة",
        "rule": "هندفع زمن المستوى الأول بس؛ نوزنه بنسبة الـHits.",
        "steps": [
          {
            "title": "احسب مساهمة الـHits",
            "why": "الزمن ده يتدفع للفرع السريع، مش للطلبات كلها لو بتستخدم طريقة الفرعين.",
            "tex": "0.8\\times10=8\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Miss · احتجنا المستوى التاني",
        "rule": "هنا تكلفة الـMiss إضافية. اجمعها مع زمن الفحص مرة واحدة، وبعدين استخدم نسبة الـMisses.",
        "steps": [
          {
            "title": "كوّن زمن الـMiss الكلي",
            "why": "لو السؤال كتبه بالفعل total، استخدمه كما هو وما تضيفش زمن البحث تاني.",
            "tex": "10+90=100\\ \\mathrm{ns}"
          },
          {
            "title": "احسب مساهمة الـMisses",
            "why": "نسبة الـMisses هي اللي فاضلة من نسبة الـHits.",
            "tex": "0.2\\times100=20\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "اجمع المساهمتين",
        "why": "راجع إن المتوسط بين زمن الـHit وزمن الـMiss. كل ما نسبة الـHits تعلى، المتوسط يقرب من زمن المستوى الأول.",
        "tex": "8+20=28\\ \\mathrm{ns}"
      }
    ]
  },
  "chip-worked": {
    "title": "شريحة DRAM: كام عنوان وكام Pin؟",
    "ask": "احسب عدد الأماكن، وعدد بتات العنوان المنطقي، وعدد Address Pins الفعلية، والسعة.",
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
    "first": "عدّ الأماكن الأول. بعد كده اسأل: العنوان كله بيتبعت في نفس الوقت ولا على مرحلتين؟",
    "answer": "4,194,304 words × 4 bits = 16 Mibit = 2 MiB. Logical address: 22 bits; physical address pins: 11. There are 4 data pins.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "عدّ الأماكن",
            "why": "كل Row بتتقاطع مع كل Column. كل تقاطع عنده Word من أربع Bits.",
            "tex": "N=2048\\times2048=2^{22}\\ \\mathrm{words}"
          },
          {
            "title": "فرّق بين البتات والأطراف",
            "why": "الصف محتاج 11 bits والعمود 11 كمان. RAS يمسك الصف، ثم CAS يمسك العمود على نفس الأطراف.",
            "line": "22 logical address bits, sent over 11 physical address pins."
          },
          {
            "title": "احسب السعة",
            "why": "اضرب عدد الأماكن في أربع Bits لكل مكان. اقسم على 8 لو عايز Bytes.",
            "tex": "2^{22}\\times4\\ \\mathrm{bits}=2^{21}\\ \\mathrm{bytes}=2\\ \\mathrm{MiB}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "build-module": {
    "title": "ابني 1M×8 من شرائح 256K×1",
    "ask": "حدّد عدد الشرائح اللي تشتغل مع بعض، وعدد المجموعات، وإزاي يتوزّع العنوان.",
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
    "first": "قسّم المطلوب لبُعدين، مش حالتين بديلين: Width يعني كام بت للكلمة، وDepth يعني كام كلمة لها عنوان.",
    "answer": "Use 8 chips per group and 4 groups: 32 chips total. Address split: 2 group-select bits and 18 within-group bits.",
    "shared": [],
    "parts": [
      {
        "label": "الحل",
        "rule": "",
        "steps": [
          {
            "title": "زوّد العرض",
            "why": "كل شريحة تطلع بت واحدة، فوصّل ثماني شرائح على نفس العنوان عشان يعملوا كلمة 8 bits.",
            "tex": "\\frac{8}{1}=8\\ \\mathrm{chips\\ per\\ group}"
          },
          {
            "title": "زوّد العمق",
            "why": "المجموعة دلوقتي 256K×8. محتاج أربع مجموعات بالشكل ده عشان توصل لـ1M×8.",
            "tex": "\\frac{2^{20}}{2^{18}}=4\\ \\mathrm{groups}"
          },
          {
            "title": "احسب العدد وقسّم العنوان",
            "why": "العنوان جوّه الـ256K محتاج 18 bit. أعلى بتّين يختاروا واحدة من الأربع مجموعات.",
            "tex": "8\\times4=32\\ \\mathrm{chips};\\quad 18+2=20\\ \\mathrm{address\\ bits}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "dma-crossings": {
    "title": "DMA: عدّ عبور البيانات على System Bus",
    "ask": "أربع Words داخلة من جهاز للذاكرة. احسب عدد نقلات الـPayload على الـSystem Bus لكل توصيل.",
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
    "first": "السؤال مش عن عدد الـClock Cycles ولا عدد المقاطعات. حط صباعك على الباص المقصود وعدّ كام مرة كل Word تعدّي عليه.",
    "answer": "Separate DMA and I/O modules: 8 system-bus payload transfers. Integrated DMA/I/O or a separate I/O bus: 4 transfers on the system bus.",
    "shared": [],
    "parts": [
      {
        "label": "DMA وI/O منفصلين على نفس الباص",
        "rule": "الـWord تعدّي مرة من الـI/O للـDMA، ومرة تانية من الـDMA للـMemory على نفس الـSystem Bus.",
        "steps": [
          {
            "title": "عدّ النقلتين لكل Word",
            "why": "عندنا أربع كلمات، وكل كلمة بتعدّي مرتين على الطريق اللي بنحسبه.",
            "tex": "4\\times2=8\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "DMA مدمج مع I/O",
        "rule": "النقلة الأولى جوّه الوحدة. بس النقلة من الوحدة للـMemory بتعدّي على الـSystem Bus.",
        "steps": [
          {
            "title": "احسب عبور الباص الخارجي",
            "why": "لكل Word عبور واحد للمسار المطلوب.",
            "tex": "4\\times1=4\\ \\mathrm{transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "باص I/O مستقل",
        "rule": "النقلة بين الجهاز والـDMA موجودة، لكنها ماشية على باص مختلف. ما تدخلهاش في عدّ الـSystem Bus.",
        "steps": [
          {
            "title": "احسب على المسار المسمّى فقط",
            "why": "هيطلع نفس عدد الحالة المدمجة، لكن السبب هنا وجود طريق تاني.",
            "tex": "4\\times1=4\\ \\mathrm{system\\ bus\\ transfers}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "sheet-147": {
    "title": "مسألة 14.7 وسؤال الميد: احسب Pipeline Speedup",
    "ask": "احسب زمن نفس البرنامج من غير Pipeline ومع Pipeline، وبعدين احسب التسريع.",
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
    "first": "الـSpeedup محتاج زمنين لنفس كمية الشغل. ما تعتبرش إن أول نتيجة بتطلع من أول Tick لمجرد إن معدل الإصدار واحدة كل Tick.",
    "answer": "Nonpipelined time = 3 ms. Pipelined time = 0.6000016 ms. Speedup ≈ 4.999987×, just below 5×.",
    "shared": [
      {
        "title": "حوّل التردد لفترة",
        "why": "اقلب التردد. هنا هنستخدم النانوثانية عشان التحويل يبقى واضح.",
        "tex": "T=\\frac{1}{2.5\\times10^{9}}\\ \\mathrm{s}=0.4\\ \\mathrm{ns}"
      }
    ],
    "parts": [
      {
        "label": "Nonpipelined · من غير تداخل",
        "rule": "كل Instruction لازم تخلص المراحل الخمسة قبل ما ندخل اللي بعدها.",
        "steps": [
          {
            "title": "احسب الدورات",
            "why": "عدد الأوامر في خمس دورات لكل أمر.",
            "tex": "C=1500000\\times5=7500000"
          },
          {
            "title": "حوّل لزمن",
            "why": "اضرب في زمن النبضة، وبعدين حوّل من ns لـms.",
            "tex": "7500000\\times0.4\\ \\mathrm{ns}=3\\ \\mathrm{ms}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Pipelined · مع التداخل",
        "rule": "أول نتيجة تستنى خمس مراحل. بعد كده كل دورة إضافية تكمل أمر واحد في النموذج المثالي.",
        "steps": [
          {
            "title": "احسب الدورات مع الملء",
            "why": "خمس دورات للأولى والباقي عددهم أقل من الإجمالي بواحد.",
            "tex": "C=5+(1500000-1)=1500004"
          },
          {
            "title": "حوّل لزمن",
            "why": "نفس زمن الـClock مستخدم في المقارنة.",
            "tex": "1500004\\times0.4\\ \\mathrm{ns}=0.6000016\\ \\mathrm{ms}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "زمن النبضة واحد في الحالتين",
    "combine": [
      {
        "title": "احسب الـSpeedup",
        "why": "اقسم الزمن الأبطأ على الأسرع. دي نسبة، مش وحدة زمن.",
        "tex": "S=\\frac{3}{0.6000016}\\approx4.999987"
      }
    ]
  },
  "nine-pipeline": {
    "title": "9 أوامر و6 مراحل: إمتى يخلص الأمر التاسع؟",
    "ask": "اقرا زمن أول وآخر نتيجة، وقارن بزمن تنفيذ التسعة من غير تداخل.",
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
    "first": "التسعة عدد أوامر، والستة طول طريق الأمر الواحد. دول رقمين مختلفين؛ لازم تختار طريقة تشغيلهم قبل ما تضرب أو تجمع.",
    "answer": "Pipelined: 14T; nonpipelined: 54T; speedup = 54/14 ≈ 3.86×. For two ideal stages, the finite-program ratio is 2n/(n+1), approaching 2×.",
    "shared": [],
    "parts": [
      {
        "label": "من غير Pipeline",
        "rule": "شغل أمر واحد في المرة؛ عدّ كل مراحله قبل اللي بعده.",
        "steps": [
          {
            "title": "عدّ أزمنة المراحل",
            "why": "9 أوامر وست مراحل لكل واحد.",
            "tex": "T_{serial}=9\\times6T=54T"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "مع Pipeline مثالي",
        "rule": "امشِ على صف أول أمر، وبعدها عدّ كام أمر لسه محتاج يخرج.",
        "steps": [
          {
            "title": "حدّد نهاية التاسع",
            "why": "أول نتيجة عند نهاية الدورة السادسة، والتمنية الباقيين يحتاجوا تمن دورات زيادة.",
            "tex": "T_{pipe}=(6+9-1)T=14T"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "combine": [
      {
        "title": "قارن نفس البرنامج",
        "why": "اقسم الزمنين بعد ما تتأكد إنك استخدمت نفس T.",
        "tex": "S=\\frac{54T}{14T}\\approx3.86"
      }
    ],
    "caution": "في صياغة الورقة القديمة عن مرحلتين: اتنين هو الحد المثالي لبرنامج طويل، مش ضمان لأمر واحد أو لبرنامج فيه Stalls."
  },
  "pipeline-stage-clock": {
    "title": "أزمنة مراحل مختلفة: أول نتيجة ولا النتايج بعدها؟",
    "ask": "احسب فترة الساعة، ثم زمن أول نتيجة، ثم المسافة الزمنية بين نتيجتين بعد الملء.",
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
    "first": "الساعتين مش مختلفتين؛ ده نفس الجهاز. اللي بيتغيّر هو إيه اللي بنقيسه: مرور أمر كامل ولا الفرق بين اكتمال أمرين.",
    "answer": "Clock period: 6 ns. First-result latency: 18 ns. Steady-state result interval: 6 ns.",
    "shared": [
      {
        "title": "اختار أبطأ مرحلة",
        "why": "كل مرحلة لازم تخلص قبل الحافة التالية، فخد 5 ns مش المتوسط، وضيف 1 ns للـLatch.",
        "tex": "T=5+1=6\\ \\mathrm{ns}"
      }
    ],
    "parts": [
      {
        "label": "Latency · زمن أمر واحد",
        "rule": "تابع نفس الـInstruction من دخولها لأول مرحلة لحد ما تخرج من الثالثة.",
        "steps": [
          {
            "title": "عدّ ثلاث دورات",
            "why": "الأمر محتاج يعبر التلات مراحل.",
            "tex": "3\\times6=18\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Result interval · بعد الملء",
        "rule": "دلوقتي فيه أوامر مختلفة شغالة في نفس الوقت. بنقيس الزمن بين نتيجتين مش رحلة أمر كامل.",
        "steps": [
          {
            "title": "عدّ دورة واحدة بين النتايج",
            "why": "من غير Stalls ينتج أمر كامل عند نهاية كل Tick.",
            "tex": "1\\times6=6\\ \\mathrm{ns}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "احسب فترة الساعة مرة واحدة"
  },
  "cu-fetch-example": {
    "title": "Fetch: من عنوان في PC لأمر جاهز في IR",
    "ask": "اكتب النقلات في t1 وt2 وt3 بالترتيب. استخدم أرقام الإشارات الخاصة بجدول 20.1 فقط.",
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
    "first": "قبل كتابة أي C اسأل: القيمة موجودة فين ورايحة فين؟ العنوان يسبق قراية المحتوى، والقراية تسبق فكّ الأمر.",
    "answer": "t1: MAR ← PC. t2: MBR ← M[MAR] and PC advances. t3: IR ← MBR. The named paths are C2, C5/CR and C4 in the supplied datapath.",
    "shared": [],
    "parts": [
      {
        "label": "ثلاث نبضات بالترتيب",
        "rule": "",
        "steps": [
          {
            "title": "t1 · اختار مكان القراية",
            "why": "انسخ عنوان الـInstruction من PC للـMAR. في جدول الكتاب ده المسار C2.",
            "line": "MAR ← PC."
          },
          {
            "title": "t2 · اقرأ وجهّز الجاي",
            "why": "العنوان بقى ثابت في MAR. ينفع نقرا الـWord وفي نفس الفترة نزوّد PC لو المسارات مستقلة زي نموذج الكتاب.",
            "line": "MBR ← M[MAR] (C5, CR); PC ← PC + instruction increment."
          },
          {
            "title": "t3 · ثبّت الأمر",
            "why": "دلوقتي MBR جاهز. انقل المحتوى للـIR عشان الـControl Unit تقدر تفكّه.",
            "line": "IR ← MBR (C4)."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "cu-isz": {
    "title": "ISZ X: إيه الثابت وإيه اللي بيتغيّر مع الصفر؟",
    "ask": "زوّد M[X] بواحد، واكتب الناتج. حدّد إمتى نتخطّى الأمر التالي.",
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
    "first": "الشرط يخص تخطّي الأمر بس. القراية والزيادة والكتابة بيحصلوا سواء الناتج صفر أو غير صفر.",
    "answer": "Both outcomes store the incremented value in M[X]. Only a zero result advances PC by one extra instruction.",
    "shared": [
      {
        "title": "t1 وt2 · هات القيمة",
        "why": "حدد X وبعدين اقرأ محتواه في الـMBR.",
        "line": "t1: MAR ← X.   t2: MBR ← M[MAR]."
      },
      {
        "title": "t3 وt4 · احسب واكتب",
        "why": "زوّد القيمة في MBR ثم اكتبها في الذاكرة. عند t4 نفحص نفس القيمة المحدّثة.",
        "line": "t3: MBR ← MBR + 1.   t4: M[MAR] ← MBR; test updated MBR."
      }
    ],
    "parts": [
      {
        "label": "لو الناتج الجديد صفر",
        "rule": "نفحص الناتج بعد الزيادة، مش القيمة القديمة داخل M[X].",
        "steps": [
          {
            "title": "تخطَّ أمر واحد",
            "why": "الـPC كان بيشاور على الأمر الجاي. في نفس t4 يسمح الاختبار بزيادة إضافية عشان نعدّيه.",
            "line": "At t4: PC ← PC + one instruction increment."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "لو الناتج الجديد مش صفر",
        "rule": "الكتابة تمت برضه، لكن مفيش Skip.",
        "steps": [
          {
            "title": "سيب الـPC في مكانه الحالي",
            "why": "الجلب اللي بعد كده يستخدم عنوان الأمر التالي بالترتيب.",
            "line": "No extra PC increment at t4."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "قبل اختبار الشرط: اقرأ، زوّد، واكتب"
  },
  "cu-bsa": {
    "title": "BSA X: احفظ عنوان الرجوع قبل القفز",
    "ask": "تتبّع مكان حفظ عنوان الرجوع، وحدّد عنوان أول أمر في الروتين.",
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
    "first": "مكان الحفظ X غير بداية الروتين. لو غيّرت PC قبل ما تحفظه هتضيّع العنوان اللي محتاج ترجعله.",
    "answer": "M[X] holds the return address. PC points to X plus one instruction increment; that is the subroutine entry in this example.",
    "shared": [],
    "parts": [
      {
        "label": "ثلاث نبضات بالترتيب",
        "rule": "",
        "steps": [
          {
            "title": "t1 · جهّز مكان الحفظ والقيمة",
            "why": "حط X في MAR، وانسخ الـPC الحالي في MBR.",
            "line": "MAR ← X; MBR ← PC."
          },
          {
            "title": "t2 · احفظ عنوان الرجوع",
            "why": "اكتب MBR في المكان X. حمّل PC بـX تحضيرًا للدخول.",
            "line": "M[X] ← MBR; PC ← X."
          },
          {
            "title": "t3 · ادخل أول أمر",
            "why": "الـWord عند X فيها العنوان المحفوظ. أول أمر حقيقي بعد خانة الحفظ.",
            "line": "PC ← X + one instruction increment."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "indirect-interrupt-trace": {
    "title": "Indirect ولا Interrupt: متابعة العنوان",
    "ask": "اكتب مسار الذاكرة في كل دورة: بنقرا عنوان لإكمال الأمر ولا بنكتب عنوان الرجوع؟",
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
    "first": "أسماء الـRegisters مشتركة، لكن الحاجة اللي منقولة واتجاه نقلها مختلفين. حل كل دورة لوحدها.",
    "answer": "Indirect: read the effective address and execute the current instruction. Interrupt: save the return PC and begin instruction fetch at the handler.",
    "shared": [],
    "parts": [
      {
        "label": "Indirect · نجيب عنوان",
        "rule": "يتطلبها الأمر الحالي لما حقل العنوان يشاور على مكان فيه العنوان الفعلي.",
        "steps": [
          {
            "title": "حضّر عنوان القراية",
            "why": "ابدأ من حقل IR مش PC. دي C8 في الرسم.",
            "line": "MAR ← IR(address)."
          },
          {
            "title": "اقرأ وبعدها حدّث حقل العنوان",
            "why": "الـWord الراجعة بتمدنا بـEffective Address. ما نستبدلش الـOpcode.",
            "line": "MBR ← M[MAR] (C5, CR); IR(address) ← MBR(address) (C4)."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Interrupt · نحفظ عنوان",
        "rule": "يتطلبها الانتقال لخدمة حدث. قبل ما الـPC يروح للـHandler لازم نحفظ مكان الاستكمال.",
        "steps": [
          {
            "title": "خد نسخة من PC ثم جهّز العنوانين",
            "why": "MBR يحفظ المحتوى القديم. MAR يختار مكان الحفظ وPC ياخد عنوان الـHandler.",
            "line": "MBR ← PC (C1); MAR ← save address; PC ← handler address."
          },
          {
            "title": "اكتب العنوان المحفوظ",
            "why": "دي Memory Write مش Read. بعدها أول Fetch يحصل من عنوان الـHandler.",
            "line": "M[MAR] ← MBR (C12, CW)."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-bias20": {
    "title": "نفس الـSignificand: إشارة العدد ولا إشارة الأس؟",
    "ask": "اكتب البت اللي تتغيّر لما علامة العدد تتبدّل، والـExponent Field لما الأس يبقى موجب أو سالب.",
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
    "first": "افصل قرارين: علامة العدد تختار s؛ الأس الحقيقي يحدد e. الـFraction واحدة في الأربع حالات.",
    "answer": "For E = +20 use e = 10010011; for E = −20 use e = 01101011. Use s = 0 for positive and 1 for negative. Fraction = 10100010000000000000000 in each case.",
    "shared": [
      {
        "title": "افصل الـFraction",
        "why": "ما تخزّنش الـ1 اللي شمال العلامة. كمّل البتات يمين بأصفار لحد 23.",
        "line": "F = 10100010000000000000000."
      }
    ],
    "parts": [
      {
        "label": "أس حقيقي موجب",
        "rule": "الـBias بتتضاف للأس حتى لو العدد نفسه سالب.",
        "steps": [
          {
            "title": "احسب الحقل",
            "why": "147 عشري تتحول لثمان بتات.",
            "tex": "e=20+127=147"
          },
          {
            "title": "اختار الإشارة",
            "why": "مع +Number البت الأول صفر، ومع −Number البت الأول واحد. باقي الحقول زي بعض.",
            "line": "Positive: 0 | 10010011 | F. Negative: 1 | 10010011 | F."
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "أس حقيقي سالب",
        "rule": "سالب 20 معناه مقياس صغير، مش لازم يبقى الـSign Bit واحد.",
        "steps": [
          {
            "title": "احسب الحقل",
            "why": "اطرح 20 من 127؛ ما تستعملش Two’s complement.",
            "tex": "e=-20+127=107"
          },
          {
            "title": "اختار علامة العدد مستقلة",
            "why": "نفس حقل الأس للموجب والسالب عند نفس E.",
            "line": "Positive: 0 | 01101011 | F. Negative: 1 | 01101011 | F."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-encode-7125": {
    "title": "فاينل يناير 2025: حوّل 0111.001 إلى Binary32",
    "ask": "اطلع الثلاث حقول، واكتب الـ32 Bits بالترتيب.",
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
    "first": "العدد معطى Binary أصلًا، فمانضيّعش وقت في تحويل من عشري. المطلوب تغيير مكان النقطة ثم تخزين الأس.",
    "answer": "0 | 10000001 | 11001000000000000000000 = 0x40E40000. The represented value is exactly 7.125.",
    "shared": [],
    "parts": [
      {
        "label": "الترميز",
        "rule": "",
        "steps": [
          {
            "title": "طبّع العدد",
            "why": "حرّك النقطة خانتين شمال عشان يبقى قبلها واحد بس. العدد موجب.",
            "line": "0111.001₂ = 1.11001₂ × 2²; s = 0."
          },
          {
            "title": "احسب الأس المخزّن",
            "why": "استخدم Bias 127؛ 129 في ثماني بتات هو 10000001.",
            "tex": "e=2+127=129"
          },
          {
            "title": "انسخ الجزء بعد النقطة",
            "why": "خد 11001 بس وكمّل أصفار لحد 23. الواحد قبل العلامة ضمني.",
            "line": "F = 11001000000000000000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-decode-finals": {
    "title": "فكّ النمط: أس مخزّن، أس حقيقي، ثم العدد",
    "ask": "حل كل ورقة ببتاتها. ماتخلطش Fraction من سنة مع Exponent من سنة تانية.",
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
    "first": "الاتنين Normal لأن حقل الأس مش كله صفر ولا كله واحد. في كل حالة: اقرا e كـUnsigned، اطرح 127، وبعدها رجّع الـHidden 1.",
    "answer": "January 2024: E = 19, significand = 1.625, value = 1.625 × 2¹⁹. January 2025: E = −76, significand = 1.125, value = 1.125 × 2⁻⁷⁶.",
    "shared": [],
    "parts": [
      {
        "label": "ورقة يناير 2024",
        "rule": "أول 1 في حقل الأس وهي 128 جزء من قيمة e الموجبة، مش بت إشارة.",
        "steps": [
          {
            "title": "فك حقل الأس",
            "why": "10010010 تساوي 146. اطرح الـBias عشان تجيب الأس الحقيقي.",
            "tex": "E=146-127=19"
          },
          {
            "title": "فك الـSignificand",
            "why": "بعد النقطة .101 يعني نصف وثمن. ابدأ بواحد لأن القيمة Normal.",
            "tex": "S=1+\\frac{1}{2}+\\frac{1}{8}=1.625"
          },
          {
            "title": "ركّب القيمة",
            "why": "الـSign صفر فالإشارة موجبة.",
            "tex": "x=1.625\\times2^{19}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "ورقة يناير 2025",
        "rule": "العدد نفسه لسه موجب؛ الحقل الأقل من الـBias هو اللي هيخلّي الأس الحقيقي سالب.",
        "steps": [
          {
            "title": "فك الأس",
            "why": "00110011 تساوي 51 بالـDecimal.",
            "tex": "E=51-127=-76"
          },
          {
            "title": "فك الـSignificand",
            "why": "بعد النقطة .001 يعني ثمن بس. ضيف الواحد الضمني.",
            "tex": "S=1+\\frac{1}{8}=1.125"
          },
          {
            "title": "ركّب القيمة",
            "why": "ده عدد موجب صغير، مش عدد سالب.",
            "tex": "x=1.125\\times2^{-76}"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-bounds": {
    "title": "حدود المدى والصفر: أي نموذج السؤال يقصده؟",
    "ask": "حدد حدود الـNormal في كل نموذج، وافصل أصغر موجب طبيعي عن أصغر موجب غير صفري في IEEE.",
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
    "first": "حجم الحقول واحد لكن أكواد الأس المتاحة للـNormals مش واحدة. ده سبب اختلاف اختر القديمة.",
    "answer": "Illustrative normal-only: 2⁻¹²⁷ to (2−2⁻²³)×2¹²⁸; no zero pattern. IEEE binary32 normals: 2⁻¹²⁶ to (2−2⁻²³)×2¹²⁷; smallest positive subnormal: 2⁻¹⁴⁹; zero has its own encoding.",
    "shared": [],
    "parts": [
      {
        "label": "Typical normal-only format",
        "rule": "استخدم كل أكواد الأس من 0 لـ255 لأعداد طبيعية، زي مثال بداية الفصل.",
        "steps": [
          {
            "title": "هات أقل وأعلى أس",
            "why": "اطرح 127 من الطرفين.",
            "line": "Emin = −127; Emax = +128."
          },
          {
            "title": "ركّب الطرفين",
            "why": "أقل Significand طبيعية واحد، وأكبرها أقل من اتنين بمقدار أصغر خطوة للـFraction.",
            "tex": "x_{min}=2^{-127};\\quad x_{max}=(2-2^{-23})\\times2^{128}"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "IEEE binary32",
        "rule": "e=0 وe=255 محجوزين. ابدأ بالـNormals، وبعدها بص على حالة الـSubnormal.",
        "steps": [
          {
            "title": "احسب طرفي المجال الطبيعي",
            "why": "آخر حقل طبيعي هو 254 مش 255، وأول واحد 1 مش صفر.",
            "tex": "x_{min}=2^{-126};\\quad x_{max}=(2-2^{-23})\\times2^{127}"
          },
          {
            "title": "احسب أصغر Subnormal",
            "why": "اختر أقل Fraction غير صفرية مع Leading Zero وأس فعال −126.",
            "tex": "2^{-23}\\times2^{-126}=2^{-149}"
          },
          {
            "title": "افحص الصفر منفصل",
            "why": "لو الأس والـFraction أصفار، يبقى Zero بالعلامة المناسبة. مفيش Hidden 1 هنا.",
            "line": "Positive zero: 0x00000000. Negative zero: 0x80000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "caution": "بعض الاختيارات القديمة بتخلط كلمة typical بحدود IEEE. اكتب فرض النموذج بدل اعتماد علامة مكتوبة بالقلم كأنها نموذج رسمي."
  },
  "fp-263": {
    "title": "263.3: نطبّع وبعدين نحدد الـFraction المطلوبة",
    "ask": "فرّق بين الـSignificand الكاملة وبين الـ23 Bits اللي بتتكتب فعلًا.",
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
    "first": "السؤال القديم ممكن يكتب significand وهو عارض اختيارات كلها Trailing Fraction Bits. وضّح في الإجابة أنهي واحد بتكتبه.",
    "answer": "Normalized value begins 1.0000011101001100110011…₂ × 2⁸. Rounded binary32: 0 | 10000111 | 00000111010011001100110 (0x4383A666).",
    "shared": [],
    "parts": [
      {
        "label": "الترميز",
        "rule": "",
        "steps": [
          {
            "title": "حدد مكان أول واحد",
            "why": "في 100000111.010011… حرّك النقطة 8 خانات شمال. الأس الحقيقي 8.",
            "line": "1.0000011101001100110011…₂ × 2⁸."
          },
          {
            "title": "اكتب الأس",
            "why": "أضف الـBias واكتب الناتج في ثماني Bits.",
            "tex": "e=8+127=135"
          },
          {
            "title": "خد البتات بعد الواحد",
            "why": "الـFraction الأصلية متكررة؛ binary32 يحتفظ بـ23 بت ويقرّب. الإشارة صفر.",
            "line": "s = 0; e = 10000111; F = 00000111010011001100110."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-align": {
    "title": "123 + 4.56: ليه نحرك الأصغر؟",
    "ask": "اكتب العددين بنفس الأس قبل ما تجمع الخانات.",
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
    "first": "لو جمعت 123 و456 مباشرة هتبقى جمعت خانات بأوزان مختلفة. خليك على الأس الأكبر صفر.",
    "answer": "After alignment, (123 + 4.56) × 10⁰ = 127.56. The aligned value of Y did not change.",
    "shared": [],
    "parts": [
      {
        "label": "المحاذاة ثم الجمع",
        "rule": "",
        "steps": [
          {
            "title": "قارن الأسين",
            "why": "الفرق بين صفر وسالب اتنين خانتين عشريتين.",
            "tex": "0-(-2)=2"
          },
          {
            "title": "حرّك Significand الأصغر يمين",
            "why": "ارفع أس Y لصفر وفي المقابل اقسم الـSignificand على 100.",
            "tex": "456\\times10^{-2}=4.56\\times10^{0}"
          },
          {
            "title": "اجمع بنفس الأس",
            "why": "دلوقتي الآحاد مع الآحاد والكسور مع الكسور.",
            "tex": "(123+4.56)\\times10^{0}=127.56"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "fp-doctor-95": {
    "title": "سؤال الدكتور: إزاي طلعنا بتات 9.5؟",
    "ask": "اكتب الـ32 Bits بالترتيب Sign ثم biased exponent ثم stored fraction.",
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
    "first": "كلمة Represent معناها المطلوب Bit Pattern، مش تقرّب الرقم ولا تكتب قيمته في Decimal مرة تانية.",
    "answer": "0 10000010 00110000000000000000000. Hex check: 0x41180000.",
    "shared": [],
    "parts": [
      {
        "label": "من القيمة للحقول",
        "rule": "",
        "steps": [
          {
            "title": "حوّل الجزء الصحيح والجزء الكسري",
            "why": "9 فيها 8 و1، فتبقى 1001. والنص هو أول خانة بعد النقطة في الثنائي.",
            "tex": "9.5_{10}=1001.1_{2}"
          },
          {
            "title": "اكتب الإشارة وطبّع العدد",
            "why": "العدد موجب فـs=0. حرّك النقطة ثلاث خانات ناحية الشمال واحتفظ بعدد النقلات كأس حقيقي.",
            "tex": "1001.1_{2}=1.0011_{2}\\times2^{3}"
          },
          {
            "title": "أضف الـBias للأس الحقيقي",
            "why": "المطلوب e المخزّن مش E. الـ130 في ثماني Bits تساوي 10000010.",
            "tex": "e=3+127=130"
          },
          {
            "title": "اكتب الـFraction واجمع الحقول",
            "why": "الواحد اللي قبل النقطة ضمني؛ خزّن 0011 فقط ثم أضف 19 صفر عشان يبقى الحقل 23 بت. دي الإجابة المنقولة عن الدكتور ومطابقة للحساب.",
            "line": "s = 0 | e = 10000010 | F = 00110000000000000000000."
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ]
  },
  "external-cache-a": {
    "title": "بنك طارق نجم · ورقة A: من نص السؤال لحقول العنوان",
    "ask": "احسب عرض العنوان والإزاحة والخطوط، وبعدها قسّم نفس العنوان حسب طريقة الـMapping.",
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
    "first": "نبدأ من الكلمتين byte-addressable وbinary units: كل عنوان لبايت واحد، وK وM قوى للاتنين. استخرج عدد الخطوط مرة واحدة قبل فصل الحالات.",
    "answer": "24 address bits; 4 offset bits; 4,096 lines. In every mapping the byte offset is CH.",
    "shared": [
      {
        "title": "عرض عنوان الذاكرة",
        "why": "16 MiB يعني 2 أس 24 بايت. كل بايت له عنوان مستقل.",
        "tex": "A=24\\ \\mathrm{bits}"
      },
      {
        "title": "احسب الخطوط والإزاحة",
        "why": "اقسم سعة الكاش على حجم الخط. الإزاحة تختار بايت داخل نفس البلوك.",
        "tex": "L=\\frac{65536}{16}=4096;\\quad O=4"
      }
    ],
    "parts": [
      {
        "label": "Direct",
        "rule": "كل بلوك له خط واحد بعينه.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 4096; T/I/O widths: 8/12/4 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 1AH; index 2B3H; offset CH."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "00011010 | 001010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "كل الخطوط مرشحة، فمفيش Index.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 1; T/I/O widths: 20/0/4 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 1A2B3H; no index; offset CH."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "00011010001010110011 | — | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Four-way",
        "rule": "أربع خطوط في كل Set.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 1024; T/I/O widths: 10/10/4 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 68H; index 2B3H; offset CH."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "0001101000 | 1010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Two-way",
        "rule": "خطين في كل Set.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 2048; T/I/O widths: 9/11/4 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 34H; index 2B3H; offset CH."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "000110100 | 01010110011 | 1100"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "استخرج اللي مش هيتغير بين الحالات",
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
    "title": "بنك طارق نجم · ورقة B: من نص السؤال لحقول العنوان",
    "ask": "احسب عرض العنوان والإزاحة والخطوط، وبعدها قسّم نفس العنوان حسب طريقة الـMapping.",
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
    "first": "نبدأ من الكلمتين byte-addressable وbinary units: كل عنوان لبايت واحد، وK وM قوى للاتنين. استخرج عدد الخطوط مرة واحدة قبل فصل الحالات.",
    "answer": "24 address bits; 5 offset bits; 4,096 lines. In every mapping the byte offset is 16H.",
    "shared": [
      {
        "title": "عرض عنوان الذاكرة",
        "why": "16 MiB يعني 2 أس 24 بايت. كل بايت له عنوان مستقل.",
        "tex": "A=24\\ \\mathrm{bits}"
      },
      {
        "title": "احسب الخطوط والإزاحة",
        "why": "اقسم سعة الكاش على حجم الخط. الإزاحة تختار بايت داخل نفس البلوك.",
        "tex": "L=\\frac{131072}{32}=4096;\\quad O=5"
      }
    ],
    "parts": [
      {
        "label": "Direct",
        "rule": "كل بلوك له خط واحد بعينه.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 4096; T/I/O widths: 7/12/5 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 2EH; index BD4H; offset 16H."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "0101110 | 101111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Fully associative",
        "rule": "كل الخطوط مرشحة، فمفيش Index.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 1; T/I/O widths: 19/0/5 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 2EBD4H; no index; offset 16H."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "0101110101111010100 | — | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Four-way",
        "rule": "أربع خطوط في كل Set.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 1024; T/I/O widths: 9/10/5 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag BAH; index 3D4H; offset 16H."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "010111010 | 1111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      },
      {
        "label": "Two-way",
        "rule": "خطين في كل Set.",
        "steps": [
          {
            "title": "اقرا عرض الحقول",
            "why": "اقسم عدد الخطوط على Ways عشان تعرف عدد المجموعات. ما تخصّصش بتات مستقلة للـWay.",
            "line": "Sets 2048; T/I/O widths: 8/11/5 bits."
          },
          {
            "title": "قصّ العنوان من اليمين",
            "why": "ابدأ بالـOffset، بعده الـIndex لو موجود، والباقي Tag. الجدول بيميز عرض الحقل عن قيمته.",
            "line": "Tag 5DH; index 3D4H; offset 16H."
          },
          {
            "title": "راجع البتات",
            "why": "اجمع الحقول جنب بعض من غير ما تحذف الأصفار البادئة جوّه كل حقل.",
            "line": "01011101 | 01111010100 | 10110"
          }
        ],
        "finish": "",
        "timeline": ""
      }
    ],
    "commonTitle": "استخرج اللي مش هيتغير بين الحالات",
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
  const arabic = value => String(value ?? '').split('\n').filter(Boolean).map(line => `<p dir="rtl" lang="ar" class="arch-ar">${escape(line).replace(/\*\*([^*]+)\*\*/g,'<mark>$1</mark>').replace(/`([^`]+)`/g,'<bdi dir="ltr">$1</bdi>')}</p>`).join('');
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
      <p class="arch-ar" dir="rtl" lang="ar">اقرا من الشمال لليمين. كل فترة بتقول مين أخد الـCPU فعلًا. رجوع نفس الاسم معناه استكمال باقي خدمته؛ الطلب الـPending مش تشغيل.</p></figure>`;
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
  const caseNames = ['الحالة الأولى','الحالة التانية','الحالة التالتة','الحالة الرابعة'];
  function stepList(steps) {
    if (!steps?.length) return '';
    return `<ol class="cw-steps ws-steps">${steps.map((step,index)=>`<li><span class="ws-step-num" aria-hidden="true">${index+1}</span><div>
      <h6>${escape(step.title)}</h6><div class="ws-step-why"><small>ليه الخطوة دي؟</small>${arabic(step.why)}</div>${equation(step.tex)}${step.line ? `<p class="ws-state" lang="en" dir="ltr">${escape(step.line)}</p>` : ''}
      </div></li>`).join('')}</ol>`;
  }
  function article(item, chapter, {base='',local=false,number=''}={}) {
    const p = teaching[item.id];
    if (!p || !chapters.includes(chapter)) return '';
    const originals = item.sources || (sources[item.id]||[]).map(([label,url])=>({label,url}));
    const ref = local ? item.id : 'p-'+item.id;
    const uid = escape(ref);
    const split = p.parts.length > 1 && p.kind !== 'sequence';
    const inputs = p.inputs || item.inputs;
    const tables = p.tables || item.tables || [];
    const images = [...(item.figure ? [item.figure] : []), ...window.COAVisuals.refs(item.source,item.given,item.read,item.steps)];
    const chapterNumber = String(chapter).padStart(2,'0');
    const sourcesHtml = originals.map(s=>`<a href="${escape(src(base,s.url))}" target="_blank" rel="noopener">${escape(s.label)} ↗</a>`).join('');
    const question = `<section class="ws-question" aria-labelledby="${uid}-question"><header><span class="ws-mark" aria-hidden="true">Q</span><h4 id="${uid}-question">السؤال</h4><small dir="ltr" lang="en">QUESTION</small></header>
      ${window.COAPapers.question(item.id,base)}
      <div class="ws-organized"><h5>المعطيات بعد ترتيبها</h5><dl class="ws-data" dir="ltr" lang="en">${p.givens.map(([a,b])=>`<div><dt>${escape(a)}</dt><dd>${escape(b)}</dd></div>`).join('')}</dl>
      ${window.COAPapers.readings[item.id]?.blocks.some(b=>b.table) ? '' : answerTable(inputs)}
      <p class="ws-ask-ar arch-ar" dir="rtl"><strong>المطلوب باختصار:</strong> ${escape(p.ask)}</p></div></section>`;
    const orientation = `<section class="ws-method" aria-labelledby="${uid}-method"><h4 id="${uid}-method">${split ? 'قبل الحل: إيه الفرق بين الحالات؟' : 'قبل الحل: الفكرة في سطر'}</h4>
      ${arabic(p.first)}${split ? `<ul>${p.parts.map((part,i)=>`<li><b>${caseNames[i]} · <bdi dir="auto">${escape(part.label)}</bdi></b><span class="arch-ar">${escape(part.rule)}</span></li>`).join('')}</ul>` : ''}</section>`;
    const solution = `<section class="ws-solution" aria-labelledby="${uid}-solution"><header><span class="ws-mark" aria-hidden="true">A</span><h4 id="${uid}-solution">الحل</h4><small dir="ltr" lang="en">WORKED SOLUTION</small></header>
      ${p.shared.length?`<div class="ws-shared"><h5>${escape(p.commonTitle||'المشترك بين الحالات')}</h5>${stepList(p.shared)}</div>`:''}
      ${p.parts.map((part,i)=>`<section class="ws-run" ${split?`data-case-number="${i+1}"`:''}>
        ${split || p.kind==='sequence' ? `<h5 class="ws-run-title">${split?`<small>${caseNames[i]}</small>`:''}<bdi dir="auto">${escape(part.label)}</bdi></h5>`:''}
        ${stepList(part.steps)}${schedule(part.timeline)}${part.finish?`<p class="ws-run-answer" dir="ltr" lang="en">${escape(part.finish)}</p>`:''}</section>`).join('')}
      ${p.combine?.length?`<div class="ws-shared ws-combine"><h5>نجمع النتيجة</h5>${stepList(p.combine)}</div>`:''}</section>`;
    const result = `<section class="rr-case-result cw-result ws-result" aria-labelledby="${uid}-result"><h4 id="${uid}-result">الإجابة اللي تتكتب في الامتحان</h4>
      ${tables.map(answerTable).join('')}<p class="cw-answer" dir="ltr" lang="en">${escape(p.answer)}</p></section>`;
    return `<article id="${uid}" class="rr-case cw-case ws-problem" data-case-id="${escape(item.id)}" data-chapter="${chapter}">
      <header class="cw-case-head ws-title"><div class="ws-idline"><span dir="ltr" lang="en">CH ${chapterNumber}${number?' / '+escape(number):''}</span><small dir="auto">${escape(originals[0]?.label||item.source)}</small></div>
        <h3>${escape(p.title)}</h3><small dir="ltr" lang="en">${escape(item.title)}</small></header>
      <div class="rr-case-body cw-body">${question}${orientation}${solution}${result}
      ${p.caution?`<p class="ws-caution arch-ar"><b>خد بالك:</b> ${escape(p.caution)}</p>`:''}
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
      const picker = chapters.map(ch=>`<optgroup label="Chapter ${ch} · ${escape(names[ch])}">${families[ch].flatMap(([, , ids])=>ids).map(id=>`<option value="p-${escape(id)}">${escape(teaching[id].title)}</option>`).join('')}</optgroup>`).join('');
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
  function inChapter(items,ch) {
    const present = new Map(items.map(item => [item.id,item]));
    return (families[ch] || []).map(([en,ar,ids]) => {
      const selected=ids.filter(id=>present.has(id));
      if (!selected.length) return '';
      return `<section class="ws-family"><header><h3>${escape(ar)}</h3><small dir="ltr" lang="en">${escape(en)}</small></header>
        ${selected.map(id=>article(present.get(id),ch,{base:'../../',local:true})).join('')}</section>`;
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
