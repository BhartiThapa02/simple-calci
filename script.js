let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');
let string = '';
let arr = Array.from(buttons);


function adjustFont() {
  const len = input.value.length;
  if (len > 14) input.style.fontSize = "1.8rem";
  else if (len > 10) input.style.fontSize = "2.1rem";
  else input.style.fontSize = "2.5rem";
}

arr.forEach(button => {
  button.addEventListener('click', (e) => {
    let btnValue = e.target.innerHTML;

    if (btnValue === '=') {
      let expression = string.replace(/×/g, '*').replace(/÷/g, '/');
      try {
        string = eval(expression);
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    else if (btnValue === 'AC') {
      string = '';
      input.value = string;
    } 
    else if (btnValue === 'DEL') {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } 
    else {
      
      if (string.length >= 15) {
        alert("You can't enter more than 15 digits!");
        return;
      }
      string += btnValue;
      input.value = string;
    }

    adjustFont();  
  });
});
