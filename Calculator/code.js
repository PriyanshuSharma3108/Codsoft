const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let expression = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (value === 'AC') {
      expression = '';
      display.value = '';
    } 
    else if(value==="<-")
    {
         expression=expression.toString().slice(0, -1);
         display.value=expression;
    }
    else if(value==="x"){
        expression +="*";
        display.value +="x";
    }
    else if(value==="%"){
        display.value+="%";
        expression=expression/100;
    }
    else if (value === '=') {
      try {
           const result = eval(expression);
    display.value += '\n ' + result + '\n';  
    expression = '';
      } catch {
        display.value = 'Error';
        expression = '';
      }
    } else {
      expression += value;
      display.value = expression;
    }
  });
});
