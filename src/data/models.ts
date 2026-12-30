/**
 * Gerçek makine modelleri — /makineler/[model]/ sayfalarını besler.
 * Kaynak: Adem Uzan'ın gönderdiği model açıklamaları + VALOR 5 spec fotoğrafı
 * + tanıtım videoları. Yalnızca doğrulanmış bilgi; uydurma spec yok.
 * TR karşılığı EN: src/data/en/models.ts (görsel/video ortak).
 */

export interface ModelOzellik {
  icon: string;
  baslik: string;
  text: string;
}

export interface ModelSpec {
  label: string;
  value: string;
}

export interface ModelVideo {
  src: string;
  poster: string;
  /** demo = sessiz otomatik döngü (dikey telefon çekimi); promo = posterli, tıkla-oynat */
  tur: 'demo' | 'promo';
  dikey?: boolean;
}

export interface ModelCizim {
  /** MACHINE_IMAGES anahtarı */
  image: string;
  alt: string;
  baslik: string;
  not?: string;
}

export interface ModelTestGaleri {
  /** Galerinin üstündeki tek cümlelik açıklama */
  not: string;
  /** Testten video (varsa); public/videos/ altında */
  video?: ModelVideo;
  /** TEST_IMAGES anahtarları (dosya adı, uzantısız) + alt metin */
  gorseller: { image: string; alt: string }[];
}

export interface ModelRapor {
  baslik: string;
  /** Raporda yazan gerçek sonuçlardan kısa özet */
  ozet: string;
  /** public/ altındaki PDF yolu */
  href: string;
  /** İndirme düğmesinde gösterilen künye (dil · tarih) */
  kunye: string;
}

export interface MakineModeli {
  slug: string;
  ad: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  /** MACHINE_IMAGES anahtarı */
  image: string;
  imageAlt: string;
  lead: string;
  aciklama: string[];
  ozellikler: ModelOzellik[];
  specs?: ModelSpec[];
  specNot?: string;
  /** Tanıtım/demo videosu yoksa bölüm hiç basılmaz */
  video?: ModelVideo;
  /** Ürün genel bakış / ölçü çizimi (varsa) */
  cizim?: ModelCizim;
  /** İndirilebilir test raporları (varsa) */
  raporlar?: ModelRapor[];
  /** Testten fotoğraf ve video galerisi (varsa) */
  testGaleri?: ModelTestGaleri;
  /** true: ürün kataloğu PDF'inde yer almıyor (katalog içindekiler listesinden düşer, model sayfasında katalog şeridi çıkmaz) */
  katalogDisi?: boolean;
  sektorler: { label: string; href: string }[];
  waTopic: string;
}

/** VALOR 5 test galerisi: 14 kare, TR ve EN aynı dosyaları kullanır */
export const valor5TestGorselleri = (alt: string) =>
  Array.from({ length: 14 }, (_, i) => {
    const no = String(i + 1).padStart(2, '0');
    return { image: `valor5-test-${no}`, alt: `${alt} (${i + 1}/14)` };
  });

