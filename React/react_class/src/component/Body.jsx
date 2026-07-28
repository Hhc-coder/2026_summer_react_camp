import { useState } from "react"; 
function Body({title,role,count}){
  function handleOnclick(e){
    console.log(e);
    console.log(e.target.name);
  }
  const [number,setNumber]= useState(0);
  const onIncrease = () => {
    setNumber(number +1);
    console.log('state 변수:', number);
  };
  return(
    <main>
      <h1>모집중인 프로젝트</h1>
      <p>프로젝트명:{title}</p>
      <p>모집역할:{role}</p>
      <p>모집인원:{count}명</p>
      <p>학습을 쫌더 쉽게 할수있게 도와주는 프로젝트입니다</p>
      <div>
        <button name="A버튼" onClick={handleOnclick}>A버튼</button>
        <button name="B버튼" onClick={handleOnclick}>B버튼</button>
      </div>
      <div>
        <h2>{number}</h2>
        <button onClick={onIncrease}>+</button>
      </div>
    </main> 
  );
}
export default Body;