import type { Locale } from "@/lib/i18n/config";

export type LocalizedString = {
  tr: string;
  en: string;
};

export type LocalizedStringList = {
  tr: string[];
  en: string[];
};

export interface ProjectShot {
  src: string;
  caption: LocalizedString;
}

/** Ölçülmüş bir sonuç. Kaynağı projenin kendi deposundaki ölçüm belgesidir. */
export interface ProjectHighlight {
  value: LocalizedString;
  label: LocalizedString;
}

export interface Project {
  slug: string;
  title: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  githubRepo?: string;
  githubUrl?: string;
  featured: boolean;
  featuredOrder?: number;
  categories: LocalizedStringList;
  technologies: string[];
  image?: string;
  imageCaption?: LocalizedString;
  gallery?: ProjectShot[];
  highlights?: ProjectHighlight[];
  problem?: LocalizedString;
  solution?: LocalizedString;
  features?: LocalizedStringList;
  architecture?: LocalizedStringList;
  decisions?: LocalizedStringList;
  limitations?: LocalizedStringList;
  future?: LocalizedStringList;
  independent?: boolean;
}

export function t(value: LocalizedString | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] || value.tr || value.en || "";
}

export function tList(value: LocalizedStringList | undefined, locale: Locale): string[] {
  if (!value) return [];
  const list = value[locale]?.length ? value[locale] : value.tr;
  return list ?? [];
}

