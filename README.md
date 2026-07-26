# QuickDesk Outbound Mailer API

A RESTful backend service for QuickDesk's internal cold email platform. Send email campaigns via Amazon SES by uploading recipient CSVs.

## Setup

1. Copy the environment file and fill in your SES credentials:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

## API Endpoints

### POST /api/v1/mail/send

Send an email campaign to CSV recipients.

**Content-Type:** `multipart/form-data`

**Fields:**

| Field        | Type   | Required | Description                         |
|-------------|--------|----------|-------------------------------------|
| csv         | file   | Yes      | CSV file with recipient emails      |
| subject     | string | Yes      | Email subject line                  |
| html        | string | Yes      | HTML email body                     |
| senderName  | string | Yes      | Display name for the sender         |
| senderEmail | string | Yes      | Sender email address                |
| replyTo     | string | Yes      | Reply-To email address              |
| batchSize   | number | No       | Emails per batch (default: 25)      |
| delay       | number | No       | Delay between batches in ms (default: 1000) |

**CSV Format:**

```csv
email
john@example.com
mary@example.com
```

or with optional name column:

```csv
email,name
john@example.com,John
mary@example.com,Mary
```

**Success Response (200):**

```json
{
  "success": true,
  "summary": {
    "total": 500,
    "sent": 492,
    "failed": 3,
    "skipped": 5
  },
  "failedRecipients": [
    { "email": "bad@example.com", "error": "Invalid address" }
  ],
  "skippedRecipients": [
    { "email": "invalid-email", "reason": "Invalid email format" }
  ]
}
```

**Error Response (400):**

```json
{
  "success": false,
  "message": "Missing required fields: csv, subject"
}
```

## Environment Variables

| Variable           | Required | Default | Description                  |
|-------------------|----------|---------|------------------------------|
| PORT              | No       | 3000    | Server port                  |
| SES_HOST          | Yes      | -       | SES SMTP endpoint            |
| SES_PORT          | Yes      | -       | SES SMTP port (usually 465)  |
| SES_SMTP_USERNAME | Yes      | -       | SES SMTP username            |
| SES_SMTP_PASSWORD | Yes      | -       | SES SMTP password            |
| DEFAULT_BATCH_SIZE| No       | 25      | Emails sent per batch        |
| DEFAULT_DELAY     | No       | 1000    | Delay between batches (ms)   |
