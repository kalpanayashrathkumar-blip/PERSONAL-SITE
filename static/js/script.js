const progress = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = (window.pageYOffset / total) * 100;

    if (progress) {
        progress.style.width = progressWidth + "%";
    }

});

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }

    });

    topBtn.onclick = () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

}

window.onload = () => {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.style.display = "none";
    }

};