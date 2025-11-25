# Backend Setup for Contact Form

## Overview
This project includes a Node.js/Express backend server that handles contact form submissions and sends emails via Gmail SMTP.

## Features
- Contact form API endpoint
- Email notifications sent to lunovadigital031@gmail.com
- Beautiful HTML email formatting
- Error handling and validation
- CORS enabled for frontend communication

## Environment Variables
The `.env` file contains:
```
EMAIL_USER=lunovadigital031@gmail.com
EMAIL_APP_PASSWORD=vsvj zlss lsqb fmnj
PORT=3001
```

## Running the Application

### Option 1: Run Frontend and Backend Separately
```bash
# Terminal 1 - Start backend server
npm run server

# Terminal 2 - Start frontend dev server
npm run dev
```

### Option 2: Run Both Simultaneously
```bash
npm run dev:all
```

This will start both the Vite dev server (port 5173) and the backend server (port 3001) concurrently.

## API Endpoints

### POST /api/contact
Submit a contact form message.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 555-123-4567",
  "company": "Company Name",
  "service": "ecommerce",
  "message": "Your message here"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Your message has been sent successfully! We'll get back to you within 24 hours."
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Error description"
}
```

### GET /api/health
Health check endpoint to verify the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Email Format
When someone submits the contact form, you'll receive an email at lunovadigital031@gmail.com with:
- Contact details (name, email, phone, company, service)
- The message content
- Timestamp
- Professional HTML formatting with green theme

## Troubleshooting

### Email not sending?
1. Check that the `.env` file exists with correct credentials
2. Verify Gmail app password is correct
3. Check server logs for errors

### Frontend can't connect to backend?
1. Make sure backend server is running on port 3001
2. Check that CORS is enabled
3. Verify frontend is making requests to `http://localhost:3001/api/contact`

### Port already in use?
Change the PORT in `.env` file and update the frontend API URL accordingly.

## Security Notes
- The `.env` file is in `.gitignore` and won't be committed to version control
- Gmail app password is used (not your actual password)
- CORS is configured to accept requests from your frontend
- Input validation is performed on the backend

## Production Deployment
When deploying to production:
1. Update the frontend API URL from `http://localhost:3001` to your production backend URL
2. Set environment variables on your hosting platform
3. Consider using a process manager like PM2 for the backend
4. Enable HTTPS for security
