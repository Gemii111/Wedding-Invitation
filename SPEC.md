# From Hello To Forever - Wedding Invitation Website

## Project Overview
- **Project Name**: From Hello To Forever
- **Type**: Premium Interactive Wedding Invitation Website
- **Core Functionality**: A cinematic storytelling experience that takes visitors through the couple's love journey
- **Target Users**: Wedding guests, friends, and family members

## Tech Stack
- Next.js 14 (App Router)
- TailwindCSS
- Framer Motion
- GSAP (GreenSock Animation Platform)

---

## UI/UX Specification

### Design Philosophy
- Minimal luxury romantic aesthetic
- Cinematic storytelling with emotional pacing
- Smooth scrolling experience
- Soft transitions between sections

### Color Palette
- **Primary**: #1a1a2e (Deep Navy)
- **Secondary**: #c9a959 (Golden)
- **Accent**: #f5e6d3 (Warm Cream)
- **Text Primary**: #2d2d2d (Charcoal)
- **Text Secondary**: #6b6b6b (Muted Gray)
- **Background**: #faf8f5 (Off White)
- **Rose Gold**: #b76e79
- **Blush**: #f8e8e8

### Typography
- **Headings**: Playfair Display (Serif) - Elegant, romantic
- **Body**: Cormorant Garamond (Serif) - Classic, readable
- **Accent**: Great Vibes (Script) - For special elements
- **Modern**: Inter (Sans-serif) - For forms and UI elements

### Font Sizes
- Hero Title: 80px (mobile: 48px)
- Section Titles: 56px (mobile: 36px)
- Subheadings: 32px (mobile: 24px)
- Body: 18px (mobile: 16px)
- Small: 14px

### Spacing System
- Section Padding: 120px vertical (mobile: 80px)
- Container Max Width: 1400px
- Component Gaps: 32px / 48px / 64px

---

## Page Sections Specification

### 1. Hero Landing
- **Background**: Romantic video background with overlay
- **Content**: 
  - Couple names with elegant script font
  - "Save the Date" subtitle
  - Scroll indicator with gentle bounce animation
- **Animation**: Fade in with subtle parallax on scroll

### 2. First Message (Chat Conversation)
- **Design**: Animated chat UI showing first messages
- **Elements**:
  - Message bubbles with timestamps
  - Typing animation effect
  - Heart reactions
- **Animation**: Messages appear sequentially with fade and slide

### 3. First Meet
- **Design**: Split layout with animated map and parallax images
- **Elements**:
  - Stylized map showing meeting location
  - Floating polaroid photos with tilt effect
  - Location details
- **Animation**: Parallax scrolling, image reveals

### 4. First Date Timeline
- **Design**: Horizontal scrolling timeline
- **Elements**:
  - Floating polaroid photos
  - Date milestones with connecting line
  - Location markers
- **Animation**: Photos float and rotate gently, timeline progresses

### 5. Special Memories Gallery
- **Design**: Masonry grid with hover effects
- **Elements**:
  - Photo thumbnails with zoom on hover
  - Modal view for full-size images
  - Navigation arrows
- **Animation**: Smooth modal transitions, image scaling

### 6. Katb Ketab Section
- **Design**: Golden themed with Islamic ceremony details
- **Elements**:
  - Decorative golden frame
  - Ring exchange animation
  - Ceremony details (date, time, venue)
- **Animation**: Ring rotation, golden shimmer effect

### 7. Our Wedding Day
- **Elements**:
  - Event countdown timer
  - RSVP form (name, attendance, meal choice, message)
  - Google Maps embed
  - Add to Calendar button
- **Animation**: Countdown flip animation, form slide in

### 8. Guest Wishes Wall
- **Design**: Interactive message board
- **Elements**:
  - Message cards with guest names
  - Add wish form
  - Animated hearts/likes
- **Animation**: Messages float up, new message animation

### 9. Final Ending
- **Design**: Emotional closing scene
- **Elements**:
  - Couple photo with frame
  - Thank you message
  - Confetti animation
- **Animation**: Confetti explosion, fade to black with text

---

## Functionality Specification

### Core Features
1. **Smooth Scroll Navigation**: Section-by-section scroll with indicators
2. **Video Background**: Autoplay muted video in hero section
3. **Countdown Timer**: Live countdown to wedding date
4. **RSVP Form**: Form submission with validation
5. **Guest Wishes**: Message submission and display
6. **Image Gallery**: Lightbox/modal for photo viewing
7. **Google Maps**: Embedded wedding venue map
8. **Calendar Integration**: Add to Google Calendar button
9. **Confetti Animation**: Triggered on final section

### Animations (GSAP + Framer Motion)
- Scroll-triggered animations for each section
- Parallax effects on images
- Staggered element reveals
- Floating/rotating polaroid photos
- Typewriter effect for messages
- Countdown flip animation
- Confetti particle system

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## Acceptance Criteria

1. ✅ Hero section displays with video background and elegant typography
2. ✅ Chat conversation animates sequentially
3. ✅ First Meet section shows map and parallax images
4. ✅ Timeline displays with floating polaroid photos
5. ✅ Gallery opens modal on image click
6. ✅ Katb Ketab section has golden theme with ring animation
7. ✅ Wedding Day shows countdown and RSVP form
8. ✅ Guest wishes wall allows message submission
9. ✅ Final section triggers confetti animation
10. ✅ All sections have smooth scroll and transitions
11. ✅ Site is responsive across all breakpoints
12. ✅ Animations are smooth and performant
