/**
 * Fotoğraflar `public/gorseller/<id>-{720,1248}.webp` olarak durur (3:2, 1248×832 asıl boyut).
 * Hepsi yapay zekâ ile üretilmiş temsilî görsellerdir; gerçek müşteri, işletme ya da kişi göstermez.
 * Kapak (`PRODUCT_PHOTOS`) sitedeki çizimin gerçekçi hâlidir; `PRODUCT_SCENES` ürünün günlük işte
 * kullanıldığı anı gösterir. Kaydı olmayan ürün/sektör kodla çizilmiş SVG'ye düşer.
 */
export type Photo = { id: string; alt: string; pos?: string };
export type Scene = Photo & { caption: string };

export const PRODUCT_PHOTOS: Record<string, Photo> = {
  "urun-gorsel-studyosu": {
    id: "urun-urun-gorsel-studyosu",
    alt: "Aynı amber cam şişenin yan yana iki hâli: solda düzenlenmiş stüdyo görseli, sağda mutfak tezgâhında çekilmiş orijinal fotoğraf.",
  },
  "ai-influencer": {
    id: "urun-ai-influencer",
    alt: "Masada duran telefonda yapay zekâ ile oluşturulmuş sanal marka karakterinin sosyal medya profili ve gönderi ızgarası.",
  },
  "meta-reklam-paneli": {
    id: "urun-meta-reklam-paneli",
    alt: "Butik tezgâhındaki dizüstü bilgisayarda reklam harcaması, sonuç sayısı ve sonuç başına maliyeti gösteren Reklam Paneli.",
  },
  "depo-takibi": {
    id: "urun-depo-takibi",
    alt: "Depo rafları arasında elde tutulan telefonda barkod okutulan stok çıkışı ekranı.",
  },
  "google-haritalar-karnesi": {
    id: "urun-google-haritalar-karnesi",
    alt: "Bir fırının önünde tutulan tablette işletme profilinin kontrol listesini gösteren Profil Karnesi ekranı.",
  },
  "web-sitesi-paketi": {
    id: "urun-web-sitesi-paketi",
    alt: "Masadaki dizüstü bilgisayar ve telefonda aynı kurumsal web sitesinin masaüstü ve mobil görünümü.",
  },
  "gorusme-ozeti": {
    id: "urun-gorusme-ozeti",
    alt: "Toplantı masasındaki dizüstü bilgisayarda ses kaydı, konuşma dökümü ve talep, karar, açık soru ve sonraki adım kartları.",
  },
  "belge-okuma": {
    id: "urun-belge-okuma",
    alt: "Masadaki irsaliyenin üstünde tutulan telefonda belgeden çıkarılan tarih, ürün kodu ve miktar alanları.",
  },
  "musteri-asistani": {
    id: "urun-musteri-asistani",
    alt: "Elde tutulan telefonda müşterinin çalışma saatini sorduğu ve asistanın yanıtladığı sohbet ekranı.",
  },
  "musteri-bulma": {
    id: "urun-musteri-bulma",
    alt: "Ofis masasındaki ekranda sektör ve bölgeye göre filtrelenmiş işletmelerden oluşan Müşteri Bulma listesi.",
  },
  "kulup-takip": {
    id: "urun-kulup-takip",
    alt: "Akşam idmanında antrenörün elindeki tablette sıradaki maç, idman yoklaması ve aidat özetini gösteren Kulüp Paneli.",
  },
};

export const PRODUCT_SCENES: Record<string, Scene> = {
  "urun-gorsel-studyosu": {
    id: "sahne-urun-gorsel-studyosu",
    alt: "Seramik atölyesinde pencere önünde telefonla kupa fotoğrafı çeken bir satıcı.",
    caption: "Fotoğrafı kendi atölyenizde telefonla çekersiniz; mağaza ve reklam görseline dönüştürme kısmı bizde.",
  },
  "ai-influencer": {
    id: "sahne-ai-influencer",
    alt: "İçerik stüdyosunda ekranda yapay zekâ ile oluşturulmuş sanal karakterin görsellerini düzenleyen bir çalışan.",
    caption: "Karakterin görselleri ve gönderileri onayınızla, haftalık takvime göre hazırlanır.",
  },
  "meta-reklam-paneli": {
    id: "sahne-meta-reklam-paneli",
    alt: "Kapanıştan sonra tezgâhta reklam sonuçlarını dizüstü bilgisayarda inceleyen bir butik sahibi.",
    caption: "Gün sonunda tek ekrana bakmak, hangi reklamın işe yaradığını görmeye yeter.",
  },
  "depo-takibi": {
    id: "sahne-depo-takibi",
    alt: "Toptan depoda raflar arasında el terminaliyle koli barkodu okutan bir depo çalışanı.",
    caption: "Ürün raftan çıkarken kaydı da düşer; stok sayımı akşama kalmaz.",
  },
  "google-haritalar-karnesi": {
    id: "sahne-google-haritalar-karnesi",
    alt: "Taş döşeli bir sokakta fırının önünde telefonunda haritaya bakan bir yaya.",
    caption: "Müşteri çoğu zaman kapınızın önünde, telefonundaki haritaya bakarak karar verir.",
  },
  "web-sitesi-paketi": {
    id: "sahne-web-sitesi-paketi",
    alt: "Tasarım stüdyosunda sayfa eskizleri arasında sitenin masaüstü ve mobil görünümünü kontrol eden bir tasarımcı.",
    caption: "Her sayfa önce kâğıtta planlanır, sonra masaüstünde ve telefonda tek tek kontrol edilir.",
  },
  "gorusme-ozeti": {
    id: "sahne-gorusme-ozeti",
    alt: "Ofiste masanın iki yanında konuşan bir satış temsilcisi ve müşteri; masada telefon, not defteri ve çay.",
    caption: "Siz müşterinizi dinlerken talepler, kararlar ve sonraki adımlar not edilir.",
  },
  "belge-okuma": {
    id: "sahne-belge-okuma",
    alt: "Klasör ve fatura yığınlarıyla dolu bir arka ofiste irsaliyeyi telefonla tarayan bir çalışan.",
    caption: "Yığılan fatura ve irsaliyeler, tek tek elle yazılmadan kayda geçer.",
  },
  "musteri-asistani": {
    id: "sahne-musteri-asistani",
    alt: "Akşam evde koltukta battaniyeyle oturup telefondan bir mağazaya mesaj yazan genç bir kadın.",
    caption: "Müşteri akşam saatinde de yazar; yanıtı beklemeden alır.",
  },
  "musteri-bulma": {
    id: "sahne-musteri-bulma",
    alt: "Bir mobilya atölyesinde elinde tabletle atölye sahibiyle konuşan bir satış temsilcisi.",
    caption: "Doğru işletmeyi önceden bilmek, ziyareti bir tanışmadan çok bir görüşmeye çevirir.",
  },
  "kulup-takip": {
    id: "sahne-kulup-takip",
    alt: "Işıklar altında halı sahada idman yapan oyuncular ve tabletine bakan antrenör.",
    caption: "Yoklama sahada alınır, aidat ve kadro bilgisi aynı panelde durur.",
  },
};

