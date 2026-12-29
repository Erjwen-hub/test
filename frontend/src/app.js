const API_HOST = window.location.hostname === 'localhost' ? 'localhost' : '127.0.0.1';
const API_URL = `http://${API_HOST}:8000`;
const THEME_STORAGE_KEY = 'yemen-technology-theme';
const LANGUAGE_STORAGE_KEY = 'yemen-technology-language';
const BACKGROUND_STORAGE_KEY = 'yemen-technology-background';
const translations = {
    ar: {
        appTitle: 'تقنية اليمن', backToStore: 'العودة إلى المتجر', openMenu: 'فتح القائمة',
        navHome: 'الرئيسية', navProducts: 'المنتجات', navCart: 'السلة', navOrders: 'طلباتي',
        mainNavigation: 'التنقل الرئيسي',
        navHistoryControls: 'التنقل بين الصفحات', navHistoryBack: 'رجوع', navHistoryForward: 'تقدم',
        navLogout: 'خروج', navLogin: 'دخول', navRegister: 'إنشاء حساب', navAdmin: 'الإدارة',
        switchLanguage: 'Switch language to English', themeLight: 'الوضع الفاتح', themeDark: 'الوضع الداكن',
        chooseLanguage: 'اختر اللغة',
        backgroundSettings: 'إعدادات الخلفية', backgroundTheme: 'ثيم الخلفية',
        themeTech: 'أزرق تقني', themeNight: 'داكن ليلي', themeClean: 'رمادي نظيف', themeSky: 'سماوي هادئ',
        heroBadge: 'أفضل التقنيات في مكان واحد', heroTitle: 'تسوق بذكاء.', heroSubtitle: 'اختر ما يناسبك.',
        heroDescription: 'هواتف، حواسيب وملحقات مختارة بعناية وبأفضل تجربة شراء.',
        browseProducts: 'تصفح المنتجات', viewCart: 'عرض السلة', store: 'المتجر',
        discoverProducts: 'اكتشف المنتجات', productsCount: '{count} منتج',
        searchPlaceholder: 'ابحث عن هاتف أو علامة تجارية أو موديل...', searchResults: 'نتائج البحث',
        searching: 'جاري البحث...', searchNone: 'لا توجد منتجات مطابقة.', noResults: 'لا توجد نتائج',
        noCategoryProducts: 'لا توجد منتجات في هذا القسم أو تطابق هذا البحث.',
        noCategory: 'بدون قسم', categoryPhones: 'الهواتف', categoryComputers: 'الحواسيب واللابتوبات',
        categoryHeadphones: 'السماعات', categoryAccessories: 'الملحقات',
        phonesEnglish: 'Phones', computersEnglish: 'Computers & Laptops',
        headphonesEnglish: 'Headphones', inStock: 'متوفر', outOfStock: 'غير متوفر',
        availableQuantity: 'الكمية المتاحة: {count}', unavailable: 'المنتج غير متوفر',
        adminPurchaseBlocked: 'حساب المدير مخصّص لإدارة المتجر فقط ولا يُسمح له بإجراء عمليات الشراء.',
        adminPurchaseBlockedShort: 'غير متاح لحساب المدير',
        adminGoToPanel: 'الانتقال إلى لوحة الإدارة',
        compare: 'مقارنة', compareStart: 'ابدأ المقارنة', compareClear: 'مسح الكل',
        compareRemove: 'إزالة {name}', compareLimit: 'يمكنك مقارنة 3 أجهزة كحد أقصى.',
        compareSameCategory: 'اختر أجهزة من الفئة نفسها للمقارنة.', compareEmpty: 'اختر جهازين أو ثلاثة لبدء المقارنة.',
        compareTitle: 'مقارنة الأجهزة', compareDifferencesOnly: 'عرض الفروقات فقط',
        compareAllRows: 'عرض كل المواصفات', noDifferences: 'جميع المواصفات المتاحة متطابقة.',
        compareImage: 'الصورة', compareCategory: 'الفئة', comparePrice: 'السعر',
        compareScreen: 'الشاشة', compareProcessor: 'المعالج', compareRam: 'الرام',
        compareBattery: 'البطارية', compareCamera: 'الكاميرا', compareCount: '{count} / 3',
        viewProduct: 'عرض {name}',
        addProductToCart: 'إضافة {name} إلى السلة', currency: 'ر.ي', previous: 'السابق', next: 'التالي',
        pageOf: 'صفحة {page} من {total}', product: 'منتج', backToProducts: 'عودة إلى المنتجات',
        missingDescription: 'لا يوجد وصف تفصيلي لهذا المنتج.', decrease: 'تقليل الكمية',
        increase: 'زيادة الكمية', quantity: 'الكمية', addToCart: 'أضف إلى السلة',
        outOfStockNow: 'غير متوفر حاليًا', addSuccess: 'تمت إضافة المنتج إلى السلة',
        emailPreviewTitle: 'معاينة تأكيد الإيميل',
        emailPreview: 'تم تأكيد الطلب. الإيميل في وضع المعاينة وسيظهر في سجل Laravel حتى تفعيل SMTP.',
        emailSent: 'تم تجهيز وإرسال تأكيد الطلب بالبريد.',
        addFailure: 'تعذر إضافة المنتج', removeSuccess: 'تم حذف المنتج',
        serverError: 'تعذر الاتصال بالخادم. تأكد من تشغيل خادم Laravel على المنفذ 8000.',
        storeLoadError: 'تعذر تحميل المتجر', retry: 'إعادة المحاولة', errorOccurred: 'حدث خطأ أثناء تنفيذ الطلب',
        startAccount: 'ابدأ حسابًا جديدًا', welcomeBack: 'مرحبًا بعودتك', loginTitle: 'تسجيل الدخول',
        name: 'الاسم', email: 'البريد الإلكتروني', password: 'كلمة المرور', createAccount: 'إنشاء الحساب',
        hasAccount: 'لديك حساب؟', noAccount: 'ليس لديك حساب؟', processing: 'جاري التنفيذ...',
        enterName: 'يرجى إدخال الاسم.', enterEmail: 'يرجى إدخال البريد الإلكتروني.',
        invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.', enterPassword: 'يرجى إدخال كلمة المرور.',
        passwordMin: 'يجب أن تكون كلمة المرور 8 أحرف على الأقل.', loginSuccess: 'تم تسجيل الدخول',
        registerSuccess: 'تم إنشاء الحساب بنجاح', logoutSuccess: 'تم تسجيل الخروج',
        request: 'طلبك', shoppingCart: 'سلة التسوق', cartEmpty: 'السلة فارغة',
        addProductsToStart: 'أضف منتجات لتبدأ رحلة التسوق.', orderSummary: 'ملخص الطلب',
        subtotal: 'المجموع الفرعي', total: 'الإجمالي', checkout: 'متابعة إلى الدفع',
        couponCode: 'كود الخصم', applyCoupon: 'تطبيق', discount: 'الخصم', tax: 'الضريبة',
        couponApplied: 'تم تطبيق الكوبون', couponInvalid: 'كود الخصم غير صالح',
        taxRateSetting: 'نسبة الضريبة', couponsAdmin: 'الكوبونات', couponType: 'نوع الخصم',
        couponValue: 'قيمة الخصم', couponCreate: 'إضافة كوبون', couponPercent: 'نسبة مئوية',
        couponFixed: 'قيمة ثابتة',
        activeStatus: 'مفعّل', inactiveStatus: 'معطّل', deleteCoupon: 'حذف',
        toggleCoupon: 'تفعيل/تعطيل', couponDeleted: 'تم حذف الكوبون',
        loginToCheckout: 'سجل الدخول لإتمام الطلب', browse: 'تصفح المنتجات', remove: 'حذف المنتج',
        cartUpdate: 'جاري تحديث السلة...', cartLoadError: 'تعذر تحميل السلة',
        account: 'حسابك', myOrders: 'طلباتي', orderNumber: 'طلب رقم #{id}', status: 'الحالة',
        orderDetails: 'عرض التفاصيل', noOrders: 'لا توجد طلبات بعد',
        orderEmptyText: 'اطلب منتجاتك الأولى وستظهر هنا.', orderLoading: 'جاري تحميل طلباتك...',
        orderDetailsLoading: 'جاري تحميل تفاصيل الطلب...', orderDetailsTitle: 'تفاصيل الطلب',
        items: 'العناصر', deliveryPayment: 'التوصيل والدفع', recipient: 'المستلم', address: 'العنوان',
        street: 'الشارع', phone: 'الهاتف', payment: 'الدفع', orderSuccess: 'تم إنشاء طلبك بنجاح',
        backToOrders: 'عودة إلى الطلبات', orderTotal: 'الإجمالي:', pending: 'قيد المراجعة',
        processingStatus: 'قيد التجهيز', shipped: 'تم الشحن', completed: 'مكتمل', cancelled: 'ملغي',
        cash: 'الدفع عند الاستلام', bankTransfer: 'تحويل بنكي',
        bankName: 'اسم البنك', accountHolder: 'اسم صاحب الحساب', ibanNumber: 'رقم الآيبان',
        copyIban: 'نسخ الرقم', ibanCopied: 'تم نسخ رقم الآيبان',
        bankTransferReference: 'رقم المرجع أو رقم العملية', bankReceipt: 'إرفاق إيصال التحويل',
        bankReferenceRequired: 'يرجى إدخال رقم المرجع للتحويل البنكي.',
        enterBankReference: 'أدخل رقم المرجع كما يظهر في إيصال البنك',
        bankTransferHint: 'أرسل المبلغ إلى البيانات أدناه، ثم أدخل رقم المرجع أو أرفق الإيصال.',
        deliveryStep: 'بيانات التوصيل', confirmationStep: 'تأكيد الطلب', finalStep: 'خطوة أخيرة',
        deliveryTitle: 'بيانات التوصيل والدفع', recipientName: 'اسم المستلم', city: 'المدينة',
        district: 'المديرية', addressLine: 'العنوان التفصيلي', paymentMethod: 'طريقة الدفع',
        backToCart: 'العودة للسلة', confirmOrder: 'تأكيد الطلب', confirmOrderLoading: 'جاري تأكيد الطلب...',
        enterRecipient: 'يرجى إدخال اسم المستلم.', enterPhone: 'يرجى إدخال رقم الهاتف.',
        enterCity: 'يرجى إدخال المدينة.', enterAddress: 'يرجى إدخال العنوان التفصيلي.',
        adminTitle: 'لوحة الإدارة', adminOverview: 'نظرة عامة', adminUsers: 'المستخدمون',
        adminRoles: 'الأدوار والصلاحيات', adminProducts: 'المنتجات والمخزون', adminOrders: 'الطلبات',
        adminUsersCount: 'المستخدمون', adminProductsCount: 'المنتجات', activeProducts: 'منتجات نشطة',
        adminOrdersCount: 'الطلبات', pendingOrders: 'طلبات قيد المراجعة', save: 'حفظ',
        edit: 'تعديل', activate: 'تفعيل', deactivate: 'إيقاف', primaryAdmin: 'المدير الرئيسي',
        role: 'الدور', permissions: 'الصلاحيات', assignRole: 'حفظ الدور', savePermissions: 'حفظ الصلاحيات',
        newProduct: 'إضافة منتج', editProduct: 'تعديل المنتج', category: 'القسم', brand: 'العلامة التجارية',
        productName: 'اسم المنتج', description: 'الوصف', imagePath: 'مسار الصورة',
        sellingPrice: 'سعر البيع', purchasePrice: 'سعر الشراء', stockQuantity: 'الكمية المتوفرة',
        active: 'نشط', saveProduct: 'حفظ المنتج', cancelEdit: 'إلغاء التعديل', customer: 'العميل',
        orderStatus: 'حالة الطلب', saveStatus: 'حفظ الحالة', noUsers: 'لا يوجد مستخدمون.',
        noAdminProducts: 'لا توجد منتجات.', noAdminOrders: 'لا توجد طلبات.',
        adminLoadError: 'تعذر تحميل لوحة الإدارة.', orderLoadError: 'تعذر تحميل الطلبات.',
        permissionAdminAccess: 'الوصول إلى لوحة الإدارة', permissionManageUsers: 'إدارة المستخدمين والأدوار',
        permissionManageProducts: 'إدارة المنتجات والمخزون', permissionManageOrders: 'إدارة الطلبات',
        saveSuccess: 'تم الحفظ بنجاح',
        saveError: 'تعذر حفظ التغييرات.', adminForbidden: 'لا تملك صلاحية الوصول إلى لوحة الإدارة.',
        roleAdmin: 'مدير', roleEditor: 'محرر', roleCustomer: 'عميل',
        roleAdminDescription: 'صلاحيات كاملة لإدارة المتجر',
        roleEditorDescription: 'إدارة المنتجات والمخزون',
        roleCustomerDescription: 'حساب تسوق للعميل',
        adminOverviewDesc: 'اختر أي قسم أدناه لإدارة المتجر. يوضّح كل قسم وظيفته والصلاحيات المرتبطة به.',
        adminSectionsTitle: 'أقسام لوحة الإدارة',
        openSection: 'فتح القسم',
        adminProductsDesc: 'إضافة وتعديل المنتجات، الأسعار، الصور، الكميات المتوفرة، وتفعيل أو إيقاف ظهور المنتجات في المتجر.',
        adminOrdersDesc: 'مراجعة طلبات العملاء وتفاصيل التوصيل والدفع ومرجع التحويل البنكي، وتحديث حالة كل طلب.',
        adminCouponsDesc: 'إنشاء أكواد الخصم (نسبة مئوية أو مبلغ ثابت)، تفعيلها أو تعطيلها، وحذف الكوبونات غير المطلوبة.',
        adminSettings: 'الضريبة وبيانات البنك',
        adminSettingsDesc: 'ضبط نسبة الضريبة المطبقة على الطلبات وتحديث بيانات الحساب البنكي للتحويل (اسم البنك، صاحب الحساب، الآيبان).',
        adminUsersDesc: 'إدارة حسابات العملاء والمشرفين وتعيين الأدوار (مدير، محرر، عميل) مع حماية حساب المدير الرئيسي.',
        adminRolesDesc: 'التحكم في الصلاحيات الممنوحة لكل دور (الوصول للوحة، إدارة المنتجات، الطلبات، المستخدمين).',
        adminActivity: 'سجل النشاط',
        adminActivityDesc: 'متابعة جميع الإجراءات الإدارية داخل اللوحة: من قام بالإجراء، ماذا فعل، ومتى تم تنفيذه.',
        adminRecentActivity: 'آخر الأنشطة الإدارية',
        viewAllActivity: 'عرض السجل الكامل',
        activityFilterPlaceholder: 'ابحث باسم المشرف أو نوع العملية أو الوصف...',
        refresh: 'تحديث',
        activityWho: 'من (المشرف)',
        activityWhat: 'ماذا (الإجراء والتفاصيل)',
        activityWhen: 'متى (التاريخ والوقت)',
        activityIp: 'عنوان IP',
        activityEmpty: 'لا توجد أنشطة مسجلة بعد.',
        activityNoMatches: 'لا توجد سجلات مطابقة للبحث.',
        activitySystem: 'النظام / مستخدم محذوف',
        activityActionProductCreated: 'إضافة منتج',
        activityActionProductUpdated: 'تحديث منتج',
        activityActionOrderStatus: 'تحديث حالة طلب',
        activityActionCouponCreated: 'إضافة كوبون',
        activityActionCouponUpdated: 'تحديث كوبون',
        activityActionCouponDeleted: 'حذف كوبون',
        activityActionPricingUpdated: 'تحديث الضريبة والبنك',
        activityActionUserRole: 'تغيير دور مستخدم',
        activityActionRolePermissions: 'تحديث صلاحيات دور',
        taxAndBankSettings: 'إعدادات الضريبة وبيانات البنك',
        taxRateSectionHint: 'تُحسب الضريبة تلقائيًا على المبلغ بعد تطبيق الخصم في السلة وعند إتمام الطلب.',
        bankDetailsSection: 'بيانات التحويل البنكي',
        bankDetailsSectionHint: 'تظهر هذه البيانات للعملاء عند اختيار الدفع عن طريق التحويل البنكي.',
        bankIbanHint: 'اكتب رقم الآيبان كما يظهر للعملاء.',
        saveSettings: 'حفظ الإعدادات',
        couponsListTitle: 'الكوبونات الحالية',
        noCoupons: 'لا توجد كوبونات مضافة حاليًا.',
        couponCodeHeader: 'الكود',
        couponDiscountHeader: 'قيمة الخصم',
        couponStatusHeader: 'الحالة',
        couponActionsHeader: 'الإجراءات',
        activateCoupon: 'تفعيل',
        deactivateCoupon: 'تعطيل',
        orderCustomer: 'العميل',
        orderPayment: 'الدفع',
        orderAddress: 'التوصيل',
        orderReference: 'مرجع التحويل',
        currentStatus: 'الحالة الحالية',
        assistantTitle: 'مساعد تقنية اليمن الذكي',
        assistantSubtitle: 'ترشيح أجهزة حسب الاستخدام والميزانية',
        assistantOpen: 'فتح المساعد الذكي',
        assistantClose: 'إغلاق المساعد',
        assistantClear: 'محادثة جديدة',
        assistantModeDemo: 'وضع ذكي تجريبي',
        assistantModeLive: 'متصل بـ AI API',
        assistantPlaceholder: 'اسأل عن هاتف، لابتوب، سماعة، أو الميزانية...',
        assistantSend: 'إرسال',
        assistantThinking: 'جاري التفكير واختيار الأنسب...',
        assistantWelcome: 'أهلاً بك! أنا مساعد تقنية اليمن الذكي.\nاسألني عن أي استفسار أو أخبرني باستخدامك وميزانيتك لأرشّح لك أنسب جهاز من منتجات المتجر الـ 12.',
        assistantQuickPhone: 'هاتف للتصوير بميزانية 800 ألف',
        assistantQuickLaptop: 'أفضل لابتوب للدراسة والعمل',
        assistantQuickHeadphones: 'سماعة بعزل ضوضاء للسفر',
        assistantQuickBudget: 'أرخص الأجهزة المتوفرة',
        assistantQuickPayment: 'طرق الدفع والضريبة والكوبونات',
        assistantViewProduct: 'عرض المنتج',
        assistantAddCart: 'أضف للسلة',
        assistantOutOfStock: 'غير متوفر',
        assistantError: 'تعذر معالجة الرسالة الآن، حاول مرة أخرى.',
        assistantApiHint: 'يعمل الآن ببيانات المتجر الفعلية، ويمكن ربطه بمفتاح AI_API_KEY في backend/.env لاحقاً.',
    },
    en: {
        appTitle: 'Yemen Technology', backToStore: 'Back to store', openMenu: 'Open menu',
        navHome: 'Home', navProducts: 'Products', navCart: 'Cart', navOrders: 'My orders',
        mainNavigation: 'Main navigation',
        navHistoryControls: 'Navigate between pages', navHistoryBack: 'Back', navHistoryForward: 'Forward',
        navLogout: 'Log out', navLogin: 'Sign in', navRegister: 'Create account', navAdmin: 'Admin',
        switchLanguage: 'تغيير اللغة إلى العربية', themeLight: 'Light mode', themeDark: 'Dark mode',
        chooseLanguage: 'Choose language',
        backgroundSettings: 'Background settings', backgroundTheme: 'Background theme',
        themeTech: 'Technical blue', themeNight: 'Night dark', themeClean: 'Clean gray', themeSky: 'Calm sky',
        heroBadge: 'Great technology in one place', heroTitle: 'Shop smarter.', heroSubtitle: 'Find what fits you.',
        heroDescription: 'Carefully selected phones, computers, and accessories for a better shopping experience.',
        browseProducts: 'Browse products', viewCart: 'View cart', store: 'Store',
        discoverProducts: 'Explore products', productsCount: '{count} products',
        searchPlaceholder: 'Search by phone, brand, or model...', searchResults: 'Search results',
        searching: 'Searching...', searchNone: 'No matching products found.', noResults: 'No results',
        noCategoryProducts: 'No products in this category match your search.',
        noCategory: 'Uncategorized', categoryPhones: 'Phones', categoryComputers: 'Computers & Laptops',
        categoryHeadphones: 'Headphones', categoryAccessories: 'Accessories',
        phonesEnglish: 'Phones', computersEnglish: 'Computers & Laptops',
        headphonesEnglish: 'Headphones', inStock: 'In Stock', outOfStock: 'Out of Stock',
        availableQuantity: 'Available quantity: {count}', unavailable: 'Out of stock',
        adminPurchaseBlocked: 'Administrator accounts are for store management only and cannot make purchases.',
        adminPurchaseBlockedShort: 'Unavailable for admin',
        adminGoToPanel: 'Go to admin dashboard',
        compare: 'Compare', compareStart: 'Start comparison', compareClear: 'Clear all',
        compareRemove: 'Remove {name}', compareLimit: 'You can compare up to 3 devices.',
        compareSameCategory: 'Choose devices from the same category.', compareEmpty: 'Select two or three devices to start.',
        compareTitle: 'Device comparison', compareDifferencesOnly: 'Differences only',
        compareAllRows: 'Show all specifications', noDifferences: 'All available specifications are identical.',
        compareImage: 'Image', compareCategory: 'Category', comparePrice: 'Price',
        compareScreen: 'Screen', compareProcessor: 'Processor', compareRam: 'RAM',
        compareBattery: 'Battery', compareCamera: 'Camera', compareCount: '{count} / 3',
        viewProduct: 'View {name}',
        addProductToCart: 'Add {name} to cart', currency: 'YER', previous: 'Previous', next: 'Next',
        pageOf: 'Page {page} of {total}', product: 'product', backToProducts: 'Back to products',
        missingDescription: 'No detailed description is available.', decrease: 'Decrease quantity',
        increase: 'Increase quantity', quantity: 'Quantity', addToCart: 'Add to cart',
        outOfStockNow: 'Currently unavailable', addSuccess: 'Product added to cart',
        emailPreviewTitle: 'Email confirmation preview',
        emailPreview: 'The order is confirmed. Email is in preview mode and appears in the Laravel log until SMTP is configured.',
        emailSent: 'Order confirmation email was sent.',
        addFailure: 'Could not add product', removeSuccess: 'Product removed',
        serverError: 'Could not connect. Make sure the Laravel server is running on port 8000.',
        storeLoadError: 'Could not load the store', retry: 'Retry', errorOccurred: 'An error occurred while processing the request',
        startAccount: 'Create a new account', welcomeBack: 'Welcome back', loginTitle: 'Sign in',
        name: 'Name', email: 'Email', password: 'Password', createAccount: 'Create account',
        hasAccount: 'Already have an account?', noAccount: 'New here?', processing: 'Processing...',
        enterName: 'Please enter your name.', enterEmail: 'Please enter your email.',
        invalidEmail: 'Please enter a valid email address.', enterPassword: 'Please enter your password.',
        passwordMin: 'Password must be at least 8 characters.', loginSuccess: 'Signed in successfully',
        registerSuccess: 'Account created successfully', logoutSuccess: 'Signed out',
        request: 'Your order', shoppingCart: 'Shopping cart', cartEmpty: 'Your cart is empty',
        addProductsToStart: 'Add products to get started.', orderSummary: 'Order summary',
        subtotal: 'Subtotal', total: 'Total', checkout: 'Proceed to checkout',
        couponCode: 'Coupon code', applyCoupon: 'Apply', discount: 'Discount', tax: 'Tax',
        couponApplied: 'Coupon applied', couponInvalid: 'Invalid coupon code',
        taxRateSetting: 'Tax rate', couponsAdmin: 'Coupons', couponType: 'Discount type',
        couponValue: 'Discount value', couponCreate: 'Add coupon', couponPercent: 'Percentage',
        couponFixed: 'Fixed amount',
        activeStatus: 'Active', inactiveStatus: 'Inactive', deleteCoupon: 'Delete',
        toggleCoupon: 'Activate/deactivate', couponDeleted: 'Coupon deleted',
        loginToCheckout: 'Sign in to place your order', browse: 'Browse products', remove: 'Remove product',
        cartUpdate: 'Updating cart...', cartLoadError: 'Could not load the cart',
        account: 'Account', myOrders: 'My orders', orderNumber: 'Order #{id}', status: 'Status',
        orderDetails: 'View details', noOrders: 'No orders yet',
        orderEmptyText: 'Place your first order and it will appear here.', orderLoading: 'Loading your orders...',
        orderDetailsLoading: 'Loading order details...', orderDetailsTitle: 'Order details',
        items: 'Items', deliveryPayment: 'Delivery & payment', recipient: 'Recipient', address: 'Address',
        street: 'Street', phone: 'Phone', payment: 'Payment', orderSuccess: 'Your order has been placed',
        backToOrders: 'Back to orders', orderTotal: 'Total:', pending: 'Pending',
        processingStatus: 'Processing', shipped: 'Shipped', completed: 'Completed', cancelled: 'Cancelled',
        cash: 'Cash on delivery', bankTransfer: 'Bank transfer',
        bankName: 'Bank name', accountHolder: 'Account holder', ibanNumber: 'IBAN',
        copyIban: 'Copy number', ibanCopied: 'IBAN copied',
        bankTransferReference: 'Reference or transaction number', bankReceipt: 'Attach transfer receipt',
        bankReferenceRequired: 'Please enter the bank transfer reference.',
        enterBankReference: 'Enter the reference shown on the bank receipt',
        bankTransferHint: 'Transfer the amount using the details below, then enter the reference or attach the receipt.',
        deliveryStep: 'Delivery details', confirmationStep: 'Confirm order', finalStep: 'Almost done',
        deliveryTitle: 'Delivery and payment details', recipientName: 'Recipient name', city: 'City',
        district: 'District', addressLine: 'Street address', paymentMethod: 'Payment method',
        backToCart: 'Back to cart', confirmOrder: 'Place order', confirmOrderLoading: 'Placing order...',
        enterRecipient: 'Please enter the recipient name.', enterPhone: 'Please enter a phone number.',
        enterCity: 'Please enter a city.', enterAddress: 'Please enter the street address.',
        adminTitle: 'Admin dashboard', adminOverview: 'Overview', adminUsers: 'Users',
        adminRoles: 'Roles & permissions', adminProducts: 'Products & inventory', adminOrders: 'Orders',
        adminUsersCount: 'Users', adminProductsCount: 'Products', activeProducts: 'Active products',
        adminOrdersCount: 'Orders', pendingOrders: 'Pending orders', save: 'Save',
        edit: 'Edit', activate: 'Activate', deactivate: 'Deactivate', primaryAdmin: 'Primary admin',
        role: 'Role', permissions: 'Permissions', assignRole: 'Save role', savePermissions: 'Save permissions',
        newProduct: 'Add product', editProduct: 'Edit product', category: 'Category', brand: 'Brand',
        productName: 'Product name', description: 'Description', imagePath: 'Image path',
        sellingPrice: 'Selling price', purchasePrice: 'Cost price', stockQuantity: 'Stock quantity',
        active: 'Active', saveProduct: 'Save product', cancelEdit: 'Cancel edit', customer: 'Customer',
        orderStatus: 'Order status', saveStatus: 'Save status', noUsers: 'No users found.',
        noAdminProducts: 'No products found.', noAdminOrders: 'No orders found.',
        adminLoadError: 'Could not load the admin dashboard.', orderLoadError: 'Could not load orders.',
        permissionAdminAccess: 'Access admin dashboard', permissionManageUsers: 'Manage users and roles',
        permissionManageProducts: 'Manage products and inventory', permissionManageOrders: 'Manage orders',
        saveSuccess: 'Saved successfully',
        saveError: 'Could not save changes.', adminForbidden: 'You do not have permission to access administration.',
        roleAdmin: 'Administrator', roleEditor: 'Editor', roleCustomer: 'Customer',
        roleAdminDescription: 'Full access to store administration',
        roleEditorDescription: 'Can manage products and inventory',
        roleCustomerDescription: 'Store customer account',
        adminOverviewDesc: 'Choose any section below to manage the store. Each card explains what the section does.',
        adminSectionsTitle: 'Admin panel sections',
        openSection: 'Open section',
        adminProductsDesc: 'Add and edit products, prices, images, stock quantities, and activate or hide items in the store.',
        adminOrdersDesc: 'Review customer orders, delivery and payment details, bank transfer references, and update order status.',
        adminCouponsDesc: 'Create discount coupons (percentage or fixed amount), activate or disable them, and delete unused codes.',
        adminSettings: 'Tax & bank details',
        adminSettingsDesc: 'Configure the store tax rate and update bank transfer account details (bank name, holder name, IBAN).',
        adminUsersDesc: 'Manage customer and moderator accounts and assign roles (Admin, Editor, Customer) while protecting the primary admin.',
        adminRolesDesc: 'Configure which permissions belong to each role (dashboard access, products, orders, users).',
        adminActivity: 'Activity Log',
        adminActivityDesc: 'Track every administrative action inside the panel: who performed it, what was changed, and when it happened.',
        adminRecentActivity: 'Recent activity',
        viewAllActivity: 'View full log',
        activityFilterPlaceholder: 'Filter by admin name, action, or description...',
        refresh: 'Refresh',
        activityWho: 'Who (Actor)',
        activityWhat: 'What (Action & details)',
        activityWhen: 'When (Date & time)',
        activityIp: 'IP address',
        activityEmpty: 'No administrative activity recorded yet.',
        activityNoMatches: 'No activity entries match your filter.',
        activitySystem: 'System / deleted user',
        activityActionProductCreated: 'Product created',
        activityActionProductUpdated: 'Product updated',
        activityActionOrderStatus: 'Order status updated',
        activityActionCouponCreated: 'Coupon created',
        activityActionCouponUpdated: 'Coupon updated',
        activityActionCouponDeleted: 'Coupon deleted',
        activityActionPricingUpdated: 'Tax & bank updated',
        activityActionUserRole: 'User role changed',
        activityActionRolePermissions: 'Role permissions updated',
        taxAndBankSettings: 'Tax & bank transfer settings',
        taxRateSectionHint: 'Tax is calculated automatically on the subtotal after any coupon discount.',
        bankDetailsSection: 'Bank transfer details',
        bankDetailsSectionHint: 'These details are shown to customers who choose bank transfer at checkout.',
        bankIbanHint: 'Enter the IBAN as it should appear to customers.',
        saveSettings: 'Save settings',
        couponsListTitle: 'Existing coupons',
        noCoupons: 'No coupons have been created yet.',
        couponCodeHeader: 'Code',
        couponDiscountHeader: 'Discount',
        couponStatusHeader: 'Status',
        couponActionsHeader: 'Actions',
        activateCoupon: 'Activate',
        deactivateCoupon: 'Deactivate',
        orderCustomer: 'Customer',
        orderPayment: 'Payment',
        orderAddress: 'Delivery',
        orderReference: 'Transfer reference',
        currentStatus: 'Current status',
        assistantTitle: 'Yemen Technology AI',
        assistantSubtitle: 'Device picks by usage & budget',
        assistantOpen: 'Open AI assistant',
        assistantClose: 'Close assistant',
        assistantClear: 'New chat',
        assistantModeDemo: 'Smart demo mode',
        assistantModeLive: 'Live AI API',
        assistantPlaceholder: 'Ask about phones, laptops, headphones, or budget...',
        assistantSend: 'Send',
        assistantThinking: 'Thinking and finding best matches...',
        assistantWelcome: 'Welcome! I am the Yemen Technology smart assistant.\nAsk any question or tell me your usage and budget to get tailored picks from our 12 store devices.',
        assistantQuickPhone: 'Phone for photography under 800k',
        assistantQuickLaptop: 'Best laptop for study and work',
        assistantQuickHeadphones: 'Noise-cancelling headphones for travel',
        assistantQuickBudget: 'Most affordable in-stock devices',
        assistantQuickPayment: 'Payment methods, tax, and coupons',
        assistantViewProduct: 'View product',
        assistantAddCart: 'Add to cart',
        assistantOutOfStock: 'Out of stock',
        assistantError: 'Could not process your message right now. Please try again.',
        assistantApiHint: 'Running on live store product data. Connect AI_API_KEY in backend/.env anytime.',
    },
};
let currentUser = null;
let currentSearch = '';
let currentPage = 1;
let currentCategoryId = null;
let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'ar';
let currentTheme = localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
let searchDebounceTimer = null;
let searchRequestId = 0;
let currentView = 'products';
let currentProductId = null;
let currentOrderId = null;
let currentAuthMode = 'login';
let currentAdminSection = 'overview';
const internalHistory = [];
let internalHistoryIndex = -1;
let isNavigatingHistory = false;
const MAX_INTERNAL_HISTORY = 50;
let adminProducts = [];
let adminCategories = [];
let adminBrands = [];
let adminCoupons = [];
let adminActivityLogs = [];
let adminActivityQuery = '';
let assistantOpen = false;
let assistantMode = 'demo';
let assistantBusy = false;
let assistantMessages = [];
let assistantCatalogCache = null;
const COMPARISON_STORAGE_KEY = 'yemen-technology-compare';
let comparisonIds = loadComparisonIds();
const comparisonProducts = new Map();
let differencesOnly = false;
let latestEmailStatus = null;
const BACKGROUND_THEMES = {
    tech: { top: 'rgba(37,99,235,.78)', bottom: 'rgba(10,18,35,.88)', color: '#2563EB' },
    night: { top: 'rgba(15,23,42,.86)', bottom: 'rgba(8,13,25,.92)', color: '#2563EB' },
    clean: { top: 'rgba(71,85,105,.72)', bottom: 'rgba(15,23,42,.82)', color: '#2563EB' },
    sky: { top: 'rgba(56,189,248,.66)', bottom: 'rgba(10,18,35,.84)', color: '#2563EB' },
};

