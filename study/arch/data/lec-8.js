window.ARCH_SLIDE_LESSONS = window.ARCH_SLIDE_LESSONS || {};
window.ARCH_SLIDE_LESSONS['8'] = {
  "id": "8",
  "chapterId": "10",
  "courseId": "computer-architecture",
  "title": "Chapter 10 · Computer Arithmetic",
  "subtitle": "Computer Arithmetic",
  "subtitleAr": "حسابات الكمبيوتر وتمثيل الأعداد",
  "scope": "§10.4 only + explicit November 7 questions",
  "scopeNote": "الجزء 10.4، ومعاه من 10.5 الجمع والطرح والـOverflow بس. وفيه خمس أسئلة من تعليق الدكتور على محاضرة 7 نوفمبر زي ما الدفعة نقلته: أربعة نظري، ومسألة تحويل 9.5.",
  "bookPath": "materials/arch/Arch_Ch10_Book.pdf",
  "pdfPath": "materials/arch/Arch_Ch10_Book.pdf",
  "bookOnly": true,
  "bookOffset": 349,
  "teachingMode": "topics",
  "topics": [
    {
      "id": "fp-basics",
      "section": "10.4",
      "title": "Fields, Bias and Normalization",
      "enTitle": "Fields, Bias and Normalization",
      "titleAr": "أجزاء الرقم وإزاي بيتخزّن",
      "openingQuestion": "رقم زي 9.5 بيتخزّن إزاي في 32 bits؟",
      "intro": "اكتبه الأول Binary، هيبقى `1001.1`. وبعدها حرّك النقطة لحد ما يفضل قبلها رقم واحد، هيبقى `1.0011 × 2³`. كده معاك تلات معلومات: الرقم موجب، والأرقام المهمة 1.0011، والأس 3.\nوالـ32 bits متقسّمين على التلاتة دول: Bit واحدة للـ**Sign**، و8 bits للـ**Exponent**، و23 bits للـ**Significand**. أما الـ2 اللي بنرفعها للأس فمش بنخزّنها، لأنها واحدة في كل الأرقام.",
      "bridge": "هنبدأ بالرقم نفسه: أجزاؤه إيه، وكل جزء بيتخزّن فين.",
      "subheading": "Read three fields, not one integer",
      "subheadingAr": "ليه بنزوّد 127 على الأس؟",
      "idea": "الأس ممكن يبقى سالب، وإحنا مش عايزين نخزّن إشارة تانية. فبنزوّد عليه رقم ثابت اسمه **Bias**، وهو 127 هنا. كده الأس 3 بيتخزّن 130، والأس سالب 20 بيتخزّن 107. كلهم بقوا موجبين، وسهل نقارنهم ببعض.",
      "termTitle": "Read the concepts separately",
      "termTitleAr": "نفهم كل مصطلح لوحده",
      "terms": [
        {
          "term": "Sign bit",
          "titleAr": "إشارة الرقم كله",
          "ar": "الـBit دي بتاعة الرقم كله، مش بتاعة الأس. يعني رقم موجب وأسّه سالب، الـSign بتاعه 0 عادي. سالب الأس معناه إن الرقم صغير، مش إنه سالب.",
          "en": "The leftmost bit stores the sign of the number: 0 = positive, 1 = negative.",
          "keys": [
            "0 = positive, 1 = negative"
          ]
        },
        {
          "term": "Biased exponent",
          "titleAr": "الأس بعد ما نزوّد 127",
          "ar": "اللي متخزّن اسمه e، والأس الحقيقي اسمه E. وإنت بتخزّن زوّد 127، وإنت بتقرا اطرح 127.\nوالفايدة حاجتين: مفيش أس سالب متخزّن، والترتيب بينهم متغيّرش. فالكمبيوتر يقدر يقارن الأرقام الموجبة كأنها أرقام صحيحة عادية.",
          "en": "A fixed value, the bias, is added to the true exponent, so negative exponents are stored as unsigned integers.\nBenefit: the relative magnitudes do not change, so nonnegative floating-point numbers can be treated as integers for comparison.",
          "keys": [
            "stored as unsigned integers",
            "treated as integers for comparison"
          ],
          "math": "e=E+127;\\quad E=e-127"
        },
        {
          "term": "Normalization",
          "titleAr": "رقم واحد قبل النقطة، وهو 1",
          "ar": "نفس الرقم ممكن يتكتب بكذا شكل، فاتفقنا على شكل واحد: قبل النقطة 1 بس. لو حرّكت النقطة شمال، زوّد الأس بعدد الخانات. ولو حرّكتها يمين، نقّصه. والرقم نفسه مش بيتغيّر.",
          "en": "A normal number is one in which the most significant bit of the significand is one: 1.bbb…b.",
          "keys": [
            "the most significant bit of the significand is one"
          ]
        },
        {
          "term": "Trailing fraction and full significand",
          "titleAr": "الواحد اللي مش بنخزّنه",
          "ar": "بما إن اللي قبل النقطة دايمًا 1، مش محتاجين نخزّنه. اسمه **Hidden Bit**. فإحنا بنخزّن 23 bits بس، وكأن معانا 24.\nلو السؤال طلب الـBits المتخزّنة، اكتب اللي بعد النقطة بس. ولو طلب قيمة الـSignificand، رجّع الـ1.",
          "en": "The leading one is implicit and need not be stored, so the 23-bit field is used to store a 24-bit significand.",
          "keys": [
            "implicit",
            "a 24-bit significand"
          ]
        }
      ],
      "takeaway": "أربع عناصر: Sign وSignificand وBase وExponent. والأس بيتخزّن بعد ما نزوّد 127، والـ1 اللي قبل النقطة مش بيتخزّن.",
      "practice": [
        "dr10-10-9",
        "dr10-10-8",
        "fp-03",
        "fp-04",
        "fp-05",
        "fp-06",
        "fp-07",
        "fp-08",
        "fp-09",
        "fp-26"
      ],
      "pastRefs": [],
      "deeper": [
        {
          "label": "Stallings · pp. 350–352",
          "titleAr": "الصفحات الأصلية",
          "refs": [
            1
          ]
        }
      ],
      "memory": [
        {
          "label": "Sign bit",
          "titleAr": "إشارة العدد",
          "how": "للرقم كله، مش للأس.",
          "cues": [
            "0 positive",
            "1 negative"
          ],
          "answer": "The leftmost bit stores the sign of the number: 0 = positive, 1 = negative."
        },
        {
          "label": "Biased exponent",
          "titleAr": "الأس المتخزّن",
          "how": "رايح زوّد 127، وراجع اطرح 127.",
          "cues": [
            "Add 127",
            "Easy comparison"
          ],
          "answer": "A fixed bias is added to the true exponent. Negative exponents are stored as unsigned integers, and nonnegative numbers can be compared as integers."
        },
        {
          "label": "Normalization",
          "titleAr": "التطبيع",
          "how": "قبل النقطة 1 وبس.",
          "cues": [
            "Leading 1",
            "Adjust exponent"
          ],
          "answer": "In a normal number, the most significant bit of the significand is one."
        },
        {
          "label": "Trailing fraction and full significand",
          "titleAr": "الجزء المخزّن غير القيمة الكاملة",
          "how": "بنخزّن 23، وبنحسب بـ24.",
          "cues": [
            "23 stored",
            "1 implicit"
          ],
          "answer": "The leading one is implicit, so 23 stored bits give a 24-bit significand."
        }
      ],
      "examTip": "essential elements يعني أربعة، ومنهم الـBase.",
      "examFocus": "سؤالين من الخمسة هنا: العناصر الأربعة، وفايدة الـBias. والاتنين إجابتهم قصيرة.",
      "walk": {
        "ref": "fp-03",
        "cue": "For",
        "reason": "زوّد 127 على 20 يبقى 147، وبالـBinary هي `10010011`.",
        "contrast": "Which exponent field is stored for a true exponent of −20?",
        "tip": "127 ناقص 20 يبقى 107، وبالـBinary هي `01101011`. مفيش إشارة سالب.",
        "contrastResult": "01101011"
      },
      "leadFigure": "10.18",
      "groups": [
        {
          "title": "Four Elements of a Floating-point Number",
          "titleAr": "أربع عناصر",
          "asks": [
            "dr10-10-8"
          ],
          "hint": "الأربع أسامي، وجنب كل واحد كلمتين. ومتنساش الـBase: هو مش متخزّن، بس لازم يتكتب في الإجابة.",
          "rows": [
            [
              "Sign",
              "موجب ولا سالب؟",
              "Bit واحدة: 0 للموجب، و1 للسالب.",
              "Sign: plus or minus."
            ],
            [
              "Significand",
              "الأرقام المهمة",
              "الأرقام نفسها، زي 1.0011 في المثال اللي فوق.",
              "Significand: the significant digits of the number."
            ],
            [
              "Base",
              "بنرفع مين للأس؟",
              "هنا دايمًا 2. ومش بنخزّنه لأنه ثابت.",
              "Base (radix): usually 2. It is implicit and need not be stored."
            ],
            [
              "Exponent",
              "النقطة فين؟",
              "بيقول النقطة اتحركت كام خانة.",
              "Exponent: the power to which the base is raised."
            ]
          ]
        },
        {
          "title": "Biased Representation of the Exponent",
          "titleAr": "فايدة الـ127",
          "asks": [
            "dr10-10-9"
          ],
          "hint": "السؤال عن الفايدة benefit، مش عن الطريقة. نقطتين: مفيش أس سالب متخزّن، والمقارنة بقت سهلة.",
          "terms": [
            "Biased exponent"
          ]
        },
        {
          "title": "The Three Stored Fields",
          "titleAr": "إيه اللي بيتخزّن فعلًا؟",
          "terms": [
            "Sign bit",
            "Normalization",
            "Trailing fraction and full significand"
          ]
        }
      ]
    },
    {
      "id": "fp-range",
      "section": "10.4",
      "title": "Range, Density and Precision",
      "enTitle": "Range, Density and Precision",
      "titleAr": "أكبر رقم وأصغر رقم",
      "openingQuestion": "إيه أكبر رقم ينفع يتخزّن؟ وإيه أصغر واحد؟",
      "intro": "أكبر رقم بييجي من أكبر أس، ومعاه أكبر أرقام مهمة. وأصغر رقم موجب بييجي من أصغر أس، ومعاه أصغر أرقام مهمة.\nولو ناتج أي عملية طلع أكبر من أكبر رقم، ده اسمه **Overflow**. ولو طلع أصغر من أصغر رقم موجب، ده اسمه **Underflow**.",
      "bridge": "عرفنا الرقم بيتخزّن إزاي. هنا هنشوف نقدر نوصل لحد فين بالحقول دي.",
      "subheading": "Which end of the number line?",
      "subheadingAr": "الأماكن اللي مش بنقدر نوصلها",
      "idea": "على خط الأرقام فيه خمس مناطق برّه المدى:\n**Positive overflow** و**Negative overflow**: بعيد جدًا عن الصفر من الناحيتين.\n**Positive underflow** و**Negative underflow**: قريب جدًا من الصفر من الناحيتين.\nوالخامسة هي الصفر نفسه، لأن قبل النقطة لازم يبقى 1. وIEEE هتحل دي في الجزء الجاي.",
      "termTitle": "Read the concepts separately",
      "termTitleAr": "نفهم كل مصطلح لوحده",
      "terms": [
        {
          "term": "Range in the illustrative model",
          "titleAr": "حدود النموذج البسيط",
          "ar": "ده نموذج أول الجزء، مش IEEE. أصغر موجب: كل اللي بعد النقطة أصفار، ومعاه أصغر أس وهو سالب 127. وأكبر موجب: كل اللي بعد النقطة 1، ومعاه أكبر أس وهو 128.\nوخد بالك من **largest negative**: أكبر رقم سالب هو الأقرب للصفر، مش الأبعد.",
          "en": "Smallest positive: 2⁻¹²⁷.\nLargest positive: (2 − 2⁻²³) × 2¹²⁸.\nZero: cannot be represented in this simple format.",
          "keys": [
            "2⁻¹²⁷",
            "(2 − 2⁻²³) × 2¹²⁸",
            "cannot be represented"
          ],
          "math": "x_{min}=2^{-127};\\quad x_{max}=(2-2^{-23})\\times2^{128}",
          "sourceFigure": "10.19"
        },
        {
          "term": "Range versus precision",
          "titleAr": "لو واحد زاد، التاني يقل",
          "ar": "عدد الـBits ثابت. لو ادّيت الأس Bits أكتر هتوصل لأرقام أكبر، بس هيفضل Bits أقل للأرقام المهمة، فالدقة تقل.\nوالأرقام اللي بنقدر نمثّلها مش على مسافات متساوية: كل ما تبعد عن الصفر، المسافة بين كل رقم واللي بعده بتكبر.",
          "en": "More exponent bits: greater range, less precision.\nMore significand bits: greater precision, less range.\nSpacing: the possible values are closer together near the origin.",
          "keys": [
            "greater range, less precision",
            "greater precision, less range",
            "closer together near the origin"
          ],
          "sourceFigure": "10.20"
        },
        {
          "term": "Radix choice",
          "titleAr": "لو الـBase بقى 16",
          "ar": "فيه أجهزة استخدمت 16 بدل 2. بنفس Bits الأس بتوصل لأرقام أكبر، بس الدقة بتقل. وفي المثال: 2 أس 20 هي نفسها 16 أس 5، يعني نفس القيمة بأس أصغر.",
          "en": "A larger base gives a greater range at the expense of less precision.",
          "keys": [
            "greater range",
            "less precision"
          ],
          "math": "2^{20}=16^{5}"
        }
      ],
      "takeaway": "أكبر رقم: أكبر أس وكل الـBits بـ1. وأصغر موجب: أصغر أس وكل الـBits بـ0. ومدى أكبر معناه دقة أقل.",
      "practice": [
        "dr10-10-10",
        "fp-10",
        "fp-11",
        "fp-12",
        "fp-13",
        "fp-28"
      ],
      "pastRefs": [],
      "deeper": [
        {
          "label": "Stallings · pp. 352–354",
          "titleAr": "الصفحات الأصلية",
          "refs": [
            2
          ]
        }
      ],
      "memory": [
        {
          "label": "Range in the illustrative model",
          "titleAr": "مدى النموذج المبسّط",
          "how": "أصغر أس للأصغر، وأكبر أس للأكبر.",
          "cues": [
            "Smallest",
            "Largest",
            "No zero"
          ],
          "answer": "Smallest positive: 2⁻¹²⁷.\nLargest positive: (2 − 2⁻²³) × 2¹²⁸."
        },
        {
          "label": "Range versus precision",
          "titleAr": "مدى الأس غير دقة الأرقام",
          "how": "مدى أكبر يعني دقة أقل.",
          "cues": [
            "Exponent bits",
            "Significand bits"
          ],
          "answer": "More exponent bits give a greater range but less precision; more significand bits do the opposite."
        },
        {
          "label": "Radix choice",
          "titleAr": "اختيار أساس الأس",
          "how": "Base أكبر يوصّلك أبعد، بدقة أقل.",
          "cues": [
            "Greater range",
            "Less precision"
          ],
          "answer": "A larger base gives a greater range at the expense of less precision."
        }
      ],
      "examTip": "largest negative number يعني الأقرب للصفر.",
      "examFocus": "اقرا السؤال كويس. typical format يعني النموذج البسيط ده. وIEEE يعني فيه قيم محجوزة، والحدود بتتغيّر.",
      "walk": {
        "ref": "fp-10",
        "cue": "Under",
        "reason": "أصغر رقم موجب في النموذج ده هو `2⁻¹²⁷`، فأي رقم بينه وبين الصفر مش بيتمثّل.",
        "contrast": "What is the region above the largest positive number called?",
        "tip": "أكبر من أكبر رقم يعني Overflow، وأصغر من أصغر موجب يعني Underflow.",
        "contrastResult": "Positive overflow"
      },
      "groups": [
        {
          "title": "Largest and Smallest Values",
          "titleAr": "الحدود من الناحيتين",
          "terms": [
            "Range in the illustrative model"
          ]
        },
        {
          "title": "Range vs. Precision",
          "titleAr": "نوصل أبعد، ولا نبقى أدق؟",
          "terms": [
            "Range versus precision",
            "Radix choice"
          ]
        }
      ]
    },
    {
      "id": "fp-ieee",
      "section": "10.4",
      "title": "IEEE 754 Formats and Special Values",
      "enTitle": "IEEE 754 Formats and Special Values",
      "titleAr": "شكل IEEE والقيم الخاصة",
      "openingQuestion": "قدامك 32 bits، تعرف منين ده رقم عادي ولا قيمة خاصة؟",
      "intro": "بص على حقل الأس الأول. لو مش كله 0 ومش كله 1، يبقى ده رقم عادي: اطرح منه 127، ورجّع الـ1 المخفي، وخلاص.\nلو حقل الأس كله 0 أو كله 1، يبقى دي حالة خاصة. وهنا بص على الـFraction: صفر ولا لأ؟ والإجابة هتقولك هي أنهي حالة.",
      "bridge": "النموذج البسيط مكانش فيه صفر. IEEE حلّتها: حجزت أول أس وآخر أس لقيم خاصة.",
      "subheading": "Formats and interpretation",
      "subheadingAr": "الأربع حالات الخاصة",
      "idea": "الأس كله 0، والـFraction صفر: ده **Zero**.\nالأس كله 0، والـFraction مش صفر: ده **Subnormal**، رقم صغير جدًا.\nالأس كله 1، والـFraction صفر: ده **Infinity**.\nالأس كله 1، والـFraction مش صفر: ده **NaN**، يعني مش رقم أصلًا.",
      "termTitle": "Read the concepts separately",
      "termTitleAr": "نفهم كل مصطلح لوحده",
      "terms": [
        {
          "term": "Binary layouts",
          "titleAr": "نفس الترتيب، وأحجام مختلفة",
          "ar": "التلاتة ماشيين بنفس الترتيب: Sign، وبعده Exponent، وبعده Fraction. وكل ما الحجم يكبر، الأس والـFraction بياخدوا Bits أكتر، والـBias بيكبر كمان.",
          "en": "Each format has a sign bit, a biased exponent field and a trailing significand field.",
          "keys": [
            "a sign bit",
            "a biased exponent field",
            "a trailing significand field"
          ],
          "sourceFigure": "10.21"
        },
        {
          "term": "Format families in the supplied edition",
          "titleAr": "كل نوع لإيه؟",
          "ar": "الكتاب بيقسّمهم حسب الاستخدام. **Arithmetic** بنحسب بيه. و**Interchange** بننقل بيه الـData بين الأجهزة. و**Basic** ينفع للاتنين، زي الـBinary32.",
          "en": "Arithmetic format: supports all the mandatory operations of the standard.\nBasic format: five formats, three binary and two decimal, that can be used for arithmetic.\nInterchange format: a fixed-length encoding that allows data interchange between platforms.",
          "keys": [
            "all the mandatory operations",
            "three binary and two decimal",
            "data interchange between platforms"
          ]
        },
        {
          "term": "Normal",
          "titleAr": "رقم عادي",
          "ar": "حقل الأس من 1 لحد 254. اطرح منه 127، وحط 1 قبل النقطة، وبعدها الـFraction. كده أصغر أس حقيقي بقى سالب 126، وأكبر واحد بقى 127، لأن الطرفين اتحجزوا.",
          "en": "Exponent field from 1 to 254: true exponent = field − 127, with an implicit leading 1.",
          "keys": [
            "from 1 to 254",
            "an implicit leading 1"
          ],
          "math": "x=(-1)^{s}\\times(1+\\frac{F}{2^{23}})\\times2^{e-127}"
        },
        {
          "term": "Signed zero",
          "titleAr": "الصفر",
          "ar": "الأس كله 0 والـFraction صفر. ومن الـSign بنعرف هو موجب صفر ولا سالب صفر، والاتنين قيمتهم صفر.",
          "en": "Exponent field all 0 and fraction 0: +0 or −0, depending on the sign bit.",
          "keys": [
            "+0 or −0"
          ]
        },
        {
          "term": "Subnormal",
          "titleAr": "أصغر من الأرقام العادية",
          "ar": "الأس كله 0 والـFraction مش صفر. هنا مفيش 1 مخفي: اللي قبل النقطة 0، والأس الحقيقي سالب 126. وده بيخلّينا نمثّل أرقام قريبة جدًا من الصفر.",
          "en": "Exponent field all 0 and nonzero fraction: the leading bit is 0 and the true exponent is −126.",
          "keys": [
            "the leading bit is 0",
            "−126"
          ],
          "math": "x=(-1)^{s}\\times\\frac{F}{2^{23}}\\times2^{-126}"
        },
        {
          "term": "Infinity",
          "titleAr": "ما لا نهاية",
          "ar": "الأس كله 1 والـFraction صفر. وموجب أو سالب حسب الـSign. وممكن تطلع لما الناتج يبقى أكبر من أكبر رقم.",
          "en": "Exponent field all 1 and fraction 0: +∞ or −∞, depending on the sign bit.",
          "keys": [
            "+∞ or −∞"
          ]
        },
        {
          "term": "NaN",
          "titleAr": "مش رقم",
          "ar": "الأس كله 1 والـFraction مش صفر. معناه إن العملية ملهاش ناتج، زي صفر على صفر. وفيه نوعين: **Quiet** بيعدّي من غير تنبيه، و**Signaling** بينبّه إن فيه مشكلة.",
          "en": "Exponent field all 1 and nonzero fraction: Not a Number. It can be quiet or signaling.",
          "keys": [
            "Not a Number"
          ]
        }
      ],
      "takeaway": "بص على الأس الأول. مش كله 0 ومش كله 1 يبقى رقم عادي. وكله 0 يبقى Zero أو Subnormal. وكله 1 يبقى Infinity أو NaN.",
      "practice": [
        "fp-14",
        "fp-15",
        "fp-16",
        "fp-17",
        "fp-18",
        "fp-19",
        "fp-29"
      ],
      "pastRefs": [],
      "deeper": [
        {
          "label": "Stallings · pp. 354–358",
          "titleAr": "الصفحات الأصلية",
          "refs": [
            3
          ]
        }
      ],
      "memory": [
        {
          "label": "Binary layouts",
          "titleAr": "مقاسات الحقول",
          "how": "Sign، وبعده Exponent، وبعده Fraction.",
          "cues": [
            "8 / 23",
            "11 / 52",
            "15 / 112"
          ],
          "answer": "Binary32 uses 1/8/23 bits, binary64 uses 1/11/52 and binary128 uses 1/15/112."
        },
        {
          "label": "Format families in the supplied edition",
          "titleAr": "المسميات في نسخة المعيار اللي الكتاب بيشرحها",
          "how": "نحسب، أو ننقل، أو الاتنين.",
          "cues": [
            "Format families in the supplied edition"
          ],
          "answer": "Arithmetic formats support operations; interchange formats allow data exchange between platforms; basic formats do both."
        },
        {
          "label": "Normal",
          "titleAr": "عدد طبيعي غير صفري",
          "how": "اطرح 127 ورجّع الـ1.",
          "cues": [
            "1 to 254",
            "Leading 1"
          ],
          "answer": "Exponent field from 1 to 254: true exponent = field − 127, with an implicit leading 1."
        },
        {
          "label": "Signed zero",
          "titleAr": "صفر موجب أو سالب",
          "how": "كله أصفار.",
          "cues": [
            "Exponent 0",
            "Fraction 0"
          ],
          "answer": "Exponent field all 0 and fraction 0."
        },
        {
          "label": "Subnormal",
          "titleAr": "عدد غير صفري أصغر من المجال الطبيعي",
          "how": "الأس أصفار، بس الـFraction فيها حاجة.",
          "cues": [
            "Exponent 0",
            "Nonzero fraction"
          ],
          "answer": "Exponent field all 0 and nonzero fraction; the leading bit is 0."
        },
        {
          "label": "Infinity",
          "titleAr": "لانهاية",
          "how": "الأس كله 1، والـFraction فاضية.",
          "cues": [
            "Exponent all 1",
            "Fraction 0"
          ],
          "answer": "Exponent field all 1 and fraction 0."
        },
        {
          "label": "NaN",
          "titleAr": "مش عدد",
          "how": "الأس كله 1، والـFraction فيها حاجة.",
          "cues": [
            "Exponent all 1",
            "Nonzero fraction"
          ],
          "answer": "Exponent field all 1 and nonzero fraction."
        }
      ],
      "examTip": "الـFraction صفر ولا لأ هو اللي بيفرّق بين Infinity وNaN.",
      "examFocus": "مفيش سؤال نظري من الدكتور على الجزء ده لوحده، بس كل مسائل التحويل بتبدأ منه.",
      "walk": {
        "ref": "fp-14",
        "cue": "For",
        "reason": "حقل الأس من 1 لحد 254. اطرح 127 من الاتنين، يبقى من سالب 126 لحد 127.",
        "contrast": "The exponent field is all ones and the fraction is zero. What does the pattern represent?",
        "tip": "لو الـFraction مكانتش صفر كانت هتبقى NaN.",
        "contrastResult": "Infinity"
      },
      "referenceTable": {
        "title": "IEEE formats · Table 10.3",
        "titleAr": "الأحجام والحدود",
        "headers": [
          "Format",
          "Exponent / fraction bits",
          "Bias",
          "Normal E",
          "Normal precision",
          "Min. subnormal"
        ],
        "rows": [
          [
            "binary32",
            "8 / 23",
            "127",
            "−126 … +127",
            "24 bits",
            "2⁻¹⁴⁹"
          ],
          [
            "binary64",
            "11 / 52",
            "1023",
            "−1022 … +1023",
            "53 bits",
            "2⁻¹⁰⁷⁴"
          ],
          [
            "binary128",
            "15 / 112",
            "16383",
            "−16382 … +16383",
            "113 bits",
            "2⁻¹⁶⁴⁹⁴"
          ]
        ]
      },
      "groups": [
        {
          "title": "Three Basic Binary Formats",
          "titleAr": "تلات أحجام",
          "table": true,
          "terms": [
            "Binary layouts"
          ]
        },
        {
          "title": "Reading a Bit Pattern",
          "titleAr": "الأس الأول، وبعده الـFraction",
          "terms": [
            "Normal",
            "Subnormal",
            "Signed zero",
            "Infinity",
            "NaN"
          ]
        },
        {
          "title": "Format Types",
          "titleAr": "تقسيم الكتاب",
          "terms": [
            "Format families in the supplied edition"
          ]
        }
      ]
    },
    {
      "id": "fp-math",
      "section": "10.10–10.11 · lecturer questions",
      "title": "Overflow, Addition and Subtraction",
      "enTitle": "Overflow, Addition and Subtraction",
      "titleAr": "الجمع والطرح والـOverflow",
      "openingQuestion": "ينفع نجمع رقمين والأس بتاعهم مختلف؟",
      "intro": "لأ، لازم الأس يبقى واحد الأول. زي ما بتجمع على الورق وتحط النقطة تحت النقطة. مثلًا 123 مع `456 × 10⁻²`: التانية لازم تتكتب 4.56 الأول، وبعدها الناتج 127.56.\nوعشان نوحّد الأسين بنحرّك الرقم الأصغر يمين ونزوّد أسّه. بنختار الأصغر بالذات، لأن لو ضاع منه رقم من الآخر، الخسارة بتبقى صغيرة.",
      "bridge": "عرفنا الرقم بيتخزّن ويتقرا إزاي. هنا هنجمع رقمين، ونشوف إمتى الناتج مش هيتخزّن.",
      "subheading": "Read the operation before moving bits",
      "subheadingAr": "والطرح؟",
      "idea": "نفس الخطوات بالظبط. بنقلب إشارة الرقم التاني، وبعدها نجمع عادي. يعني `X − Y` هي نفسها `X + (−Y)`.",
      "termTitle": "Read the concepts separately",
      "termTitleAr": "نفهم كل مصطلح لوحده",
      "terms": [
        {
          "term": "Align then add",
          "titleAr": "وحّد الأسين الأول",
          "ar": "دي أكتر خطوة الناس بتغلط فيها. متجمعش غير لما الأسين يتساووا، ومتنساش ترجّع الـ1 المخفي قبل الجمع. وكل ما تحرّك الرقم خانة يمين، أسّه يزيد 1، فقيمته مش بتتغيّر.",
          "en": "Shift the significand of the smaller number to the right and increment its exponent until the two exponents are equal.",
          "keys": [
            "to the right",
            "the two exponents are equal"
          ],
          "sourceFigure": "10.22"
        },
        {
          "term": "Subtract and normalize",
          "titleAr": "ظبّط شكل الناتج",
          "ar": "في الطرح ممكن الأرقام اللي في الأول تلغي بعض، فالناتج يبدأ بأصفار. ساعتها حرّكه شمال ونقّص الأس، لحد ما أول رقم يبقى 1. ولو الناتج كله صفر، يبقى الإجابة صفر وخلاص.",
          "en": "Normalize the result: shift the significand left and decrement the exponent until the most significant digit is nonzero.",
          "keys": [
            "shift the significand left",
            "decrement the exponent"
          ]
        },
        {
          "term": "Three meanings of overflow",
          "titleAr": "المشكلة فين؟",
          "ar": "كلمة Overflow واحدة، بس المكان مختلف. في أول اتنين الناتج مش هينفع يتخزّن. والتالت مجرد خانة زيادة، وبيتصلّح.",
          "en": "Positive overflow: greater than the largest positive number that can be represented.\nExponent overflow: a positive exponent exceeds the maximum possible exponent value.\nSignificand overflow: a carry out of the most significant bit; it can be fixed by realignment.",
          "keys": [
            "the largest positive number",
            "the maximum possible exponent value",
            "a carry out of the most significant bit"
          ],
          "rows": [
            [
              "Positive overflow",
              "الرقم كله كبير",
              "الناتج رقم موجب أكبر من أكبر رقم نقدر نمثّله.",
              "A positive number greater than the largest positive number that can be represented."
            ],
            [
              "Exponent overflow",
              "الأس كبير",
              "الأس المطلوب أكبر من أكبر أس مسموح. وده ممكن يحصل مع رقم موجب أو سالب.",
              "A positive exponent exceeds the maximum possible exponent value."
            ],
            [
              "Significand overflow",
              "طلع Carry",
              "جمعنا وطلعت خانة زيادة على الشمال. حرّك الناتج يمين خانة، وزوّد الأس 1، والموضوع يتحل.",
              "The addition of two significands of the same sign results in a carry out of the most significant bit. It can be fixed by realignment."
            ]
          ]
        }
      ],
      "takeaway": "الجمع أربع خطوات: شوف الأصفار، ووحّد الأسين، واجمع، وظبّط الشكل. والـSignificand overflow هو الوحيد اللي بيتصلّح.",
      "practice": [
        "dr10-10-11",
        "fp-20",
        "fp-21",
        "fp-30"
      ],
      "pastRefs": [],
      "deeper": [
        {
          "label": "Stallings · pp. 358–360",
          "titleAr": "الصفحات الأصلية",
          "refs": [
            4
          ]
        }
      ],
      "memory": [
        {
          "label": "Align then add",
          "titleAr": "وحّد الأسين ثم اجمع",
          "how": "الأصغر يتحرّك يمين لحد ما الأسين يتساووا.",
          "cues": [
            "Shift right",
            "Increase exponent"
          ],
          "answer": "Shift the smaller number right and increase its exponent until the exponents are equal, then add the significands."
        },
        {
          "label": "Subtract and normalize",
          "titleAr": "غيّر الإشارة وبعدها طبّع",
          "how": "أصفار في الأول؟ حرّك شمال ونقّص الأس.",
          "cues": [
            "Shift left",
            "Decrease exponent"
          ],
          "answer": "Shift the significand left and decrement the exponent until the most significant digit is nonzero."
        },
        {
          "label": "Three meanings of overflow",
          "titleAr": "تلات معاني مش مترادفات",
          "how": "الرقم كله، ولا الأس، ولا Carry؟",
          "cues": [
            "Value",
            "Exponent",
            "Carry"
          ],
          "answer": "Positive overflow: greater than the largest positive number.\nExponent overflow: the exponent exceeds its maximum value.\nSignificand overflow: a carry out of the most significant bit."
        }
      ],
      "examTip": "carry out of the most significant bit يعني Significand overflow.",
      "examFocus": "سؤالين من الخمسة هنا. الأول أربع خطوات بالترتيب، والتاني تلات تعريفات قصيرة.",
      "walk": {
        "ref": "fp-20",
        "cue": "During",
        "reason": "عايزين أسّه يكبر لحد ما يساوي التاني، فبنحرّكه يمين. كل خانة يمين بتزوّد الأس 1، والقيمة زي ما هي.",
        "contrast": "Adding two significands produces a carry out of the most significant bit. What is this called?",
        "tip": "بنحرّك الناتج يمين ونزوّد الأس، والموضوع يتصلّح.",
        "contrastResult": "Significand overflow"
      },
      "groups": [
        {
          "title": "Four Phases of Addition and Subtraction",
          "titleAr": "أربع خطوات بالترتيب",
          "asks": [
            "dr10-10-11"
          ],
          "hint": "أربع سطور بالترتيب. لو كتبت اسم كل خطوة وجنبه بتعمل إيه، الإجابة كاملة.",
          "rows": [
            [
              "Check for zeros",
              "فيه صفر؟",
              "لو رقم من الاتنين صفر، الناتج هو التاني وخلاص. ولو العملية طرح، اقلب إشارة الرقم التاني الأول.",
              "Phase 1: check for zeros. For a subtract operation, change the sign of the subtrahend first."
            ],
            [
              "Align the significands",
              "وحّد الأسين",
              "حرّك الرقم صاحب الأس الأصغر يمين وزوّد أسّه، لحد ما الأسين يتساووا.",
              "Phase 2: shift the smaller number right and increase its exponent until the two exponents are equal."
            ],
            [
              "Add or subtract",
              "اجمع",
              "اجمع الأرقام المهمة بإشاراتها. ولو طلع Carry، حرّك الناتج يمين خانة وزوّد الأس 1.",
              "Phase 3: add or subtract the significands, taking their signs into account."
            ],
            [
              "Normalize the result",
              "ظبّط الشكل",
              "خلّي أول رقم 1 تاني وعدّل الأس، وبعدها قرّب الناتج.",
              "Phase 4: normalize the result, then round it."
            ]
          ],
          "terms": [
            "Align then add",
            "Subtract and normalize"
          ]
        },
        {
          "title": "Three Kinds of Overflow",
          "titleAr": "تلاتة مش زي بعض",
          "asks": [
            "dr10-10-10"
          ],
          "hint": "سطر لكل واحد. واسأل نفسك المشكلة فين: في الرقم كله، ولا في الأس، ولا في الـSignificand؟",
          "terms": [
            "Three meanings of overflow"
          ]
        }
      ]
    },
    {
      "id": "fp-problems",
      "section": "10.4–10.5",
      "title": "Worked Floating-Point Problems",
      "enTitle": "Worked Floating-Point Problems",
      "titleAr": "مسائل التحويل والجمع",
      "openingQuestion": "المسألة مدّياك رقم، ولا مدّياك Bits؟",
      "intro": "لو مدّياك رقم وعايزة الـBits: اكتبه Binary، وحرّك النقطة، وزوّد 127 على الأس، واكتب اللي بعد النقطة.\nولو مدّياك Bits وعايزة الرقم، امشي بالعكس: اقرا الـSign، واطرح 127 من الأس، ورجّع الـ1 المخفي.",
      "bridge": "دلوقتي هنطبّق على كل اللي فات. وأول مسألة هي اللي الدكتور طلبها: تحويل 9.5.",
      "subheading": "Choose the method",
      "subheadingAr": "خطوات التحويل لـ32 bits",
      "idea": "1. الـSign: موجب يبقى 0، وسالب يبقى 1.\n2. اكتب الرقم Binary، وحرّك النقطة لحد ما يفضل قبلها 1 بس. عدد الخانات هو الأس.\n3. زوّد 127 على الأس، واكتبه في 8 bits.\n4. خد اللي بعد النقطة بس، وكمّله أصفار لحد 23 bits.",
      "termTitle": "Read the concepts separately",
      "termTitleAr": "نفهم كل مصطلح لوحده",
      "terms": [
        {
          "term": "Encode or decode",
          "titleAr": "رايح وجاي",
          "ar": "وإنت رايح من الرقم للـBits: بتزوّد 127، وبتشيل الـ1 اللي قبل النقطة. وإنت راجع من الـBits للرقم: بتطرح 127، وبترجّع الـ1. لو عكست واحدة منهم الإجابة كلها هتغلط.",
          "en": "Encode: normalize, add the bias, then store the fraction.\nDecode: subtract the bias, restore the leading 1, then apply the sign.",
          "keys": [
            "add the bias",
            "subtract the bias",
            "restore the leading 1"
          ]
        },
        {
          "term": "Alignment and normalization",
          "titleAr": "لو المسألة فيها جمع",
          "ar": "وحّد الأسين الأول، والأصغر هو اللي بيتحرّك يمين. وبعدها اجمع، وبعدها رجّع الناتج لشكله العادي: 1 بس قبل النقطة.",
          "en": "Align the exponents, add the significands, then normalize the result.",
          "keys": [
            "Align the exponents",
            "normalize the result"
          ]
        }
      ],
      "takeaway": "رايح: زوّد 127 وشيل الـ1. وراجع: اطرح 127 ورجّع الـ1.",
      "practice": [
        "dr10-95",
        "fp-23",
        "fp-24",
        "fp-25",
        "fp-31"
      ],
      "pastRefs": [],
      "deeper": [
        {
          "label": "Stallings · pp. 350–360",
          "titleAr": "الصفحات الأصلية",
          "refs": [
            5
          ]
        }
      ],
      "memory": [
        {
          "label": "Encode or decode",
          "titleAr": "الترميز وفك الترميز",
          "how": "رايح زوّد، وراجع اطرح.",
          "cues": [
            "Normalize",
            "Bias",
            "Fraction"
          ],
          "answer": "Encode: normalize, add the bias, then store the fraction.\nDecode: subtract the bias, restore the leading 1, then apply the sign."
        },
        {
          "label": "Alignment and normalization",
          "titleAr": "المحاذاة والتطبيع",
          "how": "وحّد، واجمع، وظبّط.",
          "cues": [
            "Align",
            "Add",
            "Normalize"
          ],
          "answer": "Align the exponents, add the significands, then normalize the result."
        }
      ],
      "examTip": "عدّ الـBits قبل ما تسلّم: 1 و8 و23، والمجموع 32.",
      "examFocus": "اقرا المطلوب بالظبط: الـBits كلها، ولا الأس المتخزّن، ولا الأس الحقيقي، ولا قيمة الـSignificand. كل واحد إجابته مختلفة.",
      "walk": {
        "ref": "fp-23",
        "cue": "Which",
        "reason": "حرّك النقطة خانتين يبقى الأس 2. زوّد 127 يبقى 129، يعني `10000001`. واللي بعد النقطة `11001`، وكمّله أصفار.",
        "contrast": "Which exponent field does (1.11001)₂ use?",
        "tip": "هنا النقطة في مكانها، فالأس 0، واللي بيتخزّن 127.",
        "contrastResult": "01111111"
      },
      "cases": [
        {
          "id": "fp-doctor-95",
          "title": "November 7 · encode 9.5",
          "titleAr": "تعليق الدكتور: نمثل 9.5 في IEEE binary32",
          "source": "Dr. Nabil Lashin · November 7 lecture comment",
          "given": "9.5 in decimal; IEEE 754 binary32.",
          "question": "Represent the number (9.5)₁₀ in IEEE 754, 32-bit floating-point format.",
          "read": "العدد موجب، والصيغة 1/8/23. حوّل للثنائي وطبّع قبل كتابة الحقول.",
          "check": "0 10000010 00110000000000000000000",
          "tables": [],
          "steps": [
            {
              "label": "حوّل الجزء الصحيح والجزء الكسري",
              "en": "9.5_{10}=1001.1_{2}",
              "ar": "9 فيها 8 و1، فتبقى 1001. والنص هو أول خانة بعد النقطة في الثنائي."
            },
            {
              "label": "اكتب الإشارة وطبّع العدد",
              "en": "1001.1_{2}=1.0011_{2}\\times2^{3}",
              "ar": "العدد موجب فـs=0. حرّك النقطة ثلاث خانات ناحية الشمال واحتفظ بعدد النقلات كأس حقيقي."
            },
            {
              "label": "أضف الـBias للأس الحقيقي",
              "en": "e=3+127=130",
              "ar": "المطلوب e المخزّن مش E. الـ130 في ثماني Bits تساوي 10000010."
            },
            {
              "label": "اكتب الـFraction واجمع الحقول",
              "en": "s = 0 | e = 10000010 | F = 00110000000000000000000.",
              "ar": "الواحد اللي قبل النقطة ضمني؛ خزّن 0011 فقط ثم أضف 19 صفر عشان يبقى الحقل 23 بت. دي الإجابة المنقولة عن الدكتور ومطابقة للحساب."
            }
          ],
          "sources": [
            {
              "label": "تعليق محاضرة 7 نوفمبر · حسب النص المرسل",
              "url": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
            }
          ]
        },
        {
          "id": "fp-bias20",
          "title": "Figure 10.18 · four encodings",
          "titleAr": "نفس الـSignificand: إشارة العدد ولا إشارة الأس؟",
          "given": "Magnitude: 1.1010001₂; True E: +20 or −20; Bias: 127",
          "question": "Encode the four sign/exponent combinations in Figure 10.18.",
          "read": "افصل قرارين: علامة العدد تختار s؛ الأس الحقيقي يحدد e. الـFraction واحدة في الأربع حالات.",
          "source": "Book · Figure 10.18",
          "sources": [
            {
              "label": "Book · Figure 10.18",
              "url": "materials/arch/Arch_Ch10_Book.pdf#page=2"
            },
            {
              "label": "Final Jan 2023 · Q34",
              "url": "materials/arch/COA_Past_Papers.pdf#page=15"
            },
            {
              "label": "Final 2022 · Q25",
              "url": "materials/arch/COA_Past_Papers.pdf#page=20"
            }
          ],
          "steps": [
            {
              "label": "افصل الـFraction",
              "titleAr": "افصل الـFraction",
              "ar": "ما تخزّنش الـ1 اللي شمال العلامة. كمّل البتات يمين بأصفار لحد 23.",
              "en": "F = 10100010000000000000000."
            },
            {
              "label": "احسب الحقل",
              "titleAr": "احسب الحقل",
              "ar": "147 عشري تتحول لثمان بتات.",
              "en": "e=20+127=147"
            },
            {
              "label": "اختار الإشارة",
              "titleAr": "اختار الإشارة",
              "ar": "مع +Number البت الأول صفر، ومع −Number البت الأول واحد. باقي الحقول زي بعض.",
              "en": "Positive: 0 | 10010011 | F. Negative: 1 | 10010011 | F."
            },
            {
              "label": "احسب الحقل",
              "titleAr": "احسب الحقل",
              "ar": "اطرح 20 من 127؛ ما تستعملش Two’s complement.",
              "en": "e=-20+127=107"
            },
            {
              "label": "اختار علامة العدد مستقلة",
              "titleAr": "اختار علامة العدد مستقلة",
              "ar": "نفس حقل الأس للموجب والسالب عند نفس E.",
              "en": "Positive: 0 | 01101011 | F. Negative: 1 | 01101011 | F."
            }
          ],
          "tables": [],
          "check": "For E = +20 use e = 10010011; for E = −20 use e = 01101011. Use s = 0 for positive and 1 for negative. Fraction = 10100010000000000000000 in each case.",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=2",
          "figure": "10.18"
        },
        {
          "id": "fp-encode-7125",
          "title": "January final · encode a binary fraction",
          "titleAr": "فاينل يناير 2025: حوّل 0111.001 إلى Binary32",
          "given": "Input: 0111.001₂; Format: IEEE binary32; Field widths: 1 | 8 | 23",
          "question": "Encode (0111.001)₂ in IEEE 754 binary32.",
          "read": "العدد معطى Binary أصلًا، فمانضيّعش وقت في تحويل من عشري. المطلوب تغيير مكان النقطة ثم تخزين الأس.",
          "source": "Final Jan 2025 · Q58",
          "sources": [
            {
              "label": "Final Jan 2025 · Q58",
              "url": "materials/arch/COA_Past_Papers.pdf#page=4"
            }
          ],
          "steps": [
            {
              "label": "طبّع العدد",
              "titleAr": "طبّع العدد",
              "ar": "حرّك النقطة خانتين شمال عشان يبقى قبلها واحد بس. العدد موجب.",
              "en": "0111.001₂ = 1.11001₂ × 2²; s = 0."
            },
            {
              "label": "احسب الأس المخزّن",
              "titleAr": "احسب الأس المخزّن",
              "ar": "استخدم Bias 127؛ 129 في ثماني بتات هو 10000001.",
              "en": "e=2+127=129"
            },
            {
              "label": "انسخ الجزء بعد النقطة",
              "titleAr": "انسخ الجزء بعد النقطة",
              "ar": "خد 11001 بس وكمّل أصفار لحد 23. الواحد قبل العلامة ضمني.",
              "en": "F = 11001000000000000000000."
            }
          ],
          "tables": [],
          "check": "0 | 10000001 | 11001000000000000000000 = 0x40E40000. The represented value is exactly 7.125.",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=2"
        },
        {
          "id": "fp-decode-finals",
          "title": "Decode the January papers",
          "titleAr": "فكّ النمط: أس مخزّن، أس حقيقي، ثم العدد",
          "given": "January 2024 · Q57–59: 0 | 10010010 | 10100000000000000000000; January 2025 · Q53–55: 0 | 00110011 | 00100000000000000000000",
          "question": "For each normal encoding, find the true exponent, significand and value.",
          "read": "الاتنين Normal لأن حقل الأس مش كله صفر ولا كله واحد. في كل حالة: اقرا e كـUnsigned، اطرح 127، وبعدها رجّع الـHidden 1.",
          "source": "Final Jan 2024 · Q57–Q59",
          "sources": [
            {
              "label": "Final Jan 2024 · Q57–Q59",
              "url": "materials/arch/COA_Past_Papers.pdf#page=10"
            },
            {
              "label": "Final Jan 2025 · Q53–Q55",
              "url": "materials/arch/COA_Past_Papers.pdf#page=5"
            }
          ],
          "steps": [
            {
              "label": "فك حقل الأس",
              "titleAr": "فك حقل الأس",
              "ar": "10010010 تساوي 146. اطرح الـBias عشان تجيب الأس الحقيقي.",
              "en": "E=146-127=19"
            },
            {
              "label": "فك الـSignificand",
              "titleAr": "فك الـSignificand",
              "ar": "بعد النقطة .101 يعني نصف وثمن. ابدأ بواحد لأن القيمة Normal.",
              "en": "S=1+\\frac{1}{2}+\\frac{1}{8}=1.625"
            },
            {
              "label": "ركّب القيمة",
              "titleAr": "ركّب القيمة",
              "ar": "الـSign صفر فالإشارة موجبة.",
              "en": "x=1.625\\times2^{19}"
            },
            {
              "label": "فك الأس",
              "titleAr": "فك الأس",
              "ar": "00110011 تساوي 51 بالـDecimal.",
              "en": "E=51-127=-76"
            },
            {
              "label": "فك الـSignificand",
              "titleAr": "فك الـSignificand",
              "ar": "بعد النقطة .001 يعني ثمن بس. ضيف الواحد الضمني.",
              "en": "S=1+\\frac{1}{8}=1.125"
            },
            {
              "label": "ركّب القيمة",
              "titleAr": "ركّب القيمة",
              "ar": "ده عدد موجب صغير، مش عدد سالب.",
              "en": "x=1.125\\times2^{-76}"
            }
          ],
          "tables": [],
          "check": "January 2024: E = 19, significand = 1.625, value = 1.625 × 2¹⁹. January 2025: E = −76, significand = 1.125, value = 1.125 × 2⁻⁷⁶.",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=2"
        },
        {
          "id": "fp-bounds",
          "title": "Typical vs IEEE · range and zero",
          "titleAr": "حدود المدى والصفر: أي نموذج السؤال يقصده؟",
          "given": "Sign: 1 bit; Stored exponent: 8 bits; bias 127; Fraction: 23 bits",
          "question": "Compare the minimum and maximum positive normal values and the treatment of zero in the two 32-bit models.",
          "read": "حجم الحقول واحد لكن أكواد الأس المتاحة للـNormals مش واحدة. ده سبب اختلاف اختر القديمة.",
          "source": "Book · Figures 10.18–10.19, Table 10.3",
          "sources": [
            {
              "label": "Book · Figures 10.18–10.19, Table 10.3",
              "url": "materials/arch/Arch_Ch10_Book.pdf#page=6"
            },
            {
              "label": "Final Jan 2024 · Q28, Q44, Q54, Q62",
              "url": "materials/arch/COA_Past_Papers.pdf#page=8"
            },
            {
              "label": "Final Jan 2023 · Q8, Q36, Q41, Q47",
              "url": "materials/arch/COA_Past_Papers.pdf#page=15"
            },
            {
              "label": "Final 2022 · Q31 / Q52",
              "url": "materials/arch/COA_Past_Papers.pdf#page=20"
            }
          ],
          "steps": [
            {
              "label": "هات أقل وأعلى أس",
              "titleAr": "هات أقل وأعلى أس",
              "ar": "اطرح 127 من الطرفين.",
              "en": "Emin = −127; Emax = +128."
            },
            {
              "label": "ركّب الطرفين",
              "titleAr": "ركّب الطرفين",
              "ar": "أقل Significand طبيعية واحد، وأكبرها أقل من اتنين بمقدار أصغر خطوة للـFraction.",
              "en": "x_{min}=2^{-127};\\quad x_{max}=(2-2^{-23})\\times2^{128}"
            },
            {
              "label": "احسب طرفي المجال الطبيعي",
              "titleAr": "احسب طرفي المجال الطبيعي",
              "ar": "آخر حقل طبيعي هو 254 مش 255، وأول واحد 1 مش صفر.",
              "en": "x_{min}=2^{-126};\\quad x_{max}=(2-2^{-23})\\times2^{127}"
            },
            {
              "label": "احسب أصغر Subnormal",
              "titleAr": "احسب أصغر Subnormal",
              "ar": "اختر أقل Fraction غير صفرية مع Leading Zero وأس فعال −126.",
              "en": "2^{-23}\\times2^{-126}=2^{-149}"
            },
            {
              "label": "افحص الصفر منفصل",
              "titleAr": "افحص الصفر منفصل",
              "ar": "لو الأس والـFraction أصفار، يبقى Zero بالعلامة المناسبة. مفيش Hidden 1 هنا.",
              "en": "Positive zero: 0x00000000. Negative zero: 0x80000000."
            }
          ],
          "tables": [],
          "check": "Illustrative normal-only: 2⁻¹²⁷ to (2−2⁻²³)×2¹²⁸; no zero pattern. IEEE binary32 normals: 2⁻¹²⁶ to (2−2⁻²³)×2¹²⁷; smallest positive subnormal: 2⁻¹⁴⁹; zero has its own encoding.",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=6",
          "figure": "10.19"
        },
        {
          "id": "fp-263",
          "title": "Normalization and a nonterminating fraction",
          "titleAr": "263.3: نطبّع وبعدين نحدد الـFraction المطلوبة",
          "given": "Integer part: 263 = 100000111₂; Fraction: 0.3 has a recurring binary expansion; Assumption: Round to nearest, ties to even for the binary32 check",
          "question": "Normalize the supplied binary expansion of decimal 263.3 and identify the stored fraction for binary32.",
          "read": "السؤال القديم ممكن يكتب significand وهو عارض اختيارات كلها Trailing Fraction Bits. وضّح في الإجابة أنهي واحد بتكتبه.",
          "source": "Final Jan 2023 · Q4",
          "sources": [
            {
              "label": "Final Jan 2023 · Q4",
              "url": "materials/arch/COA_Past_Papers.pdf#page=13"
            },
            {
              "label": "Final 2022 · Q29",
              "url": "materials/arch/COA_Past_Papers.pdf#page=20"
            }
          ],
          "steps": [
            {
              "label": "حدد مكان أول واحد",
              "titleAr": "حدد مكان أول واحد",
              "ar": "في 100000111.010011… حرّك النقطة 8 خانات شمال. الأس الحقيقي 8.",
              "en": "1.0000011101001100110011…₂ × 2⁸."
            },
            {
              "label": "اكتب الأس",
              "titleAr": "اكتب الأس",
              "ar": "أضف الـBias واكتب الناتج في ثماني Bits.",
              "en": "e=8+127=135"
            },
            {
              "label": "خد البتات بعد الواحد",
              "titleAr": "خد البتات بعد الواحد",
              "ar": "الـFraction الأصلية متكررة؛ binary32 يحتفظ بـ23 بت ويقرّب. الإشارة صفر.",
              "en": "s = 0; e = 10000111; F = 00000111010011001100110."
            }
          ],
          "tables": [],
          "check": "Normalized value begins 1.0000011101001100110011…₂ × 2⁸. Rounded binary32: 0 | 10000111 | 00000111010011001100110 (0x4383A666).",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=2"
        },
        {
          "id": "fp-align",
          "title": "Page 359 · align before adding",
          "titleAr": "123 + 4.56: ليه نحرك الأصغر؟",
          "given": "Operand X: 123 × 10⁰; Operand Y: 456 × 10⁻²; Assumption: Sufficient precision for this exact example",
          "question": "Add 123 × 10⁰ and 456 × 10⁻² by aligning the operands.",
          "read": "لو جمعت 123 و456 مباشرة هتبقى جمعت خانات بأوزان مختلفة. خليك على الأس الأكبر صفر.",
          "source": "Book · addition and subtraction · p. 359",
          "sources": [
            {
              "label": "Book · addition and subtraction · p. 359",
              "url": "materials/arch/Arch_Ch10_Book.pdf#page=10"
            }
          ],
          "steps": [
            {
              "label": "قارن الأسين",
              "titleAr": "قارن الأسين",
              "ar": "الفرق بين صفر وسالب اتنين خانتين عشريتين.",
              "en": "0-(-2)=2"
            },
            {
              "label": "حرّك Significand الأصغر يمين",
              "titleAr": "حرّك Significand الأصغر يمين",
              "ar": "ارفع أس Y لصفر وفي المقابل اقسم الـSignificand على 100.",
              "en": "456\\times10^{-2}=4.56\\times10^{0}"
            },
            {
              "label": "اجمع بنفس الأس",
              "titleAr": "اجمع بنفس الأس",
              "ar": "دلوقتي الآحاد مع الآحاد والكسور مع الكسور.",
              "en": "(123+4.56)\\times10^{0}=127.56"
            }
          ],
          "tables": [],
          "check": "After alignment, (123 + 4.56) × 10⁰ = 127.56. The aligned value of Y did not change.",
          "link": "../../materials/arch/Arch_Ch10_Book.pdf#page=10"
        }
      ],
      "groups": [
        {
          "title": "The Methods",
          "titleAr": "قبل ما تبدأ في المسائل",
          "asks": [
            "dr10-95"
          ],
          "hint": "التلات حقول بالترتيب: Sign، وExponent، وFraction. أول مسألة تحت محلولة خطوة خطوة.",
          "terms": [
            "Encode or decode",
            "Alignment and normalization"
          ]
        }
      ]
    }
  ],
  "slides": [
    {
      "num": 1,
      "topicId": "fp-basics",
      "title": "Fields, Bias and Normalization",
      "sourcePage": 1,
      "sourceEnd": 3,
      "nbPages": [
        1,
        2,
        3
      ],
      "points": [
        {
          "term": "Fields, Bias and Normalization",
          "desc": "Fixed-point بيحدد مكان النقطة من الأول. Floating-point بيفصل بين الأرقام المهمة وبين مقياسها. الـSign يقول العدد موجب ولا سالب، والـSignificand يشيل الأرقام المهمة، والـExponent يحدد تحريك النقطة. الـBase معروفة من الصيغة؛ مش حقل رابع متخزّن."
        }
      ],
      "depth": {
        "paragraphs": [
          "قبل ما تجاوب: هل المطلوب e ولا E؟ وهل المطلوب الـ23 bits المخزّنة ولا القيمة الكاملة 1.f؟"
        ]
      },
      "notebook": {
        "lines": [
          {
            "en": "The sign bit controls the sign of the entire value, not the sign of its exponent.",
            "ar": "صفر يعني موجب، وواحد يعني سالب. نفس العدد لو قلبنا إشارته بس، الـExponent والـFraction يفضلوا زي ما هم. الأس السالب يصغّر المقدار، مش شرط يخلي العدد سالب."
          },
          {
            "en": "For a normal number, stored exponent e equals true exponent E plus the bias.",
            "ar": "نسمي البتات المخزّنة e والأس الحقيقي E. وقت الترميز نضيف الـBias للأس الحقيقي؛ وقت فك الترميز نطرحها. المقارنة بين أنماط الأس unsigned بتحافظ على ترتيب الأسس. ده لا يجعل مقارنة كل الأنماط السالبة أو NaN كأعداد صحيحة قاعدة صحيحة."
          }
        ]
      }
    },
    {
      "num": 2,
      "topicId": "fp-range",
      "title": "Range, Density and Precision",
      "sourcePage": 3,
      "sourceEnd": 5,
      "nbPages": [
        3,
        4,
        5
      ],
      "points": [
        {
          "term": "Range, Density and Precision",
          "desc": "في نموذج شكل 10.18 المبسّط، كل قيم حقل الأس بتتفسّر كأعداد Normal. مع 8 bits وBias 127، الأس الحقيقي يمتد من سالب 127 لموجب 128. بعدين الكتاب ينتقل لـIEEE ويحجز نمطين؛ الحدود مش هتفضل نفسها."
        }
      ],
      "depth": {
        "paragraphs": [
          "لو مكتوب typical normalized format استخدم فروض الرسم. لو مكتوب IEEE 754 استخدم القيم المحجوزة والـSubnormals. ماتخلطش أكبر finite مع Infinity."
        ]
      },
      "notebook": {
        "lines": [
          {
            "en": "In Figure 10.18’s illustrative model, the positive endpoints are 2⁻¹²⁷ and (2−2⁻²³) × 2¹²⁸. These are not the IEEE binary32 normal endpoints.",
            "ar": "أصغر موجب فيه كل Fraction Bits صفر والـHidden Bit واحد، مع أصغر أس. أكبر موجب فيه كل الـFraction Bits واحد، مع أكبر أس. مفيش Encoding للصفر لو افترضنا إن كل الأنماط Normal."
          },
          {
            "en": "At fixed width, more exponent bits generally trade significand precision for greater range.",
            "ar": "بتات أس أكتر تخلّي المدى أكبر. لو طول الكلمة ثابت هيتبقى بتات أقل للأرقام المهمة، فالمسافة بين القيم بتكبر. شكل 10.20 يوضّح إن كل عدد داخل المدى مش شرط يبقى قابل للتمثيل بالضبط."
          }
        ]
      }
    },
    {
      "num": 3,
      "topicId": "fp-ieee",
      "title": "IEEE 754 Formats and Special Values",
      "sourcePage": 5,
      "sourceEnd": 9,
      "nbPages": [
        5,
        6,
        7,
        8,
        9
      ],
      "points": [
        {
          "term": "IEEE 754 Formats and Special Values",
          "desc": "صنّف حقل الـExponent قبل ما تحط Hidden 1. في IEEE binary32، لو الحقل بين 1 و254 فهو Normal. لو كله أصفار أو كله آحاد لازم تبص على الـFraction عشان تعرف النوع."
        }
      ],
      "depth": {
        "paragraphs": [
          "رتّب الأسئلة: الحقل المحجوز الأول، ثم الـFraction، ثم الـSign. القاعدة Normal مش معادلة واحدة تنفع لكل Bit Pattern."
        ]
      },
      "notebook": {
        "lines": [
          {
            "en": "Read the widths as sign / exponent / stored fraction. Normal precision includes one implicit leading bit.",
            "ar": "Binary32 فيها 1/8/23، وBinary64 فيها 1/11/52، وBinary128 فيها 1/15/112. الـBias بالترتيب 127 و1023 و16383. الـPrecision العادية 24 و53 و113 لأن الواحد الأول ضمني."
          },
          {
            "en": "In the 2008 classification shown, arithmetic describes operation support, while interchange specifies a portable encoding. Extended intermediate formats need not be interchange formats.",
            "ar": "Arithmetic format يدعم العمليات الإلزامية؛ Basic له Encoding محدد ويدعم الحساب والتبادل؛ Interchange يحدد Encoding ثابت عشان ننقل Data بين منصات. الجدول في الكتاب عن IEEE 754-2008: فيه ثلاث صيغ Binary Basic واثنين Decimal Basic، وBinary16 مذكورة كـInterchange. Extended يزيد دقة أو مدى العمليات الوسيطة، وExtendable يسمح باختيار الدقة والمدى."
          }
        ]
      }
    },
    {
      "num": 4,
      "topicId": "fp-math",
      "title": "Floating-Point Operations",
      "sourcePage": 9,
      "sourceEnd": 11,
      "nbPages": [
        9,
        10,
        11
      ],
      "points": [
        {
          "term": "Floating-Point Operations",
          "desc": "في الجمع لازم الخانات اللي هتجمعها تبقى لها نفس الوزن. في الضرب إحنا بنضرب القيم وبنجمع قوى الأساس، فاختلاف الأسين مش مشكلة من نفس النوع. استخدم الأسس الحقيقية في القوانين، وبعد العملية طبّع الناتج وقرّبه لو مطلوب."
        }
      ],
      "depth": {
        "paragraphs": [
          "في الجمع والطرح الخطوات أربع: Zero check، Align، Combine، Normalize. لو التقريب مطلوب، اعمله بعد تكوين النتيجة بالدقة المتاحة."
        ]
      },
      "notebook": {
        "lines": [
          {
            "en": "For addition or subtraction, handle zeros, align exponents, combine signed significands, then normalize and round.",
            "ar": "حرّك Significand صاحب الأس الأصغر ناحية اليمين، وزوّد أسّه لحد ما يساوي الأس الأكبر. الاتنين دلوقتي على نفس المقياس فتجمعهم بإشاراتهم. تحريك الرقم الأصغر يقلّل أثر البتات اللي ممكن تضيع."
          },
          {
            "en": "Normalize a carry by shifting right and incrementing the exponent; normalize cancellation by shifting left and decrementing the exponent when possible.",
            "ar": "في X−Y اقلب إشارة Y قبل فحص الجمع. لو الناتج صفر ارجع صفر. لو فيه Carry زائد، Shift يمين وزوّد الأس. لو حصل Cancellation وأول بتات اتصفّرت، Shift شمال وقلّل الأس لحد ما ترجع للصيغة المناسبة."
          }
        ]
      }
    },
    {
      "num": 5,
      "topicId": "fp-problems",
      "title": "Worked Floating-Point Problems",
      "sourcePage": 1,
      "sourceEnd": 11,
      "nbPages": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      "points": [
        {
          "term": "Worked Floating-Point Problems",
          "desc": "في الترميز هنطبّع العدد ثم نخزن الأس والـFraction. في فكّ الترميز هنفحص حقل الأس الأول. وفي الحساب هنميّز بين محاذاة الجمع وقوانين الضرب والقسمة. الحالات المختلفة مكتوبة قبل خطوات الحل."
        }
      ],
      "depth": {
        "paragraphs": [
          "اكتب النتيجة بالشكل اللي السؤال طلبه: Bit Pattern أو قيمة أو Exponent أو Significand؛ دول أربع إجابات مش نفس الشيء."
        ]
      },
      "notebook": {
        "lines": [
          {
            "en": "Encode by normalization and biasing; decode by classification, unbiasing when applicable, and interpreting the significand.",
            "ar": "من عدد لبتات: Sign ثم Normalization ثم Bias ثم Trailing Fraction. من بتات لعدد: صنّف الحقل، فك الأس، ورجّع الـLeading Bit المناسب."
          },
          {
            "en": "State the operation and representation before calculating. Keep the exponent and significand steps separate.",
            "ar": "في جمع أو طرح اكتب العددين بنفس الأس الأول. في ضرب أو قسمة اكتب نتيجة الـSignificands ونتيجة الأسس منفصلتين، ثم ارجع للتطبيع."
          }
        ]
      }
    }
  ],
  "recapRefs": [],
  "recap": [
    [
      "Fields, Bias and Normalization",
      "أي رقم ليه أربع عناصر: **Sign** و**Significand** و**Base** و**Exponent**. والـBase ثابت فمش بيتخزّن.\nوالأس بيتخزّن بعد ما نزوّد 127، والـ1 اللي قبل النقطة مش بيتخزّن.",
      "Four elements: sign, significand, base and exponent. The base is implicit."
    ],
    [
      "Range, Density and Precision",
      "أكبر رقم بييجي من أكبر أس، وأصغر موجب بييجي من أصغر أس. واللي برّه الحدود يا إما **Overflow** يا إما **Underflow**.\nولو زوّدنا Bits الأس، المدى بيكبر والدقة بتقل.",
      "More exponent bits give more range; more significand bits give more precision."
    ],
    [
      "IEEE 754 Formats and Special Values",
      "بص على حقل الأس الأول: من 1 لحد 254 يبقى رقم عادي. كله 0 يبقى **Zero** أو **Subnormal**. كله 1 يبقى **Infinity** أو **NaN**.\nوالـFraction صفر ولا لأ هو اللي بيفرّق بين كل اتنين.",
      "Classify the exponent field first, then look at the fraction."
    ],
    [
      "Overflow, Addition and Subtraction",
      "أربع خطوات: شوف الأصفار، ووحّد الأسين، واجمع، وظبّط الشكل.\nو**Positive overflow** في الرقم كله، و**Exponent overflow** في الأس، و**Significand overflow** مجرد Carry وبيتصلّح.",
      "Check for zeros, align the significands, add them, then normalize the result."
    ],
    [
      "Worked Floating-Point Problems",
      "من رقم لـBits: اكتبه Binary، وحرّك النقطة، وزوّد 127، وخزّن اللي بعد النقطة.\nومن Bits لرقم: اطرح 127، ورجّع الـ1 المخفي.",
      "Encode: add 127 and drop the leading 1. Decode: subtract 127 and restore it."
    ]
  ],
  "problemsId": "fp-problems",
  "figures": {
    "10.18": {
      "number": "10.18",
      "title": "Typical 32-bit format and four sign/exponent combinations"
    },
    "10.19": {
      "number": "10.19",
      "title": "Representable ranges: integers and the illustrative normalized format"
    },
    "10.20": {
      "number": "10.20",
      "title": "Spacing of representable floating-point numbers"
    },
    "10.21": {
      "number": "10.21",
      "title": "IEEE binary32, binary64 and binary128 layouts"
    },
    "10.22": {
      "number": "10.22",
      "title": "Floating-point addition and subtraction flowchart"
    }
  },
  "overview": {
    "title": "How a computer stores 9.5",
    "arTitle": "الفصل ده بيقول إيه؟",
    "paragraphs": [
      "الكمبيوتر بيخزّن أصفار ووحايد بس. طب رقم زي 9.5 بيتخزّن إزاي؟ ورقم كبير جدًا، أو صغير جدًا؟ الحل إننا نكتبه زي الصيغة العلمية: الأرقام المهمة لوحدها، وأس بيقول النقطة فين. ده اسمه **Floating-point**.",
      "هنبدأ بأجزاء الرقم وإزاي الأس بيتخزّن، وبعدها شكل **IEEE** في 32 bits، وبعدها الجمع والطرح. وفي الآخر المسائل، وأولهم تحويل 9.5، ودي مسألة الدكتور."
    ],
    "english": "A floating-point number is a sign, a significand and an exponent, stored in fixed fields."
  },
  "videoCoverage": {
    "note": "الفيديو بيشرح الـSingle Precision بس. القيم الخاصة، والـBinary64، والجمع والطرح، خدهم من الشرح هنا ومن المسائل.",
    "videos": [
      {
        "title": "Binary32 · single-precision representation",
        "originalTitle": "COA | Understanding Single Precision Floating - Point بالعربي",
        "scopeLabel": "Single-precision floating-point representation · §10.4 support, not the whole extract.",
        "author": "ElhosseiniAcademy",
        "language": "عربي",
        "duration": "27:29",
        "url": "https://www.youtube.com/watch?v=GC3-n156N2s"
      }
    ]
  }
};

