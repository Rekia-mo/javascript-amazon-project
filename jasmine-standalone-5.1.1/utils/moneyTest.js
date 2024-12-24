import {formatCurrency} from '../../scripts/utils/money.js';

//creat a test suit
describe('test suite: formatCurrency' , ()=>{
  //test name
  it('cenvert cents into dollars', ()=>{
    //the test
    expect(formatCurrency(2095)).toEqual('20.95');
  });
  
  it('works withe 0', ()=>{
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('it round up the nearest cent' , ()=>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
});