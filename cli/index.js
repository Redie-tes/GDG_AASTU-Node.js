import { addTask, getAllTasks, completeTask, deleteTask } from './taskStore.js';
import { filterByStatus, sortByDate, countByStatus, paginate } from '../src/utils/taskHelpers.js';
const args = process.argv.slice(2);
const command = args[0];
const parameters = args.slice(1);
try {

    if (command === 'add') {
        const title = parameters[0];

        const task = await addTask(title);

        console.log('Task added successfully!');
        console.log(task);
    }

  else if (command === 'list') {
    const tasks = await getAllTasks();

    if (tasks.length === 0) {
        console.log('No tasks found.');
    } else {
        const status = parameters[0];

        let filteredTasks = tasks;
        if (status) {
            const validStatuses = ['todo', 'in-progress', 'done'];

            if (!validStatuses.includes(status)) {
                throw new Error(
                    'Invalid status. Use todo, in-progress, or done.'
                );
            }

            filteredTasks = filterByStatus(tasks, status);
        }

        const sortedTasks = sortByDate(filteredTasks, 'desc');

        console.log('Task statistics:');
        console.log(countByStatus(tasks));
        const pageTasks = paginate(sortedTasks, 1, 10);

        console.log('\nYour tasks:');

        if (pageTasks.length === 0) {
            console.log('No tasks found with this status.');
        } else {
            pageTasks.forEach(task => {
                console.log('-------------------------');
                console.log(`ID: ${task.id}`);
                console.log(`Title: ${task.title}`);
                console.log(`Status: ${task.status}`);
                console.log(`Priority: ${task.priority}`);
                console.log(`Created: ${task.createdAt}`);
            });
        }
    }
}

    else if (command === 'done') {
        const id = parameters[0];

        const task = await completeTask(id);

        console.log('Task marked as completed!');
        console.log(task);
    }

    else if (command === 'delete') {
        const id = parameters[0];

        const task = await deleteTask(id);

        console.log('Task deleted successfully!');
        console.log(task);
    }

    else {
        throw new Error('Unknown command. Use add, list, done, or delete.');
    }

} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
}