export const productCategories = [
    {
        id: 'kitchens',
        title: 'قسم المطابخ (Kitchens)',

        description: 'حلول متكاملة لضمان أعلى معايير النظافة والتعقيم في المطابخ التجارية، مصممة لإزالة الدهون المستعصية وحماية أسطح تحضير الطعام.',
        products: [
            { id: 'k1', name: 'مزيل زيوت وشحوم (K-1)', description: 'منظف قلوي قوي جداً لتفتيت الدهون المحروقة والزيوت المتراكمة على الأفران والشوايات بكفاءة عالية.', image: '/src/assets/products/kitchens/مزيل زيوت وشحوم (K-1).webp' },
            { id: 'k1-plus', name: 'سائل غلي الأواني (K-1 Plus)', description: 'تركيبة متطورة مخصصة لغلي ونقع الأواني المعدنية لإزالة التراكمات الكربونية الصعبة وإعادتها كالجديدة.', image: '/src/assets/products/kitchens/سائل غلي الأواني (K-1 Plus).webp' },
            { id: 'k2', name: 'مزيل زيوت وشحوم سيترس (K-2)', description: 'قوة الحمضيات الطبيعية في إزالة الدهون، مثالي للأسطح التي تحتاج تنظيفاً فعالاً مع رائحة منعشة.', image: '/src/assets/products/kitchens/مزيل زيوت وشحوم سيترس (K-2).webp' },
            { id: 'k3', name: 'معقم خضار وفواكه (K-3)', description: 'محلول آمن تماماً لغسل وتعقيم الخضروات والفواكه، يقضي على الميكروبات ومتبقيات المبيدات دون تغيير الطعم.', image: '/src/assets/products/kitchens/معقم خضار وفواكه (K-3).webp' },
            { id: 'k4', name: 'معقم عام للأسطح (K-4)', description: 'سائل تعقيم سريع المفعول للأسطح والطاولات، يضمن بيئة عمل خالية من الجراثيم وآمنة لملامسة الطعام.', image: '/src/assets/products/kitchens/معقم عام للأسطح (K-4).webp' },
            { id: 'k5', name: 'ملمع ستانلس (K-5)', description: 'يمنح الأسطح والأجهزة المصنوعة من الستانلس ستيل لمعاناً براقاً ويحميها من بصمات الأصابع والصدأ.', image: '/src/assets/products/kitchens/ملمع ستانلس (K-5).webp' },
            { id: 'k6', name: 'مزيل تكلسات (K-6)', description: 'منظف حمضي متخصص لإزالة الترسبات الكلسية والأملاح من معدات المطبخ والغلايات لضمان كفاءة عملها.', image: '/src/assets/products/kitchens/مزيل تكلسات (K-6).webp' },
            { id: 'clean-job', name: 'سائل جلي يدوي (Clean Job)', description: 'سائل غسيل أطباق يدوي فائق الرغوة، لطيف على الأيدي وقوي على الدهون، يترك الأطباق براقة.', image: '/src/assets/products/kitchens/سائل جلي يدوي (Clean Job).webp' },
            { id: 'klore-bleach', name: 'كلور (Klore Bleach)', description: 'مبيض ومعقم قوي متعدد الاستخدامات، ضروري للتطهير العميق وتبييض الأقمشة والمناشف المطبخية.', image: '/src/assets/products/kitchens/كلور (Klore Bleach).webp' },
            { id: 'cream-plus', name: 'مزيل حروق وصلي وصدأ (Cream Plus+)', description: 'منظف كريمي كاشط بلطف، مثالي لإزالة الصدأ والحروق المستعصية عن الأسطح المعدنية والخزفية.', image: '/src/assets/products/kitchens/مزيل حروق وصلي وصدأ (Cream Plus+).webp' },
            { id: 'dm1', name: 'صابون جلايات (DM-1)', description: 'منظف سائل مخصص للجلايات الأوتوماتيكية، يضمن تنظيفاً عميقاً للأطباق في الدورات السريعة والصعبة.', image: '/src/assets/products/kitchens/صابون جلايات (DM-1).webp' },
            { id: 'dm2', name: 'مجفف جلايات (DM-2)', description: 'سائل مساعد شطف يمنع تكون البقع المائية ويسرع عملية التجفيف، ليمنح الأواني الزجاجية لمعاناً كريستالياً.', image: '/src/assets/products/kitchens/مجفف جلايات (DM-2).webp' }
        ]
    },
    {
        id: 'housekeeping',
        title: 'قسم تدبير الغرف الفندقية (Housekeeping)',
        // Placeholder
        description: 'مجموعة مختارة من المنظفات والمعطرات التي تمنح الغرف والمساحات نظافة فائقة ورائحة فندقية تدوم طويلاً.',
        products: [
            { id: 'h1', name: 'مزيل تكلس للمراحيض (H-1)', description: 'تركيبة حمضية قوية تلتصق بالأسطح لإزالة التكلسات والاصفرار من المراحيض بفعالية تامة.', image: '/src/assets/products/housekeeping/مزيل تكلس للمراحيض (H-1).webp' },
            { id: 'h2', name: 'منظف معطر معقم عام (H-2)', description: 'منتج ثلاثي المفعول ينظف ويعقم الأسطح والأرضيات ويترك خلفه رائحة نظافة زكية ومنعشة.', image: '/src/assets/products/housekeeping/منظف معطر معقم عام (H-2).webp' },
            { id: 'h3', name: 'ملمع زجاج (H-3)', description: 'ينظف الزجاج والمرايا بلمسة واحدة دون ترك أي أثر أو خطوط، ليمنحك شفافية مطلقة.', image: '/src/assets/products/housekeeping/ملمع زجاج (H-3).webp' },
            { id: 'h4', name: 'معطر جو (H-4)', description: 'بخاخ عطري فاخر بتركيبة تدوم طويلاً، يقضي على الروائح الكريهة ويضفي جواً من الراحة والرفاهية.', image: '/src/assets/products/housekeeping/معطر جو (H-4).webp' },
            { id: 'ecohand', name: 'هايجين (EcoHand)', description: 'معقم أيدي سريع الجفاف بتركيبة مرطبة، يوفر حماية فورية من الجراثيم دون الحاجة للماء.', image: '/src/assets/products/housekeeping/هايجين (EcoHand).webp' },
            { id: 'econol', name: 'مطهر عام للأسطح (Econol)', description: 'مطهر قوي بتركيبة "الديتول" الكلاسيكية، مثالي لتعقيم الأرضيات والأسطح في المناطق الحساسة.', image: '/src/assets/products/housekeeping/مطهر عام للأسطح (Econol).webp' },
            { id: 'splash', name: 'منظف ومعطر مراحيض (Splash)', description: 'سائل تنظيف يومي للمراحيض، يحافظ على البياض الناصع ويمنع تراكم الروائح الكريهة.', image: '/src/assets/products/housekeeping/منظف ومعطر مراحيض (Splash).webp' },
            { id: 'fresh-top', name: 'سائل أيدي (Fresh Top)', description: 'صابون سائل للأيدي برغوة كريمية وعطور منعشة، ينظف بعمق ويحافظ على نعومة البشرة.', image: '/src/assets/products/housekeeping/سائل أيدي (Fresh Top).webp' },
            { id: 'fresh-gum', name: 'معطر أرضيات (Fresh Gum)', description: 'سائل مسح الأرضيات المركز برائحة "العلكة" المميزة، يملأ المكان بالانتعاش لفترات طويلة.', image: '/src/assets/products/housekeeping/معطر أرضيات (Fresh Gum).webp' }
        ]
    },
    {
        id: 'laundry',
        title: 'غسل وتنظيف وتعقيم الملابس (Laundry Products)',
        // Placeholder
        description: 'أنظمة متطورة لغسيل وتعقيم الملابس والمفروشات، تضمن الحفاظ على جودة الأنسجة مع إزالة أصعب البقع.',
        products: [
            { id: 'klor-bleach-laundry', name: 'معقم كلور 12% (Klor Bleach)', description: 'معقم ومبيض فائق القوة، صُمم خصيصاً للقضاء على 99.9% من الجراثيم وتبييض الأنسجة القطنية بكفاءة عالية.', image: '/src/assets/products/laundry/klor-bleach.webp' },
            { id: 'soft-blue', name: 'منعم ومعطر ملابس (Soft Blue)', description: 'تركيبة مركزة تغلف الألياف بالنعومة، تحمي الأقمشة من التآكل وتضفي رائحة انتعاش تجعل الكي أسهل.', image: '/src/assets/products/laundry/soft-blue.webp' },
            { id: 'laundry-soap', name: 'صابون ملابس عالي التركيز (Laundry Soap)', description: 'منظف سائل متطور للأحمال الكبيرة، يتغلغل في الأنسجة ليزيل الأوساخ مع الحفاظ على الألوان.', image: '/src/assets/products/laundry/laundry-soap.webp' },
            { id: 'alkaline', name: 'صودا سائل للملابس (Alkaline)', description: 'معزز غسيل قلوي يرفع كفاءة التنظيف الصناعي عبر تفتيت الدهون والبروتينات المستعصية في الأقمشة.', image: '/src/assets/products/laundry/alkaline.webp' }
        ]
    },
    {
        id: 'cip',
        title: 'مواد تنظيف وتعقيم صناعي (CIP)',
        // Placeholder
        description: 'كيماويات متخصصة لأنظمة التنظيف المكاني (Clean-In-Place) لضمان تعقيم شامل لخطوط الإنتاج دون تفكيك.',
        products: [
            { id: 'alkaline-cip', name: 'منظف قلوي لأنظمة CIP (ALKALINE CIP)', description: 'منظف غير رغوي فائق القوة، مثالي لإزالة المواد العضوية من داخل المواسير والخزانات في المصانع الغذائية.', image: '/src/assets/products/cip/منظف قلوي لأنظمة CIP (ALKALINE CIP).webp' },
            { id: 'acidic-cip', name: 'منظف رغوي حمضي (ACID FOAM)', description: 'منظف رغوي حمضي عالي الفعالية مخصص لإزالة الترسّبات المعدنية والأملاح والجير من خطوط الإنتاج وأنظمة CIP، يضمن تنظيفاً عميقاً للمعدات الصناعية ويحافظ على كفاءة التشغيل دون الحاجة إلى تفكيك الأجزاء.', image: '/src/assets/products/cip/منظف حمضي ومزيل للترسبات (ACIDIC CIP).webp' },
            { id: 'alka-high-foam', name: 'منظف قلوي رغوي (ALKA HIGH FOAM)', description: 'ينتج رغوة كثيفة تلتصق بالأسطح الرأسية والمعدات الخارجية لتفتيت أصعب الدهون والملوثات.', image: '/src/assets/products/cip/منظف قلوي رغوي (ALKA HIGH FOAM).webp' },
            { id: 'degreaser-chlorine', name: 'معقم رغوي صناعي (DISINFECTANT FOAM)', description: 'تركيبة رغوية فعالة مخصصة لتعقيم الأسطح الصناعية وأنظمة التنظيف المكاني (CIP)، تقضي على البكتيريا والفيروسات وتوفر تعقيماً شاملاً لخطوط الإنتاج ومناطق التصنيع الغذائي.', image: '/src/assets/products/cip/منظف ومعقم كلوري رغوي (DEGREASER CHLORINE).webp' },
            { id: 'degreaser-chlorine-high-foam', name: 'مزيل الدهون الكلوري عالي الرغوة (Degreaser Chlorine)', description: 'يعد Degreaser Chlorine من Solution Select تركيبة متطورة وعالية القوة، صُممت خصيصاً لمواجهة أصعب تحديات التنظيف في بيئات العمل الشاقة. يجمع المنتج بين قوة إزالة الدهون المستعصية وفعالية الكلور في التعقيم، مما يضمن بيئة عمل صحية ومطابقة لأعلى المواصفات القياسية.', image: '/src/assets/products/cip/Degreaser Chlorine - مزيل الدهون الكلوري عالي الرغوة.webp' },
            { id: 'disinfectant-foam', name: 'منظف رغوي حمضي (ACID FOAM)', description: 'منظف رغوي حمضي متخصص لإزالة التكلسات والترسبات المعدنية والصدأ من الأسطح وخطوط الإنتاج ضمن أنظمة التنظيف المكاني (CIP)، ويعيد للأسطح كفاءتها ولمعانها دون التأثير على المعدات.', image: '/src/assets/products/cip/معقم رغوي نهائي (DISINFECTANT FOAM).webp' }

        ]
    }
];
