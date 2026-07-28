function checkScore(score,a,b){
    if(score >= 60){
        a();
    }else{
        b();
    }
}
function onPass(){
    console.log("pass")
}
function onFail(){
    console.log("fail")
}

checkScore(75, onPass, onFail);