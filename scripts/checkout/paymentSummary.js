 import {updateCartQuantity, cart} from '../../data/cart.js';
 import {getProduct} from '../../data/products.js';
 import {getDeliveryOption } from '../../data/deliveryOptions.js';
 import formatCurrency from '../utils/money.js';
 import {addOrder} from '../../data/orders.js';



//the main func
export function renderpaymentSummary() {
  let productPriceCents = 0;
  let shipingPriceCents = 0;

  cart.forEach((cartItem)=>{

    const productId = cartItem.productId;
    const matchingProduct = getProduct(productId);productPriceCents += matchingProduct.priceCents * cartItem.quantity;
    

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    shipingPriceCents += deliveryOption.priceCent;
    
  });
  
  const totalBeforTaxCents = productPriceCents + shipingPriceCents;

  const taxCents = totalBeforTaxCents * 0.1;

  const total = totalBeforTaxCents + taxCents;
  let paymentSummaryHTML = '';
  
  paymentSummaryHTML = `
 
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${updateCartQuantity()}):</div>
      <div class="payment-summary-money">${formatCurrency(productPriceCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">${formatCurrency(shipingPriceCents)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">${formatCurrency(totalBeforTaxCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">${formatCurrency(taxCents)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">${formatCurrency(total)}</div>
    </div>

    <button class="place-order-button button-primary js-place-order-button">
      Place your order
    </button>
  
  `
 document.querySelector('.js-payment-summary')
  .innerHTML = paymentSummaryHTML;
  //return console.log(paymentSummaryHTML);

  document.querySelector('.js-place-order-button').addEventListener('click',async()=>{
    try{
      const response = await fetch('https://supersimplebackend.dev/orders',{
        method: 'post',
        headers:{
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          cart:cart
        })
      });
      //we use post to send the cart to the server 
      const order = await response.json();
      console.log(order);
      addOrder(order);

    }catch(error){
      console.log('unexpected error, try again later.')
    }
    
    window.location.href = 'orders.html';
  });
};