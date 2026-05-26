
# 🎯 Accessibility Issues Explained - Simple Guide

## What Each Check Does and Why It Matters

---

## 1. 🖼️ Missing Alt Text

### What It Checks:
Your tool looks for **images that don't have alt text** (alternative text descriptions).

### Real Example:
```html
❌ BAD - No alt text:
<img src="logo.png">

✅ GOOD - Has alt text:
<img src="logo.png" alt="Company ABC Logo">
```

### Why This Matters:
**For Blind Users:**
- Blind people use **screen readers** (software that reads websites out loud)
- When a screen reader finds an image without alt text, it just says "image" or the filename
- This is confusing and unhelpful

**Example Scenario:**
- Imagine you're blind and visiting an online store
- You hear: "image, image, image, button, image"
- You have NO IDEA what products are being shown!
- With alt text, you'd hear: "Red running shoes, Blue backpack, Winter jacket"

### What Your Tool Does:
1. Finds all images on the webpage
2. Checks if they have `alt=""` attribute
3. If missing, it flags it as an issue
4. **AI suggests** what the alt text should say based on the image context

### Demo Explanation:
**Say this:** "Alt text is like a description for blind users. When someone uses a screen reader, it reads the alt text out loud so they know what the image shows. Without it, they just hear 'image' which tells them nothing."

---

## 2. 🎨 Low Contrast (Color Contrast)

### What It Checks:
Your tool checks if **text color and background color have enough contrast** (difference) to be easily readable.

### Real Example:
```css
❌ BAD - Light gray text on white background:
color: #CCCCCC;  /* Light gray */
background: #FFFFFF;  /* White */
Contrast Ratio: 1.6:1 (Too low!)

✅ GOOD - Black text on white background:
color: #000000;  /* Black */
background: #FFFFFF;  /* White */
Contrast Ratio: 21:1 (Excellent!)
```

### Visual Example:
```
❌ This is hard to read (low contrast)
   Light gray on white

✅ This is easy to read (good contrast)
   Black on white
```

### Why This Matters:
**For People With:**
- **Low vision** - Can't see faint text
- **Color blindness** - Some color combinations are invisible to them
- **Aging eyes** - Older people need higher contrast
- **Bright sunlight** - Everyone struggles with low contrast on phones outdoors

**Example Scenario:**
- You're trying to read a website on your phone in sunlight
- The text is light gray on white background
- You can barely see it - very frustrating!
- With good contrast (dark text), you can read it easily

### What Your Tool Does:
1. Finds all text on the webpage
2. Gets the text color (foreground)
3. Gets the background color
4. **Calculates the contrast ratio** using a mathematical formula
5. Compares it to WCAG standards:
   - Normal text needs **4.5:1** minimum
   - Large text needs **3:1** minimum
6. If it fails, flags it as an issue
7. **AI suggests** better color combinations

### The Math (Simple):
- Ratio of **21:1** = Perfect (black on white)
- Ratio of **4.5:1** = Minimum acceptable
- Ratio of **2:1** = Too low, hard to read

### Demo Explanation:
**Say this:** "Contrast is about how easy text is to read. If you have light gray text on a white background, it's hard to see. The tool calculates a contrast ratio - it needs to be at least 4.5:1. If it's lower, the AI suggests better colors that are easier to read."

---

## 3. 🏷️ Missing Labels (Form Labels)

### What It Checks:
Your tool looks for **form input fields that don't have labels** telling users what to enter.

### Real Example:
```html
❌ BAD - No label:
<input type="text" name="email">
(User sees just an empty box - what should I type?)

✅ GOOD - Has label:
<label for="email">Email Address:</label>
<input type="text" id="email" name="email">
(User sees "Email Address:" next to the box)
```

### Visual Example:
```
❌ Without Label:
   [____________]  ← What do I type here?

✅ With Label:
   Email Address: [____________]  ← Clear!
```

### Why This Matters:
**For Blind Users:**
- Screen readers read the label out loud
- Without a label, they hear "edit text" - no idea what to enter
- With a label, they hear "Email Address, edit text" - clear!

**For Everyone:**
- Labels make forms easier to understand
- You can click the label to focus the input box
- Makes forms less confusing

**Example Scenario:**
- You're filling out a form
- You see 5 empty boxes with no labels
- You have to guess: Is this for name? Email? Phone? Address?
- Very frustrating!
- With labels, you know exactly what to enter in each box

### What Your Tool Does:
1. Finds all input fields (text boxes, checkboxes, etc.)
2. Checks if they have:
   - A `<label>` element connected to them
   - OR an `aria-label` attribute
   - OR an `aria-labelledby` attribute
3. If none exist, flags it as an issue
4. **AI suggests** appropriate label text

### Demo Explanation:
**Say this:** "Labels tell users what to type in form fields. Without labels, blind users using screen readers don't know if a box is for email, password, or name. The tool finds inputs without labels and suggests what the label should say."

---

## 4. ⌨️ Keyboard Issues (Keyboard Accessibility)

### What It Checks:
