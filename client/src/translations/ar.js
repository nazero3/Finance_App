export const ar = {
  // Navigation
  nav: {
    dashboard: 'لوحة التحكم',
    expenses: 'المصروفات',
    sales: 'المبيعات',
    aiRecommendations: 'توصيات الذكاء الاصطناعي',
    financeApp: 'تطبيق المالية',
    shopName: 'متجر المراوح الطاردة المركزية'
  },
  
  // Dashboard
  dashboard: {
    title: 'لوحة التحكم المالية',
    totalSales: 'إجمالي المبيعات',
    totalExpenses: 'إجمالي المصروفات',
    netProfit: 'صافي الربح',
    dailyBreakdown: 'التفصيل اليومي',
    expensesByCategory: 'المصروفات حسب الفئة',
    salesByProduct: 'المبيعات حسب نوع المنتج',
    last7Days: 'آخر 7 أيام',
    last30Days: 'آخر 30 يوم',
    last90Days: 'آخر 90 يوم',
    lastYear: 'آخر سنة',
    noteMixedCurrencies: '(ملاحظة: العملات المختلطة غير محولة)',
    loading: 'جاري التحميل...',
    errorLoading: 'خطأ في تحميل البيانات'
  },
  
  // Expenses
  expenses: {
    title: 'المصروفات اليومية',
    addExpense: 'إضافة مصروف',
    editExpense: 'تعديل المصروف',
    newExpense: 'إضافة مصروف جديد',
    cancel: 'إلغاء',
    update: 'تحديث',
    add: 'إضافة',
    date: 'التاريخ',
    category: 'الفئة',
    description: 'الوصف',
    amount: 'المبلغ',
    currency: 'العملة',
    selectCategory: 'اختر الفئة',
    optionalDescription: 'وصف اختياري',
    enterAmount: 'أدخل المبلغ بالعملة {currency}',
    totalExpenses: 'إجمالي المصروفات',
    loading: 'جاري تحميل المصروفات...',
    noExpenses: 'لم يتم تسجيل أي مصروفات بعد. أضف أول مصروف أعلاه!',
    deleteConfirm: 'هل أنت متأكد من حذف هذا المصروف؟',
    errorLoading: 'خطأ في تحميل المصروفات',
    errorSaving: 'خطأ في حفظ المصروف',
    errorDeleting: 'خطأ في حذف المصروف',
    actions: 'الإجراءات',
    edit: 'تعديل',
    delete: 'حذف',
    categories: {
      Rent: 'إيجار',
      Utilities: 'مرافق',
      Inventory: 'مخزون',
      Salaries: 'رواتب',
      Marketing: 'تسويق',
      Maintenance: 'صيانة',
      Transportation: 'نقل',
      Insurance: 'تأمين',
      'Office Supplies': 'مستلزمات مكتبية',
      Other: 'أخرى'
    }
  },
  
  // Sales
  sales: {
    title: 'سجلات المبيعات',
    addSale: 'إضافة مبيعة',
    editSale: 'تعديل المبيعة',
    newSale: 'إضافة مبيعة جديدة',
    cancel: 'إلغاء',
    update: 'تحديث',
    add: 'إضافة',
    date: 'التاريخ',
    customerName: 'اسم العميل',
    productType: 'نوع المنتج',
    productDescription: 'وصف المنتج',
    quantity: 'الكمية',
    unitPrice: 'سعر الوحدة',
    totalAmount: 'المبلغ الإجمالي',
    currency: 'العملة',
    paymentMethod: 'طريقة الدفع',
    notes: 'ملاحظات',
    selectProductType: 'اختر نوع المنتج',
    selectPaymentMethod: 'اختر طريقة الدفع',
    optional: 'اختياري',
    modelSizeSpecs: 'النموذج، الحجم، المواصفات، إلخ.',
    priceInCurrency: 'السعر بالعملة {currency}',
    additionalNotes: 'ملاحظات إضافية حول هذه المبيعة...',
    totalSales: 'إجمالي المبيعات',
    loading: 'جاري تحميل المبيعات...',
    noSales: 'لم يتم تسجيل أي مبيعات بعد. أضف أول مبيعة أعلاه!',
    deleteConfirm: 'هل أنت متأكد من حذف هذه المبيعة؟',
    errorLoading: 'خطأ في تحميل المبيعات',
    errorSaving: 'خطأ في حفظ المبيعة',
    errorDeleting: 'خطأ في حذف المبيعة',
    actions: 'الإجراءات',
    edit: 'تعديل',
    delete: 'حذف',
    customer: 'العميل',
    qty: 'الكمية'
  },
  
  // AI Recommendations
  ai: {
    title: 'توصيات الذكاء الاصطناعي المالية',
    description: 'احصل على رؤى وتوصيات مالية مدعومة بالذكاء الاصطناعي مصممة خصيصاً لمتجر المراوح الطاردة المركزية.',
    analyzeLast: 'تحليل آخر (أيام)',
    getRecommendations: 'الحصول على التوصيات',
    analyzing: 'جاري التحليل...',
    financialSummary: 'الملخص المالي',
    recommendations: 'توصيات الذكاء الاصطناعي',
    readyToGet: 'جاهز للحصول على التوصيات',
    readyDescription: 'انقر على الزر أعلاه لتحليل بياناتك المالية والحصول على توصيات مدعومة بالذكاء الاصطناعي.',
    error: 'خطأ',
    errorHint: 'لتمكين توصيات الذكاء الاصطناعي، أضف مفتاح OpenAI API إلى ملف .env في مجلد الخادم.',
    days7: '7 أيام',
    days30: '30 يوم',
    days90: '90 يوم',
    year1: 'سنة واحدة',
    totalExpenses: 'إجمالي المصروفات',
    totalSales: 'إجمالي المبيعات',
    netProfit: 'صافي الربح',
    avgDailySales: 'متوسط المبيعات اليومية'
  },
  
  // Common
  common: {
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجح',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    add: 'إضافة',
    update: 'تحديث',
    close: 'إغلاق'
  }
};

