## Day-1 of NodeJS

Node js is a runtime enviourment for javascript and is used to run js on servers using node.

Node is made of combination of the v8 Engine (used by chromium) and C++ so that it can communicate with directories and files.
Now that i mentioned thet it uses v8 engine but not completely,instead the DOM manipulation and window functions are removed.


npm is the node package manager which is used to install diffrent libraries and tools which can be used by the node enviourment and the developer.

Before starting a project we write package.json file which contains all the dependency and script and meta data about the projects like the project name , descriptions etc.

![alt text](./assets/image-1.png)

The above image in an example of how to create a package.json file and the file will be automatically created with this details filled in.
and eventually update itself when you install a new package or library for use
You can also add custom scripts to the scripts part in the file like.

```js
 "scripts": {
    "i": "whoami"
  }

```
so when you add this to the scripts in package.json you will get something liek this as output.

![alt text](./assets/image-2.png)

This can help you to run scripts before running the project to do some repetetive background tasks like connecting to the database and stuffs.
This is very useful when you make a production grade project.

Then i learned about modules and exports and how node modules is used.
so i started by creating a separate file for math functions and tried running on the main.py and the output is below showing all the how it imports and exports are used
![alt text](./assets/image-3.png)

if you use require like

```js
const var1 = require("module_name")

```
then node will look inside the node_modules for the module name 

else if use require like this

```js
const var2 = require("./module_name")
```
then node looks for the filename in the current directory
and there are variouis ways of exporting file and modules 
like for example

```js
// type - commonjs
module.export = {functionnames,...}
// or
export.functioname = ()=>{};
// type -modules 
export {functionnames}
```

this are various ways in which functions or variables can be exported.



This was my Day-1 of learning node-js


