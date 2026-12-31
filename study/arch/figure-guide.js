/* The drawings of the book that the lectures use, and how to read each one.
 *
 * page is the page in the PDF of the chapter, and size is the size of the picture in materials/arch/figures.
 * readAr says how to read the drawing, pointAr the difference a question asks about, answerEn the sentence for the exam.
 */
(function () {
  'use strict';
  const MATERIALS = '../../materials/arch';
  const figures = {
    '1.1': {
      title: 'Computer, CPU and control unit',
      page: 5,
      size: [1103, 1334],
      readAr: 'الرسمة تلات تكبيرات ورا بعض. الكمبيوتر جواه CPU وMain memory وI/O وSystem bus. كبّر الـCPU تلاقي Registers وALU وControl unit. كبّر الـControl unit تلاقي Sequencing logic وControl memory.',
      pointAr: 'شوف السؤال بيسأل عن أنهي دايرة. مكوّنات الكمبيوتر في الدايرة اللي فوق، ومكوّنات الـCPU في الدايرة اللي في النص.',
      answerEn: 'Each zoom opens one part of the level above it: computer, then CPU, then control unit.'
    },
    '1.2': {
      title: 'Simplified view of a multicore computer',
      page: 7,
      size: [992, 1169],
      readAr: 'ابدأ من الـMotherboard: عليها Memory chips وI/O chips وProcessor chip. الـProcessor chip جواها كذا Core ومعاهم L3 cache مشتركة. والـCore جواها اللي بيفهم الأوامر وينفّذها، وليها L1 وL2 لوحدها.',
      pointAr: 'الـChip مش هي الـCore. الـChip اللي في الرسمة عليها 8 Cores.',
      answerEn: 'A motherboard holds processor chips, a processor chip holds cores, and each core has its own execution logic and caches.'
    },
    '1.3': {
      title: 'Motherboard with two quad-core processors',
      page: 9,
      size: [1318, 637],
      readAr: 'دي صورة لوحة حقيقية. تحت كل مروحة Processor، وجنبهم أماكن الـMemory. وعلى اليمين الوصلات اللي بتطلع برّه: USB وVGA وEthernet.',
      pointAr: 'على اللوحة 2 Processors، وكل واحد فيه 4 Cores، يعني 8 Cores. فعدد الـCores غير عدد الـProcessors.',
      answerEn: 'Two quad-core processors give eight cores on one motherboard.'
    },
    '1.4': {
      title: 'zEnterprise EC12 processor unit chip diagram',
      page: 10,
      size: [669, 710],
      readAr: 'دي Chip واحدة من فوق. المكتوب عليه CORE هو اللي بينفّذ الأوامر، وعددهم 6. وفي النص الـL3 cache والـL3 control، والـ6 بيستخدموهم مع بعض.',
      pointAr: 'الـCore بتنفّذ، والـCache بتشيل نسخة من البيانات. والاتنين على نفس الـChip.',
      answerEn: 'Six cores share the L3 cache on one processor chip.'
    },
    '1.5': {
      title: 'zEnterprise EC12 core layout',
      page: 10,
      size: [727, 832],
      readAr: 'هنا فتحنا Core واحدة. IFU بتجيب الأمر، وIDU بتعمله Decode، وISU بترتّب الأوامر. FXU بتحسب الـFixed-point، وBFU وDFU بيحسبوا الـFloating-point. وLSU بتنقل البيانات بين الـCache ووحدات الحساب.',
      pointAr: 'الـCore فيها جزء بيجهّز الأمر، وجزء بينفّذه. وL1 وL2 مقسومين: ناحية للأوامر وناحية للبيانات.',
      answerEn: 'One core has its own fetch, decode and execution units, with L1 and L2 caches split between instructions and data.'
    },
    '1.6': {
      title: 'IAS structure',
      page: 12,
      size: [1099, 1187],
      readAr: 'الـMemory على الشمال. الـMAR بيبعت لها العنوان، والـMBR بيعدّي منه المحتوى اللي رايح واللي جاي. فوق الـALU، ومعاه AC وMQ للحساب. وتحت الـControl unit، وفيها PC وIBR وIR.',
      pointAr: 'الـIR فيه Opcode الأمر اللي بيتنفّذ دلوقتي. والـIBR شايل الأمر اليمين لحد ما ييجي دوره.',
      answerEn: 'MAR holds the address, MBR holds the word being moved, IR holds the opcode, and IBR holds the right-hand instruction until it is needed.'
    },
    '1.7': {
      title: 'IAS memory formats',
      page: 14,
      size: [1098, 551],
      readAr: 'الكلمة 40 bits، وليها شكلين.\nلو رقم: أول bit للإشارة، والباقي للقيمة.\nلو أوامر: فيها أمرين، واحد شمال وواحد يمين. كل أمر 20 bits: منهم 8 للـOpcode و12 للـAddress.',
      pointAr: 'الترقيم بيبدأ من 0 وآخره 39. فآخر رقم أقل من الطول بواحد.',
      answerEn: 'A 40-bit word holds one number, or two 20-bit instructions, each with an 8-bit opcode and a 12-bit address.'
    },
    '1.8': {
      title: 'Partial flowchart of IAS operation',
      page: 15,
      size: [1107, 1187],
      readAr: 'امشي من Start. أول سؤال: الأمر موجود في الـIBR؟ لو Yes انزل شمال، ومفيش مشوار للـMemory. لو No روح يمين ونجيب الكلمة. وتحت خط الـDecode كل عمود أمر لوحده: Load، وJump، وJump بشرط، وAdd.',
      pointAr: 'الكلمة فيها أمرين، فالـPC بيزيد بعد الأمر اليمين مش بعد كل أمر.',
      answerEn: 'The next instruction comes from IBR or from memory; its opcode goes to IR and its address to MAR, and execution then depends on the opcode.'
    },
    '1.9': {
      title: 'IBM 7094 configuration',
      page: 19,
      size: [909, 919],
      readAr: 'الـCPU والـMemory بيتقابلوا عند الـMultiplexor. ومنه طالع 4 Data channels، وكل واحدة ماسكة مجموعة أجهزة. الـCPU يدّيها الشغل، وهي تكمّل النقل لوحدها.',
      pointAr: 'الـData channel فيها Processor خاص بيها، فالـCPU مابقاش بيتابع كل حركة I/O بنفسه.',
      answerEn: 'The CPU starts an I/O operation and a data channel runs it; the multiplexor schedules access to memory.'
    },
    '1.10': {
      title: 'Fundamental computer elements: gate and memory cell',
      page: 20,
      size: [1041, 343],
      readAr: 'الـGate على الشمال: Inputs تدخل، ويطلع Output على طول. الـMemory cell على اليمين: إشارة Write تخزّن bit، وإشارة Read ترجّعها بعدين.',
      pointAr: 'الـGate بتحسب، والـMemory cell بتفتكر.',
      answerEn: 'A gate processes data; a memory cell stores one bit for later.'
    },
    '1.11': {
      title: 'Wafer, chip, gate and package',
      page: 21,
      size: [557, 715],
      readAr: 'الـWafer قرص سيليكون عليه Chips كتير زي بعض. كل Chip بتتقطع لوحدها، وجواها Gates كتير. وبعدها بتتحط في Package ليه رجول بتوصّلها باللوحة.',
      pointAr: 'من الكبير للصغير: Wafer، وبعدها Chip، وبعدها Gate. والـPackage هو الغلاف اللي برّه بس.',
      answerEn: 'A wafer is divided into chips, a chip contains gates and memory cells, and a package gives the chip its pins.'
    },
    '1.12': {
      title: 'Growth in transistor count on integrated circuits',
      page: 22,
      size: [1186, 559],
      readAr: 'تحت السنين من 1947 لـ2011، وعلى الجنب عدد الـTransistors على الـChip. الخطوط اللي على الجنب بتزيد بالضرب مش بالجمع، فالزيادة أكبر بكتير من اللي باينة.',
      pointAr: 'ده `Moore’s law`. وهو عن عدد الـTransistors، مش عن سرعة البرنامج.',
      answerEn: 'Moore’s law describes the number of transistors on a chip, not the speed of a program.'
    },
    '1.13': {
      title: 'PDP-8 bus structure',
      page: 24,
      size: [1237, 255],
      readAr: 'كل الأجزاء راكبة على خط واحد اسمه Omnibus: الـCPU والـMemory والـConsole والـI/O modules. أي جزء عاوز يكلّم التاني بيعدّي عليه.',
      pointAr: 'في الـ`IBM 7094` التوصيل كان عن طريق Multiplexor في النص. هنا Bus مشترك، فسهل تضيف عليه Module جديد.',
      answerEn: 'All modules share one bus, so a new module can be plugged in without changing the rest.'
    },
    '1.14': {
      title: 'Possible organization of an embedded system',
      page: 30,
      size: [801, 738],
      readAr: 'تابع المعلومة: الـSensor يقيس، والـA/D يحوّل القياس لأرقام، والـProcessor يقرّر. بعدها الـD/A يحوّل القرار لإشارة، والـActuator ينفّذه.',
      pointAr: 'الـSensor دخل، والـActuator خرج. ومش لازم كل Embedded system يبقى فيه الأجزاء دي كلها.',
      answerEn: 'Sensors bring data in, actuators act on the outside world, and the processor works between them.'
    },
    '1.15': {
      title: 'Typical microcontroller chip elements',
      page: 33,
      size: [1038, 812],
      readAr: 'المربّع كله Chip واحدة. جواها الـProcessor والـRAM والـROM والـTimer، ومعاهم وحدات الـI/O. والكلام اللي برّه المربّع بيقول كل وحدة بتتعامل مع إيه.',
      pointAr: 'اللي يميّز الـMicrocontroller إن الـProcessor والـMemory والـI/O على نفس الـChip.',
      answerEn: 'A microcontroller puts the processor, memory and I/O on a single chip.'
    },
    '1.16': {
      title: 'Cortex-M3 microcontroller structure',
      page: 37,
      size: [1215, 1659],
      readAr: 'تلات تكبيرات. الـMicrocontroller chip كلها، وفيها Memory وPeripherals. وجواها الـCortex-M3 processor. وجوّه الـProcessor الـCore، وفيها الـALU.',
      pointAr: 'الـCore بتنفّذ الأوامر. والـProcessor بيضيف حواليها الـNVIC للـInterrupts، والـMemory protection، والـDebug.',
      answerEn: 'The chip contains the Cortex-M3 processor, and the processor contains the core that executes instructions.'
    },
    '1.17': {
      title: 'Alternative information technology architectures',
      page: 41,
      size: [1189, 1136],
      readAr: 'كل عمود نفس الطبقات، من Networking تحت لحد Applications فوق. الرمادي عليك إنت، والملوّن على الشركة اللي بتقدّم الخدمة (CSP). وكل ما تمشي يمين الملوّن بيزيد.',
      pointAr: 'IaaS: عليك من الـDatabases لحد الـApplications.\nPaaS: عليك الـApplications بس.\nSaaS: كله على الشركة.\nالرسمة حاطّة الـOperating system في الـIaaS على الشركة، والكتاب بيقول إنك تقدر كمان تنزّل واحد بنفسك.',
      answerEn: 'From IaaS to PaaS to SaaS, the provider manages more layers and the client manages fewer.'
    },
    '3.1': {
      title: 'Hardware and software approaches',
      page: 3,
      size: [912, 950],
      readAr: 'فوق: الـData داخلة على دوائر متوصّلة لشغلانة واحدة.\nتحت: الدوائر عامة. الـInstruction codes بتدخل على الـInterpreter، وهو يطلّع Control signals تقول للدوائر تعمل إيه.',
      pointAr: 'في الأولى بتغيّر التوصيلات عشان تغيّر الشغلانة. في التانية بتغيّر الأوامر بس.',
      answerEn: 'With hardwired programming you rewire for each task; with software you supply new instruction codes.'
    },
    '3.2': {
      title: 'Top-level computer components',
      page: 5,
      size: [1141, 1065],
      readAr: 'الـCPU متوصّل بالـMemory والـI/O module عن طريق الـSystem bus. وجوّاه Registers في أزواج: PC وIR للأمر، وMAR وMBR للـMemory، وI/O AR وI/O BR للـI/O.',
      pointAr: 'الـPC والـMAR الاتنين فيهم عنوان. الـPC فيه عنوان الأمر الجاي، والـMAR فيه عنوان المكان اللي بنقراه أو بنكتب فيه دلوقتي.',
      answerEn: 'PC holds the address of the next instruction; address registers select a location and buffer registers carry its contents.'
    },
    '3.3': {
      title: 'Basic instruction cycle',
      page: 6,
      size: [1234, 261],
      readAr: 'START، وبعدها Fetch، وبعدها Execute. والسهم الراجع معناه إننا بنجيب الأمر اللي بعده.',
      pointAr: 'السهم مش بيعيد نفس الأمر. والتنفيذ بيقف لما نوصل لـHALT.',
      answerEn: 'Fetch and execute repeat until the processor halts; the PC gives the address of each fetch.'
    },
    '3.4': {
      title: 'Hypothetical machine format',
      page: 7,
      size: [1157, 689],
      readAr: 'أول شكل للأمر: 4 bits للـOpcode، و12 للـAddress.\nتاني شكل للرقم: أول bit للإشارة، والباقي للقيمة.\nوبعدهم الـRegisters، وأكواد الجهاز: `0001` Load و`0010` Store و`0101` Add.',
      pointAr: 'الأكواد دي بتاعة مثال المحاضرة. سؤال 3.8 في الشيت مديك أكواد تانية، فاشتغل بجدول السؤال.',
      answerEn: 'The 4-bit opcode selects the operation and the 12-bit address selects one of 4096 words.'
    },
    '3.5': {
      title: 'Program execution trace',
      page: 7,
      size: [917, 934],
      readAr: 'كل صف أمر واحد: الشمال Fetch واليمين Execute.\nالصف الأول، الأمر `1940`: الـAC ياخد 3 من العنوان 940.\nالصف التاني، الأمر `5941`: نجمع عليها 2 من العنوان 941، فالـAC يبقى 5.\nالصف التالت، الأمر `2941`: الـ5 تتخزّن في العنوان 941.',
      pointAr: 'الجمع بيغيّر الـAC بس. الـMemory مابتتغيّرش غير في آخر خطوة مع الـSTORE.',
      answerEn: 'The accumulator becomes 0005 after ADD, and memory location 941 changes only when STORE executes.'
    },
    '3.6': {
      title: 'Instruction cycle state diagram',
      page: 9,
      size: [1111, 600],
      readAr: 'الدواير اللي فوق بتتعامل مع الـMemory أو الـI/O: نجيب الأمر، ونجيب القيمة، ونخزّن الناتج. واللي تحت شغل جوّه الـCPU: حساب العناوين، والـDecode، والعملية نفسها.',
      pointAr: 'Operand address calculation مكتوبة مرتين: مرة قبل ما نجيب القيمة، ومرة قبل ما نخزّن الناتج. ومش كل أمر بيعدّي على كل الدواير.',
      answerEn: 'Upper states access memory or I/O; lower states are internal processor operations. Not every instruction uses every state.'
    },
    '3.7': {
      title: 'Program flow with and without interrupts',
      page: 11,
      size: [1190, 807],
      readAr: 'نفس البرنامج في تلات حالات. الأرقام 1 و2 و3 كود البرنامج، و4 و5 كود الـI/O. والخط المتقطّع هو طريق الـCPU: بيروح لكود الـI/O ويرجع. وعلامة X مكان وصول الـInterrupt.',
      pointAr: 'الـInterrupt مابيسرّعش الجهاز. بيخلّي الـCPU يشتغل بدل ما يستنى.',
      answerEn: 'Interrupts let the processor run user code during an I/O operation; they do not make the device faster.'
    },
    '3.8': {
      title: 'Transfer of control via interrupts',
      page: 13,
      size: [968, 629],
      readAr: 'البرنامج شغّال أمر ورا أمر. بعد الأمر `i` جه Interrupt، فالـCPU راح للـInterrupt handler. ولما خلّصه رجع على الأمر `i+1`.',
      pointAr: 'البرنامج بيكمّل من مكانه مش من الأول، لأن عنوان الرجوع اتحفظ قبل ما الـCPU يمشي.',
      answerEn: 'The program resumes at the instruction after the interrupted one because the return address was saved.'
    },
    '3.9': {
      title: 'Instruction cycle with interrupts',
      page: 13,
      size: [1233, 492],
      readAr: 'نفس دورة Fetch وExecute، وزاد عليها مرحلة تالتة. بعد كل Execute بنسأل: فيه Interrupt؟\nلو لأ: نرجع للـFetch عادي.\nلو أيوه: نجهّز الـHandler، والـFetch اللي بعده يبدأ منه.',
      pointAr: 'السؤال ده بيحصل بين الأوامر، مش في نص الأمر. ولو الـInterrupts مقفولة (Disabled) بنعدّيه.',
      answerEn: 'The processor checks for a pending interrupt after the execute cycle; when interrupts are disabled it goes straight to the next fetch.'
    },
    '3.10': {
      title: 'Short I/O wait',
      page: 14,
      size: [960, 1001],
      readAr: 'الزمن نازل من فوق لتحت، والأسود يعني الـCPU واقف مستني.\nالعمود الشمال من غير Interrupts، وفيه أسود مرتين.\nالعمود اليمين بالـInterrupts، ومكان الأسود بقى فيه كود البرنامج: `2a` و`3a`.',
      pointAr: '4 و5 موجودين في العمودين، لأن تجهيز الـI/O وإنهاءه لازم يحصلوا. اللي اتوفّر هو وقت الانتظار بس.',
      answerEn: 'With a short wait the user program fills the whole I/O time, so the idle periods disappear.'
    },
    '3.11': {
      title: 'Long I/O wait',
      page: 15,
      size: [978, 1170],
      readAr: 'هنا الجهاز أبطأ. في العمود اليمين البرنامج خلّص شغله ووصل للـWRITE اللي بعدها، والجهاز لسه مشغول. فالأسود قلّ، بس مااختفاش.',
      pointAr: 'Short wait: الجهاز بيخلص قبل ما البرنامج يطلب تاني.\nLong wait: البرنامج يطلب تاني والجهاز لسه ماخلصش.',
      answerEn: 'With a long wait the program reaches the next WRITE before the device finishes, so some idle time remains.'
    },
    '3.12': {
      title: 'Cycle states with interrupts',
      page: 17,
      size: [1220, 507],
      readAr: 'نفس حالات تنفيذ الأمر، وزاد في الآخر Interrupt check. لو مفيش طلب، نرجع نحسب عنوان الأمر الجاي. لو فيه، نعدّي على Interrupt الأول.',
      pointAr: 'الـInterrupt check بيحصل مع كل أمر. إنما الدخول على Interrupt بيحصل بس لو فيه طلب.',
      answerEn: 'The interrupt check happens in every cycle; the interrupt state is entered only when a request is pending.'
    },
    '3.13': {
      title: 'Sequential and nested service',
      page: 18,
      size: [1113, 1625],
      readAr: 'فوق (Sequential): الـHandler X يخلص الأول، وبعدها Y ياخد دوره.\nتحت (Nested): Y يقطع X في النص. ولما Y يخلص نرجع نكمّل X، وبعدها البرنامج.',
      pointAr: 'عشان Y يقطع X لازم أولويته تكون أعلى. لو أقل هيستنى.',
      answerEn: 'Sequential processing finishes one handler before the next; nested processing lets a higher-priority interrupt suspend the current handler.'
    },
    '3.14': {
      title: 'Nested interrupt timing',
      page: 19,
      size: [1274, 877],
      readAr: 'كل سهم عليه الوقت اللي الـCPU اتنقل فيه. امشي معاهم بالترتيب: عند 10 بدأ الـPrinter، وعند 15 قطعته الـCommunication، وعند 25 بدأ الـDisk، وعند 35 كمّل الـPrinter، وعند 40 رجعنا للبرنامج.',
      pointAr: 'الـDisk طلب عند 20 بس كان مستني، فمش هتلاقي 20 على الرسمة. ودي أرقام مثال المحاضرة، والشيت أرقامه مختلفة.',
      answerEn: 'The disk request arrives at t = 20 and is held until t = 25; the user program resumes at t = 40.'
    },
    '3.15': {
      title: 'Computer module interfaces',
      page: 20,
      size: [719, 1195],
      readAr: 'في كل Module: الأسهم اللي على الشمال داخلة، واللي على اليمين خارجة. في الـCPU مثلًا داخل أوامر وData وInterrupt signals، وخارج Address وControl signals وData.',
      pointAr: 'الـAddress وإشارات الـControl خارجين من الـCPU، وداخلين على الـMemory والـI/O module.',
      answerEn: 'Memory and I/O modules receive addresses and control signals; the CPU sends them and also receives interrupts.'
    },
    '3.16': {
      title: 'Bus interconnection scheme',
      page: 22,
      size: [1267, 346],
      readAr: 'كل الأجزاء واصلة على نفس الخطوط. الـAddress lines بتقول فين، والـData lines بتنقل المحتوى، والـControl lines بتقول قراية ولا كتابة وإمتى.',
      pointAr: 'عرض الـData bus بيحدّد كام bit تتنقل في المرة. وعرض الـAddress bus بيحدّد أكبر Memory نقدر نوصلها.',
      answerEn: 'Data bus width sets the bits per transfer; address bus width sets the maximum memory capacity.'
    },
    '4.1': {
      title: 'The memory hierarchy',
      page: 6,
      size: [1167, 1115],
      readAr: 'اللي فوق هو الأقرب للـCPU: Registers، وبعدها Cache، وبعدها Main memory. وتحتهم الـDisk، وآخر حاجة الـTape.',
      pointAr: 'كل ما تنزل، الـCPU بيحتاج المستوى ده أقل. عشان كده بُطء اللي تحت مش بيأثر كتير.',
      answerEn: 'Going down the hierarchy: decreasing cost per bit, increasing capacity, increasing access time, and decreasing frequency of access by the processor.'
    },
    '4.2': {
      title: 'Two-level memory access time and hit ratio',
      page: 7,
      size: [818, 792],
      readAr: 'تحت الـHit ratio، وعلى الجنب متوسط زمن الوصول.\nأول الخط من فوق: مفيش Hits، فالزمن `T1 + T2`.\nآخره من تحت: كله Hits، فالزمن `T1` بس.',
      pointAr: 'كل ما الـHit ratio يقرّب من 1، المتوسط يقرّب من زمن المستوى السريع.',
      answerEn: 'As the hit ratio approaches 1, the average access time approaches T1.'
    },
    '4.3': {
      title: 'Cache and main memory',
      page: 9,
      size: [909, 744],
      readAr: 'فوق Cache واحدة. بص على المكتوب فوق الأسهم: Word transfer ناحية الـCPU، وBlock transfer ناحية الـMain memory.\nوتحت نفس الفكرة بتلات مستويات: الـL1 أقرب وأسرع، والـL3 أبعد وأبطأ.',
      pointAr: 'الـCache بتجيب Block كامل حتى لو الـCPU طلب Word واحدة بس.',
      answerEn: 'Words move between the CPU and the cache; blocks move between the cache and main memory.'
    },
    '4.5': {
      title: 'Cache read operation',
      page: 11,
      size: [1255, 1267],
      readAr: 'الـRA هو عنوان الكلمة المطلوبة. انزل لحد السؤال: الـBlock بتاعها في الـCache؟ الطريق الشمال (Yes) هو الـHit، وبيخلص في خطوة. والطريق اليمين (No) هو الـMiss: نروح للـMemory، ونحجز Line، وننزّل الـBlock.',
      pointAr: 'في الـMiss، تنزيل الـBlock وتسليم الكلمة مرسومين جنب بعض لأنهم بيحصلوا في نفس الوقت.',
      answerEn: 'On a miss, loading the block into the cache and delivering the word to the CPU happen in parallel.'
    },
    '4.8': {
      title: 'Block placement by mapping',
      page: 16,
      size: [983, 1029],
      readAr: 'فوق (Direct): كل Block ليه Line واحدة ينزل فيها، عشان كده كل سهم رايح لمكانه.\nتحت (Associative): الـBlock ينفع ينزل في أي Line، عشان كده الأسهم رايحة لكل الأماكن.',
      pointAr: 'في الـDirect بنقارن Tag واحد. وفي الـAssociative لازم نقارن بكل الـTags.',
      answerEn: 'Direct mapping allows one line per block; associative mapping allows any line, so every tag must be compared.'
    },
    '4.13': {
      title: 'k-way set-associative placement',
      page: 22,
      size: [1298, 1283],
      readAr: 'نفس الـCache مرسومة بطريقتين.\nفوق: كل Block ليه Set واحدة، وجوّاها ينزل في أي Line.\nتحت: الـCache متقسّمة Ways، والـSet هي الصف اللي بيعدّي عليهم كلهم.',
      pointAr: 'العنوان بيحدّد الـSet بس. والـWay بنعرفها من مقارنة الـTag، فمفيش bits ليها في العنوان.',
      answerEn: 'A block maps to exactly one set but may use any line in that set; the tag comparison finds the way.'
    },
    '5.2': {
      title: 'Dynamic and static memory cells',
      page: 4,
      size: [1275, 768],
      readAr: 'الـDRAM على الشمال: الـAddress line بتفتح الـTransistor، فالشحنة تعدّي بين الـBit line والـCapacitor.\nالـSRAM على اليمين: من T1 لـT4 ماسكين القيمة. ولما الـAddress line تشتغل، T5 وT6 بيوصّلوها بالـBit lines.',
      pointAr: 'عدّ القطع: Transistor واحد وCapacitor في الـDRAM، و6 Transistors في الـSRAM. عشان كده خلية الـSRAM أكبر.',
      answerEn: 'DRAM stores a bit as charge on a capacitor and needs refresh; SRAM holds it in a flip-flop of transistors.'
    },
    '5.3': {
      title: 'Typical 16-Mbit DRAM',
      page: 7,
      size: [1266, 925],
      readAr: 'العنوان بيدخل على نفس الرجول `A0–A10` مرتين: الصف مع إشارة RAS، وبعده العمود مع إشارة CAS. الـDecoders بتختار المكان من الـMemory array، والـ4 bits بيطلعوا على `D1–D4`.',
      pointAr: 'فيه 11 رجل بس، وبيعدّوا 22 bits على مرتين. WE للكتابة وOE للقراية. والـRefresh counter جوّه الـChip، مش رجل برّه.',
      answerEn: 'The 11 address pins are shared: the row address is latched with RAS, then the column address with CAS.'
    },
    '5.4': {
      title: 'Memory chip pin packages',
      page: 9,
      size: [1112, 756],
      readAr: 'على الشمال EPROM مقاسها `1M × 8`، فعندها `A0–A19` للعنوان و`D0–D7` للـData.\nعلى اليمين DRAM مقاسها `4M × 4`، وعندها `A0–A10` بس، لأن الصف والعمود بيدخلوا على نفس الرجول.',
      pointAr: 'Vcc وVss للكهربا والأرضي. وCE بتشغّل الـChip. وVpp للبرمجة في الـEPROM. وNC رجل مش متوصّلة بحاجة.',
      answerEn: 'The DRAM package needs only 11 address pins because the row and column addresses share them.'
    },
    '5.5': {
      title: '256-KByte memory organization',
      page: 10,
      size: [1031, 1094],
      readAr: 'العنوان 18 bits: 9 للصف و9 للعمود. ونفس العنوان رايح للـ8 Chips مع بعض. كل Chip بترجّع bit واحدة، والـ8 bits بيتجمّعوا في الـMBR.',
      pointAr: 'إضافة Chips جنب بعض كبّرت الكلمة من 1 bit لـ8 bits. إنما عدد العناوين فضل `256K`.',
      answerEn: 'Eight 256K × 1 chips work in parallel, each supplying one bit of the byte.'
    },
    '5.6': {
      title: '1-MByte memory organization',
      page: 15,
      file: 'Arch_Ch05_Slides.pdf',
      size: [1410, 868],
      readAr: 'العنوان 20 bits. منهم 18 رايحين لكل الـChips: 9 للصف و9 للعمود. والـ2 bits اللي فوق داخلين على Chip group enable، وده بيشغّل عمود واحد من A وB وC وD.',
      pointAr: '4 أعمدة في كل عمود 8 Chips، يعني 32 Chip. وفي المرة الواحدة بيشتغل عمود واحد بس.',
      answerEn: 'The two high-order address bits enable one of four groups; the other 18 bits go to every chip.'
    },
    '7.3': {
      title: 'I/O module structure',
      page: 7,
      size: [1192, 698],
      readAr: 'على الشمال ناحية الـSystem bus، وعلى اليمين ناحية الأجهزة. وفي النص الـData registers بتشيل البيانات، والـStatus/Control registers بتقول الجهاز جاهز ولا فيه Error، والـI/O logic بيدير الشغل.',
      pointAr: 'كل جهاز ليه Data وStatus وControl لوحده. والـAddress lines ناحية الـBus بس، وبيها الـCPU بيختار الجهاز.',
      answerEn: 'The I/O module connects the system bus to external devices, buffers the data and reports status.'
    },
    '7.4': {
      title: 'Three techniques for input of a block of data',
      page: 10,
      size: [1334, 962],
      readAr: 'كل عمود طريقة. في (a) فيه سهم راجع من Check status، يعني الـCPU واقف يسأل. في (b) السهم ده اختفى، وبداله Interrupt. وفي (c) العمود قصير، لأن الـDMA هو اللي بينقل.',
      pointAr: 'في أول عمودين الـCPU بينقل كل كلمة بنفسه: Read word وبعدها Write word. في التالت الخطوتين دول مش موجودين.',
      answerEn: 'In programmed and interrupt-driven I/O the CPU moves every word; with DMA it only starts the transfer and is interrupted at the end.'
    },
    '7.13': {
      title: 'DMA and interrupt breakpoints',
      page: 23,
      size: [949, 660],
      readAr: 'ده أمر واحد متقسّم 6 مراحل. الـDMA يقدر ياخد الـBus في تلات أماكن: قبل Fetch instruction، وقبل Fetch operand، وقبل Store result. إنما الـInterrupt ليه مكان واحد: لما الأمر يخلص.',
      pointAr: 'مع الـDMA الـCPU بيقف دورة ويكمّل، من غير ما يحفظ حاجة. ومع الـInterrupt بيحفظ مكانه ويروح يشغّل كود تاني.',
      answerEn: 'DMA can pause the processor at several points in one instruction; an interrupt is accepted only at its end.'
    },
    '7.14': {
      title: 'Alternative DMA configurations',
      page: 24,
      size: [963, 1040],
      readAr: '(a) كله على Bus واحد والـDMA لوحده: كل كلمة بتعدّي على الـBus مرتين.\n(b) الـI/O متوصّل بالـDMA على طول: مرة واحدة.\n(c) الأجهزة على I/O bus لوحدها: برضه مرة واحدة على الـSystem bus.',
      pointAr: 'المرتين في (a) هما: من الجهاز للـDMA، وبعدها من الـDMA للـMemory. وفي (b) و(c) الأولى مابقتش على الـSystem bus.',
      answerEn: 'Detached DMA uses the system bus twice per word; integrated DMA or a separate I/O bus uses it once.'
    },
    '7.15': {
      title: '8237 DMA usage of system bus',
      page: 25,
      size: [1285, 833],
      readAr: 'الـDMA chip في النص بين الـCPU والجهاز. على شمالها HRQ وHLDA مع الـCPU. وعلى يمينها DREQ وDACK مع الـDisk controller.',
      pointAr: 'أول حرف بيقول الإشارة مع مين. H يعني Hold، ودي مع الـCPU. وD يعني DMA، ودي مع الجهاز.',
      answerEn: 'DREQ and DACK connect the device to the DMA chip; HRQ and HLDA connect the DMA chip to the CPU.'
    },
    '10.18': {
      title: 'Typical 32-bit format and four sign/exponent combinations',
      page: 2,
      size: [1174, 410],
      readAr: 'فوق شكل الـ32 bits: 1 للإشارة، و8 للـBiased exponent، و23 للـSignificand. وتحت 4 أرقام متخزّنين بالشكل ده.',
      pointAr: 'أول سطرين الفرق بينهم إشارة العدد بس. والأول والتالت الفرق بينهم الـExponent بس. والـ1 اللي قبل النقطة مش متخزّنة، لأنها دايمًا 1.',
      answerEn: 'The sign bit is the sign of the number; the sign of the exponent is hidden in the bias.'
    },
    '10.19': {
      title: 'Representable ranges: integers and the illustrative normalized format',
      page: 3,
      size: [1265, 615],
      readAr: 'فوق الأعداد الصحيحة: كل عدد بين الحدّين موجود. وتحت الـFloating-point: منطقة للسالب ومنطقة للموجب، والصفر لوحده في النص.',
      pointAr: 'Overflow: الرقم أكبر من آخر المنطقة. Underflow: الرقم صغير جدًا، بين الصفر وأول المنطقة. والحدود المكتوبة للشكل البسيط ده، وحدود IEEE مختلفة شوية.',
      answerEn: 'Overflow is beyond the largest magnitude; underflow is a nonzero magnitude too small to represent.'
    },
    '10.20': {
      title: 'Spacing of representable floating-point numbers',
      page: 4,
      size: [882, 139],
      readAr: 'كل علامة رقم نقدر نخزّنه. قريب من الصفر العلامات قريبة من بعض، وكل ما نبعد المسافة بينها بتكبر.',
      pointAr: 'عدد الأرقام ثابت، لأن عدد الـbits ثابت. لو كبّرنا الـExponent المدى يزيد، بس الدقة تقل.',
      answerEn: 'The spacing between representable numbers grows with their magnitude; more range means less precision.'
    },
    '10.21': {
      title: 'IEEE binary32, binary64 and binary128 layouts',
      page: 6,
      size: [1081, 763],
      readAr: 'التلات صيغ بنفس الترتيب: Sign، وبعده Biased exponent، وبعده Trailing significand.\nBinary32: 1 و8 و23.\nBinary64: 1 و11 و52.\nBinary128: 1 و15 و112.',
      pointAr: 'الدقة أكتر من المكتوب بـbit واحدة بسبب الـ1 المخفية: 24 و53 و113.',
      answerEn: 'All three formats have a 1-bit sign; the exponent and the trailing significand grow with the total width.'
    },
    '10.22': {
      title: 'Floating-point addition and subtraction flowchart',
      page: 11,
      size: [1460, 933],
      readAr: 'امشي من الشمال لليمين.\n1. لو طرح، اقلب إشارة Y وكمّل جمع.\n2. لو رقم فيهم صفر، الناتج هو التاني.\n3. ساوي الـExponents: زوّد الصغير وحرّك رقمه يمين.\n4. اجمع.\n5. اظبط شكل الناتج (Normalize)، وبعدها قرّبه (Round).',
      pointAr: 'لو الجمع طلّع خانة زيادة: حرّك يمين وزوّد الـExponent. لو الناتج بدأ بصفر: حرّك شمال وقلّل الـExponent.',
      answerEn: 'Check for zero, align the exponents, add the signed significands, then normalize and round.'
    },
    '14.3': {
      title: 'Example microprocessor register organizations',
      page: 8,
      size: [1256, 858],
      readAr: 'تلات معالجات جنب بعض.\n(a) MC68000: الـData في `D0–D7`، والعناوين في `A0–A7`.\n(b) 8086: فوق AX وBX وCX وDX. وتحتهم Pointers and index، وبعدهم Segment، وبعدهم Flags وInstruction pointer.\n(c) من 80386 لـ`Pentium 4`: نفس الأسامي بس أوسع، وAX بقى نص EAX.',
      pointAr: 'سؤال الفاينل على 8086: AX للحساب، وBX للـBase، وCX للعدّ، وDX للـData. وأقل 8 bits في DX اسمهم DL. أما DI فده Register تاني.',
      answerEn: 'In the 8086, AX is the accumulator, BX the base, CX the count and DX the data register; DL is the low byte of DX.'
    },
    '14.6': {
      title: 'Data flow during fetch',
      page: 11,
      size: [854, 686],
      readAr: 'ابدأ من الـPC: العنوان رايح للـMAR، ومنه على الـAddress bus للـMemory. والأمر راجع على الـData bus للـMBR، ومنه للـIR. والسهم اللي طالع من الـControl unit للـPC هو اللي بيزوّده.',
      pointAr: 'في الـFetch العنوان جاي من الـPC، وآخر محطة هي الـIR.',
      answerEn: 'Fetch: PC → MAR → memory → MBR → IR, while PC is incremented.'
    },
    '14.7': {
      title: 'Data flow during indirect addressing',
      page: 12,
      size: [854, 545],
      readAr: 'مفيش PC في الرسمة دي. السهم الطويل من الـMBR للـMAR هو جزء العنوان اللي جه مع الأمر. واللي راجع على الـData bus هو عنوان القيمة.',
      pointAr: 'اللي رجع عنوان، مش القيمة نفسها. القيمة محتاجة قراية كمان في الـExecute.',
      answerEn: 'The address field goes to MAR, and the memory read returns the address of the operand, not its value.'
    },
    '14.8': {
      title: 'Data flow during interrupt entry',
      page: 12,
      size: [850, 541],
      readAr: 'الـPC القديم رايح للـMBR عشان يتكتب في الـMemory. وفيه سهمين طالعين من الـControl unit: واحد للـMAR بعنوان مكان الحفظ، وواحد للـPC بعنوان الـInterrupt routine.',
      pointAr: 'الـFetch والـIndirect بيقروا من الـMemory، والـInterrupt هنا بيكتب فيها. واللي بيتكتب هو عنوان الرجوع.',
      answerEn: 'The old PC is written to memory through MBR, then PC is loaded with the address of the interrupt routine.'
    },
    '14.10': {
      title: 'Timing diagram for a pipeline',
      page: 15,
      size: [1072, 720],
      readAr: 'كل صف أمر، وكل عمود وحدة زمن. أول أمر بياخد 6 وحدات من FI لـWO. وبعده كل أمر بيخلص بعد اللي قبله بوحدة واحدة، فالـ9 أوامر بيخلصوا عند 14.',
      pointAr: 'من غير Pipeline كانوا هياخدوا `9 × 6 = 54`. ولو بصّيت على عمود واحد هتلاقي كذا أمر، كل واحد في مرحلة مختلفة.',
      answerEn: 'Six stages and nine instructions need 6 + (9 − 1) = 14 time units instead of 54.'
    },
    '14.15': {
      title: 'Example of a resource hazard',
      page: 20,
      size: [806, 953],
      readAr: 'فوق الوضع العادي: 4 أوامر بيخلصوا عند 8.\nتحت: I1 بيقرا القيمة بتاعته من الـMemory في الدورة 3. فـI3 ماعرفش يعمل Fetch في نفس الدورة واستنى (Idle)، والكل خلص عند 9.',
      pointAr: 'المشكلة إن الـMemory ليها باب واحد. مش إن I3 محتاج نتيجة I1.',
      answerEn: 'A single-port memory cannot serve the operand read of I1 and the fetch of I3 in the same cycle, so I3 waits one cycle.'
    },
    '14.16': {
      title: 'Example of a data hazard',
      page: 21,
      size: [886, 360],
      readAr: 'ADD بيكتب الناتج في EAX عند الدورة 5. وSUB محتاج EAX، فاستنى دورتين (Idle) وقراها في الدورة 6. والأوامر اللي وراه اتأخّرت معاه.',
      pointAr: 'السبب هنا قيمة لسه ماتكتبتش، مش جهاز مشغول. والنوع ده اسمه RAW.',
      answerEn: 'SUB needs EAX, which ADD writes in cycle 5, so SUB stalls for two cycles before it fetches its operands.'
    },
    '20.3': {
      title: 'Flowchart for the instruction cycle',
      page: 8,
      size: [1201, 786],
      readAr: 'الـICC رقم من 2 bits بيقول إحنا في أنهي دورة، وكل عمود في الرسمة دورة:\n`00` Fetch.\n`01` Indirect.\n`10` Execute.\n`11` Interrupt.\nوآخر حاجة في كل عمود إنه يكتب في الـICC رقم الدورة اللي بعدها.',
      pointAr: 'بعد الـFetch بنسأل: الأمر محتاج Indirect؟ وبعد الـExecute بنسأل: فيه Interrupt؟ والإجابة هي اللي بتحدّد الـICC الجديد.',
      answerEn: 'ICC selects the cycle: 00 fetch, 01 indirect, 10 execute, 11 interrupt.'
    },
    '20.4': {
      title: 'Control unit inputs and outputs',
      page: 10,
      size: [1070, 545],
      readAr: 'السهم الداخل على الـControl unit معلومة بتوصلها، والسهم الخارج إشارة بتبعتها. عدّهم هتلاقي أربعة داخلين واتنين خارجين.',
      pointAr: 'الـControl bus موجود في الناحيتين. جاي منه Interrupt وAcknowledge، ورايح له Read وWrite.',
      answerEn: 'Inputs: clock, instruction register, flags and control bus signals. Outputs: signals within the CPU and signals to the control bus.'
    },
    '20.5': {
      title: 'Internal datapath and control signals',
      page: 12,
      size: [1086, 731],
      readAr: 'كل دايرة صغيرة عليها C باب على طريق. لما الـControl unit تبعت الإشارة، الباب يفتح والقيمة تعدّي. يعني C2 بيعدّي الـPC للـMAR، وC4 بيعدّي الـMBR للـIR.',
      pointAr: 'عشان تجاوب: حدّد القيمة طالعة منين ورايحة فين، وخد رقم الـC اللي على الطريق ده.',
      answerEn: 'Each control signal opens one path: C2 moves PC to MAR, and C4 moves MBR to IR.'
    }
  };
  for (const [number, figure] of Object.entries(figures)) {
    const chapter = number.split('.')[0];
    figure.number = number;
    figure.source = `${MATERIALS}/${figure.file || `Arch_Ch${chapter.padStart(2, '0')}_Book.pdf`}#page=${figure.page}`;
    figure.image = `${MATERIALS}/figures/fig-${number.replace('.', '-')}.webp`;
  }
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
    const [width, height] = fig.size;
    return `<img class="rr-source-image" src="${escape(sourcePath(fig.image,base))}" width="${width}" height="${height}"
      alt="${escape(`Figure ${fig.number}: ${fig.title}`)}" loading="lazy" decoding="async">`;
  }
  // English words, a number with its unit and every `code` part keep their left-to-right order inside an Arabic line,
  // and a short name never breaks over two lines.
  const ENGLISH = /`([^`]+)`|\d[\d,.]* (?:bits?|bytes?|words?|lines?|sets?|ways?|chips?|KB|MB|GB|KiB|MiB|GiB|GHz|ns|ms|μs)\b|[A-Za-z][\w/&+-]*(?:\.\w+)*(?: [A-Za-z][\w/&+-]*(?:\.\w+)*)*/gi;
  function rich(value) {
    const text = String(value ?? '');
    let html = '';
    let at = 0;
    for (const match of text.matchAll(ENGLISH)) {
      const words = match[1] ?? match[0];
      html += `${escape(text.slice(at, match.index))}<bdi dir="ltr"${words.length > 22 ? '' : ' class="rd-whole"'}>${escape(words)}</bdi>`;
      at = match.index + match[0].length;
    }
    return (html + escape(text.slice(at))).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>');
  }
  const paragraphs = value => value.split('\n').map(line => `<p>${rich(line)}</p>`).join('');
  function explanation(fig) {
    return `<div class="coa-figure-reading" lang="ar" dir="rtl">
      <div class="arch-ar"><strong>اقرا الرسمة كده</strong>${paragraphs(fig.readAr)}</div>
      <div class="arch-ar"><strong>خد بالك</strong>${paragraphs(fig.pointAr)}</div>
      <p class="coa-figure-english" lang="en" dir="ltr">${escape(fig.answerEn)}</p></div>`;
  }
  function card(number, base = '../../') {
    const fig = figures[number];
    if (!fig) return '';
    const [width, height] = fig.size;
    return `<figure class="rr-source-figure coa-annotated${width > height * 1.2 ? ' is-wide' : ''}" data-figure-number="${escape(number)}">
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
      return `<figure class="rr-source-figure coa-annotated is-wide" data-figure-number="${id}"><figcaption dir="ltr" lang="en">Figure ${id} · ${escape(fig.title)}</figcaption>
        <button type="button" data-view-figure="${id}" class="rr-figure-button" aria-label="تكبير الرسم">${artwork(fig)}</button>
        <details><summary>تفسير الرسم بعد ما تحاول تجاوب</summary>${explanation(fig)}</details></figure>`;
    }).join('');
  }
  window.COAVisuals = {figures, refs, card, many, artwork, explanation, enable, question, rich};
})();
