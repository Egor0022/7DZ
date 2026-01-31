const button = document.getElementById('loadImagesBtn');
const images = document.querySelectorAll('img[data-src]'); 

button.addEventListener('click', () => {
  images.forEach(img => {
    img.src = img.dataset.src; 
    img.onload = () => img.classList.add('loaded'); 
  });
});
