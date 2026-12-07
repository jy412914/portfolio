AOS.init({
    duration:800,
    once:true
});

const menuBtn = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');
menuBtn.addEventListener('click', function(){
    menu.classList.toggle('active');
});

const menuLink = document.querySelectorAll('.menu a');
menuLink.forEach((link) => {
    link.addEventListener('click', function(){
        menu.classList.remove('active');
    });
});

const tabs = document.querySelectorAll('.tab');
const projects = document.querySelectorAll('.project-item');
tabs[0].addEventListener('click', function(){
    projects.forEach((project) => {
        project.classList.remove('hide');
    });
});
tabs[1].addEventListener('click', function(){
    projects[0].classList.remove('hide');
    projects[1].classList.remove('hide');
    projects[2].classList.add('hide');
    projects[3].classList.add('hide');
});
tabs[2].addEventListener('click', function(){
    projects[0].classList.add('hide');
    projects[1].classList.add('hide');
    projects[2].classList.remove('hide');
    projects[3].classList.remove('hide');
});
tabs.forEach((tab) => {
    tab.addEventListener('click', function(){
        tabs.forEach((t) => {
            t.classList.remove('active');
        });
        tab.classList.add('active');
    });
});