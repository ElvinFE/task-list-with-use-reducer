import { useRef, useState } from "react";

function TaskList({ taskList, deleteTask, switchInputCheck, saveTask }) {
  const [editedId, setEditedId] = useState();
  const editInputValue = useRef();

  return (
    <>
      {taskList.map((taskObj) => (
        <div
          key={taskObj.id}
          className="flex gap-3 justify-between items-center w-50 flex-nowrap mt-4"
        >
          <input
            type="checkbox"
            checked={taskObj.checked}
            onChange={() => {
              switchInputCheck(taskObj.id);
            }}
          />
          {taskObj.id === editedId ? (
            <input
              type="text"
              className="w-15 border"
              ref={editInputValue}
             
            />
          ) : (
            <label className="w-15 overflow-scroll">{taskObj.text}</label>
          )}
          <div>
            {taskObj.id === editedId ? (
              <button
                type="button"
                className="border mx-2 active:scale-90"
                onClick={() => {
                  saveTask(taskObj.id,editInputValue.current.value);
                  setEditedId(null)
                }}
              >
                Save
              </button>
            ) : (
              <button
                className="border mx-2 active:scale-90"
                type="button"
                onClick={() => {
                  setEditedId(taskObj.id);
                }}
              >
                Edit
              </button>
            )}
            <button
              className="border active:scale-90"
              type="button"
              onClick={() => {
                deleteTask(taskObj.id);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export default TaskList;
