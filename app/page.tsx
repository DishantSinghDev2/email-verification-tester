'use client'

import { useState } from 'react'
import { Mail, CheckCircle2, Loader2, ExternalLink } from 'lucide-react'

export default function Page() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [sentEmail, setSentEmail] = useState('')

  const handleSendVerification = async () => {
    if (!email.trim()) return

    setStatus('sending')
    setSentEmail(email)

    // Mock API call with delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setStatus('sent')
    setEmail('')
  }

  const handleReset = () => {
    setStatus('idle')
    setSentEmail('')
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Navigation/Header */}
      <header className="border-b border-neutral-800 py-4 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-2">
            <Mail className="w-6 h-6" />
            <h1 className="text-xl font-bold">Email Verification Tester</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          {/* Form Section */}
          {status !== 'sent' ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">
                  Test Email Verification Flows
                </h2>
                <p className="text-neutral-400 text-lg">
                  Instantly simulate sending verification emails for testing your signup and authentication flows.
                </p>
              </div>

              <div className="space-y-4 bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && email.trim()) {
                        handleSendVerification()
                      }
                    }}
                    placeholder="dev@example.com"
                    className="w-full px-4 py-3 bg-black border border-neutral-700 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
                    disabled={status === 'sending'}
                  />
                </div>

                <button
                  onClick={handleSendVerification}
                  disabled={!email.trim() || status === 'sending'}
                  className="w-full px-4 py-3 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 disabled:bg-neutral-700 disabled:text-neutral-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Test Verification'
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Success Section */
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 mx-auto text-green-500" />
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold">Verification Email Sent</h2>
                  <p className="text-neutral-400">
                    Verification email successfully sent to{' '}
                    <span className="text-white font-medium">{sentEmail}</span>
                  </p>
                </div>
              </div>

              {/* CTA Box */}
              <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-6 space-y-4">
                <p className="text-neutral-300">
                  <span className="font-semibold text-white">Need a disposable inbox to receive verification emails instantly?</span> Use a temporary email service to test your flows without cluttering your personal inbox.
                </p>

                <a
                  href="https://www.freecustom.email"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 bg-white text-black font-semibold rounded-lg hover:bg-neutral-200 transition-colors w-full justify-center"
                >
                  Open FreeCustom.Email
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <button
                onClick={handleReset}
                className="w-full px-4 py-3 border border-neutral-700 text-white rounded-lg hover:bg-neutral-900 transition-colors"
              >
                Send Another Test
              </button>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-16 space-y-6 border-t border-neutral-800 pt-12">
            <h3 className="text-2xl font-bold">Why Use Temporary Email for Testing?</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: 'Test Signup Flows',
                  description: 'Verify that your email verification process works correctly at every step.',
                },
                {
                  title: 'Avoid Personal Email',
                  description: 'Keep your inbox clean and separate testing emails from real messages.',
                },
                {
                  title: 'Automate QA Workflows',
                  description: 'Use temporary emails in automated testing to validate authentication systems.',
                },
              ].map((item, i) => (
                <div key={i} className="border border-neutral-800 rounded-lg p-4 space-y-2">
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-neutral-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-800 py-6 px-4 mt-12">
        <div className="max-w-2xl mx-auto text-center text-sm text-neutral-400">
          <a
            href="https://www.freecustom.email"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Free Temporary Email →
          </a>
        </div>
      </footer>
    </div>
  )
}