let backgroundTheme = loadBackgroundTheme();

function loadBackgroundTheme() {
    const saved = localStorage.getItem(BACKGROUND_STORAGE_KEY);
    return BACKGROUND_THEMES[saved] ? saved : 'tech';
}

function applyBackgroundSettings(save = false) {
    const theme = BACKGROUND_THEMES[backgroundTheme];
    const root = document.documentElement;
    root.style.setProperty('--store-overlay-a', theme.top);
    root.style.setProperty('--store-overlay-b', theme.bottom);
    root.style.setProperty('--store-theme-color', theme.color);
    root.style.setProperty('--primary', '#2563EB');
    root.style.setProperty('--primary-dark', '#1D4ED8');
    root.style.setProperty('--accent', '#38BDF8');
    root.style.setProperty('--surface-tint', '#EAF3FF');
    renderBackgroundThemeList();
    if (save) localStorage.setItem(BACKGROUND_STORAGE_KEY, backgroundTheme);
}

function updateBackgroundSettingsLabels() {
    const title = document.querySelector('#background-settings-title');
    const panelToggle = document.querySelector('#background-settings-toggle');
    if (title) title.textContent = t('backgroundSettings');
    if (panelToggle) panelToggle.setAttribute('aria-label', t('backgroundSettings'));
    renderBackgroundThemeList();
}

function renderBackgroundThemeList() {
    const list = document.querySelector('#background-theme-list');
    if (!list) return;
    const themes = [
        { id: 'tech', label: t('themeTech'), swatch: 'linear-gradient(135deg,#2563EB,#38BDF8)' },
        { id: 'night', label: t('themeNight'), swatch: 'linear-gradient(135deg,#0F172A,#1E293B)' },
        { id: 'clean', label: t('themeClean'), swatch: 'linear-gradient(135deg,#64748B,#CBD5E1)' },
        { id: 'sky', label: t('themeSky'), swatch: 'linear-gradient(135deg,#38BDF8,#BAE6FD)' },
    ];
    list.innerHTML = themes.map(theme => `
        <button type="button" class="background-theme-option ${backgroundTheme === theme.id ? 'selected' : ''}"
            data-background-theme="${theme.id}">
            <span class="background-theme-swatch" style="background:${theme.swatch}"></span>
            <strong>${escapeHtml(theme.label)}</strong>
        </button>
    `).join('');
    list.querySelectorAll('[data-background-theme]').forEach(button => {
        button.addEventListener('click', () => {
            backgroundTheme = button.dataset.backgroundTheme;
            applyBackgroundSettings(true);
        });
    });
}

document.documentElement.dataset.theme = currentTheme;
document.documentElement.lang = currentLanguage;
document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';

function t(key, values = {}) {
    let text = translations[currentLanguage][key] ?? translations.en[key] ?? key;
    for (const [name, value] of Object.entries(values)) {
        text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
}

function translateCategory(name) {
    const categories = {
        الهواتف: 'categoryPhones',
        'الحواسيب واللابتوبات': 'categoryComputers',
        السماعات: 'categoryHeadphones',
        ملحقات: 'categoryAccessories',
        الملحقات: 'categoryAccessories',
    };
    return categories[name] ? t(categories[name]) : (name || t('noCategory'));
}

function translateRole(name) {
    const roles = { admin: 'roleAdmin', editor: 'roleEditor', customer: 'roleCustomer' };
    return roles[name] ? t(roles[name]) : (name || '');
}

function translateRoleDescription(name, description) {
    const descriptions = {
        admin: 'roleAdminDescription',
        editor: 'roleEditorDescription',
        customer: 'roleCustomerDescription',
    };
    return descriptions[name] ? t(descriptions[name]) : (description || '');
}

function getCookie(name) {
    const match = document.cookie.split('; ').find(row => row.startsWith(name + '='));
    return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

async function api(path, options = {}) {
    const method = (options.method || 'GET').toUpperCase();
    try {
        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
            await fetch(API_URL + '/sanctum/csrf-cookie', { credentials: 'include' });
        }

        const headers = { Accept: 'application/json', ...(options.headers || {}) };
        if (options.body && !(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';

        const xsrfToken = getCookie('XSRF-TOKEN');
        if (xsrfToken) headers['X-XSRF-TOKEN'] = xsrfToken;

        const response = await fetch(API_URL + '/api' + path, {
            ...options,
            headers,
            credentials: 'include',
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(data.message || t('errorOccurred'));
            error.status = response.status;
            error.errors = data.errors || null;
            throw error;
        }
        return data;
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error(t('serverError'));
        }
        throw error;
    }
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;',
    })[character]);
}

