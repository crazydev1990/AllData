const express = require('express');
const app = express();
const port = 3000;
const db=require('./config/db');
const model=require('./models/userSchema');
const dbconnect = require('./config/db');
const hostName="127.0.0.1";

const cors = require('cors');
app.use(cors());//to solve port issue for react n nodejs connect

app.use(express.json());
//middleware to return data passed with request body in response in object format

//routes
//get Api
app.get('/', async(req, res) => {
    try
    {
    const userData=await model.find();
    res.status(200).json({
            statusCode: 200,
            success: true,
            message: "Users Object data fetched successfully",
            data: userData
        });
    //res.send('Hello World!')
    }catch(err){
        res.status(500).json({
            statusCode: 500,
            success: false,
            message: "Error in fetching user object data",
            error: err
        });
    }
});

//post Api
app.post('/createUser', async(req, res) => {
    try
    {
    //const newUser=new model(req.body);//form data passed
    const newUser=new model({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password,
        age:req.body.age,
        city:req.body.city,
        skills:req.body.skills
    });
    const userData=await newUser.save();
    res.status(201).json({
            statusCode: 201,
            success: true,
            message: "new User object created successfully",
            data: userData
        });
    }
    catch(err)
    {
        res.status(400).json({
            statusCode: 400,
            success: false,
            message: "Error while creating user",
            error: err
        });
    }
})
//call server
// પહેલા DB કનેક્ટ કરો અને પછી જ સર્વર ચાલુ કરો
const startServer = async () => {
    try 
    {
        await dbconnect(); // 1. first wait for db connection esablished        
        app.listen(port,hostName, () => { // 2. start server after db connection established
            console.log(`Server running on http://${hostName}:${port}`);
        });
    } 
    catch (error) 
    {
        console.error("Failed to start server:", error);
    }
};
startServer();
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })