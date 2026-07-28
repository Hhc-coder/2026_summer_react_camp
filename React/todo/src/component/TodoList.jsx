import TodoItem from "./TodoItem";
import "../css/TodoList.css";
import { useState } from "react";

const TodoList = ({ todo ,onUpdate,onDelete}) => {
    const getSearchResult = () => {
return search ===""? todo: todo.filter((it) => it.content.includes(search));
};



  const [search, setSearch] = useState("");
  const onChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  return (
    <div className="TodoList">
      <h4 className="text">Todo List</h4>
      <input
        value={search}
        onChange={onChangeSearch}
        className="searchbar"
        placeholder="검색어를 입력하세요"
      />
      <div className="list_wrapper">
       {getSearchResult().map((it) => (
<TodoItem key={it.id} {...it} onUpdate={onUpdate} onDelete={onDelete}/>
))}
      </div>
    </div>
  );
};

export default TodoList;