function formatPrice(value) {
    return Number(value).toLocaleString(currentLanguage === 'ar' ? 'ar-YE' : 'en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

function renderStockStatus(product, className = 'stock-label') {
    const quantity = Math.max(0, Number(product.quantity) || 0);
    const inStock = quantity > 0;
    return `
        <div class="${className} ${inStock ? 'in-stock' : 'out-of-stock'}">
            <strong class="stock-status">${t(inStock ? 'inStock' : 'outOfStock')}</strong>
            <span class="stock-quantity">${t('availableQuantity', { count: quantity })}</span>
        </div>
    `;
}

function hideSearchResults() {
    window.clearTimeout(searchDebounceTimer);
    searchRequestId += 1;
    const panel = document.querySelector('#search-results');
    const input = document.querySelector('#product-search');
    if (panel) panel.classList.add('hidden');
    if (input) input.setAttribute('aria-expanded', 'false');
}

function getProductImageType(product) {
    const name = `${product?.name || ''} ${product?.category?.name || ''}`.toLowerCase();
    if (name.includes('سماع') || name.includes('ملحق') || name.includes('headphone')) {
        return 'headphones';
    }
    if (
        name.includes('حاسوب')
        || name.includes('حواسيب')
        || name.includes('لابتوب')
        || name.includes('كمبيوتر')
        || name.includes('laptop')
        || name.includes('macbook')
        || name.includes('thinkbook')
        || name.includes('xps')
    ) {
        return 'laptop';
    }
    if (
        name.includes('هاتف')
        || name.includes('الهواتف')
        || name.includes('جوال')
        || name.includes('phone')
        || name.includes('galaxy')
    ) {
        return 'smartphone';
    }
    return 'smartphone';
}

function getProductImage(product) {
    const normalImages = {
        'Samsung Galaxy S26 Ultra': '/public/images/products/phones/Samsung Galaxy S26 Ultra.jpg',
        'Samsung Galaxy S26+': '/public/images/products/phones/Samsung Galaxy S26+.jpg',
        'Samsung Galaxy A57': '/public/images/products/phones/Samsung Galaxy A57.jpg',
        'iPhone 18 Pro Max': '/public/images/products/phones/iPhone 18 Pro Max.jpg',
        'iPhone 18 Pro': '/public/images/products/phones/iPhone 18 Pro.jpg',
        'iPhone 17': '/public/images/products/phones/iPhone 17.jpg',
        'Apple MacBook Air 13-Inch (M5)': '/public/images/products/laptops/Apple MacBook Air 13-inch (M5).jpg',
        'Dell XPS 13': '/public/images/products/laptops/Dell XPS 13.jpg',
        'Lenovo ThinkBook 14x': '/public/images/products/laptops/Lenovo ThinkBook 14x.jpg',
        'Sony WH-1000XM6': '/public/images/products/headphones/Sony WH-1000XM6.jpg',
        'Bose QuietComfort Ultra Headphones (2nd Gen)': '/public/images/products/headphones/Bose QuietComfort Ultra Headphones (2nd Gen).jpg',
        'Apple AirPods Max 2': '/public/images/products/headphones/Apple AirPods Max 2.jpg',
    };
    if (normalImages[product?.name]) return normalImages[product.name];
    return product?.image_path || `/images/${getProductImageType(product)}.jpg`;
}

function getProductFallbackImage(product) {
    return product?.image_path || `/images/${getProductImageType(product)}.svg`;
}

function loadComparisonIds() {
    try {
        const value = JSON.parse(localStorage.getItem(COMPARISON_STORAGE_KEY) || '[]');
        return Array.isArray(value)
            ? value.map(id => Number(id)).filter(id => Number.isInteger(id) && id > 0).slice(0, 3)
            : [];
    } catch (_) {
        return [];
    }
}

function saveComparisonIds() {
    localStorage.setItem(COMPARISON_STORAGE_KEY, JSON.stringify(comparisonIds));
}

function getComparisonSpecs(product) {
    const name = product?.name || '';
    const category = translateCategory(product?.category?.name);
    const specs = {
        'Samsung Galaxy S26 Ultra': ['6.9-inch AMOLED 120Hz', 'Snapdragon 8 Elite', '12 GB', '5,000 mAh', '200 MP + 50 MP + 10 MP'],
        'Samsung Galaxy S26+': ['6.7-inch AMOLED 120Hz', 'Snapdragon 8 Elite', '12 GB', '4,900 mAh', '50 MP + 12 MP + 10 MP'],
        'Samsung Galaxy A57': ['6.6-inch AMOLED 120Hz', 'Snapdragon 7 Gen', '8 GB', '5,000 mAh', '50 MP + 8 MP + 5 MP'],
        'iPhone 18 Pro Max': ['6.9-inch OLED 120Hz', 'A20 Pro', '12 GB', '5,200 mAh', '48 MP triple camera'],
        'iPhone 18 Pro': ['6.3-inch OLED 120Hz', 'A20 Pro', '12 GB', '4,700 mAh', '48 MP triple camera'],
        'iPhone 17': ['6.1-inch OLED 120Hz', 'A18', '8 GB', '3,800 mAh', '48 MP dual camera'],
        'Apple MacBook Air 13-Inch (M5)': ['13.6-inch Liquid Retina', 'Apple M5', '16 GB', 'Up to 18 hours', '—'],
        'Dell XPS 13': ['13.4-inch OLED', 'Intel Core Ultra', '16 GB', 'Up to 15 hours', '—'],
        'Lenovo ThinkBook 14x': ['14-inch OLED', 'Intel Core Ultra', '16 GB', 'Up to 14 hours', '—'],
        'Sony WH-1000XM6': ['—', '—', '—', 'Up to 30 hours', '—'],
        'Bose QuietComfort Ultra Headphones (2nd Gen)': ['—', '—', '—', 'Up to 24 hours', '—'],
        'Apple AirPods Max 2': ['—', '—', '—', 'Up to 20 hours', '—'],
    };
    return specs[name] || ['—', '—', '—', '—', '—'];
}

async function toggleComparison(productOrId) {
    let product = typeof productOrId === 'object' ? productOrId : comparisonProducts.get(Number(productOrId));
    const id = Number(typeof productOrId === 'object' ? productOrId.id : productOrId);

    if (!comparisonIds.includes(id)) {
        if (comparisonIds.length >= 3) {
            showMessage(t('compareLimit'), 'error');
            return;
        }

        if (!product) {
            try {
                const data = await api('/products/' + id);
                product = data.product;
            } catch (_) {
                showMessage(t('errorOccurred'), 'error');
                return;
            }
        }
        comparisonProducts.set(id, product);

        if (comparisonIds.length) {
            const first = comparisonProducts.get(comparisonIds[0]);
            if (first && first.category?.name !== product.category?.name) {
                comparisonProducts.delete(id);
                showMessage(t('compareSameCategory'), 'error');
                return;
            }
        }

        comparisonIds.push(id);
    } else {
        comparisonIds = comparisonIds.filter(selectedId => selectedId !== id);
        comparisonProducts.delete(id);
    }

    saveComparisonIds();
    renderComparisonBar();
    document.querySelectorAll('[data-compare-id]').forEach(button => {
        const selected = comparisonIds.includes(Number(button.dataset.compareId));
        button.classList.toggle('selected', selected);
        button.innerHTML = `<span aria-hidden="true">${selected ? '✓' : '+'}</span>${t('compare')}`;
    });
    const detailButton = document.querySelector('#detail-compare');
    if (detailButton) {
        const selected = comparisonIds.includes(id);
        detailButton.classList.toggle('selected', selected);
        detailButton.innerHTML = `${selected ? '✓ ' : '+ '}${t('compare')}`;
    }
}

function renderComparisonBar() {
    const bar = document.querySelector('#comparison-bar');
    if (!bar) return;

    if (!comparisonIds.length) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
    }

    bar.classList.remove('hidden');
    const cards = comparisonIds.map(id => {
        const product = comparisonProducts.get(id);
        const label = product?.name || `#${id}`;
        const image = product ? getProductImage(product) : '';
        return `
            <article class="comparison-chip">
                ${image ? `<img src="${escapeHtml(image)}" alt="">` : '<span class="comparison-chip-placeholder"></span>'}
                <span>${escapeHtml(label)}</span>
                <button type="button" data-comparison-remove="${id}" aria-label="${escapeHtml(t('compareRemove', { name: label }))}">×</button>
            </article>
        `;
    }).join('');

    bar.innerHTML = `
        <div class="comparison-bar-inner">
            <strong class="comparison-count">${t('compareCount', { count: comparisonIds.length })}</strong>
            <div class="comparison-chips">${cards}</div>
            <div class="comparison-actions">
                <button type="button" class="button button-secondary button-small" id="comparison-clear">${t('compareClear')}</button>
                <button type="button" class="button button-primary button-small" id="comparison-start"
                    ${comparisonIds.length < 2 ? 'disabled' : ''}>${t('compareStart')}</button>
            </div>
        </div>
    `;

    bar.querySelectorAll('[data-comparison-remove]').forEach(button => {
        button.addEventListener('click', () => toggleComparison(Number(button.dataset.comparisonRemove)));
    });
    bar.querySelector('#comparison-clear')?.addEventListener('click', () => {
        comparisonIds = [];
        comparisonProducts.clear();
        saveComparisonIds();
        renderComparisonBar();
        document.querySelectorAll('[data-compare-id]').forEach(button => {
            button.classList.remove('selected');
            button.innerHTML = `<span aria-hidden="true">+</span>${t('compare')}`;
        });
        if (document.querySelector('#detail-compare')) {
            const detailButton = document.querySelector('#detail-compare');
            detailButton.classList.remove('selected');
            detailButton.innerHTML = `+ ${t('compare')}`;
        }
        if (currentView === 'comparison') loadProducts();
    });
    bar.querySelector('#comparison-start')?.addEventListener('click', loadComparisonView);
}

async function hydrateComparisonProducts() {
    if (!comparisonIds.length) return renderComparisonBar();
    await Promise.all(comparisonIds.map(async id => {
        if (comparisonProducts.has(id)) return;
        try {
            const data = await api('/products/' + id);
            comparisonProducts.set(id, data.product);
        } catch (_) {
            comparisonIds = comparisonIds.filter(selectedId => selectedId !== id);
        }
    }));
    saveComparisonIds();
    renderComparisonBar();
}

async function loadComparisonView() {
    if (comparisonIds.length < 2) {
        showMessage(t('compareEmpty'), 'error');
        return;
    }

    showView('products');
    currentView = 'comparison';
    recordInternalHistory({ view: 'comparison' });
    setLoading('#products-view');
    await hydrateComparisonProducts();
    const products = comparisonIds.map(id => comparisonProducts.get(id)).filter(Boolean);
    if (products.length < 2) {
        showMessage(t('compareEmpty'), 'error');
        await loadProducts();
        return;
    }

    const rowDefinitions = [
        { key: 'category', label: t('compareCategory'), get: product => translateCategory(product.category?.name) },
        { key: 'price', label: t('comparePrice'), get: product => `${formatPrice(product.selling_price)} ${t('currency')}` },
        { key: 'screen', label: t('compareScreen'), get: product => getComparisonSpecs(product)[0] },
        { key: 'processor', label: t('compareProcessor'), get: product => getComparisonSpecs(product)[1] },
        { key: 'ram', label: t('compareRam'), get: product => getComparisonSpecs(product)[2] },
        { key: 'battery', label: t('compareBattery'), get: product => getComparisonSpecs(product)[3] },
        { key: 'camera', label: t('compareCamera'), get: product => getComparisonSpecs(product)[4] },
    ];

    const visibleRows = differencesOnly
        ? rowDefinitions.filter(row => new Set(products.map(row.get)).size > 1)
        : rowDefinitions;

    document.querySelector('#products-view').innerHTML = `
        <div class="comparison-page">
            <button class="back-button" id="back-from-comparison">→ ${t('backToProducts')}</button>
            <div class="comparison-heading">
                <div>
                    <span class="section-kicker">${t('store')}</span>
                    <h1>${t('compareTitle')}</h1>
                </div>
                <button type="button" class="button button-secondary button-small" id="toggle-differences">
                    ${differencesOnly ? t('compareAllRows') : t('compareDifferencesOnly')}
                </button>
            </div>
            ${visibleRows.length
                ? `
                    <div class="comparison-table-wrap">
                        <table class="comparison-table">
                            <thead>
                                <tr>
                                    <th scope="col">${t('compareImage')}</th>
                                    ${products.map(product => `
                                        <th scope="col">
                                            <img src="${escapeHtml(getProductImage(product))}" alt="${escapeHtml(product.name)}"
                                                onerror="this.onerror=null;this.src='${escapeHtml(getProductFallbackImage(product))}'">
                                            <strong>${escapeHtml(product.name)}</strong>
                                        </th>
                                    `).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                ${visibleRows.map(row => {
                                    const values = products.map(row.get);
                                    const different = new Set(values).size > 1;
                                    return `
                                        <tr class="${different ? 'comparison-different' : ''}">
                                            <th scope="row">${escapeHtml(row.label)}</th>
                                            ${values.map(value => `<td>${escapeHtml(value)}</td>`).join('')}
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                `
                : `<div class="empty-state comparison-empty"><p>${t('noDifferences')}</p></div>`}
        </div>
    `;

    document.querySelector('#back-from-comparison')?.addEventListener('click', () => loadProducts());
    document.querySelector('#toggle-differences')?.addEventListener('click', () => {
        differencesOnly = !differencesOnly;
        loadComparisonView();
    });
    renderComparisonBar();
}

function translateOrderStatus(status) {
    const statuses = {
        pending: 'pending',
        processing: 'processingStatus',
        shipped: 'shipped',
        completed: 'completed',
        cancelled: 'cancelled',
    };
    return statuses[status] ? t(statuses[status]) : (status || t('pending'));
}

function translatePaymentMethod(method) {
    const methods = {
        cash: 'cash',
        bank_transfer: 'bankTransfer',
    };
    return methods[method] ? t(methods[method]) : (method || '-');
}

function showMessage(text, type = 'success') {
    const element = document.querySelector('#message');
    element.textContent = text;
    element.className = `message ${type}`;
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => element.className = 'message hidden', 4000);
}

function setLoading(viewId) {
    document.querySelector(viewId).innerHTML = `
        <div class="loading-grid" aria-label="${escapeHtml(t('processing'))}">
            ${Array.from({ length: 6 }, () => `
                <div class="skeleton-card">
                    <div class="skeleton skeleton-image"></div>
                    <div class="skeleton skeleton-line"></div>
                    <div class="skeleton skeleton-line short"></div>
                </div>
            `).join('')}
        </div>
    `;
}

function getHistoryEntryKey(entry) {
    if (!entry) return '';
    return [
        entry.view || '',
        entry.productId ?? '',
        entry.orderId ?? '',
        entry.authMode ?? '',
        entry.adminSection ?? '',
        entry.search ?? '',
        entry.page ?? '',
        entry.categoryId ?? '',
    ].join('|');
}

function updateHistoryButtons() {
    const controls = document.querySelector('#nav-history-controls');
    const backButton = document.querySelector('#nav-history-back');
    const forwardButton = document.querySelector('#nav-history-forward');
    const isRtl = currentLanguage === 'ar';

    if (controls) controls.setAttribute('aria-label', t('navHistoryControls'));
    if (backButton) {
        backButton.textContent = isRtl ? '→' : '←';
        backButton.setAttribute('aria-label', t('navHistoryBack'));
        backButton.title = t('navHistoryBack');
        backButton.disabled = internalHistoryIndex <= 0;
    }
    if (forwardButton) {
        forwardButton.textContent = isRtl ? '←' : '→';
        forwardButton.setAttribute('aria-label', t('navHistoryForward'));
        forwardButton.title = t('navHistoryForward');
        forwardButton.disabled = internalHistoryIndex < 0 || internalHistoryIndex >= internalHistory.length - 1;
    }
}

function recordInternalHistory(entry) {
    if (isNavigatingHistory) {
        updateHistoryButtons();
        return;
    }
    const key = getHistoryEntryKey(entry);
    const currentEntry = internalHistoryIndex >= 0 ? internalHistory[internalHistoryIndex] : null;
    if (currentEntry && getHistoryEntryKey(currentEntry) === key) {
        updateHistoryButtons();
        return;
    }
    internalHistory.splice(internalHistoryIndex + 1);
    internalHistory.push(entry);
    if (internalHistory.length > MAX_INTERNAL_HISTORY) {
        internalHistory.shift();
    }
    internalHistoryIndex = internalHistory.length - 1;
    updateHistoryButtons();
}

async function restoreHistoryEntry(entry) {
    if (!entry) return;
    if (entry.view === 'comparison') return loadComparisonView();
    if (entry.view === 'product-detail' && entry.productId) return loadProduct(entry.productId);
    if (entry.view === 'auth') return showAuth(entry.authMode || 'login');
    if (entry.view === 'cart') return loadCart();
    if (entry.view === 'checkout') return showCheckout();
    if (entry.view === 'orders') return loadOrders();
    if (entry.view === 'order-detail' && entry.orderId) return loadOrder(entry.orderId);
    if (entry.view === 'admin') return loadAdminView(entry.adminSection || 'overview');
    return loadProducts(entry.search ?? '', entry.page ?? 1, entry.categoryId ?? null);
}

async function navigateInternalHistory(delta) {
    const targetIndex = internalHistoryIndex + delta;
    if (targetIndex < 0 || targetIndex >= internalHistory.length) return;
    internalHistoryIndex = targetIndex;
    const entry = internalHistory[targetIndex];
    isNavigatingHistory = true;
    updateHistoryButtons();
    try {
        await restoreHistoryEntry(entry);
    } finally {
        isNavigatingHistory = false;
        updateHistoryButtons();
    }
}

function showView(name) {
    currentView = name;
    ['products', 'auth', 'cart', 'orders', 'admin'].forEach(view => {
        document.querySelector('#' + view + '-view').classList.toggle('hidden', view !== name);
    });
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector('.nav-link[data-view="' + name + '"]')?.classList.add('active');
    document.querySelector('#main-nav').classList.remove('open');
    document.querySelector('#menu-button').setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'auto' });
}

async function loadUser() {
    try {
        currentUser = (await api('/user')).user;
    } catch (_) {
        currentUser = null;
    }
    renderAuth();
}

function isAdminUser() {
    return Boolean(currentUser && (currentUser.is_admin || currentUser.is_primary_admin || currentUser.role === 'admin'));
}

function renderAdminPurchaseNotice(className = '') {
    if (!isAdminUser()) return '';
    return `
        <div class="admin-purchase-notice ${className}" role="status">
            <span aria-hidden="true">🛡️</span>
            <span>${escapeHtml(t('adminPurchaseBlocked'))}</span>
        </div>
    `;
}

function renderAuth() {
    const container = document.querySelector('#auth-links');
    if (currentUser) {
        container.innerHTML = `
            ${currentUser.permissions?.includes('admin.access') ? `<button class="nav-link" data-view="admin">${t('navAdmin')}</button>` : ''}
            <button class="nav-link" data-view="orders">${t('navOrders')}</button>
            <button class="nav-link user-button" id="logout-button" title="${escapeHtml(currentUser.name)}">
                ${t('navLogout')}
            </button>
        `;
        document.querySelector('#logout-button').addEventListener('click', logout);
    } else {
        container.innerHTML = `
            <button class="nav-link" data-auth="login">${t('navLogin')}</button>
            <button class="button nav-register" data-auth="register">${t('navRegister')}</button>
        `;
    }
}

async function loadProducts(search = currentSearch, page = 1, categoryId = currentCategoryId) {
    currentSearch = search ?? '';
    currentPage = page;
    currentProductId = null;
    currentCategoryId = currentSearch ? null : categoryId;
    showView('products');
    recordInternalHistory({
        view: 'products',
        search: currentSearch,
        page: currentPage,
        categoryId: currentCategoryId,
    });
    setLoading('#products-view');

    const params = new URLSearchParams();
    if (currentSearch) params.set('search', currentSearch);
    if (currentCategoryId !== null && currentCategoryId !== undefined) {
        params.set('category', String(currentCategoryId));
    }
    if (currentPage > 1) params.set('page', String(currentPage));

    try {
        const data = await api('/products?' + params);
        const pagination = data.products || {};
        const products = pagination.data || [];
        const categories = data.categories || [];
        const categoryDefinitions = [
            { name: 'الهواتف', titleKey: 'categoryPhones', englishKey: 'phonesEnglish', icon: '📱' },
            { name: 'الحواسيب واللابتوبات', titleKey: 'categoryComputers', englishKey: 'computersEnglish', icon: '💻' },
            { name: 'السماعات', titleKey: 'categoryHeadphones', englishKey: 'headphonesEnglish', icon: '🎧' },
        ];
        const categoryCards = categoryDefinitions
            .map(definition => ({
                ...definition,
                category: categories.find(category => category.name === definition.name),
            }))
            .filter(item => item.category);
        const showCategoryLanding = !currentSearch && currentCategoryId === null;
        document.querySelector('#products-view').innerHTML = `
            <section class="hero">
                <div class="hero-copy">
                    <span class="hero-badge">${t('heroBadge')}</span>
                    <h1>${t('heroTitle')}<br><span>${t('heroSubtitle')}</span></h1>
                    <p>${t('heroDescription')}</p>
                    <div class="hero-actions">
                        <button class="button button-primary" id="browse-products">${t('browseProducts')}</button>
                        <button class="button button-secondary" data-view="cart">${t('viewCart')}</button>
                    </div>
                </div>
                <div class="hero-visual" aria-hidden="true">
                    <div class="showcase-stage">
                        <span class="showcase-orbit showcase-orbit-one"></span>
                        <span class="showcase-orbit showcase-orbit-two"></span>
                        <span class="showcase-glow"></span>

                        <div class="showcase-phone-float">
                            <div class="showcase-phone">
                                <span class="phone-camera"></span>
                                <div class="phone-screen">
                                    <div class="phone-screen-header">
                                        <span class="phone-store-mark"><i></i><i></i><i></i></span>
                                        <span class="phone-menu-mark"><i></i><i></i></span>
                                    </div>
                                    <div class="phone-search-mark"><i></i></div>
                                    <div class="phone-promo">
                                        <span class="phone-promo-copy"><i></i><i></i><i></i></span>
                                        <span class="phone-promo-device"></span>
                                    </div>
                                    <div class="phone-section-mark"><i></i><i></i></div>
                                    <div class="phone-product-row">
                                        <span class="phone-product-thumb thumb-phone"></span>
                                        <span class="phone-product-copy"><i></i><i></i></span>
                                        <span class="phone-product-price"></span>
                                    </div>
                                    <div class="phone-product-row">
                                        <span class="phone-product-thumb thumb-headphones"></span>
                                        <span class="phone-product-copy"><i></i><i></i></span>
                                        <span class="phone-product-price"></span>
                                    </div>
                                    <div class="phone-bottom-nav"><i></i><i></i><i></i><i></i></div>
                                </div>
                            </div>
                        </div>

                        <div class="showcase-card showcase-cart-card">
                            <span class="showcase-cart-icon">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" />
                                    <circle cx="10" cy="20" r="1.3" /><circle cx="18" cy="20" r="1.3" />
                                </svg>
                            </span>
                            <span class="showcase-count">3</span>
                            <span class="showcase-card-lines"><i></i><i></i></span>
                        </div>

                        <div class="showcase-card showcase-stats-card">
                            <span class="stats-bars"><i></i><i></i><i></i><i></i><i></i></span>
                            <span class="stats-copy"><i></i><b>+18.4%</b></span>
                        </div>

                        <div class="showcase-card showcase-product-card">
                            <span class="mini-product-visual"></span>
                            <span class="mini-product-copy"><i></i><i></i><b></b></span>
                        </div>

                        <div class="showcase-card showcase-delivery-card">
                            <span class="delivery-check">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="m5 12.5 4.2 4.2L19 7" />
                                </svg>
                            </span>
                            <span class="delivery-lines"><i></i><i></i></span>
                        </div>

                        <span class="showcase-spark spark-one"></span>
                        <span class="showcase-spark spark-two"></span>
                        <span class="showcase-spark spark-three"></span>
                    </div>
                </div>
            </section>

            <section class="catalog-section" id="catalog">
                <div class="section-heading">
                    <div>
                        <span class="section-kicker">${t('store')}</span>
                        <h2>${t('discoverProducts')}</h2>
                    </div>
                    <span class="result-count">${t('productsCount', { count: pagination.total ?? products.length })}</span>
                </div>

                <form id="search-form" class="search-form" role="search">
                    <label class="search-field">
                        <span class="search-icon" aria-hidden="true"></span>
                        <input id="product-search" type="search" name="search" value="${escapeHtml(currentSearch)}"
                            placeholder="${escapeHtml(t('searchPlaceholder'))}"
                            autocomplete="off" role="combobox" aria-autocomplete="list"
                            aria-label="${escapeHtml(t('searchPlaceholder'))}"
                            aria-controls="search-results" aria-expanded="false">
                    </label>
                    <div class="search-results hidden" id="search-results" role="listbox" aria-label="${escapeHtml(t('searchResults'))}"></div>
                </form>

                <div class="category-grid" aria-label="${escapeHtml(t('store'))}">
                    ${categoryCards.map(item => `
                        <button class="category-card ${String(currentCategoryId) === String(item.category.id) ? 'active' : ''}"
                            type="button" data-category-id="${item.category.id}">
                            <span class="category-card-icon" aria-hidden="true">${item.icon}</span>
                            <span class="category-card-copy">
                                <strong>${escapeHtml(t(item.titleKey))}</strong>
                                <span>${escapeHtml(currentLanguage === 'ar' ? t(item.englishKey) : item.category.name)}</span>
                                <small>${escapeHtml(t('productsCount', { count: item.category.active_products_count }))}</small>
                            </span>
                        </button>
                    `).join('')}
                </div>

                ${showCategoryLanding ? '' : `
                ${renderAdminPurchaseNotice('admin-purchase-notice-catalog')}
                <div class="product-grid">
                    ${products.length ? products.map(product => `
                        <article class="product-card">
                            <button class="product-image product-detail-button" data-product-id="${product.id}"
                                aria-label="${escapeHtml(t('viewProduct', { name: product.name }))}">
                                <img src="${escapeHtml(getProductImage(product))}" alt="${escapeHtml(product.name)}"
                                    onerror="this.onerror=null;this.src='${escapeHtml(getProductFallbackImage(product))}'">
                            </button>
                            <div class="product-content">
                                <p class="category">${escapeHtml(translateCategory(product.category?.name))}</p>
                                <button class="product-name product-detail-button" data-product-id="${product.id}">
                                    ${escapeHtml(product.name)}
                                </button>
                                <button class="compare-toggle ${comparisonIds.includes(product.id) ? 'selected' : ''}"
                                    type="button" data-compare-id="${product.id}">
                                    <span aria-hidden="true">${comparisonIds.includes(product.id) ? '✓' : '+'}</span>
                                    ${t('compare')}
                                </button>
                                <div class="product-footer">
                                    <p class="price">${formatPrice(product.selling_price)} <span>${t('currency')}</span></p>
                                    <button class="add-button add-to-cart" data-product-id="${product.id}"
                                        ${product.quantity < 1 || isAdminUser() ? 'disabled' : ''}
                                        title="${escapeHtml(isAdminUser() ? t('adminPurchaseBlockedShort') : (product.quantity < 1 ? t('unavailable') : t('addProductToCart', { name: product.name })))}"
                                        aria-label="${escapeHtml(isAdminUser() ? t('adminPurchaseBlockedShort') : (product.quantity < 1 ? t('unavailable') : t('addProductToCart', { name: product.name })))}">
                                        ${product.quantity < 1 ? '×' : '+'}
                                    </button>
                                </div>
                                ${renderStockStatus(product)}
                            </div>
                        </article>
                    `).join('') : `
                        <div class="empty-state catalog-empty">
                            <h3>${t('noResults')}</h3>
                            <p>${t('noCategoryProducts')}</p>
                        </div>
                    `}
                </div>

                ${pagination.last_page > 1 ? `
                    <div class="pagination" aria-label="${escapeHtml(t('browseProducts'))}">
                        <button class="button button-secondary button-small" id="prev-page" ${pagination.current_page <= 1 ? 'disabled' : ''}>${t('previous')}</button>
                        <span class="pagination-info">${t('pageOf', { page: pagination.current_page, total: pagination.last_page })}</span>
                        <button class="button button-secondary button-small" id="next-page" ${pagination.current_page >= pagination.last_page ? 'disabled' : ''}>${t('next')}</button>
                    </div>
                ` : ''}
                `}
            </section>
        `;

        document.querySelector('#browse-products')?.addEventListener('click', () => {
            document.querySelector('#catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        const searchForm = document.querySelector('#search-form');
        const searchInput = document.querySelector('#product-search');
        const searchResults = document.querySelector('#search-results');
        searchForm.addEventListener('submit', event => {
            event.preventDefault();
            hideSearchResults();
            loadProducts(searchInput.value.trim(), 1);
        });
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.trim();
            window.clearTimeout(searchDebounceTimer);
            const requestId = ++searchRequestId;
            if (!query) {
                hideSearchResults();
                return;
            }

            searchResults.classList.remove('hidden');
            searchResults.innerHTML = `<p class="search-results-message">${t('searching')}</p>`;
            searchInput.setAttribute('aria-expanded', 'true');
            searchDebounceTimer = window.setTimeout(async () => {
                try {
                    const params = new URLSearchParams({ search: query });
                    const suggestions = await api('/products?' + params);
                    if (requestId !== searchRequestId) return;

                    const matches = suggestions.products?.data || [];
                    searchResults.innerHTML = matches.length
                        ? matches.map(product => `
                            <button class="search-result" type="button" role="option" data-product-id="${product.id}">
                                <span class="search-result-name">${escapeHtml(product.name)}</span>
                                ${product.brand?.name ? `<span class="search-result-brand">${escapeHtml(product.brand.name)}</span>` : ''}
                                <span class="search-result-category">${escapeHtml(translateCategory(product.category?.name))}</span>
                                ${renderStockStatus(product, 'search-result-stock')}
                                <strong class="search-result-price">${formatPrice(product.selling_price)} ${t('currency')}</strong>
                            </button>
                        `).join('')
                        : `<p class="search-results-message">${t('searchNone')}</p>`;

                    searchResults.querySelectorAll('.search-result').forEach(button => {
                        button.addEventListener('click', () => {
                            currentSearch = searchInput.value.trim();
                            currentCategoryId = null;
                            hideSearchResults();
                            loadProduct(button.dataset.productId);
                        });
                    });
                } catch (error) {
                    if (requestId !== searchRequestId) return;
                    searchResults.innerHTML = `<p class="search-results-message error">${escapeHtml(error.message || t('searchNone'))}</p>`;
                }
            }, 250);
        });
        searchInput.addEventListener('keydown', event => {
            if (event.key === 'ArrowDown') {
                searchResults.querySelector('.search-result')?.focus();
            } else if (event.key === 'Escape') {
                hideSearchResults();
            }
        });
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', () => addToCart(button.dataset.productId, 1, button));
        });
        document.querySelectorAll('[data-compare-id]').forEach(button => {
            button.addEventListener('click', () => toggleComparison(button.dataset.compareId));
        });
        document.querySelectorAll('.product-detail-button').forEach(button => {
            button.addEventListener('click', () => loadProduct(button.dataset.productId));
        });
        document.querySelectorAll('.category-card').forEach(button => {
            button.addEventListener('click', () => {
                const nextCategory = String(currentCategoryId) === button.dataset.categoryId
                    ? null
                    : button.dataset.categoryId;
                loadProducts('', 1, nextCategory);
            });
        });
        document.querySelector('#prev-page')?.addEventListener('click', () => loadProducts(currentSearch, pagination.current_page - 1, currentCategoryId));
        document.querySelector('#next-page')?.addEventListener('click', () => loadProducts(currentSearch, pagination.current_page + 1, currentCategoryId));
    } catch (error) {
        console.error(t('storeLoadError'), error);
        document.querySelector('#products-view').innerHTML = `
            <div class="empty-state">
                <h2>${t('storeLoadError')}</h2>
                <p>${escapeHtml(error.message || t('serverError'))}</p>
                <button class="button" id="retry-products">${t('retry')}</button>
            </div>
        `;
        document.querySelector('#retry-products').addEventListener('click', () => loadProducts());
    }
}

async function loadProduct(productId) {
    showView('products');
    currentView = 'product-detail';
    currentProductId = productId;
    recordInternalHistory({ view: 'product-detail', productId: Number(productId) });
    setLoading('#products-view');
    try {
        const data = await api('/products/' + productId);
        const product = data.product;
        const maxQty = Math.max(1, Math.min(99, Number(product.quantity) || 1));
        document.querySelector('#products-view').innerHTML = `
            <button class="back-button" id="back-products">→ ${t('backToProducts')}</button>
            <section class="product-detail">
                <div class="detail-image">
                    <img src="${escapeHtml(getProductImage(product))}" alt="${escapeHtml(product.name)}"
                        onerror="this.onerror=null;this.src='${escapeHtml(getProductFallbackImage(product))}'">
                </div>
                <div class="detail-copy">
                    <p class="category">${escapeHtml(translateCategory(product.category?.name))}</p>
                    <h1>${escapeHtml(product.name)}</h1>
                    <p class="detail-description">${escapeHtml(product.description || t('missingDescription'))}</p>
                    <p class="detail-price">${formatPrice(product.selling_price)} <span>${t('currency')}</span></p>
                    ${renderStockStatus(product)}
                    ${renderAdminPurchaseNotice()}
                    <div class="quantity-control">
                        <button type="button" id="quantity-minus" aria-label="${t('decrease')}" ${product.quantity < 1 || isAdminUser() ? 'disabled' : ''}>−</button>
                        <input id="product-quantity" type="number" value="1" min="1" max="${maxQty}" aria-label="${t('quantity')}" ${product.quantity < 1 || isAdminUser() ? 'disabled' : ''}>
                        <button type="button" id="quantity-plus" aria-label="${t('increase')}" ${product.quantity < 1 || isAdminUser() ? 'disabled' : ''}>+</button>
                    </div>
                    <button class="button detail-add-button" id="detail-add" ${product.quantity < 1 || isAdminUser() ? 'disabled' : ''}>
                        ${isAdminUser() ? t('adminPurchaseBlockedShort') : (product.quantity < 1 ? t('outOfStockNow') : t('addToCart'))}
                    </button>
                    <button class="button detail-compare-button ${comparisonIds.includes(product.id) ? 'selected' : ''}"
                        type="button" id="detail-compare">
                        ${comparisonIds.includes(product.id) ? '✓ ' : '+ '}
                        ${t('compare')}
                    </button>
                </div>
            </section>
        `;
        document.querySelector('#back-products').addEventListener('click', () => loadProducts());
        const quantity = document.querySelector('#product-quantity');
        const sanitizeQty = value => Math.max(1, Math.min(maxQty, parseInt(value, 10) || 1));
        quantity.addEventListener('change', () => {
            quantity.value = sanitizeQty(quantity.value);
        });
        document.querySelector('#quantity-minus').addEventListener('click', () => {
            quantity.value = sanitizeQty(sanitizeQty(quantity.value) - 1);
        });
        document.querySelector('#quantity-plus').addEventListener('click', () => {
            quantity.value = sanitizeQty(sanitizeQty(quantity.value) + 1);
        });
        document.querySelector('#detail-add').addEventListener('click', event => {
            const qty = sanitizeQty(quantity.value);
            quantity.value = qty;
            addToCart(product.id, qty, event.currentTarget);
        });
        document.querySelector('#detail-compare').addEventListener('click', () => toggleComparison(product));
    } catch (error) {
        showMessage(error.message || t('storeLoadError'), 'error');
        loadProducts();
    }
}

async function browseCatalog() {
    showView('products');
    recordInternalHistory({
        view: 'products',
        search: currentSearch,
        page: currentPage,
        categoryId: currentCategoryId,
    });
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector('.nav-link[data-action="browse"]')?.classList.add('active');
    if (!document.querySelector('#catalog')) {
        await loadProducts();
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        document.querySelector('.nav-link[data-action="browse"]')?.classList.add('active');
    }

    document.querySelector('#catalog')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
    });
}

async function addToCart(productId, quantity = 1, triggerButton = null) {
    if (isAdminUser()) {
        showMessage(t('adminPurchaseBlocked'), 'error');
        return;
    }
    const previousText = triggerButton ? triggerButton.textContent : null;
    if (triggerButton) triggerButton.disabled = true;
    try {
        const data = await api('/cart/' + productId, {
            method: 'POST',
            body: JSON.stringify({ quantity }),
        });
        renderCartCount(data);
        showMessage(t('addSuccess'));
    } catch (error) {
        const firstError = error.errors ? Object.values(error.errors)[0]?.[0] : null;
        showMessage(firstError || error.message || t('addFailure'), 'error');
    } finally {
        if (triggerButton) {
            triggerButton.disabled = false;
            if (previousText !== null) triggerButton.textContent = previousText;
        }
    }
}

function renderCartCount(data) {
    const count = data.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
    document.querySelector('#cart-count').textContent = count;
}

async function loadCart() {
    showView('cart');
    currentView = 'cart';
    recordInternalHistory({ view: 'cart' });
    if (isAdminUser()) {
        renderCartCount({ items: [] });
        document.querySelector('#cart-view').innerHTML = `
            <div class="empty-state cart-empty">
                <div class="empty-icon">🛡️</div>
                <h1>${t('adminPurchaseBlockedShort')}</h1>
                <p>${escapeHtml(t('adminPurchaseBlocked'))}</p>
                <button class="button" data-view="admin">${t('adminGoToPanel')}</button>
            </div>
        `;
        return;
    }
    document.querySelector('#cart-view').innerHTML = `<div class="center-loading"><div class="spinner"></div><p>${t('cartUpdate')}</p></div>`;
    try {
        const data = await api('/cart');
        renderCartCount(data);
        if (!data.items.length) {
            document.querySelector('#cart-view').innerHTML = `
                <div class="empty-state cart-empty">
                    <div class="empty-icon">🛒</div>
                    <h1>${t('cartEmpty')}</h1>
                    <p>${t('addProductsToStart')}</p>
                    <button class="button" data-view="products">${t('browse')}</button>
                </div>
            `;
            return;
        }

        document.querySelector('#cart-view').innerHTML = `
            <div class="cart-heading">
                <span class="section-kicker">${t('request')}</span>
                <h1>${t('shoppingCart')}</h1>
            </div>
            <div class="checkout-layout">
                <div class="cart-list">
                    ${data.items.map(item => `
                        <article class="cart-item">
                            <div class="cart-thumbnail">
                                <img src="${escapeHtml(getProductImage(item.product))}" alt="${escapeHtml(item.product.name)}"
                                    onerror="this.onerror=null;this.src='${escapeHtml(getProductFallbackImage(item.product))}'">
                            </div>
                            <div class="cart-product-info">
                                <h2>${escapeHtml(item.product.name)}</h2>
                                <p>${formatPrice(item.product.selling_price)} ${t('currency')}</p>
                            </div>
                            <div class="cart-quantity">
                                <button data-cart-minus="${item.product.id}" aria-label="${t('decrease')}">−</button>
                                <input type="number" min="1" max="${Math.max(1, Math.min(99, Number(item.product.quantity) || 99))}" value="${item.quantity}" data-cart-id="${item.product.id}" aria-label="${t('quantity')}">
                                <button data-cart-plus="${item.product.id}" aria-label="${t('increase')}">+</button>
                            </div>
                            <strong class="cart-subtotal">${formatPrice(item.subtotal)} ${t('currency')}</strong>
                            <button class="remove-button" data-cart-remove="${item.product.id}" aria-label="${t('remove')}">×</button>
                        </article>
                    `).join('')}
                </div>
                <aside class="cart-summary">
                    <h2>${t('orderSummary')}</h2>
                    <div class="coupon-form">
                        <input id="coupon-code" type="text" maxlength="64" value="${escapeHtml(data.coupon_code || '')}"
                            placeholder="${t('couponCode')}" aria-label="${t('couponCode')}">
                        <button type="button" class="button button-small" id="apply-coupon">${t('applyCoupon')}</button>
                    </div>
                    <div><span>${t('subtotal')}</span><strong>${formatPrice(data.subtotal)} ${t('currency')}</strong></div>
                    <div><span>${t('discount')}</span><strong>− ${formatPrice(data.discount)} ${t('currency')}</strong></div>
                    <div><span>${t('tax')} (${formatPrice(data.tax_rate)}%)</span><strong>${formatPrice(data.tax)} ${t('currency')}</strong></div>
                    <div class="summary-total"><span>${t('total')}</span><strong>${formatPrice(data.total)} ${t('currency')}</strong></div>
                    ${currentUser
                        ? `<button class="button checkout-button" id="checkout-button">${t('checkout')}</button>`
                        : `<button class="button checkout-button" data-auth="login">${t('loginToCheckout')}</button>`}
                </aside>
            </div>
        `;

        document.querySelectorAll('[data-cart-minus]').forEach(button => {
            button.addEventListener('click', () => changeCartQuantity(button.dataset.cartMinus, -1));
        });
        document.querySelectorAll('[data-cart-plus]').forEach(button => {
            button.addEventListener('click', () => changeCartQuantity(button.dataset.cartPlus, 1));
        });
        document.querySelectorAll('input[data-cart-id]').forEach(input => {
            input.addEventListener('change', () => {
                const max = Number(input.max) || 99;
                const val = Math.max(1, Math.min(max, parseInt(input.value, 10) || 1));
                input.value = val;
                updateCart(input.dataset.cartId, val);
            });
        });
        document.querySelectorAll('[data-cart-remove]').forEach(button => {
            button.addEventListener('click', () => removeFromCart(button.dataset.cartRemove));
        });
        document.querySelector('#checkout-button')?.addEventListener('click', showCheckout);
        document.querySelector('#apply-coupon')?.addEventListener('click', async () => {
            const code = document.querySelector('#coupon-code').value.trim();
            if (!code) return;
            try {
                await api('/coupons/apply', {
                    method: 'POST',
                    body: JSON.stringify({ code }),
                });
                showMessage(t('couponApplied'));
                await loadCart();
            } catch (error) {
                showMessage(error.errors?.code?.[0] || t('couponInvalid'), 'error');
            }
        });
    } catch (error) {
        showMessage(error.message || t('cartLoadError'), 'error');
        document.querySelector('#cart-view').innerHTML = `
            <div class="empty-state cart-empty">
                <h2>${t('cartLoadError')}</h2>
                <p>${escapeHtml(error.message || t('errorOccurred'))}</p>
                <button class="button" id="retry-cart">${t('retry')}</button>
            </div>
        `;
        document.querySelector('#retry-cart').addEventListener('click', loadCart);
    }
}

async function changeCartQuantity(productId, delta) {
    const input = document.querySelector(`[data-cart-id="${productId}"]`);
    const max = Number(input.max) || 99;
    const current = parseInt(input.value, 10) || 1;
    const next = Math.max(1, Math.min(max, current + delta));
    if (next === current && delta < 0) return;
    await updateCart(productId, next);
}

async function updateCart(productId, quantity) {
    try {
        const data = await api('/cart/' + productId, {
            method: 'PATCH',
            body: JSON.stringify({ quantity: Number(quantity) }),
        });
        renderCartCount(data);
        await loadCart();
    } catch (error) {
        const firstError = error.errors ? Object.values(error.errors)[0]?.[0] : null;
        showMessage(firstError || error.message || t('saveError'), 'error');
        await loadCart();
    }
}

async function removeFromCart(productId) {
    try {
        const data = await api('/cart/' + productId, { method: 'DELETE' });
        renderCartCount(data);
        await loadCart();
        showMessage(t('removeSuccess'));
    } catch (error) {
        showMessage(error.message || t('saveError'), 'error');
    }
}

function showAuth(mode) {
    showView('auth');
    currentAuthMode = mode;
    recordInternalHistory({ view: 'auth', authMode: mode });
    const isRegister = mode === 'register';
    document.querySelector('#auth-view').innerHTML = `
        <section class="auth-card">
            <span class="section-kicker">${isRegister ? t('startAccount') : t('welcomeBack')}</span>
            <h1>${isRegister ? t('navRegister') : t('loginTitle')}</h1>
            <form id="auth-form" novalidate>
                ${isRegister ? `<label>${t('name')}<input type="text" name="name" autocomplete="name" required></label>` : ''}
                <label>${t('email')}<input type="email" name="email" autocomplete="email" required></label>
                <label>${t('password')}<input type="password" name="password" minlength="${isRegister ? 8 : 1}" autocomplete="${isRegister ? 'new-password' : 'current-password'}" required></label>
                <button class="button auth-submit" type="submit">${isRegister ? t('createAccount') : t('navLogin')}</button>
            </form>
            <p>${isRegister
                ? `${t('hasAccount')} <button class="link-button" data-auth="login">${t('loginTitle')}</button>`
                : `${t('noAccount')} <button class="link-button" data-auth="register">${t('navRegister')}</button>`}</p>
        </section>
    `;
    document.querySelector('#auth-form').addEventListener('submit', event => {
        event.preventDefault();
        submitAuth(mode, new FormData(event.currentTarget));
    });
}

async function submitAuth(mode, form) {
    const payload = {
        email: String(form.get('email') || '').trim(),
        password: String(form.get('password') || ''),
    };
    if (mode === 'register') {
        payload.name = String(form.get('name') || '').trim();
        if (!payload.name) {
            showMessage(t('enterName'), 'error');
            return;
        }
    }
    if (!payload.email) {
        showMessage(t('enterEmail'), 'error');
        return;
    }
    if (!payload.password) {
        showMessage(t('enterPassword'), 'error');
        return;
    }
    if (mode === 'register' && payload.password.length < 8) {
        showMessage(t('passwordMin'), 'error');
        return;
    }

    const submitButton = document.querySelector('#auth-form button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = t('processing');

    try {
        const data = await api('/' + mode, { method: 'POST', body: JSON.stringify(payload) });
        currentUser = data.user;
        renderAuth();
        renderAssistantWidget();
        showMessage(mode === 'register' ? t('registerSuccess') : t('loginSuccess'));
        if (isAdminUser()) {
            renderCartCount({ items: [] });
            await loadProducts();
            return;
        }
        try {
            const cart = await api('/cart');
            renderCartCount(cart);
            if (cart.items?.length) {
                await loadCart();
                return;
            }
        } catch (_) {}
        await loadProducts();
    } catch (error) {
        const firstError = error.errors ? Object.values(error.errors)[0]?.[0] : null;
        showMessage(firstError || error.message || t('errorOccurred'), 'error');
        submitButton.disabled = false;
        submitButton.textContent = mode === 'register' ? t('createAccount') : t('navLogin');
    }
}

async function logout() {
    try {
        await api('/logout', { method: 'POST' });
        currentUser = null;
        renderAuth();
        renderAssistantWidget();
        showMessage(t('logoutSuccess'));
        await loadProducts();
    } catch (error) {
        showMessage(error.message || t('errorOccurred'), 'error');
    }
}

function showCheckout() {
    if (!currentUser) {
        showAuth('login');
        return;
    }
    if (isAdminUser()) {
        showMessage(t('adminPurchaseBlocked'), 'error');
        loadCart();
        return;
    }
    showView('cart');
    currentView = 'checkout';
    recordInternalHistory({ view: 'checkout' });
    document.querySelector('#cart-view').innerHTML = `
        <div class="checkout-progress" aria-label="${t('checkout')}">
            <div class="progress-step done"><span>1</span><p>${t('navCart')}</p></div>
            <div class="progress-line"></div>
            <div class="progress-step active"><span>2</span><p>${t('deliveryStep')}</p></div>
            <div class="progress-line"></div>
            <div class="progress-step"><span>3</span><p>${t('confirmationStep')}</p></div>
        </div>
        <section class="checkout-form-card">
            <div>
                <span class="section-kicker">${t('finalStep')}</span>
                <h1>${t('deliveryTitle')}</h1>
            </div>
            <form id="checkout-form" novalidate>
                <div class="form-grid">
                    <label>${t('recipientName')}
                        <input type="text" name="recipient_name" value="${escapeHtml(currentUser.name)}" autocomplete="name" required>
                    </label>
                    <label>${t('phone')}
                        <input type="tel" name="phone" autocomplete="tel" required>
                    </label>
                    <label>${t('city')}
                        <input type="text" name="city" autocomplete="address-level2" required>
                    </label>
                    <label>${t('district')}
                        <input type="text" name="district" autocomplete="address-level3">
                    </label>
                </div>
                <label>${t('addressLine')}
                    <textarea name="address_line" rows="4" autocomplete="street-address" required></textarea>
                </label>
                <label>${t('paymentMethod')}
                    <select name="payment_method" required>
                        <option value="cash">${t('cash')}</option>
                        <option value="bank_transfer">${t('bankTransfer')}</option>
                    </select>
                </label>
                <div id="bank-transfer-details" class="bank-transfer-details hidden">
                    <div class="bank-transfer-heading">
                        <span class="bank-icon" aria-hidden="true">🏦</span>
                        <div>
                            <strong>${t('bankTransfer')}</strong>
                            <p>${t('bankTransferHint')}</p>
                        </div>
                    </div>
                    <dl class="bank-details-list">
                        <div><dt>${t('bankName')}</dt><dd id="checkout-bank-name">بنك الكريمي</dd></div>
                        <div><dt>${t('accountHolder')}</dt><dd id="checkout-bank-account">Yemen Technology Store</dd></div>
                        <div class="bank-iban-row">
                            <dt>${t('ibanNumber')}</dt>
                            <dd><code id="bank-iban">YE00 0000 0000 0000 0000 0000 0000</code></dd>
                            <button type="button" class="copy-bank-iban" id="copy-bank-iban">${t('copyIban')}</button>
                        </div>
                    </dl>
                    <label>${t('bankTransferReference')}
                        <input type="text" name="payment_reference" maxlength="255"
                            placeholder="${escapeHtml(t('enterBankReference'))}">
                    </label>
                    <label>${t('bankReceipt')}
                        <input type="file" name="payment_receipt" accept="image/jpeg,image/png,image/webp,application/pdf">
                    </label>
                </div>
                <div class="checkout-actions">
                    <button type="button" class="button button-secondary" id="back-to-cart">${t('backToCart')}</button>
                    <button type="submit" class="button">${t('confirmOrder')}</button>
                </div>
            </form>
        </section>
    `;
    document.querySelector('#back-to-cart').addEventListener('click', loadCart);
    const paymentMethod = document.querySelector('[name="payment_method"]');
    const bankDetails = document.querySelector('#bank-transfer-details');
    const toggleBankDetails = () => {
        const visible = paymentMethod.value === 'bank_transfer';
        bankDetails.classList.toggle('hidden', !visible);
    };
    paymentMethod.addEventListener('change', toggleBankDetails);
    toggleBankDetails();
    document.querySelector('#copy-bank-iban').addEventListener('click', async event => {
        const iban = document.querySelector('#bank-iban').textContent;
        try {
            await navigator.clipboard.writeText(iban);
            showMessage(t('ibanCopied'));
            event.currentTarget.textContent = '✓';
            setTimeout(() => { event.currentTarget.textContent = t('copyIban'); }, 1600);
        } catch (_) {
            showMessage(iban, 'error');
        }
    });
    document.querySelector('#checkout-form').addEventListener('submit', submitCheckout);
    api('/pricing').then(pricing => {
        const bankNameEl = document.querySelector('#checkout-bank-name');
        const bankAccountEl = document.querySelector('#checkout-bank-account');
        const bankIbanEl = document.querySelector('#bank-iban');
        if (bankNameEl && pricing.bank_name) bankNameEl.textContent = pricing.bank_name;
        if (bankAccountEl && pricing.bank_account_name) bankAccountEl.textContent = pricing.bank_account_name;
        if (bankIbanEl && pricing.bank_iban) bankIbanEl.textContent = pricing.bank_iban;
    }).catch(() => {});
}

async function submitCheckout(event) {
    event.preventDefault();
    if (isAdminUser()) {
        showMessage(t('adminPurchaseBlocked'), 'error');
        loadCart();
        return;
    }
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    if (!String(payload.recipient_name || '').trim()) {
        showMessage(t('enterRecipient'), 'error');
        return;
    }
    if (!String(payload.phone || '').trim()) {
        showMessage(t('enterPhone'), 'error');
        return;
    }
    if (!String(payload.city || '').trim()) {
        showMessage(t('enterCity'), 'error');
        return;
    }
    if (!String(payload.address_line || '').trim()) {
        showMessage(t('enterAddress'), 'error');
        return;
    }
    if (payload.payment_method === 'bank_transfer' && !String(payload.payment_reference || '').trim()) {
        showMessage(t('bankReferenceRequired'), 'error');
        return;
    }

    const submitButton = event.currentTarget.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = t('confirmOrderLoading');

    try {
        const data = await api('/checkout', {
            method: 'POST',
            body: formData,
        });
        latestEmailStatus = data.email_status || null;
        renderCartCount({ items: [] });
        showMessage(data.email_status?.mode === 'preview' ? t('emailPreview') : t('emailSent'));
        await loadOrder(data.order.id);
    } catch (error) {
        const firstError = error.errors ? Object.values(error.errors)[0]?.[0] : null;
        showMessage(firstError || error.message || t('errorOccurred'), 'error');
        submitButton.disabled = false;
        submitButton.textContent = t('confirmOrder');
    }
}

async function loadOrders() {
    if (!currentUser) {
        showAuth('login');
        return;
    }
    showView('orders');
    currentView = 'orders';
    currentOrderId = null;
    recordInternalHistory({ view: 'orders' });
    if (isAdminUser()) {
        document.querySelector('#orders-view').innerHTML = `
            <div class="empty-state cart-empty">
                <div class="empty-icon">🛡️</div>
                <h1>${t('adminPurchaseBlockedShort')}</h1>
                <p>${escapeHtml(t('adminPurchaseBlocked'))}</p>
                <button class="button" id="admin-open-orders">${t('adminGoToPanel')}</button>
            </div>
        `;
        document.querySelector('#admin-open-orders')?.addEventListener('click', () => loadAdminView('orders'));
        return;
    }
    document.querySelector('#orders-view').innerHTML = `<div class="center-loading"><div class="spinner"></div><p>${t('orderLoading')}</p></div>`;
    try {
        const data = await api('/orders');
        const orders = data.orders || [];
        document.querySelector('#orders-view').innerHTML = `
            <div class="cart-heading">
                <span class="section-kicker">${t('account')}</span>
                <h1>${t('myOrders')}</h1>
            </div>
            ${orders.length ? orders.map(order => `
                <article class="order-card">
                    <div>
                        <h2>${t('orderNumber', { id: order.id })}</h2>
                        <p class="order-meta">
                            <span>${t('status')}: <span class="status-badge">${escapeHtml(translateOrderStatus(order.status))}</span></span>
                            ${order.payment?.payment_method ? `<span>${escapeHtml(translatePaymentMethod(order.payment.payment_method))}</span>` : ''}
                        </p>
                    </div>
                    <strong>${formatPrice(order.total)} ${t('currency')}</strong>
                    <button class="button button-small" data-order-id="${order.id}">${t('orderDetails')}</button>
                </article>
            `).join('') : `
                <div class="empty-state cart-empty">
                    <div class="empty-icon">📦</div>
                    <h2>${t('noOrders')}</h2>
                    <p>${t('orderEmptyText')}</p>
                    <button class="button" data-view="products">${t('browse')}</button>
                </div>
            `}
        `;
        document.querySelectorAll('[data-order-id]').forEach(button => {
            button.addEventListener('click', () => loadOrder(button.dataset.orderId));
        });
    } catch (error) {
        if (error.status === 401) {
            currentUser = null;
            renderAuth();
            showAuth('login');
            return;
        }
        showMessage(error.message || t('orderLoadError'), 'error');
        document.querySelector('#orders-view').innerHTML = `
            <div class="empty-state cart-empty">
                <h2>${t('orderLoadError')}</h2>
                <p>${escapeHtml(error.message || t('errorOccurred'))}</p>
                <button class="button" id="retry-orders">${t('retry')}</button>
            </div>
        `;
        document.querySelector('#retry-orders').addEventListener('click', loadOrders);
    }
}

async function loadOrder(orderId) {
    if (!currentUser) {
        showAuth('login');
        return;
    }
    showView('orders');
    currentView = 'order-detail';
    currentOrderId = orderId;
    recordInternalHistory({ view: 'order-detail', orderId: Number(orderId) });
    if (isAdminUser()) {
        document.querySelector('#orders-view').innerHTML = `
            <div class="empty-state cart-empty">
                <div class="empty-icon">🛡️</div>
                <h1>${t('adminPurchaseBlockedShort')}</h1>
                <p>${escapeHtml(t('adminPurchaseBlocked'))}</p>
                <button class="button" id="admin-open-orders">${t('adminGoToPanel')}</button>
            </div>
        `;
        document.querySelector('#admin-open-orders')?.addEventListener('click', () => loadAdminView('orders'));
        return;
    }
    document.querySelector('#orders-view').innerHTML = `<div class="center-loading"><div class="spinner"></div><p>${t('orderDetailsLoading')}</p></div>`;
    try {
        const data = await api('/orders/' + orderId);
        const order = data.order;
        const cityParts = [order.address?.city, order.address?.district].filter(Boolean).join(' - ');
        document.querySelector('#orders-view').innerHTML = `
            <button class="back-button" id="back-orders">→ ${t('backToOrders')}</button>
            ${latestEmailStatus ? `
                <div class="email-confirmation-preview ${latestEmailStatus.mode === 'preview' ? 'preview' : ''}">
                    <strong>${latestEmailStatus.mode === 'preview' ? t('emailPreviewTitle') : t('emailSent')}</strong>
                    <p>${escapeHtml(latestEmailStatus.message || (latestEmailStatus.mode === 'preview' ? t('emailPreview') : t('emailSent')))}</p>
                </div>
            ` : ''}
            <div class="cart-heading">
                <span class="section-kicker">${t('orderNumber', { id: order.id })} • ${escapeHtml(translateOrderStatus(order.status))}</span>
                <h1>${t('orderDetailsTitle')}</h1>
            </div>
            <section class="order-detail">
                <div>
                    <h2>${t('items')}</h2>
                    ${(order.items || []).map(item => `
                        <p>
                            <span>${escapeHtml(item.product?.name || t('product'))} × ${item.quantity}</span>
                            <strong>${formatPrice(Number(item.price) * item.quantity)} ${t('currency')}</strong>
                        </p>
                    `).join('')}
                </div>
                <div>
                    <h2>${t('deliveryPayment')}</h2>
                    <p><span>${t('recipient')}</span><strong>${escapeHtml(order.address?.recipient_name || '-')}</strong></p>
                    <p><span>${t('address')}</span><strong>${escapeHtml(cityParts || '-')}</strong></p>
                    <p><span>${t('street')}</span><strong>${escapeHtml(order.address?.address_line || '-')}</strong></p>
                    <p><span>${t('phone')}</span><strong>${escapeHtml(order.address?.phone || '-')}</strong></p>
                    <p><span>${t('payment')}</span><strong>${escapeHtml(translatePaymentMethod(order.payment?.payment_method))}</strong></p>
                    ${order.payment?.transaction_id ? `<p><span>${t('bankTransferReference')}</span><strong>${escapeHtml(order.payment.transaction_id)}</strong></p>` : ''}
                </div>
            </section>
            <div class="order-pricing-breakdown">
                ${order.coupon_code ? `<p><span>${t('couponCode')}: ${escapeHtml(order.coupon_code)}</span></p>` : ''}
                <p><span>${t('discount')}</span><strong>− ${formatPrice(order.discount_amount || 0)} ${t('currency')}</strong></p>
                <p><span>${t('tax')}</span><strong>${formatPrice(order.tax_amount || 0)} ${t('currency')}</strong></p>
            </div>
            <strong class="order-total">${t('orderTotal')} ${formatPrice(order.total)} ${t('currency')}</strong>
        `;
        document.querySelector('#back-orders').addEventListener('click', loadOrders);
    } catch (error) {
        if (error.status === 401) {
            currentUser = null;
            renderAuth();
            showAuth('login');
            return;
        }
        showMessage(error.message || t('errorOccurred'), 'error');
        document.querySelector('#orders-view').innerHTML = `
            <div class="empty-state cart-empty">
                <h2>${t('errorOccurred')}</h2>
                <p>${escapeHtml(error.message || t('errorOccurred'))}</p>
                <button class="button" id="back-orders-error">${t('backToOrders')}</button>
            </div>
        `;
        document.querySelector('#back-orders-error').addEventListener('click', loadOrders);
    }
}

function adminPermissionLabel(permission) {
    const labels = {
        'admin.access': 'permissionAdminAccess',
        'manage-users': 'permissionManageUsers',
        'manage-products': 'permissionManageProducts',
        'manage-orders': 'permissionManageOrders',
    };
    return labels[permission] ? t(labels[permission]) : permission;
}

function formatDateTime(value) {
    if (!value) return '—';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat(currentLanguage === 'ar' ? 'ar-YE' : 'en-GB', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);
}

function adminActivityActionLabel(action) {
    const map = {
        'product.created': 'activityActionProductCreated',
        'product.updated': 'activityActionProductUpdated',
        'order.status.updated': 'activityActionOrderStatus',
        'coupon.created': 'activityActionCouponCreated',
        'coupon.updated': 'activityActionCouponUpdated',
        'coupon.deleted': 'activityActionCouponDeleted',
        'pricing.updated': 'activityActionPricingUpdated',
        'user.role.updated': 'activityActionUserRole',
        'role.permissions.updated': 'activityActionRolePermissions',
    };
    return map[action] ? t(map[action]) : (action || '—');
}

function renderAdminSectionIntro(titleKey, descKey, icon = '') {
    return `
        <div class="admin-section-intro">
            ${icon ? `<span class="admin-section-icon" aria-hidden="true">${icon}</span>` : ''}
            <div>
                <h2>${t(titleKey)}</h2>
                <p>${t(descKey)}</p>
            </div>
        </div>
    `;
}

function getAdminSections() {
    const permissions = currentUser?.permissions || [];
    return [
        { id: 'overview', label: 'adminOverview', desc: 'adminOverviewDesc', icon: '🧭', permission: 'admin.access' },
        { id: 'products', label: 'adminProducts', desc: 'adminProductsDesc', icon: '📦', permission: 'manage-products' },
        { id: 'orders', label: 'adminOrders', desc: 'adminOrdersDesc', icon: '🧾', permission: 'manage-orders' },
        { id: 'coupons', label: 'couponsAdmin', desc: 'adminCouponsDesc', icon: '🎟️', permission: 'manage-products' },
        { id: 'settings', label: 'adminSettings', desc: 'adminSettingsDesc', icon: '🏦', permission: 'manage-products' },
        { id: 'users', label: 'adminUsers', desc: 'adminUsersDesc', icon: '👥', permission: 'manage-users' },
        { id: 'roles', label: 'adminRoles', desc: 'adminRolesDesc', icon: '🛡️', permission: 'manage-users' },
        { id: 'activity', label: 'adminActivity', desc: 'adminActivityDesc', icon: '📜', permission: 'admin.access' },
    ].filter(item => permissions.includes(item.permission));
}

function renderActivityRows(logs, emptyKey = 'activityEmpty') {
    if (!logs.length) {
        return `<tr><td colspan="4">${t(emptyKey)}</td></tr>`;
    }
    return logs.map(log => {
        const actorName = log.user?.name || t('activitySystem');
        const actorEmail = log.user?.email || '';
        return `
            <tr>
                <td>
                    <div class="activity-actor">
                        <strong>${escapeHtml(actorName)}</strong>
                        ${actorEmail ? `<small>${escapeHtml(actorEmail)}</small>` : ''}
                    </div>
                </td>
                <td>
                    <div class="activity-details">
                        <span class="activity-badge">${escapeHtml(adminActivityActionLabel(log.action))}</span>
                        <p>${escapeHtml(log.description || '')}</p>
                        ${log.subject ? `<small class="activity-subject">${escapeHtml(log.subject)}</small>` : ''}
                    </div>
                </td>
                <td class="activity-when">${escapeHtml(formatDateTime(log.created_at))}</td>
                <td class="activity-ip"><code>${escapeHtml(log.ip_address || '—')}</code></td>
            </tr>
        `;
    }).join('');
}

function renderAdminOverview(sections, activityData) {
    const cards = sections.filter(item => item.id !== 'overview');
    const recentLogs = (activityData?.logs || []).slice(0, 5);
    return `
        ${renderAdminSectionIntro('adminSectionsTitle', 'adminOverviewDesc', '🧭')}
        <div class="admin-overview-grid">
            ${cards.map(item => `
                <article class="admin-overview-card">
                    <div class="admin-overview-card-head">
                        <span class="admin-section-icon" aria-hidden="true">${item.icon}</span>
                        <h3>${t(item.label)}</h3>
                    </div>
                    <p>${t(item.desc)}</p>
                    <button class="button button-secondary button-small" type="button" data-admin-section="${item.id}">
                        ${t('openSection')}
                    </button>
                </article>
            `).join('')}
        </div>
        <div class="admin-role-card admin-recent-activity">
            <div class="admin-recent-header">
                <div>
                    <h2>${t('adminRecentActivity')}</h2>
                    <p>${t('adminActivityDesc')}</p>
                </div>
                <button class="button button-secondary button-small" type="button" data-admin-section="activity">
                    ${t('viewAllActivity')}
                </button>
            </div>
            <div class="admin-table-wrap">
                <table class="admin-table admin-activity-table">
                    <thead>
                        <tr>
                            <th>${t('activityWho')}</th>
                            <th>${t('activityWhat')}</th>
                            <th>${t('activityWhen')}</th>
                            <th>${t('activityIp')}</th>
                        </tr>
                    </thead>
                    <tbody>${renderActivityRows(recentLogs)}</tbody>
                </table>
            </div>
        </div>
    `;
}

function renderAdminProductSection(data) {
    adminProducts = data.products?.data || [];
    adminCategories = data.categories || [];
    adminBrands = data.brands || [];
    return `
        ${renderAdminSectionIntro('adminProducts', 'adminProductsDesc', '📦')}
        <form class="admin-product-form" id="admin-product-form">
            <input id="admin-product-id" type="hidden">
            <h2 id="admin-product-form-title">${t('newProduct')}</h2>
            <div class="admin-form-grid">
                <label>${t('productName')}<input id="admin-product-name" required maxlength="255"></label>
                <label>${t('category')}
                    <select id="admin-product-category" required>
                        ${adminCategories.map(category => `<option value="${category.id}">${escapeHtml(translateCategory(category.name))}</option>`).join('')}
                    </select>
                </label>
                <label>${t('brand')}
                    <select id="admin-product-brand">
                        <option value="">—</option>
                        ${adminBrands.map(brand => `<option value="${brand.id}">${escapeHtml(brand.name)}</option>`).join('')}
                    </select>
                </label>
                <label>${t('imagePath')}<input id="admin-product-image" maxlength="2048"></label>
                <label>${t('sellingPrice')}<input id="admin-product-price" type="number" min="0" step="0.01" required></label>
                <label>${t('purchasePrice')}<input id="admin-product-cost" type="number" min="0" step="0.01"></label>
                <label>${t('stockQuantity')}<input id="admin-product-quantity" type="number" min="0" step="1" required></label>
                <label class="admin-checkbox">${t('active')}<input id="admin-product-active" type="checkbox" checked></label>
            </div>
            <label>${t('description')}<textarea id="admin-product-description" rows="2"></textarea></label>
            <div class="admin-actions">
                <button class="button" type="submit">${t('saveProduct')}</button>
                <button class="button button-secondary" type="button" id="admin-product-reset">${t('cancelEdit')}</button>
            </div>
        </form>
        <div class="admin-table-wrap">
            <table class="admin-table">
                <thead><tr><th>${t('productName')}</th><th>${t('category')}</th><th>${t('stockQuantity')}</th><th>${t('active')}</th><th></th></tr></thead>
                <tbody>
                    ${adminProducts.length ? adminProducts.map(product => `
                        <tr>
                            <td>${escapeHtml(product.name)}</td>
                            <td>${escapeHtml(translateCategory(product.category?.name))}</td>
                            <td>${product.quantity}</td>
                            <td>${product.is_active ? t('active') : t('deactivate')}</td>
                            <td class="admin-row-actions">
                                <button class="button button-small" type="button" data-admin-edit-product="${product.id}">${t('edit')}</button>
                                <button class="button button-secondary button-small" type="button" data-admin-toggle-product="${product.id}">
                                    ${product.is_active ? t('deactivate') : t('activate')}
                                </button>
                            </td>
                        </tr>
                    `).join('') : `<tr><td colspan="5">${t('noAdminProducts')}</td></tr>`}
                </tbody>
            </table>
        </div>
    `;
}

function resetAdminProductForm() {
    const form = document.querySelector('#admin-product-form');
    if (!form) return;
    form.reset();
    document.querySelector('#admin-product-id').value = '';
    document.querySelector('#admin-product-active').checked = true;
    document.querySelector('#admin-product-form-title').textContent = t('newProduct');
}

function populateAdminProductForm(product) {
    document.querySelector('#admin-product-id').value = product.id;
    document.querySelector('#admin-product-name').value = product.name || '';
    document.querySelector('#admin-product-category').value = product.category_id;
    document.querySelector('#admin-product-brand').value = product.brand_id || '';
    document.querySelector('#admin-product-image').value = product.image_path || '';
    document.querySelector('#admin-product-price').value = product.selling_price;
    document.querySelector('#admin-product-cost').value = product.purchase_price || 0;
    document.querySelector('#admin-product-quantity').value = product.quantity;
    document.querySelector('#admin-product-active').checked = Boolean(product.is_active);
    document.querySelector('#admin-product-description').value = product.description || '';
    document.querySelector('#admin-product-form-title').textContent = t('editProduct');
    document.querySelector('#admin-product-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderAdminUsers(data) {
    return `
        ${renderAdminSectionIntro('adminUsers', 'adminUsersDesc', '👥')}
        <div class="admin-table-wrap">
            <table class="admin-table">
                <thead><tr><th>${t('name')}</th><th>${t('email')}</th><th>${t('role')}</th><th>${t('adminUsers')}</th></tr></thead>
                <tbody>
                    ${data.users.length ? data.users.map(user => `
                        <tr>
                            <td>${escapeHtml(user.name)} ${user.is_primary_admin ? `<span class="primary-badge">${t('primaryAdmin')}</span>` : ''}</td>
                            <td>${escapeHtml(user.email)}</td>
                            <td>
                                <select data-admin-user-role="${user.id}" ${user.is_primary_admin ? 'disabled' : ''}>
                                    <option value="" ${user.role_id ? '' : 'selected'} disabled>—</option>
                                    ${data.roles.map(role => `<option value="${role.id}" ${Number(user.role_id) === role.id ? 'selected' : ''}>${escapeHtml(translateRole(role.name))}</option>`).join('')}
                                </select>
                            </td>
                            <td><button class="button button-small" type="button" data-admin-save-user="${user.id}" ${user.is_primary_admin ? 'disabled' : ''}>${t('assignRole')}</button></td>
                        </tr>
                    `).join('') : `<tr><td colspan="4">${t('noUsers')}</td></tr>`}
                </tbody>
            </table>
        </div>
    `;
}

function renderAdminRoles(data) {
    return `
        ${renderAdminSectionIntro('adminRoles', 'adminRolesDesc', '🛡️')}
        <div class="admin-roles-grid">
            ${data.roles.map(role => {
                const assigned = new Set(role.permissions.map(permission => permission.id));
                return `
                    <form class="admin-role-card" data-admin-role-form="${role.id}">
                        <h2>${escapeHtml(translateRole(role.name))}</h2>
                        <p>${escapeHtml(translateRoleDescription(role.name, role.description))}</p>
                        <div class="permission-list">
                            ${data.permissions.map(permission => `
                                <label class="admin-checkbox">
                                    ${escapeHtml(adminPermissionLabel(permission.permission_name))}
                                    <input type="checkbox" name="permission_ids" value="${permission.id}"
                                        ${assigned.has(permission.id) ? 'checked' : ''}
                                        ${role.name === 'admin' && ['admin.access', 'manage-users'].includes(permission.permission_name) ? 'disabled' : ''}>
                                </label>
                            `).join('')}
                        </div>
                        <button class="button" type="submit">${t('savePermissions')}</button>
                    </form>
                `;
            }).join('')}
        </div>
    `;
}

function renderAdminOrders(data) {
    const statuses = ['pending', 'processing', 'shipped', 'completed', 'cancelled'];
    const statusLabels = {
        pending: t('pending'),
        processing: t('processingStatus'),
        shipped: t('shipped'),
        completed: t('completed'),
        cancelled: t('cancelled'),
    };
    return `
        ${renderAdminSectionIntro('adminOrders', 'adminOrdersDesc', '🧾')}
        <div class="admin-orders">
            ${data.orders.data.length ? data.orders.data.map(order => {
                const cityParts = [order.address?.city, order.address?.district].filter(Boolean).join(' - ');
                return `
                <article class="admin-order-card">
                    <div class="admin-order-heading">
                        <div>
                            <strong>${t('orderNumber', { id: order.id })}</strong>
                            <span class="status-badge">${escapeHtml(statusLabels[order.status] || order.status)}</span>
                        </div>
                        <span>${escapeHtml(order.user?.name || '')} · ${formatPrice(order.total)} ${t('currency')}</span>
                    </div>
                    <p>${(order.items || []).map(item => `${escapeHtml(item.product?.name || t('product'))} × ${item.quantity}`).join(' · ')}</p>
                    <div class="admin-order-meta">
                        <span><strong>${t('orderCustomer')}:</strong> ${escapeHtml(order.user?.email || '—')}</span>
                        ${cityParts ? `<span><strong>${t('orderAddress')}:</strong> ${escapeHtml(cityParts)}</span>` : ''}
                        <span><strong>${t('orderPayment')}:</strong> ${escapeHtml(translatePaymentMethod(order.payment?.payment_method))}</span>
                        ${order.payment?.transaction_id ? `<span><strong>${t('orderReference')}:</strong> <code>${escapeHtml(order.payment.transaction_id)}</code></span>` : ''}
                    </div>
                    <div class="admin-actions">
                        <label>${t('orderStatus')}
                            <select data-admin-order-status="${order.id}">
                                ${statuses.map(status => `<option value="${status}" ${order.status === status ? 'selected' : ''}>${statusLabels[status]}</option>`).join('')}
                            </select>
                        </label>
                        <button class="button button-small" type="button" data-admin-save-order="${order.id}">${t('saveStatus')}</button>
                    </div>
                </article>
            `;
            }).join('') : `<p class="empty-state">${t('noAdminOrders')}</p>`}
        </div>
    `;
}

function renderAdminCoupons(data) {
    adminCoupons = data.coupons || [];
    return `
        ${renderAdminSectionIntro('couponsAdmin', 'adminCouponsDesc', '🎟️')}
        <div class="admin-pricing-grid">
            <form class="admin-role-card" id="admin-coupon-form">
                <h2>${t('couponCreate')}</h2>
                <div class="form-grid">
                    <label>${t('couponCode')}<input name="code" maxlength="64" required></label>
                    <label>${t('couponType')}
                        <select name="type"><option value="percent">${t('couponPercent')}</option><option value="fixed">${t('couponFixed')}</option></select>
                    </label>
                    <label>${t('couponValue')}<input name="value" type="number" min="0" step="0.01" required></label>
                    <label class="admin-checkbox">${t('activeStatus')}<input name="is_active" type="checkbox" value="1" checked></label>
                </div>
                <button type="submit" class="button">${t('couponCreate')}</button>
            </form>
            <div class="admin-role-card admin-coupons-list">
                <h2>${t('couponsListTitle')}</h2>
                <div class="admin-table-wrap">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>${t('couponCodeHeader')}</th>
                                <th>${t('couponDiscountHeader')}</th>
                                <th>${t('couponStatusHeader')}</th>
                                <th>${t('couponActionsHeader')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${adminCoupons.length ? adminCoupons.map(coupon => `
                                <tr>
                                    <td><code class="coupon-code-pill">${escapeHtml(coupon.code)}</code></td>
                                    <td>${escapeHtml(coupon.type === 'fixed' ? `${formatPrice(coupon.value)} ${t('currency')}` : `${coupon.value}%`)}</td>
                                    <td><span class="status-badge ${coupon.is_active ? 'status-active' : 'status-inactive'}">${coupon.is_active ? t('activeStatus') : t('inactiveStatus')}</span></td>
                                    <td class="admin-row-actions">
                                        <button type="button" class="button button-small ${coupon.is_active ? 'button-secondary' : ''}" data-coupon-toggle="${coupon.id}">
                                            ${coupon.is_active ? t('deactivateCoupon') : t('activateCoupon')}
                                        </button>
                                        <button type="button" class="button button-secondary button-small" data-coupon-delete="${coupon.id}">${t('deleteCoupon')}</button>
                                    </td>
                                </tr>
                            `).join('') : `<tr><td colspan="4">${t('noCoupons')}</td></tr>`}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderAdminSettings(data) {
    return `
        ${renderAdminSectionIntro('taxAndBankSettings', 'adminSettingsDesc', '🏦')}
        <form class="admin-product-form" id="admin-settings-form">
            <div class="admin-settings-grid">
                <div class="admin-settings-block">
                    <h3>${t('taxRateSetting')}</h3>
                    <p class="admin-field-hint">${t('taxRateSectionHint')}</p>
                    <label>${t('taxRateSetting')} (%)
                        <input id="admin-tax-rate" name="tax_rate" type="number" min="0" max="100" step="0.01" required value="${escapeHtml(data.tax_rate)}">
                    </label>
                </div>
                <div class="admin-settings-block">
                    <h3>${t('bankDetailsSection')}</h3>
                    <p class="admin-field-hint">${t('bankDetailsSectionHint')}</p>
                    <div class="admin-form-grid">
                        <label>${t('bankName')}
                            <input id="admin-bank-name" name="bank_name" type="text" maxlength="255" value="${escapeHtml(data.bank_name || '')}">
                        </label>
                        <label>${t('accountHolder')}
                            <input id="admin-bank-account-name" name="bank_account_name" type="text" maxlength="255" value="${escapeHtml(data.bank_account_name || '')}">
                        </label>
                    </div>
                    <label>${t('ibanNumber')}
                        <input id="admin-bank-iban" name="bank_iban" type="text" maxlength="255" dir="ltr" value="${escapeHtml(data.bank_iban || '')}" placeholder="YE00 0000 0000 0000 0000 0000 0000">
                        <small class="admin-field-hint">${t('bankIbanHint')}</small>
                    </label>
                </div>
            </div>
            <div class="admin-actions">
                <button type="submit" class="button">${t('saveSettings')}</button>
            </div>
        </form>
    `;
}

function renderAdminActivity(data) {
    adminActivityLogs = data.logs || [];
    const query = adminActivityQuery.trim().toLowerCase();
    const filtered = query ? adminActivityLogs.filter(log => {
        const haystack = [
            log.user?.name,
            log.user?.email,
            log.action,
            adminActivityActionLabel(log.action),
            log.description,
            log.subject,
            log.ip_address,
        ].filter(Boolean).join(' ').toLowerCase();
        return haystack.includes(query);
    }) : adminActivityLogs;
    return `
        ${renderAdminSectionIntro('adminActivity', 'adminActivityDesc', '📜')}
        <div class="admin-activity-toolbar">
            <input type="search" id="admin-activity-filter" value="${escapeHtml(adminActivityQuery)}" placeholder="${escapeHtml(t('activityFilterPlaceholder'))}">
            <button type="button" class="button button-secondary button-small" id="admin-activity-refresh">${t('refresh')}</button>
        </div>
        <div class="admin-table-wrap">
            <table class="admin-table admin-activity-table">
                <thead>
                    <tr>
                        <th>${t('activityWho')}</th>
                        <th>${t('activityWhat')}</th>
                        <th>${t('activityWhen')}</th>
                        <th>${t('activityIp')}</th>
                    </tr>
                </thead>
                <tbody id="admin-activity-tbody">${renderActivityRows(filtered, adminActivityLogs.length ? 'activityNoMatches' : 'activityEmpty')}</tbody>
            </table>
        </div>
    `;
}

function bindAdminCouponEvents() {
    document.querySelector('#admin-coupon-form')?.addEventListener('submit', async event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        try {
            const values = Object.fromEntries(form.entries());
            values.is_active = form.get('is_active') ? true : false;
            await api('/admin/coupons', {
                method: 'POST',
                body: JSON.stringify(values),
            });
            showMessage(t('saveSuccess'));
            await loadAdminView('coupons');
        } catch (error) {
            showMessage(error.errors?.code?.[0] || error.message || t('saveError'), 'error');
        }
    });
    document.querySelectorAll('[data-coupon-toggle]').forEach(button => {
        button.addEventListener('click', async () => {
            const coupon = adminCoupons.find(item => item.id === Number(button.dataset.couponToggle));
            if (!coupon) return;
            try {
                await api(`/admin/coupons/${coupon.id}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ is_active: !Boolean(coupon.is_active) }),
                });
                showMessage(t('saveSuccess'));
                await loadAdminView('coupons');
            } catch (error) {
                showMessage(error.message || t('saveError'), 'error');
            }
        });
    });
    document.querySelectorAll('[data-coupon-delete]').forEach(button => {
        button.addEventListener('click', async () => {
            if (!window.confirm(t('deleteCoupon') + '?')) return;
            try {
                await api(`/admin/coupons/${button.dataset.couponDelete}`, { method: 'DELETE' });
                showMessage(t('couponDeleted'));
                await loadAdminView('coupons');
            } catch (error) {
                showMessage(error.message || t('saveError'), 'error');
            }
        });
    });
}

function bindAdminSettingsEvents() {
    document.querySelector('#admin-settings-form')?.addEventListener('submit', async event => {
        event.preventDefault();
        const payload = {
            tax_rate: Number(document.querySelector('#admin-tax-rate').value),
            bank_name: document.querySelector('#admin-bank-name').value.trim(),
            bank_account_name: document.querySelector('#admin-bank-account-name').value.trim(),
            bank_iban: document.querySelector('#admin-bank-iban').value.trim(),
        };
        try {
            await api('/admin/pricing', {
                method: 'PUT',
                body: JSON.stringify(payload),
            });
            showMessage(t('saveSuccess'));
            await loadAdminView('settings');
        } catch (error) {
            showMessage(error.message || t('saveError'), 'error');
        }
    });
}

function bindAdminActivityEvents() {
    document.querySelector('#admin-activity-refresh')?.addEventListener('click', () => loadAdminView('activity'));
    document.querySelector('#admin-activity-filter')?.addEventListener('input', event => {
        adminActivityQuery = event.target.value;
        const query = adminActivityQuery.trim().toLowerCase();
        const filtered = query ? adminActivityLogs.filter(log => {
            const haystack = [
                log.user?.name,
                log.user?.email,
                log.action,
                adminActivityActionLabel(log.action),
                log.description,
                log.subject,
                log.ip_address,
            ].filter(Boolean).join(' ').toLowerCase();
            return haystack.includes(query);
        }) : adminActivityLogs;
        const tbody = document.querySelector('#admin-activity-tbody');
        if (tbody) tbody.innerHTML = renderActivityRows(filtered, adminActivityLogs.length ? 'activityNoMatches' : 'activityEmpty');
    });
}

async function loadAdminView(section = currentAdminSection) {
    if (!currentUser?.permissions?.includes('admin.access')) {
        showMessage(t('adminForbidden'), 'error');
        return loadProducts();
    }

    if (section === 'pricing') section = 'settings';
    const sections = getAdminSections();
    if (!sections.some(item => item.id === section)) section = sections[0]?.id || 'overview';
    currentAdminSection = section;
    showView('admin');
    recordInternalHistory({ view: 'admin', adminSection: section });
    setLoading('#admin-view');

    const endpoints = {
        overview: '/admin/activity',
        products: '/admin/products',
        users: '/admin/users',
        roles: '/admin/roles',
        orders: '/admin/orders',
        coupons: '/admin/pricing',
        settings: '/admin/pricing',
        activity: '/admin/activity',
    };
    try {
        const sectionRequest = section === 'overview'
            ? api(endpoints[section]).catch(() => ({ logs: [] }))
            : api(endpoints[section]);
        const [stats, sectionData] = await Promise.all([
            api('/admin/dashboard'),
            sectionRequest,
        ]);
        let content = '';
        if (section === 'overview') content = renderAdminOverview(sections, sectionData);
        if (section === 'products') content = renderAdminProductSection(sectionData);
        if (section === 'users') content = renderAdminUsers(sectionData);
        if (section === 'roles') content = renderAdminRoles(sectionData);
        if (section === 'orders') content = renderAdminOrders(sectionData);
        if (section === 'coupons') content = renderAdminCoupons(sectionData);
        if (section === 'settings') content = renderAdminSettings(sectionData);
        if (section === 'activity') content = renderAdminActivity(sectionData);

        document.querySelector('#admin-view').innerHTML = `
            <div class="admin-heading">
                <div><span class="section-kicker">${t('adminOverview')}</span><h1>${t('adminTitle')}</h1></div>
            </div>
            <div class="admin-stats">
                <article><span>${t('adminUsersCount')}</span><strong>${stats.users}</strong></article>
                <article><span>${t('adminProductsCount')}</span><strong>${stats.products}</strong></article>
                <article><span>${t('activeProducts')}</span><strong>${stats.active_products}</strong></article>
                <article><span>${t('adminOrdersCount')}</span><strong>${stats.orders}</strong></article>
                <article><span>${t('pendingOrders')}</span><strong>${stats.pending_orders}</strong></article>
            </div>
            <nav class="admin-tabs" aria-label="${t('adminTitle')}">
                ${sections.map(item => `<button class="button ${item.id === section ? '' : 'button-secondary'}" type="button" data-admin-section="${item.id}">${t(item.label)}</button>`).join('')}
            </nav>
            <section class="admin-content">${content}</section>
        `;

        document.querySelectorAll('[data-admin-section]').forEach(button => {
            button.addEventListener('click', () => loadAdminView(button.dataset.adminSection));
        });
        if (section === 'products') bindAdminProductEvents();
        if (section === 'users') bindAdminUserEvents();
        if (section === 'roles') bindAdminRoleEvents();
        if (section === 'orders') bindAdminOrderEvents();
        if (section === 'coupons') bindAdminCouponEvents();
        if (section === 'settings') bindAdminSettingsEvents();
        if (section === 'activity') bindAdminActivityEvents();
    } catch (error) {
        if (error.status === 401) {
            currentUser = null;
            renderAuth();
            showAuth('login');
            return;
        }
        document.querySelector('#admin-view').innerHTML = `
            <div class="empty-state">
                <h1>${t('adminLoadError')}</h1>
                <p>${escapeHtml(error.message || t('errorOccurred'))}</p>
                <button class="button" id="admin-retry">${t('retry')}</button>
            </div>
        `;
        document.querySelector('#admin-retry').addEventListener('click', () => loadAdminView(section));
    }
}

function bindAdminProductEvents() {
    document.querySelector('#admin-product-reset').addEventListener('click', resetAdminProductForm);
    document.querySelector('#admin-product-form').addEventListener('submit', async event => {
        event.preventDefault();
        const productId = document.querySelector('#admin-product-id').value;
        const payload = {
            name: document.querySelector('#admin-product-name').value.trim(),
            category_id: Number(document.querySelector('#admin-product-category').value),
            brand_id: document.querySelector('#admin-product-brand').value || null,
            image_path: document.querySelector('#admin-product-image').value.trim() || null,
            selling_price: Number(document.querySelector('#admin-product-price').value),
            purchase_price: Number(document.querySelector('#admin-product-cost').value || 0),
            quantity: Number(document.querySelector('#admin-product-quantity').value),
            is_active: document.querySelector('#admin-product-active').checked,
            description: document.querySelector('#admin-product-description').value.trim() || null,
        };
        try {
            await api(productId ? `/admin/products/${productId}` : '/admin/products', {
                method: productId ? 'PATCH' : 'POST',
                body: JSON.stringify(payload),
            });
            showMessage(t('saveSuccess'));
            await loadAdminView('products');
        } catch (error) {
            showMessage(error.message || t('saveError'), 'error');
        }
    });
    document.querySelectorAll('[data-admin-edit-product]').forEach(button => {
        button.addEventListener('click', () => {
            const product = adminProducts.find(item => item.id === Number(button.dataset.adminEditProduct));
            if (product) populateAdminProductForm(product);
        });
    });
    document.querySelectorAll('[data-admin-toggle-product]').forEach(button => {
        button.addEventListener('click', async () => {
            const product = adminProducts.find(item => item.id === Number(button.dataset.adminToggleProduct));
            if (!product) return;
            try {
                await api(`/admin/products/${product.id}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ is_active: !product.is_active }),
                });
                await loadAdminView('products');
            } catch (error) {
                showMessage(error.message || t('saveError'), 'error');
            }
        });
    });
}

function bindAdminUserEvents() {
    document.querySelectorAll('[data-admin-save-user]').forEach(button => {
        button.addEventListener('click', async () => {
            const userId = button.dataset.adminSaveUser;
            const roleId = Number(document.querySelector(`[data-admin-user-role="${userId}"]`).value);
            try {
                await api(`/admin/users/${userId}/role`, {
                    method: 'PATCH',
                    body: JSON.stringify({ role_id: roleId }),
                });
                showMessage(t('saveSuccess'));
                await loadAdminView('users');
            } catch (error) {
                showMessage(error.errors?.role_id?.[0] || error.message || t('saveError'), 'error');
            }
        });
    });
}

function bindAdminRoleEvents() {
    document.querySelectorAll('[data-admin-role-form]').forEach(form => {
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const roleId = form.dataset.adminRoleForm;
            const permissionIds = Array.from(form.querySelectorAll('input[name="permission_ids"]:checked'))
                .map(input => Number(input.value));
            try {
                await api(`/admin/roles/${roleId}/permissions`, {
                    method: 'PUT',
                    body: JSON.stringify({ permission_ids: permissionIds }),
                });
                showMessage(t('saveSuccess'));
                await loadAdminView('roles');
            } catch (error) {
                showMessage(error.errors?.permission_ids?.[0] || error.message || t('saveError'), 'error');
            }
        });
    });
}

