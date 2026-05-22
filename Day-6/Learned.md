## Day-6 of learning Node JS

Today I learned about express middlewares , how can i create my own middleware and also learned some theory about HTTP headers and Status Codes


Middleware are just like a handler fucntions which work on every request response cycle of a endpoint.


```draw
.______.                   .______.                      .______.
|      |    GET            |      |     if sucess        |      |
|Client|------------------>|      |--------------------->|      |
|      |<------------------|      |                      |      |  
|______| if anything wrong |______|                      |______|
   ^                     Middleware                    Actual Logic Route
   |                                                         |
   |_________________________________________________________|
            Success Response if all goes well
```

The handler function which works as a middleware has 3 parameters :

    1. req : This is the request object conating the header and all
    
    2. res : This is the response object which is used to send back to user
    
    3. next : This is the function which tell the middleware that the request is OK to go and passes it to the next function or middleware.


```js
// A standard express setup
const express = require('express')
const PORT = 8000

const app = express()

// This is a built-in middleware provided by express to decode formdata and convert it to objects. 
app.use(express.urlencoded({extended:false}))


// This is a custom built middleware 
app.use((req,res , next)=>{
    console.log("This is a custom middleware.");
        req.myName = "Rahul Kumar Parida"
        next();
})

app.get('/',(req ,response)=>{
    return response.send(`This is HomePage ${req.myName} niggs!! `)
})


app.listen(PORT, ()=> console.log("Server Started!!"))

```

Just that you can build any custom process or middleware so that request can be filtered accordingly.


#### HTTP Headers

These are an important part of the API request and response as they represent the metadata associated with the API request and response

Headers carry informations for the request and the response body

You can add Custom Headers accordingly if required and the Best practice to add custom headers is alway start with a `X-` so that you or the client side can diffrentiate which ones are yours and which ones are the default.



#### Satus Codes
Indicates the behaviour of the response if the request reached the server or not if the thing you wanted to do happend or not.

 Range :

    100-199 -> Informational Codes - The request is processed and understood by the server and is in process.

    200-299 -> Successful Codes - The request is processed and the response is successfully recieved.

    300-399 -> Redierectional Codes - The request endpoint probably has changed and is usually means redirecting to a diffrent endpoint.

    400-499 -> Client Side Error code - The requested endpoints requires something that is not explicitly provided or given wrong by the client.

    500-599 -> Server Side Error code - The server broke down or some error occurred while the request was on process.


These were my learning of Day-6 of learning Node JS.


