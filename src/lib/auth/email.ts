import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export const sendOtpEmail = async (email: string, otp: string): Promise<void> => {
  await transporter.sendMail({
    from: `Subway Configurator <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `${otp} is your verification code`,
    text: `Your code: ${otp}\nIt expires in 5 minutes. If you didn't request it, ignore this email.`,
  })
}
