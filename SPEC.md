# Alinstein Secret Files - Specification

## 1. Project Overview

**Project Name:** Alinstein Secret Files  
**Type:** Interactive document archive website with mystery/escape room aesthetic  
**Core Functionality:** A leaked "secret archive" presenting user-uploaded images as mysterious Einstein documents with old database navigation, CRT effects, and hidden discoveries  
**Target Users:** Curiosity-seekers, fans of ARG/investigation experiences, creative image sharing

---

## 2. UI/UX Specification

### Layout Structure

**Main Sections:**
- **Archive Terminal** (Home): Main browsing interface with folder/index navigation
- **File Viewer** (Modal): Individual document/image viewing with notes
- **Upload Terminal**: Hidden section for adding new files
- **System Logs**: Cryptic status messages and timestamps

**Grid/Layout:**
- CSS Grid for terminal-style folder layout (3 columns on desktop)
- Flexbox for file cards and navigation
- Full-screen modal overlays for file viewing

**Responsive Breakpoints:**
- Mobile: < 768px (single column, stacked folders)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

### Visual Design

**Color Palette:**
- Background Primary: `#0a0a0a` (near black)
- Background Secondary: `#151515` (dark gray)
- Terminal Green: `#2d5a27` (muted army green)
- Accent Amber: `#b8860b` (dark goldenrod)
- Text Primary: `#c4c4a0` (weathered cream)
- Text Secondary: `#6b7355` (olive gray)
- Error Red: `#8b2500` (dark rust)
- Highlight: `#4a6741` (forest green)

**Typography:**
- Primary Font: `"VT323"` (Google Fonts - pixel/terminal style)
- Handwritten Font: `"Caveat"` (Google Fonts - handwriting for notes)
- Monospace: `"Share Tech Mono"` (system labels)
- Sizes: 
  - Headings: 2rem (32px)
  - Subheadings: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small/Labels: 0.75rem (12px)

**Spacing System:**
- Base unit: 8px
- Margins: 16px, 24px, 32px
- Padding: 8px, 16px, 24px

**Visual Effects:**
- **CRT Scanlines:** Horizontal lines overlay (opacity 0.03)
- **Screen Flicker:** Subtle keyframe animation (opacity pulse)
- **Vignette:** Radial gradient darkening edges
- **Film Grain:** CSS noise overlay (animated)
- **Glitch Effect:** CSS clip-path animations on hover
- **Phosphor Glow:** Text-shadow with green tint

### Components

**1. Archive Folder Card:**
- Folder icon (SVG)
- Folder name (cryptic label)
- File count badge
- Timestamp
- Hover: Glitch effect, highlight glow

**2. File Entry Card:**
- Thumbnail image
- File ID (e.g., "DOC-7734")
- Classification label (e.g., "RESTRICTED", "DECLASSIFIED")
- Date stamp
- Status indicator (blinking)

**3. File Viewer Modal:**
- Full image display with scanline overlay
- Handwritten note below (Caveat font)
- File metadata sidebar (timestamps, IDs, notes)
- Close button (styled as system command)
- Navigation arrows (previous/next)

**4. Navigation System:**
- Index tabs (A-Z folders style)
- Folder tree (collapsible)
- Search bar (styled as terminal input)
- Breadcrumb trail (path display)

**5. Upload Terminal (Hidden):**
- Accessed via Easter egg (click sequence)
- Drag-and-drop zone
- File selection inputs
- Classification dropdown
- Submit button

**6. System Messages:**
- Terminal-style log entries
- Timestamped status updates
- Error messages (glitch style)
- Hidden text reveals (on hover)

### Animations & Transitions

- **Page Load:** Fade in with slight jitter (like old CRT boot)
- **Folder Hover:** Glitch + glow pulse (0.3s)
- **File Open:** Zoom + scanline sweep (0.5s)
- **Glitch Effect:** Random clip-path shifts
- **Transitions:** All 0.3s ease-out default

---

## 3. Functionality Specification

### Core Features

**1. Archive Browsing:**
- View files organized in folders
- Filter by classification (RESTRICTED, DECLASSIFIED, CLASSIFIED)
- Sort by date, ID, or classification
- Search by file ID or keywords

**2. File Viewing:**
- Click any file to open modal viewer
- View full-resolution image
- Read associated handwritten note
- View file metadata (date uploaded, classification, notes)

**3. Image Upload (Hidden):**
- Access via "Access Protocol" (click folder 3 times)
- Upload images (jpg, png, webp)
- Add note (handwritten style)
- Set classification level
- Auto-generate file ID

**4. Real-time Sync (Convex):**
- Files appear in real-time
- Upload notifications
- Live file count updates

**5. Hidden Discoveries:**
- Easter eggs (click sequences)
- Hidden folders (appear after actions)
- Glitchy text reveals
- "Corrupted" files

### User Interactions

- **Browse:** Click folders, scroll archive
- **View:** Click file cards
- **Upload:** Drag or select files (hidden feature)
- **Search:** Type in search terminal
- **Discover:** Find hidden elements

### Data Handling (Convex)

**Schema:**
```
files {
  _id: string
  imageUrl: string
  fileId: string (e.g., "DOC-7734")
  title: string
  note: string (handwritten style)
  classification: "RESTRICTED" | "DECLASSIFIED" | "CLASSIFIED" | "TOP SECRET"
  folderId: string
  createdAt: number
  views: number
}

folders {
  _id: string
  name: string
  description: string
  fileCount: number
  order: number
}
```

### Edge Cases

- No files: Show empty archive message
- Upload errors: Glitchy error display
- Image load fail: Show corrupted file placeholder
- Long notes: Truncate with "READ MORE"

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark grainy background with CRT effects visible
- [ ] Scanlines overlay on entire viewport
- [ ] Phosphor glow on text
- [ ] Folders styled as old database indexes
- [ ] Files show as document cards with classification badges
- [ ] Glitch effects on hover states
- [ ] Handwritten notes appear in Caveat font

### Functional Checkpoints
- [ ] Archive loads with folders and files
- [ ] File click opens modal with image and note
- [ ] Upload terminal accessible via Easter egg
- [ ] Can upload image with note and classification
- [ ] Real-time updates when others upload
- [ ] Search filters files
- [ ] Hidden folders appear after discovery

### Technical Checkpoints
- [ ] Vite dev server runs without errors
- [ ] Convex backend connects
- [ ] Images store in Convex
- [ ] No console errors on load
- [ ] Responsive on mobile

---

## 5. Technical Stack

- **Frontend:** Vite + React + TypeScript
- **Styling:** CSS (custom, no Tailwind)
- **Backend:** Convex (database, storage, realtime)
- **Fonts:** Google Fonts (VT323, Caveat, Share Tech Mono)
- **Effects:** CSS-only CRT/grain effects