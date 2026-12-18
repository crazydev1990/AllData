//simple script to send local file on server synchronously
//create n put contents in new file
const fs=require('fs');
fs.writeFileSync('index.html','<h1>hello world</h1>')
//read file synchronously
const content=fs.readFileSync('index.html','utf-8')
console.log(content)
console.log(content.toString())
//append data to file
fs.appendFileSync('index.html','<h2>hello world</h2>')
//read file synchronously
const content1=fs.readFileSync('index.html','utf-8')
console.log(content1)
console.log(content1.toString())
//rename file
fs.renameSync('index.html','index1.html')
//delete file
fs.unlinkSync('index1.html')