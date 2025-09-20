const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); 

try{
    
    mongoose.connect("mongodb://127.0.0.1:27017/Mydb")
      console.log("mongoos connected succesfully")

      
}catch(err){
    console.log("connection error",err)
}




const User = mongoose.model("User", new mongoose.Schema({
  email: String
}));


app.post("/", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send(user);
});

app.post("/users", async (req, res) => {
    console.log('req camed');
    
  const users = await User.find();
  const insertion = await User.insertOne({name:"sharuk khan",age:55})
  res.json({
    users,
    insertion

  });
});

app.listen(3030, () => console.log("🚀 Server running on http://localhost:3030"));
