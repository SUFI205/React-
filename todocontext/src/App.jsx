import { useState, useEffect } from "react";
import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";

function App() {
    const [todos, setTodos] = useState([]);

    const addTodo = (todo) => {
        setTodos(prev => [{ id: Date.now(), ...todo }, ...prev]);
    };

    const updateTodo = (id, todo) => {
        setTodos(prev => prev.map(t => t.id === id ? todo : t));
    };

    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(t => t.id !== id));
    };

    const toggleComplete = (id) => {
        setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    // Save to localStorage
    useEffect(() => {
        const saved = localStorage.getItem("todos");
        if (saved) setTodos(JSON.parse(saved));
    }, []);

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    return (
        <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 flex items-center justify-center px-4">
                <div className="w-full max-w-lg">
                    <h1 className="text-3xl font-bold text-white text-center mb-8">
                        Manage Your Todos
                    </h1>
                    <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 shadow-2xl">
                        <TodoForm />
                        {todos.length === 0 ? (
                            <p className="text-white/30 text-center py-8">No todos yet. Add one above!</p>
                        ) : (
                            todos.map(todo => <TodoItem key={todo.id} todo={todo} />)
                        )}
                    </div>
                </div>
            </div>
        </TodoProvider>
    );
}

export default App;