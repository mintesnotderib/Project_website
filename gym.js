// INTERSECTION OBSERVER for animations
const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
});

sections.forEach(sec => observer.observe(sec));

// VIDEO PLAYER
function loadVideo(videoName) {
    const player = document.getElementById("videoPlayer");
    player.src = "videos/" + videoName;
    player.play();
}

// LOGIN POPUP
let loginBtn = document.getElementById("loginBtn");
let popup = document.getElementById("popup");
let closePopup = document.querySelector(".closePopup");

loginBtn.onclick = () => popup.style.display = "flex";
closePopup.onclick = () => popup.style.display = "none";

window.onclick = (e) => {
    if (e.target === popup) popup.style.display = "none";
};
