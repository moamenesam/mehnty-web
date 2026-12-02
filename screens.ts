/* Mehnty app mirror - screen index, titles and roles (generated) */
import { C } from './screens-c';
import { TPayload } from './screens-t';
import { A } from './screens-a';

export const PAYLOAD: Record<string, { b64: string; w: number; h: number }> = { c: C, t: TPayload, a: A };

export const SECTIONS: Record<string, { en: string; ar: string; ids: string[] }[]> = {
 "c": [
  {
   "en": "Getting in",
   "ar": "الدخول والبداية",
   "ids": [
    "01",
    "02",
    "03",
    "04",
    "05"
   ]
  },
  {
   "en": "Request a service",
   "ar": "طلب خدمة",
   "ids": [
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "11a",
    "12",
    "12a",
    "12b",
    "12c",
    "12d",
    "13",
    "14"
   ]
  },
  {
   "en": "Quotes and technicians",
   "ar": "عروض الأسعار والفنيون",
   "ids": [
    "15",
    "16",
    "17",
    "18",
    "19"
   ]
  },
  {
   "en": "The job",
   "ar": "تنفيذ الطلب",
   "ids": [
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27"
   ]
  },
  {
   "en": "Account and support",
   "ar": "الحساب والدعم",
   "ids": [
    "28",
    "29",
    "30",
    "31",
    "32",
    "33"
   ]
  },
  {
   "en": "States and edge cases",
   "ar": "الحالات الاستثنائية",
   "ids": [
    "state-S1",
    "state-S2",
    "state-S3",
    "state-S4",
    "state-S5",
    "state-S6",
    "state-S7",
    "state-S8",
    "state-S9",
    "state-S10",
    "state-S11",
    "state-S12",
    "state-S13",
    "state-S14"
   ]
  },
  {
   "en": "More screens",
   "ar": "شاشات إضافية",
   "ids": [
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "40",
    "41"
   ]
  }
 ],
 "t": [
  {
   "en": "Onboarding and verification",
   "ar": "التسجيل والتوثيق",
   "ids": [
    "T01",
    "T02",
    "T03",
    "T04",
    "T05",
    "T06",
    "T07",
    "T08",
    "T09",
    "T10",
    "T11"
   ]
  },
  {
   "en": "Finding work",
   "ar": "استقبال الطلبات",
   "ids": [
    "T12",
    "T13",
    "T14",
    "T15",
    "T16",
    "T17",
    "T18",
    "T18a"
   ]
  },
  {
   "en": "Running the job",
   "ar": "تنفيذ المهمة",
   "ids": [
    "T19",
    "T19a",
    "T19b",
    "T20",
    "T21",
    "T22",
    "T23",
    "T24",
    "T25",
    "T26"
   ]
  },
  {
   "en": "Earnings and account",
   "ar": "الأرباح والحساب",
   "ids": [
    "T27",
    "T27a",
    "T28",
    "T29",
    "T30",
    "T31",
    "T32",
    "T33"
   ]
  },
  {
   "en": "States and edge cases",
   "ar": "الحالات الاستثنائية",
   "ids": [
    "T-S1",
    "T-S2",
    "T-S3",
    "T-S4",
    "T-S5",
    "T-S6"
   ]
  }
 ],
 "a": [
  {
   "en": "Access",
   "ar": "الدخول",
   "ids": [
    "A01",
    "A02",
    "A03",
    "A04"
   ]
  },
  {
   "en": "Overview",
   "ar": "النظرة العامة",
   "ids": [
    "A05",
    "A06"
   ]
  },
  {
   "en": "Customers and technicians",
   "ar": "العملاء والفنيون",
   "ids": [
    "A07",
    "A08",
    "A09",
    "A10",
    "A11",
    "A12",
    "A13"
   ]
  },
  {
   "en": "Jobs and operations",
   "ar": "الطلبات والتشغيل",
   "ids": [
    "A14",
    "A15",
    "A16",
    "A17"
   ]
  },
  {
   "en": "Catalogue and coverage",
   "ar": "الخدمات والتغطية",
   "ids": [
    "A18",
    "A19",
    "A20",
    "A34",
    "A35"
   ]
  },
  {
   "en": "Money",
   "ar": "المدفوعات",
   "ids": [
    "A21",
    "A22",
    "A23",
    "A24"
   ]
  },
  {
   "en": "Trust and content",
   "ar": "الجودة والمحتوى",
   "ids": [
    "A25",
    "A26",
    "A27",
    "A28",
    "A29"
   ]
  },
  {
   "en": "Platform settings",
   "ar": "إعدادات المنصة",
   "ids": [
    "A30",
    "A31",
    "A33",
    "A32",
    "A36"
   ]
  },
  {
   "en": "States and edge cases",
   "ar": "الحالات الاستثنائية",
   "ids": [
    "A-S1",
    "A-S2",
    "A-S3",
    "A-S4",
    "A-S5",
    "A-S6"
   ]
  }
 ]
};

