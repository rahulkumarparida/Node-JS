### Day-3 of learning Node JS 
Today i learned about how do i build a small http server and how the routes work and diffrent http methods

So step 1 of creating a server is obviously npm init which initilaizes a package.json file which 
contains all the depenency required to run the server.

```bash
npm init
```

then we start by importing the http module which helps us to create a server and run on our machine

The minimal code required to run a server is this.

```js

const http = require('http')

const server = http.createServer((req,res)=>{
    // This is where all the routing and logic part goes
});


//  Using this when you run the current file the server will start working on PORT:8000
// you can check on localhost:8000 
server.listen(8000, ()=>{console.log("server started sucessfully")})
```
The http.createServer creates a server and takes up a callback function with parameters request and response
so the server can have the details of who and from where the request is coming from.
and this is basically the entry point for all the request and response that happens in the backend.


Once the server is created you can do all the routign inside the createServer part 

Check the index.js file to see how all the routing are done over switch cases.
As i was learning i tried making a simple log file to chcek all the request that were incoming as
we learned about in previous days.

And from here once you create the server you have to create files write the logic return some response
maybe connect to the DB and use DBs for database queries and all.

#### URL
Unifrom Resource Locator

```draw
    https://www.rahulkumarparida.me/
      |    |______________________||
      |                |           |
    Protocol   User friendly way   path
                to access the 
                IP address of the
                server the domain 
                is hosted on

```

*Protocol* : Is the secure data communication layer between the server and the user

*Domain Name* (www.rahulkumarparida.me): This is the user firendly way of calling an IP address of the server.

*Path* : Is the part where the user request some specific data accoring to the path and every unique path
created by the developer has thier own functions and work.

+ This means :
    + You can have diffrent paths
    + Can have nested paths
    + Also can give query parameters in the url itself when you see ? in the url that is where the query starts.
    
#### HTTP methods
 + GET : Used to get some data from the server
 + POST : Used to send or give some data to the server
 + PUT : Removes the old data nad adds the new data to the server
 + PATCH : Updates the old data without removing the new data
 + DELETE : Deletes the record or data form the server entirely.


