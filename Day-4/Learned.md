## Day-4 of learning Node JS

Today i learned about how express helps me write less manual code to keep the code clean and keep it 
easy to understand. Then we also learned about the versioning of the packages and how diffrent versions and 
updates are done and what are the ways to follow when making a project.

Ok so in previous day when i created a small server and wrote some code for routing manually we saw how the code got messier
If not see the image below:

![alt text](./assets/image.png)

Now if you see todays code block:

![alt text](./assets/image-1.png)


You can see how much diffrence and clean the code looks each route having its own handler function.

So in simple words Express helps to write less manual messy codes and keep the directory clean. and uses most of the required packages internally like you notice that we did not imported any url module in the second picture.

To start with express you have to do this:
```bash
npm init

npm install express
```
The latest version will be installed currently am using `^5.2.1` of express

Now how do i create and start a server in express , it is pretty simple if you understand the manual code you can easily get this

```js
// Imports the module
const express = require('express')
// The port i will be running my server on.
const port = 8000

// These is the handler function inside which we used to write all the routes and manually did write all the cases.
const app = express()


//  This is a exmple of one of the routes created with GET method , a route and a handler function
app.get("/",(req, res)=>{
    res.send("Hello Welcome to the homepage.")
})

// This starts the server and tells it to listen in the particular assigned port for any request.
app.listen(port, ()=> console.log("Server listening at", `localhost:${port}`))

```

As you saw the above code this is a minimal setup to create a server using express. Its not like they are doing anything diffrent they are using the url and http and other similar module to run these things internally

Now lets move to the Versioning in Node Js and how it works.

As you may have seen when you install a package using `npm install package-name` a version is assigned to it inside the package.json file 
Like:
![alt text](./assets/image-2.png)

Now lets understand what those three digits are and what can affect howmuch of your code 

```draw
4 . 18 . 2
|   |    |
|   |    |   
-   -    -
1st 2nd 3rd
```
Lets discuss the parts:

**3rd part (2):** These are basic minor bug fixes and doesn't change any part of the code so it doesn't cange anything even when you update to the new this version of the package.

**2nd part (18):** These are recommended updates which is some bug has been fixed and mostly recommeneded cause it doesn't breask anything just adds the more secure or updated layer of the package to the code.

**1st pat (4):** These are major updates and may happen that some of the features used in previous version may have been removed 
so it is generally not recommended to update a appications which is almost built in express 4.18.2 to be updated to 5.2.1 because it might break the application and might stop the server from running , But if you are just starting out the project it is recommened to install the latest version of the package.

So these were the meaning of the 3 digit versioning in node js , unrelated to the learning but good to know for some edge cases right.

Now you may be wondering what is that `^` symbol in the version:
That is a type of limiter and there are various limiters like that but we will explore only two of the common ones.

*1st : ('^')* This symbol means whenever you hit `npm install` it will automatically update the package if there is any minor or recommende change like of thre is a new version like `4.19.0` then it will automatically update to that , but if a new version  update a major update like `5.0.0` comes then iit stops there and does not update at all.

*2nd : ('~')* This symbol works similar to the `^` but stops if there is any Major update or any recommened update as well only works for minor updates or bug fixes.

and a lots more if you wanna know go to the official npmjs page and checkout the repo for more details about updates on the pakcage

This is my leaning form the Day-4 of Node JS.