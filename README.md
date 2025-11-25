# LunovaDigital Website

A premium, high-converting web development agency website built with React, TypeScript, and Tailwind CSS.

## Table of Contents

- [Color Theme Customization](#color-theme-customization)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)

---

## 🎨 Color Theme Customization

### Overview

This website uses a **centralized color system** defined in `src/index.css`. All colors are stored as **HSL values** (Hue, Saturation, Lightness) in CSS custom properties, making it incredibly easy to change the entire color scheme.

### Why HSL?

HSL format allows you to:
- Easily adjust brightness without changing the color
- Create consistent color variations
- Maintain better accessibility control
- Use opacity modifiers (e.g., `hsl(var(--primary) / 0.5)`)

---

## 📝 Step-by-Step: How to Change Colors

### Step 1: Choose Your Color Palette

Pick your colors in any format (hex, RGB, etc.). For example:
```
Sky Blue: #8ecae6
Blue Green: #219ebc
Prussian Blue: #023047
Selective Yellow: #ffb703
UT Orange: #fb8500
```

### Step 2: Convert to HSL

Use an online converter like:
- https://convertingcolors.com/
- https://www.rapidtables.com/convert/color/hex-to-hsl.html

**Conversion Example:**
```
#8ecae6 → HSL(199, 68%, 71%)
#219ebc → HSL(190, 70%, 43%)
#023047 → HSL(199, 96%, 14%)
#ffb703 → HSL(43, 100%, 51%)
#fb8500 → HSL(31, 98%, 49%)
```

**Important:** Remove the `hsl()` wrapper and the `%` signs for CSS variables.
- Convert `HSL(199, 68%, 71%)` → `199 68% 71%`

### Step 3: Update `src/index.css`

Open `src/index.css` and locate the `:root` section (around line 10).

Update these key variables:

```css
:root {
  /* Background & Foreground */
  --background: 199 96% 14%;      /* Your darkest color */
  --foreground: 199 68% 91%;      /* Your lightest color for text */

  /* Primary Color (Main CTAs, Links, Buttons) */
  --primary: 190 70% 43%;         /* Your main brand color */
  --primary-foreground: 0 0% 100%; /* Text on primary color */
  --primary-hover: 190 70% 38%;   /* Slightly darker for hover */

  /* Accent Color (Secondary CTAs, Highlights) */
  --accent: 31 98% 49%;           /* Your accent/highlight color */
  --accent-foreground: 0 0% 100%; /* Text on accent color */

  /* Cards & Containers */
  --card: 199 96% 18%;            /* Slightly lighter than background */
  --card-foreground: 199 68% 91%; /* Same as foreground */

  /* Muted Elements (Subtle backgrounds) */
  --muted: 199 80% 25%;           /* Muted background color */
  --muted-foreground: 199 40% 75%; /* Muted text color */

  /* Borders & Inputs */
  --border: 199 60% 25%;          /* Border color */
  --input: 199 96% 20%;           /* Input background */
  --ring: 190 70% 43%;            /* Focus ring (usually same as primary) */
}
```

### Step 4: Update the Meta Theme Color

Open `index.html` and update the theme-color meta tag (around line 36):

```html
<meta name="theme-color" content="#219ebc" />
```

Use the **hex value** of your primary color.

### Step 5: Save and Preview

The dev server will automatically reload. View your changes at `http://localhost:8080/`

---

## 🎨 Complete Color Variable Reference

### Core Colors

| Variable | Purpose | Example Use |
|----------|---------|-------------|
| `--background` | Main page background | Body background |
| `--foreground` | Main text color | Headings, paragraphs |
| `--card` | Card/container backgrounds | Service cards, portfolio cards |
| `--card-foreground` | Text on cards | Text inside cards |
| `--primary` | Main brand color | Buttons, links, CTAs |
| `--primary-foreground` | Text on primary | Button text |
| `--accent` | Accent/highlight color | Secondary buttons, badges |
| `--accent-foreground` | Text on accent | Badge text |
| `--muted` | Subtle backgrounds | Section backgrounds |
| `--muted-foreground` | Secondary text | Descriptions, captions |
| `--border` | Border colors | Card borders, dividers |
| `--input` | Form input backgrounds | Text inputs, textareas |
| `--ring` | Focus indicators | Focus outlines |

### Semantic Colors

| Variable | Purpose |
|----------|---------|
| `--success` | Success states, checkmarks |
| `--destructive` | Error states, warnings |
| `--secondary` | Secondary UI elements |

### Special Effects

| Variable | Purpose |
|----------|---------|
| `--gradient-mesh` | Background gradients |
| `--shadow-soft` | Subtle shadows |
| `--shadow-medium` | Medium shadows |
| `--shadow-strong` | Strong shadows |
| `--shadow-glow` | Glow effects |

---

## 🎨 Pre-Made Color Palettes

### Current: Coastal Theme
```
Sky Blue: #8ecae6 → 199 68% 71%
Blue Green: #219ebc → 190 70% 43%
Prussian Blue: #023047 → 199 96% 14%
Selective Yellow: #ffb703 → 43 100% 51%
UT Orange: #fb8500 → 31 98% 49%
```

### Example: Sunset Theme
```
Dark Purple: #2d132c → 307 41% 13%
Deep Magenta: #801336 → 343 76% 29%
Orange Red: #c72c41 → 352 63% 47%
Sunset Orange: #ee4540 → 1 83% 60%
Warm Yellow: #f77f00 → 30 100% 48%
```

### Example: Forest Theme
```
Dark Green: #1a3a2e → 157 38% 16%
Forest Green: #16423c → 172 43% 18%
Olive: #6a9c89 → 160 23% 51%
Mint: #c4dad2 → 157 28% 82%
Cream: #e9efe9 → 120 13% 93%
```

### Example: Modern Tech
```
Deep Navy: #0d1b2a → 207 51% 11%
Dark Blue: #1b263b → 214 36% 17%
Slate Blue: #415a77 → 208 29% 36%
Steel Blue: #778da9 → 211 24% 56%
Light Blue: #e0e1dd → 60 7% 87%
```

---

## ✅ Accessibility Tips

### Maintain Contrast Ratios

For WCAG AAA compliance:
- **Normal text**: 7:1 contrast ratio
- **Large text**: 4.5:1 contrast ratio

**Tools to check contrast:**
- https://webaim.org/resources/contrastchecker/
- https://coolors.co/contrast-checker

### Recommended Approach

1. **Background colors**: Keep dark (14-20% lightness for dark mode)
2. **Foreground colors**: Keep light (85-95% lightness for dark mode)
3. **Primary colors**: 40-60% lightness works best for buttons
4. **Test your colors**: Always verify readability

### Quick Test Formula

When updating colors in `src/index.css`:
- `--background` should be very dark (< 20% lightness) OR very light (> 90%)
- `--foreground` should be the opposite
- `--primary` should have high saturation (> 60%) for vibrancy
- `--muted-foreground` should be around 70-80% lightness for subtle text

---

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:8080/` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
lunova-growth-hub/
├── src/
│   ├── index.css          # 🎨 COLOR THEME FILE (EDIT THIS!)
│   ├── main.tsx           # App entry point
│   ├── pages/
│   │   └── Home.tsx       # Main landing page
│   ├── components/        # Reusable components
│   └── assets/            # Images, fonts, etc.
├── index.html             # HTML template (update theme-color meta tag)
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

---

## 🎨 Design System Features

✅ **Fully Responsive** - Mobile-first design
✅ **GSAP Animations** - Smooth scroll-triggered animations throughout
✅ **Accessible Colors** - WCAG AAA compliant contrast ratios
✅ **Performance Optimized** - Lightweight gradients and optimized shadows
✅ **SEO Optimized** - Complete meta tags and Schema.org structured data
✅ **Conversion Focused** - Trust signals, social proof, and strategic CTAs

---

## 💡 Pro Tips

### Testing Multiple Themes Quickly

1. **Save backup copies of your color configurations:**
   ```css
   /* Theme 1: Coastal */
   /* --primary: 190 70% 43%; */

   /* Theme 2: Sunset */
   /* --primary: 352 63% 47%; */
   ```

2. **Comment/uncomment** different themes to test quickly

3. **Use browser DevTools** to test colors in real-time:
   - Open DevTools (F12)
   - Go to Elements tab
   - Edit CSS variables in `:root` selector
   - See changes instantly

### Creating Color Variations

To create lighter/darker variations of a color:
- **Lighter**: Increase the 3rd value (lightness) by 10-20%
- **Darker**: Decrease the 3rd value by 10-20%

Example:
```css
--primary: 190 70% 43%;        /* Base */
--primary-light: 190 70% 63%;  /* +20% lighter */
--primary-dark: 190 70% 23%;   /* -20% darker */
```

---

## 📦 Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Component library
- **GSAP** - Animation library
- **Lucide React** - Icon library

---

## 🆘 Need Help?

### Common Issues

**Q: Colors aren't changing after I update index.css**
A: Make sure to save the file. Vite should auto-reload. If not, stop the dev server (Ctrl+C) and run `npm run dev` again.

**Q: How do I know if my colors are accessible?**
A: Use https://webaim.org/resources/contrastchecker/ to verify your background and foreground colors have at least 7:1 contrast.

**Q: Can I use hex colors instead of HSL?**
A: The system requires HSL format. Always convert hex to HSL first using an online converter.

**Q: The gradient looks weird with my colors**
A: Update the `--gradient-mesh` variable to use your primary and accent colors at low opacity (5-8%).

---

## 📄 License

This project is for LunovaDigital. All rights reserved.

---

**Happy color testing!** 🎨
