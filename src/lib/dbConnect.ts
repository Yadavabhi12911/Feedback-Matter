
import mongoose from "mongoose";

type ConnectionObject = {
    isConnected? : number
}

const connection :  ConnectionObject = {}


async function connectDb(): Promise<void>{

    //! check is already db connection exist or not
    if( connection.isConnected){
       console.log("Already Connected to Database ");
       return  
    }

    try {
       const db =  await mongoose.connect(process.env.MONGODB_URI || "" )
       connection.isConnected = db.connections[0].readyState

       console.log("Db Connected Successfully ✌️");
       
    } catch (error) {
        console.log("DatabseConnection failed ", error);
        
       process.exit(1) 
    }
}


export  default connectDb