function bindAdminOrderEvents() {
    document.querySelectorAll('[data-admin-save-order]').forEach(button => {
        button.addEventListener('click', async () => {
            const orderId = button.dataset.adminSaveOrder;
            const status = document.querySelector(`[data-admin-order-status="${orderId}"]`).value;
            try {
                await api(`/admin/orders/${orderId}`, {
                    method: 'PATCH',
                    body: JSON.stringify({ status }),
                });
                showMessage(t('saveSuccess'));
                await loadAdminView('orders');
            } catch (error) {
                showMessage(error.message || t('saveError'), 'error');
            }
        });
    });
}

document.addEventListener('click', event => {
    const actionButton = event.target.closest('[data-action]');
    if (actionButton?.dataset.action === 'browse') {
        browseCatalog();
        return;
    }

    const viewButton = event.target.closest('[data-view]');
    if (viewButton) {
        const view = viewButton.dataset.view;
        if (view === 'products') loadProducts();
        if (view === 'cart') loadCart();
        if (view === 'orders') loadOrders();
        if (view === 'admin') loadAdminView();
    }

    const authButton = event.target.closest('[data-auth]');
    if (authButton) showAuth(authButton.dataset.auth);
});

document.querySelector('#menu-button').addEventListener('click', event => {
    event.stopPropagation();
    const menu = document.querySelector('#main-nav');
    menu.classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', menu.classList.contains('open') ? 'true' : 'false');
});

