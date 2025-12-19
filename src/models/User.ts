
import mongoose, { Schema, Document } from "mongoose";


export interface Message extends Document {
    content: string;
    createdAt: Date
}

const MessageSchema: Schema<Message> = new Schema({
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})


export interface User extends Document {
    userName: string,
    email: string,
    password: string,
    verifyCode: string,
    verifyCodeExpiry: Date,
    isVerified: boolean,
    isMessageAccepting: boolean,
    messages: Message[]
}

const UserSchema: Schema<User> = new Schema({
    userName: {
        type: String,
        required: [true, "UserName is required"],
        unique: true,
        trim: true,
        index: 1
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/.+\@.+\..+/, "please used a valid email address"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "minimun lenght should be 8"]
    },
    verifyCode: {
        type: String,
        required: [true, "verifyCode is required"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "verifyCode Expiry is required"],
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isMessageAccepting: {
        type: Boolean,
        default: true
    },
    messages: [MessageSchema]
})

 const UserModel = ( mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema)

 export default UserModel



//! ---> () check if already present --> if yes then bring using models with typeScript 
//! --> second creating first time  