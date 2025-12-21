document.addEventListener('DOMContentLoaded', function () {
  const swatches = document.querySelectorAll('.swatch');

  swatches.forEach((swatch) => {
    // Inline style üzerinden RGB değerini alıyoruz
    const bgColor = swatch.style.getPropertyValue('--swatch--background');

    if (bgColor) {
      // rgb(128 128 128) formatındaki sayıları diziye al
      const rgbValues = bgColor.match(/\d+/g);

      if (rgbValues && rgbValues.length >= 3) {
        const r = parseInt(rgbValues[0]);
        const g = parseInt(rgbValues[1]);
        const b = parseInt(rgbValues[2]);

        // Parlaklık (Luminance) Formülü
        // Formül: $Brightness = (0.299 \times R) + (0.587 \times G) + (0.114 \times B)$
        const brightness = r * 0.299 + g * 0.587 + b * 0.114;

        // 200 eşik değeridir. Renk ne kadar beyaza yakınsa bu değer yükselir.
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
