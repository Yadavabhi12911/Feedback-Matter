import { getServerSession } from "next-auth";
import UserModel from "@/models/User";
import connectDb from "@/lib/dbConnect";
import { User } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/options";


export async function POST(request: Request) {
    await connectDb()
    const session = await getServerSession(authOptions)
    const user = session?.user

    if (!session || !session.user) {
        return Response.json({
            success: false,
            message: " Not Authenticated"
        },
            {
                status: 401
            })
    }


    const userId = user?._id

    const { acceptMessages } = await request.json()
    try {

     const updatedUser = await UserModel.findByIdAndUpdate(
            userId,
            {
                isMessageAccepting: acceptMessages
            },
            { new : true}
        )

        if( !updatedUser){
            return Response.json({
            success: false,
            message: " failed to update user status to accept messages"
        },
            {
                status: 401
            })
        }

        return Response.json({
            success: true,
            message: "Message acceptance status updated successfully",
            updatedUser
        },
            {
                status: 200
            })

    } catch (error) {
        console.log(" failed to update user status to accept messages");

        return Response.json({
            success: false,
            message: " failed to update user status to accept messages"
        },
            {
                status: 500
            })
    }
}

export async function GET( request: Request){
    await connectDb()

    const session = await getServerSession(authOptions)

    const user = session?.user

    if(! session || !session.user){
        return Response.json({
            success: false,
            message: "Not Authenticated"
        },
            {
                status: 500
            })
    }

    const userId = user?._id

   try {
     const newUser = await UserModel.findById(userId)
     if(!newUser){
         return Response.json({
             success: false,
             message: "user not found !"
         },
             {
                 status: 404
             })
     }
 
 
     return Response.json({
             success: true,
             isAcceptingMessages: newUser.isMessageAccepting
         },
             {
                 status: 200
             })
   } catch (error) {
    console.log("error in getting message accepting status");
    
      return Response.json({
            success: false,
            message: "user not found !"
        },
            {
                status: 404
            })
   }

}