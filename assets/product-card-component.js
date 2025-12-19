class ProductCard extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('mouseenter', () => this.handleHover());
  }

  handleHover() {
    console.log('The product card has been entered!');
  }

  connectedCallback() {
    console.log('Product card loaded: ', this.dataset.productId);
  }
}

if (!customElements.get('product-card')) {
  customElements.define('product-card', ProductCard);
}
