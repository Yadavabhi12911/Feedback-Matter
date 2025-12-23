import { getServerSession } from "next-auth";
import UserModel from "@/models/User";
import connectDb from "@/lib/dbConnect";
import { authOptions } from "../auth/[...nextauth]/options";
import mongoose from "mongoose";


export async function GET(request: Request) {
    await connectDb()
    const session = await getServerSession(authOptions)

    const user = session?.user

    if (!session || !session.user) {
        return Response.json({
            success: false,
            message: "Not Authenticated"
        },
            {
                status: 500
            })
    }

    //? here user id present in string format and here in next step we need to use aggregation , convert the id to mongoose Obj Id 

    const userId = new mongoose.Types.ObjectId(user?._id)



    try {
        const user = await UserModel.aggregate([
            { $match: { id: userId } },
            { $unwind: '$messages' },
            { $sort: { 'messages.createdAt': -1 } },
            { $group: { _id: "$_id", messages: { $push: "$messages" } } }
        ])

        if (!user || user.length === 0) {
            return Response.json({
                success: false,
                message: "User not found"
            },
                {
                    status: 401
                })
        }

        return Response.json({
            success: true,
            messages: user[0].messages
        },
            {
                status: 200
            })
    } catch (error) {
        console.log("error while getting messages", error);

        return Response.json({
            success: false,
            message: "error while sending message"
        },
            {
                status: 500
            })
    }
}