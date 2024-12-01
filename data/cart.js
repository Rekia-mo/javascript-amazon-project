export const cart = [];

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
      quantity: +valSelcted.value
    });
  };
};
