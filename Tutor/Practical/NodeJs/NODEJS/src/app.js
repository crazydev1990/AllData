// // const http = require("http")

// // const port = 7777
// // const hostName = "127.0.0.1"
// // const server = http.createServer((req, res) => {
// //     res.write({
// //         name: "abc"
// //     })
// //     res.end();

// // })
// // server.listen(port, hostName, () => {
// //     console.log(`Server is running on http://${hostName}:${port}`);
// // })


// const http = require("http");
// const fs = require("fs")

// const port = 7777;
// const hostName = "127.0.0.1";

// const index = fs.readFileSync("index.html", "utf-8")

// const server = http.createServer((req, res) => {

//     res.setHeader("Content-Type", "text/html");

//     // res.write();

//     // res.end(JSON.stringify({
//     //     name: "abc",
//     //     age: 23,
//     //     phone: 4739423,
//     //     address: "pune"

//     // }));
//     res.end(index)

// });

// server.listen(port, hostName, () => {
//     console.log(`Server is running on http://${hostName}:${port}`);
// });


const express = require('express');
const app = express()

const port = 3000
const hostName = "127.0.0.1";

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/about', (req, res) => {
    res.send('i am from about page')
})
// app.get('/userprofile', (req, res) => {
//     res.send('i am from about page')
// })
router.get("/about", controller)

// app.post('/create', (req, res) => {

//     res.send('i am from about page')
// })
// app.post('/register', (req, res) => {

//     res.send('i am from about page')
// })
// app.post('/login', (req, res) => {

//     res.send('i am from about page')
// })
// app.patch('/update', (req, res) => {
//     res.send('i am from about page')
// })
// app.delete('/delete', (req, res) => {
//     res.send('i am from about page')
// })

app.listen(port, hostName, () => {
    //   console.log(`Example app listening on port ${port}`)
    console.log(`Server is running on http://${hostName}:${port}`);
})