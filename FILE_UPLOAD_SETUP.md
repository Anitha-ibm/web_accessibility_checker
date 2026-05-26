# File Upload Feature Setup Guide

## ⚠️ Important: Setup Required

The file upload feature requires installing a new package and restarting the server.

## 🔧 Setup Steps

### Step 1: Install Multer Package

Open a terminal in the `server` directory and run:

```bash
cd server
npm install multer
```

This will install the `multer` package which is required for handling file uploads.

### Step 2: Restart the Backend Server

After installing multer, you MUST restart the server:

1. **Stop the current server**:
   - Go to the terminal where the server is running
   - Press `Ctrl + C` to stop it

2. **Start the server again**:
   ```bash
   npm start
   ```

### Step 3: Test File Upload

1. Go to http://localhost:3000
2. Click on "Accessibility Checker" tab
3. Click "Upload HTML File" button
4. Select an HTML file from your computer
5. Click "Check" button

## 🐛 Troubleshooting

### Error: "Failed to check file"

**Possible causes:**

1. **Multer not installed**
   ```bash
   cd server
   npm install multer
   npm start
   ```

2. **Server not restarted**
   - Stop the server (Ctrl + C)
   - Start it again (npm start)

3. **File too large**
   - Maximum file size: 5MB
   - Try a smaller HTML file

4. **Wrong file type**
   - Only `.html` files are accepted
   - Check file extension

### Error: "Cannot find module 'multer'"

This means multer is not installed. Run:
```bash
cd server
npm install
```

### Server Console Shows Error

Check the server terminal for detailed error messages. Common issues:

- **Port already in use**: Kill the process using port 3001
- **Missing dependencies**: Run `npm install` in server directory
- **Syntax errors**: Make sure all code changes were saved

## ✅ Verification

After setup, you should see in server console:
```
🚀 Accessibility Checker API running on http://localhost:3001
```

And file upload should work without errors!

## 📝 What Gets Checked in Uploaded Files

When you upload an HTML file, the system checks:

✅ Missing alt text on images
✅ Color contrast (inline styles only)
✅ Missing form labels
✅ Keyboard accessibility

**Note**: External CSS files are not processed. For complete analysis, host the file and use URL checking.

---

Need help? Check the server console for detailed error messages!