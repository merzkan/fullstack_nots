/* 
Ders 3: Modern Dizi Metotları (map, filter, find)
-------------------------------------------------------------------------------------------------------------------------------------
.map()
-her dizi öğesi için bir fonksiyon çağırarak yeni bir dizi oluşturur.
-boş öğeler için fonksiyonu çalıştırmaz.
-orijinal diziyi değiştirmez.


const sayilar = [1, 2, 3, 4];

// Her bir sayıyı al (number) ve 2 ile çarp
const ikiKatSayilar = sayilar.map((number) => {
  return number * 2;
});

console.log(ikiKatSayilar); // Sonuç: [2, 4, 6, 8]
console.log(sayilar);       // Sonuç: [1, 2, 3, 4] (Orijinal dizi değişmedi!)
-------------------------------------------------------------------------------------------------------------------------------------
.filter()
Bir dizinin her bir elemanını bir testten geçirir. Testi geçenler kalır, geçemeyenler elenir. 
Sonuç olarak, testi geçen elemanlardan oluşan yeni ve daha küçük bir dizi oluşturur.

const sayilar = [5, 12, 8, 130, 44];

// Her bir sayıyı al (number) ve 10'dan büyük olup olmadığını kontrol et
const buyukSayilar = sayilar.filter((number) => {
  return number > 10;
});

console.log(buyukSayilar); // Sonuç: [12, 130, 44]
-------------------------------------------------------------------------------------------------------------------------------------
.find()
.filter() gibidir ama bir farkla: bir koşulu sağlayan ilk elemanı bulduğu an durur ve o tek elemanı geri döndürür.
Bir dizi değil, sadece bir değer döndürür. Eğer hiçbir şey bulamazsa, undefined döndürür.

const kullanicilar = [
  { id: 1, ad: "Ahmet" },
  { id: 2, ad: "Ayşe" },
  { id: 3, ad: "Mehmet" }
];

// Her bir kullanıcıyı al (user) ve id'sinin 2 olup olmadığını kontrol et
const arananKullanici = kullanicilar.find((user) => {
  return user.id === 2;
});

console.log(arananKullanici); // Sonuç: { id: 2, ad: "Ayşe" }

*/