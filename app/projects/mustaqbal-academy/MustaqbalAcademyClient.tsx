'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  Compass,
  BookOpen,
  Cpu,
  Waves,
  Theater,
  Palette,
  Utensils,
  ShieldCheck,
  Calendar,
  MapPin,
  CheckCircle2,
  X,
  Eye,
  FileText,
  Lightbulb,
  Award,
  Users,
  Rocket,
  Leaf,
  Bot,
  Brain,
  Smartphone,
  ChevronLeft,
} from 'lucide-react';

type ActiveView = 'projects' | 'programs' | 'facilities';
type ProjectFilter = 'الكل' | 'تقنية وذكاء' | 'استدامة وطبيعة' | 'فنون وفضاء';

interface StudentProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectFilter, 'الكل'>;
  badgeLabel: string;
  badgeTone: 'emerald' | 'amber' | 'navy';
  team: string;
  image: string;
  details: string;
  impact: string;
}

interface AcademicStage {
  id: string;
  title: string;
  gradeLabel: string;
  summary: string;
  curriculumTag: string;
  image: string;
  highlights: string[];
}

interface CampusFacility {
  id: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  capacity: string;
}

const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'mueen',
    title: 'مُعين: المعلم الرقمي التفاعلي',
    subtitle: 'منظومة تعلم شخصية تدعم الطلاب ذوي الاحتياجات بمسارات معرفية مولّدة آلياً.',
    category: 'تقنية وذكاء',
    badgeLabel: 'الذكاء الاصطناعي',
    badgeTone: 'emerald',
    team: 'فريق الصف الحادي عشر',
    image: '/assets/mustaqbal/project-mueen.webp',
    details:
      'منصة تعليمية مدعومة بنماذج التكيّف المعرفي تقوم بتحليل سرعة استيعاب الطالب وتوليد تمارين تفاعلية مبسطة بالصوت والصورة لتناسب مختلف أساليب التعلم.',
    impact: 'رفع معدل الفهم والاستقلالية الدراسية بنسبة 38% خلال التجارب الصفية.',
  },
  {
    id: 'oryx4',
    title: 'أوريكس 4: ذراع الاستجابة الذكية',
    subtitle: 'ذراع آلية دقيقة تعمل بمستشعرات الضغط لفرز النفايات الطبية الحيوية بكفاءة عالية.',
    category: 'تقنية وذكاء',
    badgeLabel: 'الروبوتات والذكاء',
    badgeTone: 'emerald',
    team: 'نادي الروبوت المتقدم',
    image: '/assets/mustaqbal/project-oryx4.webp',
    details:
      'روبوت مفصلي بستة محاور يعتمد على الرؤية الحاسوبية ومستشعرات الحساسية الدقيقة للتعرف على المواد المصنفة وفرزها بأمان تام دون تدخل بشري.',
    impact: 'المركز الأول في أولمبياد الروبوت المدرسي على مستوى منطقة الرياض.',
  },
  {
    id: 'nakheel',
    title: 'نخيل سولار: مكثف الطاقة البيئية',
    subtitle: 'خلايا شمسية مرنة مستوحاة من سعف النخيل لتبريد الأسطح وتوليد الطاقة المتجددة.',
    category: 'استدامة وطبيعة',
    badgeLabel: 'الاستدامة والطاقة',
    badgeTone: 'amber',
    team: 'مختبر الاستدامة والبيئة',
    image: '/assets/mustaqbal/project-nakheel.webp',
    details:
      'تصميم حيوي مستلهم من هندسة سعف النخيل يسمح بتشتيت الحرارة العالية مع تتبع تلقائي لزاوية الشمس لزيادة كفاءة الألواح في المناخ الصحراوي.',
    impact: 'زيادة كفاءة التوليد بنسبة 24% مع خفض حرارة الأسطح بمقدار 6 درجات مئوية.',
  },
  {
    id: 'qatra',
    title: 'قطرة: إدارة المياه المنزلية الذكية',
    subtitle: 'تطبيق يربط شبكات الري بالمنازل بالتنبؤات الجوية للحد من استهلاك المياه بنسبة 40%.',
    category: 'استدامة وطبيعة',
    badgeLabel: 'التطبيقات الذكية',
    badgeTone: 'emerald',
    team: 'فريق حوسبة البرمجيات',
    image: '/assets/mustaqbal/project-qatra.webp',
    details:
      'نظام إنترنت أشياء متكامل يراقب رطوبة التربة وتدفق المياه المنزلي، ويعيد جدولة الري تلقائياً عبر تطبيق عربي متكامل متصل ببيانات الأرصاد.',
    impact: 'توفير أكثر من 18 ألف لتر من المياه شهرياً في النماذج التجريبية.',
  },
  {
    id: 'atheer',
    title: 'أثير: الخط العربي التوليدي',
    subtitle: 'معرض تفاعلي يحوّل ترددات الصوت إلى لوحات خط ديواني وثُلث باستخدام خوارزميات برمجية.',
    category: 'فنون وفضاء',
    badgeLabel: 'الفنون الرقمية',
    badgeTone: 'navy',
    team: 'استوديو الفنون والوسائط',
    image: '/assets/mustaqbal/project-atheer.webp',
    details:
      'تجربة فنية حاسوبية تلتقط النبرات الصوتية والشعر العربي وتعيد تشكيلها في الوقت الحقيقي إلى تكوينات خطية متحركة تحافظ على قواعد الخط الأصيل.',
    impact: 'عُرض في الملتقى السنوي للفنون الرقمية وحصد إشادة لجان التحكيم.',
  },
  {
    id: 'cubesaud',
    title: 'كيوب-سعود: مجس الرصد الجوي',
    subtitle: 'نموذج قمر اصطناعي مكعب لقياس جودة الهواء وتركيز الغبار في الطبقات المنخفضة.',
    category: 'فنون وفضاء',
    badgeLabel: 'علوم الفضاء',
    badgeTone: 'amber',
    team: 'نادي الفلك والأقمار التعليمية',
    image: '/assets/mustaqbal/project-cubesaud.webp',
    details:
      'قمر اصطناعي تعليمي بحجم 1U مزود بمستشعرات الجسيمات الدقيقة والضغط الجوي ووحدة بث لاسلكي لإرسال القياسات المباشرة إلى محطة المدرسة.',
    impact: 'نجاح اختبار الإطلاق عبر المناطيد العلمية على ارتفاع 18 كيلومتراً.',
  },
];

