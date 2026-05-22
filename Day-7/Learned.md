### Day-7 of Learning Node JS

Today we started with installation with mongoDB though i had setup mongoDB yesterday cause i knew i would leanr this today and the we saw some commands and ran them

Then we learned about mongoose and connected it to mongo and our backend and learnt a few things.


So, MongoDb is a No-SQL document based database and has a strong support for aggregation pipes(still no idea about it but will learn later) , And as it works on BSON format (JSON but on binaries) so it is best for Node based applications.

Like SQL has Tables MongoDB has Collections and as like each Table contains Rows of data each Collection contain Documents of data.


```draw

    .__________________________.    
    |        Collection        |
    |  .____.                  |
    |  |    |                  |
    |  |    |                  |
    |  |____|                  |
    | Document-1               |
    |                          |
    |                          |
    |                          |
    |                          |
    |                          |
    |__________________________|
    

```


To start with MongoDB after installation run mongosh on terminal to interact with terminal version.

Some Commands that i ran were:

    > show dbs : Shows all the avaliable database
    > use <db_name> : Switches to the db you want to interact with.
    > show collections : Shows all the collections avaliable on that DB.
    > db.<col_nmae>.find(param) : Query the collection ot find the specified param based data.
    > db.<col_nmae>.insert(param) : Creates a recode on the collection


![alt text](assets/image.png)
![alt text](<assets/image copy.png>)


#### Mongoose : To connect mongoDB with NodeJS

Before understanding the use and installation let see how mongoose actually works and helps with the connection and communications.

So Mongoose want the Developers to define something called a schema this defines the structure of the data to be add on a particular collection, This schemat are then assigned a model name and the structure is defined with them so model now works as mask while schema are the bones , Once the model is created we can do basic CRUD operations.

So installing the npm package
```bash
npm install mongoose
```
So how do we define a schema and connect it to the model.


```js
// Connections
const mongoose = require('mongoose')

mongoose.connect('url_host')

const schemaName = new mongoose.Schema({
    // Defining the struuture here
})

const Schema = mongoose.model("collection_name", schemaName)

```

So if i have to write the boilerplate to start up a backend server:

```js
const express= require('express');
const mongoose= require('mongoose');

const PORT = 8000
const mongoUrl='mongodb://127.0.0.1:27017' // This URL you will get when you run mongosh the connecting to : url
const app = express()

app.use(express.urlencoded({extended:false}))

// Mongoose Connnection
mongoose.connect(mongoUrl+"/test-user").then((result) => {
    // The /test-user here creates the database
    console.log("Connected to mongo DB.")
}).catch((err) => {
    console.log("Some error occured while connecting to mongo DB.");
});

// Define Schema
const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String
    }
},{timestamps:true})

// Create Model
const User = mongoose.model('user',userSchema)




app.listen(PORT,()=> console.log("Server started!!"))

```

Thats the minimal avoiding that you define the schema and model your self i just gave an example.

Also we made some endpoints and ran some task wti diffretn request methods and using diffrent find() provided. You can chekoput those in index.js


This was my learning of Day-7 of learning Node JS.


