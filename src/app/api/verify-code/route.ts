import connectDb from "@/lib/dbConnect";
import UserModel from "@/models/User";



export async function POST(request: Request) {
    await connectDb()

    try {
        const { username, code } = await request.json()
        const user = await UserModel.findOne({ userName: username })
  
        
        if (!user) {
            return Response.json(
                {
                    success: false,
                    message: "user not found"
                },
                {
                    status: 500
                }
            )
          
            
        }
    

        const isCodeValid = user.verifyCode === code
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date()

         

        if (isCodeValid && isCodeNotExpired) {
            user.isVerified = true
            user.save()
            return Response.json(
                {
                    success: true,
                    message: "Account verified successfully"
                },
                {
                    status: 200
                }
            )

        } else if (!isCodeNotExpired) {
            return Response.json(
                {
                    success: false,
                    message: "verification code expired , please sign up again to get a new code"
                },
                {
                    status: 400
                }
            )
        } else {
            return Response.json(
                {
                    success: false,
                    message: "wrong verification code"
                },
                {
                    status: 400
                }
            )
        }

    } catch (error) {
        console.error("error verifying user", error)
        return Response.json(
            {
                success: false,
                message: "error verifying user"
            },
            {
                status: 500
            }
        )
    }
}

