# ORION PREVIEW STUDIO - DESIGN SYSTEM SPECIFICATION

**Document Classification**: Master Design System Governance  
**Scope**: Management of Tokens, Typography, Components, Layouts, Themes, Motion, and Accessibility  

---

## 1. Governance Architecture

The Orion Preview Studio Design System is the single source of truth for visual elements, UI components, and interaction patterns across all prototype experiments and export packages destined for OrionHQ.

---

## 2. Design System Components & Standards

### A. Design Tokens
- Centralized CSS variable tokens located in `src/app/theme.css` and `src/app/globals.css`.
- Standardized namespaces for colors (`--studio-bg`, `--studio-card`, `--accent-primary`), spacing (`--space-xs` to `--space-xl`), radii (`--radius-sm` to `--radius-lg`), and shadow elevation.

### B. Typography
- Standard font stacks using Google Fonts (Inter for UI body, Outfit for headers, Geist/Roboto Mono for code blocks).
- Modular scale for font sizes (`--font-xs` to `--font-3xl`) ensuring rhythmic baseline hierarchy.

### C. Icons & Graphics
- SVG-first vector icons with standardized viewbox sizes (`16x16`, `24x24`, `32x32`).
- Dynamic stroke width and color inheritance matching active theme tokens.

### D. Component Library
- Atomic component hierarchy (Atoms: Buttons, Badges; Molecules: Form Fields, Tab Controls; Organisms: Modals, Navigation Bars, Data Grids).
- Strict interface prop definitions supporting dark-first and high-contrast rendering modes.

### E. Layouts & Navigation
- Standardized Desktop Application Shell layout featuring Header, Collapsible Sidebar, Workspace Tab Bar, and Status Footer.
- Responsive grid and flexbox container standards for clean alignment.

### F. Themes & Color Palettes
- Dark-first aesthetic featuring curated HSL color spaces.
- Support for customizable preview themes (e.g., Cyber Dark, Midnight Blue, High Contrast Accessibility).

### G. Motion & Animations
- Smooth CSS transitions (`transition: all 0.2s ease-in-out`) for hover, focus, and active states.
- Micro-animations for modal dialog triggers, drawer collapses, and notification toasts.

### H. Accessibility (a11y)
- Mandatory ARIA attributes (`aria-label`, `aria-expanded`, `aria-selected`, `role`).
- Full keyboard navigation loop (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`).
- High-contrast visual focus indicators.

### I. Templates & Blueprints
- Standard page layout templates for Dashboard, Form Wizard, Data Table, and Detail View prototypes.
