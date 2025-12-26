let goTop = document.getElementById('goTop');
let nav = document.querySelector('nav');
let navbar = document.getElementById('navbar');
let drop1 = document.getElementById('drop1');
let drop2 = document.getElementById('drop2');
let dropJ = document.getElementById('dropJ');
let dropJ2 = document.getElementById('dropJ2');
let micon = document.getElementById('micon');
let micon2 = document.getElementById('micon2');
let cards = document.querySelectorAll('.sec4card');


function openMenu() {
    navbar.classList.toggle('openMenu');
    drop1.classList.remove('dropOpen');
    drop1.classList.remove('drop2Open');
}

function openDrop() {
    drop1.classList.toggle('dropOpen');
    drop1.classList.remove('drop2Open');
    micon.classList.toggle('activeIcon');
}

function openDrop2() {
    drop1.classList.toggle('drop2Open');
    micon2.classList.toggle('activeIcon');
}

addEventListener('scroll', () => {
    if (window.scrollY > 50) {nav.classList.add('scrolled');} 
    else {nav.classList.remove('scrolled');}

    if (window.scrollY > 300) {goTop.classList.add('goTop')} 
    else {goTop.classList.remove('goTop')}


    const revealSec = document.querySelectorAll('.hideContent');
    revealSec.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;
        if (elementTop < triggerPoint) {element.classList.add('revealContent');}});
});

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        cards.forEach(c => c.classList.remove('sec4hover'));
        card.classList.add('sec4hover');
    });
});