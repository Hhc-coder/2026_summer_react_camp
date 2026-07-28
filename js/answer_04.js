function getLunchMenu(day){
    return new Promise
        return new Promise((resolve,reject) => {
        setTimeout(()=>{
            if(day === "월"){
                resolve('돈까스')
            }else if(day === "화"){
                resolve('비빔밥')
            }else{
                reject(newError('등록된 급식정보가 없습니다'));
            }
        }, 1000);
    })
}

const lunch = getLunchMenu
('화요일');

lunch
    .then((menu)=>{
        console.log(`${menu}이 나오는 날입니다`)
    })
    .catch((error)=>{
        console.log(`조회실패:${error.message}`);
    });