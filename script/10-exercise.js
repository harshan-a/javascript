function c10_btn(){
  const checkClass = document.querySelector('.js-btn');

  if(document.querySelector('.js-result').innerHTML === ''){
    checkClass.classList.contains('js-btn') && 
      (document.querySelector('.js-result')
      .innerHTML = 'true');

  }else {
    document.querySelector('.js-result').innerHTML = '';
  }

  console.log(document.querySelector('.js-result').innerHTML);
}

function d10_btn(){
  const gamingBtn = document.querySelector('.js-gaming-btn');
  if(gamingBtn.classList.contains('is-toggled')){
    gamingBtn.classList.remove('is-toggled');
    return;
  }
  gamingBtn.classList.add('is-toggled');
}


function e10_btns(mode){
  const gamingBtn = document.querySelector(mode);
  if(gamingBtn.classList.contains('is-toggled')){
    gamingBtn.classList.remove('is-toggled');
    return;
  }
  gamingBtn.classList.add('is-toggled');
}


function g10_btns(mode){
  const gamingBtn = document.querySelector(mode);
  
  if(gamingBtn.classList.contains('is-toggled')){
    gamingBtn.classList.remove('is-toggled');

  }else{
    document.querySelector('.is-toggled') && document.querySelector('.is-toggled')
      .classList.remove('is-toggled');
    gamingBtn.classList.add('is-toggled');
  }
}