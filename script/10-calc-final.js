document.querySelector('.js-showNumber').innerHTML = localStorage.getItem('calc');
function updateCalculation(str){
  let calculation = localStorage.getItem('calc') || '';

  if(str === '='){
    calculation = eval(calculation);

  } else if(str === 'Clear') {
    calculation = '';
    document.querySelector('.js-showNumber').innerHTML = 'cleared.';
    localStorage.removeItem('calc')
    return;
    
  }else if(str === 'backspace'){
    if(calculation){
      const newCalculation = String(calculation).replace(/.$/ , '');
      calculation = newCalculation;
    }
    
  }else {
    if(!calculation || calculation === 'undefined'){
      calculation = '';
    }
    calculation += str ;
  } 
  localStorage.setItem('calc' , calculation)
  document.querySelector('.js-showNumber').innerHTML = calculation;
}