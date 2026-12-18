const fs = require("fs")

// fs.writeFileSync("demo.txt", "Welcome to CoreXtrime for your learnig")

// const data = fs.readFileSync("demo.txt", "utf-8")
// console.log(data);
// // console.log(data.toString());

// // fs.writeFileSync("demo.txt", "abcj dsjkfd fdsjfd fsdj fdsjf ")

// // fs.appendFileSync("demo.txt", " klsdfdfsdfkjdf fdf f dfsdfdf sdfjk sdfsdf sdfs ")

// // fs.unlinkSync("demo.txt")

// // crud

fs.writeFile("demo.txt", "hello world", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
})

fs.readFile("demo.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
        return
    } else {

        console.log(data);
    }

})

fs.appendFile("demo.txt", " sjdfksdfsdfks fsd fsdf dfdfsdf sfsd", (err, data) => {
    if (err) {
        console.log(err);
        return
    }
})

fs.unlink("demo.txt", (err, data) => {
    if (err) {
        console.log(err);
        return
    }
})

// fs.