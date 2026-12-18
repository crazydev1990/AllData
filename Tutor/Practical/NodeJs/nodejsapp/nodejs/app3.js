// Import File System Module
const fs = require('fs');
// 1. Create File and Write Data
fs.writeFile('demo.txt', 'Hello World', (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('1. File Created Successfully');
    // 2. Read File
    fs.readFile('demo.txt', 'utf-8', (err, data) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log('2. File Data:', data);
        // 3. Append Data
        fs.appendFile('demo.txt', ' Hello World Awesome', (err) => {
            if (err) {
                console.log(err);
                return;
            }
            console.log('3. Data Appended Successfully');
            // 4. Rename File
            fs.rename('demo.txt', 'demo1.txt', (err) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log('4. File Renamed Successfully');
                // 5. Delete File
                fs.unlink('demo1.txt', (err) => {
                    if (err) {
                        console.log(err);
                        return;
                    }
                    console.log('5. File Deleted Successfully');
                });
            });
        });
    });
});
