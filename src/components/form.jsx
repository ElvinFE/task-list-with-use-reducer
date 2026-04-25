import React, { useReducer, useRef } from "react";
import TaskList from "./taskList";

const reducer = (state, action) => {
  switch (action.type) {
    case "delete":
      return state.filter((taskObj) => taskObj.id !== action.payload);
    case "addTask":
      return [...state, action.payload];
    case "switchCheckBox":
      return state.map((taskObj) => {
        if (taskObj.id === action.payload) {
          return { ...taskObj, checked: !taskObj.checked };
        }
        return taskObj;
      });
    case "saveTask":
      return state.map((taskObj) => {
        if (taskObj.id === action.payload.id) {
          return { ...taskObj, text: action.payload.text };
        }
        return taskObj;
      });
      default:
        return state;
  }
};

function Form() {
  const inputValue = useRef("");
  const id = useRef(1);

  const [taskList, dispatch] = useReducer(reducer, []);

  const handleAddBtn = () => {
    const value = inputValue.current.value;
    dispatch({
      type: "addTask",
      payload: {
        checked: false,
        text: value,
        id: id.current++,
      },
    });
  };

  const deleteTask = (id) => {
    dispatch({ type: "delete", payload: id });
  };

  const switchInputCheck = (id) => {
    dispatch({ type: "switchCheckBox", payload: id });
  };

  const saveTask = (id, text) => {
    dispatch({ type: "saveTask", payload: { id, text } });
  };

  return (
    <div className="mt-10 ml-10">
      <form>
        <input
          type="text"
          placeholder="Add task"
          ref={inputValue}
          className="border mr-3 "
        />
        <button
          onClick={handleAddBtn}
          type="button"
          className="border px-3 active:scale-90 cursor-pointer"
        >
          Add
        </button>

        <TaskList
          taskList={taskList}
          deleteTask={deleteTask}
          switchInputCheck={switchInputCheck}
          saveTask={saveTask}
        />
      </form>
    </div>
  );
}

export default Form;
