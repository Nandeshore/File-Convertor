"use client";
import './todo.css'
import { useState } from 'react';

export default function Todo() {
    const [todos, setTodos] = useState([
        { text: 'Try the new Todo SaaS!', completed: false },
        { text: 'Add your first task', completed: false }
    ]);
    const [input, setInput] = useState('');

    function handleAdd(e) {
        e.preventDefault();
        if (input.trim()) {
            setTodos([...todos, { text: input, completed: false }]);
            setInput('');
        }
    }

    function handleToggle(idx) {
        setTodos(todos.map((todo, i) =>
            i === idx ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    function handleDelete(idx) {
        setTodos(todos.filter((_, i) => i !== idx));
    }

    return (
        <main className="todo-container">
            <h1>Todo List</h1>
            <form className="todo-form" onSubmit={handleAdd}>
                <input
                    type="text"
                    placeholder="Add a new task..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>
            <ul className="todo-list">
                {todos.length === 0 && <li className="empty">No tasks yet!</li>}
                {todos.map((todo, idx) => (
                    <li key={idx} className={todo.completed ? 'completed' : ''}>
                        <span onClick={() => handleToggle(idx)}>{todo.text}</span>
                        <button className="delete" onClick={() => handleDelete(idx)} title="Delete">✕</button>
                    </li>
                ))}
            </ul>
        </main>
    );
}