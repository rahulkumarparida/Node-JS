const express = require('express')
const fs = require('fs')
const DB = require('./MOCK_DATA.json')  
const port = 8000
const app = express()


// MiddleWare - Plugin
app.use(express.urlencoded({extended:false}))

// Hybrid Routes for the user

// All users
app.get("/users",(req,res)=>{
    const html = 
    `
    <ul>
${DB.map((user)=>{
    return `<li>${user.first_name} - ${user.email}</li>`
})}
    </ul>
    `

    return res.send(html)


})

app.get("/api/users",(req,res)=>{
return res.json(DB)
})

// Single User
app.get("/users/:id",(req,res)=>{
    const id = Number(req.params.id)
    const user = DB.find(user => user.id === id)

    const html = `
    <h1>${user.first_name} ${user.last_name}</h1>
    <p>${user.email}</p>
    <p>${user.job_title}</p>
    <p>${user.gender}</p>
    `

    return res.send(html)


})

app
.route('/api/users/:id')
.get((req,res)=>{
    const id = Number(req.params.id)
    const user = DB.find(user => user.id === id)

    return res.json(user)
})
.patch((req,res)=>{
    const data = req.body
    const id = Number(req.params.id)
    data['id']=id
    console.log(data);
    const keys = Object.keys(data)


    

    const updatedUser = DB.map(user => {
        if(user.id === id){
            keys.map(key =>{
                user[key] = data[key]
            })
        }
        return user

    })
    const response = fs.writeFile("./MOCK_DATA.json" , JSON.stringify(updatedUser) , 'utf-8', (err)=> console.log("error:", err));
    console.log(response);

    return res.json(response)

    
})
.delete((req,res)=>{
    const id = Number(req.params.id)
    const filteredData = DB.filter(user=>user.id !== id)

    const response = fs.writeFile("./MOCK_DATA.json" , JSON.stringify(filteredData) , 'utf-8', (err)=> console.log("error:", err));


    
    return res.json(response)
});


// Create a new user
app.post("/api/users",(req,res)=>{
    const data = req.body
    const arr = DB
    const id = DB.length +1
    data['id'] = id
    console.log(data);  
    DB.push(data)
    
    const response = fs.writeFile("./MOCK_DATA.json" , JSON.stringify(DB) , 'utf-8', (err)=> console.log("error:", err));


    
    
    return res.json(response)
})









app.listen(port , ()=> console.log("Server Started at: ", `localhost:${port}`))




