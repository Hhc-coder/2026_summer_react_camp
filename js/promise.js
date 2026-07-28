const promise = fetchData();

function fetchData() {
    return new Promise((resolve) => {
        console.log("데이터를 가져오기");
        setTimeout(() => {resolve("데이터 가져오기 성공");},2000);});
}
promise.then((result) => {console.log(result);});