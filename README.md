# auth-ui

Sign-in screen built with Angular 21 and PrimeNG. It works with the [auth_BE](https://github.com/sreehariradhakrishnan2000/auth_BE) API.

## Features

- Login form that calls the auth_BE API
- Separate admin and user pages, chosen by the user's role
- Route guard that checks for a stored token
- Email notification after a successful login, sent with EmailJS

## Run locally

1. Start [auth_BE](https://github.com/sreehariradhakrishnan2000/auth_BE) on port 3000.
2. Put your EmailJS Public Key, Service ID and Template ID in `src/app/config/emailjs.config.ts`. The template uses `{{to_email}}`, `{{to_name}}`, `{{subject}}` and `{{message}}`.
3. Run `npm install`, then `npm start`.
4. Open http://localhost:4200.

## Scripts

- `npm run build` builds the project
- `npm test` runs unit tests with Vitest

## Note

The route guard only checks that a token exists in the browser. This is a learning project, not a production setup.
