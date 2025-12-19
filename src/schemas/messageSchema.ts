
import {z} from 'zod'

export const acceptMessage  = z.object({
    content: z
    .string()
    .min(5, "content must be of 10 characters ")
    .min(300, "content must be less than 300 characters ")
   
})