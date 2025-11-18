/*
Ders 2: Diziler (Arrays) ve Nesneler (Objects)
-------------------------------------------------------------------------------------------------------------------------------------
1.Diziler(Arrays) 
const favoriMeyveler = ["elma", "çilek", "muz", "karpuz"];
Elemanlara Nasıl Erişilir? Sıra numarası (indeks) kullanılır.
console.log(favoriMeyveler[0]); // Sonuç: "elma" (ilk eleman)
console.log(favoriMeyveler[2]); // Sonuç: "muz" (üçüncü eleman)

.length: Dizide kaç eleman olduğunu söyler.
.push(): Dizinin sonuna yeni bir eleman ekler.
-------------------------------------------------------------------------------------------------------------------------------------
2. Nesneler (Objects)
const kullanici = {
  isim: "Ömer Özkan",
  soyisim: "Özdil",
  yas: 25,
  meslek: "Geliştirici Adayı"
};

Değerlere Nasıl Erişilir? (İki Yolu Var)

1.Nokta Notasyonu (.): En kolay ve en çok kullanılan yöntemdir.
console.log(kullanici.isim);    // Sonuç: "Ömer"
console.log(kullanici.yas);     // Sonuç: 25

2.Köşeli Parantez Notasyonu ([]): Anahtarın adını tırnak içinde yazarız.
console.log(kullanici["meslek"]); // Sonuç: "Geliştirici Adayı"
*/