const http = require('http')
const fs = require('fs')
const url = require('url')


const server = http.createServer((req,res)=>{
console.log("Request recieved sucessfully.");
const server_url = url.parse(req.url,true) 
const log = `${Date.now()}: ${server_url.path} requested by ${server_url.host} from the server.\n`

fs.appendFile("./server_logs.txt",log, (err, result)=>{
    switch (server_url.pathname) {
        case "/":
            res.end("Homepage")
            break;
        case "/about":
            res.end("Hello am Rahul and this is Day-3 of learning node js.")
            break;
        case "/search":
            console.log("Testing");
            const qs = server_url.query.search_query
            console.log(qs);
            
            res.end("Your query result "+qs )
            break;
        default:
            res.end("404")
            break;
    }

})
})


server.listen(8000, ()=>{console.log("server started sucessfully")})