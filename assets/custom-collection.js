document.addEventListener('DOMContentLoaded', function () {
  const swatches = document.querySelectorAll('.swatch');

  swatches.forEach((swatch) => {
    const bgColor = swatch.style.getPropertyValue('--swatch--background');

    if (bgColor) {
      const rgbValues = bgColor.match(/\d+/g);

      if (rgbValues && rgbValues.length >= 3) {
        const r = parseInt(rgbValues[0]);
        const g = parseInt(rgbValues[1]);
        const b = parseInt(rgbValues[2]);

        const brightness = r * 0.299 + g * 0.587 + b * 0.114;

        if (brightness > 200) {
          const wrapper = swatch.closest('.swatch-input-wrapper');
          if (wrapper) {
            wrapper.classList.add('is-light');
          }
        }
      }
    }
  });
});
