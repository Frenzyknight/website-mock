import { twoFactorClient } from "better-auth/plugins"
import { createAuthClient } from "better-auth/react" // make sure to import from better-auth/react
import { toast } from "sonner";
 
export const client =  createAuthClient({
    //you can pass client configuration here
    baseURL: process.env.BETTER_AUTH_URL || "",
    plugins: [
        twoFactorClient({
            onTwoFactorRedirect() {
				window.location.href = "/two-factor";
			},
        })
    ],
    fetchOptions: {
        onError(e) {
            if(e.error.status === 401) {
                toast.error("Too many requests. Please try again later.")
            }
        }
    }

})
export const { signIn, signUp, signOut, useSession, twoFactor } = client;