const ACADEMIC_STAGES: AcademicStage[] = [
  {
    id: 'kg',
    title: 'مرحلة رياض الأطفال والطفولة المبكرة',
    gradeLabel: '3 - 5 سنوات',
    summary: 'تنمية الفضول الفطري واللغات عبر التعلم الاستقصائي الممتع وبيئات اللعب المنظم.',
    curriculumTag: 'منهج ريجيو إميليا المطور',
    image: '/assets/mustaqbal/program_kindergarten_1795459107796.webp',
    highlights: [
      'فصول تفاعلية غنية بالوسائل الحسية والمكعبات الهندسية',
      'برنامج ثنائي اللغة يغرس حب العربية والإنجليزية مبكراً',
      'متابعة نمائية فردية لكل طفل مع تقارير شهرية لولي الأمر',
    ],
  },
  {
    id: 'elementary',
    title: 'المرحلة الابتدائية وبناء المهارات',
    gradeLabel: 'الصفوف 1 - 6',
    summary: 'تأسيس متين في العلوم والرياضيات واللغة العربية مدعوماً بأنشطة الروبوت والبرمجة التأسيسية.',
    curriculumTag: 'مسار STEAM التأسيسي',
    image: '/assets/mustaqbal/program_elementary_1795459107751.webp',
    highlights: [
      'تعلّم الرياضيات والعلوم عبر التجارب المعملية وبناء النماذج',
      'مختبرات برمجة مرئية وتصميم ثلاثي الأبعاد منذ الصف الثالث',
      'أندية قراءة وخطابة لتعزيز الهوية الثقافية والطلاقة اللغوية',
    ],
  },
  {
    id: 'middle',
    title: 'المرحلة المتوسطة والابتكار الرقمي',
    gradeLabel: 'الصفوف 7 - 9',
    summary: 'تطوير التفكير المنطقي والنمذجة ثلاثية الأبعاد مع مشروعات عملية في إنترنت الأشياء والبرمجة.',
    curriculumTag: 'منهج كامبريدج للمرحلة المتوسطة',
    image: '/assets/mustaqbal/program_middle_1795459108007.webp',
    highlights: [
      'تطوير تطبيقات الويب والهواتف والأنظمة المدمجة',
      'تأهيل مبكر للمنافسات العلمية والأولمبياد الوطني',
      'إرشاد أكاديمي لاكتشاف الميول التخصصية مبكراً',
    ],
  },
  {
    id: 'high',
    title: 'المرحلة الثانوية والدبلومات الدولية',
    gradeLabel: 'الصفوف 10 - 12',
    summary: 'مسار الدبلومة الأمريكية والبكالوريا الدولية (IB DP) لإعداد الطلاب لأعرق الجامعات العالمية والمحلية.',
    curriculumTag: 'دبلوم IB & AP المعتمد',
    image: '/assets/mustaqbal/program_highschool_1795459107972.webp',
    highlights: [
      'اختيار مسارات تخصصية في الهندسة، الطب، أو الحوسبة',
      'إعداد شامل لاختبارات SAT، IELTS، والقبول الجامعي الدولي',
      'مشروع تخرج بحثي تحت إشراف خبراء وأكاديميين',
    ],
  },
  {
    id: 'ai-track',
    title: 'مسار الذكاء الاصطناعي والموهوبين',
    gradeLabel: 'مسار النخبة والموهبة',
    summary: 'برنامج تسريع تخصصي للطلاب المتفوقين في الخوارزميات، تعلم الآلة، وأولمبيادات الرياضيات.',
    curriculumTag: 'شراكات مع مراكز الذكاء الاصطناعي',
    image: '/assets/mustaqbal/program_ai_gifted_1795459110450.webp',
    highlights: [
      'بناء نماذج تعلم الآلة وتحليل البيانات باستخدام Python',
      'ورش عمل أسبوعية مع مهندسين وباحثين متخصصين',
      'تمثيل الأكاديمية في المسابقات البحثية الإقليمية والدولية',
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'نوادي ريادة الأعمال واللغات',
    gradeLabel: 'كافة المراحل',
    summary: 'حاضنة أفكار لتأسيس المشاريع الناشئة وصقل المهارات القيادية وإتقان اللغات الأجنبية.',
    curriculumTag: 'حاضنة مستثمر الغد',
    image: '/assets/mustaqbal/program_entrepreneurship_1795459109129.webp',
    highlights: [
      'محاكاة إطلاق الشركات الناشئة وعرض الأفكار أمام لجان تحكيم',
      'مسابقات مناظرة باللغتين العربية والإنجليزية',
      'زيارات ميدانية للشركات التقنية والمنشآت الريادية بالرياض',
    ],
  },
];

const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'library',
    title: 'مكتبة المستقبل الرقمية',
    tag: 'المعرفة والأبحاث',
    summary: 'صرح معرفي رقمي متصل بأكبر قواعد البيانات الأكاديمية العالمية مع قاعات هادئة للمطالعة والبحث الذاتي.',
    image: '/assets/mustaqbal/facility-library.webp',
    capacity: '180 طالباً · أكثر من 35,000 مصدر',
  },
  {
    id: 'robotics-hub',
    title: 'مجمع مختبرات الروبوت والذكاء الاصطناعي',
    tag: 'الذكاء الاصطناعي',
    summary: 'بيئات هندسية متقدمة مزودة بمحطات محاكاة برمجية، طابعات ثلاثية الأبعاد، ومنصات اختبار الذكاء الاصطناعي.',
    image: '/assets/mustaqbal/facility-robotics.webp',
    capacity: '14 محطة هندسية وطابعات 3D صناعية',
  },
  {
    id: 'pool',
    title: 'المسبح والصالة الرياضية الأولمبية',
    tag: 'الصحة والرياضة',
    summary: 'مجمع رياضي متكامل بمسبح أولمبي نصف قياسي وملاعب متعددة ومدرجات جماهيرية معتمدة للياقة البدنية والمنافسات.',
    image: '/assets/mustaqbal/facility-pool.webp',
    capacity: 'مسبح 25م + ملاعب داخلية مكيفة',
  },
  {
    id: 'auditorium',
    title: 'مسرح الفنون والمؤتمرات التفاعلي',
    tag: 'الفنون والمؤتمرات',
    summary: 'قاعة كبرى تسع 650 مقعداً مجهزة بأنظمة صوتية ومعمارية ضوئية لاستضافة العروض الفنية والمناظرات السنوية.',
    image: '/assets/mustaqbal/facility-auditorium.webp',
    capacity: '650 مقعداً · شاشات 4K سينمائية',
  },
  {
    id: 'makerspace',
    title: 'استديوهات التصميم والابتكار الإبداعي',
    tag: 'الابتكار والتصميم',
    summary: 'ورش عمل إبداعية ومساحات صانعين مخصصة لتحويل النماذج النظرية إلى ابتكارات ملموسة وفنون بصرية معاصرة.',
    image: '/assets/mustaqbal/facility-makerspace.webp',
    capacity: 'أجهزة قص ليزر وورش نماذج معمارية',
  },
  {
    id: 'dining',
    title: 'العيادة الطبية والمطعم الصحي العضوي',
    tag: 'الصحة والتغذية',
    summary: 'رعاية صحية فورية على مدار الساعة مع وجبات عضوية متوازنة معدة يومياً بإشراف أخصائيي التغذية المعتمدين.',
    image: '/assets/mustaqbal/facility-dining.webp',
    capacity: 'طواقم تمريض دائمة ووجبات طازجة يومياً',
  },
];

