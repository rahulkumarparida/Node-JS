### Day-5 of learning Node JS

Today we learned a small theory and then created a small project with express a REST API endpoints follwing some best practices.

REST API stands for Representational state transfer which is a way of sending data in a particular format.
Now what we know is that we have a server and a client , where server serves the data and client displays(uses) the data , server may stay same but client can be diffrent like Browser , Mobile Application , Smart assistanst like alexa.

Now these data can be sent in various formats like HTML , Text , XML , JSON etc, But each have thier own capacity and use case. 

Like for example HTML is used to send a component from the backend to the frontend it is very fast and efficient in browser but incompatible with other client like mobile apps or assistants.These method is called Server Side rendering btw.

![alt text](./assets/image.png)

While for JSON(javascript object notation) has a wide adaptibility cause a simple struture of key value pairs that is similar to cross platforms and can be used in most cases.They follow the method called Client Side Rendering(CSR).

![alt text](./assets/image-1.png)

So if your application is browser based it is recommeded to use SSR and if you have diffrent platforms then CSR is recommende 

#### Best Practices for REST API

    1. Find the use case and decide the response style SSR , CSR etc
    
    2. Use the HTTP methods as they are meant to be not like using post to update or delet some data.

    3. Keep the naming convention clean like /api/users instead of /get/users or /getUsers you dont need to explicitly define the method names 

    4. Avoid duplicate data like keep low redundancy for fast transfer.

    5. Make a clean documentation (gotta to do this lol!!)

These were some of the best prcatices for follwoing the REST API

This was the thoretical part of what i leanred today.


While making the project i also learned about single route multiple method and dynamic routing too.

Dynamic Routing is like this:

![alt text](./assets/image-2.png)

and,

Multiple Method single route looks like this:

![alt text](./assets/image-3.png)


each method have thier own handler functions and is divided depending upon the HTTP method.


This was my learning of Day-5 of leaning Node JS.
