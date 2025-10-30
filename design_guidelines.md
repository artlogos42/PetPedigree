# Pet Family Tree Generator - Design Guidelines

## Design Approach
**Selected System:** Material Design with custom visualization components
**Rationale:** This utility-focused application requires clear form inputs, reliable interaction patterns, and professional output quality. Material Design provides excellent form controls while allowing creative freedom for the custom family tree canvas.

## Core Design Principles
1. **Clarity First:** Every input field must be instantly understandable
2. **Preview Confidence:** Users should see their tree update in real-time as they input data
3. **Professional Output:** The generated tree must look polished and worthy of display
4. **Efficient Workflow:** Minimize steps between data entry and download

---

## Typography System

**Primary Font:** Inter (Google Fonts)
- **Headings:** 600 weight for section titles (text-2xl to text-3xl)
- **Labels:** 500 weight for form labels (text-sm)
- **Body:** 400 weight for helper text (text-sm)
- **Canvas Text:** 600 weight for pet names, 400 weight for registration numbers

**Hierarchy:**
- App title: text-3xl font-semibold
- Section headers: text-xl font-semibold
- Form labels: text-sm font-medium uppercase tracking-wide
- Input values: text-base font-normal

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Component padding: p-6 or p-8
- Section gaps: gap-6 or gap-8
- Form field spacing: space-y-4
- Button padding: px-6 py-3

**Grid Structure:**
- Desktop: Two-column layout (40% input form / 60% preview canvas)
- Tablet: Stacked layout with form above preview
- Mobile: Single column, collapsible sections

**Container:**
- Max width: max-w-7xl mx-auto
- Outer padding: px-4 md:px-8
- Maintain breathing room around all major sections

---

## Component Library

### Form Components

**Input Fields:**
- Text inputs with floating labels
- Clear visual focus states (ring-2 ring-primary)
- Placeholder text in muted gray
- Consistent height: h-12
- Grouped ancestor inputs in cards with subtle borders

**Photo Upload Area:**
- Large dropzone: min-h-64 with dashed border
- Drag-and-drop indicator overlay
- Preview thumbnail immediately after upload
- Replace/remove buttons positioned overlay-style
- Accept indicators for supported formats (JPG, PNG)

**Pet Type Selector:**
- Pill-style toggle buttons for Dog/Cat/Horse
- Active state with solid background
- Icons for each animal type (use Heroicons)
- Horizontal layout: flex gap-2

**Form Structure:**
- Pet Information Card (name, registration, photo)
- Parents Section (Mother/Father side by side in grid)
- Grandparents Section (4 cards in 2x2 grid)
- Clear visual nesting showing relationships

### Preview Canvas

**Canvas Area:**
- Fixed aspect ratio matching mug dimensions (9.5:8)
- White/light background with subtle shadow
- Real-time updates as fields are filled
- Responsive scaling to fit container
- Download button positioned below canvas

**Family Tree Layout (on canvas):**
- Center: Pet photo (circular crop) with name below
- Left branch: Mother's lineage
- Right branch: Father's lineage
- Connecting lines: Elegant, minimal (1-2px)
- Grandparents positioned at top corners
- Parents positioned mid-height on sides
- Consistent spacing between all nodes

### Navigation & Controls

**Primary Actions:**
- Download button: Large, prominent (bg-primary text-white)
- Reset/Clear button: Outlined secondary style
- Position: Sticky bottom bar or below canvas

**Helper Elements:**
- Tooltips on hover for registration number fields
- Character count for text inputs
- Format guidance text below specialized fields

---

## Interaction Patterns

**Form Behavior:**
- Tab navigation flows logically (pet → mother → father → grandparents)
- Enter key advances to next field
- Auto-save to browser localStorage (prevent data loss)
- Clear indication of required vs optional fields

**Canvas Updates:**
- Debounced updates (300ms) for smooth performance
- Fade-in animation for newly added elements
- Loading state during image processing
- Success feedback when download completes

**Photo Upload:**
- Click to browse or drag-and-drop
- Image preview immediately on selection
- Automatic cropping to circular format
- Max file size warning (2MB)

---

## Visual Hierarchy

**Information Priority:**
1. Canvas preview (dominant visual)
2. Pet information section
3. Parent information
4. Grandparent information
5. Action buttons

**Spacing Strategy:**
- Extra space (gap-8) between major sections
- Tight grouping (gap-4) within related fields
- Generous padding (p-8) around preview canvas
- Compact forms (p-6) for data entry cards

---

## Responsive Behavior

**Breakpoints:**
- Mobile (<768px): Single column, collapsible sections
- Tablet (768px-1024px): Stacked layout, full-width canvas
- Desktop (>1024px): Side-by-side input/preview

**Mobile Optimizations:**
- Larger touch targets (min-h-12)
- Expandable/collapsible ancestor sections
- Preview canvas scrollable if needed
- Sticky download button

---

## Accessibility

- All form inputs with proper labels and aria-labels
- Focus visible on all interactive elements
- Keyboard navigation for entire workflow
- Alt text for uploaded pet photo
- High contrast text on canvas output
- Screen reader announcements for canvas updates

---

## Icons

**Icon Library:** Heroicons (outline style)
- Upload: cloud-arrow-up
- Download: arrow-down-tray
- Photo: photo
- Info: information-circle
- Close/Remove: x-mark

Position icons to the left of labels or buttons, size: w-5 h-5