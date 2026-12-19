export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  skipToContent: string;
  nav: {
    projects: string;
    about: string;
    experience: string;
    contact: string;
    cv: string;
    openMenu: string;
    closeMenu: string;
    home: string;
  };
  hero: {
    label: string;
    heading: string;
    body: string;
    ctaProjects: string;
    ctaCv: string;
    showcaseLabel: string;
    pause: string;
    play: string;
    photoAlt: string;
  };
  sections: {
    projects: { title: string; subtitle: string };
    about: { title: string; subtitle: string };
    experience: { title: string; subtitle: string };
    skills: { title: string; subtitle: string };
    contact: { title: string; subtitle: string };
  };
  projects: {
    problem: string;
    solution: string;
    stack: string;
    viewProject: string;
    github: string;
    overview: string;
    features: string;
    architecture: string;
    decisions: string;
    screenshots: string;
    limitations: string;
    future: string;
    back: string;
    allTitle: string;
    allSubtitle: string;
    metaStars: string;
    metaForks: string;
    metaUpdated: string;
    metaLanguage: string;
    independentNote: string;
    imageUnavailable: string;
    results: string;
    other: string;
  };
  about: {
    paragraphs: string[];
  };
  experience: {
    present: string;
    current: string;
    education: string;
  };
  skills: {
    groups: {
      frontend: string;
      backend: string;
      mobile: string;
      desktop: string;
      computerVision: string;
      data: string;
    };
  };
  contact: {
    intro: string;
    social: string;
    formTitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    emailCta: string;
    copyEmail: string;
    copied: string;
    directMail: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
  theme: {
    light: string;
    dark: string;
  };
};

const tr: Dictionary = {
  meta: {
    title: "Atilla Mercimek — Yazılım Mühendisi",
    description:
      "Java, .NET, React ve Flutter ile kurumsal izleme, analiz ve planlama yazılımları geliştiren yazılım mühendisi.",
    ogLocale: "tr_TR",
  },
  skipToContent: "Ana içeriğe geç",
  nav: {
    projects: "Projeler",
    about: "Hakkımda",
    experience: "Deneyim",
    contact: "İletişim",
    cv: "CV",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    home: "Ana sayfa",
  },
  hero: {
    label: "Yazılım Mühendisi",
    heading: "Kurumsal izleme, analiz ve planlama yazılımları geliştiriyorum.",
    body: "Atatürk Üniversitesi Yazılım Mühendisliği mezunuyum. Java ve .NET ile sunucu ve masaüstü, React ile web, Flutter ve React Native ile mobil uygulamalar yazıyorum. Öne çıkan projelerim internet olmadan da çalışacak şekilde tasarlandı.",
    ctaProjects: "Projeleri incele",
    ctaCv: "CV'yi görüntüle",
    showcaseLabel: "Öne çıkan projeler",
    pause: "Geçişi durdur",
    play: "Geçişi başlat",
    photoAlt: "Atilla Mercimek",
  },
  sections: {
    projects: { title: "Seçili projeler", subtitle: "Her biri belirli bir ihtiyaçtan çıktı. Sonuçlar, sınırlarıyla birlikte yazılı." },
    about: { title: "Nasıl çalışıyorum", subtitle: "" },
    experience: { title: "Deneyim ve eğitim", subtitle: "" },
    skills: { title: "Kullandığım araçlar", subtitle: "" },
    contact: { title: "İletişim", subtitle: "" },
  },
  projects: {
    problem: "Problem",
    solution: "Çözüm",
    stack: "Teknolojiler",
    viewProject: "Detaylar",
    github: "GitHub",
    overview: "Genel Bakış",
    features: "Özellikler",
    architecture: "Mimari",
    decisions: "Kararlar",
    screenshots: "Ekran görüntüleri",
    limitations: "Sınırlar",
    future: "Sıradaki adımlar",
    back: "Tüm projelere dön",
    allTitle: "Tüm projeler",
    allSubtitle: "Portföydeki çalışmaların tamamı.",
    metaStars: "Stars",
    metaForks: "Forks",
    metaUpdated: "Son güncelleme",
    metaLanguage: "Dil",
    independentNote: "Bağımsız çalışma",
    imageUnavailable: "Görsel yakında eklenecek",
    results: "Ölçülen sonuçlar",
    other: "Diğer projeler",
  },
  about: {
    paragraphs: [
      "Önce işin sahada nasıl yürüdüğüne bakarım. Veri modelini, iş kurallarını ve ekranları buna göre kurarım.",
      "Bir projeye sayı yazıyorsam ölçmüşümdür. Neyi henüz denemediğimi de yazarım.",
      "Şu sıralar ağırlığım Java ve Spring Boot ile sunucu tarafı geliştirmede.",
    ],
  },
  experience: {
    present: "Devam ediyor",
    current: "Güncel",
    education: "Eğitim",
  },
  skills: {
    groups: {
      backend: "Sunucu",
      desktop: "Masaüstü",
      frontend: "Web",
      mobile: "Mobil",
      computerVision: "Bilgisayarlı görü",
      data: "Veri ve altyapı",
    },
  },
  contact: {
    intro: "Proje, iş birliği veya teknik bir konuşma için yazabilirsiniz.",
    social: "Bağlantılar",
    formTitle: "Mesaj gönder",
    name: "Ad Soyad",
    email: "E-posta",
    message: "Mesajınız",
    send: "Gönder",
    sending: "Gönderiliyor…",
    success: "Mesajınız bana ulaştı. En kısa sürede dönüş yapacağım.",
    error: "Mesaj gönderilemedi. Doğrudan e-posta yazabilirsiniz:",
    emailCta: "E-posta gönder",
    copyEmail: "Adresi kopyala",
    copied: "Kopyalandı",
    directMail: "Doğrudan yaz",
  },
  footer: {
    rights: "Yazılım Mühendisi",
    builtWith: "Next.js ile oluşturuldu",
  },
  theme: {
    light: "Açık tema",
    dark: "Koyu tema",
  },
};

export default tr;
