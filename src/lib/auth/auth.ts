import { Pool } from '@neondatabase/serverless'
import { betterAuth } from 'better-auth'
import { emailOTP } from 'better-auth/plugins'
import { sendOtpEmail } from './email'

const OTP_LENGTH = 6
const OTP_TTL_SECONDS = 300

export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      prompt: 'select_account',
    },
  },
  // Счётчики в БД: память serverless-функций не сохраняется между вызовами
  rateLimit: {
    storage: 'database',
  },
  plugins: [
    emailOTP({
      otpLength: OTP_LENGTH,
      expiresIn: OTP_TTL_SECONDS,
      sendVerificationOTP: async ({ email, otp }) => {
        await sendOtpEmail(email, otp)
      },
    }),
  ],
})
