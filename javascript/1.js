/*
Modern JavaScript (ES6 ve sonrası)
Ders 1: Değişkenler, Veri Tipleri ve Fonksiyonların Gücü
-------------------------------------------------------------------------------------------------------------------------------------
1.Değişkenler (Variables) - Modern Yaklaşım (let ve const)
const: Değeri asla değişmeyecek olan değişkenler için kullanılır. 
let:Değeri sonradan değişebilecek olan değişkenler için kullanılır.

const dogumYili = 1995; // Bu değer asla değişmez.
let yas = 2025 - dogumYili; // 'yas' her yıl değişebilir.
yas = yas + 1; // 'let' ile tanımlandığı için değiştirebiliriz.
-------------------------------------------------------------------------------------------------------------------------------------
2. Temel Veri Tipleri(Data Types)
String: 
Number: 
Boolean:
Array: Bir dizi veya liste. Köşeli parantez [] içinde birden çok değeri tutar. Örn: ['elma', 'armut', 'muz'].
Object: Birbirine bağlı verileri { anahtar: deger } formatında tutan bir koleksiyon. Örn: { isim: "Ahmet", yas: 30 }.
-------------------------------------------------------------------------------------------------------------------------------------
3.Fonksiyonlar(Functions) 

1."Eski" Yöntem: 
function Anahtar Kelimesi
function topla(sayi1, sayi2) {
  return sayi1 + sayi2;
}

2."Modern" Yöntem: 

2.1Arrow Functions (Ok Fonksiyonları) =>

const topla = (sayi1, sayi2) => {
  return sayi1 + sayi2;
};

Tek Satırlık Sihir: Eğer fonksiyonun tek yaptığı şey bir değer döndürmekse, süslü parantezleri ve return kelimesini kaldırabilirsin!

const topla = (sayi1, sayi2) => sayi1 + sayi2; // Bu, yukarıdakiyle birebir aynı işi yapar.
-------------------------------------------------------------------------------------------------------------------------------------
*/