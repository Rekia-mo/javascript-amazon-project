//save data
import {addToCart, cart, remouveFromCart, updateCartQuantity, updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import {products,getProduct} from '../../data/products.js';
import formatCurrency from '../utils/money.js'; 
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import {deliveryOptions , getDeliveryOption} from '../../data/deliveryOptions.js';
import {renderpaymentSummary} from './paymentSummary.js';
import {renderCheckoutHeader} from './checkoutHeader.js';
hello();

export function renderOrderSummary(){
  //generat HTML

    let cartSummaryHTML = '';
    console.log(cart)
    cart.forEach((cartItem)=>{
      const productId = cartItem.productId;

    const matchingProduct = getProduct(productId);
    
    const deliveryOptionId = cartItem.deliveryOptionId;//the damned "s"


    //the date in the top
    
    //looking for the option selected in the deliveryoptin DS
    const deliveryOption = getDeliveryOption(deliveryOptionId);
    
    //calculate the date
    const today = dayjs();
    const deliveryDate = today.add(
      deliveryOption.deliveryDays,'days'
    );
      const dateString = deliveryDate.format(
        'dddd, MMMM D'
      );


      cartSummaryHTML += `
        <div class="cart-item-container js-cart-item-container-${matchingProduct.id} ">
          <div class="delivery-date">
            Delivery date: "${dateString}"
          </div>

          <div class="cart-item-details-grid">
            <img class="product-image"
              src="${matchingProduct.image}">

            <div class="cart-item-details">
              <div class="product-name">
                "${matchingProduct.name}"
              </div>
              <div class="product-price">
                "$${formatCurrency(matchingProduct.priceCents)}"
              </div>
              <div class="product-quantity">
                <span>
                  Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}">"${cartItem.quantity}"</span>
                </span>

                <span class="update-quantity-link link-primary js-update-quantity-link"
                data-product-id="${matchingProduct.id}">
                Update</span>

                  <input class="quantity-input js-quantity-input-${matchingProduct.id}"
                        value="${cartItem.quantity}" min="1" max="10"  >

                  <span class="link-primary save-quantity-link js-save-quantity-link"
                  data-product-id="${matchingProduct.id}">
                  save</span>
              
                <span class="delete-quantity-link  link-primary js-delete-link"
                data-product-id="${matchingProduct.id}">
                  Delete
                </span>
              </div>
            </div>
            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionsHTML(matchingProduct,cartItem)}
            </div>
          </div>
        </div>

      `;
      console.log('');
    });
    document.querySelector('.js-order-summary')
        .innerHTML = cartSummaryHTML;
  
  console.log(cartSummaryHTML);

  function deliveryOptionsHTML(matchingProduct,cartItem){
    let html = '';
    
    deliveryOptions.forEach((deliveryOption)=>{
    //calc the date
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,'days'
      );
      const dateString = deliveryDate.format(
        'dddd, MMMM, D'
      );

      const pricestring = deliveryOption.priceCent === 0
        ? 'FREE'
        : `${formatCurrency(deliveryOption.priceCent)}`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

    html +=` 
      <div class="delivery-option js-delivery-option"
      data-product-id="${matchingProduct.id}"
      data-delivery-option-id="${deliveryOption.id}">
        <input type="radio"
        ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            $${pricestring} - Shipping
          </div>
        </div>
      </div>
      `
    });
   
    return html;
  };
  
  document.querySelectorAll('.js-delivery-option')
    .forEach ((element)=>{
      element.addEventListener('click',()=>{
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption (productId,deliveryOptionId);
        renderOrderSummary();
        renderpaymentSummary();
      });
    });
      
  //the delete link
  document.querySelectorAll('.js-delete-link')
    .forEach((link)=>{
      link.addEventListener('click',()=>{
        const productId = link.dataset.productId;
        remouveFromCart(productId);

       /* //removing the html
        const container = document.querySelector(
          `.js-cart-item-container-${productId}`);
        container.remove();*/
        renderOrderSummary();
        
        renderpaymentSummary();

        renderCheckoutHeader();

       
      });
    });

    //the update link
    document.querySelectorAll('.js-update-quantity-link')
      .forEach((link)=>{
        link.addEventListener('click',()=>{
          let productId = link.dataset.productId;

          const container = document.querySelector(`.js-cart-item-container-${productId}`);

          container.classList.add('is-editing-quantity');
          renderpaymentSummary();
        });
      });

    //the save link
    document.querySelectorAll('.js-save-quantity-link')
      .forEach((link)=>{
        link.addEventListener('click',()=>{
          const productId = link.dataset.productId; 
    
        //select the container
          const container = document.querySelector(`.js-cart-item-container-${productId}`);

          //change the html from update to []save
          container.classList.remove('is-editing-quantity');

        //having the input val
          const quantityInput = document.querySelector(`.js-quantity-input-${productId}`);

          const newQuantity = Number(quantityInput.value);

          if(newQuantity < 0 || newQuantity >= 1000){
            alert('Quantity must be at least 0 and less than 1000')
            return
          }

          //look for the maching item to ++ the quantity
          updateQuantity(productId,newQuantity);

          //update the HTML
          //in label
          const quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
          //in items
          quantityLabel.innerHTML = newQuantity;
          document.querySelector('.js-return-to-home-link')
          .innerHTML = `${updateCartQuantity()} items`;
          renderpaymentSummary();
      });
    });

  //DOM to change the nb of items
  document.querySelector('.js-return-to-home-link')
    .innerHTML = `${updateCartQuantity()} items`;

    
}





  

    
