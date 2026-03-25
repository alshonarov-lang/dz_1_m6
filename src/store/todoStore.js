import { create } from "zustand";

const createId = () => crypto.randomUUID();

export const useTodoStore = create((set) => ({
    newTodoText: "",
    todos: [
        { id: createId(), text: "2", isCompleted: false },
        { id: createId(), text: "1", isCompleted: true },
    ],
    setNewTodoText: (text) => set({ newTodoText: text }),
    addTodo: () =>
        set((state) => {
            const text = state.newTodoText.trim();

            if (!text) {
                return state;
            }

            return {
                todos: [...state.todos, { id: createId(), text, isCompleted: false }],
                newTodoText: "",
            };
        }),
    toggleTodo: (id) =>
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id
                    ? { ...todo, isCompleted: !todo.isCompleted }
                    : todo,
            ),
        })),
    deleteTodo: (id) =>
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
        })),
}));
