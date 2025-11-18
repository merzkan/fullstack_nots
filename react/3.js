/*
Ders 3: Veri Ekleme (Formlar, State ve POST İstekleri) 
---------------------------------------------------------------------------------------
Bugünkü amacımız, "Ürün Yönetim Paneli" başlığımızın altına, kullanıcıların yeni bir ürün adı ve fiyatı girebileceği bir form eklemek. 
"Ekle" butonuna basıldığında, bu bilgileri backend'imize göndererek veritabanına yeni bir ürün kaydı yapacağız 
ve en önemlisi, sayfa yenilenmeden yeni eklenen ürünün listede anında görünmesini sağlayacağız.


1. React'te Formlar Nasıl Çalışır? ("Kontrollü Bileşenler")
HTML'deki formların aksine,React'te form elemanlarının(input, textarea)değerlerini genellikle React'in kendi "hafızası"(state)ile kontrol ederiz. 
Buna "Kontrollü Bileşen (Controlled Component)" denir.
Mantık:
    1.Her bir input alanı için bir useState oluştururuz (const [name, setName] = useState('')).
    2.input'un value özelliğini bu state'e bağlarız (value={name}).
    3.Kullanıcı input'a her harf yazdığında (onChange olayı), state'i güncelleyen fonksiyonu (setName(e.target.value)) çağırırız.
Bu sayede, formdaki verinin tek kaynağı her zaman React'in state'i olur ve bu da bize tam kontrol sağlar.

2. Form Gönderme (onSubmit)
Formun gönderilme eylemini yakalamak için <form> etiketine onSubmit olayı ekleriz. 
Bu olay tetiklendiğinde çalışacak fonksiyonun içinde şunları yaparız:
    1.event.preventDefault(): Sayfanın yeniden yüklenmesini engelleriz.
    2.State'lerde tuttuğumuz verilerle (name, price) bir nesne oluştururuz.
    3.axios.post() kullanarak bu nesneyi backend API'mizin ilgili rotasına (/api/products) göndeririz.

3. Listeyi Güncelleme (En Sihirli Kısım!)
Yeni ürünü backend'e başarıyla ekledikten sonra, ekrandaki listemizin de güncellenmesi gerekir. Bunu yapmanın en kolay yolu şudur:

Backend'den başarılı cevabı (response.data, yani yeni eklenen ürünü) aldığımızda,
bu yeni ürünü products state'imizin sonuna ekleriz. setProducts([...products, response.data]);

React, products state'inin değiştiğini fark ettiği an, listeyi otomatik olarak yeniden çizer 
ve yeni ürün ekranda belirir! Sayfayı yenilememize gerek kalmaz.

---------------------------------------------------------------------------------------------------------------------------------------------

dım 1: App.jsx Dosyasını Güncelle

src/App.jsx dosyanı aç ve aşağıdaki son haliyle değiştir. 
Yeni eklenen form, yeni state'ler (newName, newPrice), handleSubmit fonksiyonu ve .map() kısmındaki değişikliklere dikkat et.

Anında Güncelleme: En sihirli kısım setProducts([...products, response.data]) satırıdır.
Bu, React'e "eski ürün listesini al(...products), sonuna yeni eklenen ürünü(response.data)koy ve listeyi bu yeni haliyle güncelle" der.
React bu değişikliği gördüğü an listeyi yeniden çizer.

onChange={(e) => setNewName(e.target.value)}
1.input'un onChange olayı tetiklenir.
2.onChange'e bağlı olan (e) => setNewName(e.target.value) fonksiyonu çalışır.
3.Fonksiyon, olay nesnesi e'yi alır.
4.e.target ile yazı yazılan input elemanına ulaşır.
5.e.target.value ile o input'un içindeki güncel metni (örneğin "Lapt") alır.
6.setNewName("Lapt") fonksiyonunu çağırarak, React'in hafızasındaki newName state'ini kullanıcının yazdığı bu son metinle günceller.




*/