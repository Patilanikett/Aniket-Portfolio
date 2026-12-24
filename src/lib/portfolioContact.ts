import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

export interface PortfolioContactPayload {
  name?: string;
  email: string;
  message: string;
}

export function getPortfolioMailtoUrl({ name, email, message }: PortfolioContactPayload) {
  const subject = 'Portfolio contact from ' + (name?.trim() || 'Website visitor');
  const body = `Name: ${name?.trim() || 'Not provided'}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`;
  return `mailto:patilaniket7757@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function sendPortfolioContact({ name, email, message }: PortfolioContactPayload) {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error('The contact service is not configured. Add the three VITE_EMAILJS values to .env.local and restart the development server.');
  }

  const senderName = name?.trim() || 'Portfolio Visitor';
  const senderEmail = email.trim();
  const cleanMessage = message.trim();

  if (!senderEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (cleanMessage.length < 5) {
    throw new Error('Please enter a message with at least 5 characters.');
  }

  return emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      title: 'New Contact from Aniket Patil Portfolio',
      name: senderName,
      from_name: senderName,
      user_name: senderName,
      email: senderEmail,
      from_email: senderEmail,
      user_email: senderEmail,
      reply_to: senderEmail,
      message: cleanMessage,
      time: new Date().toLocaleString(),
    },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
}

export function getPortfolioContactError(error: unknown) {
  const emailError = error as { status?: number; text?: string; message?: string };
  const status = emailError?.status;

  if (status === 400) {
    return 'EmailJS rejected the request. Please check that your EmailJS template uses the supplied name, email, and message variables.';
  }
  if (status === 401 || status === 403) {
    return 'EmailJS authorization failed. Check your EmailJS public key and allowed website domains.';
  }
  if (status === 429) {
    return 'The contact service is receiving too many requests. Please try again in a few minutes.';
  }
  if (emailError?.message) return emailError.message;
  if (emailError?.text) return emailError.text;
  return 'The message could not be sent. Check your internet connection or email me directly.';
}
