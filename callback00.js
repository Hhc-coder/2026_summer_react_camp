function runGreeting(name,m){
    m(name);
}
function sayhello(name){
    console.log("안녕하세요 "+name+"님")
}
runGreeting("민수",sayhello)