window.ARCH_CHAPTER_QUIZZES = window.ARCH_CHAPTER_QUIZZES || {};
window.ARCH_CHAPTER_QUIZZES['10'] = {
  "id": "10",
  "lectureId": "8",
  "title": "Chapter 10 · Computer Arithmetic",
  "shortTitle": "Chapter 10 · Computer Arithmetic",
  "shortTab": "Chapter 10",
  "kicker": "Chapter 10 · §10.4 + the five November 7 questions",
  "lessonUrl": "lesson.html?lecture=8",
  "summaryUrl": "summary.html?lecture=8",
  "questions": [
    {
      "id": "fp-03",
      "lectureId": "8",
      "num": "Q34",
      "group": "archive",
      "source": "Final Jan 2023 · Q34; also Final 2022 Q25 · wording normalized",
      "q": "For a normal binary32 value with true exponent +20, which exponent field is stored?",
      "whyPoints": [
        "00010100: مش الإجابة — ده 20 من غير Bias.",
        "10010011: صح — 20 زائد 127 يدي 147، وترميزه 10010011.",
        "01101011: مش الإجابة — ده ناتج Bias مع −20.",
        "11111111: مش الإجابة — ده حقل محجوز في IEEE."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=15",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "00010100",
        "10010011",
        "01101011",
        "11111111"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-04",
      "lectureId": "8",
      "num": "E1",
      "group": "textbook",
      "source": "Stallings · Figure 10.18 · adapted",
      "q": "Flipping only the sign bit of a finite nonzero normal encoding changes what?",
      "whyPoints": [
        "The exponent from E to −E: مش الإجابة — الأس له حقل مستقل.",
        "The magnitude to its reciprocal: مش الإجابة — مفيش قسمة حصلت.",
        "The fraction width: مش الإجابة — العرض ثابت.",
        "The sign of the represented value: صح — نفس المقدار بعلامة عكسية."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=2",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "The exponent from E to −E",
        "The magnitude to its reciprocal",
        "The fraction width",
        "The sign of the represented value"
      ],
      "correct": 3,
      "keepOrder": true
    },
    {
      "id": "fp-05",
      "lectureId": "8",
      "num": "E2",
      "group": "textbook",
      "source": "Stallings · p. 351 · adapted",
      "q": "Which normalized form represents 0.110₂ × 2⁵?",
      "whyPoints": [
        "1.10₂ × 2⁴: صح — الـSignificand اتضاعفت، فلازم نقلّل الأس بواحد.",
        "1.10₂ × 2⁶: مش الإجابة — كده كبّرنا العاملين.",
        "0.110₂ × 2⁴: مش الإجابة — صغّرنا القيمة ولسه مش Normal.",
        "1.10₂ × 2⁵: مش الإجابة — نسيْنا نعوّض تغيير النقطة."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=2",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "1.10₂ × 2⁴",
        "1.10₂ × 2⁶",
        "0.110₂ × 2⁴",
        "1.10₂ × 2⁵"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-06",
      "lectureId": "8",
      "num": "Q57",
      "group": "archive",
      "source": "Final Jan 2024 · Q57",
      "q": "Decode the true exponent in 0 | 10010010 | 10100000000000000000000.",
      "whyPoints": [
        "127: مش الإجابة — ده Bias مش الناتج.",
        "−110: مش الإجابة — الحقل أكبر من 127 فالأس موجب.",
        "146: مش الإجابة — ده e المخزّن قبل الطرح.",
        "19: صح — 146 ناقص 127 يساوي 19."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=10",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "127",
        "−110",
        "146",
        "19"
      ],
      "correct": 3,
      "keepOrder": true
    },
    {
      "id": "fp-07",
      "lectureId": "8",
      "num": "Q58",
      "group": "archive",
      "source": "Final Jan 2024 · Q58",
      "q": "For the same normal encoding with trailing bits 101000…0, what is the full significand?",
      "whyPoints": [
        "0.625: مش الإجابة — دي قيمة الجزء الكسري بس.",
        "0.5703125: مش الإجابة — الأوزان الصحيحة لأول وثالث بت هي النصف والثمن.",
        "1.5703125: مش الإجابة — ده تفسير غير صحيح للخانة الثالثة.",
        "1.625: صح — رجّع الـHidden 1: واحد ونص وثمن."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=10",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "0.625",
        "0.5703125",
        "1.5703125",
        "1.625"
      ],
      "correct": 3,
      "keepOrder": true
    },
    {
      "id": "fp-08",
      "lectureId": "8",
      "num": "Q53",
      "group": "archive",
      "source": "Final Jan 2025 · Q53",
      "q": "For 0 | 00110011 | 00100000000000000000000, find the true exponent.",
      "whyPoints": [
        "127: مش الإجابة — ده مقدار الـBias.",
        "51: مش الإجابة — ده الحقل وهو unsigned.",
        "−110: مش الإجابة — الحقل 51 مش 17.",
        "−76: صح — اطرح 127 من 51."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=5",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "127",
        "51",
        "−110",
        "−76"
      ],
      "correct": 3,
      "keepOrder": true
    },
    {
      "id": "fp-09",
      "lectureId": "8",
      "num": "Q54",
      "group": "archive",
      "source": "Final Jan 2025 · Q54",
      "q": "For that normal number with trailing fraction 001000…0, what is the significand?",
      "whyPoints": [
        "1.125: صح — أول 1 بعد النقطة في خانة الثمن ومعاه الواحد الضمني.",
        "1.625: مش الإجابة — ده ناتج .101 مش .001.",
        "0.125: مش الإجابة — دي Fraction فقط.",
        "0.625: مش الإجابة — ده لا يتوافق مع البتات ولا فيه Hidden 1."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=5",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "mcq",
      "options": [
        "1.125",
        "1.625",
        "0.125",
        "0.625"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-10",
      "lectureId": "8",
      "num": "Q28",
      "group": "archive",
      "source": "Final Jan 2024 · Q28 · illustrative model stated",
      "q": "Under Figure 10.18’s illustrative normal-only model, which positive magnitudes lie below its representable range?",
      "whyPoints": [
        "All positive x below 2¹²⁷: مش الإجابة — الحد ده كبير ومش حد أصغر Normal.",
        "0 < x < 2⁻¹²⁷: صح — أقل Normal في النموذج المبسط هو 2⁻¹²⁷.",
        "All positive x below 2¹²⁸: مش الإجابة — المجال ده يشمل أعداد قابلة للتمثيل.",
        "Only x = 0: مش الإجابة — في مقادير غير صفرية أصغر من الحد."
      ],
      "topicId": "fp-range",
      "slide": 2,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=8",
      "origin": "Chapter 10 · 10.4 · Range, Density and Precision",
      "type": "mcq",
      "options": [
        "All positive x below 2¹²⁷",
        "0 < x < 2⁻¹²⁷",
        "All positive x below 2¹²⁸",
        "Only x = 0"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-11",
      "lectureId": "8",
      "num": "Q44",
      "group": "exam-variant",
      "source": "Final Jan 2024 · Q44 / Final Jan 2023 Q8 · model clarified",
      "q": "Which is the largest positive finite IEEE binary32 value?",
      "whyPoints": [
        "2¹²⁸: مش الإجابة — ده أعلى من كل finite binary32.",
        "(2−2⁻²³) × 2¹²⁷: صح — أكبر Significand طبيعية مع أكبر أس IEEE طبيعي.",
        "(2−2⁻²³) × 2¹²⁸: مش الإجابة — ده حد النموذج المبسّط اللي يسمح بالأس +128.",
        "2⁻¹²⁶: مش الإجابة — ده أصغر Normal موجب."
      ],
      "topicId": "fp-range",
      "slide": 2,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=9",
      "origin": "Chapter 10 · 10.4 · Range, Density and Precision",
      "type": "mcq",
      "options": [
        "2¹²⁸",
        "(2−2⁻²³) × 2¹²⁷",
        "(2−2⁻²³) × 2¹²⁸",
        "2⁻¹²⁶"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-12",
      "lectureId": "8",
      "num": "Q47",
      "group": "exam-variant",
      "source": "Final Jan 2023 · Q47 / Final 2022 Q52 · clarify the ordering",
      "q": "Among negative normal IEEE binary32 numbers, which is numerically greatest (closest to zero)?",
      "whyPoints": [
        "−(2−2⁻²³) × 2¹²⁷: مش الإجابة — ده الأبعد من الصفر بين الـfinite negative normals.",
        "−2⁻¹⁴⁹: مش الإجابة — ده Subnormal مش Normal.",
        "−2⁻¹²⁶: صح — أصغر Normal موجب لما يبقى سالب هو الأقرب للصفر ضمن الـNormals.",
        "−∞: مش الإجابة — دي أصغر مش أكبر، وكمان مش Normal."
      ],
      "topicId": "fp-range",
      "slide": 2,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=15",
      "origin": "Chapter 10 · 10.4 · Range, Density and Precision",
      "type": "mcq",
      "options": [
        "−(2−2⁻²³) × 2¹²⁷",
        "−2⁻¹⁴⁹",
        "−2⁻¹²⁶",
        "−∞"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "fp-13",
      "lectureId": "8",
      "num": "R1",
      "group": "textbook",
      "source": "Stallings · Figure 10.20 · adapted",
      "q": "At fixed storage width, allocating more bits to the exponent usually has which effect?",
      "whyPoints": [
        "More range but less significand precision: صح — البتات الزيادة للأس جاية على حساب الـFraction.",
        "Both range and precision necessarily increase: مش الإجابة — الزيادة في الاتنين تحتاج عرض أكتر في المقارنة دي.",
        "More than 2³² patterns in a 32-bit word: مش الإجابة — عدد الأنماط ثابت مع عرض الكلمة.",
        "All numbers become equally spaced: مش الإجابة — الـSpacing بيختلف مع الأس."
      ],
      "topicId": "fp-range",
      "slide": 2,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=4",
      "origin": "Chapter 10 · 10.4 · Range, Density and Precision",
      "type": "mcq",
      "options": [
        "More range but less significand precision",
        "Both range and precision necessarily increase",
        "More than 2³² patterns in a 32-bit word",
        "All numbers become equally spaced"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-14",
      "lectureId": "8",
      "num": "Q62",
      "group": "archive",
      "source": "Final Jan 2024 · Q62 · normal range made explicit",
      "q": "For finite normal binary32 numbers, what is the range of true exponents?",
      "whyPoints": [
        "−128 to +127: مش الإجابة — ده مدى Two’s complement لثمان بتات مش هنا.",
        "−127 to +128: مش الإجابة — ده المدى الخام لو استخدمت كل الأكواد بدون حجز.",
        "−126 to +127: صح — الحقل الطبيعي من 1 لحد 254 وبعد طرح 127 يبقى −126 لحد +127.",
        "−127 to +126: مش الإجابة — لا يطابق طرح الـBias من الحدين الطبيعيين."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=10",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "−128 to +127",
        "−127 to +128",
        "−126 to +127",
        "−127 to +126"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "fp-15",
      "lectureId": "8",
      "num": "Q54",
      "group": "exam-variant",
      "source": "Final Jan 2024 · Q54 · specify the format",
      "q": "How can zero be encoded in IEEE binary32?",
      "whyPoints": [
        "Only with an all-one exponent: مش الإجابة — كل آحاد للأس تدي Infinity أو NaN.",
        "Exponent and fraction zero; either sign bit: صح — فيه +0 و−0، نفس الأس والـFraction وإشارة مختلفة.",
        "Only with a trailing fraction of all ones: مش الإجابة — ده مش شرط الصفر.",
        "It cannot be represented: مش الإجابة — صحيح فقط لو الكلام عن نموذج Normal-only البسيط، مش IEEE."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=10",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "Only with an all-one exponent",
        "Exponent and fraction zero; either sign bit",
        "Only with a trailing fraction of all ones",
        "It cannot be represented"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-16",
      "lectureId": "8",
      "num": "S1",
      "group": "textbook",
      "source": "Stallings · Table 10.5 · adapted",
      "q": "If e is zero but F is not zero in binary32, what leading bit and scaling exponent are used?",
      "whyPoints": [
        "1 and −127: مش الإجابة — لا تستخدم 1 في Subnormal.",
        "0 and −127: مش الإجابة — في Subnormal الأس الفعّال 1−bias.",
        "1 and −126: مش الإجابة — الأس صحيح لكن الـLeading Bit غلط.",
        "0 and −126: صح — ده اللي يسمح بالتدرّج ناحية الصفر."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=8",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "1 and −127",
        "0 and −127",
        "1 and −126",
        "0 and −126"
      ],
      "correct": 3,
      "keepOrder": true
    },
    {
      "id": "fp-17",
      "lectureId": "8",
      "num": "S2",
      "group": "textbook",
      "source": "Stallings · Table 10.5 · adapted",
      "q": "All exponent bits are one and F is nonzero. The value is _____.",
      "whyPoints": [
        "the largest finite number: مش الإجابة — أكبر finite يستخدم e=254.",
        "a signed zero: مش الإجابة — الصفر له أس صفري.",
        "a NaN: صح — nonzero Fraction مع الأس المحجوز كله آحاد يحدد NaN.",
        "always +infinity: مش الإجابة — Infinity محتاجة F=0."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=8",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "the largest finite number",
        "a signed zero",
        "a NaN",
        "always +infinity"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "fp-18",
      "lectureId": "8",
      "num": "S3",
      "group": "practice",
      "source": "Practice · actual versus stored precision",
      "q": "Which pair gives the stored fraction width and normal precision for binary64?",
      "whyPoints": [
        "52 and 53: صح — 52 مخزّنة ومعها الواحد الضمني.",
        "53 and 52: مش الإجابة — عكست المخزّن والفعلي.",
        "11 and 52: مش الإجابة — 11 عرض الأس.",
        "52 and 1023: مش الإجابة — 1023 Bias مش Precision."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=6",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "52 and 53",
        "53 and 52",
        "11 and 52",
        "52 and 1023"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-19",
      "lectureId": "8",
      "num": "S4",
      "group": "practice",
      "source": "Practice · lower limit",
      "q": "What is the smallest positive binary32 subnormal?",
      "whyPoints": [
        "2⁻¹²⁶: مش الإجابة — ده أصغر Normal.",
        "2⁻¹²⁷: مش الإجابة — ده مش أقل قيمة Subnormal.",
        "2⁻¹⁴⁹: صح — أقل Fraction غير صفرية 2⁻²³ تتضرب في 2⁻¹²⁶.",
        "2⁻¹⁵⁰: مش الإجابة — ده أدق من أصغر خطوة representable."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=6",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "mcq",
      "options": [
        "2⁻¹²⁶",
        "2⁻¹²⁷",
        "2⁻¹⁴⁹",
        "2⁻¹⁵⁰"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "fp-20",
      "lectureId": "8",
      "num": "A1",
      "group": "textbook",
      "source": "Stallings · §10.5 · Figure 10.22",
      "q": "During alignment for addition, what is done to the operand with the smaller exponent?",
      "whyPoints": [
        "Shift its significand right and increment its exponent: صح — كده القيمة تفضل على نفس الوزن لحد فقد البتات بسبب الدقة المحدودة.",
        "Shift its significand left without changing the exponent: مش الإجابة — ده يغير القيمة.",
        "Replace its sign by zero: مش الإجابة — الإشارة مش وسيلة محاذاة.",
        "Add the two biased exponent fields: مش الإجابة — الجمع مش بيجمع الأسس."
      ],
      "topicId": "fp-math",
      "slide": 4,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=10",
      "origin": "Chapter 10 · 10.5 · opening · Floating-Point Operations",
      "type": "mcq",
      "options": [
        "Shift its significand right and increment its exponent",
        "Shift its significand left without changing the exponent",
        "Replace its sign by zero",
        "Add the two biased exponent fields"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-21",
      "lectureId": "8",
      "num": "A2",
      "group": "textbook",
      "source": "Stallings · §10.5 · normalization",
      "q": "A sum of like-signed binary significands produces 10.1₂ at the shared exponent. How is it normalized?",
      "whyPoints": [
        "Shift left and increase exponent: مش الإجابة — كده مش هنوصل لـ1.f.",
        "Shift right and increment exponent: صح — 10.1 تتحول لـ1.01 ونزوّد الأس عشان القيمة تثبت.",
        "Shift right and decrement exponent: مش الإجابة — تقليل الأس يصغّر الناتج مرتين.",
        "Erase the carry without compensation: مش الإجابة — فقدنا قيمة الـCarry."
      ],
      "topicId": "fp-math",
      "slide": 4,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=11",
      "origin": "Chapter 10 · 10.5 · opening · Floating-Point Operations",
      "type": "mcq",
      "options": [
        "Shift left and increase exponent",
        "Shift right and increment exponent",
        "Shift right and decrement exponent",
        "Erase the carry without compensation"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-23",
      "lectureId": "8",
      "num": "Q58",
      "group": "archive",
      "source": "Final Jan 2025 · Q58 · fields separated",
      "q": "Which binary32 encoding represents (0111.001)₂?",
      "whyPoints": [
        "0 | 10000001 | 11001000000000000000000: صح — العدد موجب، وبعد التطبيع 1.11001 والأس 2.",
        "0 | 00000010 | 11001000000000000000000: مش الإجابة — ده الأس الحقيقي من غير Bias.",
        "0 | 10000001 | 11100100000000000000000: مش الإجابة — بتات الجزء المخزّن مش بتات العدد الأصلي قبل التطبيع.",
        "1 | 10000001 | 11001000000000000000000: مش الإجابة — العلامة موجبة في السؤال."
      ],
      "topicId": "fp-problems",
      "slide": 5,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=4",
      "origin": "Chapter 10 · 10.4–10.5 · Worked Floating-Point Problems",
      "type": "mcq",
      "options": [
        "0 | 10000001 | 11001000000000000000000",
        "0 | 00000010 | 11001000000000000000000",
        "0 | 10000001 | 11100100000000000000000",
        "1 | 10000001 | 11001000000000000000000"
      ],
      "correct": 0,
      "keepOrder": true
    },
    {
      "id": "fp-24",
      "lectureId": "8",
      "num": "Q59",
      "group": "archive",
      "source": "Final Jan 2024 · Q59 · equivalent choices",
      "q": "For the bit pattern in Q57, what is the represented value?",
      "whyPoints": [
        "0.625 × 2¹⁴⁶: مش الإجابة — نسيت الـHidden 1 والـBias مع بعض.",
        "1.625 × 2¹⁹: صح — ده الأس بعد الطرح والـSignificand بعد استرجاع الواحد.",
        "1.5703125 × 2¹²⁷: مش الإجابة — البتات والـExponent غير مطابقين.",
        "1.625 × 2¹⁴⁶: مش الإجابة — 146 هو e المخزّن."
      ],
      "topicId": "fp-problems",
      "slide": 5,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=10",
      "origin": "Chapter 10 · 10.4–10.5 · Worked Floating-Point Problems",
      "type": "mcq",
      "options": [
        "0.625 × 2¹⁴⁶",
        "1.625 × 2¹⁹",
        "1.5703125 × 2¹²⁷",
        "1.625 × 2¹⁴⁶"
      ],
      "correct": 1,
      "keepOrder": true
    },
    {
      "id": "fp-25",
      "lectureId": "8",
      "num": "Q55",
      "group": "archive",
      "source": "Final Jan 2025 · Q55 · equivalent choices",
      "q": "For the Q53 encoding, what is the represented value?",
      "whyPoints": [
        "0.125 × 2⁵¹: مش الإجابة — الـFraction والـExponent هنا مخزّنين، مش القيمة النهائية.",
        "1.625 × 2¹²⁷: مش الإجابة — ده مش الـSignificand ولا الأس في الورقة.",
        "1.125 × 2⁻⁷⁶: صح — الـSign موجب؛ 1.125 × 2⁻⁷⁶.",
        "0.625 × 2⁻¹¹⁰: مش الإجابة — البِتّات لا تدي القيم دي."
      ],
      "topicId": "fp-problems",
      "slide": 5,
      "sourceUrl": "materials/arch/COA_Past_Papers.pdf#page=5",
      "origin": "Chapter 10 · 10.4–10.5 · Worked Floating-Point Problems",
      "type": "mcq",
      "options": [
        "0.125 × 2⁵¹",
        "1.625 × 2¹²⁷",
        "1.125 × 2⁻⁷⁶",
        "0.625 × 2⁻¹¹⁰"
      ],
      "correct": 2,
      "keepOrder": true
    },
    {
      "id": "fp-26",
      "lectureId": "8",
      "num": "Q2.d",
      "group": "archive",
      "source": "Past paper · Q2(d) · year not shown",
      "q": "What are the essential elements of the IEEE 754 32-bit floating-point format?",
      "whyPoints": [
        "في الإجابة حدّد widths ودور الـBias وشرط الـHidden 1. السؤال ظاهر في الورقة المصوّرة، وسنتها مش ظاهرة."
      ],
      "topicId": "fp-basics",
      "slide": 1,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=6",
      "origin": "Chapter 10 · 10.4 · Fields, Bias and Normalization",
      "type": "essay",
      "modelAnswerEn": [
        "One sign bit, an 8-bit biased exponent with bias 127, and 23 stored trailing significand bits. The radix is two; normal numbers have an implicit leading 1."
      ]
    },
    {
      "id": "fp-28",
      "lectureId": "8",
      "num": "W3",
      "group": "exam-variant",
      "source": "Final Jan 2024 Q28/Q44/Q54/Q62 · compare the two models",
      "q": "Explain why the illustrative normal-only range differs from the normal range in IEEE binary32.",
      "whyPoints": [
        "اقرا كلمة IEEE ولا typical وماتجاوبش بحفظ حد من سياق تاني."
      ],
      "topicId": "fp-range",
      "slide": 2,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=3",
      "origin": "Chapter 10 · 10.4 · Range, Density and Precision",
      "type": "essay",
      "modelAnswerEn": [
        "The illustrative model uses exponent codes 0 through 255 with bias 127, giving −127 through +128 and no separate zero encoding.",
        "IEEE reserves codes 0 and 255. Normals use codes 1 through 254 (−126 through +127); zero, subnormals, infinities and NaNs use reserved codes."
      ]
    },
    {
      "id": "fp-29",
      "lectureId": "8",
      "num": "W4",
      "group": "textbook",
      "source": "Stallings · Table 10.5 · written practice",
      "q": "Classify the reserved exponent encodings in binary32.",
      "whyPoints": [
        "حدّد الأس ثم الـFraction. ما تحطش الـHidden 1 مع الأنماط المحجوزة."
      ],
      "topicId": "fp-ieee",
      "slide": 3,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=8",
      "origin": "Chapter 10 · 10.4 · IEEE 754 Formats and Special Values",
      "type": "essay",
      "modelAnswerEn": [
        "Exponent zero: zero fraction means signed zero; nonzero fraction means subnormal.",
        "Exponent all ones: zero fraction means signed infinity; nonzero fraction means NaN."
      ]
    },
    {
      "id": "fp-30",
      "lectureId": "8",
      "num": "W5",
      "group": "textbook",
      "source": "Stallings · Fig. 10.22 · written practice",
      "q": "Briefly describe the four phases of floating-point addition/subtraction.",
      "whyPoints": [
        "وضح أن توحيد الأسين قبل جمع القيم. في الطرح تغيير الإشارة يسبق الـZero check."
      ],
      "topicId": "fp-math",
      "slide": 4,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=10",
      "origin": "Chapter 10 · 10.5 · opening · Floating-Point Operations",
      "type": "essay",
      "modelAnswerEn": [
        "Check for zeros (negate the second operand for subtraction). Align the significands to a common exponent. Add the signed significands. Normalize the nonzero result and round to the available precision."
      ]
    },
    {
      "id": "fp-31",
      "lectureId": "8",
      "num": "W6",
      "group": "practice",
      "source": "Practice · exact cancellation and precision",
      "q": "Why can a finite-precision sum lose information during alignment, and how is exact cancellation handled?",
      "whyPoints": [
        "فقد خانة صغيرة أثناء المحاذاة غير إن الناتج نفسه صفر، وغير Exponent Overflow."
      ],
      "topicId": "fp-problems",
      "slide": 5,
      "sourceUrl": "materials/arch/Arch_Ch10_Book.pdf#page=11",
      "origin": "Chapter 10 · 10.4–10.5 · Worked Floating-Point Problems",
      "type": "essay",
      "modelAnswerEn": [
        "Right-shifting the smaller operand can discard low-order digits. A zero significand after signed addition represents an exact zero rather than a value to keep left-shifting."
      ]
    },
    {
      "id": "dr10-95",
      "num": "1 · comment",
      "group": "doctor",
      "type": "essay",
      "source": "Dr. Nabil Lashin · November 7 lecture comment (transcribed by student)",
      "q": "Represent the number (9.5)₁₀ in IEEE 754, 32-bit floating-point format.",
      "modelAnswerEn": [
        "0 10000010 00110000000000000000000"
      ],
      "whyPoints": [
        "العدد موجب، فـs صفر. 9.5 بالعشري تساوي 1001.1 بالثنائي.",
        "طبّعها إلى 1.0011 في 2 أس 3. أضف Bias 127 للأس الحقيقي.",
        "130 في 8 بتات هي 10000010. خزّن 0011 بعد الواحد الضمني ثم كمّل أصفار لحد 23 بت."
      ],
      "topicId": "fp-problems",
      "lectureId": "8",
      "slide": 5,
      "origin": "Chapter 10 · 10.4–10.5 · نص منقول من تعليق الدكتور",
      "externalUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "workedId": "fp-doctor-95"
    },
    {
      "id": "dr10-10-8",
      "num": "10.8",
      "group": "doctor",
      "type": "essay",
      "source": "Dr. Nabil Lashin · November 7 lecture comment (transcribed by student)",
      "q": "What are the four essential elements of a number in floating-point notation?",
      "modelAnswerEn": [
        "Sign: determines whether the number is positive or negative.",
        "Significand: contains the significant digits.",
        "Radix (base): the base raised to the exponent, usually implicit in the format.",
        "Exponent: scales the significand by a power of the radix."
      ],
      "whyPoints": [
        "Sign: يختار علامة العدد كله، مش علامة الأس.",
        "Significand: الأرقام اللي شايلة الدقة.",
        "Radix: في Binary الأساس اتنين؛ موجود في معنى الصيغة حتى لو مش متخزّن في الكلمة.",
        "Exponent: يحدد عامل القياس ومكان النقطة. المطلوب أربع عناصر للـNotation، مش ثلاث حقول مخزّنة."
      ],
      "topicId": "fp-basics",
      "lectureId": "8",
      "slide": 1,
      "origin": "Chapter 10 · 10.4 · نص منقول من تعليق الدكتور",
      "externalUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
    },
    {
      "id": "dr10-10-9",
      "num": "10.9",
      "group": "doctor",
      "type": "essay",
      "source": "Dr. Nabil Lashin · November 7 lecture comment (transcribed by student)",
      "q": "What is the benefit of using biased representation for the exponent portion of a floating-point number?",
      "modelAnswerEn": [
        "Adding a fixed bias encodes negative and nonnegative true exponents in an unsigned field.",
        "The unsigned ordering of normal exponent codes preserves the ordering of their true exponents, simplifying exponent comparison."
      ],
      "whyPoints": [
        "بدل بت إشارة منفصلة للأس، نضيف Bias ثابت. الأس السالب يبقى له كود موجب صغير.",
        "لو E الأولى أصغر من التانية، إضافة نفس الـBias للاتنين تحفظ الترتيب. ده يسهّل المقارنة كأعداد unsigned. ما نعمّمش على مقارنة كل IEEE patterns كـsigned integers."
      ],
      "topicId": "fp-basics",
      "lectureId": "8",
      "slide": 1,
      "origin": "Chapter 10 · 10.4 · نص منقول من تعليق الدكتور",
      "externalUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
    },
    {
      "id": "dr10-10-10",
      "num": "10.10",
      "group": "doctor",
      "type": "essay",
      "source": "Dr. Nabil Lashin · November 7 lecture comment (transcribed by student)",
      "q": "What are the differences among positive overflow, exponent overflow, and significand overflow?",
      "modelAnswerEn": [
        "Positive overflow: a positive result is larger than the largest positive finite representable number.",
        "Exponent overflow: the required true exponent exceeds the format’s upper limit; this can occur for a positive or negative result.",
        "Significand overflow: a carry out of the leading significand position, for example when adding like-signed values. Shift right and increase the exponent; exponent overflow occurs only if the adjusted exponent is too large."
      ],
      "whyPoints": [
        "Positive overflow بيحكم على قيمة موجبة نهائية خرجت فوق الحد.",
        "Exponent overflow بيحكم على الأس المطلوب بعد التطبيع؛ إشارة العدد ممكن تكون سالبة أو موجبة.",
        "Significand overflow هو Carry بعد جمع الـSignificands. ممكن يتصلّح بتطبيع واحد، فمش لازم العملية النهائية تكون overflow."
      ],
      "topicId": "fp-range",
      "lectureId": "8",
      "slide": 2,
      "origin": "Chapter 10 · 10.4 · نص منقول من تعليق الدكتور",
      "externalUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
    },
    {
      "id": "dr10-10-11",
      "num": "10.11",
      "group": "doctor",
      "type": "essay",
      "source": "Dr. Nabil Lashin · November 7 lecture comment (transcribed by student)",
      "q": "What are the basic elements of floating-point addition and subtraction?",
      "modelAnswerEn": [
        "Check zeros; for subtraction, change the sign of the second operand.",
        "Align the significands by shifting the one with the smaller exponent right and increasing its exponent.",
        "Add the signed significands (or subtract as required).",
        "Normalize the result and round to the available precision."
      ],
      "whyPoints": [
        "في الطرح اقلب إشارة Y عشان تتحوّل لجمع بإشارة. بعد فحص الصفر، اشتغل على قيم finite غير صفرية.",
        "لازم الخانات تتساوى في الوزن. حرّك Significand صاحب الأس الأصغر ناحية اليمين وارفع الأس.",
        "اجمع بعد المحاذاة. لو الناتج صفر ارجع صفر.",
        "طبّع الناتج غير الصفري: Carry يحرّك يمين ويرفع الأس؛ Cancellation قد يحتاج تحريك شمال. قرّب عند حدود الدقة."
      ],
      "topicId": "fp-math",
      "lectureId": "8",
      "slide": 4,
      "origin": "Chapter 10 · 10.10–10.11 · lecturer questions · نص منقول من تعليق الدكتور",
      "externalUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/",
      "sourceUrl": "https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/"
    }
  ]
};

window.ARCH_SUMMARIES = window.ARCH_SUMMARIES || {};
window.ARCH_SUMMARIES['8'] = {
  "title": "Computer Arithmetic",
  "badgeCode": "CS221 · CH 10",
  "shortTitle": "Chapter 10 · pp. 350–360",
  "lessonUrl": "lesson.html?lecture=8",
  "masteryUrl": "quiz.html?chapter=10&set=doctor",
  "questionHeading": "November 7 · Professor’s Questions",
  "sectionHeadings": {
    "concepts": "Key definitions",
    "comparisons": "Compare the formats",
    "formulas": "Worked methods",
    "traps": "Common exam mistakes"
  },
  "concepts": [
    {
      "term": "Fields, Bias and Normalization",
      "tag": "10.4",
      "enPoints": [
        "Sign bit: The sign bit controls the sign of the entire value, not the sign of its exponent.",
        "Biased exponent: For a normal number, stored exponent e equals true exponent E plus the bias.",
        "Normalization: A normalized nonzero binary significand has the form 1.f; adjust the exponent to preserve the value.",
        "Trailing fraction and full significand: Binary32 stores 23 trailing fraction bits, giving 24 bits of precision for normal numbers."
      ],
      "arPoints": [
        "صفر يعني موجب، وواحد يعني سالب. نفس العدد لو قلبنا إشارته بس، الـExponent والـFraction يفضلوا زي ما هم. الأس السالب يصغّر المقدار، مش شرط يخلي العدد سالب.",
        "نسمي البتات المخزّنة e والأس الحقيقي E. وقت الترميز نضيف الـBias للأس الحقيقي؛ وقت فك الترميز نطرحها. المقارنة بين أنماط الأس unsigned بتحافظ على ترتيب الأسس. ده لا يجعل مقارنة كل الأنماط السالبة أو NaN كأعداد صحيحة قاعدة صحيحة.",
        "في العدد الثنائي الطبيعي غير الصفري خلّي أول 1 شمال النقطة. لما تحرّك النقطة ناحية الشمال، كبّر الأس بنفس عدد النقلات؛ ولما تحرّكها ناحية اليمين، صغّره. القيمة نفسها ما تتغيّرش.",
        "الـTrailing Fraction هي البتات بعد النقطة. في Normal binary32 الواحد قبل النقطة مفهوم مش متخزّن. مثلًا .101 في الثنائي تساوي 0.625، لكن الـSignificand الكاملة 1.625. لو السؤال طالب field اكتب البتات؛ لو طالب value of significand رجّع الواحد."
      ]
    },
    {
      "term": "Range, Density and Precision",
      "tag": "10.4",
      "enPoints": [
        "Range in the illustrative model: In Figure 10.18’s illustrative model, the positive endpoints are 2⁻¹²⁷ and (2−2⁻²³) × 2¹²⁸. These are not the IEEE binary32 normal endpoints.",
        "Range versus precision: At fixed width, more exponent bits generally trade significand precision for greater range.",
        "Radix choice: A larger exponent radix can increase range at the expense of effective precision for a fixed encoding."
      ],
      "arPoints": [
        "أصغر موجب فيه كل Fraction Bits صفر والـHidden Bit واحد، مع أصغر أس. أكبر موجب فيه كل الـFraction Bits واحد، مع أكبر أس. مفيش Encoding للصفر لو افترضنا إن كل الأنماط Normal.",
        "بتات أس أكتر تخلّي المدى أكبر. لو طول الكلمة ثابت هيتبقى بتات أقل للأرقام المهمة، فالمسافة بين القيم بتكبر. شكل 10.20 يوضّح إن كل عدد داخل المدى مش شرط يبقى قابل للتمثيل بالضبط.",
        "في مثال IBM الأساس 16 مش 2. عشرين كقوة للاتنين تساوي خمس قوى للستاشر، فبتتغيّر قيمة الأس المخزّن لنفس عامل القياس. الأساس الأكبر يوسّع المدى لكل عدد ثابت من بتات الأس، لكن مش بيزود عدد الأنماط."
      ]
    },
    {
      "term": "IEEE 754 Formats and Special Values",
      "tag": "10.4",
      "enPoints": [
        "Binary layouts: Read the widths as sign / exponent / stored fraction. Normal precision includes one implicit leading bit.",
        "Format families in the supplied edition: In the 2008 classification shown, arithmetic describes operation support, while interchange specifies a portable encoding. Extended intermediate formats need not be interchange formats.",
        "Normal: A binary32 normal uses 1 ≤ e ≤ 254, E = e − 127 and an implicit leading 1.",
        "Signed zero: All-zero exponent and fraction encode signed zero; the sign bit selects +0 or −0.",
        "Subnormal: A subnormal uses exponent 1 − bias and leading 0. The smallest positive binary32 subnormal is 2⁻¹⁴⁹.",
        "Infinity: All-one exponent and zero fraction encode signed infinity.",
        "NaN: All-one exponent and nonzero fraction encode NaN. The leading fraction bit distinguishes quiet versus signaling NaN in the convention shown."
      ],
      "arPoints": [
        "Binary32 فيها 1/8/23، وBinary64 فيها 1/11/52، وBinary128 فيها 1/15/112. الـBias بالترتيب 127 و1023 و16383. الـPrecision العادية 24 و53 و113 لأن الواحد الأول ضمني.",
        "Arithmetic format يدعم العمليات الإلزامية؛ Basic له Encoding محدد ويدعم الحساب والتبادل؛ Interchange يحدد Encoding ثابت عشان ننقل Data بين منصات. الجدول في الكتاب عن IEEE 754-2008: فيه ثلاث صيغ Binary Basic واثنين Decimal Basic، وBinary16 مذكورة كـInterchange. Extended يزيد دقة أو مدى العمليات الوسيطة، وExtendable يسمح باختيار الدقة والمدى.",
        "لما e لا صفر ولا كلها آحاد، رجّع الـHidden 1 واطرح الـBias. في IEEE binary32 أصغر أس Normal هو −126، وأكبره +127. أصغر موجب Normal هو 2⁻¹²⁶، وأكبر finite هو حاصل استخدام أكبر أس مع كل Fraction Bits واحد.",
        "لو e صفر والـFraction صفر، القيمة Zero. الـSign هي اللي تفرّق بين النمطين. ما تحسبش الحالة دي بالـHidden 1 ولا تقول إن IEEE ما يمثلش الصفر.",
        "لو e صفر والـFraction مش صفر، الـLeading Bit تبقى 0. الأس المستخدم في binary32 هو −126، مش −127. أصغر Fraction غير صفرية بت واحدة في الآخر؛ معاها أصغر مقدار موجب هو 2⁻¹⁴⁹. وجود Subnormals يسمح بقيم صغيرة قبل الوصول للصفر.",
        "لو e كلها آحاد والـFraction صفر، ده موجب أو سالب Infinity حسب الـSign. ده مش أكبر عدد finite، لأن أكبر finite لازم يستخدم e=254.",
        "لو e كلها آحاد والـFraction مش صفر، ده NaN. في جدول الملف أول بت في الـFraction يفرّق quiet عن signaling: لو صفر لازم يكون فيه بت تانية بواحد عشان ما تبقاش Infinity. الـSign مش طريقة تصنيف NaN كموجب أو سالب."
      ]
    },
    {
      "term": "Overflow, Addition and Subtraction",
      "tag": "10.10–10.11 · lecturer questions",
      "enPoints": [
        "Align then add: For addition or subtraction, handle zeros, align exponents, combine signed significands, then normalize and round.",
        "Subtract and normalize: Normalize a carry by shifting right and incrementing the exponent; normalize cancellation by shifting left and decrementing the exponent when possible.",
        "Three meanings of overflow: Positive overflow refers to the positive finite range; exponent overflow refers to the exponent limit; significand overflow is a carry requiring normalization."
      ],
      "arPoints": [
        "حرّك Significand صاحب الأس الأصغر ناحية اليمين، وزوّد أسّه لحد ما يساوي الأس الأكبر. الاتنين دلوقتي على نفس المقياس فتجمعهم بإشاراتهم. تحريك الرقم الأصغر يقلّل أثر البتات اللي ممكن تضيع.",
        "في X−Y اقلب إشارة Y قبل فحص الجمع. لو الناتج صفر ارجع صفر. لو فيه Carry زائد، Shift يمين وزوّد الأس. لو حصل Cancellation وأول بتات اتصفّرت، Shift شمال وقلّل الأس لحد ما ترجع للصيغة المناسبة.",
        "ابدأ بمكان المشكلة: في النتيجة الموجبة كلها، ولا في الأس، ولا في أعلى الـSignificand؟ ممكن اتنين من التعريفات ينطبقوا على نفس العملية، لكن مش شرط."
      ]
    },
    {
      "term": "Worked Floating-Point Problems",
      "tag": "10.4–10.5",
      "enPoints": [
        "Encode or decode: Encode by normalization and biasing; decode by classification, unbiasing when applicable, and interpreting the significand.",
        "Alignment and normalization: Align to a common exponent, combine, normalize and round."
      ],
      "arPoints": [
        "من عدد لبتات: Sign ثم Normalization ثم Bias ثم Trailing Fraction. من بتات لعدد: صنّف الحقل، فك الأس، ورجّع الـLeading Bit المناسب.",
        "قبل الجمع أو الطرح، اكتب العددين بنفس الأس. بعد جمع الـSignificands افحص الناتج: صفر، أو Carry، أو قيمة محتاجة تحريك شمال. بعدها اكتب النمط النهائي."
      ]
    }
  ],
  "comparisons": [
    {
      "title": "IEEE formats · Table 10.3",
      "titleAr": "المقاسات والحدود للأعداد الطبيعية",
      "headers": [
        "Format",
        "Exponent / fraction bits",
        "Bias",
        "Normal E",
        "Normal precision",
        "Min. subnormal"
      ],
      "rows": [
        [
          "binary32",
          "8 / 23",
          "127",
          "−126 … +127",
          "24 bits",
          "2⁻¹⁴⁹"
        ],
        [
          "binary64",
          "11 / 52",
          "1023",
          "−1022 … +1023",
          "53 bits",
          "2⁻¹⁰⁷⁴"
        ],
        [
          "binary128",
          "15 / 112",
          "16383",
          "−16382 … +16383",
          "113 bits",
          "2⁻¹⁶⁴⁹⁴"
        ]
      ]
    },
    {
      "title": "Special encodings · Table 10.5",
      "headers": [
        "Stored exponent",
        "Fraction",
        "Class"
      ],
      "rows": [
        [
          "All zeros",
          "Zero",
          "Signed zero"
        ],
        [
          "All zeros",
          "Nonzero",
          "Subnormal; leading 0"
        ],
        [
          "Neither reserved pattern",
          "Any",
          "Normal; leading 1"
        ],
        [
          "All ones",
          "Zero",
          "Signed infinity"
        ],
        [
          "All ones",
          "Nonzero",
          "NaN"
        ]
      ]
    }
  ],
  "formulas": [
    {
      "title": "November 7 · encode 9.5",
      "lines": [
        "9.5 in decimal; IEEE 754 binary32.",
        "0 10000010 00110000000000000000000"
      ],
      "steps": [
        "9 فيها 8 و1، فتبقى 1001. والنص هو أول خانة بعد النقطة في الثنائي.",
        "العدد موجب فـs=0. حرّك النقطة ثلاث خانات ناحية الشمال واحتفظ بعدد النقلات كأس حقيقي.",
        "المطلوب e المخزّن مش E. الـ130 في ثماني Bits تساوي 10000010.",
        "الواحد اللي قبل النقطة ضمني؛ خزّن 0011 فقط ثم أضف 19 صفر عشان يبقى الحقل 23 بت. دي الإجابة المنقولة عن الدكتور ومطابقة للحساب."
      ]
    },
    {
      "title": "Figure 10.18 · four encodings",
      "lines": [
        "Magnitude: 1.1010001₂; True E: +20 or −20; Bias: 127",
        "For E = +20 use e = 10010011; for E = −20 use e = 01101011. Use s = 0 for positive and 1 for negative. Fraction = 10100010000000000000000 in each case."
      ],
      "steps": [
        "ما تخزّنش الـ1 اللي شمال العلامة. كمّل البتات يمين بأصفار لحد 23.",
        "147 عشري تتحول لثمان بتات.",
        "مع +Number البت الأول صفر، ومع −Number البت الأول واحد. باقي الحقول زي بعض.",
        "اطرح 20 من 127؛ ما تستعملش Two’s complement.",
        "نفس حقل الأس للموجب والسالب عند نفس E."
      ]
    },
    {
      "title": "January final · encode a binary fraction",
      "lines": [
        "Input: 0111.001₂; Format: IEEE binary32; Field widths: 1 | 8 | 23",
        "0 | 10000001 | 11001000000000000000000 = 0x40E40000. The represented value is exactly 7.125."
      ],
      "steps": [
        "حرّك النقطة خانتين شمال عشان يبقى قبلها واحد بس. العدد موجب.",
        "استخدم Bias 127؛ 129 في ثماني بتات هو 10000001.",
        "خد 11001 بس وكمّل أصفار لحد 23. الواحد قبل العلامة ضمني."
      ]
    },
    {
      "title": "Decode the January papers",
      "lines": [
        "January 2024 · Q57–59: 0 | 10010010 | 10100000000000000000000; January 2025 · Q53–55: 0 | 00110011 | 00100000000000000000000",
        "January 2024: E = 19, significand = 1.625, value = 1.625 × 2¹⁹. January 2025: E = −76, significand = 1.125, value = 1.125 × 2⁻⁷⁶."
      ],
      "steps": [
        "10010010 تساوي 146. اطرح الـBias عشان تجيب الأس الحقيقي.",
        "بعد النقطة .101 يعني نصف وثمن. ابدأ بواحد لأن القيمة Normal.",
        "الـSign صفر فالإشارة موجبة.",
        "00110011 تساوي 51 بالـDecimal.",
        "بعد النقطة .001 يعني ثمن بس. ضيف الواحد الضمني.",
        "ده عدد موجب صغير، مش عدد سالب."
      ]
    },
    {
      "title": "Typical vs IEEE · range and zero",
      "lines": [
        "Sign: 1 bit; Stored exponent: 8 bits; bias 127; Fraction: 23 bits",
        "Illustrative normal-only: 2⁻¹²⁷ to (2−2⁻²³)×2¹²⁸; no zero pattern. IEEE binary32 normals: 2⁻¹²⁶ to (2−2⁻²³)×2¹²⁷; smallest positive subnormal: 2⁻¹⁴⁹; zero has its own encoding."
      ],
      "steps": [
        "اطرح 127 من الطرفين.",
        "أقل Significand طبيعية واحد، وأكبرها أقل من اتنين بمقدار أصغر خطوة للـFraction.",
        "آخر حقل طبيعي هو 254 مش 255، وأول واحد 1 مش صفر.",
        "اختر أقل Fraction غير صفرية مع Leading Zero وأس فعال −126.",
        "لو الأس والـFraction أصفار، يبقى Zero بالعلامة المناسبة. مفيش Hidden 1 هنا."
      ]
    },
    {
      "title": "Normalization and a nonterminating fraction",
      "lines": [
        "Integer part: 263 = 100000111₂; Fraction: 0.3 has a recurring binary expansion; Assumption: Round to nearest, ties to even for the binary32 check",
        "Normalized value begins 1.0000011101001100110011…₂ × 2⁸. Rounded binary32: 0 | 10000111 | 00000111010011001100110 (0x4383A666)."
      ],
      "steps": [
        "في 100000111.010011… حرّك النقطة 8 خانات شمال. الأس الحقيقي 8.",
        "أضف الـBias واكتب الناتج في ثماني Bits.",
        "الـFraction الأصلية متكررة؛ binary32 يحتفظ بـ23 بت ويقرّب. الإشارة صفر."
      ]
    },
    {
      "title": "Page 359 · align before adding",
      "lines": [
        "Operand X: 123 × 10⁰; Operand Y: 456 × 10⁻²; Assumption: Sufficient precision for this exact example",
        "After alignment, (123 + 4.56) × 10⁰ = 127.56. The aligned value of Y did not change."
      ],
      "steps": [
        "الفرق بين صفر وسالب اتنين خانتين عشريتين.",
        "ارفع أس Y لصفر وفي المقابل اقسم الـSignificand على 100.",
        "دلوقتي الآحاد مع الآحاد والكسور مع الكسور."
      ]
    }
  ],
  "traps": [
    {
      "title": "Fields, Bias and Normalization",
      "points": [
        "قبل ما تجاوب: هل المطلوب e ولا E؟ وهل المطلوب الـ23 bits المخزّنة ولا القيمة الكاملة 1.f؟"
      ],
      "english": "The sign bit controls the sign of the entire value, not the sign of its exponent.",
      "badge": "10.4"
    },
    {
      "title": "Range, Density and Precision",
      "points": [
        "لو مكتوب typical normalized format استخدم فروض الرسم. لو مكتوب IEEE 754 استخدم القيم المحجوزة والـSubnormals. ماتخلطش أكبر finite مع Infinity."
      ],
      "english": "In Figure 10.18’s illustrative model, the positive endpoints are 2⁻¹²⁷ and (2−2⁻²³) × 2¹²⁸. These are not the IEEE binary32 normal endpoints.",
      "badge": "10.4"
    },
    {
      "title": "IEEE 754 Formats and Special Values",
      "points": [
        "رتّب الأسئلة: الحقل المحجوز الأول، ثم الـFraction، ثم الـSign. القاعدة Normal مش معادلة واحدة تنفع لكل Bit Pattern."
      ],
      "english": "Read the widths as sign / exponent / stored fraction. Normal precision includes one implicit leading bit.",
      "badge": "10.4"
    },
    {
      "title": "Overflow, Addition and Subtraction",
      "points": [
        "افحص الصفر، وحّد الأسين، اجمع القيم بإشاراتها، ثم طبّع وقرّب. Carry قابل للتطبيع مش دليل لوحده إن الأس خرج عن الحد."
      ],
      "english": "For addition or subtraction, handle zeros, align exponents, combine signed significands, then normalize and round.",
      "badge": "10.10–10.11 · lecturer questions"
    },
    {
      "title": "Worked Floating-Point Problems",
      "points": [
        "اكتب النتيجة بالشكل اللي السؤال طلبه: Bit Pattern أو قيمة أو Exponent أو Significand؛ دول أربع إجابات مش نفس الشيء."
      ],
      "english": "Encode by normalization and biasing; decode by classification, unbiasing when applicable, and interpreting the significand.",
      "badge": "10.4–10.5"
    }
  ],
  "examQA": [
    {
      "source": "د. نبيل · تعليق 7 نوفمبر · Comment Q1",
      "q": "Represent the number (9.5)₁₀ in IEEE 754, 32-bit floating-point format.",
      "answer": "0 10000010 00110000000000000000000",
      "whyPoints": [
        "العدد موجب، فـs صفر. 9.5 بالعشري تساوي 1001.1 بالثنائي.",
        "طبّعها إلى 1.0011 في 2 أس 3. أضف Bias 127 للأس الحقيقي.",
        "130 في 8 بتات هي 10000010. خزّن 0011 بعد الواحد الضمني ثم كمّل أصفار لحد 23 بت."
      ]
    },
    {
      "source": "د. نبيل · تعليق 7 نوفمبر · 10.8",
      "q": "What are the four essential elements of a number in floating-point notation?",
      "answer": "Sign: determines whether the number is positive or negative.\nSignificand: contains the significant digits.\nRadix (base): the base raised to the exponent, usually implicit in the format.\nExponent: scales the significand by a power of the radix.",
      "whyPoints": [
        "Sign: يختار علامة العدد كله، مش علامة الأس.",
        "Significand: الأرقام اللي شايلة الدقة.",
        "Radix: في Binary الأساس اتنين؛ موجود في معنى الصيغة حتى لو مش متخزّن في الكلمة.",
        "Exponent: يحدد عامل القياس ومكان النقطة. المطلوب أربع عناصر للـNotation، مش ثلاث حقول مخزّنة."
      ]
    },
    {
      "source": "د. نبيل · تعليق 7 نوفمبر · 10.9",
      "q": "What is the benefit of using biased representation for the exponent portion of a floating-point number?",
      "answer": "Adding a fixed bias encodes negative and nonnegative true exponents in an unsigned field.\nThe unsigned ordering of normal exponent codes preserves the ordering of their true exponents, simplifying exponent comparison.",
      "whyPoints": [
        "بدل بت إشارة منفصلة للأس، نضيف Bias ثابت. الأس السالب يبقى له كود موجب صغير.",
        "لو E الأولى أصغر من التانية، إضافة نفس الـBias للاتنين تحفظ الترتيب. ده يسهّل المقارنة كأعداد unsigned. ما نعمّمش على مقارنة كل IEEE patterns كـsigned integers."
      ]
    },
    {
      "source": "د. نبيل · تعليق 7 نوفمبر · 10.10",
      "q": "What are the differences among positive overflow, exponent overflow, and significand overflow?",
      "answer": "Positive overflow: a positive result is larger than the largest positive finite representable number.\nExponent overflow: the required true exponent exceeds the format’s upper limit; this can occur for a positive or negative result.\nSignificand overflow: a carry out of the leading significand position, for example when adding like-signed values. Shift right and increase the exponent; exponent overflow occurs only if the adjusted exponent is too large.",
      "whyPoints": [
        "Positive overflow بيحكم على قيمة موجبة نهائية خرجت فوق الحد.",
        "Exponent overflow بيحكم على الأس المطلوب بعد التطبيع؛ إشارة العدد ممكن تكون سالبة أو موجبة.",
        "Significand overflow هو Carry بعد جمع الـSignificands. ممكن يتصلّح بتطبيع واحد، فمش لازم العملية النهائية تكون overflow."
      ]
    },
    {
      "source": "د. نبيل · تعليق 7 نوفمبر · 10.11",
      "q": "What are the basic elements of floating-point addition and subtraction?",
      "answer": "Check zeros; for subtraction, change the sign of the second operand.\nAlign the significands by shifting the one with the smaller exponent right and increasing its exponent.\nAdd the signed significands (or subtract as required).\nNormalize the result and round to the available precision.",
      "whyPoints": [
        "في الطرح اقلب إشارة Y عشان تتحوّل لجمع بإشارة. بعد فحص الصفر، اشتغل على قيم finite غير صفرية.",
        "لازم الخانات تتساوى في الوزن. حرّك Significand صاحب الأس الأصغر ناحية اليمين وارفع الأس.",
        "اجمع بعد المحاذاة. لو الناتج صفر ارجع صفر.",
        "طبّع الناتج غير الصفري: Carry يحرّك يمين ويرفع الأس؛ Cancellation قد يحتاج تحريك شمال. قرّب عند حدود الدقة."
      ]
    }
  ],
  "quick": [
    [
      "Fields, Bias and Normalization",
      "The sign bit controls the sign of the entire value, not the sign of its exponent."
    ],
    [
      "Range, Density and Precision",
      "In Figure 10.18’s illustrative model, the positive endpoints are 2⁻¹²⁷ and (2−2⁻²³) × 2¹²⁸. These are not the IEEE binary32 normal endpoints."
    ],
    [
      "IEEE 754 Formats and Special Values",
      "Read the widths as sign / exponent / stored fraction. Normal precision includes one implicit leading bit."
    ],
    [
      "Overflow, Addition and Subtraction",
      "For addition or subtraction, handle zeros, align exponents, combine signed significands, then normalize and round."
    ],
    [
      "Worked Floating-Point Problems",
      "Encode by normalization and biasing; decode by classification, unbiasing when applicable, and interpreting the significand."
    ],
    [
      "9.5 → binary32",
      "0 10000010 00110000000000000000000"
    ]
  ],
  "glossary": [
    [
      "Sign bit",
      1,
      "The sign bit controls the sign of the entire value, not the sign of its exponent.",
      "صفر يعني موجب، وواحد يعني سالب. نفس العدد لو قلبنا إشارته بس، الـExponent والـFraction يفضلوا زي ما هم. الأس السالب يصغّر المقدار، مش شرط يخلي العدد سالب."
    ],
    [
      "Biased exponent",
      1,
      "For a normal number, stored exponent e equals true exponent E plus the bias.",
      "نسمي البتات المخزّنة e والأس الحقيقي E. وقت الترميز نضيف الـBias للأس الحقيقي؛ وقت فك الترميز نطرحها. المقارنة بين أنماط الأس unsigned بتحافظ على ترتيب الأسس. ده لا يجعل مقارنة كل الأنماط السالبة أو NaN كأعداد صحيحة قاعدة صحيحة."
    ],
    [
      "Normalization",
      1,
      "A normalized nonzero binary significand has the form 1.f; adjust the exponent to preserve the value.",
      "في العدد الثنائي الطبيعي غير الصفري خلّي أول 1 شمال النقطة. لما تحرّك النقطة ناحية الشمال، كبّر الأس بنفس عدد النقلات؛ ولما تحرّكها ناحية اليمين، صغّره. القيمة نفسها ما تتغيّرش."
    ],
    [
      "Trailing fraction and full significand",
      1,
      "Binary32 stores 23 trailing fraction bits, giving 24 bits of precision for normal numbers.",
      "الـTrailing Fraction هي البتات بعد النقطة. في Normal binary32 الواحد قبل النقطة مفهوم مش متخزّن. مثلًا .101 في الثنائي تساوي 0.625، لكن الـSignificand الكاملة 1.625. لو السؤال طالب field اكتب البتات؛ لو طالب value of significand رجّع الواحد."
    ],
    [
      "Range in the illustrative model",
      2,
      "In Figure 10.18’s illustrative model, the positive endpoints are 2⁻¹²⁷ and (2−2⁻²³) × 2¹²⁸. These are not the IEEE binary32 normal endpoints.",
      "أصغر موجب فيه كل Fraction Bits صفر والـHidden Bit واحد، مع أصغر أس. أكبر موجب فيه كل الـFraction Bits واحد، مع أكبر أس. مفيش Encoding للصفر لو افترضنا إن كل الأنماط Normal."
    ],
    [
      "Range versus precision",
      2,
      "At fixed width, more exponent bits generally trade significand precision for greater range.",
      "بتات أس أكتر تخلّي المدى أكبر. لو طول الكلمة ثابت هيتبقى بتات أقل للأرقام المهمة، فالمسافة بين القيم بتكبر. شكل 10.20 يوضّح إن كل عدد داخل المدى مش شرط يبقى قابل للتمثيل بالضبط."
    ],
    [
      "Radix choice",
      2,
      "A larger exponent radix can increase range at the expense of effective precision for a fixed encoding.",
      "في مثال IBM الأساس 16 مش 2. عشرين كقوة للاتنين تساوي خمس قوى للستاشر، فبتتغيّر قيمة الأس المخزّن لنفس عامل القياس. الأساس الأكبر يوسّع المدى لكل عدد ثابت من بتات الأس، لكن مش بيزود عدد الأنماط."
    ],
    [
      "Binary layouts",
      3,
      "Read the widths as sign / exponent / stored fraction. Normal precision includes one implicit leading bit.",
      "Binary32 فيها 1/8/23، وBinary64 فيها 1/11/52، وBinary128 فيها 1/15/112. الـBias بالترتيب 127 و1023 و16383. الـPrecision العادية 24 و53 و113 لأن الواحد الأول ضمني."
    ],
    [
      "Format families in the supplied edition",
      3,
      "In the 2008 classification shown, arithmetic describes operation support, while interchange specifies a portable encoding. Extended intermediate formats need not be interchange formats.",
      "Arithmetic format يدعم العمليات الإلزامية؛ Basic له Encoding محدد ويدعم الحساب والتبادل؛ Interchange يحدد Encoding ثابت عشان ننقل Data بين منصات. الجدول في الكتاب عن IEEE 754-2008: فيه ثلاث صيغ Binary Basic واثنين Decimal Basic، وBinary16 مذكورة كـInterchange. Extended يزيد دقة أو مدى العمليات الوسيطة، وExtendable يسمح باختيار الدقة والمدى."
    ],
    [
      "Normal",
      3,
      "A binary32 normal uses 1 ≤ e ≤ 254, E = e − 127 and an implicit leading 1.",
      "لما e لا صفر ولا كلها آحاد، رجّع الـHidden 1 واطرح الـBias. في IEEE binary32 أصغر أس Normal هو −126، وأكبره +127. أصغر موجب Normal هو 2⁻¹²⁶، وأكبر finite هو حاصل استخدام أكبر أس مع كل Fraction Bits واحد."
    ],
    [
      "Signed zero",
      3,
      "All-zero exponent and fraction encode signed zero; the sign bit selects +0 or −0.",
      "لو e صفر والـFraction صفر، القيمة Zero. الـSign هي اللي تفرّق بين النمطين. ما تحسبش الحالة دي بالـHidden 1 ولا تقول إن IEEE ما يمثلش الصفر."
    ],
    [
      "Subnormal",
      3,
      "A subnormal uses exponent 1 − bias and leading 0. The smallest positive binary32 subnormal is 2⁻¹⁴⁹.",
      "لو e صفر والـFraction مش صفر، الـLeading Bit تبقى 0. الأس المستخدم في binary32 هو −126، مش −127. أصغر Fraction غير صفرية بت واحدة في الآخر؛ معاها أصغر مقدار موجب هو 2⁻¹⁴⁹. وجود Subnormals يسمح بقيم صغيرة قبل الوصول للصفر."
    ],
    [
      "Infinity",
      3,
      "All-one exponent and zero fraction encode signed infinity.",
      "لو e كلها آحاد والـFraction صفر، ده موجب أو سالب Infinity حسب الـSign. ده مش أكبر عدد finite، لأن أكبر finite لازم يستخدم e=254."
    ],
    [
      "NaN",
      3,
      "All-one exponent and nonzero fraction encode NaN. The leading fraction bit distinguishes quiet versus signaling NaN in the convention shown.",
      "لو e كلها آحاد والـFraction مش صفر، ده NaN. في جدول الملف أول بت في الـFraction يفرّق quiet عن signaling: لو صفر لازم يكون فيه بت تانية بواحد عشان ما تبقاش Infinity. الـSign مش طريقة تصنيف NaN كموجب أو سالب."
    ],
    [
      "Align then add",
      4,
      "For addition or subtraction, handle zeros, align exponents, combine signed significands, then normalize and round.",
      "حرّك Significand صاحب الأس الأصغر ناحية اليمين، وزوّد أسّه لحد ما يساوي الأس الأكبر. الاتنين دلوقتي على نفس المقياس فتجمعهم بإشاراتهم. تحريك الرقم الأصغر يقلّل أثر البتات اللي ممكن تضيع."
    ],
    [
      "Subtract and normalize",
      4,
      "Normalize a carry by shifting right and incrementing the exponent; normalize cancellation by shifting left and decrementing the exponent when possible.",
      "في X−Y اقلب إشارة Y قبل فحص الجمع. لو الناتج صفر ارجع صفر. لو فيه Carry زائد، Shift يمين وزوّد الأس. لو حصل Cancellation وأول بتات اتصفّرت، Shift شمال وقلّل الأس لحد ما ترجع للصيغة المناسبة."
    ],
    [
      "Three meanings of overflow",
      4,
      "Positive overflow refers to the positive finite range; exponent overflow refers to the exponent limit; significand overflow is a carry requiring normalization.",
      "ابدأ بمكان المشكلة: في النتيجة الموجبة كلها، ولا في الأس، ولا في أعلى الـSignificand؟ ممكن اتنين من التعريفات ينطبقوا على نفس العملية، لكن مش شرط."
    ],
    [
      "Encode or decode",
      5,
      "Encode by normalization and biasing; decode by classification, unbiasing when applicable, and interpreting the significand.",
      "من عدد لبتات: Sign ثم Normalization ثم Bias ثم Trailing Fraction. من بتات لعدد: صنّف الحقل، فك الأس، ورجّع الـLeading Bit المناسب."
    ],
    [
      "Alignment and normalization",
      5,
      "Align to a common exponent, combine, normalize and round.",
      "قبل الجمع أو الطرح، اكتب العددين بنفس الأس. بعد جمع الـSignificands افحص الناتج: صفر، أو Carry، أو قيمة محتاجة تحريك شمال. بعدها اكتب النمط النهائي."
    ]
  ]
};
