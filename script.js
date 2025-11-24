document.addEventListener('DOMContentLoaded', function(){
const nav = document.getElementById('mainNav');
const btn = document.getElementById('navToggle');

btn.addEventListener('click', function(){
    if(nav.style.display === 'block'){
    nav.style.display = '';
    } else {
    nav.style.display = 'block';
    }
});

const anchors = nav.querySelectorAll('a');
anchors.forEach(a => {
    a.addEventListener('click', () => {
    if(window.innerWidth <= 700) nav.style.display = '';
    });
});
});

function revealOnScroll() {
const reveals = document.querySelectorAll(".reveal");

for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

if (elementTop < windowHeight - elementVisible) {
    reveals[i].classList.add("active");
    } 
}
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);