function updateThemeButton() {
    const button = document.querySelector('#theme-toggle');
    const isDark = currentTheme === 'dark';
    button.textContent = isDark ? `☀ ${t('themeLight')}` : `🌙 ${t('themeDark')}`;
    button.setAttribute('aria-label', isDark ? t('themeLight') : t('themeDark'));
    button.setAttribute('aria-pressed', String(isDark));
}

document.querySelector('#theme-toggle').addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = currentTheme;
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    updateThemeButton();
});
updateThemeButton();

function setLanguageMenuOpen(open) {
    const menu = document.querySelector('#language-menu');
    const toggle = document.querySelector('#language-toggle');
    if (!menu || !toggle) return;
    menu.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
}

function updateLanguageChrome() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    document.title = t('appTitle');
    document.querySelector('#brand-button').setAttribute('aria-label', t('backToStore'));
    document.querySelector('#brand-name').textContent = t('appTitle');
    document.querySelector('#menu-button').setAttribute('aria-label', t('openMenu'));
    document.querySelector('#nav-home').textContent = t('navHome');
    document.querySelector('#nav-products').textContent = t('navProducts');
    document.querySelector('#nav-cart-label').textContent = t('navCart');
    const languageToggle = document.querySelector('#language-toggle');
    const languageCurrent = document.querySelector('#language-current');
    const languageMenu = document.querySelector('#language-menu');
    if (languageToggle) {
        languageToggle.setAttribute('aria-label', t('chooseLanguage'));
    }
    if (languageCurrent) {
        languageCurrent.textContent = currentLanguage === 'en' ? 'English' : 'العربية';
    }
    if (languageMenu) {
        languageMenu.setAttribute('aria-label', t('chooseLanguage'));
        languageMenu.querySelectorAll('.language-option').forEach(option => {
            const selected = option.dataset.lang === currentLanguage;
            option.classList.toggle('active', selected);
            option.setAttribute('aria-selected', String(selected));
        });
    }
    document.querySelector('#main-nav').setAttribute('aria-label', t('mainNavigation'));
    updateHistoryButtons();
    updateThemeButton();
    updateBackgroundSettingsLabels();
    renderAssistantWidget();
}

