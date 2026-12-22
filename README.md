# 🎁 Secret Santa Gift Reveal Website

A premium, minimalistic, secure single-page website for revealing virtual Secret Santa gifts with elegant design.

## ✨ Features

- **Premium Minimalistic UI**: Clean, modern design with subtle Christmas elements
- **Interactive Animations**: Cursor trail, parallax effects, 3D card tilt, floating particles
- **Christmas Themed**: Falling snowflakes, floating ornaments, twinkling stars, gradient orbs
- **Santa Flying Animation**: Santa and reindeer flying across the screen with sparkles
- **Clickable Elements**: Interactive snowflakes that burst on click, ripple effects
- **Email Validation**: Secure validation ensures only the intended recipient can reveal the gift
- **Spectacular Reveal**: Confetti explosion and smooth animations when gift is revealed
- **Smart Optimization**: Performance-optimized with mobile detection (intensive features disabled on mobile)
- **Loading Screen**: Beautiful animated gift box while page loads
- **Background Music**: Jingle Bells music with elegant toggle control
- **Fully Client-Side**: No server required, no analytics, complete anonymity
- **Responsive Design**: Perfectly optimized for desktop, tablet, and mobile devices

## 🎯 Interactive Features

### 💻 Desktop Experience
- **Cursor Trail**: Christmas emojis follow your cursor (❄️, ✨, ⭐, 🎄, 🎁)
- **3D Card Tilt**: Card tilts in 3D based on mouse position (hover effect)
- **Parallax Effect**: Background ornaments and stars move with cursor for depth
- **Interactive Snowflakes**: Snowflakes move away from cursor & burst when clicked (8 particles)
- **Floating Particles**: 15 magical particles continuously float around the card
- **Ornament Shake**: Christmas ornaments shake when cursor comes near
- **Click Ripples**: Beautiful expanding ripple effect on every click

### 📱 Mobile Experience
- **Touch Ripples**: Ripple effects work with touch gestures
- **Optimized Animations**: Reduced number of particles for smooth 60fps performance
- **Touch-Friendly UI**: All buttons and inputs optimized for touch
- **Lightweight**: Automatically disables intensive animations on mobile devices

### 🎉 Universal Features
- **Santa & Reindeer**: Animated Santa sleigh flying across the screen at intervals
- **Background Music**: Jingle Bells with muted auto-play (bypasses all browser restrictions!)
- **One-Click Unmute**: Beautiful overlay prompt to enable sound (works on all browsers)
- **Loading Animation**: Bouncing gift box animation while page loads
- **Confetti Explosion**: 80+ colorful confetti pieces burst when gift is revealed
- **Typewriter Effect**: Gift code types out character by character (50ms delay)
- **Count-Up Animation**: Amount animates from 0 to final value
- **Pulse Glows**: Elements pulse with glowing effects
- **Smooth Transitions**: Every interaction has buttery-smooth 60fps animations

## 🚀 Quick Start

### Option 1: Open Locally

1. Download all files (`index.html`, `styles.css`, `script.js`)
2. Open `index.html` in any modern web browser
3. That's it! No build process or dependencies required

### Option 2: Deploy to GitHub Pages

1. Create a new GitHub repository
2. Upload `index.html`, `styles.css`, and `script.js`
3. Go to Settings → Pages
4. Select "Deploy from branch" and choose `main` branch
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Option 3: Deploy to Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop all three files into Netlify's deploy zone
3. Get an instant live URL

### Option 4: Deploy to Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Click "New Project" → "Import" → Upload files
3. Deploy with one click

## ⚙️ Configuration

### Setting the Recipient Email

Edit `script.js` and update line 11:

```javascript
const ALLOWED_EMAIL = "xyz@test.com";
```

Replace `"xyz@test.com"` with the actual recipient's email address.

### Setting the Gift Card Details

Edit the gift code parts in `script.js` (lines 14-19):

```javascript
const GIFT_PARTS = {
    part1: "AMZN",
    part2: "1234",
    part3: "5678",
    part4: "9ABC",
    separator: "-"
};
```

Update each part to match your actual gift card code. The final code will be displayed as: `AMZN-1234-5678-9ABC`

Edit the amount (lines 21-24):

```javascript
const GIFT_AMOUNT_PARTS = {
    currency: "₹",
    value: "500"
};
```

Change the currency symbol and value as needed.

### Setting Up Background Music

For best results, add your own Jingle Bells audio file:

1. Download a Jingle Bells MP3 file
2. Rename it to `jingle-bells.mp3`
3. Place it in the same directory as `index.html`

See `AUDIO_SETUP.md` for detailed instructions and troubleshooting.

**Note:** The HTML includes a sample CDN URL, but using a local audio file is recommended for reliability.

## 🔒 Security Features

- **Email-Based Access Control**: Only the specified email can reveal the gift
- **Code Obfuscation**: Gift card code is split and combined at runtime
- **No Server Required**: Everything runs client-side, no data transmission
- **No Analytics**: Zero tracking or logging
- **Anonymous**: No sender information anywhere in the code or UI

## 🎨 Customization

### Change Colors

Edit the CSS variables in `styles.css`:
- Primary green: `--primary-green: #0d5c3d`
- Primary red: `--primary-red: #c62828`
- Text colors: `--text-primary`, `--text-secondary`, `--text-light`
- Background: `linear-gradient(135deg, #f5f7fa 0%, #e8eff5 100%)`

### Modify Messages

Edit text in `index.html`:
- Main title: "Secret Santa"
- Subtitle: "Enter your email to reveal your gift"
- Success message: "Your Gift Awaits"
- Footer message: "Merry Christmas! Enjoy your gift"

### Adjust Animations

Edit animation timing in `styles.css`:
- Floating orbs: `@keyframes float` (20s duration)
- Reveal animation: `@keyframes revealGift` (0.6s duration)
- Button hover: `--transition` variable

## 📱 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📋 File Structure

```
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # Email validation and gift reveal logic
└── README.md       # This file
```

## 🎁 How It Works

1. User opens the website
2. Enters their email address
3. Clicks "Reveal Gift" button
4. If email matches the configured recipient:
   - Success message appears with confetti
   - Gift card code and amount are revealed
5. If email doesn't match:
   - Friendly error message is shown
   - Gift details remain hidden

## 🛠️ Technical Stack

- **HTML5**: Semantic markup with SVG icons
- **CSS3**: Modern styling with CSS variables, gradients, and animations
- **Vanilla JavaScript**: No frameworks or libraries
- **Google Fonts**: Inter & Playfair Display (premium typography)

## 📝 Notes

- No external dependencies except Google Fonts
- Total file size: ~20KB (extremely lightweight)
- Works offline after initial load (fonts may require connection)
- No cookies, localStorage, or sessionStorage used
- No forms submitted or data collected

## 🎅 Enjoy!

Spread the Christmas cheer with this beautiful Secret Santa gift reveal experience!

Merry Christmas! 🎄✨

