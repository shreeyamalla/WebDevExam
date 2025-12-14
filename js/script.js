const btn = document.querySelector('.btn');
const secondText = document.querySelector('.secondTEXT');
const imageBox = document.querySelector('.image-box');

btn.addEventListener('click', () => {
    secondText.classList.toggle('no-overlap');
    imageBox.classList.toggle('no-overlap');
});