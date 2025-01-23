import {renderOrderSummary} from './checkout/orderSummery.js';
import {renderpaymentSummary} from './checkout/paymentSummary.js';
import {loadProducts} from '../data/products.js';
import { loadCart } from '../data/cart.js';
//import files
//import '../data/cart-class.js';
//import '../data/backend-practice.js';

//async = make a function return a promise
/*
async function loadPage(){
  console.log('load page');

  await loadProductsFech().then(()=>{

  })

}
loadPage().then(()=>{
  console.log('next step')
})*/

//async is a short cut of promise.then...+ try catch for errors

//promeses
//load all at the same time
Promise.all([
  new Promise((resolve)=>{
    //wate for the prodocts to load
    loadProducts(()=>{
      resolve();
    })
  }),
    new Promise((resolve)=>{
      //waite for the cert to load
      loadCart(()=>{
        resolve();
      });
    })
]).then(()=>{
  renderpaymentSummary();
  renderOrderSummary();
});

//we can use try cach to cach errors in normal code olso and whenever we get an error it ll skip the rest of the code

/*
//one by one
new Promise((resolve)=>{
  //wate for the prodocts to load
  loadProducts(()=>{
    resolve();
  });
//move to the next step
}).then(()=>{
  return new Promise((resolve)=>{
    //waite for the cert to load
    loadCart(()=>{
      resolve();
    });
  });
//move to the next step
}).then(()=>{
  renderpaymentSummary();
  renderOrderSummary();
});


/*
loadProducts(()=>{
  loadCart(()=>{
    renderpaymentSummary();
    renderOrderSummary();
  })
 
});
*/