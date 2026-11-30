# SADIM HARDWARE AND ELECTRIC STORE
## Modern Inventory Management System (SPA)

A modern, responsive Single-Page Application (SPA) built for **SADIM HARDWARE AND ELECTRIC STORE** to manage products, categories, subcategories, optional item sizes, pricing, and stock levels.

---

### How to Run

1. Open **`index.html`** directly in any modern web browser (Chrome, Edge, Firefox, Safari) or double-click **`start.bat`** on Windows.
2. No build tools, server setup, or installation is required.

---

### Structure & Files

- **`index.html`** — Complete SPA UI (Private Login Screen, Dashboard, Global Search, Data Table & Grid Views, Add/Edit/Delete Modals).
- **`css/style.css`** — Custom animations, scrollbar styling, search highlights, and print styles.
- **`js/app.js`** — Modular state management, authentication logic, dynamic category/subcategory routing, optional size toggle, search engine, and `localStorage` persistence.
- **`start.bat`** — Windows launcher script.

---

### Categories & Subcategories

1. **UPVC**
   - `BUILTEC`
   - `HARD`
   - `POLLY`
2. **PPR**
   - `BUILTEC`
   - `NORMAL`
3. **ELECTRIC**
   - `ELECTRIC UPVC BUILTEC`
   - `ELECTRIC UPVC NORMAL`
   - `ELECTRIC`
4. **HARDWARE**
   - Direct items view (no subcategories)

---

### Core Features

- **Private Login Gate**: Clean production login UI displaying **SADIM HARDWARE AND ELECTRIC STORE** with error feedback on invalid credentials.
- **Dynamic Subcategory Navigation**: Automatically renders subcategory tabs for `UPVC`, `PPR`, and `ELECTRIC`, and hides them for `HARDWARE`.
- **Optional Size Support**:
  - Data Table and Grid Cards display a **Size** column/badge (shows `-` when not provided).
  - The Add/Edit Item modal includes an **"Include Size?"** toggle (unchecked by default) that reveals the **Size** input field when enabled.
- **Unit Types & Decimal Quantities**:
  - Supports `Pieces (pcs)`, `Kilograms (kg)`, `Grams (g)`, `Liters (L)`, and `Gallons (gal)` (default: `Pieces (pcs)`).
  - Stock and Price inputs support decimal values (`step="any"`, e.g., `12.5 kg`, `3.5 L`) and display units inline across tables, cards, search results, and CSV exports.
- **Real-Time Global & Local Search**:
  - Search across the entire store or current category by item name, size, category, subcategory, or ID (`Ctrl + K` or `/` shortcut).
  - Live autocomplete dropdown with highlighted matches and click-to-locate row highlight.
- **CRUD & Persistence**: Add, edit, delete, quick-adjust stock (`+/-`), filter by stock status, export to CSV, and reset to initial catalog data with automatic `localStorage` persistence.
