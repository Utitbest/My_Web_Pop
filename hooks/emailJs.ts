import { useState } from "react"
import emailjs from "emailjs-com"
import { toast } from "react-toastify"

interface FormData {
  name: string
  email: string
  message: string
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
  console.error("Missing EmailJS env vars. Check .env.local")
}

type SendEmailFn = (formData: FormData, onSuccess?: () => void) => Promise<void>

export function useEmail() {
  const [loading, setLoading] = useState(false)

  const sendEmail: SendEmailFn = async (formData, onSuccess) => {
    setLoading(true)
    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY!
      )
      toast.success("Message sent successfully ✅")
      if (onSuccess) onSuccess() 
    } catch (err: any) {
      toast.error("Failed to send message ❌")
      console.error("Error sending email:", err.text)
    } finally {
      setLoading(false)
    }
  }

  return { sendEmail, loading }
}
