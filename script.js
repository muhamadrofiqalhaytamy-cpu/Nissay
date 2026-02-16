const text = document.getElementById("text");
const btn = document.getElementById("btnArea");
const noBtn = document.getElementById("noBtn");

const jawabanInput = document.getElementById("jawaban");
const waktuInput = document.getElementById("waktu");
const form = document.getElementById("form");

const kalimat = [
    "Hai Nissay 🙈",
    "Aku mau ngomong jujur",
    "Sebenarnya aku suka kamu",
    "Kamu mau jadi pacarku?"
];

let i = 0;
let j = 0;

function ketik(){
    if(i < kalimat.length){
        if(j < kalimat[i].length){
            text.innerHTML += kalimat[i][j];
            j++;
            setTimeout(ketik,40);
        }else{
            text.innerHTML += "<br>";
            j=0;
            i++;
            setTimeout(ketik,700);
        }
    }else{
        btn.classList.remove("hidden");
    }
}

ketik();

function kirim(isi){
    jawabanInput.value = isi;
    waktuInput.value = new Date().toLocaleString();
    form.submit();
}

function yes(){
    text.innerHTML = "YEAY ❤️ Aku senang banget!";
    btn.style.display="none";
    kirim("Mau");
}

function kabur(){
    const x = Math.random()*200-100;
    const y = Math.random()*200-100;
    noBtn.style.transform=`translate(${x}px,${y}px)`;
}