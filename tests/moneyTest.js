import {formatCurrency} from '../scripts/utils/money.js';

console.log('test suite: formatCurrency');

console.log('cenvert cents into dollars');

if(formatCurrency(2095) === '20.95'){
  console.log('passed');
}else{
  console.log('failed');
};

console.log('works withe 0');

if(formatCurrency(0) === '0.00'){
  console.log('passed');
}else{
  console.log('failed');
};

console.log('it round up the nearest cent');

if(formatCurrency(2000.5) === '20.01'){
  console.log('passed');
}else{
  console.log('failed');
};

