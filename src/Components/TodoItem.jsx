import React from "react";

const TodoItem = ({ t, toggleToDo, toDoDel }) => {
  return (
    <li key={t.id} className="flex justify-between ">
      <div className="flex gap-5 mx-5 items-center mb-4" key={t.id}>
        <button
          onClick={() => toggleToDo(t.id)}
          className={
            t.done
              ? "h-5 w-5 shrink-0 rounded-full border-2 border-[#d65f5f] bg-[#d65f5f] cursor-pointer "
              : "h-5 w-5 shrink-0 rounded-full border-2 border-[#d65f5f] cursor-pointer "
          }
        ></button>

        <span className={t.done ? "line-through text-gray-600" : ""}>
          {t.text}
        </span>
      </div>
      <button
        className="mx-10 text-gray-300 hover:text-gray-300 cursor-pointer"
        onClick={() => toDoDel(t.id)}
      >
        Xóa
      </button>
    </li>
  );
};

export default TodoItem;
