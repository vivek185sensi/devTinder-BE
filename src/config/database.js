const mongoose=require('mongoose');

const db=async()=>   await mongoose.connect('mongodb://b26:b26@cluster0-shard-00-00.wypyj.mongodb.net:27017,cluster0-shard-00-01.wypyj.mongodb.net:27017,cluster0-shard-00-02.wypyj.mongodb.net:27017/namaste?ssl=true&replicaSet=Cluster0-shard-0&authSource=admin&appName=Cluster0');


module.exports=db

