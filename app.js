let http = require('http');
const routes = require('./routes')

routes.testFunction();

let server = http.createServer(routes.handler)

let port = 3000;
server.listen(port,()=>{
    console.log('server is running')
})