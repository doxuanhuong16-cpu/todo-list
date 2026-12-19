import React from "react";

const TodoForm = ({ input, handleSubmit, setInput }) => {
  return (
    <form onSubmit={handleSubmit} className="bg-[#282828] rounded-2xl">
      <input
        className="p-6 bg-transparent outline-0"
        placeholder="Nhập công việc của bạn..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      ></input>
      <div className="flex gap-5 justify-end px-5 pb-3 items-center ">
        <button
          type="button"
          className=" hover:text-[#d65f5f] cursor-pointer"
          onClick={() => setInput("")}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-2 bg-[#d94a4a] rounded-2xl hover:bg-[#d65f5f] cursor-pointer "
        >
          Add task
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
