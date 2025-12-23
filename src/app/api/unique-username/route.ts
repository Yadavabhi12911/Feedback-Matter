import connectDb from "@/lib/dbConnect";
import UserModel from "@/models/User";
import { userNameValidation } from "@/schemas/signUpSchema";
import { success, z } from "zod";


const UserNameQuerySchema = z.object({
    username: userNameValidation
})


export async function GET(request: Request) {
    await connectDb()

    try {
        const { searchParams } = new URL(request.url)

        const queryParams = {
            username: searchParams.get("username")
        }

        //! validate with zod
        const result = UserNameQuerySchema.safeParse(queryParams)


        if (!result.success) {
            const usernameErrors = result.error.format().username?._errors || []
            return Response.json(
                {
                    success: false,
                    message: usernameErrors.length > 0 ? usernameErrors.join(', ') : "Invalid query parameter"
                },
                {
                    status: 400
                }
            )
        }

        const { username } = result.data

        const verifiedUserAlreadyExist = await UserModel.findOne({ userName : username, isVerified: true })

        if(verifiedUserAlreadyExist) {
            return Response.json(
                {
                    success: false,
                    message: "username already taken"
                },
                {
                    status: 400
                }
            )
        } else {
            return Response.json(
                {
                    success: true,
                    message: "username is available"
                },
                {
                    status: 200
                }
            )
        }




    } catch (error) {
        console.error("error checking username ", error)
        return Response.json(
            {
                success: false,
                message: "error while checking username"
            },
            {
                status: 500
            }
        )
    }
}