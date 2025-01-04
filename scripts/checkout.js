import {renderOrderSummary} from './checkout/orderSummery.js';
import {renderpaymentSummary} from './checkout/paymentSummary.js';
import { loadProducts } from '../data/products.js';
//import files
//import '../data/cart-class.js';
//import '../data/backend-practice.js';

loadProducts(()=>{
  renderpaymentSummary();
  renderOrderSummary();
});
