const dbconn=require('mongoose')
const dbconnect=async()=>{
    try
    {
      await dbconn.connect('mongodb+srv://yashmodi20271990_db_user:9X85N5So7WAmU9Mh@cluster0.hmdgu2g.mongodb.net/')
      console.log('MongoDB Connected Successfully!');
    }
    catch(err)
    {
        console.error('MongoDB Connection Failed:', err.message);
        process.exit(1); // જો DB કનેક્ટ ન થાય તો સર્વર બંધ કરી 
    }
}
module.exports=dbconnect