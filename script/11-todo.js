const todoList = [];

function updateArray() {
  const inputName = document.querySelector('input[type=text]');
  const name = inputName.value;

  if(name){
    todoList.push(name);
    console.log(todoList);

  }else{
    console.log('Enter something... to do.');
  }

  inputName.value = '';
}

function keyfunc(event) {
  if(event.key === 'Enter'){
    updateArray();
  }
}



const todoList1 = [];

function updateHTML(){
  const inputName = document.querySelector('.input-2');
  const name = inputName.value;

  if(name){

    todoList1.push(name);

    let html = '';

    for(let i = 0; i < todoList1.length; i++){
      html += '<p>' + todoList1[i] + '</p>';
    }

    document.querySelector('.showTodo').innerHTML = html;
    document.querySelector('.showError').innerHTML = '';
    document.querySelector('.showError').classList.remove('error');
    
  } else {
    document.querySelector('.showError').innerHTML = 'Enter something... to do.';
    document.querySelector('.showError').classList.add('error');
  }

  inputName.value = '';

}

function keyfunc1(event) {
  if(event.key === 'Enter'){
    updateHTML();

  } else {
    document.querySelector('.showError').innerHTML = '';
  }
}



const todoListFinal = JSON.parse(localStorage.getItem('todoList')) || [];
todoListFinalFunc();

function todoListFinalFunc(){
  const inputName = document.querySelector('.input-final');
  const name = inputName.value;
  const inputDueDate = document.querySelector('.js-due-date-input');
  const dueDate = inputDueDate.value;
  
  if(name && dueDate){
    
    todoListFinal.push({
      name, // same as name: name,
      dueDate // same as dueDate: dueDate
    });

  }else {
    document.querySelector('.error').innerHTML = 'Something Missing :(';
  }

  html = '';
  
  for(let i = 0; i < todoListFinal.length; i++){
    const todoList = todoListFinal[i];
    const name = todoList.name;
    const dueDate = todoList.dueDate;
    // above two line can be written as - const {name, dueDate} = todaList;

    html += `
      <div> ${name} </div>
      <div> ${dueDate} </div>
      <button onclick = "
        todoListFinal.splice(${i}, 1);
        todoListFinalFunc();
        document.querySelector('.error').innerHTML = '';
      " class="del-btn">
        Delete
      </button>
      `;
  }

  document.querySelector('.showTodo1').innerHTML = html;
  localStorage.setItem('todoList' , JSON.stringify(todoListFinal));

  inputName.value = '';
  inputDueDate.value = '';

}

function keyFuncFinal(event) {
  if(event.key === 'Enter'){
    todoListFinalFunc();
  }else{
    document.querySelector('.error').innerHTML = '';
  }
}