import * as Sentry from "@sentry/nextjs";

// Never send personal data (enquiries, phone numbers, emails) to Sentry.
Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpBodies: [],
    urlQueryParams: false,
    databaseQueryData: false,
  },
  tracesSampleRate: 0.1,
  environment: process.env.NODE_ENV,
});
