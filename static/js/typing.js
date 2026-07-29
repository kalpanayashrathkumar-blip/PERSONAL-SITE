const words = [
    "Python Developer",
    "Flask Developer",
    "AI Enthusiast",
    "Machine Learning"
];

let wordIndex = 0;
let letterIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

// Stop if the element doesn't exist
if (typing) {

    function type() {

        currentWord = words[wordIndex];

        if (!isDeleting) {

            typing.textContent = currentWord.substring(0, letterIndex++);

            if (letterIndex > currentWord.length) {

                isDeleting = true;
                setTimeout(type, 1200);
                return;
            }

        } else {

            typing.textContent = currentWord.substring(0, --letterIndex);

            if (letterIndex === 0) {

                isDeleting = false;
                wordIndex++;

                if (wordIndex === words.length) {
                    wordIndex = 0;
                }
            }
        }

        setTimeout(type, isDeleting ? 60 : 120);
    }

    type();
}