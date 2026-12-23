const API_URL = 'https://jsonplaceholder.typicode.com/todos';
async function fetchTodos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const todos = await response.json();
        console.log('Todos recieved successfully!');
        console.log(todos);
    }
    catch (error){
        console.error('Error fetching todos:', error);

    }
}
fetchTodos();