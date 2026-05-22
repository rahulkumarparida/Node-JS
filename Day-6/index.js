const express = require('express')

const PORT = 8000


const app = express()

app.use(express.urlencoded({extended:false}))

app.use((req,res , next)=>{
    console.log("This is a custom middleware.");
    
        req.myName = "Rahul Kumar Parida"
        next();
  


    
})


app.use((req,res , next)=>{
    console.log("This is a custom middleware.");
    
        if (req.method == "GET") {
            return next();
        }
        if (req.method == "POST") {
            return next();
        }
        
  
    return res.send(`Hello!! ${req.myName}`)


    
})


 

app.get('/',(req ,response)=>{

    return response.send(`This is HomePage ${req.myName} niggs!! `)
})


app.post('/',(req, res)=>{
    const body = req.body;
    console.log(body);
    

    return res.status(201).send("The post was sucessfulll niggsss!!")
})

app.listen(PORT, ()=> console.log("Server Started!!"))

