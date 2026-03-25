import "./style.css";
import { useTodoStore } from "../../store/todoStore";

function Todo() {
    const todos = useTodoStore((state) => state.todos);
    const newTodoText = useTodoStore((state) => state.newTodoText);
    const setNewTodoText = useTodoStore((state) => state.setNewTodoText);
    const addTodo = useTodoStore((state) => state.addTodo);
    const toggleTodo = useTodoStore((state) => state.toggleTodo);
    const deleteTodo = useTodoStore((state) => state.deleteTodo);

    const handleSubmit = (event) => {
        event.preventDefault();
        addTodo();
    };

    return (
        <main className="todo-page">
            <section className="todo-card">
                <h1 className="todo-title">Todo List</h1>

                <form className="todo-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        className="todo-input"
                        placeholder="Добавить задачу..."
                        value={newTodoText}
                        onChange={(event) => setNewTodoText(event.target.value)}
                    />
                    <button type="submit" className="todo-button">
                        Добавить
                    </button>
                </form>

                <ul className="todo-list">
                    {todos.length === 0 && (
                        <li className="todo-empty">Список задач пуст</li>
                    )}

                    {todos.map((todo) => (
                        <li className="todo-item" key={todo.id}>
                            <label className="todo-label">
                                <input
                                    type="checkbox"
                                    className="todo-check"
                                    checked={todo.isCompleted}
                                    onChange={() => toggleTodo(todo.id)}
                                />
                                <span
                                    className={`todo-text ${
                                        todo.isCompleted ? "todo-text--done" : ""
                                    }`}
                                >
                                    {todo.text}
                                </span>
                            </label>
                            <button
                                type="button"
                                className="todo-delete"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Удалить
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

export default Todo;
