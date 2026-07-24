function repeat(num,printNum){
    printNum(num);
}
function printNum(a){
    for(let i = 1;i <= a;i++){
        console.log(i+"번째 실행")
    }
}
repeat(3, printNum);