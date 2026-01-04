function subscribe(){
  const subElement = document.querySelector('.js-sub-btn');

  if(subElement.innerText === 'Subscribe'){
    subElement.innerHTML = 'Subscribed';
    subElement.classList.add('subscribed-css');
    
  }else{
    subElement.innerHTML = 'Subscribe';
    subElement.classList.remove('subscribed-css');
  }
}

function costCalculate(){

  let cost = Number(document.querySelector('.js-input').value);
  const totalCost = document.querySelector('.totalCost');

  if(cost < 40 && cost > 0){
    cost += 10;
  
  }else if(!cost){
    totalCost.innerHTML = `Please, enter the $cost.`;
    totalCost.classList.add('totalcost-error');
    return;
  }else if (cost < 0){
    totalCost.innerHTML = `Error: cost cannot be less than $0`;
    totalCost.classList.add('totalcost-error');
    return;
  }

  totalCost.innerHTML = `$${cost}`;
  totalCost.classList.remove('totalcost-error');

}

function Inputevent(event){
  if(event.key === 'Enter'){
    costCalculate();
    // let cost = document.querySelector('.js-input');
    // cost.value = '';
    return;
  }
  document.querySelector('.totalCost').innerHTML = '';
}