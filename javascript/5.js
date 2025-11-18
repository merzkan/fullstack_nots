/*
Ders 5: DOM Manipülasyonu
---------------------------------------------------------------------------
DOM Nedir? (Document Object Model)

Tarayıcı bir HTML dosyasını okuduğunda, o dosyayı bellekte bir JavaScript nesnesine dönüştürür. 
Bu nesne, HTML sayfasının canlı bir haritası veya bir aile ağacı gibidir. İşte bu haritaya DOM diyoruz.

1.Eleman Seçme: document.querySelector()
const baslik = document.querySelector('h1'); // h1 etiketini seçer
const heroButton = document.querySelector('.hero-button'); // .hero-button class'ını seçer
const form = document.querySelector('#iletisim-formu'); // #iletisim-formu id'sini seçer
----------------------------------------------------------------------------------------------------------------------------------

2.Elemanları Değiştirme
Metni Değiştirme: 
element.textContent = "Yeni Metin";

Stil Değiştirme (Class ile - En İyi Yöntem!): 
element.classList.add('yeni-class'); veya element.classList.remove('eski-class'); veya element.classList.toggle('aktif');

Stil Değiştirme (Doğrudan): 
element.style.color = 'red'; (Genellikle class'ları değiştirmek daha iyidir).
----------------------------------------------------------------------------------------------------------------------------------
3.Yeni Eleman Yaratma ve Ekleme
// 1. Yeni bir paragraf elemanı yarat
const yeniParagraf = document.createElement('p');
// 2. İçine metin ekle
yeniParagraf.textContent = "Bu JavaScript ile eklendi!";
// 3. Onu body'nin sonuna ekle
document.body.appendChild(yeniParagraf);
----------------------------------------------------------------------------------------------------------------------------------
4.Olayları Dinleme: addEventListener()
const buton = document.querySelector('.my-button');

// Bu butona 'click' (tıklama) olayı olduğunda, şu fonksiyonu çalıştır:
buton.addEventListener('click', () => {
  console.log("Butona tıklandı!");
});
----------------------------------------------------------------------------------------------------------------------------------




*/