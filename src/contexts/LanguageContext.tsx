import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.events": "Events",
    "nav.planner": "Plan Your Event",
    "nav.login": "Login",
    "nav.signup": "Sign Up",
    
    // Hero
    "hero.badge": "Homs City's Premier Event Platform",
    "hero.title1": "Experience the",
    "hero.title2": "Magic",
    "hero.title3": "of Homs Nightlife",
    "hero.subtitle": "Discover exclusive concerts, festivals, and private events. Book your unforgettable moments with just a few clicks.",
    "hero.exploreEvents": "Explore Events",
    "hero.planEvent": "Plan Your Event",
    "hero.eventsMonth": "Events/Month",
    "hero.happyGuests": "Happy Guests",
    "hero.satisfaction": "Satisfaction",
    "hero.scroll": "Scroll to explore",
    
    // Partners
    "partners.badge": "Trusted By The Best",
    "partners.title": "Our",
    "partners.titleHighlight": "Partners",
    "partners.subtitle": "Collaborating with Homs' finest venues and event organizers",
    
    // Featured Events
    "featured.badge": "Hot Right Now",
    "featured.title": "Featured",
    "featured.titleHighlight": "Events",
    "featured.subtitle": "Don't miss out on the hottest events in Homs this month",
    
    // Upcoming Events
    "upcoming.badge": "Coming Soon",
    "upcoming.title": "Upcoming",
    "upcoming.titleHighlight": "Events",
    "upcoming.subtitle": "Plan ahead and secure your spot at these amazing events",
    
    // Features
    "features.title": "Why Choose",
    "features.titleHighlight": "Homs Events",
    "features.subtitle": "Your trusted partner for unforgettable experiences",
    "features.instant": "Instant Booking",
    "features.instantDesc": "Secure your tickets in seconds with our seamless booking system",
    "features.secure": "Secure Payments",
    "features.secureDesc": "Your transactions are protected with industry-standard encryption",
    "features.exclusive": "Exclusive Events",
    "features.exclusiveDesc": "Access to premium events you won't find anywhere else",
    
    // Footer
    "footer.rights": "© 2025 Homs Events. All rights reserved.",
    
    // Event Card
    "event.seats": "seats left",
    "event.soldOut": "Sold Out",
    "event.bookNow": "Book Now",
    "event.featured": "Featured",
    "event.viewDetails": "View Details",
    "event.total": "total",
    "event.more": "more",
    
    // Login Page
    "login.welcomeBack": "Welcome Back",
    "login.signInAccess": "Sign in to access your events",
    "login.email": "Email address",
    "login.password": "Password",
    "login.rememberMe": "Remember me",
    "login.forgotPassword": "Forgot password?",
    "login.signIn": "Sign In",
    "login.noAccount": "Don't have an account?",
    "login.signUp": "Sign up",
    
    // Signup Page
    "signup.createAccount": "Create Account",
    "signup.joinDescription": "Join Homs Events and discover amazing experiences",
    "signup.fullName": "Full name",
    "signup.termsOfService": "Terms of Service",
    "signup.privacyPolicy": "Privacy Policy",
    "signup.agreeTerms": "By signing up, you agree to our",
    "signup.and": "and",
    "signup.haveAccount": "Already have an account?",
    "signup.signIn": "Sign in",
    
    // Events Page
    "events.discover": "Discover",
    "events.discoverTitle": "Events",
    "events.findPerfect": "Find the perfect event for your night out in Homs",
    "events.search": "Search events...",
    "events.filters": "Filters",
    "events.noEvents": "No events found matching",
    
    // Event Details Page
    "details.notFound": "Event not found",
    "details.backToEvents": "Back to Events",
    "details.seatsLeft": "seats left",
    "details.includedServices": "Included Services",
    "details.pricePerSeat": "Price per seat",
    "details.numberOfSeats": "Number of Seats",
    "details.maxSeats": "Max {count} seats available",
    "details.total": "Total",
    "details.proceedToPayment": "Proceed to Payment",
    "details.paymentDetails": "Payment Details",
    "details.creditCard": "Credit Card",
    "details.digitalWallet": "Digital Wallet",
    "details.cardNumber": "Card Number",
    "details.mmYY": "MM/YY",
    "details.cvv": "CVV",
    "details.cardholderName": "Cardholder Name",
    "details.scanWallet": "Scan with your digital wallet app to complete payment",
    "details.seatsXPrice": "{seats} seat{plural} × ${price}",
    "details.processing": "Processing...",
    "details.payAmount": "Pay ${amount}",
    "details.goBack": "Go back",
    "details.bookingConfirmed": "Booking Confirmed!",
    "details.ticketSent": "Your ticket has been sent to your email",
    "details.ticketID": "Ticket ID",
    "details.event": "Event",
    "details.date": "Date",
    "details.seats": "Seats",
    "details.totalPaid": "Total Paid",
    "details.exploreMore": "Explore More Events",
    
    // Event Planner Page
    "planner.privateEvents": "Private Events",
    "planner.planDream": "Plan Your",
    "planner.dreamEvent": "Dream Event",
    "planner.createMemories": "Create unforgettable memories with our personalized event planning service",
    "planner.whatType": "What type of event are you planning?",
    "planner.birthdayParty": "Birthday Party",
    "planner.wedding": "Wedding",
    "planner.graduation": "Graduation",
    "planner.selectServices": "Select your services",
    "planner.venue": "Venue",
    "planner.decoration": "Decoration",
    "planner.catering": "Catering",
    "planner.drinks": "Drinks",
    "planner.fireworks": "Fireworks",
    "planner.premiumSpace": "Premium event space",
    "planner.customDecor": "Custom themed decor",
    "planner.gourmetMeals": "Gourmet meals & snacks",
    "planner.openBar": "Open bar & beverages",
    "planner.lightShow": "Stunning light show",
    "planner.numberOfGuests": "Number of Guests",
    "planner.eventDate": "Event Date",
    "planner.contactInfo": "Your contact information",
    "planner.fullName": "Full Name",
    "planner.emailAddress": "Email Address",
    "planner.phoneNumber": "Phone Number",
    "planner.reviewEvent": "Review your event",
    "planner.eventType": "Event Type",
    "planner.guests": "Guests",
    "planner.people": "people",
    "planner.selectedServices": "Selected Services",
    "planner.contact": "Contact",
    "planner.estimatedTotal": "Estimated Total",
    "planner.back": "Back",
    "planner.continue": "Continue",
    "planner.submitRequest": "Submit Request",
    "planner.requestSubmitted": "Request Submitted!",
    "planner.thankYou": "Thank you for choosing Homs Events! Our team will review your request and contact you within 24 hours.",
    "planner.planAnother": "Plan Another Event",
    
    // NotFound Page
    "notFound.title": "404",
    "notFound.oops": "Oops! Page not found",
    "notFound.returnHome": "Return to Home",
  },
  ar: {
    // Navbar
    "nav.home": "الرئيسية",
    "nav.events": "الفعاليات",
    "nav.planner": "خطط لحدثك",
    "nav.login": "تسجيل الدخول",
    "nav.signup": "إنشاء حساب",
    
    // Hero
    "hero.badge": "منصة الفعاليات الأولى في حمص",
    "hero.title1": "استمتع بـ",
    "hero.title2": "سحر",
    "hero.title3": "ليالي حمص",
    "hero.subtitle": "اكتشف الحفلات الحصرية والمهرجانات والفعاليات الخاصة. احجز لحظاتك التي لا تُنسى ببضع نقرات فقط.",
    "hero.exploreEvents": "استكشف الفعاليات",
    "hero.planEvent": "خطط لحدثك",
    "hero.eventsMonth": "فعالية/شهر",
    "hero.happyGuests": "ضيف سعيد",
    "hero.satisfaction": "رضا العملاء",
    "hero.scroll": "مرر للاستكشاف",
    
    // Partners
    "partners.badge": "موثوق من الأفضل",
    "partners.title": "",
    "partners.titleHighlight": "شركاؤنا",
    "partners.subtitle": "بالتعاون مع أفضل الأماكن ومنظمي الفعاليات في حمص",
    
    // Featured Events
    "featured.badge": "الأكثر رواجاً الآن",
    "featured.title": "الفعاليات",
    "featured.titleHighlight": "المميزة",
    "featured.subtitle": "لا تفوت أهم الفعاليات في حمص هذا الشهر",
    
    // Upcoming Events
    "upcoming.badge": "قريباً",
    "upcoming.title": "الفعاليات",
    "upcoming.titleHighlight": "القادمة",
    "upcoming.subtitle": "خطط مسبقاً واحجز مكانك في هذه الفعاليات الرائعة",
    
    // Features
    "features.title": "لماذا تختار",
    "features.titleHighlight": "حمص إيفنتس",
    "features.subtitle": "شريكك الموثوق لتجارب لا تُنسى",
    "features.instant": "حجز فوري",
    "features.instantDesc": "احجز تذاكرك في ثوانٍ مع نظام الحجز السلس لدينا",
    "features.secure": "دفع آمن",
    "features.secureDesc": "معاملاتك محمية بتشفير بمعايير الصناعة",
    "features.exclusive": "فعاليات حصرية",
    "features.exclusiveDesc": "الوصول إلى فعاليات مميزة لن تجدها في أي مكان آخر",
    
    // Footer
    "footer.rights": "© 2025 حمص إيفنتس. جميع الحقوق محفوظة.",
    
    // Event Card
    "event.seats": "مقعد متبقي",
    "event.soldOut": "نفذت التذاكر",
    "event.bookNow": "احجز الآن",
    "event.featured": "مميز",
    "event.viewDetails": "عرض التفاصيل",
    "event.total": "الإجمالي",
    "event.more": "المزيد",
    
    // Login Page
    "login.welcomeBack": "مرحباً بعودتك",
    "login.signInAccess": "سجل الدخول للوصول إلى فعالياتك",
    "login.email": "عنوان البريد الإلكتروني",
    "login.password": "كلمة المرور",
    "login.rememberMe": "تذكرني",
    "login.forgotPassword": "نسيت كلمة المرور؟",
    "login.signIn": "تسجيل الدخول",
    "login.noAccount": "ليس لديك حساب؟",
    "login.signUp": "إنشاء حساب",
    
    // Signup Page
    "signup.createAccount": "إنشاء حساب",
    "signup.joinDescription": "انضم إلى حمص إيفنتس واكتشف تجارب رائعة",
    "signup.fullName": "الاسم الكامل",
    "signup.termsOfService": "شروط الخدمة",
    "signup.privacyPolicy": "سياسة الخصوصية",
    "signup.agreeTerms": "بإنشاء حساب، أنت توافق على",
    "signup.and": "و",
    "signup.haveAccount": "لديك حساب بالفعل؟",
    "signup.signIn": "تسجيل الدخول",
    
    // Events Page
    "events.discover": "اكتشف",
    "events.discoverTitle": "الفعاليات",
    "events.findPerfect": "ابحث عن الفعالية المثالية لليلة ممتعة في حمص",
    "events.search": "البحث في الفعاليات...",
    "events.filters": "الفلاتر",
    "events.noEvents": "لم يتم العثور على فعاليات تطابق",
    
    // Event Details Page
    "details.notFound": "الفعالية غير موجودة",
    "details.backToEvents": "العودة إلى الفعاليات",
    "details.seatsLeft": "مقعد متبقي",
    "details.includedServices": "الخدمات المشمولة",
    "details.pricePerSeat": "السعر لكل مقعد",
    "details.numberOfSeats": "عدد المقاعد",
    "details.maxSeats": "حد أقصى {count} مقعد متاح",
    "details.total": "الإجمالي",
    "details.proceedToPayment": "المتابعة إلى الدفع",
    "details.paymentDetails": "تفاصيل الدفع",
    "details.creditCard": "بطاقة ائتمانية",
    "details.digitalWallet": "محفظة رقمية",
    "details.cardNumber": "رقم البطاقة",
    "details.mmYY": "شهر/سنة",
    "details.cvv": "CVV",
    "details.cardholderName": "اسم حامل البطاقة",
    "details.scanWallet": "امسح باستخدام تطبيق المحفظة الرقمية لإكمال الدفع",
    "details.seatsXPrice": "{seats} مقعد{plural} × ${price}",
    "details.processing": "جاري المعالجة...",
    "details.payAmount": "دفع ${amount}",
    "details.goBack": "العودة",
    "details.bookingConfirmed": "تم تأكيد الحجز!",
    "details.ticketSent": "تم إرسال تذكرتك إلى بريدك الإلكتروني",
    "details.ticketID": "رقم التذكرة",
    "details.event": "الفعالية",
    "details.date": "التاريخ",
    "details.seats": "المقاعد",
    "details.totalPaid": "المبلغ المدفوع",
    "details.exploreMore": "استكشف المزيد من الفعاليات",
    
    // Event Planner Page
    "planner.privateEvents": "فعاليات خاصة",
    "planner.planDream": "خطط",
    "planner.dreamEvent": "لحدثك المثالي",
    "planner.createMemories": "اصنع ذكريات لا تُنسى مع خدمة تخطيط الفعاليات المخصصة لدينا",
    "planner.whatType": "ما نوع الفعالية التي تخطط لها؟",
    "planner.birthdayParty": "حفلة عيد ميلاد",
    "planner.wedding": "زفاف",
    "planner.graduation": "تخرج",
    "planner.selectServices": "اختر خدماتك",
    "planner.venue": "المكان",
    "planner.decoration": "الديكور",
    "planner.catering": "التموين",
    "planner.drinks": "المشروبات",
    "planner.fireworks": "الألعاب النارية",
    "planner.premiumSpace": "مساحة فعاليات مميزة",
    "planner.customDecor": "ديكور مخصص حسب الموضوع",
    "planner.gourmetMeals": "وجبات فاخرة ووجبات خفيفة",
    "planner.openBar": "بار مفتوح ومشروبات",
    "planner.lightShow": "عرض ضوئي مذهل",
    "planner.numberOfGuests": "عدد الضيوف",
    "planner.eventDate": "تاريخ الفعالية",
    "planner.contactInfo": "معلومات الاتصال الخاصة بك",
    "planner.fullName": "الاسم الكامل",
    "planner.emailAddress": "عنوان البريد الإلكتروني",
    "planner.phoneNumber": "رقم الهاتف",
    "planner.reviewEvent": "مراجعة فعاليتك",
    "planner.eventType": "نوع الفعالية",
    "planner.guests": "الضيوف",
    "planner.people": "شخص",
    "planner.selectedServices": "الخدمات المختارة",
    "planner.contact": "الاتصال",
    "planner.estimatedTotal": "الإجمالي المقدر",
    "planner.back": "رجوع",
    "planner.continue": "متابعة",
    "planner.submitRequest": "إرسال الطلب",
    "planner.requestSubmitted": "تم إرسال الطلب!",
    "planner.thankYou": "شكراً لاختيارك حمص إيفنتس! سيقوم فريقنا بمراجعة طلبك والاتصال بك خلال 24 ساعة.",
    "planner.planAnother": "خطط لحدث آخر",
    
    // NotFound Page
    "notFound.title": "404",
    "notFound.oops": "عذراً! الصفحة غير موجودة",
    "notFound.returnHome": "العودة إلى الصفحة الرئيسية",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  const isRTL = language === "ar";

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