export const TITLES: Record<string, Record<string, { en: string; ar: string }>> = {
 "c": {
  "01": {
   "en": "Splash",
   "ar": "البداية"
  },
  "02": {
   "en": "Onboarding",
   "ar": "التعريف بالتطبيق"
  },
  "03": {
   "en": "Login",
   "ar": "تسجيل الدخول"
  },
  "04": {
   "en": "Registration",
   "ar": "إنشاء حساب"
  },
  "05": {
   "en": "Verification code",
   "ar": "كود التحقق"
  },
  "06": {
   "en": "Home",
   "ar": "الرئيسية"
  },
  "07": {
   "en": "Service categories",
   "ar": "تصنيفات الخدمات"
  },
  "08": {
   "en": "Service details",
   "ar": "تفاصيل الخدمة"
  },
  "09": {
   "en": "New request",
   "ar": "إنشاء طلب"
  },
  "10": {
   "en": "Upload photos",
   "ar": "رفع الصور"
  },
  "11": {
   "en": "Pick location",
   "ar": "تحديد الموقع"
  },
  "11a": {
   "en": "Manual address",
   "ar": "عنوان يدوي"
  },
  "12": {
   "en": "Addresses",
   "ar": "إدارة العناوين"
  },
  "12a": {
   "en": "Add address",
   "ar": "إضافة عنوان"
  },
  "12b": {
   "en": "Edit address",
   "ar": "تعديل عنوان"
  },
  "12c": {
   "en": "Delete address",
   "ar": "حذف عنوان"
  },
  "12d": {
   "en": "Default changed",
   "ar": "تم تغيير الافتراضي"
  },
  "13": {
   "en": "Schedule",
   "ar": "اختيار الموعد"
  },
  "14": {
   "en": "Confirm request",
   "ar": "تأكيد الطلب"
  },
  "15": {
   "en": "Active requests",
   "ar": "الطلبات الحالية"
  },
  "16": {
   "en": "Available quotes",
   "ar": "العروض المتاحة"
  },
  "17": {
   "en": "Compare quotes",
   "ar": "مقارنة العروض"
  },
  "18": {
   "en": "Technician profile",
   "ar": "ملف الفني"
  },
  "19": {
   "en": "Choose technician",
   "ar": "اختيار الفني"
  },
  "20": {
   "en": "Chat",
   "ar": "المحادثة"
  },
  "21": {
   "en": "Live tracking",
   "ar": "التتبع المباشر"
  },
  "22": {
   "en": "Job details",
   "ar": "تفاصيل الطلب"
  },
  "23": {
   "en": "Payment",
   "ar": "الدفع"
  },
  "24": {
   "en": "Invoice",
   "ar": "الفاتورة"
  },
  "25": {
   "en": "Job completion",
   "ar": "إتمام الخدمة"
  },
  "26": {
   "en": "Rating",
   "ar": "التقييم"
  },
  "27": {
   "en": "Cancel request",
   "ar": "إلغاء الطلب"
  },
  "28": {
   "en": "Order history",
   "ar": "سجل الطلبات"
  },
  "29": {
   "en": "Notifications",
   "ar": "الإشعارات"
  },
  "30": {
   "en": "Profile",
   "ar": "الحساب"
  },
  "31": {
   "en": "Settings",
   "ar": "الإعدادات"
  },
  "32": {
   "en": "Help and support",
   "ar": "المساعدة والدعم"
  },
  "33": {
   "en": "Complaint",
   "ar": "شكوى"
  },
  "state-S1": {
   "en": "Loading",
   "ar": "جاري التحميل"
  },
  "state-S10": {
   "en": "Empty history",
   "ar": "سجل فارغ"
  },
  "state-S11": {
   "en": "Technician delayed",
   "ar": "الفني متأخر"
  },
  "state-S12": {
   "en": "No show",
   "ar": "الفني لم يحضر"
  },
  "state-S13": {
   "en": "Price change",
   "ar": "تغيير السعر"
  },
  "state-S14": {
   "en": "Confirm dialog",
   "ar": "تأكيد الخروج"
  },
  "state-S2": {
   "en": "No technicians",
   "ar": "لا يوجد فنيون"
  },
  "state-S3": {
   "en": "Offline",
   "ar": "بدون إنترنت"
  },
  "state-S4": {
   "en": "Validation error",
   "ar": "خطأ في البيانات"
  },
  "state-S5": {
   "en": "Network failure",
   "ar": "فشل الاتصال"
  },
  "state-S6": {
   "en": "Payment failed",
   "ar": "فشل الدفع"
  },
  "state-S7": {
   "en": "Session expired",
   "ar": "انتهت الجلسة"
  },
  "state-S8": {
   "en": "Location denied",
   "ar": "الموقع مرفوض"
  },
  "state-S9": {
   "en": "Success",
   "ar": "تم بنجاح"
  },
  "34": {
   "en": "Chat support",
   "ar": "محادثة الدعم"
  },
  "35": {
   "en": "Edit profile",
   "ar": "تعديل الملف الشخصي"
  },
  "36": {
   "en": "Payment methods",
   "ar": "طرق الدفع"
  },
  "37": {
   "en": "Terms and privacy",
   "ar": "الشروط والخصوصية"
  },
  "38": {
   "en": "How quotes work",
   "ar": "إزاي العروض بتشتغل"
  },
  "39": {
   "en": "Search",
   "ar": "بحث"
  },
  "40": {
   "en": "Reviews",
   "ar": "المراجعات"
  },
  "41": {
   "en": "Job photos",
   "ar": "صور الشغل"
  }
 },
 "t": {
  "T01": {
   "en": "Splash",
   "ar": "البداية"
  },
  "T02": {
   "en": "Onboarding",
   "ar": "التعريف بالتطبيق"
  },
  "T03": {
   "en": "Phone login",
   "ar": "تسجيل الدخول"
  },
  "T04": {
   "en": "OTP verification",
   "ar": "تأكيد الكود"
  },
  "T05": {
   "en": "Profile setup",
   "ar": "إعداد الملف"
  },
  "T06": {
   "en": "Trade and skills",
   "ar": "التخصصات والمهارات"
  },
  "T07": {
   "en": "Service area",
   "ar": "منطقة الخدمة"
  },
  "T08": {
   "en": "Documents upload",
   "ar": "رفع المستندات"
  },
  "T09": {
   "en": "Verification pending",
   "ar": "قيد المراجعة"
  },
  "T10": {
   "en": "Verification rejected",
   "ar": "مرفوض أو ناقص"
  },
  "T11": {
   "en": "Approved",
   "ar": "تم الاعتماد"
  },
  "T12": {
   "en": "Home: nearby requests",
   "ar": "الرئيسية: طلبات قريبة"
  },
  "T13": {
   "en": "Request detail",
   "ar": "تفاصيل الطلب"
  },
  "T14": {
   "en": "Send a quote",
   "ar": "إرسال عرض سعر"
  },
  "T15": {
   "en": "Quote sent",
   "ar": "العرض مُرسل"
  },
  "T16": {
   "en": "My offers",
   "ar": "عروضي"
  },
  "T17": {
   "en": "Availability and hours",
   "ar": "أوقات العمل"
  },
  "T18": {
   "en": "Notifications",
   "ar": "الإشعارات"
  },
  "T18a": {
   "en": "Job review before accepting",
   "ar": "مراجعة المهمة قبل القبول"
  },
  "T19": {
   "en": "Job accepted",
   "ar": "تم قبول المهمة"
  },
  "T19a": {
   "en": "Cancel job: confirmation",
   "ar": "إلغاء المهمة: تأكيد"
  },
  "T19b": {
   "en": "Cancel job: reason",
   "ar": "إلغاء المهمة: السبب"
  },
  "T20": {
   "en": "Chat with customer",
   "ar": "المحادثة مع العميل"
  },
  "T21": {
   "en": "Arrival",
   "ar": "الوصول للعميل"
  },
  "T22": {
   "en": "Start job: before photos",
   "ar": "بدء الشغل: صور قبل"
  },
  "T23": {
   "en": "Progress updates",
   "ar": "تحديثات الشغل"
  },
  "T24": {
   "en": "Extra cost request",
   "ar": "طلب تكلفة إضافية"
  },
  "T25": {
   "en": "Complete job: after photos",
   "ar": "إنهاء المهمة: صور بعد"
  },
  "T26": {
   "en": "Completion summary",
   "ar": "ملخص الإنهاء"
  },
  "T27": {
   "en": "Earnings overview",
   "ar": "نظرة على الأرباح"
  },
  "T27a": {
   "en": "Earnings breakdown per job",
   "ar": "تفصيل أرباح المهمة"
  },
  "T28": {
   "en": "Payouts",
   "ar": "التحويلات"
  },
  "T29": {
   "en": "Ratings and reviews",
   "ar": "التقييمات والمراجعات"
  },
  "T30": {
   "en": "Job history",
   "ar": "سجل المهام"
  },
  "T31": {
   "en": "Profile and settings",
   "ar": "الملف والإعدادات"
  },
  "T32": {
   "en": "Help and support",
   "ar": "المساعدة والدعم"
  },
  "T33": {
   "en": "Report a problem",
   "ar": "الإبلاغ عن مشكلة"
  },
  "T-S1": {
   "en": "Loading",
   "ar": "جارٍ التحميل"
  },
  "T-S2": {
   "en": "Empty: no requests",
   "ar": "لا توجد طلبات"
  },
  "T-S3": {
   "en": "Error and offline",
   "ar": "خطأ أو لا يوجد اتصال"
  },
  "T-S4": {
   "en": "Success feedback",
   "ar": "تم بنجاح"
  },
  "T-S5": {
   "en": "Location off",
   "ar": "الموقع مغلق"
  },
  "T-S6": {
   "en": "Account under review",
   "ar": "الحساب قيد المراجعة"
  }
 },
 "a": {
  "A01": {
   "en": "Sign in",
   "ar": "تسجيل الدخول"
  },
  "A02": {
   "en": "Two-step verification",
   "ar": "تحقق ثنائي"
  },
  "A03": {
   "en": "Reset password",
   "ar": "استعادة كلمة السر"
  },
  "A04": {
   "en": "Role gate",
   "ar": "لا توجد صلاحية"
  },
  "A05": {
   "en": "Dashboard overview",
   "ar": "لوحة التحكم"
  },
  "A06": {
   "en": "Reports and analytics",
   "ar": "التقارير والإحصائيات"
  },
  "A07": {
   "en": "Customers list",
   "ar": "قائمة العملاء"
  },
  "A08": {
   "en": "Customer detail",
   "ar": "تفاصيل العميل"
  },
  "A09": {
   "en": "Technicians list",
   "ar": "قائمة الفنيين"
  },
  "A10": {
   "en": "Technician detail",
   "ar": "تفاصيل الفني"
  },
  "A11": {
   "en": "Verification queue",
   "ar": "طابور التحقق"
  },
  "A12": {
   "en": "Verification review",
   "ar": "مراجعة المستندات"
  },
  "A13": {
   "en": "Flags and suspensions",
   "ar": "الحظر والملاحظات"
  },
  "A14": {
   "en": "Requests and jobs",
   "ar": "الطلبات والمهام"
  },
  "A15": {
   "en": "Job detail",
   "ar": "تفاصيل الطلب"
  },
  "A16": {
   "en": "Live board",
   "ar": "لوحة المتابعة"
  },
  "A17": {
   "en": "Cancellations and refunds",
   "ar": "الإلغاء والاسترداد"
  },
  "A18": {
   "en": "Services and categories",
   "ar": "الخدمات والتصنيفات"
  },
  "A19": {
   "en": "Category editor",
   "ar": "تعديل التصنيف"
  },
  "A20": {
   "en": "Service editor",
   "ar": "تعديل الخدمة"
  },
  "A34": {
   "en": "Service coverage",
   "ar": "مناطق التغطية"
  },
  "A35": {
   "en": "Area editor",
   "ar": "تعديل المنطقة"
  },
  "A21": {
   "en": "Payments and transactions",
   "ar": "المدفوعات والعمليات"
  },
  "A22": {
   "en": "Technician payouts",
   "ar": "تحويلات الفنيين"
  },
  "A23": {
   "en": "Commission and fees",
   "ar": "العمولة والرسوم"
  },
  "A24": {
   "en": "Invoices and receipts",
   "ar": "الفواتير والإيصالات"
  },
  "A25": {
   "en": "Complaints list",
   "ar": "قائمة الشكاوى"
  },
  "A26": {
   "en": "Complaint detail",
   "ar": "تفاصيل الشكوى"
  },
  "A27": {
   "en": "Reviews moderation",
   "ar": "مراجعة التقييمات"
  },
  "A28": {
   "en": "Notifications and broadcast",
   "ar": "الإشعارات والبث"
  },
  "A29": {
   "en": "Content pages",
   "ar": "صفحات المحتوى"
  },
  "A30": {
   "en": "Settings",
   "ar": "الإعدادات"
  },
  "A31": {
   "en": "Roles and permissions",
   "ar": "الأدوار والصلاحيات"
  },
  "A33": {
   "en": "User activity",
   "ar": "نشاط المستخدمين"
  },
  "A32": {
   "en": "Audit log",
   "ar": "سجل النشاط"
  },
  "A36": {
   "en": "Technician performance",
   "ar": "أداء الفنيين"
  },
  "A-S1": {
   "en": "Loading",
   "ar": "جارٍ التحميل"
  },
  "A-S2": {
   "en": "Empty state",
   "ar": "لا توجد بيانات"
  },
  "A-S3": {
   "en": "Error",
   "ar": "خطأ"
  },
  "A-S4": {
   "en": "Permission denied",
   "ar": "لا توجد صلاحية"
  },
  "A-S5": {
   "en": "Confirmation modal",
   "ar": "تأكيد الإجراء"
  },
  "A-S6": {
   "en": "Long table",
   "ar": "جدول طويل"
  }
 }
};

export const ROLES = [
 {
  "k": "c",
  "en": "Customer",
  "ar": "عميل",
  "den": "Book trusted home services",
  "dar": "اطلب خدمات منزلية موثوقة",
  "start": "03"
 },
 {
  "k": "t",
  "en": "Technician",
  "ar": "فني",
  "den": "Take jobs and get paid",
  "dar": "استقبل الطلبات واستلم أرباحك",
  "start": "T03"
 },
 {
  "k": "a",
  "en": "Admin",
  "ar": "الإدارة",
  "den": "Run the platform",
  "dar": "إدارة المنصة",
  "start": "A01"
 }
] as const;
