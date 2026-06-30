const images = [
    "img1.avif",
    "img2.avif",
    "img3.avif",
    "img4.avif",
    "img5.avif"
];

const img1 = document.querySelector(".img1");

let index = 0;

setInterval(() => {
    index++;

    if (index === images.length) {
        index = 0;
    }

    img1.src = images[index];
}, 2000);