
import {z} from 'zod'

export const userNameValidation = z
.string()
.min(3, "userName must contains 3 characters")
.max(20)


export const signUpSchema  = z.object({
    username: userNameValidation ,
    email: z.string().email({message: "Invalid email address"}),
    password: z.string().min(8, {message: "Password must be contains atleast 8 characters"})
})