export const SECTOR_PHOTOS: Record<string, Photo> = {
  "kuafor-ve-guzellik": { id: "sektor-kuafor-ve-guzellik", alt: "Modern bir kuaför salonunda aynanın önünde müşterisinin saçını fön çeken kuaför." },
  "kafe-ve-restoran": { id: "sektor-kafe-ve-restoran", alt: "Kalabalık bir kafede latte döken barista ve tabak taşıyan garson." },
  perakende: { id: "sektor-perakende", alt: "Küçük bir giyim mağazasında masada kazak katlayan mağaza sahibi ve askıya bakan müşteri." },
  "e-ticaret": { id: "sektor-e-ticaret", alt: "Evden e-ticaret yapan bir girişimcinin koli bantlayarak sipariş hazırladığı oda." },
  "toptanci-ve-depo": { id: "sektor-toptanci-ve-depo", alt: "Yüksek raflı bir toptan deposunda palet taşıyan forklift ve tabletle teslimat kontrol eden çalışan." },
  "klinik-ve-saglik": { id: "sektor-klinik-ve-saglik", alt: "Aydınlık bir diş kliniği resepsiyonunda hastayı karşılayan görevli." },
};

export const PAGE_PHOTOS = {
  hero: {
    id: "anasayfa-kurumsal",
    alt: "Örnek bir lojistik şirketi için birlikte çalışan dijital ürünler: kurumsal web sitesi, irsaliye okuma, depo doluluk takibi, sevkiyat sorusunu yanıtlayan müşteri asistanı ve toplantı özeti.",
  },
  heroScene: {
    id: "anasayfa-sahne",
    alt: "Bir mahalle dükkânında tezgâhta dizüstü bilgisayara birlikte bakan dükkân sahibi ve dijital danışman.",
  },
  web: {
    id: "anasayfa-web",
    alt: "Kafe tezgâhındaki dizüstü bilgisayar ve telefonda kafenin kendi web sitesi.",
  },
  ozel: {
    id: "isletmeye-ozel",
    alt: "Bir aile işletmesinin arka ofisinde yazılımcı ile işletme sahibinin iş akışını kâğıt ve yapışkan notlarla planlaması.",
  },
  girisim: {
    id: "girisim-programi",
    alt: "Akşam saatinde küçük bir ofiste dizüstü bilgisayar başında ürünlerini konuşan üç kişilik genç girişim ekibi.",
  },
} satisfies Record<string, Photo>;

/** Geriye dönük ad: ana sayfa bileşeni bunu kullanır. */
export const HOME_PHOTOS = { hero: PAGE_PHOTOS.hero, web: PAGE_PHOTOS.web };

export function photoSrc(id: string, w: 720 | 1248 = 1248) {
  return `/gorseller/${id}-${w}.webp`;
}

/** Ürün Görsel Stüdyosu kaydırıcısı: aynı ürün, aynı kadraj; orijinal ve üç işlenmiş sahne (public/gorseller/studyo-*). */
export const STUDIO_PHOTOS: Record<"orijinal" | "beyaz" | "studyo" | "sahne", Photo> | null = {
  orijinal: { id: "studyo-orijinal", alt: "Mutfak tezgâhında flaşla çekilmiş amber cam serum şişesi." },
  beyaz: { id: "studyo-beyaz", alt: "Aynı serum şişesinin beyaz arka planlı, yumuşak gölgeli ürün görseli." },
  studyo: { id: "studyo-studyo", alt: "Aynı serum şişesinin taş kaide, okaliptüs dalı ve sıcak ışıkla hazırlanmış stüdyo görseli." },
  sahne: { id: "studyo-sahne", alt: "Aynı serum şişesinin meşe banyo rafında, yeşil fayans önünde kullanım sahnesi görseli." },
};
