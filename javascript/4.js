/*
Ders 4: Asenkron Programlama (async/await)
-------------------------------------------------
Asenkron Nedir? Uzun süren işlemleri (veri çekme gibi) programı "dondurmadan" yapmaktır.

1.fetch(url): Bu, JavaScript'in internetteki bir adrese (API'ye) istek göndermek için kullandığı modern, dahili fonksiyonudur. 
Garsonu çağırmak gibidir. fetch'i çağırdığın an, sana anında bir Promise (sipariş fişi) verir.

2.async function: Bir fonksiyonun başına async yazdığında, JavaScript'e dersin ki: "Bu fonksiyonun içinde zaman alacak, beklememiz gereken işler olabilir."

3.await: Bu kelime sadece async fonksiyonların içinde kullanılabilir. 
Anlamı şudur: "Bu satırdaki işin (örneğin fetch'in cevabının gelmesinin) bitmesini bekle.
Ama beklerken programı dondurma, sadece bu fonksiyonun içinde bekle."

// 1. Fonksiyonu 'async' olarak işaretle
async function veriCek() {
  try { // Hata yakalamak için try-catch bloğu kullanmak en iyisidir
    // 2. 'fetch' ile isteği gönder ve cevabın gelmesini 'await' ile bekle
    const response = await fetch('https://api.ornek.com/veriler');
    
    // 3. Gelen cevabı okunabilir JSON formatına çevir ve bu işlemin de bitmesini 'await' ile bekle
    const veriler = await response.json();

    // 4. Artık verileri kullanabilirsin!
    console.log(veriler);
  } catch (error) {
    console.error("Bir hata oluştu:", error);
  }
}


*/

const getTodo = async() => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        const veriler = await response.json();
        console.log(veriler);
    } catch (error) {
        console.log(error)
    }
}

const getUsers = async() => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();
        const userNames = users.map((user) => user.name);
        console.log(userNames);
    } catch (error) {
        console.log(error)
    }
}

getTodo()
getUsers()