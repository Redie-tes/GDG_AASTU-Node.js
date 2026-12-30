export function filterByStatus(tasks, status){
    return tasks.filter(task => task.status === status);
}
export function sortByDate(tasks, order = 'desc') {
    return [...tasks].sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);

        if (order === 'asc') {
            return dateA - dateB;
        }

        return dateB - dateA;
    });
}
export function countByStatus(tasks) {
    return {
        todo: tasks.filter(task => task.status === 'todo').length,
        'in-progress': tasks.filter(task => task.status === 'in-progress').length,
        done: tasks.filter(task => task.status === 'done').length
    };
}
export function paginate(tasks, page = 1, pageSize = 10) {
    const startIndex = (page - 1) * pageSize;

    return tasks.slice(startIndex, startIndex + pageSize);
}