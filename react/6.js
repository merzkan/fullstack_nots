/* 
Ders 6: Veri Güncelleme (Editing State, Modals ve PUT İstekleri)
-------------------------------------------------------------------------------------------------------------
Bugünkü amacımız, her ürün kartına bir "Düzenle" butonu eklemek. 
Bu butona tıklandığında, kullanıcının o ürünün adını ve fiyatını değiştirebileceği bir form (belki bir modal pencerede) açılacak. 
"Kaydet" butonuna basıldığında, bu güncel bilgiler backend API'mize gönderilecek ve hem veritabanı 
hem de ekrandaki liste(sayfa yenilenmeden) güncellenecek.


1. Düzenleme Durumunu Yönetmek (Editing State)
Bir ürünü düzenlemek için genellikle iki yeni "hafıza"ya (state) ihtiyacımız olur:
    Hangi Ürün Düzenleniyor? (editingProduct): "Düzenle" butonuna tıklandığında,
    o ürünün bilgilerini geçici olarak saklayacağımız bir state. Form bu state'deki bilgilerle doldurulur.

    Düzenleme Formu Görünür mü? (isEditing veya isModalOpen):
    Düzenleme formunun (veya modal pencerenin) ekranda görünüp görünmeyeceğini kontrol eden bir boolean (true/false) state.
    
2. Modal Pencere (Opsiyonel ama Şık)
Düzenleme işlemini genellikle ana sayfanın üzerinde açılan küçük bir pencerede (modal) yapmak, kullanıcı deneyimi açısından daha iyidir.
Basit bir modal'ı Tailwind ile oluşturabiliriz veya hazır bir kütüphane kullanabiliriz.
Şimdilik işleri basit tutmak için, düzenleme formunu ana formun yerine göstermeyi de düşünebiliriz.

3. PUT İsteği Gönderme (axios.put)
Tıpkı POST ve DELETE gibi, axios'un PUT istekleri için de özel bir metodu vardır: axios.put(). 
URL'in sonuna güncellenecek ürünün _id'sini ve isteğin gövdesine (body) yeni verileri ekleyerek isteği göndeririz.

4. Listeyi Güncelleme (.map() ile Tekrar)
Bir ürünü backend'de başarıyla güncelledikten sonra, ekrandaki listeyi de güncellememiz gerekir.
Bunun en "React-vari" yolu, yine .map() kullanmaktır:
    Mevcut products dizisini alırız.
    .map() ile her bir ürünü gezeriz.
    Eğer o anki ürünün _id'si, az önce güncellediğimiz ürünün _id'si ile aynıysa, onun yerine backend'den gelen güncellenmiş ürünü koyarız.
    Eğer ID'ler farklıysa, ürüne dokunmadan olduğu gibi bırakırız.
    Bu işlem sonucunda, sadece ilgili ürünün güncellendiği yepyeni bir dizi elde ederiz ve setProducts ile state'i güncelleriz.
    setProducts(products.map(p => p._id === updatedProduct._id ? updatedProduct : p));

------------------------------------------------------------------------------------------------------------------------------------------

Adım 1: Yeni State'leri App.jsx'e Ekle
App.jsx dosyanı aç ve mevcut state'lerin altına, düzenleme işlemini yönetecek şu iki yeni state'i ekle:

Adım 2: "Düzenle" Butonunu ProductCard.jsx'e Ekle

Şimdi her kartın içine bir "Düzenle" butonu ekleyelim.
Bu butona tıklandığında, App.jsx'teki bir fonksiyonu çağıracak ve düzenleme modunu başlatacak.
    App.jsx'e Yeni Fonksiyon Ekle: handleDelete'in altına, düzenleme modunu başlatan şu fonksiyonu ekle:

ProductCard.jsx'i Güncelle:
    Fonksiyona handleEditClick prop'unu da ekle.
    "Sil" butonunun yanına (veya üstüne) yeni bir "Düzenle" butonu ekle. 
    Bu butona tıklandığında (onClick), handleEditClick fonksiyonunu o anki product ile çağırsın.

ProductList.jsx'i Güncelle: App.jsx'ten gelen handleEditClick prop'unu ProductCard'a ilet.

------------------------------------------------------------------------------------------------------------------------------------

Sıradaki Adım: Güncelleme Mantığını handleSubmit'e Ekleme
Adım 1: handleSubmit Fonksiyonunu Güncelle
App.jsx dosyanı aç ve handleSubmit fonksiyonunun içini aşağıdaki gibi değiştir.
 Yeni eklenen if (isEditing) bloğuna ve else kısmına dikkat et. 
 Bu, fonksiyonu "Eğer düzenleme modundaysam ŞUNU yap, değilsem BUNU yap" diye akıllandırır.

Adım 2: Form Butonunu ve Başlığını Dinamik Hale Getir
1.Formumuz artık iki farklı iş yapıyor. Kullanıcıya hangi modda olduğunu göstermek önemlidir.
    Form Başlığını Ekle/Güncelle: AddProductForm.jsx bileşenine git. 
    Eğer içinde bir <h2> başlığı yoksa ekle, varsa içeriğini isEditing prop'una göre dinamik yap.
    AddProductForm.jsx'in en üstüne { isEditing } prop'unu ekle.
    Formun en başına (<form> etiketinden hemen sonra) şu başlığı ekle:
    <h2 className="text-2xl font-bold text-slate-800 mb-4 text-center">
        {isEditing ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}
    </h2>

2.Submit Butonunu Değiştir: AddProductForm.jsx içindeki <button type="submit"> etiketinin içeriğini 
ve rengini isEditing'e göre dinamik yap.

3.App.jsx'te Prop'u Gönder: AddProductForm'u çağırırken isEditing={isEditing} prop'unu da gönderdiğinden emin ol.

--------------------------------------------------------------------------------------------------------------------------------------

Adım 3 (Önemli): Düzenlemeyi İptal Etme Butonu
1.2Kullanıcının düzenlemeden vazgeçebilmesi için "İptal" butonunu ekleyelim.
    App.jsx'e İptal Fonksiyonunu Ekle: handleEditClick'in altına bu fonksiyonu ekle:

2.AddProductForm.jsx'i Güncelle:
    Bileşene handleCancelEdit prop'unu da ekle.
    Formun içine, ana butonun yanına, sadece isEditing true ise görünecek olan "İptal" butonunu ekle. 

3.App.jsx'te Prop'u Gönder: AddProductForm'u çağırırken handleCancelEdit={handleCancelEdit} prop'unu da gönder.

*/ 