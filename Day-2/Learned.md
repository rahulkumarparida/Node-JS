## Day-2 of NodeJS

### File handling (fs module) and Basic Node JS architechture


So i started with the fs module which stands for file system which is a built in package of node
to handle files in the system 
The fs module follows the standard POSIX function to interact with the file system which works as a medium for 
node to talk to libuv and other C++ libraries in order to interact with files

This Conatins variious operations from basic to some permissoin level operations
Some of those are:

1. To write a file:

    a. fs.writeFileSync(filepath , content)

    b. fs.writeFile(filepath , content, callbacfnc(err))

2. To read a file:

    a. fs.readFileSync(filepath , decoder)

    b. fs.readFile(filepath , decoder, callbacfnc(err,result))


3. To append a file:

    a. fs.appendFileSync(filepath , content)

    b. fs.appendFile(filepath , content, callbacfnc(err))

these are some basic operations like read a file ,write a file , add new content to the file.

you can find many others if you click :
```js
const fs = require('fs')
fs.
```
![alt text](./assets/image.png)

you can explore each of them.

Now you maybe wondering why are there two types for each of the method like one with sync and one without
these are two diffrent types of operations Non-Blocking operations and Blocking Operations.

#### Blocking Opertions :
These are syncrounous operations which lock other process from happening and finishe this work first ptioritizing 
these task first can put CPU under perssure if a large number of Blocking or Synchronous operations start at once

e.g.: writeFileSync ,readFileSync ,appendFileSync

#### Non-Blocking Operations :
These are asynchrounous operations which waits and as soon as the tasks is completed it returns the result but it waits till the process currently going on to finish before giving the response

e.g.: writeFile ,readFile ,appendFile

Now lets see how node js process a request sychrounously and asynchrounously.

![alt text](./assets/image1.png)

This image is the basic node js architecture handliing a requets from the user on the server.

As the image you can see

For non- blocking operations the request comes and as soon as the response is read it is sent back without blocking other tasks.
![alt text](./assets/image3.png)     
In this image the out of the terminal you can see the read console log is latter once all t
he process are done and then the response is recieved

For blocking operations the request comes and suddenly  some of the process are paused cause one of the thread or cores start focusing on solving the blocking tasks.
![alt text](./assets/image2.png)    
In this image  you can see that the proces literally stops in the middle to execute the read file operations synchrounously.


And it and that is why it is recommended to use Non-Blocking operations when working with the servers and all stuff.

This my Day-2 learning of node JS.