import mongoose, { Schema, Document } from "mongoose";

export interface Message extends Document{
    content: string;
    createdAt: Date;

}

const MessageSchema: Schema<Message> = new Schema({
    content: { type: String, required: true },
    createdAt: { type: Date, required: true, default: Date.now },
})

export interface User extends Document{
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiresAt: Date;
    isVerified: boolean;
    isAcceptingMessages: boolean;
    messages: Message[];
}

const UserSchema: Schema<User> = new Schema({
    username: {
         type: String,
          required: [true, "Username is required"],
          trim: true,
           unique:true,
            // lowercase:true,
            //  minlength: [3, "Username must be at least 3 characters long",],
            //   maxlength: [15, "Username must be at most 15 characters long"]
             },
    email: {
         type: String,
         required: [true, "Email is required"],
         unique: true,
        //  regex for email validation
         match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
        },
    password: {
         type: String, 
         required: [true, "Password is required"],
         },
    verifyCode: {
         type: String, 
         required: [true, "Verify code is required"],
         },
    verifyCodeExpiresAt: {
         type: Date,
          required: [true, "Verify code expires at is required"],
        //    default: Date.now,
        //     expires: "10m"
         },
    isVerified: {
         type: Boolean,
        //   required: [true, "Is verified is required"],
           default: false
         },
    isAcceptingMessages: {
         type: Boolean,
        //   required: [true, "Is accepting messages is required"],
           default: true
         },
    messages: [MessageSchema]
})

export const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema);