const images = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const btnClose = document.querySelector('#close-btn')
const lightboxImage = document.querySelector('#lightbox-image');

images.forEach((img) => {
  img.addEventListener('click',() => {
  lightboxImage.src = img.src.replace('-thumbnail', '');
  lightbox.style.display = 'flex';
  })
})
btnClose.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});