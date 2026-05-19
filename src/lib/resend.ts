import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export const EMAIL_FROM = `${process.env.RESEND_FROM_NAME ?? "Collabify"} <${process.env.RESEND_FROM_EMAIL ?? "noreply@collabify.io"}>`;
