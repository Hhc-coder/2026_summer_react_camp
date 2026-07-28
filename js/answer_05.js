function getGameScore(){
    return new Promise((resolve,reject) => {
        setTimeout(()=>{
            resolve(80);
        },1000);
    });
}

getGameScore()
 .then((score)=>{
    console.log(`기본점수:${score}점`)

    const bonusScore = score+20
    console.log(`보너스 적용:${bonusScore}점`)
    return bonusScore;
 })
 .then((bonusScore)=>{
    const finalScore = bonusScore*2;
    return finalScore
 })
  .then((bonusScore)=>{
    console.log(`최종점수:${finalScore}점`)
 })
  .catch((error)=>{
    console.log
  })