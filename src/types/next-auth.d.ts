
import "next-auth"
import { DefaultSession } from "next-auth"

declare module 'next-auth' {
    interface User {
        _id: string,
        isVerified: boolean,
        isAcceptingMessages?: boolean,
        username: string
    }
    interface Session {
        user: {
            _id: string,
            isVerified: boolean,
            isAcceptingMessages?: boolean,
            username: string
        } & DefaultSession['user']
    }
}

//? second way to write this interface

declare module 'next-auth/jwt' {
    interface JWT {
        _id: string,
        isVerified: boolean,
        isAcceptingMessages?: boolean,
        username: string
    }
}



//!  DefaultSession['user']
//? in default session one key always present which is user 

