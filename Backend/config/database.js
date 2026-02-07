const mongoose = require('mongoose');

const ConnectDB =async()=>{
try{
    const con = mongoose.connect(process.env.MONGODB_URI)
    console.log(`✅ MongoDB Connected: ${con.connection.host}`);
}
catch(err){
    console.log(`MongoDB Not Connected : ${err}`)
}
}

export default ConnectDB