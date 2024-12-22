export function renderCheckoutHeader(){
   document.querySelector('.js-return-to-home-link')
      .innerHTML = `${updateCartQuantity()} items`;
}