import { resolve } from "node:path";
import { addTask, completeTask, deleteTask, getStats } from "./manager.ts";
import { loadTasks, saveTasks } from "./storage.ts";
import type { NewTaskInput } from "./types.ts";

const DATA_FILE = resolve(import.meta.dirname, "task.json");    // import.meta.dirname pust task.json right inside our project folder no matter where we run rode from!
const command = process.argv[2];        // string | undefined
const arg = process.argv[3];            // string | undefined
const dueDate = process.argv[4];        // string | undefined

try {
    switch (command) {
        case "add":
            {
                if (arg === undefined) {
                    throw new Error('Usage: add "<title>" [dueDate]');
                }
                const tasks = loadTasks(DATA_FILE);
                const input: NewTaskInput = { title: arg };

                if (dueDate !== undefined) {
                    input.dueDate = dueDate;
                }
                const updated = addTask(tasks, input);
                saveTasks(DATA_FILE, updated);

                console.log(`Added task: "${arg.trim()}"`);
                break;
            }

        case "list":
            {
                const tasks = loadTasks(DATA_FILE);
                if (!tasks.length) {
                    console.log("No tasks yet");
                    break;
                }

                for (const task of tasks) {
                    const box = task.completed ? "[x]" : "[ ]";
                    const due = task.dueDate !== undefined ? `(due: ${task.dueDate})` : "";

                    console.log(`${task.id} ${box} ${task.title} ${due}`);
                }
                const stats = getStats(tasks);
                console.log(`Total: ${stats.total} | Completed: ${stats.completed} | Pending: ${stats.pending}`);
                break;
            }

        case "done":
            {
                const id = Number(arg);
                if (arg === undefined || Number.isNaN(id)) {
                    throw new Error("Usage: done <id>");
                }
                const tasks = loadTasks(DATA_FILE);
                const updated = completeTask(tasks, id);
                saveTasks(DATA_FILE, updated);
                console.log(`Completed task #${id}`);
                break;
            }

        case "delete":
            {
                const id = Number(arg);
                if (arg === undefined || Number.isNaN(id)) {
                    throw new Error("Usage: delete <id>")
                }
                const tasks = loadTasks(DATA_FILE);
                const updated = deleteTask(tasks, id);

                saveTasks(DATA_FILE, updated)
                console.log(`Task #${id} deleted`);
                break;
            }

        default:
            {
                console.log("Commands: add, list, done, delete");
            }

    }
} catch (err) {
    if (err instanceof Error) {
        console.error(`Error: ${err.message}`);
    } else {
        console.error(`Unexpected error: `, err);
    }
    process.exitCode = 1;
}