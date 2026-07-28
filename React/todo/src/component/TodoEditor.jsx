import "../css/TodoEditor.css"
import { useState ,useRef} from "react";


const TodoEditor = ({ onCreate }) => {  const [content, setContent] = useState("");
    const inputRef = useRef();
    const [isError, setIsError] = useState(false);
const onChangeContent = (e) => {
setContent(e.target.value);
if (isError) {
setIsError(false);
}  
};
const onSubmit = () => {
    if (!content) {setIsError(true);inputRef.current.focus();
return;
}
onCreate(content);
setContent("");
};
return (
    <div className="TodoEditor">
        <h4 id="new_text">새로운 Todo 작성하기 </h4>
        <div className="editor_wrapper">
            <input className="input_box"value={content}
            ref={inputRef}
            onChange={onChangeContent}
            placeholder="새로운 Todo..."
            placeholder={isError ? "빈상태에서 추가가 안됩니다." : "새로운 Todo..."}style={{ borderColor: isError ?"red" : "initial" }}/>
            <button onClick={onSubmit}>추가</button>
        </div>
    </div>
);
};
export default TodoEditor;