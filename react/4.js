/*
Ders 4: Veri Silme (Olay Yönetimi ve DELETE İstekleri)
----------------------------------------------------------------------------------------------
Bugünkü amacımız, ekranda listelediğimiz her bir ürün kartının yanına bir "Sil" butonu eklemek. 
Bu butona tıklandığında, ilgili ürünün _id'sini alıp backend API'mizin DELETE rotasına bir istek göndereceğiz 
ve o ürünü hem veritabanından hem de ekrandan(sayfa yenilenmeden) kaldıracağız.


1. Olayı Yakalamak (onClick)
Tıpkı formlardaki onChange gibi, butonlara tıklandığında bir iş yapmak için onClick olay dinleyicisini kullanırız.

2. Doğru Elemanı Nasıl Bilebiliriz? Fonksiyona Parametre Gönderme
Bir listedeki "Sil" butonuna tıklandığında, hangi ürünün silineceğini bilmemiz gerekir. 
Bunu yapmanın en yaygın yolu, .map() metodunun içinde, onClick olayına bağlı fonksiyona o anki ürünün benzersiz _id'sini parametre olarak göndermektir.
{products.map((product) => (
  <div key={product._id}>
    <button onClick={() => handleDelete(product._id)}>Sil</button> 
  </div>
))}

() => handleDelete(product._id): Bu sihirli ok fonksiyonu, handleDelete fonksiyonunun hemen çalışmasını engeller. 
Sadece butona tıklandığında, o anki product._id'yi alarak handleDelete'i çalıştırır.

3. Backend'e İstek Gönderme (axios.delete)
axios, DELETE istekleri için de özel bir metoda sahiptir: axios.delete(). 
URL'in sonuna silinecek ürünün _id'sini ekleyerek isteği göndeririz.

4. Frontend'i Güncelleme (.filter() ile)
Bir ürünü backend'de başarıyla sildikten sonra, onu ekrandaki listeden de kaldırmamız gerekir. 
Bunun en "React-vari" ve en doğru yolu, .filter() metodunu kullanmaktır.
    Mantık: Mevcut products dizisini alırız. Silinen ürün hariç, diğer tüm ürünleri içeren yeni bir dizi oluştururuz 
    ve setProducts ile state'i bu yeni diziyle güncelleriz.

    setProducts(products.filter(product => product._id !== silinenUrununId));
    Bu ne yapar? products dizisindeki her bir product'a bakar. 
    Eğer product._id'si, az önce sildiğimiz silinenUrununId'sine eşit değilse, onu yeni diziye dahil eder. 
    Sonuç olarak, silinen ürün dışındaki tüm ürünleri içeren yeni bir liste elde ederiz.
    React state değiştiği için listeyi otomatik olarak günceller.
    
--------------------------------------------------------------------------------------------------------------------------------

Adım 1: App.jsx Dosyasını Güncelle
src/App.jsx dosyanı aç ve aşağıdaki son haliyle değiştir. 
Yeni eklenen handleDelete fonksiyonuna ve .map() içindeki "Sil" butonuna dikkat et.

Adım 2: Kodu İncele ve Test Et
    1. handleDelete Fonksiyonu: Nasıl çalıştığını adım adım incele: onay isteme, axios.delete, .filter ile state güncelleme.
    2. .map() İçindeki Buton: onClick={() => handleDelete(product._id)} yapısının, doğru ID'yi fonksiyona nasıl ilettiğini anla.
    3. Kart Stilleri: Karta flex flex-col ekleyip, yazıların olduğu kısmı flex-grow ile sararak ve butona self-end vererek,
     "Sil" butonunun kartın sağ alt köşesinde durmasını sağladık. Bu, Flexbox'ı nasıl yaratıcı kullanabileceğinin güzel bir örneğidir.



*/