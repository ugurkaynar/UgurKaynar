import type { SiteProfile } from "@/types/site";

export const site: SiteProfile = {
  name: "Uğur Kaynar",
  role: "Yazılım geliştirici",
  headline: "Veriyi, deneyimi ve sağlam mühendisliği çalışan ürünlerde buluşturuyorum.",
  summary:
    "Web, mobil ve masaüstü platformlarında; gerçek problemlere odaklanan, ölçülebilir ve sürdürülebilir uygulamalar geliştiriyorum.",
  locale: "tr",
  navigation: [
    { label: "Hakkında", href: "#hakkinda" },
    { label: "Yetenekler", href: "#yetenekler" },
    { label: "Projeler", href: "#isler" },
    { label: "İletişim", href: "#iletisim" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/ugurkaynar" },
  ],
  about: {
    title: "Hakkında",
    paragraphs: [
      "Farklı platformlarda uçtan uca ürünler geliştiriyorum. Çalışmalarım; canlı piyasa verisini işleyen analiz araçlarından çevrimdışı çalışan iyi yaşam uygulamalarına, makine öğrenmesi destekli masaüstü yazılımlarından güvenli web uygulamalarına uzanıyor.",
      "Bir projede yalnızca arayüze değil; veri akışına, mimariye, kalıcı depolamaya, doğrulamaya ve test edilebilirliğe birlikte odaklanıyorum. Amacım anlaşılır, bakımı kolay ve kullanıcıya somut fayda sağlayan yazılımlar üretmek.",
    ],
    facts: [
      { label: "Odak", value: "Web, mobil ve masaüstü uygulamaları" },
      { label: "Portföy", value: "5 açık kaynak proje" },
      { label: "Durum", value: "Yeni rollere ve projelere açık" },
    ],
  },
  skills: {
    title: "Teknik yaklaşım",
    lead: "Projelerimde kullandığım teknolojileri, ürünün ihtiyacına göre katmanlı ve test edilebilir bir yapıda bir araya getiriyorum.",
    groups: [
      {
        title: "Web & Backend",
        text: "React, Vite, Tailwind CSS, Node.js, Express, EJS, SQLite ve oturum tabanlı kimlik doğrulama.",
      },
      {
        title: "Mobil & Mimari",
        text: "Flutter, Dart, Material 3, Clean Architecture, MVVM ve cihaz üzerinde kalıcı veri saklama.",
      },
      {
        title: "Veri & Kalite",
        text: "C#, ML.NET, REST API entegrasyonu, algoritmik modelleme, birim testleri ve Git tabanlı sürüm takibi.",
      },
    ],
  },
  work: {
    title: "Seçili projeler",
    lead: "Canlı veri, sağlık, iyi yaşam ve üretkenlik alanlarında geliştirdiğim beş açık kaynak uygulama.",
    empty: "Projeler GitHub üzerinden yakında eklenecek.",
    items: [
      {
        title: "Crypto Dashboard",
        category: "Finansal analiz · Flutter Web",
        summary:
          "Canlı Binance piyasa verisini etkileşimli grafiklere ve algoritmik strateji testlerine dönüştüren analiz çalışma alanı.",
        detail:
          "Sıfırdan geliştirilen backtest motoru; SMA kesişimi, RSI doğrulaması, Stop-Loss ve Take-Profit kurallarını komisyon dahil gerçek işlem sonuçlarıyla ölçüyor. Motor senaryo testleriyle doğrulanıyor.",
        stack: ["Flutter", "Dart", "MVVM", "Binance API", "Unit Tests"],
        repository: "https://github.com/ugurkaynar/crypto_dashboard",
        live: "https://crypto-dashboard-two-ecru.vercel.app",
      },
      {
        title: "MED-CV IST",
        category: "Karar destek · React",
        summary:
          "İstanbul’daki 9 hastaneden 90’dan fazla hekim profilini filtrelemeyi ve aynı ekranda karşılaştırmayı sağlayan karar destek aracı.",
        detail:
          "Deneyim, yayınlar, hasta memnuniyeti ve operasyonel başarıyı ağırlıklı bir puanlama modeliyle birleştiriyor; üç hekime kadar yan yana karşılaştırma sunuyor.",
        stack: ["React 18", "Vite", "Tailwind CSS", "LocalStorage"],
        repository: "https://github.com/ugurkaynar/doktorsecmesistemi",
        live: "https://doktorsecmesistemi.vercel.app",
      },
      {
        title: "RuhDenge",
        category: "İyi yaşam · Flutter",
        summary:
          "Ruh hâli, stres, enerji ve günlük alışkanlıkları tek yerde takip eden, tamamen çevrimdışı çalışan mobil uygulama.",
        detail:
          "SQLite üzerinde cihazda veri saklama, filtrelenebilir geçmiş, günlük alışkanlık takibi, yönlendirmeli nefes egzersizi ve son kayda göre öneriler içeriyor.",
        stack: ["Flutter", "Dart", "Material 3", "SQLite", "Widget Tests"],
        repository: "https://github.com/ugurkaynar/ruhdenge",
      },
      {
        title: "Sleep Health App",
        category: "Makine öğrenmesi · Windows",
        summary:
          "Yaşam tarzı ve uyku verilerinden uyku bozukluğu tahmini yapan, modelleri karşılaştıran Windows masaüstü uygulaması.",
        detail:
          "Birden fazla ML.NET algoritmasını doğruluk, log-loss ve confusion matrix üzerinden değerlendiriyor; en iyi modeli seçip sonuçları grafiklerle görselleştiriyor.",
        stack: ["C#", "WinForms", ".NET Framework", "ML.NET"],
        repository: "https://github.com/ugurkaynar/sleep-health-app",
      },
      {
        title: "Kitaplık Yönetim Sistemi",
        category: "Full-stack web",
        summary:
          "Kullanıcıların kişisel kitap koleksiyonlarını güvenli biçimde yönetebildiği, kalıcı depolamaya sahip full-stack web uygulaması.",
        detail:
          "Bcrypt ile parola özeti, oturum yönetimi, korumalı rotalar, sunucu tarafı doğrulama, tam CRUD akışı ve prepared statement kullanan SQLite katmanı içeriyor.",
        stack: ["Node.js", "Express 5", "EJS", "SQLite", "bcrypt"],
        repository: "https://github.com/ugurkaynar/kitaplik-yonetim-sistemi",
      },
    ],
  },
  contact: {
    title: "Konuşalım",
    text: "Bir ürün fikri, teknik iş birliği veya yeni bir rol için ihtiyacını yaz. Mesajın doğrudan e-posta kutuma ulaşır.",
    email: "ugurkaynar6@gmail.com",
  },
};
