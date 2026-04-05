# AuthUi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.6.

## Email Configuration

This application sends login success notifications via email using EmailJS.

### Setup EmailJS

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your EmailJS credentials:
   - Public Key
   - Service ID
   - Template ID

### Configure EmailJS in Code

Update the configuration file `src/app/config/emailjs.config.ts` with your EmailJS credentials:

```typescript
export const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'your_actual_public_key', // From EmailJS dashboard
  SERVICE_ID: 'your_service_id', // Your email service ID
  TEMPLATE_ID: 'your_template_id' // Your email template ID
};
```

### Email Template Setup

Create an email template in EmailJS with the following variables:
- `{{to_email}}` - Recipient email
- `{{to_name}}` - Recipient name
- `{{subject}}` - Email subject
- `{{message}}` - HTML email content

### Email Content
The login success email includes:
- Professional greeting
- Login confirmation
- Timestamp
- Security recommendations
- Contact information

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
