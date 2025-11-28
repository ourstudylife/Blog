export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  content: string;
  author: string;
  date: string;
  isFeatured?: boolean;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "Mide İçin Yanlış Bilinenler",
    slug: "mide-icin-yanlis-bilinenler",
    category: "SAĞLIK",
    image: "/images/stomach-health.jpg",
    content: "Mide sağlığı hakkında doğru bilinen yanlışlar ve dikkat edilmesi gerekenler...",
    author: "Dr. Ahmet Yılmaz",
    date: "26 Kasım 2025",
    isFeatured: true,
  },
  {
    id: 2,
    title: "Doğanın Mucizesi: Bal",
    slug: "doganin-mucizesi-bal",
    category: "DOĞA",
    image: "/images/honey.jpg",
    content: "Balın insan sağlığına faydaları ve üretim süreci hakkında bilinmeyenler.",
    author: "Ayşe Demir",
    date: "25 Kasım 2025",
    isFeatured: true,
  },
  {
    id: 3,
    title: "Teknolojinin İnsan Hayatına Etkileri",
    slug: "teknolojinin-etkileri",
    category: "TEKNOLOJİ",
    image: "/images/tech-impact.jpg",
    content: "Gelişen teknolojinin günlük yaşamımızdaki yeri ve geleceği.",
    author: "Mehmet Kaya",
    date: "24 Kasım 2025",
  },
  {
    id: 4,
    title: "Osmanlı'da Eğitim Sistemi",
    slug: "osmanlida-egitim",
    category: "TARİH",
    image: "/images/history-edu.jpg",
    content: "Osmanlı dönemindeki eğitim kurumları ve yöntemleri.",
    author: "Prof. Dr. Ali Vural",
    date: "23 Kasım 2025",
  },
  {
    id: 5,
    title: "Sağlıklı Beslenme Önerileri",
    slug: "saglikli-beslenme",
    category: "SAĞLIK",
    image: "/images/healthy-food.jpg",
    content: "Dengeli beslenme için günlük hayatta uygulayabileceğiniz pratik öneriler.",
    author: "Dyt. Zeynep Şen",
    date: "22 Kasım 2025",
  },
];

export const categories = [
  "GÜNDEM", "SAĞLIK", "HAYAT", "AİLE", "KÜLTÜR", "TARİH", "BİLİM", "TEKNOLOJİ"
];
