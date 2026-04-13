import { useState } from "react";
import { useTodo } from "../context/TodoContext";

function TodoForm() {
    const [todo, setTodo] = useState("");
    const { addTodo } = useTodo();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!todo.trim()) return;
        addTodo({ todo, completed: false });
        setTodo("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
            <input
                type="text"
                placeholder="Write Todo..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                className="flex-1 bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-xl px-4 py-3 outline-none focus:border-green-400 transition-all"
            />
            <button
                type="submit"
                className="bg-green-500 hover:bg-green-400 text-white font-semibold px-6 py-3 rounded-xl transition-all active:scale-95"
            >
                Add
            </button>
        </form>
    );
}

export default TodoForm;