export const projects: Project[] = [
  {
    slug: "aksis",
    title: { tr: "AKSİS", en: "AKSIS" },
    shortDescription: {
      tr: "Sesli ve görüntülü görüşmelerin teknik sağlığını gerçek ölçümlerle izleyen platform.",
      en: "A platform that tracks the technical health of voice and video calls using real measurements.",
    },
    description: {
      tr: "AKSİS iki uç arasında gerçek bir WebRTC görüşmesi kurar. Ağ, ses ve görüntü ölçümlerini saniyede bir toplar, canlı gösterir ve oturum sonunda özetler.",
      en: "AKSIS sets up a real WebRTC call between two endpoints, collects network, audio and video metrics once a second, shows them live and summarises them when the session ends.",
    },
    githubRepo: "atillamrcmk/AKSIS",
    featured: true,
    featuredOrder: 1,
    independent: true,
    categories: { tr: ["Web", "Gerçek zamanlı"], en: ["Web", "Real-time"] },
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React", "TypeScript", "WebRTC"],
    image: "/projects/aksis-oturum.webp",
    imageCaption: {
      tr: "Canlı oturum ekranı. Sentetik test görüntüsü, örnek terminal adları.",
      en: "Live session view. Synthetic test media, sample terminal names.",
    },
    gallery: [
      {
        src: "/projects/aksis-laboratuvar.webp",
        caption: { tr: "Sentetik kaynakla iki uçlu test görüşmesi", en: "Two-endpoint test call with a synthetic source" },
      },
      {
        src: "/projects/aksis-operasyon.webp",
        caption: { tr: "Operasyon merkezi", en: "Operations centre" },
      },
    ],
    highlights: [
      {
        value: { tr: "134 ms", en: "134 ms" },
        label: {
          tr: "100 sanal uçta verinin panele ulaşma süresi (p95, tek bilgisayar)",
          en: "for data to reach the dashboard with 100 virtual endpoints (p95, single machine)",
        },
      },
      {
        value: { tr: "73", en: "73" },
        label: { tr: "geçen otomatik test: sunucu, arayüz ve uçtan uca", en: "automated tests passing: server, UI and end-to-end" },
      },
    ],
    problem: {
      tr: "Görüntülü görüşme bozulduğunda sorunun ağdan mı, sesten mi, görüntüden mi geldiği çoğu zaman tahminle söylenir.",
      en: "When a video call degrades, whether the cause is network, audio or video is usually a guess.",
    },
    solution: {
      tr: "Her yönü alıcısında ölçen, ölçülemeyen değeri sıfır saymak yerine nedenini yazan bir izleme zinciri kurdum.",
      en: "I built a monitoring chain that measures each direction at its receiver and, when a value cannot be measured, states why instead of reporting zero.",
    },
    features: {
      tr: [
        "Gidiş-dönüş süresi, paket kaybı, jitter, veri hızı, kare hızı ve donma ölçümü",
        "Kamera gerektirmeyen, sentetik kaynaklı test görüşmesi",
        "Kurum, lokasyon ve terminal envanteri",
        "Altı rol, kurumlar arası yalıtım ve değiştirilemez denetim kaydı",
        "İnternet olmadan kapalı ağda çalışma",
      ],
      en: [
        "Round-trip time, packet loss, jitter, bitrate, frame rate and freeze measurement",
        "Test calls from a synthetic source, no camera required",
        "Inventory of institutions, locations and terminals",
        "Six roles, tenant isolation and an immutable audit log",
        "Runs on a closed network without internet access",
      ],
    },
    architecture: {
      tr: [
        "Sunucu: Java, Spring Boot, Spring Modulith ve Spring Security",
        "Veri: PostgreSQL, günlük bölümlenmiş telemetri tablosu, Flyway",
        "Bağlantı kurulumu WebSocket, canlı akış SSE üzerinden",
        "Arayüz: React, TypeScript, TanStack Query ve ECharts",
        "Test: JUnit, ArchUnit, Vitest ve Playwright",
      ],
      en: [
        "Server: Java, Spring Boot, Spring Modulith and Spring Security",
        "Data: PostgreSQL with a daily-partitioned telemetry table, Flyway",
        "Signalling over WebSocket, live updates over SSE",
        "UI: React, TypeScript, TanStack Query and ECharts",
        "Tests: JUnit, ArchUnit, Vitest and Playwright",
      ],
    },
    decisions: {
      tr: [
        "Ses ve görüntü iki uç arasında şifreli gider, sunucudan geçmez ve kaydedilmez.",
        "Eskiyen veri güncelmiş gibi gösterilmez. Bu kural veritabanı kısıtıyla da korunur.",
        "IP adresi ve bağlantı ayrıntıları telemetriye yazılmaz.",
      ],
      en: [
        "Audio and video travel encrypted between the endpoints. They never pass through the server and are never recorded.",
        "Stale data is never shown as current, and a database constraint backs that rule.",
        "IP addresses and connection details are kept out of telemetry.",
      ],
    },
    limitations: {
      tr: [
        "Geliştirme sürümüdür, hiçbir kurumun resmî yazılımı değildir.",
        "Şimdiye kadar tek bilgisayarda, Chrome ve sentetik kaynakla denendi.",
      ],
      en: [
        "This is a development version and not the official software of any institution.",
        "So far it has been tested on one computer, with Chrome and a synthetic source.",
      ],
    },
    future: {
      tr: ["Sağlık puanı, arıza tanısı ve alarm", "Kontrollü ağ bozma deneyleri"],
      en: ["Health score, fault diagnosis and alerts", "Controlled network degradation experiments"],
    },
  },
  {
    slug: "mihenk-vms",
    title: { tr: "Mihenk VMS", en: "Mihenk VMS" },
    shortDescription: {
      tr: "IP kameraları tarayıcı katmanı olmadan, GPU ile çözerek gösteren Windows video yönetim istemcisi.",
      en: "A Windows video management client that shows IP cameras with GPU decoding and no browser layer.",
    },
    description: {
      tr: "Mihenk VMS, IP kameraların RTSP yayınlarını doğrudan masaüstünde gösterir. İnternet bağlantısı gerektirmez ve kamera bazında sağlık ölçümü yapar.",
      en: "Mihenk VMS displays RTSP streams from IP cameras directly on the desktop. It needs no internet connection and measures health per camera.",
    },
    githubRepo: "atillamrcmk/Mihenk_VMS",
    featured: true,
    featuredOrder: 2,
    independent: true,
    categories: { tr: ["Masaüstü", "Video"], en: ["Desktop", "Video"] },
    technologies: ["C#", ".NET 10", "WPF", "LibVLC", "RTSP"],
    image: "/projects/mihenk-canli.webp",
    imageCaption: {
      tr: "16 kameralı canlı izleme. Bütün yayınlar sentetiktir.",
      en: "Live view with 16 cameras. All streams are synthetic.",
    },
    gallery: [
      {
        src: "/projects/mihenk-saglik.webp",
        caption: { tr: "Kamera bazında sistem sağlığı", en: "System health per camera" },
      },
    ],
    highlights: [
      {
        value: { tr: "16 kamera", en: "16 cameras" },
        label: { tr: "1080p yayında sıfır kayıp kare, %10,9 işlemci", en: "at 1080p with zero dropped frames and 10.9% CPU" },
      },
      {
        value: { tr: "2,4 sn", en: "2.4 s" },
        label: { tr: "yayın döndükten sonra görüntünün ortalama gelme süresi", en: "average time for the picture to return after a stream recovers" },
      },
    ],
    problem: {
      tr: "Çok kameralı izlemede görüntünün gerçekten canlı mı, yoksa donmuş mu olduğu ekrandan anlaşılmayabilir.",
      en: "On a multi-camera wall it can be hard to tell whether a picture is live or frozen.",
    },
    solution: {
      tr: "\"Canlı\" etiketini yalnızca ekrana gerçekten kare çizildiğinde gösteren ve kopmayı gerçek nedeniyle bildiren bir istemci yazdım.",
      en: "I wrote a client that shows \"Live\" only when a frame has really been drawn, and reports disconnects with their actual cause.",
    },
    features: {
      tr: [
        "H.264 ve H.265 yayınlar, D3D11 donanım çözme",
        "Sürükle-bırak video duvarı ve adlandırılmış düzenler",
        "Görüntü alanına göre ana ve alt akış seçimi",
        "Artan beklemeyle otomatik yeniden bağlanma",
        "İşlemci, GPU, bellek ve kamera bazında ölçümler",
      ],
      en: [
        "H.264 and H.265 streams with D3D11 hardware decoding",
        "Drag-and-drop video wall with named layouts",
        "Main or sub stream chosen by tile size",
        "Automatic reconnect with increasing back-off",
        "CPU, GPU, memory and per-camera metrics",
      ],
    },
    architecture: {
      tr: [
        "Domain, Application, Infrastructure ve Desktop katmanları",
        "Video motoru soyut bir arayüzün arkasında (LibVLC)",
        "Katman kurallarını denetleyen mimari testler",
      ],
      en: [
        "Domain, Application, Infrastructure and Desktop layers",
        "Video engine behind an abstraction (LibVLC)",
        "Architecture tests that enforce layer rules",
      ],
    },
    decisions: {
      tr: [
        "Yanlış parolada yeniden deneme durur, böylece kamera hesabı kilitlenmez.",
        "Kamera parolaları Windows DPAPI ile şifreli saklanır.",
        "Uygulama ağ taraması yapmaz, izin listesi dışındaki adreslere bağlanmaz.",
      ],
      en: [
        "Retries stop on a wrong password so the camera account is not locked out.",
        "Camera passwords are stored encrypted with Windows DPAPI.",
        "The app never scans the network and refuses addresses outside its allow list.",
      ],
    },
    limitations: {
      tr: [
        "Doğrulanmış sınır 16 kameradır. Üstünde işlemci kullanımı orantısız artıyor.",
        "Merkezi sunucu, kullanıcı hesapları ve kayıt henüz yok.",
      ],
      en: [
        "The verified limit is 16 cameras. Above that, CPU use rises disproportionately.",
        "There is no central server, user accounts or recording yet.",
      ],
    },
  },
  {
    slug: "erken-uyari",
    title: { tr: "Kavga Analizi", en: "Fight Analysis" },
    shortDescription: {
      tr: "Uzun kamera kayıtlarını tarayıp olası kavga anlarını bulan ve kararı kullanıcıya bırakan uygulama.",
      en: "An application that scans long camera recordings, finds possible fights and leaves the decision to the user.",
    },
    description: {
      tr: "Kayıtlı güvenlik kamerası videolarını yerel bilgisayarda tarar, şüpheli her an için kısa klip çıkarır ve kullanıcının kararına sunar. Kimlik veya yüz hakkında sonuç üretmez.",
      en: "It scans recorded security footage on the local machine, extracts a short clip for every suspicious moment and presents it for review. It draws no conclusions about identity or faces.",
    },
    githubRepo: "atillamrcmk/FIGHT-DETECTION_MONiTORiNG",
    featured: true,
    featuredOrder: 3,
    independent: true,
    categories: { tr: ["Bilgisayarlı görü", "Araştırma"], en: ["Computer vision", "Research"] },
    technologies: ["Python", "PyTorch", "SlowFast", "YOLO Pose", "React"],
    image: "/projects/kavga-inceleme.webp",
    imageCaption: {
      tr: "Klip inceleme ekranı. Film: The Champion (1915), kamu malı.",
      en: "Clip review screen. Film: The Champion (1915), public domain.",
    },
    gallery: [
      {
        src: "/projects/kavga-tarama.webp",
        caption: { tr: "Canlı ilerleyen tarama ve şüphe grafiği", en: "Scan in progress with the live suspicion graph" },
      },
    ],
    highlights: [
      {
        value: { tr: "4 / 4", en: "4 / 4" },
        label: { tr: "küçük testte bulunan kavga, saatte 19,6 yanlış alarmla", en: "fights found in a small test, at 19.6 false alarms per hour" },
      },
      {
        value: { tr: "8,1 kat", en: "8.1×" },
        label: { tr: "gerçek zamandan hızlı tarama (RTX 3060 Laptop)", en: "real-time scanning speed (RTX 3060 Laptop)" },
      },
    ],
    problem: {
      tr: "Saatlerce süren kayıtta bir olayı elle aramak yavaştır ve gözden kaçırmaya açıktır.",
      en: "Searching hours of footage by hand is slow and easy to get wrong.",
    },
    solution: {
      tr: "Videoyu iki saniyelik parçalara bölüp skorlayan ve yalnızca şüpheli anları klip olarak öne çıkaran bir akış kurdum.",
      en: "I built a pipeline that scores the video in two-second segments and surfaces only the suspicious moments as clips.",
    },
    features: {
      tr: [
        "Dengeli ve hassas tarama seçenekleri",
        "Durdurulup kaldığı yerden süren analiz",
        "Klip bazında \"var\", \"yok\" veya \"emin değilim\" kararı",
        "YOLO Pose ile canlı kamera izleme için ayrı uygulama",
      ],
      en: [
        "Balanced and sensitive scan modes",
        "Analysis that can be paused and resumed",
        "Yes, no or unsure decision for each clip",
        "Separate app for live camera monitoring with YOLO Pose",
      ],
    },
    architecture: {
      tr: [
        "En hareketli bölgenin seçimi",
        "SlowFast R50 ile benzerlik skoru",
        "Zamana yayılmış ortalama ve eşikle olay sınırları",
        "Python analiz, React ve TypeScript inceleme ekranı",
      ],
      en: [
        "Selection of the region with the most motion",
        "Similarity score from SlowFast R50",
        "Event boundaries from a smoothed score and threshold",
        "Python analysis with a React and TypeScript review screen",
      ],
    },
    decisions: {
      tr: [
        "Son karar her zaman kullanıcınındır. Sistem yalnızca öneri üretir.",
        "Video bilgisayardan dışarı gönderilmez.",
        "Model geliştirme verisinde seçildi ve test sonucuna bakılarak değiştirilmedi.",
      ],
      en: [
        "The final decision always belongs to the user. The system only makes suggestions.",
        "Video never leaves the computer.",
        "The model was chosen on development data and was not changed after seeing the test result.",
      ],
    },
    limitations: {
      tr: [
        "Araştırma aşamasındadır, saha kullanımına hazır değildir.",
        "Testte yalnızca dört canlandırma kavga vardı. Bu sayı genel başarı oranı vermez.",
        "Gece, kızılötesi ve yoğun kalabalık görüntülerinde ölçüm yapılmadı.",
      ],
      en: [
        "This is research and is not ready for field use.",
        "The test held only four staged fights, which is too few for a general success rate.",
        "Night, infrared and dense-crowd footage has not been measured.",
      ],
    },
    future: {
      tr: ["SlowFast ve VideoMAE V2'yi birleştirerek yanlış alarmı azaltmak"],
      en: ["Reduce false alarms by combining SlowFast and VideoMAE V2"],
    },
  },
  {
    slug: "kkds",
    title: { tr: "Kurul Karar Destek Sistemi", en: "Board Decision Support System" },
    shortDescription: {
      tr: "Değerlendirme kayıtlarını, risk göstergelerini ve kurul onayını tek masaüstü uygulamasında toplar.",
      en: "Brings evaluation records, risk indicators and board approval into one desktop application.",
    },
    description: {
      tr: "Farklı türdeki kayıtları ilişkilendirip karar vericiye nedenleriyle birlikte özetleyen bağımsız bir masaüstü çalışması. Karar üretmez, değerlendirmeyi destekler.",
      en: "An independent desktop project that links different kinds of records and summarises them for decision-makers together with the reasons. It supports the evaluation and does not make the decision.",
    },
    githubRepo: "atillamrcmk/prison-decision-support-desktop",
    featured: true,
    featuredOrder: 4,
    independent: true,
    categories: { tr: ["Masaüstü", "Karar destek"], en: ["Desktop", "Decision support"] },
    technologies: ["C#", ".NET 8", "WPF", "MVVM", "QuestPDF"],
    image: "/projects/kkds-panel.webp",
    imageCaption: { tr: "Gösterge paneli. Veriler kurgusaldır.", en: "Dashboard. All data is fictional." },
    gallery: [
      {
        src: "/projects/kkds-kurul.webp",
        caption: { tr: "Öncelik nedenleriyle kurul değerlendirme", en: "Board evaluation with the reasons for each priority" },
      },
      {
        src: "/projects/kkds-onay.webp",
        caption: { tr: "Karar onay takibi, kurgusal kayıtlar", en: "Approval tracking with fictional records" },
      },
    ],
    problem: {
      tr: "Kayıtlar dağınık kaldığında ilişkili bilgiler birlikte görülemez ve dikkat çeken durumlar geç fark edilir.",
      en: "When records are scattered, related information is not seen together and warning signs are noticed late.",
    },
    solution: {
      tr: "Kaydı, analizi ve onayı tek akışta topladım. Her öncelik etiketinin nedenleri madde madde gösteriliyor.",
      en: "I brought recording, analysis and approval into one flow, with the reasons behind each priority label listed item by item.",
    },
    features: {
      tr: [
        "Gösterge paneli ve birim bazında analiz",
        "Kural tabanlı erken uyarı",
        "Üç rolün onayıyla kesinleşen kurul kararı",
        "Rol bazlı ekranlar ve denetim günlüğü",
        "PDF olarak dışa aktarma",
      ],
      en: [
        "Dashboard and analysis by unit",
        "Rule-based early warning",
        "Board decisions finalised by approval from three roles",
        "Role-based screens and an audit log",
        "PDF export",
      ],
    },
    architecture: {
      tr: ["WPF arayüz, MVVM düzeni", "Yerel JSON dosyalarında veri", "QuestPDF ile rapor üretimi"],
      en: ["WPF interface with MVVM", "Data in local JSON files", "Reports generated with QuestPDF"],
    },
    decisions: {
      tr: [
        "Çevrimdışı kullanım için masaüstü seçildi.",
        "Sistem karar vermez, nihai değerlendirme yetkili kullanıcıya aittir.",
      ],
      en: [
        "Desktop was chosen for offline use.",
        "The system does not decide. The final evaluation belongs to the authorised user.",
      ],
    },
    limitations: {
      tr: ["Ağırlık ve eşikler örnek varsayımlardır, uzman doğrulamasından geçmedi."],
      en: ["Weights and thresholds are sample assumptions and have not been validated by experts."],
    },
  },
  {
    slug: "personel-planlama",
    title: { tr: "Personel Planla", en: "Staff Planner" },
    shortDescription: {
      tr: "Vardiya, birim ve personel durumunu telefondan yönetmek için geliştirilen mobil uygulama.",
      en: "A mobile app for managing shifts, units and staff status from a phone.",
    },
    description: {
      tr: "Yöneticinin kimin nerede ve hangi vardiyada olduğunu telefondan görebildiği mobil uygulama prototipi. Çevrimdışı çalışır. Sunucu tarafında her kurumun verisi ayrı veritabanında tutulur.",
      en: "A mobile prototype that lets a manager see who is where and on which shift. It works offline, and on the server each institution's data lives in its own database.",
    },
    githubRepo: "atillamrcmk/institutional_management",
    featured: true,
    featuredOrder: 5,
    independent: true,
    categories: { tr: ["Mobil", "Planlama"], en: ["Mobile", "Planning"] },
    technologies: ["React Native", "Expo", "TypeScript", "SQLite", "Node.js", "PostgreSQL"],
    image: "/projects/personel-planla.webp",
    imageCaption: { tr: "Tanıtım görseli. Kişiler ve veriler kurgusaldır.", en: "Promotional image. People and data are fictional." },
    problem: {
      tr: "Planlama ve görev takibi dağınık tablolarla yürüyünce o an kimin görevde olduğunu görmek zorlaşır.",
      en: "When planning runs on scattered spreadsheets, it is hard to see who is on duty right now.",
    },
    solution: {
      tr: "Vardiya hesabını, personel listesini ve birim durumunu tek mobil uygulamada topladım.",
      en: "I brought shift calculation, the staff list and unit status into one mobile app.",
    },
    features: {
      tr: ["\"Şu an kurumda\" görünümü", "Birim, vardiya ve personel ayrıntıları", "Yönetici ve personel için ayrı ekranlar", "Çevrimdışı kullanım"],
      en: ["\"Currently on site\" view", "Unit, shift and staff details", "Separate screens for managers and staff", "Offline use"],
    },
    architecture: {
      tr: [
        "React Native ve Expo Router",
        "TanStack Query ve Zustand ile durum yönetimi",
        "Repository katmanının arkasında SQLite",
        "Express API, kurum başına ayrı PostgreSQL veritabanı, JWT",
      ],
      en: [
        "React Native and Expo Router",
        "State management with TanStack Query and Zustand",
        "SQLite behind a repository layer",
        "Express API, one PostgreSQL database per institution, JWT",
      ],
    },
    decisions: {
      tr: [
        "Arayüz doğrudan SQL çalıştırmaz, böylece veri kaynağı sonradan API'ye taşınabilir.",
        "Vardiya hesabı arayüzden ayrı tutuldu ve birim testleri var.",
      ],
      en: [
        "The UI never runs SQL directly, so the data source can later move to the API.",
        "Shift calculation is kept apart from the UI and has unit tests.",
      ],
    },
    limitations: {
      tr: ["Prototiptir. Görevlendirme oluşturma ve bildirimler henüz tamamlanmadı."],
      en: ["This is a prototype. Creating assignments and notifications are not finished yet."],
    },
  },
  {
    slug: "rapor-defteri",
    title: { tr: "Rapor Defteri", en: "Shift Logbook" },
    shortDescription: {
      tr: "Elle tutulan günlük rapor defterini kapalı ağda çalışan bir web uygulamasına taşır.",
      en: "Moves a handwritten daily logbook into a web application that runs on a closed network.",
    },
    description: {
      tr: "Kayıt, arama, hareket takibi ve vardiya raporlaması yapan kurum içi web uygulaması. Resmî defterin yerine geçmez.",
      en: "An internal web application for records, search, movement tracking and shift reports. It does not replace the official logbook.",
    },
    githubRepo: "atillamrcmk/Rapor_Defteri",
    featured: false,
    independent: true,
    categories: { tr: ["Web"], en: ["Web"] },
    technologies: ["C#", "ASP.NET Core MVC", "EF Core", "PostgreSQL"],
    image: "/projects/rapor-ana.webp",
    imageCaption: { tr: "Ana sayfa. Veriler kurmacadır.", en: "Home page. All data is fictional." },
    gallery: [
      {
        src: "/projects/rapor-vardiya.webp",
        caption: { tr: "Yazdırılabilir vardiya raporu, kurmaca veri", en: "Printable shift report with fictional data" },
      },
    ],
    features: {
      tr: [
        "Olay saati ile sisteme yazılma saatini ayrı tutan kayıtlar",
        "Gece yarısını aşan vardiya desteği",
        "Şablonla üretilen kayıt metni",
        "Yazdırılabilir vardiya raporu",
      ],
      en: [
        "Records that keep event time and entry time separate",
        "Shifts that run past midnight",
        "Record text generated from templates",
        "Printable shift report",
      ],
    },
    decisions: {
      tr: ["Veritabanına ulaşılamazsa kayıt başarılı gösterilmez.", "Domain katmanı EF Core'a bağlı değildir."],
      en: [
        "If the database cannot be reached, a record is never shown as saved.",
        "The domain layer does not depend on EF Core.",
      ],
    },
  },
  {
    slug: "kangaroom",
    title: {
      tr: "Kangaroom",
      en: "Kangaroom",
    },
    shortDescription: {
      tr: "Öğretmen-veli iletişim platformu: duyuru, mesajlaşma ve FCM bildirimleriyle çift uygulama mimarisi.",
      en: "Teacher–parent communication platform with announcements, messaging, FCM notifications, and a dual-app architecture.",
    },
    description: {
      tr: "Flutter tabanlı öğretmen ve veli uygulamaları, FCM push bildirimleri, duyuru ve mesajlaşma akışları.",
      en: "Flutter-based teacher and parent apps with FCM push notifications, announcements, and messaging flows.",
    },
    featured: false,
    categories: { tr: ["Mobil", "İletişim"], en: ["Mobile", "Communication"] },
    technologies: ["Flutter", "Dart", "FCM", "Express", "Node.js"],
    image: "/projects/kangaroom.webp",
    problem: {
      tr: "Öğretmen ve veliler arasında parçalı iletişim kanalları takip edilebilirliği düşürüyordu.",
      en: "Fragmented channels between teachers and parents reduced follow-through.",
    },
    solution: {
      tr: "Çift uygulama mimarisi ve bildirim destekli mesajlaşma ile iletişimi tek ürün deneyiminde topladım.",
      en: "A dual-app architecture with notification-backed messaging brought communication into one product experience.",
    },
    features: {
      tr: ["Duyuru yayınlama", "Mesajlaşma akışı", "FCM push bildirimleri", "Rol ayrımı (öğretmen / veli)"],
      en: ["Announcements", "Messaging flow", "FCM push notifications", "Role separation (teacher / parent)"],
    },
    architecture: {
      tr: ["Flutter istemciler", "Express API", "FCM entegrasyonu"],
      en: ["Flutter clients", "Express API", "FCM integration"],
    },
    decisions: {
      tr: [
        "İki istemci aynı backend sözleşmesini paylaşır.",
        "Bildirimler kritik olaylara bağlandı; gürültü azaltıldı.",
      ],
      en: [
        "Both clients share the same backend contract.",
        "Notifications are tied to critical events to reduce noise.",
      ],
    },
    limitations: {
      tr: ["Ölçekli üretim metrikleri bu portföyde paylaşılmıyor"],
      en: ["Large-scale production metrics are not shared in this portfolio"],
    },
    future: {
      tr: ["Daha zengin medya paylaşımı", "Moderasyon araçları"],
      en: ["Richer media sharing", "Moderation tools"],
    },
  },
  {
    slug: "cv-jobs",
    title: { tr: "CV Jobs", en: "CV Jobs" },
    shortDescription: {
      tr: "CV'deki meslek ve becerilere göre iş ilanı öneren Flutter uygulaması.",
      en: "Flutter app that recommends job listings based on profession and skills from a CV.",
    },
    description: {
      tr: "JSearch API entegrasyonu ile CV odaklı iş önerileri sunan mobil uygulama.",
      en: "Mobile app offering CV-focused job recommendations via the JSearch API.",
    },
    githubRepo: "atillamrcmk/cv_jobs",
    githubUrl: "https://github.com/atillamrcmk/cv_jobs",
    featured: false,
    categories: { tr: ["Mobil"], en: ["Mobile"] },
    technologies: ["Flutter", "Dart", "REST APIs"],
    image: "/projects/cv-jobs.svg",
    problem: {
      tr: "İş arayanların CV'lerine uygun ilanları hızlı filtrelemesi zordu.",
      en: "Job seekers struggled to quickly filter listings that matched their CV.",
    },
    solution: {
      tr: "CV sinyallerini API sonuçlarıyla eşleştiren bir mobil deneyim tasarladım.",
      en: "I designed a mobile experience that matches CV signals with API results.",
    },
    features: {
      tr: ["CV bazlı öneri", "İlan listesi", "API entegrasyonu"],
      en: ["CV-based recommendations", "Listing view", "API integration"],
    },
  },
  {
    slug: "kriz-asistani",
    title: { tr: "Kriz Asistanı", en: "Crisis Assistant" },
    shortDescription: {
      tr: "Kriz anlarında bilgilendirme ve kaynak sunmaya odaklanan Flutter uygulaması.",
      en: "Flutter application focused on guidance and resources during crisis situations.",
    },
    description: {
      tr: "Acil bilgilendirme ve kaynak erişimi için mobil yardımcı.",
      en: "A mobile helper for emergency information and resource access.",
    },
    githubRepo: "atillamrcmk/kriz_asistani",
    githubUrl: "https://github.com/atillamrcmk/kriz_asistani",
    featured: false,
    categories: { tr: ["Mobil"], en: ["Mobile"] },
    technologies: ["Flutter", "Dart"],
    image: "/projects/kriz-asistani.svg",
  },
  {
    slug: "meeting-app",
    title: { tr: "Meeting App", en: "Meeting App" },
    shortDescription: {
      tr: "WebRTC tabanlı görüntülü görüşme, sohbet ve oda yönetimi.",
      en: "WebRTC-based video calls with chat and room management.",
    },
    description: {
      tr: "Gerçek zamanlı sohbet ve oda desteği olan WebRTC görüntülü görüşme uygulaması.",
      en: "WebRTC video conferencing app with real-time chat and rooms.",
    },
    githubRepo: "atillamrcmk/meeting-app",
    githubUrl: "https://github.com/atillamrcmk/meeting-app",
    featured: false,
    categories: { tr: ["Web", "Gerçek zamanlı"], en: ["Web", "Realtime"] },
    technologies: ["JavaScript", "WebRTC", "Node.js"],
    image: "/projects/meeting-app.svg",
  },
  {
    slug: "hizli-market",
    title: { tr: "Hızlı Market", en: "Quick Market" },
    shortDescription: {
      tr: "Barkod tabanlı satış otomasyonu için sade bir C# masaüstü uygulaması.",
      en: "A simple C# desktop app for barcode-based sales automation.",
    },
    description: {
      tr: "Barkod okuma, stok ve satış işlemleri için kullanıcı dostu masaüstü araç.",
      en: "User-friendly desktop tool for barcode reading, inventory, and sales.",
    },
    githubRepo: "atillamrcmk/HizliMarket",
    githubUrl: "https://github.com/atillamrcmk/HizliMarket",
    featured: false,
    categories: { tr: ["Masaüstü"], en: ["Desktop"] },
    technologies: ["C#", ".NET", "WinForms"],
    image: "/projects/hizli-market.svg",
  },
];

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
