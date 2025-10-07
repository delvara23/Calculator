


//this update the text box when clicking a button
function updateTextBox(value){
    document.querySelector('.current-operand').textContent += value;
    
};

/* the result function will evaluate all the text data written in the screen textbox using
JavaScript Eval() function*/
let result = ()=>{
   document.querySelector('.current-operand').textContent = eval(document.querySelector('.current-operand'
   ).textContent);
 }

//the reset function clears the screen textbox data

let reset = ()=>{
    document.querySelector('.current-operand').textContent = '';
};

//the del function will pop the last index in the textBox result

let del = ()=>{
    var val = document.querySelector('.current-operand').textContent;/*storing the value of the output
    text content in a variable named val*/
   document.querySelector('.current-operand').textContent = val.substr(0, val.length - 1);
}




