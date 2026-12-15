export interface ProjectSubmission {
  id: string;
  createdAt: string; // ISO string
  name: string; // الاسم الكامل
  whatsappNumber: string; // رقم الواتساب (+963 09...)
  countryCode: string; // رمز الدولة (+963)
  phoneNumber: string; // الرقم المجرد (09...)
  projectType: string; // نوع المشروع (مطعم، مدرسة، عيادة...)
  projectName: string; // اسم المشروع
  logoBase64?: string; // صورة اللوجو (data URL)
  logoFileName?: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    telegram?: string;
  };
  requestType: 'موقع إنترنت' | 'تطبيق جوال' | 'موقع وتطبيق معاً';
  projectDescription: string;
  voiceAudioBase64?: string; // تسجيل صوتي
  voiceDurationSeconds?: number;
  status?: 'جديد' | 'قيد المتابعة' | 'مكتمل' | 'مؤرشف';
}

// Sample initial data so admin panel showcases features immediately
export const SAMPLE_SUBMISSIONS: ProjectSubmission[] = [
  {
    id: 'sub-101',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    name: 'المهندس طارق العلي',
    whatsappNumber: '+9630988776655',
    countryCode: '+963',
    phoneNumber: '0988776655',
    projectType: 'عيادة ومجمع طبي',
    projectName: 'مركز الشفاء التخصصي',
    socialLinks: {
      facebook: 'https://facebook.com/alshifa.center',
      instagram: 'https://instagram.com/alshifa.sy',
    },
    requestType: 'موقع وتطبيق معاً',
    projectDescription:
      'نحتاج منصة متكاملة لحجز المواعيد إلكترونياً مع عيادات الأطباء وإرسال تنبيهات واتساب تلقائية للمرضى مع لوحة تحكم سريعة لإدارة الكشوفات.',
    status: 'جديد',
  },
  {
    id: 'sub-102',
    createdAt: new Date(Date.now() - 3600000 * 26).toISOString(),
    name: 'سارة عبد الرحمن',
    whatsappNumber: '+9630944332211',
    countryCode: '+963',
    phoneNumber: '0944332211',
    projectType: 'مطعم وكافيه عصري',
    projectName: 'كافيه الياسمين الدمشقي',
    socialLinks: {
      instagram: 'https://instagram.com/alyasmeen.cafe',
      telegram: 'https://t.me/yasmeencafe',
    },
    requestType: 'موقع إنترنت',
    projectDescription:
      'تصميم منيو رقمي تفاعلي سريع بالباركود QR Code، مع إمكانية استعراض قائمة الأطعمة والمشروبات وتحديد الطاولة وإرسال الطلب لمطبخ الكافيه.',
    status: 'قيد المتابعة',
  },
  {
    id: 'sub-103',
    createdAt: new Date(Date.now() - 3600000 * 50).toISOString(),
    name: 'الأستاذ كنان مارديني',
    whatsappNumber: '+9630933557799',
    countryCode: '+963',
    phoneNumber: '0933557799',
    projectType: 'مدرسة ومعهد تعليمي',
    projectName: 'أكاديمية المستقبل الرقمية',
    socialLinks: {
      facebook: 'https://facebook.com/future.academy.sy',
    },
    requestType: 'تطبيق جوال',
    projectDescription:
      'تطبيق جوال تفاعلي لأولياء الأمور والطلاب لمتابعة الدروس والوظائف وجدول الحصص مع بوابة دفع واستقبال إشعارات عاجلة.',
    status: 'جديد',
  },
];
