const{MongoClient}=require("mongodb");
const url="mongodb+srv://knaresh060_db_user:uMLvacuuUIXxtptI@cluster0.q3echix.mongodb.net";
const client=new MongoClient(url);
let database="sample_mflix";
async function connectdb()
{
try{
await client.connect();
console.log("Mongo db connected");
return client.db(database);
}
catch(error){
    console.log(error);
    throw error;
}
}
module.exports=connectdb;