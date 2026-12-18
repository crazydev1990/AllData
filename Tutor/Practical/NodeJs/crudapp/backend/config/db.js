//Establish Connection with NoSql Mongodb Database
const mongoose = require("mongoose");//mongoose is orm/odm for mongodb
const dbConnect = async () => {
    try 
    {
        await mongoose.connect(
            "mongodb+srv://yashmodi20271990_db_user:9X85N5So7WAmU9Mh@cluster0.hmdgu2g.mongodb.net/mydatabase"
        );
        console.log("MongoDB Connected Successfully!");
    }
    catch (error) 
    {
        console.log("Database Connection Failed:", error.message);
        throw error;
    }
};
module.exports = dbConnect;