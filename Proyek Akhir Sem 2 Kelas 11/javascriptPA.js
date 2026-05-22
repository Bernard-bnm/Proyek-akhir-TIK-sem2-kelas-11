console.log("Website berhasil dijalankan!");

console.log("Website berhasil dijalankan!");

function showMessage() {
    alert("Halo! Terima kasih sudah melihat website saya!");
}

const text = "Website Report Siswa Kelas 11";

const typingText = document.getElementById("typing-text");

let index = 0;

function typeEffect() {

    if (index < text.length) {

        typingText.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);

    }

}

typeEffect();


const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {

    if (document.documentElement.scrollTop > 200) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

};

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});