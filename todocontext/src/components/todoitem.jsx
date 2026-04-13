import { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoItem({ todo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.todo);
    const { updateTodo, deleteTodo, toggleComplete } = useTodo();

    const handleEdit = () => {
        if (isEditing) {
            updateTodo(todo.id, { ...todo, todo: editText });
        }
        setIsEditing(!isEditing);
    };

    return (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all mb-3 ${
            todo.completed
                ? "bg-green-500/20 border-green-500/30"
                : "bg-white/10 border-white/20"
        }`}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                className="w-4 h-4 accent-green-500 cursor-pointer"
            />

            {isEditing ? (
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 bg-transparent text-white outline-none border-b border-white/40"
                />
            ) : (
                <span className={`flex-1 text-white ${todo.completed ? "line-through opacity-50" : ""}`}>
                    {todo.todo}
                </span>
            )}

            <button
                onClick={handleEdit}
                className="bg-yellow-500/80 hover:bg-yellow-400 text-white px-3 py-1 rounded-lg text-sm transition-all"
            >
                {isEditing ? "💾" : "✏️"}
            </button>
            <button
                onClick={() => deleteTodo(todo.id)}
                className="bg-red-500/80 hover:bg-red-400 text-white px-3 py-1 rounded-lg text-sm transition-all"
            >
                ✕
            </button>
        </div>
    );
}

export default TodoItem;