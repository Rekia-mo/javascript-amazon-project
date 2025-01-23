export let cart = [];

loadFromStorage();

export function loadFromStorage(){
   cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = [{
      productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
      deliveryOptionId: '1'
    },
    {
      productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1,
      deliveryOptionId: '2'
      }
    ];
  };
}

function saveToStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export function addToCart(productId){
  //loking for the selected nb
  let valSelcted = document.querySelector(`.js-quantity-selector-${productId}`);

  let matchingItem;

 //add to cart 
  //with cheking if ixst allredy or not
  cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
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
      quantity: +valSelcted.value,
      deliveryOptionId: '1'
    });
  };
  saveToStorage();
};

//creat afunc to remouve a product frome the cart
export function remouveFromCart(productId){
  const newCart = [];

  cart.forEach((cartItem)=>{
    if(cartItem.productId !== productId){
      newCart.push(cartItem);
    }
  })
  cart = newCart;

  saveToStorage();
};

//calsulat the nb of the items in the cart
export function updateCartQuantity(){
  //calculat the quantity
  let cartQuantity = 0;
  cart.forEach((cartItem)=>{
    cartQuantity += cartItem.quantity;
  })
  return cartQuantity;
};

//find the maching productid in the cart and update the quantity
export function updateQuantity(productId, newQuantity){
  let matchingItem;
        cart.forEach((cartItem)=>{
          if(productId === cartItem.productId){
            matchingItem = cartItem;
          }
      });

      matchingItem.quantity = newQuantity;
};
 
export function updateDeliveryOption(productId,deliveryOptionId){
//modifi the deliveryoptionid
  let matchingItem;
 
  cart.forEach((cartItem)=>{
    if(productId === cartItem.productId){
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage(); 
};

export function loadCart(fun){
  const xhr = new XMLHttpRequest();
  //load the prodocts list from the server
  xhr.addEventListener('load', ()=>{
    console.log(xhr.response);
    fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