const TOUR_ZONES = [
  {
    id: 'atrium',
    name: 'البهو الأكاديمي المركزي',
    description: 'ساحة مضيئة بإضاءة طبيعية ومساحات تفاعلية خضراء تربط مباني المراحل الدراسية.',
    image: '/assets/mustaqbal/campus-hero-360.webp',
  },
  {
    id: 'robotics',
    name: 'مختبر الروبوتات والذكاء الاصطناعي',
    description: 'معمل مجهز بأذرع آلية، طائرات مسيّرة تعليمية، ومحطات تصميم وبرمجة متقدمة.',
    image: '/assets/mustaqbal/facility-robotics.webp',
  },
  {
    id: 'library',
    name: 'مكتبة المستقبل الرقمية',
    description: 'قاعات بحث فردية وجماعية هادئة بإطلالات زجاجية على الحدائق الداخلية.',
    image: '/assets/mustaqbal/facility-library.webp',
  },
  {
    id: 'auditorium',
    name: 'مسرح المؤتمرات والفنون',
    description: 'مسرح مجهز لاستضافة المؤتمرات الطلابية، حفلات التخرج، وعروض المسرح المدرسي.',
    image: '/assets/mustaqbal/facility-auditorium.webp',
  },
];

function getProjectCategoryIcon(category: Exclude<ProjectFilter, 'الكل'>) {
  switch (category) {
    case 'تقنية وذكاء':
      return <Brain className="size-3.5" />;
    case 'استدامة وطبيعة':
      return <Leaf className="size-3.5" />;
    case 'فنون وفضاء':
      return <Rocket className="size-3.5" />;
  }
}

