const hamburger = document.querySelector('.mobile-nav-icon');
const navigation = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navigation.classList.toggle('active');
});