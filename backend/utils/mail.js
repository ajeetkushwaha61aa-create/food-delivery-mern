 
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendOtpMail = async (to, otp) => {
  return await resend.emails.send({
    from: "Foodio <onboarding@resend.dev>",
    to,
    subject: "Reset Your Password",
    html: `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
  });
};

export const sendDeliveryOtpMail = async (user, otp) => {
  return await resend.emails.send({
    from: "Foodio <onboarding@resend.dev>",
    to: user.email,
    subject: "Delivery OTP",
    html: `<p>Your delivery OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
  });
};
