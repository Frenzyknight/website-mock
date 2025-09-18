import { betterAuth} from "better-auth"
import { createPool } from "mysql2/promise";
 import { twoFactor } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
export const auth = betterAuth({
  appName: "Authentication",
  plugins: [
    twoFactor(),
    nextCookies(),
  ],
  database: createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "authentication",
  }),
  emailAndPassword: {
    enabled: true,
  },
  // advanced: {
  //   defaultCookieAttributes: {
  //     secure: true,
  //     httpOnly: true,
  //     sameSite: "strict",
  //     partitioned: true,
  //   },
  //   useSecureCookies: true,
  // }
});