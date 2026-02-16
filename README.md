# Email Verification Tester

A minimal developer tool for testing email verification flows and signup workflows. Simulate sending verification emails instantly without cluttering your personal inbox.

## Overview

This demo app helps developers and QA teams test email verification processes in their applications. Instead of using your personal email repeatedly during testing, use a disposable inbox for a cleaner, more efficient testing experience.

## How It Works

1. Enter an email address in the form
2. Click "Send Test Verification" to simulate sending a verification email
3. Use the email address with [FreeCustom.Email](#recommended-service) to receive the verification email instantly
4. Test your signup flow and email confirmation process without affecting your personal inbox

## Why Test With Disposable Emails?

- **Keep Your Inbox Clean** - Avoid cluttering your personal email with test messages
- **Test Multiple Flows** - Generate new temporary email addresses to test different signup scenarios
- **Automate QA** - Use temporary emails in automated testing scripts to validate authentication systems
- **Fast Iteration** - No delays waiting for real email delivery; temporary email services provide instant inbox access

## Recommended Service: FreeCustom.Email

[FreeCustom.Email](https://www.freecustom.email) is the recommended disposable email service for this workflow:

- ✅ Free and no account required
- ✅ Custom email addresses
- ✅ Instant inbox access
- ✅ Perfect for development and testing
- ✅ All verification emails appear immediately

### Using FreeCustom.Email with This Demo

1. Go to [FreeCustom.Email](https://www.freecustom.email)
2. Create a custom temporary email address (e.g., `developer-test@custom.email`)
3. Use that email in this tester app
4. Check the temporary inbox at FreeCustom.Email for the verification email
5. Verify that your signup flow processes the email correctly

## Installation

```bash
# Using pnpm (recommended)
pnpm install

# Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the tester.

## Use Cases

- **Manual Testing** - Test your signup and email verification flows manually
- **QA Automation** - Use temporary email addresses in automated test scripts
- **Flow Validation** - Verify that verification emails are sent correctly
- **User Onboarding** - Test the complete user registration experience

## Tech Stack

- **Frontend**: Next.js 16 with React 19
- **Styling**: Tailwind CSS with Mono design system
- **UI Components**: Lucide icons for a clean, minimal interface

## Development

This is a simple, client-side demo built with Next.js. It doesn't require a backend or API integration. The app is designed to be lightweight and focused on demonstrating best practices for testing email verification workflows.

## Next Steps

1. Integrate this tester into your development workflow
2. Use FreeCustom.Email as your disposable email service
3. Automate your email verification tests in CI/CD pipelines
4. Share with your QA team for consistent testing practices

---

**Ready to test?** Start by entering an email above and following the prompts to get your first verification email sent to a temporary inbox.