function refreshCurrentView() {
    renderAuth();
    if (currentView === 'comparison') return loadComparisonView();
    if (currentView === 'product-detail' && currentProductId) return loadProduct(currentProductId);
    if (currentView === 'auth') return showAuth(currentAuthMode);
    if (currentView === 'cart') return loadCart();
    if (currentView === 'checkout') return showCheckout();
    if (currentView === 'orders') return loadOrders();
    if (currentView === 'order-detail' && currentOrderId) return loadOrder(currentOrderId);
    if (currentView === 'admin') return loadAdminView(currentAdminSection);
    return loadProducts();
}

document.querySelector('#nav-history-back')?.addEventListener('click', () => navigateInternalHistory(-1));
document.querySelector('#nav-history-forward')?.addEventListener('click', () => navigateInternalHistory(1));

document.querySelector('#language-toggle')?.addEventListener('click', event => {
    event.stopPropagation();
    const menu = document.querySelector('#language-menu');
    if (!menu) return;
    setLanguageMenuOpen(menu.classList.contains('hidden'));
});

document.querySelectorAll('#language-menu .language-option').forEach(option => {
    option.addEventListener('click', () => {
        const nextLanguage = option.dataset.lang === 'en' ? 'en' : 'ar';
        setLanguageMenuOpen(false);
        if (nextLanguage === currentLanguage) return;
        currentLanguage = nextLanguage;
        localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
        updateLanguageChrome();
        refreshCurrentView();
    });
});
updateLanguageChrome();