function ShimmerAcademyImage({
  className = '',
  alt,
  onLoad,
  onError,
  skeletonDark = false,
  ...props
}: ImageProps & { skeletonDark?: boolean }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      const id = window.requestAnimationFrame(() => setIsLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  return (
    <>
      {!isLoaded && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            skeletonDark ? 'skeleton-shimmer-dark' : 'skeleton-shimmer'
          }`}
        />
      )}
      <Image
        ref={imgRef}
        alt={alt}
        loading="lazy"
        decoding="async"
        {...props}
        onLoad={(e) => {
          setIsLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          setIsLoaded(true);
          onError?.(e);
        }}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}

export default function MustaqbalAcademyPreviewPage() {
  const [activeView, setActiveView] = useState<ActiveView>('projects');
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('الكل');
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [selectedStage, setSelectedStage] = useState<AcademicStage | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [activeTourZoneIndex, setActiveTourZoneIndex] = useState(0);

  // نموذج حجز زيارة في صفحة المرافق
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [gradeLevel, setGradeLevel] = useState('الابتدائية (بنين/بنات)');
  const [visitSlot, setVisitSlot] = useState('الأحد القادم • 10:00 صباحاً');
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const filteredProjects =
    projectFilter === 'الكل'
      ? STUDENT_PROJECTS
      : STUDENT_PROJECTS.filter((p) => p.category === projectFilter);

  const switchToBookingForm = () => {
    setActiveView('facilities');
    setTimeout(() => {
      const formEl = document.getElementById('booking-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !phone.trim()) return;
    setBookingSubmitted(true);
  };

  const activeTourZone = TOUR_ZONES[activeTourZoneIndex];

  return (
    <div
      dir="rtl"
      className="mustaqbal-scope min-h-screen bg-[#f8f9ff] text-[#0b1c30] font-tajawal selection:bg-[#006c4a]/20 selection:text-[#001428]"
    >
      {/* شريط العودة الرفيع الخاص بمعرض Fast-Code */}
      <nav aria-label="شريط العودة إلى Fast-Code" className="w-full bg-[#07070B] text-zinc-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-11 flex items-center justify-between gap-4 text-xs">
          <Link
            href="/#showcase"
            className="inline-flex items-center gap-1.5 font-kufi font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowRight className="size-4" />
            <span>العودة إلى Fast-Code</span>
          </Link>

          <span className="hidden sm:inline font-tajawal text-zinc-400 truncate">
            معاينة حية لمشروع: أكاديمية المستقبل الأهلية — 3 صفحات تفاعلية متكاملة
          </span>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1 font-kufi font-bold text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>اطلب موقعاً مشابهاً</span>
            <ChevronLeft className="size-3.5" />
          </Link>
        </div>
      </nav>

      {/* هيدر أكاديمية المستقبل الرسمي */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#0f2942]/8 shadow-[0_4px_20px_-4px_rgba(15,41,66,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* الهوية */}
          <button
            type="button"
            onClick={() => setActiveView('projects')}
            className="flex items-center gap-3 text-right cursor-pointer shrink-0"
          >
            <div className="size-10 md:size-11 rounded-full bg-[#0f2942] text-white flex items-center justify-center shadow-md">
              <GraduationCap className="size-5 md:size-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-base md:text-xl font-extrabold text-[#0f2942] leading-none whitespace-nowrap">
                أكاديمية المستقبل
              </span>
              <span className="text-[11px] font-medium text-[#43474d] mt-1 whitespace-nowrap">
                Mustaqbal Academy · الرياض
              </span>
            </div>
          </button>

          {/* روابط التبويبات للابتوب */}
          <nav aria-label="أقسام أكاديمية المستقبل" className="hidden md:flex items-center gap-2 lg:gap-4">
            <button
              type="button"
              onClick={() => setActiveView('projects')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'projects'
                  ? 'bg-[#eff4ff] text-[#006c4a]'
                  : 'text-[#43474d] hover:text-[#001428] hover:bg-[#eff4ff]/60 font-medium'
              }`}
            >
              معرض الابتكارات والمشاريع
            </button>
            <button
              type="button"
              onClick={() => setActiveView('programs')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'programs'
                  ? 'bg-[#eff4ff] text-[#006c4a]'
                  : 'text-[#43474d] hover:text-[#001428] hover:bg-[#eff4ff]/60 font-medium'
              }`}
            >
              البرامج والمسارات الأكاديمية
            </button>
            <button
              type="button"
              onClick={() => setActiveView('facilities')}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'facilities'
                  ? 'bg-[#eff4ff] text-[#006c4a]'
                  : 'text-[#43474d] hover:text-[#001428] hover:bg-[#eff4ff]/60 font-medium'
              }`}
            >
              المرافق والبيئة المدرسية
            </button>
          </nav>

          {/* زر الإجراء الأساسي */}
          <button
            type="button"
            onClick={switchToBookingForm}
            className="bg-[#006c4a] hover:bg-[#00583c] text-white text-xs md:text-sm font-bold px-5 md:px-7 py-2.5 rounded-full transition-all shadow-sm hover:shadow active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            سجل الآن
          </button>
        </div>

        {/* شريط التبويبات على الجوال */}
        <nav aria-label="أقسام أكاديمية المستقبل للجوال" className="md:hidden border-t border-[#0f2942]/8 bg-[#f8f9ff]/95 px-4 py-2.5 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveView('projects')}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'projects'
                ? 'bg-[#0f2942] text-white'
                : 'bg-white text-[#43474d] border border-[#c3c6ce]/40'
            }`}
          >
            معرض الابتكارات
          </button>
          <button
            type="button"
            onClick={() => setActiveView('programs')}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'programs'
                ? 'bg-[#0f2942] text-white'
                : 'bg-white text-[#43474d] border border-[#c3c6ce]/40'
            }`}
          >
            البرامج والمسارات
          </button>
          <button
            type="button"
            onClick={() => setActiveView('facilities')}
            className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'facilities'
                ? 'bg-[#0f2942] text-white'
                : 'bg-white text-[#43474d] border border-[#c3c6ce]/40'
            }`}
          >
            المرافق المدرسية
          </button>
        </nav>
      </header>

      {/* المحتوى التفاعلي للموقع */}
      <main className="min-h-[calc(100vh-140px)]">
        <AnimatePresence mode="wait">
          {/* =====================================================
              الصفحة 1: معرض ابتكارات ومشاريع الطلاب
              ===================================================== */}
          {activeView === 'projects' && (
            <motion.div
              key="view-projects"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-28 right-1/4 size-96 rounded-full bg-[#82f5c1]/25 blur-3xl" />
              <div className="pointer-events-none absolute top-40 left-8 size-80 rounded-full bg-[#d3e4fe]/45 blur-2xl" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 relative z-10">
                {/* الهيرو */}
                <section className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 md:mb-12">
                  <div className="inline-flex items-center gap-2 bg-[#eff4ff] border border-[#d3e4fe] px-4 py-1.5 rounded-full shadow-sm mb-5 text-xs sm:text-sm">
                    <span className="font-bold text-[#006c4a]">معرض إبداعات 2025/2026</span>
                    <span className="text-[#c3c6ce]">·</span>
                    <span className="text-[#43474d] font-medium">النسخة السنوية الرابعة</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0f2942] leading-tight mb-4 [text-wrap:balance]">
                    معرض ابتكارات ومشاريع الطلاب
                  </h1>

                  <p className="text-sm sm:text-lg text-[#43474d] max-w-2xl leading-relaxed">
                    منصة حية تحتفي بنتاج عقول طلابنا الاستثنائية في تقنيات الذكاء الاصطناعي، الروبوتات المتقدمة، وحلول الطاقة المستدامة التي تشكل معالم الغد.
                  </p>

                  <div className="flex items-center gap-3 sm:gap-4 mt-7 flex-wrap justify-center">
                    <button
                      type="button"
                      onClick={switchToBookingForm}
                      className="bg-[#006c4a] hover:bg-[#00583c] text-white text-sm sm:text-base font-bold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>سجّل الآن في المدرسة</span>
                      <ArrowLeft className="size-4" />
                    </button>
                    <a
                      href="#projects-grid"
                      className="bg-white hover:bg-[#eff4ff] text-[#0f2942] border border-[#c3c6ce]/40 text-sm sm:text-base font-bold px-7 py-3.5 rounded-full shadow-sm transition-all inline-flex items-center gap-2"
                    >
                      <Compass className="size-4 text-[#006c4a]" />
                      <span>تصفح المشاريع</span>
                    </a>
                  </div>
                </section>

                {/* شريط المؤشرات */}
                <section aria-label="مؤشرات المعرض" className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mb-12">
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] border border-[#e5eeff]">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-[#0f2942] tabular-nums" dir="ltr">
                      +48
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#43474d] mt-1 block">
                      مشروع ابتكاري معتمد
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] border border-[#e5eeff]">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-[#006c4a] tabular-nums">
                      12
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#43474d] mt-1 block">
                      براءة اختراع مسجلة
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] border border-[#e5eeff]">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-[#c77f00] tabular-nums">
                      99%
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#43474d] mt-1 block">
                      قبول جامعي مرموق
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] border border-[#e5eeff]">
                    <span className="block text-2xl sm:text-3xl font-extrabold text-[#0f2942] tabular-nums">
                      15:1
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#43474d] mt-1 block">
                      نسبة الإشراف التوجيهي
                    </span>
                  </div>
                </section>

                {/* تصفية المشاريع */}
                <section aria-labelledby="projects-section-heading">
                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <h2 id="projects-section-heading" className="text-xl sm:text-2xl font-extrabold text-[#0f2942]">
                      المشاريع المتميزة
                    </h2>
                    <span className="text-xs sm:text-sm text-[#43474d] font-medium">
                      · {filteredProjects.length} مشاريع مختارة
                    </span>
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
                    {(['الكل', 'تقنية وذكاء', 'استدامة وطبيعة', 'فنون وفضاء'] as ProjectFilter[]).map(
                      (tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setProjectFilter(tab)}
                          className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            projectFilter === tab
                              ? 'bg-[#0f2942] text-white shadow-sm'
                              : 'bg-white hover:bg-[#e5eeff] text-[#43474d] border border-[#dce9ff]'
                          }`}
                        >
                          {tab}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                {/* شبكة المشاريع */}
                <div
                  id="projects-grid"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="group bg-white rounded-3xl p-4 shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] hover:shadow-[0_16px_32px_-8px_rgba(15,41,66,0.12)] border border-[#e5eeff] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 cursor-pointer"
                    >
                      <div>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#dce9ff] mb-4">
                          <ShimmerAcademyImage
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            referrerPolicy="no-referrer"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 right-3">
                            <span
                              className={`inline-flex items-center gap-1.5 bg-white/92 backdrop-blur-md text-xs font-bold px-3 py-1 rounded-full shadow-sm ${
                                project.badgeTone === 'amber'
                                  ? 'text-[#b45309]'
                                  : project.badgeTone === 'navy'
                                    ? 'text-[#0f2942]'
                                    : 'text-[#006c4a]'
                              }`}
                            >
                              {getProjectCategoryIcon(project.category)}
                              <span>{project.badgeLabel}</span>
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#0f2942] group-hover:text-[#006c4a] transition-colors mb-1.5">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#43474d] leading-relaxed">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#eff4ff]">
                        <span className="text-xs font-medium text-[#74777e]">{project.team}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f2942] group-hover:text-[#006c4a] transition-colors">
                          <span>التفاصيل</span>
                          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
                </section>

                {/* شريط الحث السفلي */}
                <aside className="mt-12 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_8px_28px_-6px_rgba(15,41,66,0.08)] border border-[#e5eeff] flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4 text-right">
                    <div className="size-14 rounded-full bg-[#006c4a]/10 text-[#006c4a] flex items-center justify-center shrink-0">
                      <Lightbulb className="size-7" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0f2942]">
                        هل ترغب برؤية ابتكارات طفلك القادمة في هذا المعرض؟
                      </h3>
                      <p className="text-sm text-[#43474d] mt-1">
                        أبواب القبول مفتوحة الآن للفصل الدراسي القادم لنخبة المبدعين والمفكرين الصغار.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={switchToBookingForm}
                    className="w-full md:w-auto text-center bg-[#0f2942] hover:bg-[#001428] text-white text-sm sm:text-base font-bold px-8 py-3.5 rounded-full shadow-sm transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    احجز جولة تعريفية
                  </button>
                </aside>
              </div>
            </motion.div>
          )}

          {/* =====================================================
              الصفحة 2: البرامج والمسارات الأكاديمية العالمية
              ===================================================== */}
          {activeView === 'programs' && (
            <motion.div
              key="view-programs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-24 left-1/3 size-96 rounded-full bg-[#82f5c1]/20 blur-3xl" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14 relative z-10">
                {/* الهيرو */}
                <section className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
                  <div className="inline-flex items-center gap-1.5 bg-[#eff4ff] border border-[#d3e4fe] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold text-[#006c4a] mb-5">
                    <ShieldCheck className="size-4" />
                    <span>مسارات تعليمية متكاملة</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f2942] leading-tight mb-4 [text-wrap:balance]">
                    البرامج والمسارات الأكاديمية العالمية
                  </h1>

                  <p className="text-sm sm:text-lg text-[#43474d] max-w-2xl leading-relaxed">
                    نظام أكاديمي يرتقي بالمناهج الوطنية لمعايير التنافسية العالمية مع تفعيل مسارات STEAM المتطورة، والاعتماد المزدوج لشهادات البكالوريا الدولية (IB) والبرامج المتقدمة (AP).
                  </p>

                  <div className="flex items-center gap-3 sm:gap-4 mt-7 flex-wrap justify-center">
                    <button
                      type="button"
                      onClick={switchToBookingForm}
                      className="bg-[#006c4a] hover:bg-[#00583c] text-white text-sm sm:text-base font-bold px-7 py-3.5 rounded-full shadow-md transition-all active:scale-95 inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FileText className="size-4" />
                      <span>قدم طلب التحاق</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsGuideOpen(true)}
                      className="bg-white hover:bg-[#eff4ff] text-[#0f2942] border border-[#c3c6ce]/40 text-sm sm:text-base font-bold px-7 py-3.5 rounded-full shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="size-4 text-[#006c4a]" />
                      <span>استعراض دليل البرامج PDF</span>
                    </button>
                  </div>
                </section>

                {/* بطاقات الإحصائيات */}
                <section aria-label="إحصائيات البرامج الأكاديمية" className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14">
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e5eeff] shadow-sm flex items-center gap-3.5">
                    <div className="size-11 rounded-full bg-[#ecf5f0] text-[#006c4a] flex items-center justify-center shrink-0">
                      <GraduationCap className="size-5" />
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#0f2942] tabular-nums">
                        100%
                      </span>
                      <span className="text-xs text-[#43474d]">قبول جامعي مرموق</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e5eeff] shadow-sm flex items-center gap-3.5">
                    <div className="size-11 rounded-full bg-[#eff4ff] text-[#0f2942] flex items-center justify-center shrink-0">
                      <Users className="size-5" />
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#0f2942] tabular-nums">
                        1:12
                      </span>
                      <span className="text-xs text-[#43474d]">معلم لكل طالب</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e5eeff] shadow-sm flex items-center gap-3.5">
                    <div className="size-11 rounded-full bg-[#fff7ed] text-[#c77f00] flex items-center justify-center shrink-0">
                      <Bot className="size-5" />
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#0f2942] tabular-nums" dir="ltr">
                        +28
                      </span>
                      <span className="text-xs text-[#43474d]">نادٍ إثرائي ومعمل ذكي</span>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e5eeff] shadow-sm flex items-center gap-3.5">
                    <div className="size-11 rounded-full bg-[#ecf5f0] text-[#006c4a] flex items-center justify-center shrink-0">
                      <Award className="size-5" />
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#0f2942]">
                        معتمد
                      </span>
                      <span className="text-xs text-[#43474d]">دولياً عبر IB & Cognia</span>
                    </div>
                  </div>
                </section>

                {/* عنوان المراحل */}
                <section aria-labelledby="stages-section-heading">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-[#006c4a] block mb-1">
                      المسارات والمراحل
                    </span>
                    <h2 id="stages-section-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">
                      منظومة تعليمية تبني أجيال المستقبل
                    </h2>
                  </div>
                  <p className="text-sm text-[#43474d]">
                    تصميم معرفي متصل ينطلق من الاستكشاف المبكر حتى القيادة الأكاديمية
                  </p>
                </div>

                {/* شبكة الـ 6 مراحل */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {ACADEMIC_STAGES.map((stage) => (
                    <article
                      key={stage.id}
                      onClick={() => setSelectedStage(stage)}
                      className="group bg-white rounded-3xl p-4 shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] hover:shadow-[0_16px_32px_-8px_rgba(15,41,66,0.12)] border border-[#e5eeff] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 cursor-pointer"
                    >
                      <div>
                        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#dce9ff] mb-4">
                          <ShimmerAcademyImage
                            src={stage.image}
                            alt={stage.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            referrerPolicy="no-referrer"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-3 right-3">
                            <span className="inline-flex items-center gap-1.5 bg-white/92 backdrop-blur-md text-[#0f2942] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                              <GraduationCap className="size-3.5 text-[#006c4a]" />
                              <span>{stage.gradeLabel}</span>
                            </span>
                          </div>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#0f2942] group-hover:text-[#006c4a] transition-colors mb-1.5">
                          {stage.title}
                        </h3>
                        <p className="text-sm text-[#43474d] leading-relaxed">
                          {stage.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#eff4ff]">
                        <span className="text-xs font-bold text-[#006c4a]">
                          {stage.curriculumTag}
                        </span>
                        <ArrowLeft className="size-4 text-[#0f2942] transition-transform group-hover:-translate-x-1" />
                      </div>
                    </article>
                  ))}
                </div>
                </section>

                {/* بانر التسجيل الداكن */}
                <section className="mt-14 rounded-3xl bg-[#0f2942] text-white p-7 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
                  <div className="pointer-events-none absolute -left-16 -bottom-16 size-64 rounded-full bg-[#006c4a]/25 blur-3xl" />
                  <div className="relative z-10 max-w-2xl text-right">
                    <span className="text-xs sm:text-sm font-bold text-[#85f8c4] block mb-2">
                      التسجيل متاح للعام الدراسي 2025 - 2026
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
                      احجز مقعد ابنك في بيئة تصنع قادة الغد
                    </h2>
                    <p className="text-sm sm:text-base text-[#b0c9e8] leading-relaxed">
                      المقاعد محدودة لكل مرحلة لضمان جودة الرعاية والتركيز الفردي لكل طالب. ابدأ تقييم القبول الأولي الآن.
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center gap-3 flex-wrap shrink-0 w-full lg:w-auto">
                    <button
                      type="button"
                      onClick={switchToBookingForm}
                      className="flex-1 lg:flex-initial bg-[#006c4a] hover:bg-[#00583c] text-white text-sm font-bold px-7 py-3.5 rounded-full shadow-md transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <span>بدء التسجيل الإلكتروني</span>
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={switchToBookingForm}
                      className="flex-1 lg:flex-initial bg-white/10 hover:bg-white/20 text-white text-sm font-bold px-6 py-3.5 rounded-full transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <Calendar className="size-4" />
                      <span>حجز جولة تعريفية</span>
                    </button>
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {/* =====================================================
              الصفحة 3: المرافق والبيئة المدرسية
              ===================================================== */}
          {activeView === 'facilities' && (
            <motion.div
              key="view-facilities"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="py-8 md:py-12"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
                {/* بطاقة الهيرو الرئيسية */}
                <section className="relative rounded-3xl overflow-hidden shadow-xl bg-[#0f2942] text-white min-h-[440px] flex flex-col justify-between p-6 sm:p-10">
                  <div className="absolute inset-0 z-0 opacity-40">
                    <ShimmerAcademyImage
                      src="/assets/mustaqbal/campus-hero-360.webp"
                      alt="مرافق أكاديمية المستقبل المتطورة"
                      fill
                      sizes="(min-width: 1280px) 1200px, 100vw"
                      referrerPolicy="no-referrer"
                      skeletonDark
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001428] via-[#001428]/75 to-[#001428]/35 z-0" />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-[#85f8c4] text-xs sm:text-sm font-bold">
                      <ShieldCheck className="size-4" />
                      <span>بيئة مدرسية بمعايير عالمية</span>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-white">
                      الحرم الأكاديمي المعتمد · مساحة 45,000 م²
                    </span>
                  </div>

                  <div className="relative z-10 max-w-3xl my-8 text-right">
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight mb-3 [text-wrap:balance]">
                      جولة في مرافق الحرم الأكاديمي والبيئة المدرسية
                    </h1>
                    <p className="text-sm sm:text-lg text-[#d1e4ff] leading-relaxed max-w-2xl">
                      صُممت مرافقنا بأحدث المواصفات العالمية لتلهم أجيال المستقبل؛ بدءاً من مختبرات الذكاء الاصطناعي والمجمعات الرياضية الأولمبية وصولاً إلى فضاءات الفنون التي تطلق العنان للمواهب.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <a
                        href="#booking-form"
                        className="bg-[#006c4a] hover:bg-[#00583c] text-white text-sm sm:text-base font-bold px-7 py-3 rounded-full transition-all shadow-lg active:scale-95 inline-flex items-center gap-2"
                      >
                        <Calendar className="size-4" />
                        <span>احجز زيارة شخصية</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsTourOpen(true)}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-sm sm:text-base font-bold px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Eye className="size-4 text-[#85f8c4]" />
                        <span>جولة افتراضية 360°</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 pt-5 border-t border-white/15">
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#85f8c4] tabular-nums" dir="ltr">
                        +14
                      </span>
                      <span className="text-xs text-[#b0c9e8]">مختبر تقني وعلمي متخصص</span>
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#85f8c4] tabular-nums">
                        100%
                      </span>
                      <span className="text-xs text-[#b0c9e8]">مبانٍ ذكية ومستدامة بيئياً</span>
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#85f8c4] tabular-nums">
                        650
                      </span>
                      <span className="text-xs text-[#b0c9e8]">مقعد بمسرح الفنون والمؤتمرات</span>
                    </div>
                    <div>
                      <span className="block text-xl sm:text-2xl font-extrabold text-[#85f8c4] tabular-nums">
                        12,000 م²
                      </span>
                      <span className="text-xs text-[#b0c9e8]">مساحات رياضية وأولمبية خضراء</span>
                    </div>
                  </div>
                </section>

                {/* شبكة المرافق الست */}
                <section id="facilities">
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3 text-right">
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-[#006c4a] block mb-1">
                        مرافق صُممت لتحفيز العقول
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2942]">
                        المرافق والمجمعات الرئيسية
                      </h2>
                    </div>
                    <p className="text-sm text-[#43474d] max-w-md">
                      استكشف المحطات الست البارزة التي تجعل البيئة التعليمية في أكاديمية المستقبل تجربة ثرية متكاملة تتفوق على المقاييس التقليدية.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CAMPUS_FACILITIES.map((facility) => (
                      <article
                        key={facility.id}
                        className="group bg-white rounded-3xl p-4 shadow-[0_4px_20px_-4px_rgba(15,41,66,0.06)] hover:shadow-[0_16px_32px_-8px_rgba(15,41,66,0.12)] border border-[#e5eeff] transition-all duration-300 flex flex-col justify-between text-right"
                      >
                        <div>
                          <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4 bg-[#e5eeff]">
                            <ShimmerAcademyImage
                              src={facility.image}
                              alt={facility.title}
                              fill
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              referrerPolicy="no-referrer"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3 bg-[#0f2942]/88 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-sm">
                              {facility.id === 'library' && <BookOpen className="size-3.5 text-[#85f8c4]" />}
                              {facility.id === 'robotics-hub' && <Cpu className="size-3.5 text-[#85f8c4]" />}
                              {facility.id === 'pool' && <Waves className="size-3.5 text-[#85f8c4]" />}
                              {facility.id === 'auditorium' && <Theater className="size-3.5 text-[#85f8c4]" />}
                              {facility.id === 'makerspace' && <Palette className="size-3.5 text-[#85f8c4]" />}
                              {facility.id === 'dining' && <Utensils className="size-3.5 text-[#85f8c4]" />}
                              <span>{facility.tag}</span>
                            </div>
                          </div>

                          <h3 className="text-lg sm:text-xl font-bold text-[#0f2942] group-hover:text-[#006c4a] transition-colors mb-1.5">
                            {facility.title}
                          </h3>
                          <p className="text-sm text-[#43474d] leading-relaxed">
                            {facility.summary}
                          </p>
                        </div>

                        <div className="pt-3 mt-3 border-t border-[#eff4ff] text-xs font-medium text-[#74777e]">
                          {facility.capacity}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

                {/* شريط معايير السلامة */}
                <section className="bg-[#eff4ff] rounded-3xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6 border border-[#dce9ff]">
                  <div className="flex items-center gap-4 text-right">
                    <div className="size-12 rounded-full bg-[#006c4a]/10 text-[#006c4a] flex items-center justify-center shrink-0">
                      <ShieldCheck className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0f2942]">
                        أعلى معايير السلامة والأمن المدرسي
                      </h3>
                      <p className="text-sm text-[#43474d]">
                        مراقبة ذكية متطورة على مدار الساعة، أنظمة تنقية هواء متقدمة HEPA، وبوابات دخول إلكترونية بيومترية آمنة.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold bg-white text-[#43474d] px-3.5 py-1.5 rounded-full shadow-sm">
                      عوازل صوتية 45dB
                    </span>
                    <span className="text-xs font-semibold bg-white text-[#43474d] px-3.5 py-1.5 rounded-full shadow-sm">
                      إنارة صديقة للعين
                    </span>
                    <span className="text-xs font-bold bg-[#82f5c1] text-[#005137] px-3.5 py-1.5 rounded-full">
                      شهادة LEED البلاتينية
                    </span>
                  </div>
                </section>

                {/* نموذج حجز زيارة شخصية */}
                <section
                  id="booking-form"
                  className="rounded-3xl bg-[#0f2942] text-white p-6 sm:p-10 relative overflow-hidden shadow-2xl"
                >
                  <div className="pointer-events-none absolute -left-20 -bottom-20 size-80 rounded-full bg-[#006c4a]/20 blur-3xl" />
                  <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-[#b0c9e8]/15 blur-3xl" />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-xl text-right">
                      <div className="inline-flex items-center gap-1.5 text-[#85f8c4] text-sm font-bold mb-2">
                        <MapPin className="size-4" />
                        <span>حي الصحافة، الرياض</span>
                      </div>
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-3">
                        زوروا الحرم المدرسي واستكشفوا مرافقنا على أرض الواقع
                      </h2>
                      <p className="text-sm sm:text-base text-[#b0c9e8] leading-relaxed">
                        يسر فريق القبول والترحيب استقبالكم في جولة حضورية مرافقة للتعرف عن قرب على المرافق، لقاء الهيئة التدريسية، وتجربة الأجواء المدرسية بأنفسكم.
                      </p>
                    </div>

                    <form
                      onSubmit={handleBookingSubmit}
                      className="bg-white p-5 sm:p-7 rounded-2xl shadow-xl w-full lg:max-w-md text-[#0b1c30] text-right flex flex-col gap-3.5"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-extrabold text-[#0f2942]">
                          تحديد موعد الزيارة
                        </h3>
                        <Calendar className="size-5 text-[#006c4a]" />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-[#43474d] block mb-1">
                          اسم ولي الأمر
                        </label>
                        <input
                          type="text"
                          required
                          value={parentName}
                          onChange={(e) => {
                            setParentName(e.target.value);
                            setBookingSubmitted(false);
                          }}
                          placeholder="الاسم الكريم بالكامل"
                          className="w-full bg-[#eff4ff] px-4 py-2.5 rounded-full text-sm text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#006c4a]/50 placeholder:text-[#74777e]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-bold text-[#43474d] block mb-1">
                            رقم الهاتف
                          </label>
                          <input
                            type="tel"
                            required
                            dir="ltr"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setBookingSubmitted(false);
                            }}
                            placeholder="05XXXXXXXX"
                            className="w-full bg-[#eff4ff] px-4 py-2.5 rounded-full text-sm text-[#0b1c30] text-right focus:outline-none focus:ring-2 focus:ring-[#006c4a]/50 placeholder:text-[#74777e]"
                          />
                        </div>
                        <div>
                          <label htmlFor="booking-grade-level" className="text-xs font-bold text-[#43474d] block mb-1">
                            المرحلة الدراسية
                          </label>
                          <select
                            id="booking-grade-level"
                            aria-label="المرحلة الدراسية"
                            value={gradeLevel}
                            onChange={(e) => setGradeLevel(e.target.value)}
                            className="w-full min-h-[44px] bg-[#eff4ff] px-4 py-2.5 rounded-full text-sm text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#006c4a]/50"
                          >
                            <option>الابتدائية (بنين/بنات)</option>
                            <option>المتوسطة</option>
                            <option>الثانوية</option>
                            <option>رياض الأطفال</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="booking-visit-slot" className="text-xs font-bold text-[#43474d] block mb-1">
                          اليوم المناسب
                        </label>
                        <select
                          id="booking-visit-slot"
                          aria-label="اليوم المناسب لحجز الزيارة"
                          value={visitSlot}
                          onChange={(e) => setVisitSlot(e.target.value)}
                          className="w-full min-h-[44px] bg-[#eff4ff] px-4 py-2.5 rounded-full text-sm text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#006c4a]/50"
                        >
                          <option>الأحد القادم • 10:00 صباحاً</option>
                          <option>الثلاثاء القادم • 11:30 صباحاً</option>
                          <option>الخميس القادم • 01:00 ظهراً</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-1 bg-[#006c4a] hover:bg-[#00583c] text-white text-sm sm:text-base font-bold py-3 rounded-full transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>تأكيد موعد الزيارة</span>
                        <ArrowLeft className="size-4" />
                      </button>

                      {bookingSubmitted && (
                        <div className="mt-1 p-3 rounded-2xl bg-[#82f5c1]/40 text-[#005137] text-xs font-semibold flex items-start gap-2">
                          <CheckCircle2 className="size-4 shrink-0 mt-0.5" />
                          <span>
                            تم استلام طلبكم بنجاح باسم {parentName} للمرحلة {gradeLevel} ({visitSlot}). سيتواصل منسق الزيارات معكم قريباً!
                          </span>
                        </div>
                      )}
                    </form>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* الفوتر */}
      <footer className="w-full bg-white border-t border-[#e5eeff] py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#43474d]">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-bold text-[#0f2942]">أكاديمية المستقبل</span>
            <span className="text-[#c3c6ce]">·</span>
            <span>الرياض، المملكة العربية السعودية</span>
            <span className="text-[#c3c6ce]">·</span>
            <span className="text-[#006c4a] font-medium">نحو تعليم يصنع المستقبل</span>
          </div>
          <div className="text-xs text-[#74777e]">
            © 2025 أكاديمية المستقبل الأهلية. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>

      {/* نافذة تفاصيل المشروع الطلابي */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#001428]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#e5eeff]"
            >
              <div className="relative h-64 w-full bg-[#dce9ff]">
                <ShimmerAcademyImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(min-width: 768px) 576px, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 left-4 size-9 rounded-full bg-white/90 text-[#0f2942] hover:bg-[#006c4a] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="p-6 text-right space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#006c4a]">
                  <span>{selectedProject.badgeLabel}</span>
                  <span className="text-[#74777e]">{selectedProject.team}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0f2942]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-[#43474d] leading-relaxed">
                  {selectedProject.details}
                </p>
                <div className="p-3.5 rounded-2xl bg-[#eff4ff] text-xs sm:text-sm text-[#0f2942] font-semibold">
                  الأثر والنتائج: {selectedProject.impact}
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      switchToBookingForm();
                    }}
                    className="bg-[#006c4a] hover:bg-[#00583c] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    حجز زيارة لمختبرات الابتكار
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* نافذة تفاصيل المرحلة الأكاديمية */}
      <AnimatePresence>
        {selectedStage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#001428]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedStage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#e5eeff]"
            >
              <div className="relative h-60 w-full bg-[#dce9ff]">
                <ShimmerAcademyImage
                  src={selectedStage.image}
                  alt={selectedStage.title}
                  fill
                  sizes="(min-width: 768px) 576px, 100vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedStage(null)}
                  className="absolute top-4 left-4 size-9 rounded-full bg-white/90 text-[#0f2942] hover:bg-[#006c4a] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="p-6 text-right space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#006c4a]">
                  <span>{selectedStage.curriculumTag}</span>
                  <span className="text-[#74777e]">{selectedStage.gradeLabel}</span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0f2942]">
                  {selectedStage.title}
                </h3>
                <p className="text-sm text-[#43474d] leading-relaxed">
                  {selectedStage.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {selectedStage.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#0b1c30]"
                    >
                      <CheckCircle2 className="size-4 text-[#006c4a] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStage(null);
                      switchToBookingForm();
                    }}
                    className="bg-[#006c4a] hover:bg-[#00583c] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
                  >
                    تقديم طلب التحاق
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* نافذة دليل البرامج PDF */}
      <AnimatePresence>
        {isGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#001428]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsGuideOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-[#e5eeff] text-right space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0f2942]">
                  ملخص دليل البرامج الأكاديمية 2025/2026
                </h3>
                <button
                  type="button"
                  onClick={() => setIsGuideOpen(false)}
                  className="size-8 rounded-full bg-[#eff4ff] text-[#0f2942] hover:bg-[#006c4a] hover:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="text-sm text-[#43474d] leading-relaxed">
                يتضمن الدليل الكامل الخطط الدراسية للمسار الوطني المطور ومسار البكالوريا الدولية (IB DP)، ساعات مختبرات STEAM، ونظام التوجيه الجامعي.
              </p>
              <div className="space-y-2 bg-[#f8f9ff] p-4 rounded-2xl border border-[#e5eeff] text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="font-bold text-[#0f2942]">نسبة الطلاب إلى المعلمين</span>
                  <span className="text-[#006c4a] font-bold tabular-nums">12:1</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#0f2942]">الاعتمادات الدولية</span>
                  <span className="text-[#43474d]">IB · Cognia · Cambridge</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[#0f2942]">لغات التدريس</span>
                  <span className="text-[#43474d]">العربية والإنجليزية (ثنائي اللغة)</span>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsGuideOpen(false);
                    switchToBookingForm();
                  }}
                  className="bg-[#006c4a] hover:bg-[#00583c] text-white text-xs sm:text-sm font-bold px-6 py-2.5 rounded-full cursor-pointer"
                >
                  طلب نسخة مطبوعة أثناء الزيارة
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* نافذة الجولة الافتراضية 360° */}
      <AnimatePresence>
        {isTourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#001428]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setIsTourOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl border border-[#e5eeff] text-right space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg sm:text-xl font-extrabold text-[#0f2942]">
                  الجولة الافتراضية 360° — {activeTourZone.name}
                </span>
                <button
                  type="button"
                  onClick={() => setIsTourOpen(false)}
                  className="size-8 rounded-full bg-[#dce9ff] flex items-center justify-center text-[#0b1c30] hover:bg-[#006c4a] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="relative w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-[#0f2942]">
                <ShimmerAcademyImage
                  key={activeTourZone.image}
                  src={activeTourZone.image}
                  alt={activeTourZone.name}
                  fill
                  sizes="(min-width: 1024px) 800px, 100vw"
                  referrerPolicy="no-referrer"
                  skeletonDark
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001428]/85 via-transparent to-transparent flex flex-col justify-end p-5">
                  <p className="text-sm font-bold text-white">{activeTourZone.name}</p>
                  <p className="text-xs text-[#d1e4ff] mt-1">{activeTourZone.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {TOUR_ZONES.map((zone, idx) => (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveTourZoneIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeTourZoneIndex === idx
                        ? 'bg-[#006c4a] text-white'
                        : 'bg-[#eff4ff] text-[#43474d] hover:bg-[#dce9ff]'
                    }`}
                  >
                    {zone.name}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
