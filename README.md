<div align="center">
  <img src="website/assets/logo/subvio-logo.png" alt="Subvio Logo" width="88" height="88" />
  <h1>Subvio — Resmî Tanıtım Web Sitesi</h1>
  <p>
    <strong>Gününüzü bir odak rotasına dönüştürün.</strong><br />
    Subvio Android uygulaması için sıfırdan, framework'süz Vanilla HTML5, CSS3 ve ES Modules ile geliştirilmiş resmî ürün tanıtım web sitesi.
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-Semantik-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-Liquid%20Glass-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=17191F" alt="Vanilla JS" />
    <img src="https://img.shields.io/badge/Dependencies-0-20B86A?style=flat-square" alt="Zero Dependencies" />
    <img src="https://img.shields.io/badge/Responsive-Desktop%20%7C%20Tablet%20%7C%20Mobile-FF7100?style=flat-square" alt="Responsive" />
  </p>
</div>

---

## Proje Hakkında

Bu depo, **Subvio** (`v1.0`, `com.subvio.app`) mobil uygulamasının resmî tanıtım web sitesini ve kaynak kodlarından doğrulanmış ürün analiz dokümanını barındırır.

Sitedeki tüm metinler, teknik bilgiler ve ekran görüntüleri doğrudan [Subvio-Uygulama-Analiz.md](Subvio-Uygulama-Analiz.md) referans dokümanından ve gerçek uygulama ekranlarından alınmıştır.

### Öne Çıkan Sayfa Bölümleri
- **Navigasyon:** Scroll sırasında aktifleşen Apple tarzı Liquid Glass yüzen başlık çubuğu ve erişilebilir mobil menü.
- **Hero Alanı:** 3'lü gerçek uygulama ekranı telefon kompozisyonu (Odak Sürüş Sahnesi, Ana Sayfa Kokpiti, Rota Çizelgesi) ve hızlı güven metrikleri.
- **Subvio Hakkında:** Uygulamanın temel değer önerisi ve üç ana fayda sütunu.
- **Özellikler:** Dönüşümlü görsel kompozisyonlarla Ana Sayfa & Görev Yönetimi, Otomatik Günlük Rota & Zaman Çizelgesi, Odak Sürüş Sahnesi ve Android Kilit Ekranı Canlı Bildirim önizlemesi.
- **Uygulama Ekranları Galerisi:** 5 gerçek uygulama ekranının yatay kaydırmalı etkileşimli vitrini.
- **Kullanıcı Deneyimi:** 30 saniyede kurulumdan kesintisiz odaklanmaya 4 adımlı gerçek kullanım akışı.
- **Sıkça Sorulan Sorular:** Doğrulanmış 6 temel soru-cevap için yumuşak animasyonlu accordion.
- **İndirme Alanı & Footer:** Google Play CTA alanı ve sahte bağlantısız, dürüst bilgi penceresi (Gizlilik Politikası, Kullanım Koşulları, İletişim).

---

## Uygulama Ekranları

| Ana Sayfa Kokpiti | Görev Yönetimi | Otomatik Rota | Rota Çizelgesi | Odak Sürüş Sahnesi |
| :---: | :---: | :---: | :---: | :---: |
| <img src="website/assets/screenshots/home-cockpit.png" alt="Ana Sayfa Kokpiti" width="160" /> | <img src="website/assets/screenshots/daily-route-tasks.png" alt="Görev Yönetimi" width="160" /> | <img src="website/assets/screenshots/auto-route-planner.png" alt="Otomatik Rota Planlayıcı" width="160" /> | <img src="website/assets/screenshots/daily-route-timeline.png" alt="Rota Çizelgesi" width="160" /> | <img src="website/assets/screenshots/focus-timer-scene.png" alt="Odak Sürüş Sahnesi" width="160" /> |

---

## Tasarım Sistemi

Subvio uygulamasının kendi görsel kimliği web sitesine birebir aktarılmıştır:

| Özellik | Değer |
| :--- | :--- |
| **Marka Turuncusu** | `#FF7100` (Hover: `#E96300`) |
| **Gökyüzü Atmosferi** | `#E7EFFA` → `#F4F8FD` → `#FFFFFF` |
| **Ana / İkincil Metin** | `#17191F` / `#586274` |
| **Başlık Tipografisi** | `Outfit` (`500–800`, `-0.03em` tracking) |
| **Gövde Tipografisi** | `DM Sans` (`400–700`, `font-optical-sizing: auto`) |
| **Hareket Eğrisi** | `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Erişilebilirlik** | `skip-link`, ARIA rolleri, klavye navigasyonu, `prefers-reduced-motion`, `prefers-reduced-transparency` |

---

## Klasör Yapısı

```text
Websitessubvio/
├── README.md
├── Subvio-Uygulama-Analiz.md       # Subvio v1.0 doğrulanmış analiz ve içerik rehberi
├── görseller/                      # Ham kaynak logo ve ekran görüntüleri
└── website/
    ├── index.html                  # Ana sayfa (Semantik HTML5, SEO, Open Graph)
    ├── css/
    │   ├── style.css               # Tasarım tokenları, bileşenler ve Liquid Glass stilleri
    │   ├── animations.css          # Scroll reveal, hero giriş ve erişilebilirlik kuralları
    │   └── responsive.css          # Masaüstü, tablet (<=1024px) ve mobil (<=768px / <=390px)
    ├── js/
    │   ├── main.js                 # Navigasyon, accordion, galeri, modal ve bağlantı yönetimi
    │   └── animations.js           # IntersectionObserver reveal ve hafif parallax
    └── assets/
        ├── logo/                   # Orijinal Subvio logosu ve ikonu
        ├── screenshots/            # Gerçek uygulama ekran görüntüleri (382x843)
        ├── images/
        └── icons/
```

---

## Yerel Çalıştırma

Herhangi bir derleyici, paket yöneticisi veya `npm install` adımı gerekmez. ES Modules desteği için `website/` klasörünü yerel bir HTTP sunucusuyla açmanız yeterlidir:

```bash
# Python 3 ile
python -m http.server 8765 --directory website
```

Ardından tarayıcıda `http://127.0.0.1:8765/` adresini açın.

---

## Mağaza ve İletişim Bağlantılarını Güncelleme

Google Play mağaza sayfası veya yasal bağlantılar hazır olduğunda tek bir noktadan (`website/js/main.js`) güncelleyebilirsiniz:

```js
export const SUBVIO_LINKS = {
  googlePlay: 'https://play.google.com/store/apps/details?id=com.subvio.app',
  privacy: '',
  terms: '',
  contact: '',
};
```

- `googlePlay` boş bırakıldığında indirme butonu sahte bir adrese yönlendirmez; kullanıcıya bilgilendirici bir durum mesajı gösterir.
- `privacy`, `terms` ve `contact` alanları boş bırakıldığında yerleşik bilgi penceresi açılır; URL girildiğinde doğrudan ilgili sayfaya yönlendirir.

---

## Yayına Alma (GitHub Pages / Statik Hosting)

Proje %100 statik olduğu için **GitHub Pages**, **Cloudflare Pages** veya **Netlify** üzerinde sıfır yapılandırmayla yayınlanabilir:

- **Cloudflare Pages / Netlify:** Yayın dizini (Publish directory) olarak `website` klasörünü seçin, build komutu girmeyin.
- **GitHub Pages:** `website/` içeriğini `gh-pages` dalına veya proje köküne yayınlayın.

---

<div align="center">
  <sub>© Subvio · Tüm hakları saklıdır.</sub>
</div>
