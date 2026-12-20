/* Lecture 3 (Chapter 3 · Part 1): Output Primitives #1 — Points & Bresenham's Line Algorithm (30 Slides) */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['3'] = {
    id: '3',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH3 #1',
    kicker: 'الفصل الثالث · الجزء الأول — رسم الخط المستقيم',
    title: 'بدائيات الإخراج وخوارزمية Bresenham لرسم الخط المستقيم',
    subtitle: 'شرح تفصيلي لـ 30 سلايد: النقط، الـ Jaggies، معادلة الخط، اشتقاق خوارزمية Bresenham، وتتبع المثال الرقمي الكامل (20, 10) → (30, 18).',
    sourceFile: 'CG_03_Output_Primitives_2024_2025.pdf',
    pdfPath: 'materials/cg/CG_03_Output_Primitives_2024_2025.pdf',
    slideBasePath: 'materials/slides/cg-lec3',
    masteryUrl: 'line-mastery.html',
    masteryLabel: 'دليل حل مسائل Bresenham Line',
    sections: [
      { id: 'points-raster', title: 'النقط والخطوط وتأثير الـ Jaggies', from: 1, to: 10 },
      { id: 'line-eq', title: 'معادلة الخط والميل (y = mx + b)', from: 11, to: 13 },
      { id: 'bresenham', title: 'اشتقاق وخطوات خوارزمية Bresenham', from: 14, to: 26 },
      { id: 'line-example', title: 'المثال المحلول خطوة بخطوة (20,10) → (30,18)', from: 27, to: 30 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة الثالثة — الفصل الثالث (الجزء 1: Output Primitives)',
        enTitle: 'Chapter 3: Output Primitives #1',
        explanation: [
          'ده شرح سلايد 1: بداية الفصل الثالث المهم جداً في المنهج (`Output Primitives`) — الأشكال الهندسية الأساسية زي النقط والخطوط والدواير والمضلعات اللي بنركّب بيها أي مشهد رسومي على الشاشة.',
          'الجزء الأول هنا بياخدك خطوة بخطوة من أبسط حاجة (رسم النقطة) لحد أهم خوارزمية مسائل في الشابتر كله: **خوارزمية Bresenham لرسم الخط المستقيم** بكل اشتقاقها الرياضي ومثالها الرقمي الكامل.'
        ],
        points: [
          {
            term: 'Chapter_3 — Output Primitives',
            desc: [
              'البدائيات الأساسية (`Output Primitives`) هي الهياكل الهندسية الأولية (`Basic geometric structures`) اللي بنوصف بيها أي مشهد (`Scene`) على الشاشة.',
              'أمثلتها: النقط (`Points`)، الخطوط المستقيمة (`Straight lines`)، الدواير والمنحنيات (`Circles & curves`)، والمضلعات (`Polygons`).',
              'التعريف ده جه عليه السؤال رقم 1 في ميدتيرم 2025 بالنص!'
            ]
          }
        ],
        notebook: {
          title: 'Output Primitives — Chapter 3:',
          lines: [
            {
              en: 'Output primitives: basic geometric structures of a scene.',
              ar: 'بدائيات الإخراج: هياكل هندسية أساسية لوصف المشهد.'
            },
            {
              en: 'Examples: points, straight lines, circles, curves, polygons.',
              ar: 'أمثلتها: النقط، الخطوط، الدواير، المنحنيات، والمضلعات.'
            }
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Q1',
          items: [
            {
              en: 'The basic geometric structures that describe a scene on display are called ____? → Output primitives.',
              ar: 'أول سؤال في ميدتيرم 2025 بالنص!'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'عنوان الموضوع الأول: النقط (Points)',
        enTitle: 'Points',
        explanation: [
          'ده شرح سلايد 2: سلايد عنوان بتفتح أول وأبسط بدائية في الجرافيكس وهي **النقطة (`Point`)**.',
          'أي شكل معقد في شاشات الـ `Raster` — سواء خط أو دايرة أو مجسم ثلاثي الأبعاد — بيتكسر في النهاية لمجموعة نقط (`Pixels`) بتتنوّر على الشاشة.'
        ],
        points: [
          {
            term: 'Points',
            desc: 'النقطة هي أبسط `Output Primitive`، وعملية تحويل إحداثي رياضي واحد لمكان بكسل مضيء على الشاشة اسمها `Point plotting`.'
          }
        ],
        notebook: {
          title: 'Topic 1 — Points:',
          lines: [
            {
              en: 'A point is the simplest output primitive on raster displays.',
              ar: 'النقطة هي أبسط بدائية إخراج على شاشات الراستر.'
            },
            {
              en: 'Complex graphics break down into plotted pixel positions.',
              ar: 'أي شكل معقد بيتفكك في النهاية لمجموعة بكسلات.'
            }
          ]
        }
      },
      {
        num: 3,
        title: 'رسم النقطة (Point Plotting) على شاشة CRT',
        enTitle: 'Point Plotting on Output Devices',
        explanation: [
          'ده شرح سلايد 3: لما البرنامج بتاعك يطلب رسم نقطة عند إحداثي معين `(x, y)`، نظام الرسوميات (`Graphics system`) بيترجم الإحداثي ده لعمليات مناسبة لنوع جهاز العرض المتوصل.',
          'مثال واضح على شاشة `CRT`: النظام بيوجّه **شعاع الإلكترونات (`Electron beam`)** لنفس المكان ويفتح الشعاع لحظياً فينوّر **طبقة الفسفور (`Screen phosphor`)** عند الإحداثي المطلوب بالظبط.'
        ],
        points: [
          {
            term: 'Point plotting converts a single coordinate position into operations for the output device.',
            desc: 'عملية `Point plotting` معناها تحويل إحداثي نقطة واحدة جاي من البرنامج لأوامر تشغيل مناسبة لجهاز الإخراج (شاشة، طابعة، أو `Plotter`).'
          },
          {
            term: 'On a CRT monitor, the electron beam is turned on to illuminate the screen phosphor at that location.',
            desc: 'على شاشة الـ `CRT`، بيتم تشغيل شعاع الإلكترونات (`Electron beam`) وتوجيهه عشان ينوّر الفسفور في موضع النقطة المحدد.'
          }
        ],
        notebook: {
          title: 'Point Plotting on CRT:',
          lines: [
            {
              en: 'Point plotting converts one coordinate into device operations.',
              ar: 'رسم النقطة يحوّل الإحداثي لأوامر مناسبة للجهاز.'
            },
            {
              en: 'On CRT, the electron beam illuminates screen phosphor.',
              ar: 'على CRT، شعاع الإلكترونات ينوّر فسفور الشاشة.'
            }
          ]
        },
        depth: {
          title: 'الفرق بين إحداثي البرنامج وإحداثي جهاز العرض',
          paragraphs: [
            'البرنامج عادةً بيشتغل بإحداثيات منطقية أو هندسية (`World Coordinates`)، لكن جهاز العرض ليه شبكة بكسلات وإشارات كهربائية خاصة بيه (`Device Coordinates`).',
            'في شاشات الـ `Raster CRT`، الأمر ده بيتسجل الأول كقيمة لون في ذاكرة الـ `Frame Buffer` عند الخانة `(x, y)`، وأثناء مسح الشاشة بالترتيب (`Refresh cycle`) أول ما شعاع الإلكترونات يعدّي على البكسل ده، شدة الشعاع بتتظبط على اللون المتخزن فينوّر الفسفور.'
          ]
        }
      },
      {
        num: 4,
        title: 'عنوان الموضوع الثاني: خوارزميات رسم الخط المستقيم',
        enTitle: 'Line Drawing Algorithms',
        explanation: [
          'ده شرح سلايد 4: هنا بنبدأ قلب المحاضرة الحقيقي: **خوارزميات رسم الخط المستقيم (`Line Drawing Algorithms`)**.',
          'المطلوب بسيط في شكله لكن عميق في تنفيذه: نديك نقطتين بس (بداية ونهاية)، والخوارزمية تحسب بسرعة ودقة كل البكسلات اللي في النص بينهم عشان الخط يطلع مستقيم ومنتظم.'
        ],
        points: [
          {
            term: 'Line Drawing Algorithms',
            desc: 'خوارزميات تحويل معادلة الخط المستقيم بين نقطتين إلى سلسلة من البكسلات الصحيحة على الشاشة (`Scan-converting a line`).'
          }
        ],
        notebook: {
          title: 'Topic 2 — Line Drawing Algorithms:',
          lines: [
            {
              en: 'Line algorithms compute pixels between two endpoints.',
              ar: 'خوارزميات الخط تحسب كل البكسلات بين نقطتي النهاية.'
            }
          ]
        }
      },
      {
        num: 5,
        title: 'فكرة رسم الخط: الأجهزة التناظرية (Analog) مقابل الرقمية',
        enTitle: 'Line Drawing — Analog / Vector Devices',
        explanation: [
          'ده شرح سلايد 5: عملية رسم الخط بتتم بحساب المواقع الوسطية (`Intermediate positions`) على طول المسار المستقيم بين **نقطتي النهاية (`Two specified endpoints`)**.',
          'الأجهزة التناظرية (`Analog devices`) زي الـ `Vector pen plotter` وشاشات الـ `Random-scan` بتقدر ترسم الخط ناعم ومتصل مباشرة من البداية للنهاية من غير مربعات بكسلات.'
        ],
        points: [
          {
            term: 'Line drawing calculates intermediate positions along a line path between two specified endpoint positions.',
            desc: 'المدخل الأساسي لأي خوارزمية خط هو نقطتي البداية والنهاية `(x1, y1)` و `(x2, y2)`، والخرج هو كل النقط اللي بينهم.'
          },
          {
            term: 'Analog devices (vector pen plotter, random-scan display) plot lines directly and smoothly from endpoint to endpoint.',
            desc: 'في الـ `Vector pen plotter` (قلم بيتحرك ميكانيكياً) أو شاشات `Random-scan`، الخط بيترسم حتة واحدة ناعمة من غير تقريب لبكسلات.'
          }
        ],
        notebook: {
          title: 'Analog / Vector Line Drawing:',
          lines: [
            {
              en: 'Lines connect two specified endpoints via intermediate points.',
              ar: 'رسم الخط يحسب النقط الوسطية بين نقطتي النهاية.'
            },
            {
              en: 'Analog devices (pen plotter, random-scan) draw smooth lines.',
              ar: 'الأجهزة التناظرية ترسم الخط ناعم ومباشرة بلا تدرج.'
            }
          ]
        },
        depth: {
          title: 'ليه شاشات Random-Scan كانت ناعمة لكن اختفت؟',
          paragraphs: [
            'في شاشات الـ `Random-scan (Vector)`، شعاع الإلكترونات مش بيمشي سطر سطر؛ ده بيتحرك مباشرة من `(x1, y1)` لـ `(x2, y2)` بجهد كهربي متصل، فمفيش مربعات بكسلات ولا تدرج (`Jaggies`).',
            'لكن العيب القاتل فيها إنها ما تقدرش تعرض صور واقعية أو ألوان متدرجة ومليانة تفاصيل (زي الألعاب والفيديو)، فعشان كده العالم كله انتقل لشاشات الـ `Raster` الرقمية واضطرينا نخترع خوارزميات سريعة لرسم الخطوط عليها زي `Bresenham`.'
          ]
        }
      },
      {
        num: 6,
        title: 'الأجهزة الرقمية (Digital Devices) ورسم النقط المتقطعة',
        enTitle: 'Analog Deflection vs Digital Discrete Points',
        explanation: [
          'ده شرح سلايد 6: السلايد دي بتكمل المقارنة بوضوح؛ الأجهزة التناظرية بتولّد **جهد انحراف أفقي ورأسي متغير خطياً (`Linearly varying horizontal & vertical deflection voltages`)** عشان تحرك الشعاع بسلاسة تامة.',
          'أما **الأجهزة الرقمية (`Digital devices`)** — زي كل الشاشات الحديثة — فبتعرض الخط عن طريق رسم **نقط منفصلة (`Discrete points`)** بنحسبها من معادلة الخط المستقيم.'
        ],
        points: [
          {
            term: 'Analog devices use linearly varying horizontal and vertical deflection voltages proportional to the required changes in x and y.',
            desc: 'الجهد الكهربي التناظري بيتغير بتناسب خطي مع التغير في `x` و `y` فيطلع خط متصل وناعم.'
          },
          {
            term: 'Digital devices display a straight line segment by plotting discrete points between the two endpoints.',
            desc: 'الأجهزة الرقمية بتحوّل الخط المستمر لمجموعة نقط منفصلة (بكسلات) محسوبة من معادلة الخط.'
          }
        ],
        notebook: {
          title: 'Analog vs Digital Devices:',
          lines: [
            {
              en: 'Analog devices use linearly varying x, y deflection voltages.',
              ar: 'الأجهزة التناظرية تستخدم جهد انحراف متغير خطياً.'
            },
            {
              en: 'Digital devices plot discrete points from the line equation.',
              ar: 'الأجهزة الرقمية تعرض الخط كنقط منفصلة من المعادلة.'
            }
          ]
        }
      },
      {
        num: 7,
        title: 'الـ Frame Buffer وإحداثيات الأعداد الصحيحة (Integer Coordinates)',
        enTitle: 'Raster Display, Frame Buffer & Integer Approximations',
        explanation: [
          'ده شرح سلايد 7: في شاشات الـ `Raster`، أول ما نحسب إحداثيات البكسلات بتاعة الخط، بنخزّن اللون بتاعها في ذاكرة الـ **`Frame Buffer`**، وبعدين وحدة **`Video Controller`** بتقرأ من الـ `Frame Buffer` وتنور البكسلات المناظرة على الشاشة.',
          'ونقطة جوهرية جداً: إحداثيات الشاشة دايماً **أعداد صحيحة (`Integer values`)** (مفيش بكسل رقم `10.48`!)، عشان كده البكسلات المرسومة بتكون دايماً **تقريب (`Approximation`)** لمسار الخط الرياضي الحقيقي.'
        ],
        points: [
          {
            term: 'Line color is loaded into the Frame Buffer; the Video Controller reads from it and plots the screen pixels.',
            desc: 'المسار الرسمي للرسم في الـ `Raster`: حساب الإحداثي ← تخزين اللون في الـ `Frame Buffer` ← الـ `Video Controller` يقرأ ويعرض على الشاشة.'
          },
          {
            term: 'Screen locations are referenced with integer values, so plotted positions only approximate actual line positions.',
            desc: 'لأن الشبكة بكسلات بأرقام صحيحة فقط، أي خط مايل على شاشة رقمية بيكون تقريب للخط المثالي مش مطابق له بنسبة 100%.'
          }
        ],
        notebook: {
          title: 'Frame Buffer & Integer Grid:',
          lines: [
            {
              en: 'Pixel colors load into the frame buffer for display.',
              ar: 'ألوان بكسلات الخط بتتخزن أولاً في الـ Frame Buffer.'
            },
            {
              en: 'The video controller reads it and plots screen pixels.',
              ar: 'الـ Video Controller يقرأ الذاكرة وينوّر البكسلات.'
            },
            {
              en: 'Integer screen coordinates only approximate true line paths.',
              ar: 'إحداثيات الشاشة الصحيحة تدي تقريب للخط الحقيقي فقط.'
            }
          ]
        },
        depth: {
          title: 'ليه الشبكة الصحيحة (Integer Grid) بتعمل خطأ تكميم (Quantization Error)؟',
          paragraphs: [
            'الخط الرياضي الحقيقي ليه عدد لا نهائي من النقط الحقيقية (`Real numbers`)، لكن شاشة الـ `Raster` فيها عدد محدود من المربعات عند إحداثيات صحيحة فقط.',
            'بالتالي أي نقطة غير أفقية أو رأسية أو بزاوية 45 درجة بتقع بين بكسلين، فبنضطر نختار أقرب بكسل صحيح — الفرق الصغير بين مكان الخط الحقيقي ومركز البكسل اللي اخترناه هو اللي بيتجمع ويعمل شكل السِلّم في السلايد الجاية.'
          ]
        }
      },
      {
        num: 8,
        title: 'التقريب وظاهرة التدرج المشرشر — The Jaggies (موضع امتحان!)',
        enTitle: 'Rounding & Stair-Step Effect (The Jaggies)',
        explanation: [
          'ده شرح سلايد 8: لما معادلة الخط تطلعلنا إحداثي فيه كسور زي `(10.48, 20.51)`، لازم نقرّبه لأقرب عدد صحيح عشان نعرف نرسمه في الـ `Frame Buffer`، فبيتحول لبكسل `(10, 21)`.',
          'النتيجة المباشرة للتقريب ده هي إن الخط المايل بيبان مشرشر عامل زي درجات السِلّم — والظاهرة دي ليها اسم مشهور جداً في الامتحانات: **`Stair-step appearance` أو `The Jaggies`**!'
        ],
        points: [
          {
            term: 'Example: a computed line position of (10.48, 20.51) is converted to integer pixel position (10, 21).',
            desc: 'التقريب القياسي لأقرب عدد صحيح: `10.48` أقرب لـ `10` (لأن `.48 < 0.5`)، و `20.51` أقرب لـ `21` (لأن `.51 ≥ 0.5`).'
          },
          {
            term: 'This rounding causes lines to be displayed with a stair-step appearance ("the jaggies"), especially noticeable on low-resolution systems.',
            desc: 'ظاهرة الـ `Jaggies` (السلم المشرشر) بتكون واضحة ومزعجة جداً في الشاشات ذات الدقة المنخفضة (`Low-resolution`).'
          },
          {
            term: 'We can improve line appearance by displaying them on high-resolution systems.',
            desc: 'كل ما زودنا دقة الشاشة (`High resolution`) صغرت البكسلات فدرجات السلم بقت شبه غير مرئية.'
          }
        ],
        notebook: {
          title: 'Rounding & The Jaggies:',
          lines: [
            {
              en: 'Rounding example: (10.48, 20.51) rounds to (10, 21).',
              ar: 'مثال التقريب: (10.48, 20.51) تتقرب لـ (10, 21).'
            },
            {
              en: 'Rounding causes a stair-step effect called "the jaggies".',
              ar: 'التقريب يسبب شكل السلم المشرشر (The Jaggies).'
            },
            {
              en: 'Jaggies stand out on low-res screens; high-res reduces them.',
              ar: 'التدرج يوضح في الدقة المنخفضة ويقل في الدقة العالية.'
            }
          ]
        },
        depth: {
          title: 'الـ Jaggies هي مثال على الـ Aliasing — وإزاي بنعالجها؟',
          paragraphs: [
            'في معالجة الإشارات والجرافيكس، ظاهرة `The Jaggies` هي الشكل البصري لمشكلة اسمها **`Aliasing`**، وبتحصل لأننا بناخد عينات (`Sampling`) لخط مستمر على شبكة بكسلات محدودة.',
            'في حلّين أساسيين لتقليلها: **الأول (Hardware)** نزود دقة الشاشة (`Higher resolution`) فتصغر مربعات البكسلات جداً. **الثاني (Software / Anti-aliasing)** نلوّن البكسلات اللي على حواف الخط بدرجات رمادي أو ألوان متوسطة حسب نسبة تغطية الخط لكل بكسل، فالعين تشوف الخط ناعم حتى على نفس الدقة!'
          ]
        },
        examSpot: {
          tag: 'Very High Yield Term',
          items: [
            {
              en: 'Rounding pixel coordinates to integers produces a stair-step appearance called ____? → The Jaggies.',
              ar: 'احفظ مصطلح `Stair-step / Jaggies` ومثال التقريب `(10.48, 20.51) → (10, 21)`.'
            }
          ]
        }
      },
      {
        num: 9,
        title: 'رسمة تأثير السلم المشرشر (Stair-Step / Jaggies)',
        enTitle: 'Stair-Step Effect (Jaggies) Diagram',
        explanation: [
          'ده شرح سلايد 9: رسمة بصرية ممتازة بتوريك الفرق بين الخط الرياضي المثالي المايل وبين البكسلات المربعة اللي اتنورت فعلياً على شبكة الـ `Raster`.',
          'لاحظ إن الخطوط الأفقية تماماً (`m = 0`) أو الرأسية تماماً أو المايلة بـ `45°` (`m = 1`) بتبان منتظمة، أما أي خط بأي ميل تاني فبيعمل "درجات سلم" (`Jaggies`) واضحة.'
        ],
        points: [
          {
            term: 'Visual illustration of the stair-step effect (Jaggies) on a raster pixel grid',
            desc: [
              'كل ما كان حجم البكسل أكبر (`Low resolution`)، كل ما زاد وضوح درجات السلم بين الصفوف.',
              'الهدف من خوارزميات الخط زي `Bresenham` إنها تختار أقرب بكسل صحيح للخط الحقيقي في كل عمود بحيث التدرج يكون أنعم وأدق ما يمكن.'
            ]
          }
        ],
        notebook: {
          title: 'Stair-Step (Jaggies) Diagram:',
          lines: [
            {
              en: 'Diagonal raster lines jump between integer scan lines.',
              ar: 'الخطوط المايلة تقفز بين صفوف البكسلات بشكل متدرج.'
            },
            {
              en: 'Horizontal, vertical, and 45° lines show no stair-steps.',
              ar: 'الخطوط الأفقية والرأسية و45° تظهر منتظمة بلا تدرج.'
            }
          ]
        }
      },
      {
        num: 10,
        title: 'تنعيم الخطوط وترقيم صفوف المسح (Scan Lines) والأعمدة',
        enTitle: 'Smoothing & Scan-Line / Column Numbering',
        explanation: [
          'ده شرح سلايد 10: بتقدملك حل برمجي أذكى لتقليل الـ `Jaggies` من غير ما نغير الشاشة: **تعديل شدة إضاءة البكسلات (`Adjusting pixel intensities`)** على طول مسار الخط (وده أساس الـ `Anti-aliasing`).',
          'كمان السلايد دي بتحددلك **اتفاقية الترقيم (`Coordinate convention`)** اللي هنمشي عليها في كل خوارزميات الشابتر: صفوف المسح (`Scan lines`, محور `y`) بتترقم من `0` من **تحت لفوق**، والأعمدة (`Pixel columns`, محور `x`) بتترقم من `0` من **الشمال لليمين**.'
        ],
        points: [
          {
            term: 'More effective smoothing on raster displays: adjusting pixel intensities along the line paths.',
            desc: 'تنعيم الخطوط بفاعلية أكبر بيتم عن طريق تدرّج شدة إضاءة البكسلات المجاورة لمسار الخط (`Anti-aliasing`).'
          },
          {
            term: 'Scan lines (y) are numbered consecutively from 0 starting at the bottom of the screen upward.',
            desc: 'صفوف المسح الأفقية (`Scan lines` = قيم `y`) تبدأ من `0` أسفل الشاشة وتزيد لفوق زي المحاور الديكارتية العادية.'
          },
          {
            term: 'Pixel columns (x) are numbered from 0 starting at the left of the screen to the right.',
            desc: 'أعمدة البكسلات (`Pixel columns` = قيم `x`) تبدأ من `0` على الشمال وتزيد ناحية اليمين.'
          }
        ],
        notebook: {
          title: 'Smoothing & Coordinate Convention:',
          lines: [
            {
              en: 'Adjusting pixel intensities smooths lines (anti-aliasing).',
              ar: 'تعديل شدة إضاءة البكسلات ينعّم الحواف المشرشرة.'
            },
            {
              en: 'Scan lines (y) start at 0 from bottom upward.',
              ar: 'صفوف المسح (y) تترقم من 0 أسفل الشاشة لأعلى.'
            },
            {
              en: 'Pixel columns (x) start at 0 from left to right.',
              ar: 'أعمدة البكسلات (x) تترقم من 0 يساراً لليمين.'
            }
          ]
        },
        depth: {
          title: 'الفرق بين نظام الإحداثيات الرياضي (Bottom-Up) ونظام الذاكرة (Top-Down)',
          paragraphs: [
            'في كتاب Hearn & Baker اللي متاخد منه منهجنا، المحاور متعرفة بنظام ديكارتي مألوف: `(0, 0)` تحت على الشمال، و `y` بتزيد لفوق (`Scan lines from bottom upward`). ده بيخلي معادلة الخط `y = mx + b` واشتقاق `Bresenham` متطابقين تماماً مع الرياضة اللي درسناها.',
            'أما في بعض المكتبات الحديثة زي HTML Canvas و Windows GDI، الـ `(0, 0)` بتبقى فوق على الشمال و `y` بتزيد لتحت — لكن في امتحانات المادة دي، التزم دايماً باتفاقية المحاضرة: **الأصل تحت شمال، `Scan lines` من تحت لفوق، والأعمدة من الشمال لليمين**.'
          ]
        }
      },
      {
        num: 11,
        title: 'المعادلة الديكارتية للخط المستقيم (y = mx + b) — ميدتيرم 2025!',
        enTitle: 'Cartesian Slope-Intercept Equation of a Line',
        explanation: [
          'ده شرح سلايد 11: عشان نحسب النقط الوسطية بين نقطتين، بنرجع لأشهر معادلة في الهندسة التحليلية — **معادلة الميل والجزء المقطوع (`Cartesian slope-intercept equation`)**: `y = m · x + b`.',
          'في المعادلة دي `m` هو **الميل (`Slope`)** اللي بيحدد زاوية الخط واتجاهه، و `b` هو **الجزء المقطوع من محور الصادات (`y-intercept`)** يعني ارتفاع الخط لما يقطع محور `y` (عند `x = 0`).'
        ],
        points: [
          {
            term: 'y = m · x + b',
            desc: [
              'المعادلة الديكارتية القياسية للخط المستقيم (جه عليها سؤال في ميدتيرم 2025 Q5!):',
              '• `m` = ميل الخط (`Slope of the line`) — بيقيس معدل تغير `y` بالنسبة لـ `x`.',
              '• `b` = الجزء المقطوع من محور `y` (`y-intercept`) — قيمة `y` لما `x = 0`.'
            ]
          }
        ],
        notebook: {
          title: 'Cartesian Line Equation:',
          lines: [
            {
              en: 'Slope-intercept line equation: y = m · x + b.',
              ar: 'المعادلة الديكارتية للخط المستقيم: y = m·x + b.'
            },
            {
              en: 'm is the slope; b is the y-intercept (at x = 0).',
              ar: 'm هو الميل، و b الجزء المقطوع من محور y.'
            }
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Q5',
          items: [
            {
              en: 'In y = mx + b, b is the y-intercept (height at which the line crosses the y-axis).',
              ar: 'انتبه: محور `y` مش محور `x`!'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'قوانين حساب الميل m والجزء المقطوع b — ميدتيرم 2025!',
        enTitle: 'Computing Slope (m) and y-Intercept (b)',
        explanation: [
          'ده شرح سلايد 12: لما المسألة تديك نقطتي النهاية `(x1, y1)` و `(x2, y2)`، بتقدر تطلع `m` و `b` في خطوتين مباشرتين:',
          'أولاً: نحسب الميل `m` بقسمة فرق الصادات على فرق السينات `m = (y2 - y1) / (x2 - x1) = Δy / Δx`. ثانياً: نعوض بأي نقطة منهم (مثل `(x1, y1)`) في المعادلة فنطلع `b = y1 - m · x1`.'
        ],
        points: [
          {
            term: 'm = (y2 - y1) / (x2 - x1) = Δy / Δx',
            desc: 'قانون الميل — دايماً فرق `y` في البسط على فرق `x` في المقام (جه عليه سؤالين في ميدتيرم 2025: Q2 و Q18!).'
          },
          {
            term: 'b = y1 - m · x1',
            desc: 'قانون حساب الجزء المقطوع من محور `y` بعد ما نحسب الميل `m`.'
          }
        ],
        notebook: {
          title: 'Slope & y-Intercept Formulas:',
          lines: [
            {
              en: 'Slope: m = (y2 - y1) / (x2 - x1) = Δy / Δx.',
              ar: 'الميل يساوي فرق الصادات على فرق السينات (Δy/Δx).'
            },
            {
              en: 'y-intercept formula: b = y1 - m · x1.',
              ar: 'الجزء المقطوع من y يُحسب بـ b = y1 - m·x1.'
            },
            {
              en: 'Example (1,2) to (3,4): m = 2/2 = 1, b = 1.',
              ar: 'مثال (1,2) إلى (3,4): الميل 1 والجزء المقطوع 1.'
            }
          ]
        },
        depth: {
          title: 'حالات الميل m المختلفة ومعناها الهندسي في الجرافيكس',
          paragraphs: [
            '• **`m = 0`** (`Δy = 0`): خط أفقي تماماً — كل البكسلات ليها نفس الـ `y`، و `x` بتزيد `1` كل خطوة.',
            '• **`0 < m < 1`** (`Δy < Δx`): خط طالع بميل خفيف (أقل من `45°`) — **دي الحالة القياسية اللي بنشتق عليها Bresenham**؛ بنمشي خطوة `+1` على `x` و `y` إما تثبت أو تزيد `1`.',
            '• **`m = 1`** (`Δy = Δx`): خط قطري بزاوية `45°` — كل خطوة بتزود `x` بـ `1` و `y` بـ `1` مع بعض.',
            '• **`m > 1`** (`Δy > Δx`): خط حاد (أكبر من `45°`) — لو مشينا على `x` بس هيسيب فراغات! فلازم نبدّل الأدوار ونمشي خطوة ثابتة `+1` على `y`.',
            '• **`m < 0`**: خط نازل لتحت كل ما `x` تزيد — نفس القواعد لكن `y` بتقل بـ `1` بدل ما تزيد. و **`Δx = 0`** يعني خط رأسي تماماً (ميل غير معرّف).'
          ],
          formula: 'm = Δy / Δx    |    0 < m < 1 ⇒ step X    |    m > 1 ⇒ step Y'
        },
        quiz: {
          source: 'Midterm 2025 · Q18',
          question: 'What is the slope (m) of the line joining the points (1, 2) and (3, 4)?',
          options: ['0', '1', '2', '3'],
          correct: 1,
          explanation: 'نعوض في القانون: `m = (y2 - y1) / (x2 - x1) = (4 - 2) / (3 - 1) = 2 / 2 = 1`.'
        }
      },
      {
        num: 13,
        title: 'رسمة مسار الخط المستقيم بين (x1, y1) و (x2, y2)',
        enTitle: 'Line Path Between Endpoints Diagram',
        explanation: [
          'ده شرح سلايد 13: رسمة هندسية مرجعية بتوضح موقع نقطتي النهاية `(x1, y1)` و `(x2, y2)` على المحاور الديكارتية، وبتوريك بصرياً فين نقطة الـ `y-intercept (b)` على محور `y` لما نمد الخط على استقامته.',
          'بص كويس على المسافة الأفقية `Δx = x2 - x1` والمسافة الرأسية `Δy = y2 - y1` لأن المثلث القائم ده هو أساس اشتقاق خوارزمية `Bresenham` اللي جاية.'
        ],
        points: [
          {
            term: 'Line segment from (x1, y1) to (x2, y2) with y-intercept b',
            desc: [
              'الخط بيبدأ عند `(x1, y1)` وينتهي عند `(x2, y2)` بحيث `x1 < x2`.',
              'امتداد الخط بيقطع محور الصادات عند النقطة `(0, b)`.'
            ]
          }
        ],
        notebook: {
          title: 'Line Endpoints Geometry:',
          lines: [
            {
              en: 'Segment runs from (x1, y1) to (x2, y2) with x1 < x2.',
              ar: 'القطعة تمتد من النقطة اليسرى (x1,y1) لـ (x2,y2).'
            },
            {
              en: 'Spans: Δx = x2 - x1, Δy = y2 - y1; crosses (0, b).',
              ar: 'الفرق الأفقي Δx والرأسي Δy، ويقطع محور y عند b.'
            }
          ]
        }
      },
      {
        num: 14,
        title: 'بداية خوارزمية Bresenham للخط المستقيم (مزاياها الأساسية!)',
        enTitle: "Bresenham's Line Algorithm — Why It's Fast & Accurate",
        explanation: [
          'ده شرح سلايد 14: هنا بطل المحاضرة! **خوارزمية Bresenham** هي أدق وأكفأ خوارزمية لرسم الخطوط المستقيمة على شاشات الـ `Raster`.',
          'السر في شهرتها وسرعتها الخارقة إنها بتستخدم **حسابات أعداد صحيحة تزايدية فقط (`Incremental integer calculations`)** — يعني جمع وطرح وإزاحة بتات بس جوه اللوب، بدون أي أرقام عشرية (`Floating-point`) أو قسمة أو عمليات `round()` مكلفة! والأجمل إن نفس الفكرة بنعدّلها عشان نرسم بيها الدواير والمنحنيات (المحاضرة الجاية!).'
        ],
        points: [
          {
            term: 'Accurate and efficient raster line-generating algorithm developed by Bresenham.',
            desc: 'دقيقة وسريعة جداً مقارنة بالطريقة المباشرة (`y = mx + b`) أو `DDA` اللي كانوا بيحتاجوا حسابات كسور وتقريب في كل بكسل.'
          },
          {
            term: 'Scan-converts lines using ONLY incremental integer calculations.',
            desc: 'أهم جملة امتحان في السلايد: بتعتمد على **أعداد صحيحة تزايدية فقط (`Incremental integer calculations`)**!'
          },
          {
            term: 'Can be adapted to display circles and other curves.',
            desc: 'فكرة "معامل القرار الصحيح" (`Decision parameter`) مرنة جداً وهنستخدمها في رسم الدائرة والـ `Ellipse`.'
          }
        ],
        notebook: {
          title: "Bresenham's Line Algorithm:",
          lines: [
            {
              en: 'Accurate, efficient raster algorithm using only integer math.',
              ar: 'خوارزمية دقيقة وسريعة تعتمد على أعداد صحيحة فقط.'
            },
            {
              en: 'Uses incremental integer calculations — no floats or rounding.',
              ar: 'حسابات تزايدية صحيحة بلا كسور عشرية أو تقريب.'
            },
            {
              en: 'Easily adapted to draw circles and other curves.',
              ar: 'نفس الفكرة تُعدّل بسهولة لرسم الدواير والمنحنيات.'
            }
          ]
        },
        depth: {
          title: 'ليه Bresenham أسرع وأدق من الطريقة المباشرة و DDA؟',
          paragraphs: [
            'في الطريقة المباشرة (`y = mx + b`)، عند كل بكسل بنعمل عملية ضرب عشرية (`m · x`) وعملية جمع عشرية (`+ b`) وعملية تقريب (`round`). حتى في خوارزمية `DDA` (`y_(k+1) = y_k + m`) لسه بنجمع رقم عشري `m` ونعمل `round()` كل خطوة، وده بطيء في الهاردوير وكمان بيراكم أخطاء تقريب (`Rounding drift`) مع الخطوط الطويلة.',
            'أما `Bresenham` فبتحول القرار كله لرقم صحيح واحد `p_k`: لو سالب ثبت `y` واجمع `2Δy`، لو موجب أو صفر زوّد `y` واجمع `2Δy - 2Δx`. وضرب أي رقم في `2` في المعالج هو مجرد إزاحة بت واحدة لليسار (`Left bit-shift`) — يعني سرعة خرافية ودقة مثالية بدون أي كسور!'
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Favorite',
          items: [
            {
              en: "Bresenham's algorithm uses ONLY incremental ____ calculations? → Integer.",
              ar: 'كلمة `Integer` بتتكرر دايماً في أسئلة Bresenham!'
            }
          ]
        }
      },
      {
        num: 15,
        title: 'فكرة الاختيار بين بكسلين عند كل خطوة على محور X',
        enTitle: 'Choosing Between Two Candidate Pixels',
        explanation: [
          'ده شرح سلايد 15: عشان تفهم `Bresenham` ببساطة، تخيّل إننا رسمنا خلاص البكسل `(10, 11)` على خط ميله خفيف (`0 < m < 1`)، ودلوقتي اتحركنا عمود واحد لليمين عند `x = 11`.',
          'بما إن الميل أصغر من `1`، فالخط مستحيل يطلع أكتر من صف واحد في خطوة واحدة! إذن قدامنا **خيارين بس لا ثالث لهما**: يا نفضل في نفس الصف `(11, 11)`، يا نطلع صف واحد لفوق `(11, 12)`.'
        ],
        points: [
          {
            term: 'At each unit x step (e.g., from (10, 11) to column 11), decide which of two candidate pixels is closer to the line path: (11, 11) or (11, 12).',
            desc: [
              'عند كل عمود جديد `x + 1`، الخياران المرشحان هما البكسل الأفقي (نفس الـ `y`) أو البكسل القطري (`y + 1`).',
              'كل مهمة `Bresenham` إنها تحسم القرار ده بعملية اختبار إشارة واحدة!'
            ]
          }
        ],
        notebook: {
          title: 'Two-Pixel Choice Idea:',
          lines: [
            {
              en: 'From (10, 11) with 0 < m < 1, advance to x = 11.',
              ar: 'من (10, 11) بميل أقل من 1 نتحرك للعمود 11.'
            },
            {
              en: 'Choose closer candidate pixel: (11, 11) or (11, 12).',
              ar: 'نختار البكسل الأقرب للخط: (11, 11) أو (11, 12).'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'رسمة اختيار البكسل التالي على شبكة الشاشة',
        enTitle: 'Display Screen Section — Candidate Pixels Diagram',
        explanation: [
          'ده شرح سلايد 16: صورة مكبّرة لجزء من شاشة العرض بتوريك تقاطع الأعمدة (`10, 11, 12, ...`) مع صفوف المسح (`10, 11, 12, ...`) والخط المايل طالع من `(10, 11)`.',
          'بص على العمود `11`: الخط الحقيقي معدي في النص ما بين النقطة اللي تحت `(11, 11)` والنقطة اللي فوق `(11, 12)` — وبناءً على مين الأقرب للخط بنختار البكسل الفائز.'
        ],
        points: [
          {
            term: 'Starting at column 10, scan line 11 → testing candidate pixels (11, 11) vs (11, 12)',
            desc: 'الرسمة بتثبّت في ذهنك الشكل البصري للخطوة الواحدة: بنمشي يمين عمود واحد ونقارن بين نفس الصف والصف الأعلى منه.'
          }
        ],
        notebook: {
          title: 'Candidate Pixel Grid:',
          lines: [
            {
              en: 'At column 11, the line passes between (11,11) and (11,12).',
              ar: 'عند العمود 11، الخط يمر بين البكسل السفلي والعلوي.'
            },
            {
              en: 'Select whichever grid intersection is closer to the line.',
              ar: 'نختار تقاطع الشبكة الأقرب لمسار الخط الحقيقي.'
            }
          ]
        }
      },
      {
        num: 17,
        title: 'حالة الشرح القياسية: ميل موجب أقل من 1 (0 < m < 1)',
        enTitle: 'Positive Slope Less Than 1 (m = Δy / Δx)',
        explanation: [
          'ده شرح سلايد 17: عشان نشتق القوانين بنظافة، بنفترض الأول **الحالة القياسية (`Standard case`)**: خط له **ميل موجب أصغر من 1 (`0 < m < 1`)**، يعني `Δy < Δx` وكلاهما موجب.',
          'في الحالة دي محور `x` هو المحور السريع (بيتغير أسرع من `y`)، فبناخد خطوة ثابتة مقدارها `+1` في اتجاه `x` كل مرة (بداية من النقطة اليسرى) وبنقرر قيمة `y` في كل عمود.'
        ],
        points: [
          {
            term: 'Consider a line with positive slope less than 1: m = Δy / Δx (0 < m < 1, so Δy < Δx).',
            desc: 'في الحالة القياسية `Δx > Δy > 0`؛ بنمشي خطوة ثابتة `+1` على محور `x` في كل تكرار.'
          },
          {
            term: 'Δx is the horizontal separation and Δy is the vertical separation between the two endpoints.',
            desc: 'دايماً احسب `Δx = x2 - x1` و `Δy = y2 - y1` بعد ما تتأكد إن `(x1, y1)` هي النقطة اللي على الشمال.'
          }
        ],
        notebook: {
          title: 'Standard Case (0 < m < 1):',
          lines: [
            {
              en: 'Assume positive slope 0 < m < 1 (so 0 < Δy < Δx).',
              ar: 'الحالة القياسية: ميل موجب أقل من 1 (Δy < Δx).'
            },
            {
              en: 'Sample at unit x steps (+1); y stays or increases +1.',
              ar: 'نمشي خطوة +1 على x، و y إما تثبت أو تزيد 1.'
            }
          ]
        },
        depth: {
          title: 'إيه اللي بيحصل لو الميل أكبر من 1 (|m| ≥ 1) أو سالب؟',
          paragraphs: [
            'كل حالات الميل التانية بتتحل بنفس خوارزمية `Bresenham` بالتناظر (`Symmetry`) من غير أي قوانين جديدة معقدة!',
            '• **لو الميل حاد (`m > 1`، يعني `Δy > Δx`)**: بنبدّل أدوار `x` و `y` بالكامل! يعني بنمشي خطوة ثابتة `+1` على محور `y`، وفي كل صف بنختار يا `x_k` يا `x_k + 1`، وبيبقى `p_0 = 2Δx - Δy`، ومع السالب نجمع `2Δx` ومع الموجب/الصفر نجمع `2Δx - 2Δy`.',
            '• **لو الميل سالب (`-1 < m < 0`)**: بنمشي `+1` على `x` عادي، لكن نستخدم `|Δy|` في القوانين، ولما `p_k ≥ 0` بننقص `y` بـ `1` (`y_k - 1`) بدل ما نزودها!'
          ],
          formula: 'Steep slope (m > 1):  p_0 = 2Δx - Δy,  step y by +1,  repeat Δy times'
        }
      },
      {
        num: 18,
        title: 'الخياران في العمود التالي (x_k + 1)',
        enTitle: 'Pixel Choices at Column x_k + 1',
        explanation: [
          'ده شرح سلايد 18: بنعمّم المثال الرقمي اللي فات برموز رياضية واضحة؛ نفرض إننا في الخطوة رقم `k` ورسمنا بالفعل البكسل `(x_k, y_k)`.',
          'في الخطوة الجاية (العمود `x_k + 1`) لازم نقرر نرسم أنهي بكسل من الاتنين: **البكسل السفلي `(x_k + 1, y_k)`** ولا **البكسل العلوي `(x_k + 1, y_k + 1)`**.'
        ],
        points: [
          {
            term: 'After plotting (x_k, y_k), at column x_k + 1 choose between lower pixel (x_k + 1, y_k) or upper pixel (x_k + 1, y_k + 1).',
            desc: [
              'البكسل السفلي (`Lower pixel`): `(x_k + 1, y_k)` ← يعني `y` ثبتت (`y_(k+1) = y_k`).',
              'البكسل العلوي (`Upper pixel`): `(x_k + 1, y_k + 1)` ← يعني `y` زادت واحد (`y_(k+1) = y_k + 1`).'
            ]
          }
        ],
        notebook: {
          title: 'Pixel Choices at x_k + 1:',
          lines: [
            {
              en: 'After plotting (x_k, y_k), move to column x_k + 1.',
              ar: 'بعد رسم (x_k, y_k) ننتقل تلقائياً للعمود x_k + 1.'
            },
            {
              en: 'Pick lower (x_k + 1, y_k) or upper (x_k + 1, y_k + 1).',
              ar: 'نختار السفلي (y_k) أو العلوي (y_k + 1) حسب القرب.'
            }
          ]
        }
      },
      {
        num: 19,
        title: 'رسمة المسافتين d1 (للبكسل السفلي) و d2 (للبكسل العلوي)',
        enTitle: 'Vertical Separations d1 and d2 Diagram',
        explanation: [
          'ده شرح سلايد 19: الرسمة دي هي **مفتاح فهم اشتقاق Bresenham بالكامل**! عند العمود `x_k + 1`، الخط الرياضي الحقيقي بيقطع العمود عند ارتفاع حقيقي اسمه `y`.',
          'بنقيس المسافة الرأسية بين الخط الحقيقي `y` وبين البكسل السفلي `y_k` ونسميها **`d1`**، ونقيس المسافة الرأسية بين البكسل العلوي `y_k + 1` وبين الخط الحقيقي `y` ونسميها **`d2`**. طبعاً البكسل اللي مسافته أصغر هو الأقرب للخط!'
        ],
        points: [
          {
            term: 'd1 = vertical distance from true line y to lower pixel y_k',
            desc: 'لو `d1 < d2` (يعني `d1 - d2 < 0`) ← الخط أقرب للبكسل اللي تحت ← نختار **`(x_k + 1, y_k)`** (`y` ثابتة).'
          },
          {
            term: 'd2 = vertical distance from upper pixel (y_k + 1) to true line y',
            desc: 'لو `d1 ≥ d2` (يعني `d1 - d2 ≥ 0`) ← الخط أقرب للبكسل اللي فوق (أو في النص بالظبط) ← نختار **`(x_k + 1, y_k + 1)`** (`y` تزيد `1`).'
          }
        ],
        notebook: {
          title: 'Vertical Distances d1 & d2:',
          lines: [
            { isGroup: true, en: '2 Vertical Distances & Decision Rule:', ar: 'المسافتان الرأسيتان وقاعدة الاختيار:' },
            {
              en: 'd1 = vertical distance from true y to lower pixel y_k.',
              ar: 'd1 المسافة من الخط الحقيقي للبكسل السفلي y_k.'
            },
            {
              en: 'd2 = vertical distance from upper pixel (y_k + 1) to y.',
              ar: 'd2 المسافة من البكسل العلوي للخط الحقيقي y.'
            },
            {
              en: 'd1 - d2 < 0 -> pick y_k; d1 - d2 >= 0 -> pick y_k + 1.',
              ar: 'لو d1 - d2 سالب نختار السفلي، وموجب أو صفر العلوي.'
            }
          ]
        },
        depth: {
          title: 'العبقرية الهندسية وراء الفرق (d1 - d2)',
          paragraphs: [
            'بما إن المسافة الكلية بين الصف `y_k` والصف `y_k + 1` تساوي `1` بالظبط، فالخط الحقيقي لو عدّى تحت المنتصف (`y < y_k + 0.5`) هتبقى `d1 < 0.5` و `d2 > 0.5`، وبالتالي `d1 - d2` **سالب**.',
            'ولو الخط عدّى عند المنتصف أو فوقه (`y ≥ y_k + 0.5`) هتبقى `d1 ≥ d2`، وبالتالي `d1 - d2` **موجب أو صفر**.',
            'إذن كل اللي يهمنا هو **إشارة `(d1 - d2)` بس** مش قيمته الحقيقية — وده اللي هيسمحلنا في سلايد 22 نضربه في `Δx` عشان نطير كل الكسور من غير ما نغيّر الإشارة!'
          ],
          formula: 'd1 < d2  ⟺  d1 - d2 < 0  (pick y_k)   |   d1 ≥ d2  ⟺  d1 - d2 ≥ 0  (pick y_k + 1)'
        }
      },
      {
        num: 20,
        title: 'حساب المسافة الأولى d1 من معادلة الخط',
        enTitle: 'Deriving Distance d1',
        explanation: [
          'ده شرح سلايد 20: نبدأ نترجم الرسمة لمعادلات! عند العمود `x = x_k + 1`، نعوّض في معادلة الخط المستقيم `y = m · x + b` فنحصل على الارتفاع الحقيقي للخط: `y = m(x_k + 1) + b`.',
          'بما إن `d1` هي المسافة من الخط الحقيقي `y` لحد البكسل السفلي `y_k`، بنطرح `y_k` من `y` فتطلع: `d1 = y - y_k = m(x_k + 1) + b - y_k`.'
        ],
        points: [
          {
            term: 'y = m(x_k + 1) + b',
            desc: 'قيمة الإحداثي الصادي الحقيقي للخط المستقيم عند العمود التالي `x_k + 1`.'
          },
          {
            term: 'd1 = y - y_k = m(x_k + 1) + b - y_k',
            desc: 'معادلة المسافة السفلية `d1` بين الخط الحقيقي والصف السفلي `y_k`.'
          }
        ],
        notebook: {
          title: 'Deriving Distance d1:',
          lines: [
            {
              en: 'True line height at x_k + 1: y = m(x_k + 1) + b.',
              ar: 'ارتفاع الخط الحقيقي عند x_k + 1: y = m(x_k+1) + b.'
            },
            {
              en: 'Lower distance: d1 = y - y_k = m(x_k + 1) + b - y_k.',
              ar: 'المسافة السفلية: d1 = m(x_k + 1) + b - y_k.'
            }
          ]
        }
      },
      {
        num: 21,
        title: 'حساب d2 والفرق (d1 - d2) لاشتقاق معامل القرار p_k',
        enTitle: 'Deriving d2 and (d1 - d2)',
        explanation: [
          'ده شرح سلايد 21: بنفس الطريقة البسيطة نحسب المسافة العلوية `d2` بطرح ارتفاع الخط الحقيقي `y` من الصف العلوي `(y_k + 1)`: فتبقى `d2 = (y_k + 1) - y = y_k + 1 - m(x_k + 1) - b`.',
          'دلوقتي نطرح المعادلتين (`d1 - d2`) عشان نجيب معيار المقارنة: السالب في `d2` يقلب إشارات كل الحدود، فتتجمع الحدود المتشابهة وتطلعلنا المعادلة المهمة: **`d1 - d2 = 2m(x_k + 1) - 2y_k + 2b - 1`**!'
        ],
        points: [
          {
            term: 'd2 = (y_k + 1) - y = y_k + 1 - m(x_k + 1) - b',
            desc: 'المسافة العلوية بين الصف `y_k + 1` وارتفاع الخط الحقيقي `y`.'
          },
          {
            term: 'd1 - d2 = 2m(x_k + 1) - 2y_k + 2b - 1',
            desc: 'الفرق `d1 - d2` بعد فك الأقواس وتجميع الحدود — لسه فيه الكسر `m`، وهنتخلص منه في السلايد الجاية!'
          }
        ],
        notebook: {
          title: 'Deriving d2 & (d1 - d2):',
          lines: [
            {
              en: 'Upper distance: d2 = (y_k + 1) - y = y_k + 1 - m(x_k + 1) - b.',
              ar: 'المسافة العلوية: d2 = y_k + 1 - m(x_k + 1) - b.'
            },
            {
              en: 'Difference: d1 - d2 = 2m(x_k + 1) - 2y_k + 2b - 1.',
              ar: 'الفرق: d1 - d2 = 2m(x_k + 1) - 2y_k + 2b - 1.'
            }
          ]
        },
        depth: {
          title: 'التفصيل الجبري الكامل لطرح (d1 - d2)',
          paragraphs: [
            'خلينا نعمل الطرح خطوة بخطوة عشان ما يبقاش فيه أي حاجة غامضة:',
            '• `d1 = m(x_k + 1) + b - y_k`',
            '• `d2 = y_k + 1 - m(x_k + 1) - b`',
            '• `d1 - d2 = [ m(x_k + 1) + b - y_k ] - [ y_k + 1 - m(x_k + 1) - b ]`',
            '• نوزّع السالب على القوس التاني: `m(x_k + 1) + b - y_k - y_k - 1 + m(x_k + 1) + b`',
            '• نجمع المتشابه: `2m(x_k + 1) - 2y_k + 2b - 1`. بالظبط زي السلايد!'
          ],
          formula: 'd1 - d2 = 2m(x_k + 1) - 2y_k + 2b - 1'
        }
      },
      {
        num: 22,
        title: 'ضرب الفرق في Δx للتخلص من الكسور (+ تنبيه غلطة في السلايد!)',
        enTitle: 'Defining Integer Decision Parameter p_k = Δx(d1 - d2)',
        explanation: [
          'ده شرح سلايد 22: هنا الحيلة العبقرية في خوارزمية `Bresenham`! معادلة `d1 - d2` فيها كسر وهو `m = Δy / Δx`. عشان نطير المقام `Δx` ونحول المعادلة كلها لأعداد صحيحة، بنضرب الطرفين في `Δx` ونسمي الناتج **معامل القرار (`Decision parameter`) `p_k`**.',
          'بما إننا بدأنا من النقطة اللي على الشمال فـ `Δx > 0` دايماً (عدد موجب!)، إذن ضرب `(d1 - d2)` في `Δx` **ما بيغيرش الإشارة إطلاقاً** — يعني `p_k` له نفس إشارة `d1 - d2` بالظبط!',
          'وانتبه لغلطة مطبعية صغيرة في أول سطر بالسلايد الأصلية: اتكتبت `Δx/Δy` بالغلط بدل `Δy/Δx`، لكن التعويض اللي في السطر التاني منها صح 100% (`m = Δy / Δx`).'
        ],
        points: [
          {
            term: 'Replace slope m by Δy / Δx  [Slide typo printed Δx/Δy — use Δy/Δx!]',
            desc: 'تنبيه مهم: الميل دايماً `m = Δy / Δx`. أول سطر في السلايد عكسها مطبعياً لكن باقي المعادلة في نفس السلايد عوض بالصح `Δy / Δx`.'
          },
          {
            term: 'p_k = Δx · (d1 - d2) = 2·Δy·x_k - 2·Δx·y_k + c',
            desc: [
              'ضربنا `(d1 - d2)` في `Δx` فطار المقام من `m = Δy / Δx`، وجمعنا كل الثوابت اللي مش بتعتمد على `x_k, y_k` في رمز واحد اسمه `c`.',
              'بما إن `Δx > 0`، فإشارة `p_k` مطابقة تماماً لإشارة `(d1 - d2)`: سالب ← البكسل السفلي، موجب أو صفر ← البكسل العلوي.'
            ]
          }
        ],
        notebook: {
          title: 'Decision Parameter p_k:',
          lines: [
            {
              en: 'Substitute m = Δy / Δx (note: slide typo prints Δx/Δy).',
              ar: 'نعوض بـ m = Δy/Δx (تنبيه: السلايد عكستها مطبعياً).'
            },
            {
              en: 'Multiply by Δx > 0 to remove division, preserving sign.',
              ar: 'نضرب في Δx الموجبة لإلغاء الكسور بنفس الإشارة.'
            },
            {
              en: 'p_k = Δx(d1 - d2) = 2Δy·x_k - 2Δx·y_k + c.',
              ar: 'معامل القرار: p_k = 2Δy·x_k - 2Δx·y_k + c.'
            }
          ]
        },
        depth: {
          title: 'إزاي الضرب في Δx بيطير الكسور خطوة بخطوة؟',
          paragraphs: [
            'خد المعادلة من سلايد 21: `d1 - d2 = 2(Δy / Δx)(x_k + 1) - 2y_k + 2b - 1`.',
            'اضرب كل حد في `Δx`:',
            '• الحد الأول: `Δx · 2(Δy / Δx)(x_k + 1) = 2Δy(x_k + 1) = 2Δy·x_k + 2Δy`.',
            '• الحد الثاني: `Δx · (-2y_k) = -2Δx·y_k`.',
            '• الباقي: `Δx(2b - 1)`.',
            'دلوقتي افصل الحدود اللي فيها `(x_k, y_k)` لوحدها، ولمّ الثوابت `2Δy + Δx(2b - 1)` في رمز واحد `c`: يطلعلك `p_k = 2Δy·x_k - 2Δx·y_k + c`!'
          ],
          formula: 'p_k = Δx(d1 - d2) = 2Δy·x_k - 2Δx·y_k + c,   where c = 2Δy + Δx(2b - 1)'
        }
      },
      {
        num: 23,
        title: 'تعريف الثابت c وكتابة p_(k+1) للتخلص منه بالطرح',
        enTitle: 'Constant c & Next Step p_(k+1)',
        explanation: [
          'ده شرح سلايد 23: بص على الثابت `c = 2Δy + Δx(2b - 1)` — هتلاحظ إنه لسه فيه `b` (اللي ممكن يكون كسر!). لكن الخدعة الذكية إن `c` ده **ثابت ما بيتغيرش من خطوة للتانية** (ما فيهوش `x_k` ولا `y_k`).',
          'عشان نطير `c` خالص من الحسابات، بنكتب نفس المعادلة للخطوة التالية `k + 1`: `p_(k+1) = 2Δy·x_(k+1) - 2Δx·y_(k+1) + c`، ونطرح المعادلتين من بعض في السلايد الجاية!'
        ],
        points: [
          {
            term: 'c = 2·Δy + Δx(2b - 1)',
            desc: 'ثابت يعتمد على معطيات الخط فقط ولا يعتمد على إحداثيات البكسل الحالي `(x_k, y_k)`.'
          },
          {
            term: 'p_(k+1) = 2·Δy·x_(k+1) - 2·Δx·y_(k+1) + c',
            desc: 'معادلة معامل القرار في الخطوة التالية `k + 1` — بوجود نفس الثابت `+ c`، طرح `p_(k+1) - p_k` هيمسح `c` و `b` للأبد!'
          }
        ],
        notebook: {
          title: 'Constant c & Next Step p_(k+1):',
          lines: [
            {
              en: 'Constant c = 2Δy + Δx(2b - 1) is independent of (x_k, y_k).',
              ar: 'الثابت c لا يعتمد على إحداثيات البكسل الحالي.'
            },
            {
              en: 'Next step: p_(k+1) = 2Δy·x_(k+1) - 2Δx·y_(k+1) + c.',
              ar: 'الخطوة التالية: p_(k+1) نفس المعادلة وبنفس الثابت c.'
            }
          ]
        }
      },
      {
        num: 24,
        title: 'المعادلة التزايدية السحرية لتحديث p_(k+1)',
        enTitle: 'Incremental Update Formula for p_(k+1)',
        explanation: [
          'ده شرح سلايد 24: لما نطرح `p_(k+1) - p_k`، الثابت `c` بيطير، وبيبقى عندنا `2Δy(x_(k+1) - x_k) - 2Δx(y_(k+1) - y_k)`.',
          'بما إننا بنمشي خطوة ثابتة على `x` (`x_(k+1) = x_k + 1`)، إذن `(x_(k+1) - x_k) = 1`! فبنوصل لأجمل معادلة تزايدية في الشابتر: **`p_(k+1) = p_k + 2Δy - 2Δx(y_(k+1) - y_k)`**.',
          'والقوس `(y_(k+1) - y_k)` قيمته يا **`0`** (لو `y` ثبتت) يا **`1`** (لو `y` زادت `1`) — يعني مفيش أي ضرب أصلاً، مجرد جمع رقم ثابت!'
        ],
        points: [
          {
            term: 'p_(k+1) - p_k = 2·Δy·(x_(k+1) - x_k) - 2·Δx·(y_(k+1) - y_k)',
            desc: 'بطرح `p_k` من `p_(k+1)` يختفي الثابت `c` تماماً، وبما أن `x_(k+1) = x_k + 1` فإن القوس الأول يساوي `1`.'
          },
          {
            term: 'p_(k+1) = p_k + 2·Δy - 2·Δx·(y_(k+1) - y_k)',
            desc: [
              'إذا كانت `y` ثابتة (`y_(k+1) - y_k = 0`)، أي عندما `p_k < 0`: **`p_(k+1) = p_k + 2·Δy`**.',
              'إذا زادت `y` بمقدار `1` (`y_(k+1) - y_k = 1`)، أي عندما `p_k ≥ 0`: **`p_(k+1) = p_k + 2·Δy - 2·Δx`**.'
            ]
          }
        ],
        notebook: {
          title: 'Incremental Update for p_(k+1):',
          lines: [
            {
              en: 'Subtracting p_(k+1) - p_k cancels c (x_(k+1) - x_k = 1).',
              ar: 'طرح p_(k+1) - p_k يلغي الثابت c تماماً.'
            },
            {
              en: 'p_(k+1) = p_k + 2Δy - 2Δx(y_(k+1) - y_k).',
              ar: 'فرق y يكون 0 عند الثبات أو 1 عند الصعود.'
            },
            {
              en: 'y unchanged -> add 2Δy; y + 1 -> add 2Δy - 2Δx.',
              ar: 'لو y ثبتت نجمع 2Δy، ولو زادت نجمع 2Δy - 2Δx.'
            }
          ]
        },
        depth: {
          title: 'إيه المعنى الفيزيائي لإن `2Δy` موجب و `2Δy - 2Δx` سالب؟',
          paragraphs: [
            'فكّر في `p_k` كـ "عداد خطأ متراكم" بيقيس الخط الحقيقي بَعَد قد إيه لفوق عن آخر صف اخترناه:',
            '• لما `p_k < 0`، بنقرر نثبت في نفس الصف `y_k`، لكن الخط المايل لسه طالع لفوق، فالمسافة بين الخط والصف بتزيد! عشان كده بنجمع رقم موجب (`+2Δy`) على `p_k`، لحد ما العداد يعدّي الصفر ويقولك: "كفاية كده، اطلع صف لفوق!".',
            '• أول ما `p_k ≥ 0`، بنطلع صف لفوق (`y_k + 1`)، ففجأة قفزنا فوق مسار الخط أو قربنا منه جداً، فعشان كده بنخصم من العداد رقم سالب (`2Δy - 2Δx`) عشان يعكس إننا طلعنا خطوة كاملة في `y`!'
          ],
          formula: 'y unchanged ⇒ p_next = p_k + 2Δy (>0)   |   y + 1 ⇒ p_next = p_k + 2Δy - 2Δx (<0)'
        }
      },
      {
        num: 25,
        title: 'خطوات الخوارزمية 1 و 2 و 3 — قانون p0 (ميدتيرم 2025!)',
        enTitle: "Bresenham's Algorithm Steps 1, 2 & 3 (p0 = 2Δy - Δx)",
        explanation: [
          'ده شرح سلايد 25: هنا بقى خلاصة الاشتقاق كله متلخصة في خطوات حل مسألة الامتحان المرقّمة من 1 لـ 5! احفظ سلايد 25 و 26 زي اسمك!',
          'الخطوة 1: ناخد النقطتين ونخزّن **النقطة اللي على الشمال (`Left endpoint`)** في `(x0, y0)`. الخطوة 2: نرسم `(x0, y0)` في الـ `Frame Buffer`. الخطوة 3: نحسب الثوابت `Δx, Δy, 2Δy, 2Δy - 2Δx` ونحسب معامل القرار الابتدائي السحري: **`p0 = 2Δy - Δx`**!'
        ],
        points: [
          {
            term: '1. Input the two line endpoints and store the LEFT endpoint in (x0, y0).',
            desc: 'الخطوة 1: لو الامتحان ادّاك النقطتين معكوستين (مثلاً `(30, 18)` الأول وبعدين `(20, 10)`)، لازم ترتّبهم وتخلي اللي ليها `x` أصغر هي `(x0, y0)`!'
          },
          {
            term: '2. Load (x0, y0) into the frame buffer; that is, plot the first point.',
            desc: 'الخطوة 2: نقطة البداية `(x0, y0)` بتترسم أولاً قبل ما يبدأ الجدول (قبل `k = 0`).'
          },
          {
            term: '3. Calculate constants Δx, Δy, 2Δy, and (2Δy - 2Δx), and obtain the starting value: p0 = 2Δy - Δx.',
            desc: 'الخطوة 3 (ميدتيرم 2025 Q14 و Q20!): نحسب الثوابت مرة واحدة قبل اللوب، وأهم قانون فيها هو `p0 = 2Δy - Δx`.'
          }
        ],
        notebook: {
          title: 'Bresenham Steps 1–3:',
          lines: [
            { isGroup: true, en: 'Setup Steps (1 to 3):', ar: 'خطوات التهيئة (1 إلى 3):' },
            {
              en: '1. Input endpoints; store left point in (x0, y0).',
              ar: '1. خزّن نقطة البداية اليسرى (أصغر x) في (x0, y0).'
            },
            {
              en: '2. Load (x0, y0) into frame buffer (plot first pixel).',
              ar: '2. ارسم نقطة البداية (x0, y0) في الـ Frame Buffer.'
            },
            {
              en: '3. Compute Δx, Δy, 2Δy, 2Δy - 2Δx, and p_0 = 2Δy - Δx.',
              ar: '3. احسب الثوابت ومعامل البداية p_0 = 2Δy - Δx.'
            }
          ]
        },
        depth: {
          title: 'منين جه قانون p0 = 2Δy - Δx بالظبط؟ (الإثبات السريع)',
          paragraphs: [
            'ناس كتير بتحفظ `p0 = 2Δy - Δx` من غير ما تعرف جه منين، مع إن إثباته 3 سطور بس وبيثبّت القانون في دماغك للأبد!',
            '1. من سلايد 22 و 23 عندنا: `p_k = 2Δy·x_k - 2Δx·y_k + 2Δy + Δx(2b - 1)`.',
            '2. عند نقطة البداية `(x0, y0)`، نعرف إن `b = y0 - (Δy / Δx) · x0`. اضربها في `2Δx` تبقى: `2Δx·b = 2Δx·y0 - 2Δy·x0`.',
            '3. عوّض بالسطر (2) جوه السطر (1) عند `k = 0`: `p0 = 2Δy·x0 - 2Δx·y0 + 2Δy + (2Δx·y0 - 2Δy·x0) - Δx`.',
            'الـ `2Δy·x0` بتطير مع `-2Δy·x0`، والـ `-2Δx·y0` بتطير مع `+2Δx·y0`، وما يتبقاش غير **`p0 = 2Δy - Δx`**!'
          ],
          formula: 'p_0 = 2Δy·x_0 - 2Δx·y_0 + 2Δy + 2Δx·y_0 - 2Δy·x_0 - Δx  =  2Δy - Δx'
        },
        examSpot: {
          tag: 'Midterm 2025 Q14 & Q20',
          items: [
            {
              en: 'Q14: Equation of initial decision parameter for Bresenham line algorithm is: p0 = 2·Δy - Δx.',
              ar: 'حفظ أساسي! اوعى تتلخبط بين `2Δy - Δx` (ده `p0`) وبين `2Δy - 2Δx` (ده ثابت التحديث!).'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q14',
          question: 'What is the equation of the initial decision parameter p0 for Bresenham’s line algorithm (0 < m < 1)?',
          options: ['p0 = Δy - Δx', 'p0 = 2Δy - Δx', 'p0 = 2Δy - 2Δx', 'p0 = Δy - 2Δx'],
          correct: 1,
          explanation: 'قانون البداية هو `p0 = 2Δy - Δx`، أما `2Δy - 2Δx` فهو ثابت التحديث لما `p_k ≥ 0`.'
        }
      },
      {
        num: 26,
        title: 'الخطوة 4 و 5: قاعدة القرار وتكرار الجدول Δx مرة',
        enTitle: "Bresenham's Algorithm Steps 4 & 5",
        explanation: [
          'ده شرح سلايد 26: هنا قاعدة كل صف في جدول الحل (`k = 0, 1, ..., Δx - 1`) — في كل خطوة بتبص على إشارة `p_k` وتاخد قرارين مع بعض: **النقطة الجاية** و **قيمة `p_(k+1)` الجاية**.',
          'لو `p_k < 0` (سالب): النقطة الجاية `(x_k + 1, y_k)` (ثبّت `y`) و `p_(k+1) = p_k + 2Δy`. لو `p_k ≥ 0` (موجب أو صفر!): النقطة الجاية `(x_k + 1, y_k + 1)` (زوّد `y`) و `p_(k+1) = p_k + 2Δy - 2Δx`. ونكرر الكلام ده `Δx` مرة بالظبط!'
        ],
        points: [
          {
            term: '4a. If p_k < 0: next point to plot is (x_k + 1, y_k), and p_(k+1) = p_k + 2·Δy.',
            desc: 'الحالة السالبة (`< 0`): `x` تزيد `1`، `y` تثبت، ونجمع `+2Δy` على `p_k`.'
          },
          {
            term: '4b. Otherwise (p_k >= 0): next point to plot is (x_k + 1, y_k + 1), and p_(k+1) = p_k + 2·Δy - 2·Δx.',
            desc: 'الحالة الموجبة أو الصفر (`≥ 0`): `x` تزيد `1`، `y` تزيد `1`، ونجمع `2Δy - 2Δx` على `p_k`.'
          },
          {
            term: '5. Repeat step 4 Δx times (from k = 0 to k = Δx - 1).',
            desc: 'عدد صفوف الجدول يساوي `Δx` بالظبط، والاختبار الذهبي لسلامة حلك في الامتحان إن آخر صف لازم يطلعلك نقطة النهاية `(x2, y2)` بالملّي!'
          }
        ],
        notebook: {
          title: 'Bresenham Steps 4–5 (Loop Rules):',
          lines: [
            { isGroup: true, en: 'Step 4 — Decision Cases:', ar: 'الخطوة 4 — حالتا معامل القرار:' },
            {
              en: '4a. p_k < 0: plot (x_k+1, y_k), p_(k+1) = p_k + 2Δy.',
              ar: 'لو p_k سالبة: ثبّت y واجمع +2Δy على p_k.'
            },
            {
              en: '4b. p_k >= 0: plot (x_k+1, y_k+1), p_(k+1) = p_k + 2Δy - 2Δx.',
              ar: 'لو p_k موجب أو 0: زوّد y واجمع 2Δy - 2Δx.'
            },
            { isGroup: true, en: 'Step 5 — Loop & Check:', ar: 'الخطوة 5 — التكرار والتحقق:' },
            {
              en: '5. Repeat Step 4 Δx times (k = 0 to Δx - 1).',
              ar: 'كرر الخطوة 4 عدد Δx مرة (من k=0 إلى Δx-1).'
            },
            {
              en: 'Self-check: final pixel must reach right endpoint (x2, y2).',
              ar: 'تحقق: آخر نقطة في الجدول لازم تساوي (x2, y2).'
            }
          ]
        },
        depth: {
          title: 'تعديل الخطوات الـ 5 لو الميل حاد (m ≥ 1)',
          paragraphs: [
            'في بعض مسائل الامتحانات بيجي خط ميله أكبر من `1` (مثلاً من `(1, 1)` إلى `(4, 8)` حيث `Δx = 3` و `Δy = 7`). ساعتها تبدّل كل `x` مكان `y` في الخطوات:',
            '• ابدأ من النقطة اللي ليها `y` أصغر، واحسب `p_0 = 2Δx - Δy`.',
            '• لو `p_k < 0`: ارسم `(x_k, y_k + 1)` و `p_(k+1) = p_k + 2Δx`.',
            '• لو `p_k ≥ 0`: ارسم `(x_k + 1, y_k + 1)` و `p_(k+1) = p_k + 2Δx - 2Δy`.',
            '• كرر الخطوة `Δy` مرة (مش `Δx` مرة)!'
          ],
          formula: 'm ≥ 1:  p_0 = 2Δx - Δy  |  p<0 ⇒ (x, y+1), +2Δx  |  p≥0 ⇒ (x+1, y+1), +2Δx-2Δy'
        }
      },
      {
        num: 27,
        title: 'بداية المثال المحلول: الخط من (20, 10) إلى (30, 18)',
        enTitle: 'Solved Example: (20, 10) to (30, 18)',
        explanation: [
          'ده شرح سلايد 27: ده المثال الرسمي الأشهر في المحاضرة والكتاب (وبييجي زيه بالظبط في الامتحانات!): مطلوب ترقيم (`Digitize`) الخط المستقيم الواصل بين نقطتي النهاية **`(20, 10)` و `(30, 18)`** باستخدام خوارزمية `Bresenham`.',
          'أول خطوة دايماً نحدد نقطة البداية اليسرى: بما إن `20 < 30`، إذن `(x0, y0) = (20, 10)` ونقطة النهاية هي `(30, 18)`، وأول بكسل بيترسم في الـ `Frame Buffer` قبل الجدول هو `(20, 10)`.'
        ],
        points: [
          {
            term: 'Digitize the line with endpoints (20, 10) and (30, 18).',
            desc: [
              'نقطة البداية اليسرى: `(x0, y0) = (20, 10)` لأن `20 < 30`.',
              'نقطة النهاية اليمنى: `(x_end, y_end) = (30, 18)`.',
              'نرسم `(20, 10)` أولاً ثم نحسب الثوابت في السلايد الجاية.'
            ]
          }
        ],
        notebook: {
          title: 'Worked Example: (20, 10) -> (30, 18):',
          lines: [
            {
              en: 'Digitize line from (20, 10) to (30, 18) using Bresenham.',
              ar: 'مثال: رسم الخط من (20, 10) إلى (30, 18) بـ Bresenham.'
            },
            {
              en: 'Left start (x0, y0) = (20, 10); plot it first.',
              ar: 'نقطة البداية اليسرى (20, 10) وتُرسَم أولاً.'
            }
          ]
        }
      },
      {
        num: 28,
        title: 'تجهيز الثوابت وحساب p0 = 6 للمثال المحلول',
        enTitle: 'Example Constants & Initial p0 = 6',
        explanation: [
          'ده شرح سلايد 28: قبل ما نرسم الجدول، بنجهز الـ 5 أرقام دول في خطوتين — وبمجرد ما تجهزهم، الجدول كله هيتحل بالجمع والطرح في أقل من دقيقة:',
          'نحسب `Δx = 30 - 20 = 10` و `Δy = 18 - 10 = 8` ← الميل `m = 8 / 10 = 0.8` (أقل من `1`، يبقى الحالة القياسية!). وبعدين `p0 = 2(8) - 10 = 6`، وثابت السالب `2Δy = 16`، وثابت الموجب/الصفر `2Δy - 2Δx = 16 - 20 = -4`.'
        ],
        points: [
          {
            term: 'Δx = 30 - 20 = 10   and   Δy = 18 - 10 = 8   ⇒   m = 8 / 10 = 0.8',
            desc: 'بما إن `0 < m = 0.8 < 1` إذن نطبّق خوارزمية `Bresenham` القياسية (نزيد `x` بمقدار `+1` في كل خطوة، لـ `10` خطوات).'
          },
          {
            term: 'p0 = 2Δy - Δx = 2(8) - 10 = 16 - 10 = 6',
            desc: 'معامل القرار الابتدائي اللي هنبدأ بيه الصف الأول (`k = 0`) هو `p0 = 6`.'
          },
          {
            term: '2Δy = 16   and   2Δy - 2Δx = 16 - 20 = -4',
            desc: 'قواعد التحديث السريعة للجدول: لو `p_k < 0` اجمع `+16`، ولو `p_k ≥ 0` اطرح `-4`!'
          }
        ],
        notebook: {
          title: 'Example Constants & p_0 = 6:',
          lines: [
            {
              en: 'Δx = 30 - 20 = 10, Δy = 18 - 10 = 8 -> m = 0.8 (< 1).',
              ar: 'Δx = 10 و Δy = 8 والميل 0.8 (الحالة القياسية).'
            },
            {
              en: 'Initial parameter: p_0 = 2Δy - Δx = 2(8) - 10 = 6.',
              ar: 'معامل البداية: p_0 = 2(8) - 10 = 6 (موجب).'
            },
            {
              en: 'Updates: p_k < 0 add +16 (2Δy); p_k >= 0 add -4 (2Δy - 2Δx).',
              ar: 'التحديث: مع السالب +16، ومع الموجب أو الصفر -4.'
            }
          ]
        }
      },
      {
        num: 29,
        title: 'جدول التتبع الكامل للمثال (k = 0 إلى 9)',
        enTitle: 'Complete Trace Table (k = 0 to 9)',
        explanation: [
          'ده شرح سلايد 29: ده الجدول الكامل للـ `10` خطوات (`Δx = 10`: من `k = 0` لحد `k = 9`). بص على النمط السهل الجميل: طول ما `p_k ≥ 0` بنطلع بـ `y` خطوة (`+1`) وننقص `4` من `p`؛ وأول ما `p` يقلب سالب (`-2`) بنثبّت `y` ونجمع `+16` فيرجع `14`!',
          'لاحظ إن في المثال كله `p_k` بتقلب سالبة مرتين بس: عند **`k = 2`** (`p2 = -2` ← `(23, 12)`) وعند **`k = 7`** (`p7 = -2` ← `(28, 16)`) — والـ `8` خطوات التانيين كلهم `y` بتزيد فيهم `1` (عشان `Δy = 8` بالظبط!).'
        ],
        points: [
          {
            term: 'k = 0, 1, 2:  (21, 11) → (22, 12) → (23, 12)',
            desc: [
              '• `k = 0`: `p0 = 6 ≥ 0` ← نرسم `(21, 11)`، ثم `p1 = 6 - 4 = 2`.',
              '• `k = 1`: `p1 = 2 ≥ 0` ← نرسم `(22, 12)`، ثم `p2 = 2 - 4 = -2`.',
              '• `k = 2`: `p2 = -2 < 0` ← `y` تثبت، نرسم **`(23, 12)`**، ثم `p3 = -2 + 16 = 14`!'
            ]
          },
          {
            term: 'k = 3, 4, 5, 6:  (24, 13) → (25, 14) → (26, 15) → (27, 16)',
            desc: [
              '• `k = 3`: `p3 = 14 ≥ 0` ← `(24, 13)`، ثم `p4 = 14 - 4 = 10`.',
              '• `k = 4`: `p4 = 10 ≥ 0` ← `(25, 14)`، ثم `p5 = 10 - 4 = 6`.',
              '• `k = 5`: `p5 = 6 ≥ 0` ← `(26, 15)`، ثم `p6 = 6 - 4 = 2`.',
              '• `k = 6`: `p6 = 2 ≥ 0` ← `(27, 16)`، ثم `p7 = 2 - 4 = -2`.'
            ]
          },
          {
            term: 'k = 7, 8, 9:  (28, 16) → (29, 17) → (30, 18)',
            desc: [
              '• `k = 7`: `p7 = -2 < 0` ← `y` تثبت، نرسم **`(28, 16)`**، ثم `p8 = -2 + 16 = 14`.',
              '• `k = 8`: `p8 = 14 ≥ 0` ← `(29, 17)`، ثم `p9 = 14 - 4 = 10`.',
              '• `k = 9`: `p9 = 10 ≥ 0` ← **`(30, 18)`** — وصلنا لنقطة النهاية بالظبط (و `p10 = 6`)!'
            ]
          }
        ],
        notebook: {
          title: 'Trace Table (k = 0 to 9):',
          lines: [
            {
              en: 'k=0..2: p=6, 2, -2 -> (21,11), (22,12), (23,12).',
              ar: 'k=0..2: صعود مرتين ثم ثبات y عند k=2 (p=-2).'
            },
            {
              en: 'k=3..6: p=14, 10, 6, 2 -> (24,13) to (27,16).',
              ar: 'k=3..6: أربع خطوات صعود متتالية حتى (27,16).'
            },
            {
              en: 'k=7..9: p=-2, 14, 10 -> (28,16), (29,17), (30,18).',
              ar: 'k=7..9: ثبات ثانٍ عند k=7 ثم وصول لـ (30,18).'
            },
            {
              en: 'Check: 8 rises (= Δy) and 2 flat steps (= Δx - Δy).',
              ar: 'تحقق: 8 مرات صعود (Δy) ومرتان ثبات (Δx - Δy).'
            }
          ]
        },
        depth: {
          title: 'التحقق الرياضي الكامل للجدول ضد معادلة الخط الحقيقي y = 0.8x - 6',
          paragraphs: [
            'خلينا نتأكد إن `Bresenham` جابت بالظبط أقرب بكسل صحيح للخط الرياضي الحقيقي `y = 0.8x - 6` (لأن `m = 0.8` و `b = 10 - 0.8(20) = -6`):',
            '• `x = 21`: الخط الحقيقي `y = 10.8` ← أقرب صحيح `11` ← `(21, 11)` ✓ (ولاحظ `Δx(d1 - d2) = 10(0.8 - 0.2) = 6 = p0`!).',
            '• `x = 22`: الخط الحقيقي `y = 11.6` ← أقرب صحيح `12` ← `(22, 12)` ✓ (`10(0.6 - 0.4) = 2 = p1`!).',
            '• `x = 23`: الخط الحقيقي `y = 12.4` ← أقرب صحيح `12` ← `(23, 12)` ✓ (`10(0.4 - 0.6) = -2 = p2`!).',
            '• `x = 24`: `y = 13.2` ← `13` ✓ · `x = 25`: `y = 14.0` ← `14` ✓ · `x = 26`: `y = 14.8` ← `15` ✓ · `x = 27`: `y = 15.6` ← `16` ✓.',
            '• `x = 28`: `y = 16.4` ← `16` ✓ (`p7 = -2`) · `x = 29`: `y = 17.2` ← `17` ✓ · `x = 30`: `y = 18.0` ← `18` ✓.',
            'ملاحظة مذهلة: ولا عملية قسمة ولا كسر عشري واحد استُخدم في الجدول، ومع ذلك طابق التقريب الرياضي المثالي في كل الـ `11` بكسل بنسبة 100%!'
          ],
          formula: 'y_exact(x) = 0.8x - 6  ⇒  rounds to exact Bresenham pixels at every x ∈ [20..30]'
        }
      },
      {
        num: 30,
        title: 'رسم البكسلات النهائية للخط على شبكة الشاشة',
        enTitle: 'Plotted Pixel Positions Along the Line Path',
        explanation: [
          'ده شرح سلايد 30 (آخر سلايد في المحاضرة!): هنا بتشوف النتيجة النهائية بعينك — الـ `11` بكسل (نقطة البداية `(20, 10)` + الـ `10` نقط اللي طلعناهم من الجدول من `k = 0` لـ `k = 9`) مرسومين على الشبكة ومكوّنين خط مستقيم متزن جداً من `(20, 10)` لحد `(30, 18)`.',
          'لاحظ إن "درجتي السلم" الوحيدتين (مكان ما `y` ثبتت أفقياً خطوتين) متوزعين بتماثل جميل عند `y = 12` (`(22,12), (23,12)`) وعند `y = 16` (`(27,16), (28,16)`). دلوقتي افتح **دليل حل مسائل Bresenham Line** عشان تتدرب على كل الحالات!'
        ],
        points: [
          {
            term: 'Total plotted pixels = Δx + 1 = 10 + 1 = 11 pixels from (20, 10) to (30, 18).',
            desc: [
              'نقطة البداية المرسومة أولاً: `(20, 10)`.',
              'الـ `10` نقط المحسوبة من الجدول (`k = 0..9`): `(21,11), (22,12), (23,12), (24,13), (25,14), (26,15), (27,16), (28,16), (29,17), (30,18)`.'
            ]
          }
        ],
        notebook: {
          title: 'Final Plotted Pixels:',
          lines: [
            {
              en: 'Total pixels = Δx + 1 = 11 (1 start + 10 loop steps).',
              ar: 'إجمالي البكسلات 11 (نقطة البداية + 10 من الجدول).'
            },
            {
              en: 'Symmetric flat pairs at y=12 (x=22,23) and y=16 (x=27,28).',
              ar: 'درجتا السلم متماثلتان عند y=12 و y=16.'
            },
            {
              en: 'Ends exactly at (30, 18) with zero rounding error.',
              ar: 'الخط يصل لـ (30, 18) بدقة تامة بلا كسور.'
            }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
