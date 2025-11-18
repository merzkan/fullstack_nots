Bulut Platformlarını Anlama: PaaS (Platform as a Service) nedir, nasıl çalışır anlayacaksın.

Deployment (Dağıtım) Süreci: Bir Node.js uygulamasının canlı bir sunucuya nasıl yüklendiğini ve çalıştırıldığını öğreneceksin.

Environment Yönetimi: Geliştirme (localhost) ve üretim (canlı sunucu) ortamları arasındaki farkları, özellikle .env değişkenlerini canlı sunucuda nasıl yöneteceğini öğreneceksin.

Temel Sunucu Yönetimi: Uygulamanın loglarını (kayıtlarını) nasıl okuyacağını, hataları nasıl teşhis edeceğini ve uygulamayı nasıl yeniden başlatacağını öğreneceksin.
------------------------------------------------------------------------------------------------------------------------------------------
1. VPS (Virtual Private Server - Sanal Özel Sunucu)
Örnekler: DigitalOcean, Linode, Vultr, AWS EC2

Bu model, "Hizmet Olarak Altyapı" (IaaS - Infrastructure as a Service) kategorisine girer.

Nedir? Bir bulut sağlayıcı (DigitalOcean gibi), fiziksel bir sunucuyu sanallaştırma teknolojisiyle birden fazla bağımsız sanal sunucuya böler. Siz bu sanal sunuculardan birini kiralarsınız.

Size Ne Verilir?
    İşletim sistemi (genellikle Ubuntu, CentOS vb. seçersiniz) üzerinde tam root (yönetici) erişimi.
    Adanmış CPU, RAM ve depolama alanı.
    Bir IP adresi.

Sizin Sorumluluklarınız Nelerdir? Neredeyse her şey:
    Kurulum: Web sunucusunu (Nginx, Apache), veritabanını (MongoDB, PostgreSQL), programlama dilinin çalışma ortamını (Node.js, Python) siz kurarsınız.

    Güvenlik: Güvenlik duvarı (firewall) ayarlarını yapmak, işletim sistemi ve yazılım güncellemelerini takip etmek, SSH erişimini güvenli hale getirmek sizin görevinizdir.

    Dağıtım (Deployment): Kodunuzu sunucuya (genellikle Git veya SCP/FTP ile) aktarmak ve çalıştırmak için gerekli ayarları (örn: PM2, systemd) siz yaparsınız.

    Ölçeklendirme: Siteniz popülerleşirse, sunucuyu büyütmek (dikey ölçeklendirme) veya yeni sunucular eklemek (yatay ölçeklendirme) genellikle manuel bir işlemdir.

Avantajları:
    Tam Kontrol ve Esneklik: İstediğiniz herhangi bir yazılımı kurabilir, sunucuyu istediğiniz gibi yapılandırabilirsiniz.
    Maliyet: Genellikle aynı kaynaklar için PaaS'a göre daha ucuzdur (eğer kendi yönetiminizi yapabiliyorsanız).

Dezavantajları:
    Yönetim Yükü: Çok fazla sistem yönetimi (DevOps) bilgisi gerektirir.
    Zaman Alıcı: Kurulum ve bakım ciddi zaman alır.
    Güvenlik Riski: Yanlış bir yapılandırma, sunucunuzu saldırılara açık hale getirebilir.
-----------------------------------------------------------------------------------------------------------------------------------------
2. PaaS (Platform as a Service - Hizmet Olarak Platform)
Örnekler: Render, Heroku, Vercel, Netlify, Google App Engine
Nedir? PaaS, size doğrudan uygulamanızı çalıştırmak için hazır bir ortam sunar. Alttaki altyapıyı (sunucular, işletim sistemleri, ağ) tamamen platform yönetir.

Size Ne Verilir?
    Kodunuzu yükleyebileceğiniz bir arayüz (genellikle git push komutuyla veya GitHub hesabınızı bağlayarak).
    Veritabanı, önbellek (Redis) gibi eklenti hizmetlerini kolayca ekleme imkanı.
    Otomatik dağıtım (CI/CD) ve ölçeklendirme araçları.

Sizin Sorumluluklarınız Nelerdir?
    Sadece uygulamanızın kodu.
    Platformun istediği basit yapılandırma dosyaları (örn: render.yaml veya Heroku'nun Procfile dosyası).

Platform Sizin İçin Neleri Yapar?
    İşletim sistemi güncellemelerini ve güvenlik yamalarını yapar.
    Gelen trafiğe göre uygulamanızı otomatik olarak ölçeklendirir (eğer ayarlarsanız).
    Kodunuzu yüklediğiniz anda (push) otomatik olarak derler (build) ve yayına alır.
    SSL sertifikalarını (HTTPS) otomatik olarak yönetir.

Avantajları:
    Hız ve Kolaylık: Dakikalar içinde bir uygulamayı yayına alabilirsiniz.
    Düşük Yönetim: Sunucu bakımı, güvenlik, güncelleme gibi dertleriniz olmaz.
    Odaklanma: Sadece kod yazmaya ve uygulamanızı geliştirmeye odaklanırsınız.
    Kolay Ölçeklendirme: Genellikle bir kaydırma çubuğuyla veya tek bir komutla uygulamanızın gücünü artırabilirsiniz.

Dezavantajları:
    Kısıtlı Kontrol: Platformun izin verdiği teknolojilerle ve yapılandırmalarla sınırlısınızdır. VPS'teki gibi sunucunun çekirdeğine inemezsiniz.
    Maliyet: Kullanım kolaylığı ve yönetim hizmetleri için bir bedel ödersiniz. Ölçek büyüdükçe VPS'e göre pahalı hale gelebilir.
    "Satıcıya Bağımlılık" (Vendor Lock-in): Bir PaaS'a alıştığınızda, başka bir platforma veya VPS'e geçmek zor olabilir.

------------------------------------------------------------------------------------------------------------------------------------------
VPS (DigitalOcean): Size boş bir sanal bilgisayar (sunucu) verir. İşletim sisteminden güvenliğe, her şeyi siz kurar ve yönetirsiniz. Tam kontrol sağlar.

PaaS (Render, Heroku): Size uygulamanızı çalıştırmak için hazır bir platform sunar. Sunucuyla, işletim sistemiyle siz uğraşmazsınız, sadece kodunuzu yüklersiniz. Kullanım kolaylığı sağlar.
------------------------------------------------------------------------------------------------------------------------------------------
1.Temel Linux Komutları: Bir sunucuya bağlanıp temel dosya/klasör işlemleri yapabileceksin.
2.Sunucu Güvenliği: Sunucunu temel saldırılara karşı nasıl koruyacağını (ufw, root olmayan kullanıcı) öğreneceksin.
3.Yazılım Kurulumu: Node.js, npm, Git gibi temel geliştirme araçlarını bir Linux sunucusuna nasıl kuracağını bileceksin.
4.Uygulama Yönetimi: Node.js uygulamanı sunucuya nasıl taşıyacağını ve PM2 gibi araçlarla sürekli çalışır halde nasıl tutacağını öğreneceksin.
5.Web Sunucusu Temelleri (Reverse Proxy): Nginx gibi bir web sunucusunu kullanarak, gelen istekleri Node.js uygulamana nasıl yönlendireceğini ve neden bunun önemli olduğunu anlayacaksın.