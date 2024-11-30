import{cart} from '../data/cart.js';
import{products} from '../data/products.js';
//save the data in a data structur(arr , obj) from the data file

//generat the html by looping throw the array
//najam30 fih all the html

let productsHTML =  '';
products.forEach((product) => {
  
  productsHTML += `
    <div class="product-container">

      <div class="product-image-container">
        <img class="product-image"
          src="${product.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="images/ratings/rating-${product.rating.stars*10}.png">
        <div class="product-rating-count link-primary">
        ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${(product.priceCents / 100).toFixed(2)}
      </div> 

      <div class="product-quantity-container">
        <select class="js-quantity-selector-${product.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div class="product-spacer"></div>

      <div class="added-to-cart js-added-to-cart-${product.id}">
      
        <img src="images/icons/checkmark.png">
        Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart"
      data-product-id="${product.id}">
        Add to Cart
      </button>
  </div>`;
    
}
);

document.querySelector('.js-products-grid')
  .innerHTML = productsHTML;

//make it interactiv

document.querySelectorAll('.js-add-to-cart')
  .forEach((button) => {
    
    button.addEventListener('click', () => {
    
        //nedo the ids
      /*const productId = button.dataset.productId;*/
      const {productId} = button.dataset;

      //loking for the selected nb
      let valSelcted = document.querySelector(`.js-quantity-selector-${productId}`);

      let matchingItem;

    //add to cart 
      //with cheking if ixst allredy or not
      cart.forEach((item)=>{
        if(productId === item.productId){
          matchingItem = item;
        }
      });

      //adding to the car (array'cart.js')
      if(matchingItem){
        matchingItem.quantity += Number(valSelcted.value);
      } else {
        cart.push({
          /*productId: productId*/
          productId,
          /*quantity: Number(valSelcted.value)*/
          quantity: +valSelcted.value
        });
      }
      
    //the cart quantity
     //calculate the quantity
      let cartQuantity = 0;
      cart.forEach((item)=>{
        cartQuantity += item.quantity;
      })

     //put the quantity on the page (DOM)
      document.querySelector('.js-cart-quantity')
        .innerHTML = cartQuantity;

    //the addede message
      const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);

      addedMessage.classList.add('added-to-cart-visible');

      timeoutId = setTimeout(()=>{
        addedMessage.classList.remove('added-to-cart-visible');
      },2000);
    
    });
});