export const MODELLER: MakineModeli[] = [
  {
    slug: 'dmax',
    ad: 'DMAX 1200',
    eyebrow: 'RGB Renk + Şekil Ayıklama · Bant Tipi',
    metaTitle: 'DMAX 1200 Renk ve Şekil Ayıklama Makinesi | SAGE Makine',
    metaDescription:
      'DMAX bant tipi RGB renk ve şekil ayıklama makinesi: 360° kamera kabini, yüksek çözünürlüklü tarama. Kuru meyve, donmuş sebze-meyve ve patates ürünleri için.',
    image: 'dmax',
    imageAlt: 'DMAX bant tipi renk ve şekil ayıklama makinesi',
    lead: 'DMAX 1200, ürünlerinizi 360 derece gören kamera kabiniyle rengi ve şekli birlikte değerlendiren bant tipi ayıklama makinesidir. Kırılgan ve hassas ürünlerde tek katman tarama, yüksek doğruluk.',
    aciklama: [
      'DMAX 1200, 360 derece olarak ürünlerinizi görebilen kamera kabini sayesinde her taneyi her açıdan değerlendirir. Renk ve şekil kusurlarını birlikte yakalar; sadece renge değil, biçime de bakar.',
      'Kuru meyve; taze ve donmuş sebze-meyve; bütün patates, parmak patates, domates ve benzeri ürünler için ideal çözümdür. Bant üzerinde tek katman akış, kırılgan ürünlere zarar vermeden nazik taşıma sağlar.',
    ],
    ozellikler: [
      { icon: 'kamera', baslik: '360° Kamera Kabini', text: 'Yüksek çözünürlüklü kameralar ürünü her açıdan görüntüler; üstte kalan kusur alta düşmez.' },
      { icon: 'dogruluk', baslik: 'Renk + Şekil Ayıklama', text: 'RGB renk analizinin yanında geometri analizi; sap, kırık ve deforme taneyi biçiminden tanır.' },
      { icon: 'bant', baslik: 'Nazik Bant Taşıma', text: 'Tek katman akışla kırılgan kuru meyve ve donmuş ürünler ezilmeden taranır.' },
      { icon: 'kapasite', baslik: 'Yüksek Hızlı Konveyör', text: 'Yüksek bant hızıyla tonajı düşürmeden sürekli ayıklama.' },
    ],
    video: { src: '/videos/dmax-tanitim.mp4', poster: '/videos/dmax-poster.webp', tur: 'promo' },
    katalogDisi: true,
    sektorler: [
      { label: 'Kuru Meyve', href: '/sektorler/kuru-meyve/' },
      { label: 'Dondurulmuş Gıda (IQF)', href: '/sektorler/dondurulmus-gida-iqf/' },
      { label: 'Patates ve Cips', href: '/sektorler/patates-cips/' },
    ],
    waTopic: 'DMAX renk ve şekil ayıklama makinesi',
  },
  {
    slug: 'ids',
    ad: 'IDS',
    eyebrow: 'Hassas Kuruyemiş Ayırıcı · Analiz + Raporlama',
    metaTitle: 'IDS Hassas Kuruyemiş Ayırma ve Analiz Makinesi | SAGE Makine',
    metaDescription:
      'IDS: içi dolu ve kabuklu kuruyemiş için yüksek verimli hassas ayırıcı. 360° kamera, tek geçişte 10 kanala kadar sınıflandırma, kusur ve yabancı madde tespiti, üretim raporlaması.',
    image: 'lineIds',
    imageAlt: 'IDS hassas kuruyemiş ayırma ve analiz hattı',
    lead: "IDS, hem içi dolu hem de kabuklu kuruyemişleri işlemek için tasarlanmış yüksek verimli bir hassas ayırıcıdır. Boyutlandırma, sınıflandırma ve kusur tespitini tek geçişte yapar; üretiminizi raporlar.",
    aciklama: [
      '360 derece kameralarla donatılmış olan IDS; boyutlandırma, sınıflandırma, kusur ve yabancı madde tespiti gibi işlemleri içeren tek geçişte 10\'a kadar hassas ayırma kanalı sunar.',
      'İçi dolu ve kabuklu kuruyemişleri işlemek için tasarlandı. Ayırmanın yanı sıra üretim takibi ve raporlama da yapar: sağlam tane oranı, kusur dağılımı ve parti kalitesi ekranda anlık görünür.',
    ],
    ozellikler: [
      { icon: 'kamera', baslik: '360° Kamera', text: 'Her taneyi her yüzeyinden tarar; kabuk, iç ve yüzey kusurları tek geçişte görülür.' },
      { icon: 'yazilim', baslik: '10 Kanala Kadar Ayırma', text: 'Tek geçişte on ayrı hassas kanalda boyutlandırma ve sınıflandırma.' },
      { icon: 'dogruluk', baslik: 'Kusur + Yabancı Madde', text: 'Küf, böcek hasarı, kabuk parçası ve yabancı maddeyi ayırt eder.' },
      { icon: 'belge', baslik: 'Üretim Takibi ve Raporlama', text: 'Sağlam tane oranı ve kusur dağılımı raporlanır; parti kalitesi kayıt altına alınır.' },
    ],
    video: { src: '/videos/ids-tanitim.mp4', poster: '/videos/ids-poster.webp', tur: 'promo' },
    sektorler: [
      { label: 'Kuruyemiş', href: '/sektorler/kuruyemis/' },
      { label: 'Antep Fıstığı', href: '/sektorler/antep-fistigi/' },
    ],
    waTopic: 'IDS hassas kuruyemiş ayırma makinesi',
  },
  {
    slug: 'valor-5',
    ad: 'VALOR 5',
    eyebrow: 'Valor Serisi ile Fındık, Antep Fıstığı, Ceviz ve Badem Ayıklama',
    metaTitle: 'VALOR 5 X-Ray Fındık Ayırma Makinesi | SAGE Makine',
    metaDescription:
      'VALOR 5 X-ışını ayırıcı: kabuklu ve kırılmış fındıkta boş kabuk, böcek hasarı ve küflü taneyi X-ray + yapay zekâ ile tespit eder. Antep fıstığı, ceviz, badem için de.',
    image: 'valor5',
    imageAlt: 'VALOR 5 X-ışını fındık ayırma makinesi',
    lead: 'Valor serisi ile hem kabuklu hem kabuksuz olarak ürününüzdeki çürük, küf, böceklerin zarar verdiği ve gelişmemiş taneleri ayıklamanız mümkündür.',
    aciklama: [
      'Sektörün önde gelen X-ışını hassasiyeti ve gelişmiş yapay zekâ öğrenimi ile kabuklu kusurları doğru bir şekilde tespit ediyor. Farklı kapasite seçenekleriyle sunulan Valor Serisi, küçük çiftliklerden büyük işleme tesislerine kadar her türlü işletmenin ihtiyaçlarını karşılayacak şekilde tasarlandı.',
      'Fındık için kabuklu veya kabuksuz olarak istenmeyen fındıkları önemli ölçüde azaltıyor. Gelişmemiş tane ve boş kabuklu fındıkların yanı sıra beyaz lekeli, böceklerin zarar verdiği ve küflü fındıkları da etkin bir şekilde tespit ediyor.',
      'Antep fıstığı, ceviz, badem ürünlerinde kabuklu olarak çürük ve gelişmemiş taneleri ayıklamak mümkündür.',
    ],
    ozellikler: [
      { icon: 'xray', baslik: 'X-Ray Görüntüleme', text: 'Kabuğu kırmadan içi görür; boş ve gelişmemiş taneyi yoğunluk farkından ayırır.' },
      { icon: 'yazilim', baslik: 'Yapay Zekâ Öğrenimi', text: 'Sektör lideri hassasiyet; kabuk içi kusur desenlerini öğrenerek doğru sınıflandırır.' },
      { icon: 'dogruluk', baslik: 'Geniş Kusur Yelpazesi', text: 'Beyaz lekeli, böcek hasarlı, küflü ve boş kabuklu taneyi etkin tespit eder.' },
      { icon: 'kapasite', baslik: 'Ölçeklenebilir Kapasite', text: 'Küçük çiftlikten büyük tesise farklı kapasite seçenekleri.' },
    ],
    specs: [
      { label: 'X-Ray Gücü', value: '320 W' },
      { label: 'X-Işını Kaçağı', value: '< 0,2 µSv/saat (kalkansız)' },
      { label: 'Ekran', value: '17 inç' },
      { label: 'Hava Tabancası', value: '96' },
      { label: 'Makine Ölçüsü', value: '2610 × 1100 × 2030 mm' },
      { label: 'Besleyici Ölçüsü', value: '700 × 700 × 300 mm' },
      { label: 'Hava Basıncı', value: '0,6 MPa' },
      { label: 'Güç Tüketimi', value: '5,5 kW' },
      { label: 'Besleme', value: '220 V AC · 50 Hz' },
    ],
    specNot: 'Değerler VALOR 5 için üretici verisidir; kapasite ürününüze ve uygulamanıza göre netleşir.',
    video: { src: '/videos/valor5-demo.mp4', poster: '/videos/valor5-poster.webp', tur: 'demo', dikey: true },
    raporlar: [
      {
        baslik: 'İç Fındık Test Raporu — 1 Ton',
        ozet: '1.000 kg iç fındık 21 dakikada işlendi (2,9 ton/saat). Kesim kontrolünde iç kusur oranı girişteki %10,99\'dan kabulde %6,55\'e, dış kusur oranı %3,71\'den %0,84\'e indi.',
        href: '/raporlar/valor5-findik-test-raporu-1-ton.pdf',
        kunye: 'PDF · Türkçe · 5 Aralık 2026',
      },
    ],
    testGaleri: {
      not: 'Fındık testinden kareler: taneler UV ışık altında tek tek kontrol ediliyor.',
      video: { src: '/videos/valor5-uv-test.mp4', poster: '/videos/valor5-uv-test-poster.webp', tur: 'demo', dikey: true },
      gorseller: valor5TestGorselleri('VALOR 5 fındık testi, UV ışık altında fındık taneleri'),
    },
    sektorler: [
      { label: 'Kuruyemiş', href: '/sektorler/kuruyemis/' },
      { label: 'Antep Fıstığı', href: '/sektorler/antep-fistigi/' },
    ],
    waTopic: 'VALOR 5 X-Ray fındık ayırma makinesi',
  },
  {
    slug: 'valor-8',
    ad: 'VALOR 8',
    eyebrow: 'Valor Serisi · Hafif Ürünler için X-Ray Ayıklama',
    metaTitle: 'VALOR 8 X-Ray Ayıklama Makinesi | SAGE Makine',
    metaDescription:
      'VALOR 8 X-ray ayıklama makinesi: hafif ürünler için 600 mm bant, 2 - 2,5 m/s taşıma hızı. X-ray görüntüleme ve derin öğrenme ile iç kusur, böcek, çatlak ve yabancı madde tespiti.',
    image: 'valor8',
    imageAlt: 'VALOR 8 X-ray ayıklama makinesi',
    lead: 'VALOR 8, yüksek çözünürlüklü X-ray görüntüleme teknolojisini derin öğrenme tabanlı yapay zekâ ile birleştirerek ürünün iç yapısını hassas şekilde kontrol eder.',
    aciklama: [
      'Hafif ürünler için optimize edilmiş 600 mm bant yapısı ve 2 - 2,5 m/s taşıma hızı sayesinde iç kusurları, böcekleri, çatlakları ve yabancı maddeleri yüksek doğrulukla tespit eder; kesintisiz ve kararlı ayıklama performansı sunar.',
      'Hafif ürünlerde kararlı taşıma ve tutarlı görüntüleme sağlar. X-ray görüntülemeyi yapay zekâ algoritmalarıyla birleştirerek hızlı ve doğru kusur tespiti yapar.',
    ],
    ozellikler: [
      { icon: 'bant', baslik: 'Hafif Ürünlere Özel Tasarım', text: 'Hafif ürünler için optimize edilmiştir; kararlı taşıma ve tutarlı görüntüleme performansı sunar.' },
      { icon: 'xray', baslik: 'Yüksek Hassasiyetli X-Ray Kontrol', text: 'İç kusurları, böcekleri, çatlakları, yabancı maddeleri ve kalite sorunlarını yüksek doğrulukla tespit eder.' },
      { icon: 'yazilim', baslik: 'Yapay Zekâ ile Akıllı Tanıma', text: 'X-ray görüntülemeyi yapay zekâ algoritmalarıyla birleştirerek hızlı ve doğru kusur tespiti sağlar.' },
      { icon: 'kapasite', baslik: 'Yüksek Hızlı Kararlı İşleme', text: 'Hızlı analiz ve güvenilir ayıklama performansıyla kesintisiz çalışma sağlar.' },
    ],
    specs: [
      { label: 'X-Ray Gücü', value: '320 W' },
      { label: 'X-Işını Kaçağı', value: '< 0,2 µSv/saat (kalkansız)' },
      { label: 'Ayırma Sistemi', value: '96 ejektör' },
      { label: 'Bant Genişliği', value: '600 mm' },
      { label: 'Tarama Genişliği', value: '460 mm' },
      { label: 'Taşıma Hızı', value: '2 - 2,5 m/s' },
      { label: 'Algoritma', value: 'Geleneksel + derin öğrenme' },
      { label: 'Makine Ölçüsü', value: '2880 × 2250 × 1100 mm' },
      { label: 'Besleyici Ölçüsü', value: '940 × 910 × 2020 mm' },
      { label: 'Hava Basıncı', value: '0,6 MPa' },
      { label: 'Güç Tüketimi', value: '4,5 kW' },
      { label: 'Besleme', value: '220 V AC · 50 Hz' },
    ],
    specNot: 'Değerler VALOR 8 için üretici verisidir; kapasite ürününüze ve uygulamanıza göre netleşir.',
    cizim: {
      image: 'valor8Cizim',
      alt: 'VALOR 8 yandan ve üstten teknik çizim, ölçüler milimetre cinsinden',
      baslik: 'Ürün Genel Bakış',
      not: 'Ölçüler milimetre cinsindendir; besleyici ünitesi dahil genel yerleşimi gösterir.',
    },
    sektorler: [
      { label: 'Kuruyemiş', href: '/sektorler/kuruyemis/' },
      { label: 'Antep Fıstığı', href: '/sektorler/antep-fistigi/' },
    ],
    waTopic: 'VALOR 8 X-Ray ayıklama makinesi',
  },
  {
    slug: 'valor-mini',
    ad: 'VALOR MINI',
    eyebrow: 'Valor Serisi · Kompakt X-Ray Ayıklama',
    metaTitle: 'VALOR MINI Kompakt X-Ray Ayıklama Makinesi | SAGE Makine',
    metaDescription:
      'VALOR MINI kompakt X-ray ayıklama makinesi: 300 mm bant, 2 - 2,5 m/s taşıma hızı, 56 ejektör. X-ray görüntüleme ve yapay zekâ ile küf, böcek, çatlak, kabuk ve yabancı madde tespiti.',
    image: 'valorMini',
    imageAlt: 'VALOR MINI kompakt X-ray ayıklama makinesi',
    lead: 'VALOR MINI, tüm kontrol fonksiyonlarını bir arada sunan kompakt yapısıyla yer kazandıran, X-ray görüntülemeli bir ayıklama makinesidir.',
    aciklama: [
      'X-ray görüntüleme teknolojisiyle küf, böcek, çatlak, kabuk ve yabancı maddeleri tespit eder. Çok kaynaklı görüntülemeyi yapay zekâ algoritmalarıyla birleştirerek iç yapıyı doğru analiz eder.',
      'Kompakt yapısı yer kazandırır ve üretim hattına kolay entegre olur. Dengeli doğruluk, verimlilik ve kesintisiz çalışmayla kararlı performans sunar.',
      'Sistem, derin öğrenme teknolojisiyle ürün özelliklerini analiz eder ve farklı koşullara uyum sağlar; daha doğru tanıma ve kararlı ayıklama performansı sunar.',
    ],
    ozellikler: [
      { icon: 'bant', baslik: 'Kompakt Tasarım', text: 'Kompakt yapısı tüm kontrol fonksiyonlarını bir arada sunar; yer kazandırır ve üretim hattına kolay entegre olur.' },
      { icon: 'yazilim', baslik: 'Yapay Zekâ ile Akıllı Tanıma', text: 'Doğru iç yapı analizi için çok kaynaklı görüntülemeyi yapay zekâ algoritmalarıyla birleştirir.' },
      { icon: 'xray', baslik: 'İç Kusur Tespiti', text: 'X-ray görüntüleme teknolojisiyle küf, böcek, çatlak, kabuk ve yabancı maddeleri tespit eder.' },
      { icon: 'dogruluk', baslik: 'Esnek ve Verimli Çalışma', text: 'Dengeli doğruluk, verimlilik ve kesintisiz çalışma ile kararlı performans sunar.' },
    ],
    specs: [
      { label: 'X-Ray Gücü', value: '320 W' },
      { label: 'X-Işını Kaçağı', value: '< 0,2 µSv/saat (kalkansız)' },
      { label: 'Ayırma Sistemi', value: '56 ejektör' },
      { label: 'Bant Genişliği', value: '300 mm' },
      { label: 'Tarama Genişliği', value: '350 mm' },
      { label: 'Taşıma Hızı', value: '2 - 2,5 m/s' },
      { label: 'Makine Ölçüsü', value: '2405 × 804 × 1882 mm' },
      { label: 'Besleyici Ölçüsü', value: '940 × 910 × 2020 mm' },
      { label: 'Hava Basıncı', value: '0,6 MPa' },
      { label: 'Güç Tüketimi', value: '4,5 kW' },
      { label: 'Besleme', value: '220 V AC · 50 Hz · 5 kW' },
    ],
    specNot: 'Değerler VALOR MINI için üretici verisidir; kapasite ürününüze ve uygulamanıza göre netleşir.',
    sektorler: [
      { label: 'X-Ray Gıda Kontrol', href: '/x-ray-gida-kontrol-makinesi/' },
      { label: 'Kuruyemiş', href: '/sektorler/kuruyemis/' },
    ],
    waTopic: 'VALOR MINI X-Ray ayıklama makinesi',
  },
  {
    slug: 'qmax',
    ad: 'QMAX',
    eyebrow: 'Dört Sınıflı Optik Ayıklama · Bant Tipi',
    metaTitle: 'QMAX Dört Sınıflı Optik Ayıklama Makinesi | SAGE Makine',
    metaDescription:
      'QMAX dört sınıflı optik ayıklama makinesi: tek geçişte dört yönlü ayıklama, 600 - 2400 mm tarama genişliği seçenekleri, yapay zekâ destekli renk, kusur, yabancı madde ve şekil tespiti.',
    image: 'qmax',
    imageAlt: 'QMAX dört sınıflı optik ayıklama makinesi',
    lead: 'QMAX, tek geçişte dört yönlü ayıklama yapan, yapay zekâ destekli bir optik ayıklama makinesidir. Tekrar eden işlemleri azaltır, verimliliği artırır.',
    aciklama: [
      'Yapay zekâ destekli ayıklama; renk farklarını, kusurları, yabancı maddeleri ve şekil farklılıklarını tespit eder. Tek geçişte dört yönlü ayıklama yaparak tekrar eden işlemleri azaltır.',
      'Yüksek hızda çalışırken renk, doku ve yüzey detaylarını doğru şekilde yakalar. Endüstriyel yazılım; hızlı işleme, düşük gecikme, yüksek doğruluk ve kararlı ayıklama performansı sağlar.',
      'Dört farklı tarama genişliğiyle sunulur: 600, 1200, 1800 ve 2400 mm. Genişlik arttıkça kamera sayısı da artar; hangi genişliğin hattınıza uyduğunu birlikte netleştiririz.',
    ],
    ozellikler: [
      { icon: 'kapasite', baslik: 'Dört Seviyeli Eş Zamanlı Ayıklama', text: 'Tek geçişte dört yönlü ayıklama yapar; tekrar eden işlemleri azaltır, verimliliği artırır.' },
      { icon: 'yazilim', baslik: 'Akıllı Tanıma', text: 'Yapay zekâ destekli ayıklama; renk farklarını, kusurları, yabancı maddeleri ve şekil farklılıklarını tespit eder.' },
      { icon: 'kamera', baslik: 'Yüksek Hızlı Görüntüleme', text: 'Yüksek hızda çalışırken renk, doku ve yüzey detaylarını doğru şekilde yakalar.' },
      { icon: 'dogruluk', baslik: 'Kararlı ve Verimli Çıktı', text: 'Endüstriyel yazılım; hızlı işleme, düşük gecikme, yüksek doğruluk ve kararlı ayıklama performansı sağlar.' },
    ],
    specs: [
      { label: '600 mm tarama', value: 'Makine 4910 × 800 × 2115 mm · Besleyici 900 × 700 × 700 mm · 2 - 5 kamera' },
      { label: '1200 mm tarama', value: 'Makine 4910 × 1400 × 2115 mm · Besleyici 900 × 1300 × 700 mm · 4 - 10 kamera' },
      { label: '1800 mm tarama', value: 'Makine 4910 × 2000 × 2115 mm · Besleyici 900 × 1900 × 700 mm · 6 - 15 kamera' },
      { label: '2400 mm tarama', value: 'Makine 4910 × 2600 × 2115 mm · Besleyici 900 × 2500 × 700 mm · 8 - 20 kamera' },
      { label: 'Ayıklama Seviyesi', value: '4' },
      { label: 'Algılama Açısı', value: '4' },
      { label: 'Valf Grubu', value: '1 - 3' },
      { label: 'Taşıma Hızı', value: '1 - 3 m/s' },
      { label: 'Hava Basıncı', value: '0,6 MPa' },
      { label: 'Hava Tüketimi', value: '1800 L/dk' },
      { label: 'Güç Tüketimi', value: '7,5 kW' },
      { label: 'Besleme', value: '220 V AC · 50 Hz · 8 kW' },
    ],
    specNot: 'Değerler QMAX için üretici verisidir; kapasite ürününüze ve uygulamanıza göre netleşir.',
    sektorler: [{ label: 'Renk Ayırma Makineleri', href: '/renk-ayirma-makinesi/' }],
    waTopic: 'QMAX dört sınıflı optik ayıklama makinesi',
  },
  {
    slug: 'qmax-t',
    ad: 'QMAX-T',
    eyebrow: 'Domates Optik Ayıklama',
    metaTitle: 'QMAX-T Domates Optik Ayıklama Makinesi | SAGE Makine',
    metaDescription:
      'QMAX-T domates optik ayıklama makinesi: 1200 mm tarama genişliği, 8 HD kamera, 48 solenoid valf. Domates olgunluk ve renk farklarını yapay zekâ ile tanır.',
    image: 'qmaxT',
    imageAlt: 'QMAX-T domates optik ayıklama makinesi',
    lead: 'QMAX-T, domates olgunluk tespiti için tasarlanmış optik ayıklama makinesidir. Olgunluk ve renk farklılıklarını yapay zekâ algoritmalarıyla doğru şekilde tanımlar.',
    aciklama: [
      'Domates olgunluk tespiti için tasarlanmıştır; tutarlı ayıklama kalitesi sağlar. Olgunluk ve renk farklılıklarını yapay zekâ algoritmalarıyla doğru şekilde tanımlar.',
      'Yüzey detaylarını birden fazla açıdan, minimum kör noktayla yakalar. Verimli üretim için gerçek zamanlı tespit ve atma sağlar.',
    ],
    ozellikler: [
      { icon: 'dogruluk', baslik: 'Domatese Özel Ayıklama Modeli', text: 'Domates olgunluk tespiti için tasarlanmıştır; tutarlı ayıklama kalitesi sağlar.' },
      { icon: 'kamera', baslik: 'Çok Açılı Kararlı Görüntüleme', text: 'Yüzey detaylarını birden fazla açıdan, minimum kör noktayla yakalar.' },
      { icon: 'kapasite', baslik: 'Yüksek Hızlı Sürekli İşleme', text: 'Verimli üretim için gerçek zamanlı tespit ve atma sağlar.' },
      { icon: 'yazilim', baslik: 'Yapay Zekâ ile Akıllı Tanıma', text: 'Olgunluk ve renk farklılıklarını yapay zekâ algoritmalarıyla doğru şekilde tanımlar.' },
    ],
    specs: [
      { label: 'Tarama Genişliği', value: '1200 mm' },
      { label: 'Çözünürlük', value: '0,125 - 0,5 px/mm' },
      { label: 'HD Kamera', value: '8' },
      { label: 'Algılama Açısı', value: '2' },
      { label: 'Ayıklama Seviyesi', value: '3' },
      { label: 'Ayırma Sistemi', value: '48 solenoid valf' },
      { label: 'Taşıma Hızı', value: '2 m/s' },
      { label: 'Makine Ölçüsü', value: '4910 × 1400 × 2115 mm' },
      { label: 'Besleyici Ölçüsü', value: '900 × 1300 × 700 mm' },
      { label: 'Hava Basıncı', value: '0,4 - 0,5 MPa' },
      { label: 'Güç Tüketimi', value: '0,5 kW' },
      { label: 'Besleme', value: '24 V DC · 0,55 kW' },
    ],
    specNot: 'Değerler QMAX-T için üretici verisidir; kapasite ürününüze ve uygulamanıza göre netleşir.',
    sektorler: [{ label: 'Renk Ayırma Makineleri', href: '/renk-ayirma-makinesi/' }],
    waTopic: 'QMAX-T domates optik ayıklama makinesi',
  },
];
