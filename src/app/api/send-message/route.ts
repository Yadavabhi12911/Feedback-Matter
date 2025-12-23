import { getServerSession } from "next-auth";
import UserModel from "@/models/User";
import connectDb from "@/lib/dbConnect";
import { Message } from "@/models/User";
import { authOptions } from "../auth/[...nextauth]/options";


export async function POST(request: Request) {
    await connectDb()
    const { username, content } = await request.json()

    try {
        const user = await UserModel.findOne({ userName: username })
        if (!user) {
            return Response.json({
                success: false,
                message: "User not found"
            },
                {
                    status: 404
                })
        }

        if (!user.isMessageAccepting) {
            return Response.json({
                success: false,
                message: "user not accepting messages "
            },
                {
                    status: 403
                })
        }

        const newMessage = { content, createdAt: new Date() }
        user.messages.push(newMessage as Message)
        await user.save()

        const user = await UserModel.findOne({ userName: username })
        if (!user) {
            return Response.json({
                success: false,
                message: "User not found"
            },
                {
                    status: 404
                })
        }

        if (!user.isMessageAccepting) {
            return Response.json({
                success: true,
                message: "message send successfully "
            },
                {
                    status: 200
                })
        }
    } catch (error) {
        console.log("error while sending message", error);

        return Response.json({
            success: false,
            message: "error while sending message"
        },
            {
                status: 500
            })
    }
}