const backgroundPanel = document.querySelector('#background-settings-panel');
const backgroundPanelToggle = document.querySelector('#background-settings-toggle');
const backgroundPanelClose = document.querySelector('#background-settings-close');

backgroundPanelToggle?.addEventListener('click', () => {
    const opening = backgroundPanel.classList.contains('hidden');
    backgroundPanel.classList.toggle('hidden', !opening);
    backgroundPanelToggle.setAttribute('aria-expanded', String(opening));
});
backgroundPanelClose?.addEventListener('click', () => {
    backgroundPanel.classList.add('hidden');
    backgroundPanelToggle?.setAttribute('aria-expanded', 'false');
});
applyBackgroundSettings();

document.addEventListener('click', event => {
    if (!event.target.closest('#search-form')) hideSearchResults();
    if (!event.target.closest('#language-selector')) setLanguageMenuOpen(false);
});

document.addEventListener('click', event => {
    const menu = document.querySelector('#main-nav');
    const menuButton = document.querySelector('#menu-button');
    if (menu.classList.contains('open') && !menu.contains(event.target) && !menuButton.contains(event.target)) {
        menu.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        setLanguageMenuOpen(false);
        document.querySelector('#main-nav').classList.remove('open');
        document.querySelector('#menu-button').setAttribute('aria-expanded', 'false');
        if (assistantOpen) {
            assistantOpen = false;
            renderAssistantWidget();
        }
    }
});

