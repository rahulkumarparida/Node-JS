const fs = require('fs')

// fs.mkdirSync("file_handling_dir")

// fs.writeFileSync("./file_handling_dir/test.txt", `This is me testing a file and saying Hey!!\n`)

// fs.appendFileSync("./file_handling_dir/test.txt","Hii am Rahul this is from append file.\n")

// and tons of operations you can check by clickin on fs. and the scrolldown the tab to see the operations




console.log("1st")
// const res = fs.readFileSync("./file_handling_dir/test.txt","utf-8")
// console.log("result: ",res);

const res = fs.readFile("./file_handling_dir/test.txt","utf-8" , (err,result)=>{
    console.log(result)
})

console.log("2nd")















