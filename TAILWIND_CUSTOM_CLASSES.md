# 🎨 Tailwind CSS Custom Classes Reference

## Available Custom Components

Your app has been enhanced with custom Tailwind components. Use these classes throughout your application:

---

## 🎯 Primary Components

### `.card-3d` - 3D Card Container
**Used for:** Dashboard stat cards, content containers, any card-based layout

```html
<div class="card-3d">
  <h3 class="text-lg font-bold text-white">Card Title</h3>
  <p class="text-slate-400">Card content</p>
</div>
```

**Features:**
- Gradient background (slate-800 → slate-900)
- 3D shadow effect (shadow-4xl)
- Hover elevation (scale, shadow increase)
- Smooth transitions
- Border with subtle transparency

**Used In:**
- Dashboard stat cards
- Members page stats
- Attendance page stats
- Recent activity section
- Member cards

---

### `.btn-3d` - 3D Button
**Used for:** Primary action buttons

```html
<button class="btn-3d">Click Me</button>
<button class="btn-3d text-sm px-4 py-2">Small Button</button>
```

**Features:**
- Teal gradient background (from-teal-500 to-teal-600)
- Glow shadow effect
- Hover scale animation (105%)
- Color transition on hover
- Active state feedback

**Used In:**
- Check-in buttons
- Filter buttons (active state)
- Action buttons

---

### `.input-3d` - 3D Input Field
**Used for:** Form inputs and search boxes

```html
<input type="text" class="input-3d" placeholder="Search...">
```

**Features:**
- Dark semi-transparent background
- Slate border with subtle transparency
- Teal focus border (animated)
- Glow effect on focus
- Smooth transitions

**Used In:**
- Member search input
- Filter inputs

---

## 🌈 Accent Classes

### `.text-glow` - Gradient Text Effect
**Used for:** Titles, headings, emphasis text

```html
<h1 class="text-glow">Premium Text</h1>
<span class="text-glow text-2xl">Glowing Title</span>
```

**Features:**
- Gradient text (teal → blue)
- Transparent fill with background clip
- Professional, premium look

**Used In:**
- App logo ("GymPro")
- Section headings

---

## 📊 Badge Components

### Status Badges
```html
<!-- Success Badge -->
<span class="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-semibold">
  ✓ Active
</span>

<!-- Warning Badge -->
<span class="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold">
  ⏳ Pending
</span>

<!-- Info Badge -->
<span class="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-semibold">
  ℹ Information
</span>
```

---

## 🎬 Animation Classes

### `.animate-float` - Floating Animation
**Used for:** Cards that should have a subtle floating effect

```html
<div class="card-3d animate-float">
  <!-- Content -->
</div>
```

**Features:**
- Subtle vertical floating motion
- Smooth, continuous animation
- Professional, eye-catching

**Used In:**
- Member cards

---

### Hover Effects
```html
<!-- Hover Scale -->
<div class="hover:scale-105 transition-transform duration-300">Scales to 105%</div>

<!-- Hover Shadow -->
<div class="hover:shadow-4xl transition-shadow duration-300">Increases shadow</div>

<!-- Hover Glow -->
<div class="hover:shadow-glow transition-shadow duration-300">Adds teal glow</div>
```

---

## 🎨 Shadow Classes

### Custom Shadows (3D Effects)

```css
shadow-3xl   /* Large shadow for elevation */
shadow-4xl   /* Extra-large shadow for prominence */
shadow-glow  /* Teal glow effect */
shadow-glow-blue  /* Blue glow effect */
```

**Usage:**
```html
<div class="shadow-3xl">Large shadow</div>
<div class="shadow-4xl">Extra-large shadow</div>
<div class="shadow-glow">Teal glow</div>
```

---

## 🌳 Responsive Utilities

### Responsive Grid Layouts
```html
<!-- 1 column on mobile, 2 on tablet, 3 on desktop -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>
```

