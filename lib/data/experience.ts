import type { Locale } from "@/lib/i18n/config";
import type { LocalizedString, LocalizedStringList } from "./projects";

export interface ExperienceItem {
  id: string;
  company: LocalizedString;
  position: LocalizedString;
  location: LocalizedString;
  employmentType: LocalizedString;
  startDate: string;
  endDate: string | null;
  description: LocalizedStringList;
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "1",
    company: {
      tr: "Kamu Kurumu",
      en: "Public Institution",
    },
    position: {
      tr: "İnfaz ve Koruma Memuru",
      en: "Corrections Officer",
    },
    location: { tr: "Türkiye", en: "Türkiye" },
    employmentType: { tr: "Sözleşmeli", en: "Contract" },
    startDate: "2024-02",
    endDate: null,
    description: {
      tr: [
        "Güvenliğin kritik olduğu operasyonel süreçlerde görev alıyorum.",
        "Sahada gördüğüm ihtiyaçlardan yola çıkarak bağımsız yazılım projeleri geliştiriyorum.",
      ],
      en: [
        "I work in security-critical operational processes.",
        "I build independent software projects based on needs I see in the field.",
      ],
    },
    technologies: [],
  },
  {
    id: "2",
    company: {
      tr: "MISSoft Dijital Dönüşüm",
      en: "MISSoft Digital Transformation",
    },
    position: {
      tr: "Yazılım Geliştirme Stajyeri",
      en: "Software Development Intern",
    },
    location: { tr: "Erzurum, Türkiye", en: "Erzurum, Türkiye" },
    employmentType: { tr: "Tam zamanlı", en: "Full-time" },
    startDate: "2025-07",
    endDate: "2025-10",
    description: {
      tr: [
        "Flutter, FastAPI ve MSSQL tabanlı kurumsal mobil uygulamanın geliştirme ve entegrasyonunda görev aldım.",
        "Büyük veri setleri için sayfalama, lazy loading ve SQL sorgu iyileştirmeleri üzerinde çalıştım.",
        "API tarafında JWT ile kimlik doğrulama ve oturum yönetimi üzerinde çalıştım.",
        "Gerçek zamanlı veri akışında artımlı veri çekme, yeniden deneme ve hata yönetimine katkı verdim.",
      ],
      en: [
        "Worked on the development and integration of an enterprise mobile app built with Flutter, FastAPI and MSSQL.",
        "Worked on pagination, lazy loading and SQL query improvements for large data sets.",
        "Worked on JWT authentication and session management on the API side.",
        "Contributed to incremental fetching, retries and error handling for real-time data.",
      ],
    },
    technologies: ["Flutter", "Dart", "FastAPI", "MSSQL", "JWT"],
  },
  {
    id: "3",
    company: { tr: "Freelance", en: "Freelance" },
    position: {
      tr: "Flutter Geliştirici",
      en: "Flutter Developer",
    },
    location: { tr: "Uzaktan", en: "Remote" },
    employmentType: { tr: "Freelance", en: "Freelance" },
    startDate: "2023",
    endDate: null,
    description: {
      tr: [
        "Kangaroom öğretmen-veli iletişim platformu için iki ayrı Flutter uygulaması geliştirdim.",
        "Duyuru, mesajlaşma ve FCM bildirim akışlarını kurdum.",
      ],
      en: [
        "Built two separate Flutter apps for Kangaroom, a teacher and parent communication platform.",
        "Set up the announcement, messaging and FCM notification flows.",
      ],
    },
    technologies: ["Flutter", "Dart", "Firebase", "FCM", "Node.js", "Express"],
  },
];

export const education = {
  school: { tr: "Atatürk Üniversitesi", en: "Atatürk University" },
  degree: { tr: "Yazılım Mühendisliği, Lisans", en: "BSc, Software Engineering" },
  startDate: "2021",
  endDate: "2025",
};

export function localizeExperience(item: ExperienceItem, locale: Locale) {
  return {
    ...item,
    company: item.company[locale] || item.company.tr,
    position: item.position[locale] || item.position.tr,
    location: item.location[locale] || item.location.tr,
    employmentType: item.employmentType[locale] || item.employmentType.tr,
    description: item.description[locale]?.length
      ? item.description[locale]
      : item.description.tr,
  };
}
