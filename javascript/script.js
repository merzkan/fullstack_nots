const form = document.querySelector("#todo-form")
const input  = document.querySelector("#todo-input")
const list   = document.querySelector("#todo-list")


form.addEventListener("submit", (event) => {
    event.preventDefault();
    const gorevMetni = input.value;
    if (gorevMetni === '') {
        alert("Lütfen bir görev girin!"); 
        return;
    }

    const yeniGorev = document.createElement('li');
    yeniGorev.textContent = gorevMetni;
    yeniGorev.className = "bg-slate-200 p-3 rounded-md mb-2 flex justify-between items-center";

    const silButonu = document.createElement("button");
    silButonu.textContent="Sil";
    silButonu.className = "bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 transition-colors";
    
    silButonu.addEventListener('click', () => {
        list.removeChild(yeniGorev); 
    });
    
    yeniGorev.appendChild(silButonu);
    list.appendChild(yeniGorev);
    input.value = "";
})

