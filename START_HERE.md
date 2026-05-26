# 🚀 START HERE - Quick Start Guide

## Welcome to the Accessibility Checker! 👋

This guide will get you up and running in **5 minutes**.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Get Your FREE Gemini API Key (2 minutes)

1. **Visit**: https://makersuite.google.com/app/apikey
2. **Sign in** with your Google account
3. **Click** "Create API Key"
4. **Copy** the generated key (starts with `AIzaSy...`)

### Step 2: Add API Key to Configuration (1 minute)

1. **Open** the file: `accessibility-checker/server/.env`
2. **Replace** `your_gemini_api_key_here` with your actual key:
   ```env
   GEMINI_API_KEY=AIzaSy...your_actual_key_here
   ```
3. **Save** the file

### Step 3: Run the Application (2 minutes)

**Open TWO terminals:**

**Terminal 1 - Backend:**
```bash
cd accessibility-checker/server
npm start
```
Wait for: `🚀 Accessibility Checker API running on http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd accessibility-checker/client
npm run dev
```
Wait for: `➜  Local:   http://localhost:3000/`

**Open Browser:** http://localhost:3000

---

## 🎯 Test It Out!

1. **Enter URL**: Type `https://example.com`
2. **Click "Check"**: Wait 10-20 seconds
3. **View Results**: See accessibility issues and AI suggestions!

---

## 📚 Need More Help?

- **Detailed Setup**: Read `HOW_TO_RUN.md`
- **Features**: Read `FEATURES.md`
- **Full Documentation**: Read `README.md`
- **Troubleshooting**: Check `HOW_TO_RUN.md` troubleshooting section

---

## ✅ What You'll Get

- ✨ **Missing Alt Text Detection** - Find images without descriptions
- 🎨 **Color Contrast Analysis** - Check WCAG compliance
- 🏷️ **Form Label Verification** - Ensure inputs are labeled
- ⌨️ **Keyboard Accessibility** - Check keyboard navigation
- 🤖 **AI-Powered Suggestions** - Get intelligent fix recommendations
- 📝 **Corrected HTML** - Copy ready-to-use fixed code

---

## 🆘 Quick Troubleshooting

**Backend won't start?**
- Check if you added the API key to `.env`
- Make sure you're in the `server` directory

**Frontend won't start?**
- Make sure you're in the `client` directory
- Check if port 3000 is available

**"No response from server"?**
- Ensure backend is running (Terminal 1)
- Visit http://localhost:3001/api/health to verify

---

## 🎉 You're Ready!

Once both servers are running and you see the interface in your browser, you're all set!

**Happy accessibility testing!** 🚀

---

**Next**: Try scanning different websites and explore all the features!