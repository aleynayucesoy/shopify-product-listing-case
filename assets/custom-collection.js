document.addEventListener('DOMContentLoaded', function () {
  const productContainers = document.querySelectorAll('[data-product-card-image-container]');

  productContainers.forEach((container) => {
    const images = container.querySelectorAll('.product-card__image');
    const imageSections = container.querySelectorAll('.image-section');
    const indicatorBar = container.querySelector('.image-indicator-bar');

    if (images.length <= 1) return;

    const sectionCount = images.length;
    const sectionWidth = 100 / sectionCount;

    imageSections.forEach((section, index) => {
      section.style.width = `${sectionWidth}%`;
      section.style.left = `${index * sectionWidth}%`;
    });

    if (indicatorBar) {
      indicatorBar.style.width = `${sectionWidth}%`;
    }

    imageSections.forEach((section) => {
      section.addEventListener('mouseenter', function () {
        const index = parseInt(this.getAttribute('data-index'));

        images.forEach((img, imgIndex) => {
          img.classList.toggle('active', imgIndex === index);
        });

        if (indicatorBar) {
          indicatorBar.style.left = `${index * sectionWidth}%`;
        }
      });
    });

    container.addEventListener('mouseleave', function () {
      images.forEach((img, index) => {
        img.classList.toggle('active', index === 0);
      });

      if (indicatorBar) {
        indicatorBar.style.left = '0%';
      }
    });
  });
});
