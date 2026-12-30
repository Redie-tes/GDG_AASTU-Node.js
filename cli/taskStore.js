import {randomUUID } from 'node:crypto';
import {readJson, writeJson } from '../src/utils/jsonUtils.js';
const TASKS_FILE = './data/tasks.json';
export async function getAllTasks(){
    const tasks = await readJson(TASKS_FILE, []);
    return tasks;
}
export async function addTask(title, priority ='medium'){
    if(!title || !title.trim()){
        throw new Error('Task title cannot be empty.');
    }
    const validPriorities =['low', 'medium', 'high'];
    if (!validPriorities.includes(priority)){
        throw new Error('Priority must be low, meium, or high.')
    }
    const tasks = await getAllTasks();
    const newTask={
        id: randomUUID(),
        title: title.trim(),
        status:'todo',
        priority: priority,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    await writeJson(TASKS_FILE, tasks);
    return newTask;
}
export async function completeTask(id){
    const tasks = await getAllTasks();
    const task = tasks.find(task => task.id === id);
    if(!task){
        throw new Error(`Task with ID "${id}" was not found.`);
    } 
    task.status = 'done';
    await writeJson(TASKS_FILE, tasks);
    return task;
}
export async function deleteTask(id){
    const tasks = await getAllTasks();
    const taskIndex = tasks.findIndex(task => task.id === id);
    if(taskIndex === -1){
        throw new error(`Task with ID "${id}" was not found.`);
    }
    const deletedTask = tasks.splice(taskIndex, 1)[0];
    await writeJson(TASKS_FILE, tasks);
    return deletedTask;
}