function assistantNormalizeText(text) {
    const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
    return String(text || '')
        .replace(/[٠-٩]/g, digit => String(arabicDigits.indexOf(digit)))
        .replace(/[٬،]/g, '')
        .toLowerCase()
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .trim();
}

function assistantContainsAny(text, keywords) {
    return keywords.some(keyword => text.includes(assistantNormalizeText(keyword)));
}

function assistantExtractBudgets(text) {
    const values = [];
    const regex = /(\d+(?:[.,]\d+)?)\s*(مليون|الف|الاف|k|m)?/gi;
    let match;
    while ((match = regex.exec(text)) !== null) {
        let num = Number(String(match[1]).replace(/,/g, ''));
        if (!Number.isFinite(num)) continue;
        const unit = (match[2] || '').toLowerCase();
        if (unit === 'مليون' || unit === 'm') num *= 1000000;
        else if (unit === 'الف' || unit === 'الاف' || unit === 'k') num *= 1000;
        if (num >= 50000 && num <= 10000000) values.push(num);
    }
    if (!values.length && assistantContainsAny(text, ['مليون', 'million'])) values.push(1000000);
    if (values.length >= 2 && assistantContainsAny(text, ['بين', 'من', 'الي', 'between', 'to', '-'])) {
        values.sort((a, b) => a - b);
        return { min: values[0], max: values[values.length - 1] };
    }
    if (values.length === 1) {
        if (assistantContainsAny(text, ['فوق', 'اكثر من', 'اعلي من', 'above', 'over'])) {
            return { min: values[0], max: null };
        }
        return { min: null, max: values[0] };
    }
    return { min: null, max: null };
}

function assistantReason(product) {
    const name = String(product.name || '').toLowerCase();
    const isAr = currentLanguage === 'ar';
    if (name.includes('pro max')) return isAr ? 'أعلى أداء وكاميرا وشاشة' : 'Top flagship performance and camera';
    if (name.includes('s26 ultra')) return isAr ? 'ممتاز للتصوير والألعاب والأداء العالي' : 'Great for camera, gaming, and power';
    if (name.includes('18 pro')) return isAr ? 'أداء رائد وتصوير احترافي' : 'Pro camera and flagship chip';
    if (name.includes('iphone 17')) return isAr ? 'توازن رائع بين السعر والأداء' : 'Balanced value and flagship quality';
    if (name.includes('s26+')) return isAr ? 'شاشة كبيرة وبطارية قوية' : 'Large screen and solid battery';
    if (name.includes('a57')) return isAr ? 'خيار اقتصادي للاستخدام اليومي' : 'Budget-friendly daily phone';
    if (name.includes('macbook')) return isAr ? 'ممتاز للدراسة والعمل والبطارية' : 'Great for study, work, and battery';
    if (name.includes('xps')) return isAr ? 'تصميم نحيف وأداء قوي للأعمال' : 'Sleek build for business';
    if (name.includes('thinkbook')) return isAr ? 'أفضل قيمة للدراسة والمكتب' : 'Best value for study and office';
    if (name.includes('airpods max')) return isAr ? 'أعلى جودة صوت وتكامل Apple' : 'Premium sound & Apple ecosystem';
    if (name.includes('bose')) return isAr ? 'راحة وعزل ضوضاء للسفر' : 'Comfort and ANC for travel';
    if (name.includes('sony')) return isAr ? 'أفضل قيمة لعزل الضوضاء' : 'Best value ANC headphones';
    return translateCategory(product.category?.name || product.category || '');
}

async function getAssistantCatalogFallback() {
    if (Array.isArray(assistantCatalogCache) && assistantCatalogCache.length) return assistantCatalogCache;
    try {
        const data = await api('/products');
        assistantCatalogCache = (data.products?.data || []).map(p => ({
            id: p.id,
            name: p.name,
            category: p.category?.name || '',
            brand: p.brand?.name || '',
            selling_price: Number(p.selling_price || 0),
            quantity: Number(p.quantity || 0),
            image_path: p.image_path || '',
        }));
    } catch (_) {
        assistantCatalogCache = [];
    }
    return assistantCatalogCache;
}

async function localSmartAssistantReply(message) {
    const products = await getAssistantCatalogFallback();
    const isAr = currentLanguage === 'ar';
    const text = assistantNormalizeText(message);
    const fmt = value => `${formatPrice(value)} ${t('currency')}`;

    if (assistantContainsAny(text, ['دفع', 'تحويل', 'بنك', 'ايبان', 'كريمي', 'كاش', 'payment', 'bank', 'transfer', 'iban', 'cash'])) {
        try {
            const pricing = await api('/pricing');
            return {
                mode: 'demo',
                reply: isAr
                    ? `نوفر الدفع عند الاستلام أو التحويل البنكي إلى ${pricing.bank_name || 'بنك الكريمي'} (${pricing.bank_account_name || 'Yemen Technology Store'}) — آيبان: ${pricing.bank_iban || 'YE00 0000 0000 0000 0000 0000 0000'}. نسبة الضريبة الحالية ${pricing.tax_rate ?? 5}%.`
                    : `We offer cash on delivery or bank transfer to ${pricing.bank_name || 'بنك الكريمي'} (${pricing.bank_account_name || 'Yemen Technology Store'}) — IBAN: ${pricing.bank_iban || 'YE00 0000 0000 0000 0000 0000 0000'}. Current tax rate: ${pricing.tax_rate ?? 5}%.`,
                recommendations: [],
            };
        } catch (_) {
            return {
                mode: 'demo',
                reply: isAr
                    ? 'نوفر الدفع عند الاستلام والتحويل البنكي. تظهر بيانات البنك ورقم الآيبان المحدّثة مباشرة عند إتمام الطلب.'
                    : 'We support cash on delivery and bank transfer. Live bank details appear directly at checkout.',
                recommendations: [],
            };
        }
    }

    if (assistantContainsAny(text, ['كوبون', 'خصم', 'كود', 'coupon', 'discount', 'promo'])) {
        return {
            mode: 'demo',
            reply: isAr
                ? 'يمكنك إدخال كود الخصم داخل صفحة سلة التسوق وسيُحسب الخصم والضريبة تلقائياً.'
                : 'You can apply a coupon code inside your shopping cart and the discount and tax update automatically.',
            recommendations: [],
        };
    }

    if (!products.length) {
        return {
            mode: 'demo',
            reply: t('assistantError'),
            recommendations: [],
        };
    }

    let category = null;
    if (assistantContainsAny(text, ['هاتف', 'جوال', 'ايفون', 'سامسونج', 'phone', 'iphone', 'samsung', 'galaxy'])) category = 'الهواتف';
    else if (assistantContainsAny(text, ['لابتوب', 'حاسوب', 'كمبيوتر', 'ماك', 'ديل', 'لينوفو', 'laptop', 'macbook', 'dell', 'lenovo'])) category = 'الحواسيب واللابتوبات';
    else if (assistantContainsAny(text, ['سماعه', 'سماعات', 'عزل', 'سوني', 'بوز', 'ايربودز', 'headphone', 'sony', 'bose', 'airpods'])) category = 'السماعات';

    const { min, max } = assistantExtractBudgets(text);
    const wantsCamera = assistantContainsAny(text, ['تصوير', 'كاميرا', 'فيديو', 'camera', 'photo']);
    const wantsWork = assistantContainsAny(text, ['عمل', 'دراسه', 'جامعه', 'برمجه', 'مكتب', 'work', 'study', 'coding']);
    const wantsTravel = assistantContainsAny(text, ['سفر', 'عزل', 'ضوضاء', 'موسيقي', 'travel', 'noise', 'music']);
    const wantsValue = assistantContainsAny(text, ['ارخص', 'رخيص', 'اقتصادي', 'توفير', 'cheap', 'budget', 'affordable', 'value']);

    const scored = products.map(product => {
        let score = 0;
        const nameLower = String(product.name || '').toLowerCase();
        if (category) score += product.category === category ? 50 : -35;
        if (max !== null) {
            score += product.selling_price <= max ? 30 + Math.round((product.selling_price / Math.max(1, max)) * 15) : -35;
        }
        if (min !== null) score += product.selling_price >= min ? 20 : -20;
        if (wantsCamera && (nameLower.includes('pro') || nameLower.includes('ultra'))) score += 25;
        if (wantsWork && product.category === 'الحواسيب واللابتوبات') score += 30;
        if (wantsTravel && product.category === 'السماعات') score += 30;
        if (wantsValue) score += Math.round(Math.max(0, 30 - product.selling_price / 45000));
        score += product.quantity > 0 ? 12 : -10;
        if (text.includes(nameLower)) score += 60;
        return { product, score };
    }).sort((a, b) => b.score - a.score);

    const picks = (category ? scored.filter(item => item.product.category === category) : scored)
        .slice(0, 3)
        .map(item => item.product);

    const lines = picks.map(p => {
        const stock = p.quantity > 0 ? (isAr ? `متوفر (${p.quantity})` : `In stock (${p.quantity})`) : t('assistantOutOfStock');
        return `• ${p.name} — ${fmt(p.selling_price)} — ${stock} (${assistantReason(p)})`;
    }).join('\n');

    return {
        mode: 'demo',
        reply: isAr
            ? `إليك أفضل الترشيحات من منتجات متجر تقنية اليمن:\n${lines}`
            : `Here are the top picks from Yemen Technology:\n${lines}`,
        recommendations: picks,
    };
}

function getAssistantQuickPrompts() {
    return [
        t('assistantQuickPhone'),
        t('assistantQuickLaptop'),
        t('assistantQuickHeadphones'),
        t('assistantQuickBudget'),
        t('assistantQuickPayment'),
    ];
}

function renderAssistantMessagesHtml() {
    const welcome = `
        <div class="assistant-bubble assistant-bubble-bot">
            <p>${escapeHtml(t('assistantWelcome')).replace(/\n/g, '<br>')}</p>
            <div class="assistant-quick-prompts">
                ${getAssistantQuickPrompts().map(prompt => `
                    <button type="button" class="assistant-chip" data-assistant-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>
                `).join('')}
            </div>
        </div>
    `;
    const items = assistantMessages.map(msg => {
        const recs = Array.isArray(msg.recommendations) && msg.recommendations.length ? `
            <div class="assistant-rec-list">
                ${msg.recommendations.map(product => `
                    <article class="assistant-rec-card">
                        ${product.image_path ? `<img src="${escapeHtml(product.image_path)}" alt="${escapeHtml(product.name)}" loading="lazy">` : '<div class="assistant-rec-placeholder">📱</div>'}
                        <div class="assistant-rec-body">
                            <strong>${escapeHtml(product.name)}</strong>
                            <span>${formatPrice(product.selling_price)} ${t('currency')}</span>
                            <small class="${product.quantity > 0 ? 'assistant-in-stock' : 'assistant-out-stock'}">
                                ${product.quantity > 0 ? escapeHtml(t('availableQuantity', { count: product.quantity })) : escapeHtml(t('assistantOutOfStock'))}
                            </small>
                            <div class="assistant-rec-actions">
                                <button type="button" class="button button-secondary button-small" data-assistant-view="${product.id}">${t('assistantViewProduct')}</button>
                                <button type="button" class="button button-small" data-assistant-add="${product.id}" ${product.quantity > 0 && !isAdminUser() ? '' : 'disabled'} title="${escapeHtml(isAdminUser() ? t('adminPurchaseBlockedShort') : t('assistantAddCart'))}">${isAdminUser() ? t('adminPurchaseBlockedShort') : t('assistantAddCart')}</button>
                            </div>
                        </div>
                    </article>
                `).join('')}
            </div>
        ` : '';
        return `
            <div class="assistant-bubble ${msg.role === 'user' ? 'assistant-bubble-user' : 'assistant-bubble-bot'}">
                <p>${escapeHtml(msg.content).replace(/\n/g, '<br>')}</p>
                ${recs}
            </div>
        `;
    }).join('');
    const typing = assistantBusy ? `
        <div class="assistant-bubble assistant-bubble-bot assistant-typing">
            <span></span><span></span><span></span>
            <small>${escapeHtml(t('assistantThinking'))}</small>
        </div>
    ` : '';
    return welcome + items + typing;
}

function renderAssistantWidget() {
    const container = document.querySelector('#assistant-widget');
    if (!container) return;
    const modeLabel = assistantMode === 'live' ? t('assistantModeLive') : t('assistantModeDemo');
    container.innerHTML = `
        ${assistantOpen ? `
            <section class="assistant-panel" role="dialog" aria-label="${escapeHtml(t('assistantTitle'))}">
                <header class="assistant-header">
                    <div class="assistant-header-info">
                        <span class="assistant-avatar" aria-hidden="true">🤖</span>
                        <div>
                            <strong>${escapeHtml(t('assistantTitle'))}</strong>
                            <small>${escapeHtml(t('assistantSubtitle'))}</small>
                        </div>
                    </div>
                    <div class="assistant-header-actions">
                        <span class="assistant-mode-badge ${assistantMode === 'live' ? 'is-live' : ''}">${escapeHtml(modeLabel)}</span>
                        <button type="button" class="assistant-icon-btn" id="assistant-clear" title="${escapeHtml(t('assistantClear'))}" aria-label="${escapeHtml(t('assistantClear'))}">↺</button>
                        <button type="button" class="assistant-icon-btn" id="assistant-close" title="${escapeHtml(t('assistantClose'))}" aria-label="${escapeHtml(t('assistantClose'))}">×</button>
                    </div>
                </header>
                <div class="assistant-messages" id="assistant-messages">
                    ${renderAssistantMessagesHtml()}
                </div>
                <form class="assistant-form" id="assistant-form">
                    <input type="text" id="assistant-input" maxlength="1000" autocomplete="off" placeholder="${escapeHtml(t('assistantPlaceholder'))}" ${assistantBusy ? 'disabled' : ''}>
                    <button type="submit" class="button button-small" ${assistantBusy ? 'disabled' : ''}>${escapeHtml(t('assistantSend'))}</button>
                </form>
                <p class="assistant-footer-hint">${escapeHtml(t('assistantApiHint'))}</p>
            </section>
        ` : ''}
        <button type="button" class="assistant-toggle ${assistantOpen ? 'is-open' : ''}" id="assistant-toggle" aria-expanded="${String(assistantOpen)}" aria-label="${escapeHtml(assistantOpen ? t('assistantClose') : t('assistantOpen'))}">
            <span class="assistant-toggle-icon" aria-hidden="true">
                ${assistantOpen ? '×' : `
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/>
                        <path d="M12 8v.01M9 12h.01M15 12h.01"/>
                    </svg>
                `}
            </span>
        </button>
    `;

    document.querySelector('#assistant-toggle')?.addEventListener('click', () => {
        assistantOpen = !assistantOpen;
        renderAssistantWidget();
        if (assistantOpen) {
            const messagesEl = document.querySelector('#assistant-messages');
            if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
            document.querySelector('#assistant-input')?.focus();
        }
    });
    document.querySelector('#assistant-close')?.addEventListener('click', () => {
        assistantOpen = false;
        renderAssistantWidget();
    });
    document.querySelector('#assistant-clear')?.addEventListener('click', () => {
        assistantMessages = [];
        renderAssistantWidget();
    });
    document.querySelector('#assistant-form')?.addEventListener('submit', event => {
        event.preventDefault();
        const input = document.querySelector('#assistant-input');
        const value = input?.value.trim() || '';
        if (!value || assistantBusy) return;
        sendAssistantMessage(value);
    });
    container.querySelectorAll('[data-assistant-prompt]').forEach(button => {
        button.addEventListener('click', () => {
            if (assistantBusy) return;
            sendAssistantMessage(button.dataset.assistantPrompt);
        });
    });
    container.querySelectorAll('[data-assistant-view]').forEach(button => {
        button.addEventListener('click', () => {
            const productId = Number(button.dataset.assistantView);
            assistantOpen = false;
            renderAssistantWidget();
            loadProduct(productId);
        });
    });
    container.querySelectorAll('[data-assistant-add]').forEach(button => {
        button.addEventListener('click', async () => {
            const productId = Number(button.dataset.assistantAdd);
            await addToCart(productId, 1);
        });
    });

    const messagesEl = document.querySelector('#assistant-messages');
    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function fetchAssistantStatus() {
    try {
        const status = await api('/assistant/status');
        assistantMode = status.mode === 'live' ? 'live' : 'demo';
        renderAssistantWidget();
    } catch (_) {
        assistantMode = 'demo';
    }
}

async function sendAssistantMessage(text) {
    const history = assistantMessages.slice(-6).map(item => ({
        role: item.role,
        content: item.content,
    }));
    assistantMessages.push({ role: 'user', content: text, recommendations: [] });
    assistantBusy = true;
    renderAssistantWidget();

    let result;
    try {
        result = await api('/assistant/chat', {
            method: 'POST',
            body: JSON.stringify({
                message: text,
                language: currentLanguage,
                history,
            }),
        });
    } catch (_) {
        result = await localSmartAssistantReply(text);
    }

    assistantMode = result.mode === 'live' ? 'live' : 'demo';
    assistantMessages.push({
        role: 'assistant',
        content: result.reply || t('assistantError'),
        recommendations: result.recommendations || [],
    });
    assistantBusy = false;
    renderAssistantWidget();
    document.querySelector('#assistant-input')?.focus();
}

async function initialize() {
    renderAssistantWidget();
    fetchAssistantStatus();
    await loadUser();
    await hydrateComparisonProducts();
    const requestedProductId = new URL(window.location.href).searchParams.get('product');
    if (requestedProductId) {
        await loadProduct(requestedProductId);
        return;
    }
    await loadProducts();
    if (isAdminUser()) {
        renderCartCount({ items: [] });
        return;
    }
    try {
        renderCartCount(await api('/cart'));
    } catch (_) {}
}

initialize();
