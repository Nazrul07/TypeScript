import type { Task, NewTaskInput, TaskList } from "./types.ts";

export function addTask(tasks: TaskList, input: NewTaskInput): TaskList {
    const cleanTitle = input.title.trim();
    if (cleanTitle === "") {
        throw new Error("Task title cannot be empty");
    }

    let nextId: number;
    if (tasks.length === 0) {
        nextId = 1;
    } else {
        nextId = Math.max(...tasks.map((t) => t.id)) + 1;
    }

    const newTask: Task = {
        id: nextId,
        title: cleanTitle,
        completed: false,
        createdAt: new Date().toISOString(),
    };

    if (input.dueDate !== undefined) {
        newTask.dueDate = input.dueDate;
    }

    return [...tasks, newTask];     // New array with all existing task + newTask. Immutable: Never mutates caller's `tasks`
}

export function completeTask(tasks: TaskList, id: number): TaskList {
    const exists = tasks.some((t) => t.id === id);
    if (!exists) {
        throw new Error(`Task #${id} not found`)
    }

    return tasks.map((task) => {
        if (task.id === id) {
            return { ...task, completed: true };
        } else {
            return task;
        }
    })
}

export function deleteTask(tasks: TaskList, id: number): TaskList {
    const exists = tasks.some((t) => t.id === id);
    if (!exists) {
        throw new Error(`Task #${id} not found`)
    }

    return tasks.filter((task) => task.id !== id);
}

export function getStats(tasks: TaskList): {
    total: number;
    completed: number;
    pending: number;
} {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed === true).length;
    const pending = tasks.length - completed;

    return { total, completed, pending };
}