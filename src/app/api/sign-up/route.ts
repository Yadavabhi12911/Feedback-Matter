
import connectDb from "@/lib/dbConnect";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";

import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";




export async function POST(request: Request) {
    await connectDb()

    try {
        const { username, email, password } = await request.json()

        const existingUserVerifiedByUsername = await UserModel.findOne({ username, isVerified: true })

        if (existingUserVerifiedByUsername) {
            return Response.json({
                success: false,
                message: "user already register with this username "
            },
                {
                    status: 400
                })
        }

        const existingUserByEmail = await UserModel.findOne({ email })

        const verifyCode = Math.floor(10000 + Math.random() * 90000).toString()

//! ----> checking if user already register with email and if verified with otp or not 
        if (existingUserByEmail) {

         if( existingUserByEmail.isVerified){
              return Response.json({
                success: false,
                message: "user already register with this email "
            },
                {
                    status: 400
                })
         }else{
            
            const hashPassword = await bcrypt.hash(password, 10)
            existingUserByEmail.password = hashPassword
            existingUserByEmail.verifyCode = verifyCode
            existingUserByEmail.verifyCodeExpiry = new Date( Date.now() + 3600000)

            await existingUserByEmail.save()

            const expiryDate = new Date()
            expiryDate.setHours( expiryDate.getHours() + 1)

           
         }


        } else {
            const hashPassword = await bcrypt.hash(password, 10)

            const expiryDate = new Date()
            expiryDate.setHours(expiryDate.getHours() + 1)

         const newUser =  new UserModel({
                userName: username,
                email,
                password: hashPassword,
                verifyCode,
                verifyCodeExpiry: expiryDate,
                isVerified: false,
                isMessageAccepting: true,
                messages: []
            })

            await newUser.save()

        }

        //!----->  sending verification email

        const verificationResponse = await sendVerificationEmail(
           email,
           username,
          verifyCode
        )

        if( !verificationResponse.success){
            return Response.json({
                success:false,
                message: verificationResponse.message,
            }, { status: 500})
        }
          return Response.json({
                success:true,
                message: "User registered successfully , please verify your email",
            }, { status: 201})


    } catch (error) {
        console.error("error while registering user", error);

        return Response.json(
            {
                success: false,
                message: "Error registering user"
            },
            {
                status: 500
            }
        )

    }
}