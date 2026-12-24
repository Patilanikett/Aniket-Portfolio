import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import WPStatusBar from '@/components/wp/WPStatusBar';
import { getPortfolioContactError, getPortfolioMailtoUrl, sendPortfolioContact } from '@/lib/portfolioContact';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const WPContact = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SendStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 5) {
      setStatus('error');
      setErrorMessage('Please write a message with at least 5 characters.');
      return;
    }
    setStatus('sending');

    try {
      await sendPortfolioContact({ name, email, message });
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Portfolio contact form error:', error);
      setErrorMessage(getPortfolioContactError(error));
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-wp-bg text-wp-text flex flex-col">
      <WPStatusBar />
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 pt-5 pb-10">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-sm text-wp-text/70 hover:text-wp-text mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="bg-wp-chrome border border-wp-text/10 rounded-lg p-5 sm:p-7 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-lg bg-wp-teal/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-wp-accent" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-wp-text/50">Get in touch</p>
              <h1 className="text-2xl font-semibold">Contact Aniket</h1>
            </div>
          </div>
          <p className="text-sm text-wp-text/65 mb-6">
            Have an opportunity, a project idea, or a question? Send me a message.
          </p>

          {status === 'success' && (
            <div role="status" className="flex items-start gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 mb-5 text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
              <p>Your message was sent successfully. Thank you for reaching out!</p>
            </div>
          )}

          {status === 'error' && (
            <div role="alert" className="rounded-md border border-red-500/40 bg-red-500/10 p-3 mb-5 text-sm">
              <p>{errorMessage}</p>
              <a className="inline-block mt-2 font-semibold underline" href={getPortfolioMailtoUrl({ name, email, message })}>
                Open your email app with this message
              </a>
            </div>
          )}

          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium mb-1">Your name</label>
              <input
                id="contact-name"
                name="from_name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-md border border-wp-text/20 bg-wp-bg px-3 py-2 text-sm outline-none focus:border-wp-accent"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium mb-1">Email address</label>
              <input
                id="contact-email"
                name="from_email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-wp-text/20 bg-wp-bg px-3 py-2 text-sm outline-none focus:border-wp-accent"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium mb-1">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Write your message..."
                rows={5}
                minLength={5}
                className="w-full rounded-md border border-wp-text/20 bg-wp-bg px-3 py-2 text-sm outline-none resize-y focus:border-wp-accent"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-wp-accent px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          <p className="text-xs text-wp-text/55 mt-5 text-center">
            Or email me at <a className="underline font-medium" href="mailto:patilaniket7757@gmail.com">patilaniket7757@gmail.com</a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default WPContact;
