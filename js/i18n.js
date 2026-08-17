/**
 * Drivus i18n engine
 * Supports: en (English), fr (Français), ar (العربية)
 * Usage in HTML:
 *   <span data-i18n="nav.home"></span>
 *   <input data-i18n-placeholder="booking.pickupLocation">
 *   <img data-i18n-alt="hero.slide1.title">
 */
(function (window) {
  "use strict";

  const STORAGE_KEY = "drivus_lang";
  const DEFAULT_LANG = "en";
  const SUPPORTED = ["en", "fr", "ar"];

  const dict = {
    en: {
      meta: {
        title: "Drivus | Premium Car Rental in Tangier, Morocco",
        description: "Rent a reliable, well-maintained car in Tangier. Transparent pricing, airport/port/hotel delivery and local support in English, French and Arabic."
      },
      topbar: {
        tagline: "Premium car rental in Tangier, Morocco",
        call: "Call +212 779 063 241 · Local support"
      },
      nav: {
        home: "Home",
        fleet: "Our Fleet",
        services: "Services",
        about: "About",
        contact: "Contact",
        book: "Book a car",
        menu: "Menu",
        close: "Close menu"
      },
      hero: {
        slide1: {
          title: "Your journey starts here",
          desc: "Rent your car with confidence and discover Tangier and Morocco in comfort and style."
        },
        slide2: {
          title: "A modern, reliable fleet",
          desc: "Clean, well-maintained vehicles prepared to make every journey comfortable and reliable."
        },
        slide3: {
          title: "Transparent pricing",
          desc: "Clear and straightforward rental prices with no unnecessary surprises."
        },
        slide4: {
          title: "Local service, professional standards",
          desc: "A local Tangier team ready to support you before and throughout your journey."
        },
        slide5: {
          title: "Discover Morocco your way",
          desc: "From Tangier to Chefchaouen, Marrakech and beyond — choose your car and hit the road."
        },
        location: "Tangier · Morocco",
        bookCar: "Book a car",
        exploreFleet: "Explore our fleet",
        pause: "Pause slideshow",
        play: "Play slideshow",
        prev: "Previous slide",
        next: "Next slide",
        goTo: "Go to slide"
      },
      booking: {
        kicker: "Book in minutes",
        title: "Find your car",
        pickupLocation: "Pick-up location",
        dropoffLocation: "Drop-off location",
        pickupDate: "Pick-up date & time",
        dropoffDate: "Drop-off date & time",
        submit: "Search available cars",
        submitting: "Checking availability…",
        tangier: "Tangier",
        errors: {
          required: "This field is required.",
          invalidPickup: "Please select a valid pick-up date.",
          invalidDropoff: "Please select a valid drop-off date.",
          pastDate: "The pick-up date cannot be in the past.",
          dropoffBeforePickup: "Drop-off must be after pick-up.",
          minDuration: "Minimum rental duration is 24 hours.",
          generic: "Please check the highlighted fields."
        },
        success: "Great — we found available cars for your dates."
      },
      fleet: {
        kicker: "Our fleet",
        title: "Choose your way to move.",
        subtitle: "From economical city cars to spacious premium SUVs — every vehicle is prepared for the road.",
        viewAll: "View all vehicles",
        viewVehicle: "View vehicle",
        bookNow: "Book now",
        perDay: "/ day",
        seats: "seats",
        automatic: "Automatic",
        manual: "Manual",
        petrol: "Petrol",
        diesel: "Diesel",
        hybrid: "Hybrid",
        electric: "Electric",
        available: "Available",
        unavailable: "Unavailable for selected dates",
        loading: "Loading vehicles…",
        empty: "No vehicles match your filters right now.",
        error: "We couldn't load the fleet. Please try again in a moment.",
        filters: {
          all: "All categories",
          economy: "Economy",
          sedan: "Sedan",
          suv: "SUV",
          premiumSuv: "Premium SUV",
          luxurySuv: "Luxury SUV"
        }
      },
      vehicle: {
        specs: "Specifications",
        description: "Description",
        features: "Features",
        gallery: "Gallery",
        bookThis: "Book this vehicle",
        backToFleet: "Back to fleet",
        notFound: "We couldn't find this vehicle.",
        notFoundDesc: "It may have been removed from the fleet. Browse the rest of our vehicles instead.",
        doors: "Doors",
        luggage: "Luggage",
        transmission: "Transmission",
        fuel: "Fuel type",
        year: "Year",
        ac: "Air conditioning",
        yes: "Yes",
        no: "No"
      },
      services: {
        kicker: "Services",
        title: "Everything you need for a smooth rental.",
        carRental: { title: "Car Rental", desc: "Short and medium-term car rental with a clean, well-maintained fleet." },
        airport: { title: "Airport Delivery", desc: "We deliver your car directly to Tangier Ibn Battouta Airport." },
        port: { title: "Port Delivery", desc: "Pick up your vehicle close to Tangier Med and Tangier City Port." },
        hotel: { title: "Hotel Delivery", desc: "Car delivery to your hotel, depending on the area." },
        longTerm: { title: "Long-Term Rental", desc: "Flexible long-term rental solutions for extended stays." },
        support: { title: "Local Support", desc: "A local Tangier team available to help throughout your rental." }
      },
      about: {
        kicker: "Our story",
        title: "A local agency you can trust.",
        p1: "Drivus is a local car rental company based in Tangier, offering reliable vehicles and professional service to residents and visitors alike.",
        p2: "We work with tourists and local clients, delivering cars to the airport, the port and select hotels, with support available in English, French and Arabic.",
        checklist: {
          local: "Locally owned and operated in Tangier",
          languages: "English, French & Arabic support",
          delivery: "Airport, port and hotel delivery",
          fleet: "A well-maintained, reliable fleet"
        }
      },
      contact: {
        kicker: "Contact",
        title: "Let's get you on the road.",
        subtitle: "Send us your dates and preferred vehicle — we'll confirm availability quickly.",
        name: "Full name",
        email: "Email address",
        phone: "Phone number",
        message: "Message",
        send: "Send message",
        sending: "Sending…",
        address: "Tangier, Morocco",
        successTitle: "Message sent",
        success: "Thank you — your message has been received. Our team will get back to you shortly.",
        errorTitle: "Something went wrong",
        error: "We couldn't send your message. Please try again or contact us on WhatsApp.",
        errors: {
          name: "Please enter your full name.",
          email: "Please enter a valid email address.",
          phone: "Please enter a valid phone number.",
          message: "Please write a short message."
        }
      },
      status: {
        pending: "Pending",
        confirmed: "Confirmed",
        cancelled: "Cancelled",
        completed: "Completed"
      },
      footer: {
        tagline: "Premium car rental in Tangier, Morocco. Reliable vehicles and warm local service for every journey.",
        explore: "Explore",
        contact: "Contact",
        book: "Book",
        bookText: "Tell us your dates and preferred vehicle. We will confirm availability quickly.",
        requestCar: "Request a car",
        rights: "All rights reserved."
      },
      whatsapp: "WhatsApp",
      common: {
        loading: "Loading…",
        error: "Something went wrong.",
        notFound: "Not found.",
        empty: "Nothing to show yet.",
        currency: "MAD",
        day: "day",
        days: "days"
      }
    },

    fr: {
      meta: {
        title: "Drivus | Location de voitures premium à Tanger, Maroc",
        description: "Louez une voiture fiable et bien entretenue à Tanger. Tarifs transparents, livraison aéroport/port/hôtel et support local en français, anglais et arabe."
      },
      topbar: {
        tagline: "Location de voitures premium à Tanger, Maroc",
        call: "Appelez le +212 779 063 241 · Support local"
      },
      nav: {
        home: "Accueil",
        fleet: "Notre flotte",
        services: "Services",
        about: "À propos",
        contact: "Contact",
        book: "Réserver une voiture",
        menu: "Menu",
        close: "Fermer le menu"
      },
      hero: {
        slide1: {
          title: "Votre voyage commence ici",
          desc: "Louez votre voiture en toute confiance et découvrez Tanger et le Maroc avec confort et élégance."
        },
        slide2: {
          title: "Une flotte moderne et fiable",
          desc: "Des véhicules propres et bien entretenus pour un trajet confortable et sûr."
        },
        slide3: {
          title: "Des tarifs clairs et transparents",
          desc: "Des prix de location clairs, sans mauvaises surprises."
        },
        slide4: {
          title: "Service local, standards professionnels",
          desc: "Une équipe locale à Tanger prête à vous accompagner avant et pendant votre voyage."
        },
        slide5: {
          title: "Découvrez le Maroc à votre façon",
          desc: "De Tanger à Chefchaouen, Marrakech et au-delà — choisissez votre voiture et prenez la route."
        },
        location: "Tanger · Maroc",
        bookCar: "Réserver une voiture",
        exploreFleet: "Voir notre flotte",
        pause: "Mettre en pause",
        play: "Lancer le diaporama",
        prev: "Diapositive précédente",
        next: "Diapositive suivante",
        goTo: "Aller à la diapositive"
      },
      booking: {
        kicker: "Réservez en quelques minutes",
        title: "Trouvez votre voiture",
        pickupLocation: "Lieu de prise en charge",
        dropoffLocation: "Lieu de restitution",
        pickupDate: "Date et heure de prise en charge",
        dropoffDate: "Date et heure de restitution",
        submit: "Rechercher les voitures disponibles",
        submitting: "Vérification de la disponibilité…",
        tangier: "Tanger",
        errors: {
          required: "Ce champ est obligatoire.",
          invalidPickup: "Veuillez sélectionner une date de prise en charge valide.",
          invalidDropoff: "Veuillez sélectionner une date de restitution valide.",
          pastDate: "La date de prise en charge ne peut pas être dans le passé.",
          dropoffBeforePickup: "La restitution doit avoir lieu après la prise en charge.",
          minDuration: "La durée de location minimale est de 24 heures.",
          generic: "Veuillez vérifier les champs surlignés."
        },
        success: "Nous avons trouvé des voitures disponibles pour vos dates."
      },
      fleet: {
        kicker: "Notre flotte",
        title: "Choisissez votre façon de rouler.",
        subtitle: "Des citadines économiques aux SUV premium spacieux — chaque véhicule est prêt pour la route.",
        viewAll: "Voir tous les véhicules",
        viewVehicle: "Voir le véhicule",
        bookNow: "Réserver",
        perDay: "/ jour",
        seats: "places",
        automatic: "Automatique",
        manual: "Manuelle",
        petrol: "Essence",
        diesel: "Diesel",
        hybrid: "Hybride",
        electric: "Électrique",
        available: "Disponible",
        unavailable: "Indisponible pour ces dates",
        loading: "Chargement des véhicules…",
        empty: "Aucun véhicule ne correspond à vos filtres pour le moment.",
        error: "Impossible de charger la flotte. Merci de réessayer.",
        filters: {
          all: "Toutes les catégories",
          economy: "Économique",
          sedan: "Berline",
          suv: "SUV",
          premiumSuv: "SUV premium",
          luxurySuv: "SUV de luxe"
        }
      },
      vehicle: {
        specs: "Caractéristiques",
        description: "Description",
        features: "Équipements",
        gallery: "Galerie",
        bookThis: "Réserver ce véhicule",
        backToFleet: "Retour à la flotte",
        notFound: "Ce véhicule est introuvable.",
        notFoundDesc: "Il a peut-être été retiré de la flotte. Découvrez nos autres véhicules.",
        doors: "Portes",
        luggage: "Bagages",
        transmission: "Transmission",
        fuel: "Carburant",
        year: "Année",
        ac: "Climatisation",
        yes: "Oui",
        no: "Non"
      },
      services: {
        kicker: "Services",
        title: "Tout ce qu'il faut pour une location sereine.",
        carRental: { title: "Location de voitures", desc: "Location courte et moyenne durée avec une flotte propre et bien entretenue." },
        airport: { title: "Livraison à l'aéroport", desc: "Nous livrons votre voiture directement à l'aéroport de Tanger Ibn Battouta." },
        port: { title: "Livraison au port", desc: "Récupérez votre véhicule à proximité de Tanger Med et du port de Tanger Ville." },
        hotel: { title: "Livraison à l'hôtel", desc: "Livraison de la voiture à votre hôtel, selon la zone." },
        longTerm: { title: "Location longue durée", desc: "Des solutions de location longue durée flexibles pour les longs séjours." },
        support: { title: "Support local", desc: "Une équipe locale à Tanger disponible tout au long de votre location." }
      },
      about: {
        kicker: "Notre histoire",
        title: "Une agence locale de confiance.",
        p1: "Drivus est une agence de location de voitures locale basée à Tanger, offrant des véhicules fiables et un service professionnel aux résidents comme aux visiteurs.",
        p2: "Nous accompagnons touristes et clients locaux, avec livraison à l'aéroport, au port et dans certains hôtels, et un support disponible en français, anglais et arabe.",
        checklist: {
          local: "Agence locale, basée et gérée à Tanger",
          languages: "Support en français, anglais et arabe",
          delivery: "Livraison aéroport, port et hôtel",
          fleet: "Une flotte fiable et bien entretenue"
        }
      },
      contact: {
        kicker: "Contact",
        title: "Prenons la route ensemble.",
        subtitle: "Envoyez-nous vos dates et le véhicule souhaité — nous confirmons la disponibilité rapidement.",
        name: "Nom complet",
        email: "Adresse e-mail",
        phone: "Numéro de téléphone",
        message: "Message",
        send: "Envoyer le message",
        sending: "Envoi en cours…",
        address: "Tanger, Maroc",
        successTitle: "Message envoyé",
        success: "Merci — votre message a bien été reçu. Notre équipe vous répondra rapidement.",
        errorTitle: "Une erreur est survenue",
        error: "Impossible d'envoyer votre message. Réessayez ou contactez-nous sur WhatsApp.",
        errors: {
          name: "Veuillez saisir votre nom complet.",
          email: "Veuillez saisir une adresse e-mail valide.",
          phone: "Veuillez saisir un numéro de téléphone valide.",
          message: "Veuillez écrire un court message."
        }
      },
      status: {
        pending: "En attente",
        confirmed: "Confirmée",
        cancelled: "Annulée",
        completed: "Terminée"
      },
      footer: {
        tagline: "Location de voitures premium à Tanger, Maroc. Des véhicules fiables et un service local chaleureux pour chaque trajet.",
        explore: "Explorer",
        contact: "Contact",
        book: "Réserver",
        bookText: "Indiquez-nous vos dates et le véhicule souhaité. Nous confirmons rapidement la disponibilité.",
        requestCar: "Demander une voiture",
        rights: "Tous droits réservés."
      },
      whatsapp: "WhatsApp",
      common: {
        loading: "Chargement…",
        error: "Une erreur est survenue.",
        notFound: "Introuvable.",
        empty: "Rien à afficher pour le moment.",
        currency: "MAD",
        day: "jour",
        days: "jours"
      }
    },

    ar: {
      meta: {
        title: "درايفوس | كراء سيارات فاخرة في طنجة، المغرب",
        description: "استأجر سيارة موثوقة ومصانة جيدًا في طنجة. أسعار شفافة، توصيل إلى المطار والميناء والفندق، ودعم محلي بالعربية والفرنسية والإنجليزية."
      },
      topbar: {
        tagline: "كراء سيارات فاخرة في طنجة، المغرب",
        call: "اتصل بنا +212 779 063 241 · دعم محلي"
      },
      nav: {
        home: "الرئيسية",
        fleet: "أسطولنا",
        services: "خدماتنا",
        about: "من نحن",
        contact: "اتصل بنا",
        book: "احجز سيارة",
        menu: "القائمة",
        close: "إغلاق القائمة"
      },
      hero: {
        slide1: {
          title: "رحلتك تبدأ من هنا",
          desc: "استأجر سيارتك بسهولة واكتشف طنجة والمغرب براحة وأناقة."
        },
        slide2: {
          title: "أسطول حديث وموثوق",
          desc: "سيارات نظيفة، مجهزة ومصانة بعناية لتمنحك تجربة قيادة مريحة وآمنة."
        },
        slide3: {
          title: "أسعار واضحة وشفافة",
          desc: "نعتمد أسعارًا واضحة دون مفاجآت، لتعرف دائمًا ما تدفعه."
        },
        slide4: {
          title: "خدمة محلية، بمعايير احترافية",
          desc: "فريق محلي في طنجة جاهز لمساعدتك قبل وأثناء رحلتك."
        },
        slide5: {
          title: "اكتشف المغرب على طريقتك",
          desc: "من طنجة إلى شفشاون ومراكش والصحراء، اختر سيارتك وانطلق."
        },
        location: "طنجة · المغرب",
        bookCar: "احجز سيارة",
        exploreFleet: "اكتشف أسطولنا",
        pause: "إيقاف العرض مؤقتًا",
        play: "تشغيل العرض",
        prev: "الشريحة السابقة",
        next: "الشريحة التالية",
        goTo: "الانتقال إلى الشريحة"
      },
      booking: {
        kicker: "احجز في دقائق",
        title: "ابحث عن سيارتك",
        pickupLocation: "مكان الاستلام",
        dropoffLocation: "مكان التسليم",
        pickupDate: "تاريخ ووقت الاستلام",
        dropoffDate: "تاريخ ووقت التسليم",
        submit: "ابحث عن سيارات متاحة",
        submitting: "جارٍ التحقق من التوفر…",
        tangier: "طنجة",
        errors: {
          required: "هذا الحقل مطلوب.",
          invalidPickup: "يرجى اختيار تاريخ استلام صالح.",
          invalidDropoff: "يرجى اختيار تاريخ تسليم صالح.",
          pastDate: "لا يمكن أن يكون تاريخ الاستلام في الماضي.",
          dropoffBeforePickup: "يجب أن يكون تاريخ التسليم بعد تاريخ الاستلام.",
          minDuration: "الحد الأدنى لمدة الكراء هو 24 ساعة.",
          generic: "يرجى التحقق من الحقول المحددة."
        },
        success: "وجدنا سيارات متاحة للتواريخ التي اخترتها."
      },
      fleet: {
        kicker: "أسطولنا",
        title: "اختر طريقتك في التنقل.",
        subtitle: "من السيارات الاقتصادية إلى الـSUV الفاخرة الواسعة — كل سيارة جاهزة للطريق.",
        viewAll: "عرض جميع السيارات",
        viewVehicle: "عرض السيارة",
        bookNow: "احجز الآن",
        perDay: "/ يوم",
        seats: "مقاعد",
        automatic: "أوتوماتيك",
        manual: "يدوي",
        petrol: "بنزين",
        diesel: "ديزل",
        hybrid: "هجين",
        electric: "كهربائي",
        available: "متاحة",
        unavailable: "غير متاحة في التواريخ التي اخترتها",
        loading: "جارٍ تحميل السيارات…",
        empty: "لا توجد سيارات مطابقة لمرشحاتك حاليًا.",
        error: "تعذر تحميل الأسطول. يرجى المحاولة مرة أخرى.",
        filters: {
          all: "جميع الفئات",
          economy: "اقتصادية",
          sedan: "سيدان",
          suv: "SUV",
          premiumSuv: "SUV فاخرة",
          luxurySuv: "SUV فائقة الفخامة"
        }
      },
      vehicle: {
        specs: "المواصفات",
        description: "الوصف",
        features: "المميزات",
        gallery: "معرض الصور",
        bookThis: "احجز هذه السيارة",
        backToFleet: "العودة إلى الأسطول",
        notFound: "لم نتمكن من العثور على هذه السيارة.",
        notFoundDesc: "ربما تمت إزالتها من الأسطول. تصفح باقي سياراتنا بدلًا من ذلك.",
        doors: "الأبواب",
        luggage: "الأمتعة",
        transmission: "ناقل الحركة",
        fuel: "نوع الوقود",
        year: "سنة الصنع",
        ac: "تكييف الهواء",
        yes: "نعم",
        no: "لا"
      },
      services: {
        kicker: "خدماتنا",
        title: "كل ما تحتاجه لتجربة كراء سلسة.",
        carRental: { title: "كراء السيارات", desc: "كراء سيارات لفترات قصيرة ومتوسطة بأسطول نظيف ومصان بعناية." },
        airport: { title: "توصيل إلى المطار", desc: "نوصّل سيارتك مباشرة إلى مطار طنجة ابن بطوطة." },
        port: { title: "توصيل إلى الميناء", desc: "استلم سيارتك بالقرب من ميناء طنجة المتوسط وميناء طنجة المدينة." },
        hotel: { title: "توصيل إلى الفندق", desc: "إمكانية تسليم السيارة إلى فندقك حسب المنطقة." },
        longTerm: { title: "كراء طويل المدى", desc: "حلول كراء مرنة طويلة المدى للإقامات الممتدة." },
        support: { title: "دعم محلي", desc: "فريق محلي في طنجة متاح طوال فترة الكراء." }
      },
      about: {
        kicker: "قصتنا",
        title: "وكالة محلية يمكنك الوثوق بها.",
        p1: "درايفوس شركة محلية لكراء السيارات مقرها طنجة، توفر سيارات موثوقة وخدمة احترافية للمقيمين والزوار على حد سواء.",
        p2: "نتعامل مع السياح والعملاء المحليين، مع توصيل السيارات إلى المطار والميناء وبعض الفنادق، ودعم متوفر بالعربية والفرنسية والإنجليزية.",
        checklist: {
          local: "شركة محلية مقرها وإدارتها في طنجة",
          languages: "دعم بالعربية والفرنسية والإنجليزية",
          delivery: "توصيل إلى المطار والميناء والفندق",
          fleet: "أسطول موثوق ومصان بعناية"
        }
      },
      contact: {
        kicker: "اتصل بنا",
        title: "لنجهز لك الطريق.",
        subtitle: "أرسل لنا تواريخك والسيارة المفضلة لديك — سنؤكد التوفر بسرعة.",
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        message: "الرسالة",
        send: "إرسال الرسالة",
        sending: "جارٍ الإرسال…",
        address: "طنجة، المغرب",
        successTitle: "تم إرسال الرسالة",
        success: "شكرًا لك — تم استلام رسالتك. سيتواصل معك فريقنا قريبًا.",
        errorTitle: "حدث خطأ ما",
        error: "تعذر إرسال رسالتك. يرجى المحاولة مرة أخرى أو التواصل معنا عبر واتساب.",
        errors: {
          name: "يرجى إدخال اسمك الكامل.",
          email: "يرجى إدخال بريد إلكتروني صالح.",
          phone: "يرجى إدخال رقم هاتف صالح.",
          message: "يرجى كتابة رسالة قصيرة."
        }
      },
      status: {
        pending: "قيد الانتظار",
        confirmed: "مؤكد",
        cancelled: "ملغى",
        completed: "مكتمل"
      },
      footer: {
        tagline: "كراء سيارات فاخرة في طنجة، المغرب. سيارات موثوقة وخدمة محلية دافئة لكل رحلة.",
        explore: "استكشف",
        contact: "اتصل بنا",
        book: "احجز",
        bookText: "أخبرنا بتواريخك والسيارة المفضلة لديك. سنؤكد التوفر بسرعة.",
        requestCar: "اطلب سيارة",
        rights: "جميع الحقوق محفوظة."
      },
      whatsapp: "واتساب",
      common: {
        loading: "جارٍ التحميل…",
        error: "حدث خطأ ما.",
        notFound: "غير موجود.",
        empty: "لا يوجد شيء لعرضه بعد.",
        currency: "درهم",
        day: "يوم",
        days: "أيام"
      }
    }
  };

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function detectInitialLang() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.includes(stored)) return stored;
    } catch (e) { /* storage unavailable */ }
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : DEFAULT_LANG;
  }

  const I18n = {
    current: detectInitialLang(),
    supported: SUPPORTED,

    t(key, fallback) {
      const value = getNested(dict[this.current], key);
      if (value !== undefined) return value;
      const enValue = getNested(dict.en, key);
      return enValue !== undefined ? enValue : (fallback || key);
    },

    setLang(lang) {
      if (!SUPPORTED.includes(lang)) return;
      this.current = lang;
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      this.apply();
      document.dispatchEvent(new CustomEvent("drivus:langchange", { detail: { lang } }));
    },

    dir(lang) {
      return (lang || this.current) === "ar" ? "rtl" : "ltr";
    },

    apply(root) {
      const scope = root || document;
      const lang = this.current;
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", this.dir(lang));
      document.body && document.body.classList.toggle("is-rtl", lang === "ar");

      scope.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        const val = this.t(key);
        if (val !== undefined) el.textContent = val;
      });
      scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        const val = this.t(key);
        if (val !== undefined) el.innerHTML = val;
      });
      scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", this.t(key));
      });
      scope.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
        const key = el.getAttribute("data-i18n-aria-label");
        el.setAttribute("aria-label", this.t(key));
      });
      scope.querySelectorAll("[data-i18n-alt]").forEach((el) => {
        const key = el.getAttribute("data-i18n-alt");
        el.setAttribute("alt", this.t(key));
      });
      scope.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
      });

      document.title = this.t("meta.title");
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", this.t("meta.description"));
    },

    init() {
      document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => this.setLang(btn.getAttribute("data-lang")));
      });
      this.apply();
    }
  };

  window.DrivusI18n = I18n;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => I18n.init());
  } else {
    I18n.init();
  }
})(window);
