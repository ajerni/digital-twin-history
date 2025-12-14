# 🤖 Twin Chats Archive

A beautiful, password-protected web interface for viewing and filtering chat conversations from Andi's Digital Twin on [www.andreaserni.com](https://andreaserni.com).

## ✨ Features

- **🔐 Password Protection** - Secure access with PHP session-based authentication
- **📊 Conversation Display** - Beautiful, modern UI for viewing chat histories
- **🔍 Advanced Filtering** - Search by content, filter by date range
- **📅 Smart Sorting** - Conversations automatically sorted by most recent
- **💬 Message Formatting** - Markdown support with proper styling
- **📱 Responsive Design** - Works perfectly on desktop and mobile devices
- **🎨 Modern UI** - Gradient backgrounds, smooth animations, and clean design

## 🚀 Quick Start

### Prerequisites

- PHP 7.4 or higher
- Web server (Apache, Nginx, or PHP built-in server)
- Access to the n8n webhook endpoint

### Installation

1. **Clone or download this repository**

2. **Set up password protection** (see [Password Setup](#password-setup) below)

3. **Configure the API endpoint** (if needed)
   - Edit `api.php` to update the webhook URL and API key

4. **Deploy to your web server**
   - Upload all files to your web server
   - Ensure PHP sessions are enabled

## 🔐 Password Setup

### Step 1: Generate Password Hash

**Option A: Web Browser (Recommended)**
1. Visit `generate_hash.php` in your browser
2. Enter your desired password
3. Copy the generated hash

**Option B: Command Line**
```bash
php generate_hash_cli.php
```
Enter your password when prompted and copy the generated hash.

### Step 2: Configure Password

1. Open `config.php`
2. Find the line: `$passwordHash = '';`
3. Replace with: `$passwordHash = 'YOUR_GENERATED_HASH_HERE';`
4. Save the file

### Step 3: Secure Your Files

- Ensure `config.php` is in `.gitignore` (already included)
- Optionally delete or protect `generate_hash.php` after setup
- Make sure `config.php` is not publicly accessible

## 📁 Project Structure

```
twinchats/
├── index.html              # Main HTML file
├── global.css              # Stylesheet
├── logic.js                # Frontend JavaScript logic
├── api.php                 # PHP proxy for n8n webhook (protects API key)
├── login.php               # Login handler
├── check_auth.php          # Authentication status checker
├── config.php              # Configuration file (password hash)
├── generate_hash.php        # Web-based password hash generator
├── generate_hash_cli.php   # CLI password hash generator
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🎯 Usage

### Accessing the Archive

1. Navigate to `index.html` in your browser
2. Enter your password on the login screen
3. Browse and filter conversations

### Filtering Conversations

- **Search**: Type in the search box to find conversations containing specific text
- **Date Range**: Use "From date" and "To date" to filter by time period
- **Clear Filters**: Click "Clear Filters" to reset all filters
- **Hide/Show All**: Toggle visibility of all conversation messages

### Features

- **Auto-sort**: Conversations are automatically sorted by most recent message
- **Collapsible**: Click "Show/Hide" on individual conversations to expand/collapse
- **Statistics**: View total conversations, messages, and visible count
- **Session Management**: Sessions expire after 1 hour of inactivity

## 🔒 Security Features

- **Password Hashing**: Uses PHP's `password_hash()` with bcrypt
- **Session Management**: Secure PHP sessions with automatic expiration
- **Session Regeneration**: Session ID regenerated on login
- **Protected API**: API endpoint requires authentication
- **Secure Headers**: Proper content-type and security headers

## 🛠️ Configuration

### API Configuration

Edit `api.php` to configure:
- Webhook URL: `$webhookUrl`
- API Key: `$apiKey`

### Session Configuration

Edit `config.php` to adjust:
- Session lifetime: `$sessionLifetime` (default: 3600 seconds = 1 hour)

## 📝 Notes

- The application uses PHP sessions for authentication
- Sessions expire after the configured lifetime
- If your session expires, you'll be redirected to the login screen
- The API key is stored server-side in `api.php` and never exposed to the frontend

## 🐛 Troubleshooting

### Login not working
- Check that `config.php` has a valid password hash
- Ensure PHP sessions are enabled on your server
- Check server error logs for PHP errors

### Conversations not loading
- Verify the webhook URL and API key in `api.php`
- Check that the n8n webhook is accessible
- Check browser console for JavaScript errors

### Session expires too quickly
- Adjust `$sessionLifetime` in `config.php`
- Check server session configuration

## 📄 License

This project is for personal use.

## 👤 Author

Andreas Erni - [www.andreaserni.com](https://andreaserni.com)

---

**Note**: Remember to keep `config.php` secure and never commit it to version control!

