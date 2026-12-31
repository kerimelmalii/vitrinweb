/**
 * Fotoğraflar `public/gorseller/<id>-{720,1248}.webp` olarak durur (3:2, 1248×832 asıl boyut).
 * Hepsi yapay zekâ ile üretilmiş temsilî görsellerdir; gerçek müşteri, işletme ya da kişi göstermez.
 * Burada kaydı olmayan ürün/sektör kodla çizilmiş SVG'ye düşer.
 */
export type Photo = { id: string; alt: string; pos?: string };

export const PRODUCT_PHOTOS: Record<string, Photo> = {
  "urun-gorsel-studyosu": {
    id: "urun-urun-gorsel-studyosu",
    alt: "Açık gri fon önünde seramik vazo ve cam şişe; tripoddaki telefon ürünleri fotoğraflıyor.",
  },
  "ai-influencer": {
    id: "urun-ai-influencer",
    alt: "Yapay zekâ ile oluşturulmuş, elinde kahve fincanı tutan sanal marka karakteri; yanında çekim için telefon ve halka ışık.",
  },
  "meta-reklam-paneli": {
    id: "urun-meta-reklam-paneli",
    alt: "Elde reklam görseli açık bir telefon; arkada reklam sonuçlarını gösteren grafikler açık bir dizüstü bilgisayar.",
  },
  "google-haritalar-karnesi": {
    id: "urun-google-haritalar-karnesi",
    alt: "Akşamüstü taş döşeli bir sokakta küçük bir dükkânın önünde, harita ve konum işareti açık telefon tutan el.",
  },
  "belge-okuma": {
    id: "urun-belge-okuma",
    alt: "Masadaki fatura ve irsaliye destesinin üstünde, belgeyi tarayan telefon.",
  },
  "kulup-takip": {
    id: "urun-kulup-takip",
    alt: "Akşamüstü idman yapan amatör futbolcular; ön planda tablette kadro dizilişine bakan antrenör.",
  },
};

export const HOME_PHOTOS = {
  hero: {
    id: "anasayfa",
    alt: "Aydınlık bir atölye tezgâhında sipariş paketleyen işletme sahibi; yanında açık dizüstü bilgisayar ve telefon.",
  },
  web: {
    id: "anasayfa-web",
    alt: "Kafe masasında aynı işletme web sitesini gösteren dizüstü bilgisayar ve telefon.",
  },
} satisfies Record<string, Photo>;

export function photoSrc(id: string, w: 720 | 1248 = 1248) {
  return `/gorseller/${id}-${w}.webp`;
}
