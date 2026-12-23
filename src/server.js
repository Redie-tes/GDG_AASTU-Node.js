import http from 'node:http';
const server = http.createServer((req,res)=>{
    if(req.method === 'GET' && req.url === '/'){
        res.writeHead(200, {
            'content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Welcome to Taskflow API!',
            status: 'running'
        }));
    }
    else if (req.method === 'GET' && req.url === '/health'){
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            status: 'ok'
        }));
    }
    else {
        res.writeHead(404, {
            'content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }
});
server.listen(3000, ()=> {
    console.log('TaskFlow server is running on port 3000');
    console.log('Local URL: http://localhost:3000');
    console.log('Health URL: http://localhost:3000/health');
});