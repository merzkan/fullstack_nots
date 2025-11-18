/*
Ders 2: Verileri Ekranda Gösterme (Listeleri .map() ile Oluşturma)
-----------------------------------------------------------------------------------
Bugünkü amacımız, useState içinde sakladığımız ürünler dizisini (array) alıp, .map() metodunu kullanarak 
her bir ürün için bir HTML elemanı oluşturmak ve bunları ekranda listelemek.

React'te Listeler Nasıl Çalışır?

React, "deklaratif" (bildirimsel) bir kütüphanedir. Bu şu anlama gelir:
    Eski Yöntem (DOM Manipülasyonu): Biz, "Önce bir <ul> bul, sonra bir <li> yarat, içine 'Elma' yaz,
    sonra onu <ul>'nin içine ekle..." gibi adım adım komutlar veriyorduk.

    React Yöntemi: Biz React'e sadece "Elimde ['Elma', 'Armut', 'Muz'] adında bir liste var.
    Senin görevin, bu listeyi ekranda göstermek." deriz. Nasıl yapacağını React kendi halleder.
Bunu yapmamızı sağlayan en sihirli araç ise JavaScript'in .map() metodudur.
{
  veriDizisi.map((tekilEleman) => {
    return <p>{tekilEleman.adi}</p>
  })
}

Adım 1: App.jsx Dosyasını Güncelle
src/App.jsx dosyanı aç ve return bölümünü aşağıdaki son haliyle değiştir. 
Yeni eklenen <ul> ve .map() metoduna dikkat et.
        {products.map((product) => (
          // Her bir ürün için bir kart oluşturuyoruz
          <div key={product._id} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-slate-700 mb-2">{product.name}</h2>
            <p className="text-xl text-slate-500">{product.price} TL</p>
          </div>
        ))}

<div key={product._id} ...>:
    key Nedir? Bu, React için çok önemlidir. 
    React, bir liste değiştiğinde (eleman silindiğinde veya eklendiğinde) hangi elemanın hangisi olduğunu anlayabilmek için
    her birine benzersiz bir anahtar (key) verilmesini ister. Veritabanından gelen _id bunun için mükemmeldir.
    key'i her zaman .map() içindeki en dıştaki elemana veririz.










*/