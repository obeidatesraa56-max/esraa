// رسالة ترحيب عند فتح الموقع
window.onload = function () {
    alert("مرحباً بك في موقع Loving Home Hotel for Dogs 🐶");
};

// تنبيه عند الضغط على زر الحجز
let bookingLink = document.querySelector('a[href="booking.html"]');

bookingLink.addEventListener("click", function () {
    alert("سيتم تحويلك إلى صفحة الحجز الآن");
});

// تكبير الصور عند الضغط عليها
let images = document.querySelectorAll("img");

images.forEach(function(img) {
    img.addEventListener("click", function () {
        if (img.style.transform === "scale(1.5)") {
            img.style.transform = "scale(1)";
        } else {
            img.style.transform = "scale(1.5)";
        }

let images = [
"45150483b8593a656e4f38c7376a674a.jpg",
"bfc6d59f00a097a72a8629be07f4c8c7.jpg",
"6dc1dc25cb841aaf4eec33e5ca4a5ebd.jpg",
"06f7f212de9c41fe4f814e95d003a470.jpg",
"f31aabdc57ebd7def26829473d9c0aa3.jpg"
];

let index = 0;

let sliderImage = document.getElementById("slider-image");

function changeImage(){
index++;

if(index >= images.length){
index = 0;
}

sliderImage.src = images[index];
}

setInterval(changeImage, 2000);
    });
});
