function calculate(num1,num2,method){

    if(method === add){
        add(num1,num2)
    }else if(method === subtract){
        subtract(num1,num2)
    }else if(method === multiply){
        multiply(num1,num2)
    }
}
function add(num1,num2){
    console.log(num1 + num2);
}
function multiply(num1,num2){
    console.log(num1 * num2);
}
function subtract(num1,num2){
    console.log(num1 - num2);
}

calculate(10, 3, add);