### Responsive Padding
```html
<div class="p-4 md:p-6 lg:p-8">Responsive padding</div>
```

### Responsive Text
```html
<h1 class="text-2xl md:text-3xl lg:text-4xl">Responsive title</h1>
```

---

## 💡 Complete Component Examples

### Example: 3D Stat Card
```html
<div class="card-3d">
  <p class="text-sm font-medium text-slate-400">Total Members</p>
  <p class="text-4xl font-bold text-white mt-2">1,234</p>
  <p className="text-xs text-slate-500 mt-2">↑ 12.5% from last month</p>
</div>
```

### Example: 3D Member Card
```html
<div class="card-3d group hover:shadow-4xl transform hover:scale-105 transition-all duration-300 animate-float">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-4">
      <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-glow">
        JD
      </div>
      <h3 class="text-lg font-bold text-white">John Doe</h3>
    </div>
    <span class="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold">● Active</span>
  </div>
</div>
```

### Example: Search & Filter Section
```html
<div class="card-3d">
  <input 
    type="text" 
    class="input-3d w-full mb-4" 
    placeholder="Search members..."
  />
  <div class="flex gap-2">
    <button class="px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-glow hover:shadow-4xl transition-all">
      Active
    </button>
    <button class="px-4 py-2 rounded-lg font-semibold bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50">
      Inactive
    </button>
  </div>
</div>
```

---

## 🎯 Color Reference

### Primary Colors
- **Teal**: `from-teal-500`, `to-teal-600` (main accent)
- **Blue**: `from-blue-500`, `to-blue-600` (secondary)
- **Slate**: Various shades for backgrounds and text
- **Emerald**: `text-emerald-400` (success/active)
- **Amber**: `text-amber-400` (warning/pending)

### Text Colors
- **White**: `text-white` (main titles)
- **Slate-300**: `text-slate-300` (regular text)
- **Slate-400**: `text-slate-400` (secondary text)
- **Slate-500**: `text-slate-500` (muted text)

### Background Colors
- **Slate-900**: `bg-slate-900` (page background)
- **Slate-800**: `bg-slate-800` (component background)
- **Slate-700**: `bg-slate-700` (hover state)
- **Transparent with opacity**: `bg-slate-700/50` (semi-transparent)

---

## 🔧 Configuration Location

All custom components and themes are defined in:
```
tailwind.config.js    - Theme colors, shadows, animations
postcss.config.js     - PostCSS + Tailwind plugin config
src/App.css          - @layer components with custom classes
```

---

## 📱 Responsive Breakpoints

```
sm: 640px    (default)
md: 768px    (tablets)
lg: 1024px   (small desktops)
xl: 1280px   (large desktops)
2xl: 1536px  (extra-large)
```

**Usage:**
```html
<div class="text-sm md:text-base lg:text-lg">Responsive text</div>
<div class="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">Responsive grid</div>
```

---

## 🎪 Animation Timings

All transitions use smooth timing:
- **Duration**: `duration-200`, `duration-300`, `duration-500`
- **Easing**: Default easing for natural feel
- **GPU Acceleration**: `transform`, `scale`, `shadow` (hardware accelerated)

---

## ✨ Tips for Usage

1. **Combine classes**: `card-3d hover:shadow-4xl transition-all`
2. **Use opacity**: `bg-slate-700/50` for semi-transparent overlays
3. **Stack gradients**: `bg-gradient-to-br from-slate-800 to-slate-900`
4. **Responsive first**: Start with mobile, then add `md:` and `lg:` variants
5. **Group effects**: Use `.group` and `.group-hover:` for parent-child effects
6. **Z-stacking**: Use `z-10`, `z-20` for layering

---

## 🎉 You're All Set!

You now have a complete design system ready for:
- ✅ Building new pages
- ✅ Creating new components
- ✅ Maintaining consistency
- ✅ Fast development
- ✅ Professional appearance

Happy coding! 🚀
