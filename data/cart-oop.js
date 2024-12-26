function Cart(localStorageKey){
  const cart = {
    cartItems: undefined,
  
    loadFromStorage(){
      //this 3la object(cart)
       this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
    
      if (!this.cartItems) {
        this.cartItems = [{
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
    },
  
    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
  
    addToCart(productId){
      //loking for the selected nb
     // const valSelcted = document.querySelector(`.js-quantity-selector-${productId}`);
    
      let matchingItem;
    
     //add to cart 
      //with cheking if ixst allredy or not
      this.cartItems.forEach((cartItem)=>{
        if(productId === cartItem.productId){
          matchingItem = cartItem;
        }
      });
  
      //adding to the car (array'cart.js')
      
      if(matchingItem){
        matchingItem.quantity += 1;
        //Number(valSelcted.value);
      } else {
        this.cartItems.push({
          /*productId: productId*/
          productId,
          quantity: 1,
          //Number(valSelcted.value),
          //quantity: +valSelcted.value,
          deliveryOptionId: '1'
        });
      };
      this.saveToStorage();
    
    },
    
  
    //creat afunc to remouve a product frome the cart
    remouveFromCart(productId){
      const newCart = [];
  
      this.cartItems.forEach((cartItem)=>{
        if(cartItem.productId !== productId){
          newCart.push(cartItem);
        }
      })
      this.cartItems = newCart;
  
      this.saveToStorage();
   },
  
  
   //calsulat the nb of the items in the cart
    updateCartQuantity(){
      //calculat the quantity
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem)=>{
        cartQuantity += cartItem.quantity;
      })
      return cartQuantity;
    },
  
    //find the maching productid in the cart and update the quantity
    updateQuantity(productId, newQuantity){
      let matchingItem;
            this.cartItems.forEach((cartItem)=>{
              if(productId === cartItem.productId){
                matchingItem = cartItem;
              }
          });
  
          matchingItem.quantity = newQuantity;
    },
   
  
    updateDeliveryOption(productId,deliveryOptionId){
      //modifi the deliveryoptionid
        let matchingItem;
      
        this.cartItems.forEach((cartItem)=>{
          if(productId === cartItem.productId){
            matchingItem = cartItem;
          }
        });
  
        matchingItem.deliveryOptionId = deliveryOptionId;
  
        this.saveToStorage(); 
    }
   
  };
  return cart;
}

const cart = Cart('cart-oop');
const bussCart = Cart('cart-bussniss');

cart.loadFromStorage();
bussCart.loadFromStorage();
console.log(cart);
console.log(bussCart);










