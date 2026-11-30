/**
 * SADIM HARDWARE AND ELECTRIC STORE - Inventory Management System
 * Single-Page Application (SPA) State Management & Controller
 */

// -------------------------------------------------------------
// CONSTANTS & INITIAL CONFIGURATION
// -------------------------------------------------------------
const AUTH_CREDENTIALS = {
  username: 'sadim',
  password: 'sadim@1122'
};

/**
 * 4 Main Categories and their dynamic Sub-category structures.
 * HARDWARE has no subcategories and renders items directly.
 */
const CATEGORIES = {
  UPVC: {
    name: 'UPVC',
    label: 'UPVC Pipes & Fittings',
    subcategories: ['BUILTEC', 'HARD', 'POLLY']
  },
  PPR: {
    name: 'PPR',
    label: 'PPR Pipes & Fittings',
    subcategories: ['BUILTEC', 'NORMAL']
  },
  ELECTRIC: {
    name: 'ELECTRIC',
    label: 'Electric & Conduits',
    subcategories: ['ELECTRIC UPVC BUILTEC', 'ELECTRIC UPVC NORMAL', 'ELECTRIC']
  },
  HARDWARE: {
    name: 'HARDWARE',
    label: 'Hardware & Fasteners',
    subcategories: []
  }
};

/**
 * Initial inventory dataset with optional Size and Unit Type support.
 * Items without a size store empty string '' and render '-' in the UI.
 */
const INITIAL_INVENTORY_DATA = [
  // UPVC (BUILTEC)
  {
    id: 'upvc-b-1',
    name: 'UPVC Pipe',
    size: '4-inch',
    category: 'UPVC',
    subcategory: 'BUILTEC',
    unit: 'pcs',
    price: 1200,
    stock: 50,
    createdAt: '2026-11-01T10:00:00Z'
  },
  {
    id: 'upvc-b-2',
    name: 'UPVC Elbow',
    size: '4-inch',
    category: 'UPVC',
    subcategory: 'BUILTEC',
    unit: 'pcs',
    price: 150,
    stock: 100,
    createdAt: '2026-11-01T10:15:00Z'
  },
  // UPVC (HARD)
  {
    id: 'upvc-h-1',
    name: 'Hard UPVC T-Joint',
    size: '3-inch',
    category: 'UPVC',
    subcategory: 'HARD',
    unit: 'pcs',
    price: 200,
    stock: 80,
    createdAt: '2026-11-01T11:00:00Z'
  },
  // UPVC (POLLY)
  {
    id: 'upvc-p-1',
    name: 'Polly Socket',
    size: '2-inch',
    category: 'UPVC',
    subcategory: 'POLLY',
    unit: 'pcs',
    price: 90,
    stock: 120,
    createdAt: '2026-11-01T11:30:00Z'
  },
  // PPR (BUILTEC)
  {
    id: 'ppr-b-1',
    name: 'PPR Pipe',
    size: '32mm',
    category: 'PPR',
    subcategory: 'BUILTEC',
    unit: 'pcs',
    price: 800,
    stock: 60,
    createdAt: '2026-11-02T09:00:00Z'
  },
  // PPR (NORMAL)
  {
    id: 'ppr-n-1',
    name: 'Normal Pipe',
    size: '25mm',
    category: 'PPR',
    subcategory: 'NORMAL',
    unit: 'pcs',
    price: 450,
    stock: 150,
    createdAt: '2026-11-02T09:45:00Z'
  },
  // ELECTRIC (ELECTRIC UPVC BUILTEC)
  {
    id: 'elec-ub-1',
    name: 'Builtec Electric Conduit Pipe',
    size: '1-inch',
    category: 'ELECTRIC',
    subcategory: 'ELECTRIC UPVC BUILTEC',
    unit: 'pcs',
    price: 320,
    stock: 90,
    createdAt: '2026-11-03T11:00:00Z'
  },
  // ELECTRIC (ELECTRIC UPVC NORMAL)
  {
    id: 'elec-un-1',
    name: 'Normal Electric Conduit Pipe',
    size: '3/4-inch',
    category: 'ELECTRIC',
    subcategory: 'ELECTRIC UPVC NORMAL',
    unit: 'pcs',
    price: 210,
    stock: 110,
    createdAt: '2026-11-03T12:00:00Z'
  },
  // ELECTRIC (ELECTRIC)
  {
    id: 'elec-1',
    name: 'Circuit Breaker 32A',
    size: '',
    category: 'ELECTRIC',
    subcategory: 'ELECTRIC',
    unit: 'pcs',
    price: 600,
    stock: 40,
    createdAt: '2026-11-03T14:20:00Z'
  },
  {
    id: 'elec-2',
    name: 'Copper Wire Roll',
    size: '3/29',
    category: 'ELECTRIC',
    subcategory: 'ELECTRIC',
    unit: 'pcs',
    price: 4500,
    stock: 20,
    createdAt: '2026-11-03T15:00:00Z'
  },
  // HARDWARE (No subcategory)
  {
    id: 'hard-1',
    name: 'Steel Nails',
    size: '2-inch',
    category: 'HARDWARE',
    subcategory: '',
    unit: 'kg',
    price: 450,
    stock: 12.5,
    createdAt: '2026-11-04T08:30:00Z'
  },
  {
    id: 'hard-2',
    name: 'Wall Paint',
    size: '',
    category: 'HARDWARE',
    subcategory: '',
    unit: 'L',
    price: 1800,
    stock: 3.5,
    createdAt: '2026-11-04T08:50:00Z'
  },
  {
    id: 'hard-3',
    name: 'Door Hinge',
    size: '',
    category: 'HARDWARE',
    subcategory: '',
    unit: 'pcs',
    price: 120,
    stock: 60,
    createdAt: '2026-11-04T09:10:00Z'
  }
];

// Local/Session Storage Keys
const STORAGE_KEYS = {
  AUTH: 'sadim_inventory_auth_v2',
  ITEMS: 'sadim_inventory_items_v3'
};

/**
 * Formats decimal numbers cleanly without floating-point precision artifacts.
 */
function formatNumberClean(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Number(num.toFixed(4));
}

function getStockStepForUnit(unit) {
  return ['kg', 'L', 'gal'].includes(unit) ? 0.5 : 1;
}

function isLowStockItem(item) {
  const stock = Number(item.stock) || 0;
  if (stock <= 0) return false;
  const threshold = ['kg', 'L', 'gal'].includes(item.unit) ? 5 : 25;
  return stock <= threshold;
}

// -------------------------------------------------------------
// APPLICATION STATE
// -------------------------------------------------------------
const state = {
  isAuthenticated: false,
  currentUser: null,
  activeCategory: 'UPVC', // 'ALL', 'UPVC', 'PPR', 'ELECTRIC', 'HARDWARE'
  activeSubcategory: 'ALL', // 'ALL' or specific subcategory name
  searchQuery: '',
  searchScope: 'ALL', // 'ALL' (entire store) or 'CURRENT' (active category only)
  stockFilter: 'ALL', // 'ALL', 'IN', 'LOW', 'OUT'
  viewMode: 'table', // 'table' or 'grid'
  items: [],
  modalMode: 'add', // 'add' or 'edit'
  editingItemId: null,
  deletingItemId: null,
  sidebarOpen: false
};

// -------------------------------------------------------------
// STORAGE HELPERS
// -------------------------------------------------------------
function loadItemsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(INITIAL_INVENTORY_DATA));
      return JSON.parse(JSON.stringify(INITIAL_INVENTORY_DATA));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : JSON.parse(JSON.stringify(INITIAL_INVENTORY_DATA));
  } catch (err) {
    console.error('Error loading inventory data:', err);
    return JSON.parse(JSON.stringify(INITIAL_INVENTORY_DATA));
  }
}

function saveItemsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(state.items));
  } catch (err) {
    console.error('Error saving inventory data:', err);
  }
}

function checkAuthSession() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEYS.AUTH);
    if (saved) {
      const auth = JSON.parse(saved);
      if (auth && auth.username === AUTH_CREDENTIALS.username) {
        state.isAuthenticated = true;
        state.currentUser = auth.username;
      }
    }
  } catch (e) {
    console.warn('Session read error:', e);
  }
}

function saveAuthSession(username) {
  sessionStorage.setItem(
    STORAGE_KEYS.AUTH,
    JSON.stringify({ username, loggedAt: new Date().toISOString() })
  );
}

function clearAuthSession() {
  sessionStorage.removeItem(STORAGE_KEYS.AUTH);
}

// -------------------------------------------------------------
// TOAST NOTIFICATION SYSTEM
// -------------------------------------------------------------
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgStyles = {
    success: 'bg-emerald-600 text-white shadow-emerald-500/20',
    error: 'bg-rose-600 text-white shadow-rose-500/20',
    info: 'bg-blue-600 text-white shadow-blue-500/20',
    warning: 'bg-amber-600 text-white shadow-amber-500/20'
  };

  const icons = {
    success: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
    error: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
    info: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    warning: `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`
  };

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg font-medium text-sm border border-white/10 transition-all transform toast-enter ${bgStyles[type] || bgStyles.info}`;
  toast.innerHTML = `
    ${icons[type] || icons.info}
    <div class="flex-1">${escapeHtml(message)}</div>
    <button class="opacity-70 hover:opacity-100 ml-2" onclick="this.parentElement.remove()">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}

// -------------------------------------------------------------
// AUTHENTICATION LOGIC (Strictly private, zero credential hints)
// -------------------------------------------------------------
function handleLogin(e) {
  if (e) e.preventDefault();

  const usernameInput = document.getElementById('login-username');
  const passwordInput = document.getElementById('login-password');
  const errorBox = document.getElementById('login-error');
  const errorText = document.getElementById('login-error-text');

  const username = usernameInput ? usernameInput.value.trim() : '';
  const password = passwordInput ? passwordInput.value : '';

  if (username === AUTH_CREDENTIALS.username && password === AUTH_CREDENTIALS.password) {
    if (errorBox) errorBox.classList.add('hidden');
    state.isAuthenticated = true;
    state.currentUser = username;
    saveAuthSession(username);
    if (passwordInput) passwordInput.value = '';
    showToast('Signed in successfully. Welcome to the dashboard.', 'success');
    renderApp();
  } else {
    if (errorBox && errorText) {
      errorText.textContent = 'Invalid username or password. Please check your credentials and try again.';
      errorBox.classList.remove('hidden');

      const card = document.getElementById('login-card');
      if (card) {
        card.classList.remove('animate-shake');
        void card.offsetWidth; // trigger reflow
        card.classList.add('animate-shake');
      }
    }
  }
}

function handleLogout() {
  state.isAuthenticated = false;
  state.currentUser = null;
  clearAuthSession();

  const usernameInput = document.getElementById('login-username');
  const passwordInput = document.getElementById('login-password');
  const errorBox = document.getElementById('login-error');
  if (usernameInput) usernameInput.value = '';
  if (passwordInput) passwordInput.value = '';
  if (errorBox) errorBox.classList.add('hidden');

  showToast('You have been signed out.', 'info');
  renderApp();
}

// -------------------------------------------------------------
// SEARCH & FILTERING ENGINE
// -------------------------------------------------------------
function getFilteredItems() {
  const hasQuery = Boolean(state.searchQuery && state.searchQuery.trim().length > 0);
  const q = hasQuery ? state.searchQuery.trim().toLowerCase() : '';

  return state.items.filter(item => {
    const unit = item.unit || 'pcs';

    // 1. Search Query Filter
    if (hasQuery) {
      const matchName = item.name.toLowerCase().includes(q);
      const matchSize = (item.size || '').toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchSub = (item.subcategory || '').toLowerCase().includes(q);
      const matchUnit = unit.toLowerCase().includes(q);
      const matchId = item.id.toLowerCase().includes(q);
      const matchPrice = item.price.toString().includes(q);
      const matchStock = `${item.stock} ${unit}`.toLowerCase().includes(q);

      if (
        !matchName &&
        !matchSize &&
        !matchCat &&
        !matchSub &&
        !matchUnit &&
        !matchId &&
        !matchPrice &&
        !matchStock
      ) {
        return false;
      }
    }

    // 2. Category Scope Filter
    const isSearchingEntireStore = hasQuery && state.searchScope === 'ALL';
    if (!isSearchingEntireStore && state.activeCategory !== 'ALL') {
      if (item.category !== state.activeCategory) return false;

      // 3. Subcategory Filter
      const categoryMeta = CATEGORIES[state.activeCategory];
      if (categoryMeta && categoryMeta.subcategories.length > 0) {
        if (state.activeSubcategory !== 'ALL' && item.subcategory !== state.activeSubcategory) {
          return false;
        }
      }
    }

    // 4. Stock Status Filter
    if (state.stockFilter === 'LOW') {
      return isLowStockItem(item);
    } else if (state.stockFilter === 'OUT') {
      return Number(item.stock) === 0;
    } else if (state.stockFilter === 'IN') {
      return Number(item.stock) > 0;
    }

    return true;
  });
}

function highlightText(text, query) {
  if (!text) return '';
  const escaped = escapeHtml(text);
  if (!query || !query.trim()) return escaped;

  const cleanQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${cleanQuery})`, 'gi');
  return escaped.replace(regex, '<mark class="search-highlight">$1</mark>');
}

function handleSearchInput(query) {
  state.searchQuery = query;
  syncSearchInputs(query);
  toggleSearchClearButtons(Boolean(query && query.trim().length > 0));
  renderSearchAutocomplete(query);
  renderItemList();
  renderSearchBanner();
}

function syncSearchInputs(value) {
  const globalInput = document.getElementById('global-search-input');
  const tableInput = document.getElementById('search-items-input');
  const mobileInput = document.getElementById('mobile-search-input');

  if (globalInput && globalInput.value !== value) globalInput.value = value;
  if (tableInput && tableInput.value !== value) tableInput.value = value;
  if (mobileInput && mobileInput.value !== value) mobileInput.value = value;
}

function toggleSearchClearButtons(show) {
  const globalClear = document.getElementById('global-search-clear-btn');
  const tableClear = document.getElementById('table-search-clear-btn');
  const mobileClear = document.getElementById('mobile-search-clear-btn');

  const method = show ? 'remove' : 'add';
  globalClear?.classList[method]('hidden');
  tableClear?.classList[method]('hidden');
  mobileClear?.classList[method]('hidden');
}

function clearSearchQuery() {
  state.searchQuery = '';
  syncSearchInputs('');
  toggleSearchClearButtons(false);
  closeSearchAutocomplete();
  renderItemList();
  renderSearchBanner();
}

function handleSearchScopeChange(scope) {
  state.searchScope = scope;
  renderItemList();
  renderSearchBanner();
  renderSearchAutocomplete(state.searchQuery);
}

function renderSearchAutocomplete(query) {
  const dropdown = document.getElementById('search-autocomplete-dropdown');
  if (!dropdown) return;

  if (!query || query.trim().length === 0) {
    dropdown.classList.add('hidden');
    dropdown.innerHTML = '';
    return;
  }

  const q = query.trim().toLowerCase();
  const matches = state.items
    .filter(item => {
      if (
        state.searchScope === 'CURRENT' &&
        state.activeCategory !== 'ALL' &&
        item.category !== state.activeCategory
      ) {
        return false;
      }
      const unit = item.unit || 'pcs';
      return (
        item.name.toLowerCase().includes(q) ||
        (item.size && item.size.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q) ||
        (item.subcategory && item.subcategory.toLowerCase().includes(q)) ||
        unit.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    })
    .slice(0, 7);

  if (matches.length === 0) {
    dropdown.innerHTML = `
      <div class="p-4 text-center text-slate-500">
        <div class="text-xs font-semibold">No items matching "${escapeHtml(query)}"</div>
        <div class="text-[11px] text-slate-400 mt-0.5">Try searching by product name, size, unit, or category</div>
      </div>
    `;
    dropdown.classList.remove('hidden');
    return;
  }

  let html = `
    <div class="bg-slate-50 px-3.5 py-2 border-b border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider">
      <span>Search Matches (${matches.length})</span>
      <span class="text-blue-600 font-semibold normal-case">Click to locate</span>
    </div>
    <div class="divide-y divide-slate-100 max-h-80 overflow-y-auto">
  `;

  matches.forEach(item => {
    const unit = item.unit || 'pcs';
    const qty = formatNumberClean(item.stock);
    let stockBadge = '';
    if (qty === 0) {
      stockBadge = `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-rose-100 text-rose-700">Out of Stock</span>`;
    } else if (isLowStockItem(item)) {
      stockBadge = `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-700">Low: ${qty} ${escapeHtml(unit)}</span>`;
    } else {
      stockBadge = `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-700">${qty} ${escapeHtml(unit)} in stock</span>`;
    }

    const subText = item.subcategory ? ` • ${item.subcategory}` : '';
    const sizeText = item.size ? `Size: ${item.size}` : 'Size: -';

    html += `
      <div 
        onclick="selectAutocompleteItem('${item.id}', '${item.category}', '${item.subcategory || ''}')" 
        class="p-3 hover:bg-blue-50/80 cursor-pointer transition-colors flex items-center justify-between gap-3 group">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg bg-blue-100/70 text-blue-700 flex items-center justify-center font-bold text-xs uppercase flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            ${escapeHtml(item.name.substring(0, 2))}
          </div>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-semibold text-slate-800 truncate group-hover:text-blue-600">
              ${highlightText(item.name, query)}
            </div>
            <div class="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5 flex-wrap">
              <span class="font-bold text-blue-600">${escapeHtml(item.category + subText)}</span>
              <span>&bull;</span>
              <span>${highlightText(sizeText, query)}</span>
            </div>
          </div>
        </div>
        <div class="text-right flex-shrink-0">
          <div class="text-xs font-bold text-slate-800 font-mono-numbers">Rs. ${(Number(item.price) || 0).toLocaleString()}</div>
          <div class="mt-0.5">${stockBadge}</div>
        </div>
      </div>
    `;
  });

  html += `
    </div>
    <div class="bg-slate-50 px-3.5 py-2 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
      <span>Press <kbd class="px-1 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-mono">ESC</kbd> to close</span>
      <button type="button" onclick="closeSearchAutocomplete()" class="text-blue-600 hover:underline font-semibold">Done</button>
    </div>
  `;

  dropdown.innerHTML = html;
  dropdown.classList.remove('hidden');
}

function closeSearchAutocomplete() {
  const dropdown = document.getElementById('search-autocomplete-dropdown');
  if (dropdown) dropdown.classList.add('hidden');
}

function selectAutocompleteItem(itemId, category, subcategory) {
  closeSearchAutocomplete();
  state.activeCategory = category;
  state.activeSubcategory = subcategory || 'ALL';
  renderApp();

  setTimeout(() => {
    const el = document.getElementById(`item-row-${itemId}`) || document.getElementById(`item-card-${itemId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('row-highlight-pulse');
      setTimeout(() => el.classList.remove('row-highlight-pulse'), 2800);
    }
  }, 100);
}

function renderSearchBanner() {
  const banner = document.getElementById('search-results-banner');
  if (!banner) return;

  if (!state.searchQuery || state.searchQuery.trim().length === 0) {
    banner.classList.add('hidden');
    return;
  }

  const filtered = getFilteredItems();
  const q = state.searchQuery.trim();
  const scopeLabel = state.searchScope === 'ALL' ? 'Entire Store' : state.activeCategory;

  banner.classList.remove('hidden');
  banner.innerHTML = `
    <div class="bg-blue-50/90 border border-blue-200/80 rounded-2xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
        <div class="text-xs sm:text-sm text-slate-800">
          Showing results for <strong class="text-blue-700 bg-white px-2 py-0.5 rounded-md border border-blue-200">"${escapeHtml(q)}"</strong>
          in <span class="font-bold text-slate-900">${escapeHtml(scopeLabel)}</span> &bull;
          <span class="font-bold text-blue-600">${filtered.length} item${filtered.length === 1 ? '' : 's'} found</span>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        ${
          state.searchScope === 'CURRENT'
            ? `<button type="button" onclick="handleSearchScopeChange('ALL')" class="text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-blue-200 text-blue-700 hover:bg-blue-100/50 transition-colors">
                Search Entire Store
               </button>`
            : ''
        }
        <button 
          type="button" 
          onclick="clearSearchQuery()" 
          class="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors flex items-center gap-1">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          <span>Clear Search</span>
        </button>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// STATS CALCULATIONS
// -------------------------------------------------------------
function calculateCategoryStats() {
  const targetItems =
    state.activeCategory === 'ALL'
      ? state.items
      : state.items.filter(i => i.category === state.activeCategory);

  const totalItems = targetItems.length;
  const totalStockUnits = formatNumberClean(
    targetItems.reduce((sum, i) => sum + (Number(i.stock) || 0), 0)
  );
  const totalInventoryValue = formatNumberClean(
    targetItems.reduce((sum, i) => sum + (Number(i.price) || 0) * (Number(i.stock) || 0), 0)
  );
  const lowStockCount = targetItems.filter(isLowStockItem).length;

  return {
    totalItems,
    totalStockUnits,
    totalInventoryValue,
    lowStockCount
  };
}

// -------------------------------------------------------------
// ITEM MODAL & OPTIONAL SIZE TOGGLE LOGIC
// -------------------------------------------------------------
function toggleSizeInputVisibility(isChecked, focusInput = false) {
  const wrapper = document.getElementById('size-input-wrapper');
  const sizeInput = document.getElementById('item-size-input');
  if (!wrapper || !sizeInput) return;

  if (isChecked) {
    wrapper.classList.remove('hidden');
    if (focusInput) sizeInput.focus();
  } else {
    wrapper.classList.add('hidden');
    sizeInput.value = '';
  }
}

function updateModalSubcategoryOptions(category) {
  const subcategoryContainer = document.getElementById('subcategory-container');
  const subcategorySelect = document.getElementById('item-subcategory-input');
  const subcategoryHelp = document.getElementById('subcategory-help');

  if (!subcategorySelect || !subcategoryContainer) return;

  const config = CATEGORIES[category];
  subcategorySelect.innerHTML = '';

  if (config && config.subcategories && config.subcategories.length > 0) {
    subcategoryContainer.classList.remove('hidden');
    subcategorySelect.disabled = false;
    subcategorySelect.required = true;
    if (subcategoryHelp) subcategoryHelp.textContent = `Select sub-category for ${category}`;

    config.subcategories.forEach(sub => {
      const opt = document.createElement('option');
      opt.value = sub;
      opt.textContent = sub;
      subcategorySelect.appendChild(opt);
    });
  } else {
    // Hidden for HARDWARE (or any category without subcategories)
    subcategoryContainer.classList.add('hidden');
    subcategorySelect.disabled = true;
    subcategorySelect.required = false;
    const opt = document.createElement('option');
    opt.value = '';
    opt.textContent = '';
    subcategorySelect.appendChild(opt);
  }
}

function openAddItemModal(defaultCategory = null, defaultSubcategory = null) {
  state.modalMode = 'add';
  state.editingItemId = null;

  const modal = document.getElementById('item-modal');
  const title = document.getElementById('modal-title');
  const form = document.getElementById('item-form');
  const categorySelect = document.getElementById('item-category-input');
  const subcategorySelect = document.getElementById('item-subcategory-input');
  const includeSizeCheckbox = document.getElementById('include-size-checkbox');
  const unitSelect = document.getElementById('item-unit-input');

  if (title) title.textContent = 'Add New Inventory Item';
  if (form) form.reset();

  // Default unit: Pieces (pcs)
  if (unitSelect) unitSelect.value = 'pcs';

  // Default checkbox unchecked
  if (includeSizeCheckbox) includeSizeCheckbox.checked = false;
  toggleSizeInputVisibility(false);

  const chosenCategory =
    defaultCategory && defaultCategory !== 'ALL'
      ? defaultCategory
      : state.activeCategory !== 'ALL'
        ? state.activeCategory
        : 'UPVC';

  if (categorySelect) categorySelect.value = chosenCategory;
  updateModalSubcategoryOptions(chosenCategory);

  const activeSub = defaultSubcategory || state.activeSubcategory;
  if (subcategorySelect && !subcategorySelect.disabled && activeSub && activeSub !== 'ALL') {
    subcategorySelect.value = activeSub;
  }

  if (modal) modal.classList.remove('hidden');
  document.getElementById('item-name-input')?.focus();
}

function openEditItemModal(itemId) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;

  state.modalMode = 'edit';
  state.editingItemId = itemId;

  const modal = document.getElementById('item-modal');
  const title = document.getElementById('modal-title');
  const nameInput = document.getElementById('item-name-input');
  const categorySelect = document.getElementById('item-category-input');
  const subcategorySelect = document.getElementById('item-subcategory-input');
  const includeSizeCheckbox = document.getElementById('include-size-checkbox');
  const sizeInput = document.getElementById('item-size-input');
  const unitSelect = document.getElementById('item-unit-input');
  const priceInput = document.getElementById('item-price-input');
  const stockInput = document.getElementById('item-stock-input');

  if (title) title.textContent = `Edit Item: ${item.name}`;
  if (nameInput) nameInput.value = item.name;
  if (categorySelect) categorySelect.value = item.category;

  updateModalSubcategoryOptions(item.category);

  if (subcategorySelect && !subcategorySelect.disabled) {
    subcategorySelect.value = item.subcategory || '';
  }

  const hasSize = Boolean(item.size && item.size.trim() !== '' && item.size.trim() !== '-');
  if (includeSizeCheckbox) includeSizeCheckbox.checked = hasSize;
  toggleSizeInputVisibility(hasSize);
  if (hasSize && sizeInput) {
    sizeInput.value = item.size;
  }

  if (unitSelect) unitSelect.value = item.unit || 'pcs';
  if (priceInput) priceInput.value = item.price;
  if (stockInput) stockInput.value = item.stock;

  if (modal) modal.classList.remove('hidden');
}

function closeItemModal() {
  const modal = document.getElementById('item-modal');
  if (modal) modal.classList.add('hidden');
  state.editingItemId = null;
}

function handleSaveItem(e) {
  if (e) e.preventDefault();

  const nameInput = document.getElementById('item-name-input');
  const categorySelect = document.getElementById('item-category-input');
  const subcategorySelect = document.getElementById('item-subcategory-input');
  const includeSizeCheckbox = document.getElementById('include-size-checkbox');
  const sizeInput = document.getElementById('item-size-input');
  const unitSelect = document.getElementById('item-unit-input');
  const priceInput = document.getElementById('item-price-input');
  const stockInput = document.getElementById('item-stock-input');

  const name = nameInput ? nameInput.value.trim() : '';
  const category = categorySelect ? categorySelect.value : '';
  const subcategory =
    subcategorySelect && !subcategorySelect.disabled && subcategorySelect.value
      ? subcategorySelect.value
      : '';
  const includeSize = Boolean(includeSizeCheckbox && includeSizeCheckbox.checked);
  const size = includeSize && sizeInput ? sizeInput.value.trim() : '';
  const unit = unitSelect && unitSelect.value ? unitSelect.value : 'pcs';
  const rawPrice = priceInput ? parseFloat(priceInput.value) : NaN;
  const rawStock = stockInput ? parseFloat(stockInput.value) : NaN;

  if (!name) {
    showToast('Please enter an item name.', 'error');
    nameInput?.focus();
    return;
  }

  if (includeSize && !size) {
    showToast('Please enter a size or uncheck "Include Size?".', 'error');
    sizeInput?.focus();
    return;
  }

  if (isNaN(rawPrice) || rawPrice < 0) {
    showToast('Please enter a valid non-negative price.', 'error');
    priceInput?.focus();
    return;
  }

  if (isNaN(rawStock) || rawStock < 0) {
    showToast('Please enter a valid non-negative stock quantity.', 'error');
    stockInput?.focus();
    return;
  }

  const price = formatNumberClean(rawPrice);
  const stock = formatNumberClean(rawStock);

  if (state.modalMode === 'edit' && state.editingItemId) {
    const index = state.items.findIndex(i => i.id === state.editingItemId);
    if (index !== -1) {
      state.items[index] = {
        ...state.items[index],
        name,
        size,
        category,
        subcategory,
        unit,
        price,
        stock,
        updatedAt: new Date().toISOString()
      };
      saveItemsToStorage();
      showToast(`Updated "${name}" (${stock} ${unit}) successfully.`, 'success');
    }
  } else {
    const newItem = {
      id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name,
      size,
      category,
      subcategory,
      unit,
      price,
      stock,
      createdAt: new Date().toISOString()
    };
    state.items.unshift(newItem);
    saveItemsToStorage();
    showToast(
      `Added "${name}" (${stock} ${unit}) to ${category}${subcategory ? ' (' + subcategory + ')' : ''}.`,
      'success'
    );

    // Switch active view to show the newly added item immediately
    state.activeCategory = category;
    state.activeSubcategory = subcategory || 'ALL';
  }

  closeItemModal();
  renderApp();
}

function promptDeleteItem(itemId) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;

  state.deletingItemId = itemId;
  const modal = document.getElementById('delete-modal');
  const itemNameEl = document.getElementById('delete-item-name');
  if (itemNameEl) {
    itemNameEl.textContent = `${item.name} (${item.category}${item.subcategory ? ' - ' + item.subcategory : ''})`;
  }
  if (modal) modal.classList.remove('hidden');
}

function closeDeleteModal() {
  const modal = document.getElementById('delete-modal');
  if (modal) modal.classList.add('hidden');
  state.deletingItemId = null;
}

function confirmDeleteItem() {
  if (!state.deletingItemId) return;
  const item = state.items.find(i => i.id === state.deletingItemId);
  const itemName = item ? item.name : 'Item';

  state.items = state.items.filter(i => i.id !== state.deletingItemId);
  saveItemsToStorage();
  closeDeleteModal();
  showToast(`Deleted "${itemName}" from inventory.`, 'info');
  renderApp();
}

function quickAdjustStock(itemId, direction) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;

  const unit = item.unit || 'pcs';
  const step = getStockStepForUnit(unit);
  const newStock = Math.max(0, formatNumberClean(Number(item.stock) + direction * step));
  item.stock = newStock;
  saveItemsToStorage();
  showToast(`Stock for "${item.name}": ${newStock} ${unit}`, 'info');
  renderApp();
}

function resetSampleData() {
  if (
    confirm(
      'Are you sure you want to restore the initial store catalog? Any custom items added will be reset.'
    )
  ) {
    state.items = JSON.parse(JSON.stringify(INITIAL_INVENTORY_DATA));
    saveItemsToStorage();
    showToast('Restored initial inventory catalog.', 'success');
    renderApp();
  }
}

function exportToCSV() {
  const filtered = getFilteredItems();
  if (filtered.length === 0) {
    showToast('No items to export in current view.', 'warning');
    return;
  }

  let csvContent = 'data:text/csv;charset=utf-8,';
  csvContent += 'Item ID,Item Name,Size,Category,Subcategory,Price (PKR),Stock Quantity,Unit,Total Value (PKR)\r\n';

  filtered.forEach(item => {
    const unit = item.unit || 'pcs';
    const qty = formatNumberClean(item.stock);
    const total = formatNumberClean(Number(item.price) * Number(item.stock));
    const row = [
      `"${item.id}"`,
      `"${item.name.replace(/"/g, '""')}"`,
      `"${(item.size || '-').replace(/"/g, '""')}"`,
      `"${item.category}"`,
      `"${item.subcategory || '-'}"`,
      item.price,
      qty,
      `"${unit}"`,
      total
    ].join(',');
    csvContent += row + '\r\n';
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute(
    'download',
    `sadim_inventory_${state.activeCategory.toLowerCase()}_${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast(`Exported ${filtered.length} items to CSV.`, 'success');
}

// -------------------------------------------------------------
// UI RENDERING ENGINE
// -------------------------------------------------------------
function renderApp() {
  const loginView = document.getElementById('login-view');
  const dashboardView = document.getElementById('dashboard-view');

  if (!state.isAuthenticated) {
    if (loginView) loginView.classList.remove('hidden');
    if (dashboardView) dashboardView.classList.add('hidden');
    return;
  }

  if (loginView) loginView.classList.add('hidden');
  if (dashboardView) dashboardView.classList.remove('hidden');

  renderSidebarNavigation();
  renderSubcategoriesNav();
  renderKPIStats();
  renderBreadcrumbAndControls();
  renderSearchBanner();
  renderItemList();
}

function renderSidebarNavigation() {
  const container = document.getElementById('sidebar-nav-items');
  if (!container) return;

  const totalStoreCount = state.items.length;
  const isAllSelected = state.activeCategory === 'ALL';

  let html = `
    <button 
      onclick="switchCategory('ALL')" 
      class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 mb-3 ${
        isAllSelected
          ? 'bg-slate-900 text-white shadow-md font-semibold'
          : 'text-slate-700 hover:bg-slate-100/90 font-medium border border-slate-200/70'
      }">
      <div class="flex items-center gap-3">
        <span class="${isAllSelected ? 'text-blue-400' : 'text-blue-600'}">
          <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
          </svg>
        </span>
        <span class="tracking-wide font-bold">ALL INVENTORY</span>
      </div>
      <span class="text-xs px-2 py-0.5 rounded-full font-mono ${isAllSelected ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700 font-bold'}">
        ${totalStoreCount}
      </span>
    </button>

    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
      Main Categories
    </div>
  `;

  Object.keys(CATEGORIES).forEach(catKey => {
    const isActive = state.activeCategory === catKey;
    const count = state.items.filter(i => i.category === catKey).length;

    let iconSvg = '';
    if (catKey === 'UPVC') {
      iconSvg = `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`;
    } else if (catKey === 'PPR') {
      iconSvg = `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
    } else if (catKey === 'ELECTRIC') {
      iconSvg = `<svg class="w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-amber-500'}" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/></svg>`;
    } else {
      // HARDWARE
      iconSvg = `<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`;
    }

    const activeClasses = isActive
      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30 font-semibold'
      : 'text-slate-700 hover:bg-slate-100/90 font-medium';

    const countBadgeClasses = isActive
      ? 'bg-white/20 text-white'
      : 'bg-slate-200/70 text-slate-700';

    html += `
      <button 
        onclick="switchCategory('${catKey}')" 
        class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 ${activeClasses}">
        <div class="flex items-center gap-3">
          <span class="${isActive ? 'text-white' : 'text-slate-500'}">${iconSvg}</span>
          <span class="tracking-wide">${catKey}</span>
        </div>
        <span class="text-xs px-2 py-0.5 rounded-full font-mono ${countBadgeClasses}">
          ${count}
        </span>
      </button>
    `;
  });

  container.innerHTML = html;
}

function renderSubcategoriesNav() {
  const container = document.getElementById('subcategories-container');
  const tabsList = document.getElementById('subcategory-tabs');
  if (!container || !tabsList) return;

  if (state.activeCategory === 'ALL') {
    container.classList.add('hidden');
    tabsList.innerHTML = '';
    return;
  }

  const currentCategoryMeta = CATEGORIES[state.activeCategory];
  const subcategories = currentCategoryMeta ? currentCategoryMeta.subcategories : [];

  if (!subcategories || subcategories.length === 0) {
    // HARDWARE does not have subcategories
    container.classList.add('hidden');
    tabsList.innerHTML = '';
    return;
  }

  container.classList.remove('hidden');

  const totalCount = state.items.filter(i => i.category === state.activeCategory).length;
  const isAllActive = state.activeSubcategory === 'ALL';

  let html = `
    <button 
      onclick="switchSubcategory('ALL')" 
      class="px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 ${
        isAllActive
          ? 'bg-slate-900 text-white shadow-sm'
          : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
      }">
      <span>All ${state.activeCategory}</span>
      <span class="px-1.5 py-0.5 text-[11px] rounded-full font-mono ${isAllActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}">
        ${totalCount}
      </span>
    </button>
  `;

  subcategories.forEach(sub => {
    const isSubActive = state.activeSubcategory === sub;
    const subCount = state.items.filter(
      i => i.category === state.activeCategory && i.subcategory === sub
    ).length;

    html += `
      <button 
        onclick="switchSubcategory('${sub}')" 
        class="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
          isSubActive
            ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
        }">
        <span>${sub}</span>
        <span class="px-1.5 py-0.5 text-[11px] rounded-full font-mono ${isSubActive ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-700'}">
          ${subCount}
        </span>
      </button>
    `;
  });

  tabsList.innerHTML = html;
}

function renderKPIStats() {
  const stats = calculateCategoryStats();

  const totalItemsEl = document.getElementById('stat-total-items');
  const totalStockEl = document.getElementById('stat-total-stock');
  const totalValueEl = document.getElementById('stat-total-value');
  const lowStockEl = document.getElementById('stat-low-stock');

  if (totalItemsEl) totalItemsEl.textContent = stats.totalItems;
  if (totalStockEl) totalStockEl.textContent = stats.totalStockUnits.toLocaleString();
  if (totalValueEl) totalValueEl.textContent = `Rs. ${stats.totalInventoryValue.toLocaleString()}`;
  if (lowStockEl) lowStockEl.textContent = stats.lowStockCount;
}

function renderBreadcrumbAndControls() {
  const breadcrumbCategory = document.getElementById('breadcrumb-category');
  const breadcrumbSub = document.getElementById('breadcrumb-subcategory');
  const activeTitle = document.getElementById('active-category-title');

  if (state.activeCategory === 'ALL') {
    if (breadcrumbCategory) breadcrumbCategory.textContent = 'All Inventory';
    if (breadcrumbSub) breadcrumbSub.classList.add('hidden');
    if (activeTitle) activeTitle.textContent = 'All Store Inventory';
    return;
  }

  if (breadcrumbCategory) breadcrumbCategory.textContent = state.activeCategory;

  const currentMeta = CATEGORIES[state.activeCategory];
  const hasSub = currentMeta && currentMeta.subcategories.length > 0;

  if (breadcrumbSub) {
    if (hasSub && state.activeSubcategory !== 'ALL') {
      breadcrumbSub.classList.remove('hidden');
      breadcrumbSub.textContent = `/ ${state.activeSubcategory}`;
    } else {
      breadcrumbSub.classList.add('hidden');
    }
  }

  if (activeTitle) {
    let title = state.activeCategory;
    if (hasSub && state.activeSubcategory !== 'ALL') {
      title += ` — ${state.activeSubcategory}`;
    }
    activeTitle.textContent = title;
  }
}

function renderItemList() {
  const filtered = getFilteredItems();
  const tableContainer = document.getElementById('inventory-table-container');
  const gridContainer = document.getElementById('inventory-grid-container');
  const emptyState = document.getElementById('empty-inventory-state');
  const resultsCount = document.getElementById('results-count-text');

  if (resultsCount) {
    const q = state.searchQuery ? ` matching "${escapeHtml(state.searchQuery)}"` : '';
    resultsCount.textContent = `Showing ${filtered.length} item${filtered.length === 1 ? '' : 's'}${q}`;
  }

  if (filtered.length === 0) {
    if (tableContainer) tableContainer.classList.add('hidden');
    if (gridContainer) gridContainer.classList.add('hidden');
    if (emptyState) {
      emptyState.classList.remove('hidden');
      const emptyDesc = document.getElementById('empty-state-desc');
      if (emptyDesc) {
        if (state.searchQuery) {
          emptyDesc.innerHTML = `No products found matching <strong>"${escapeHtml(state.searchQuery)}"</strong> in this view.`;
        } else {
          emptyDesc.textContent = 'There are no items in this category yet. Click "Add New Item" to add stock.';
        }
      }
    }
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  if (state.viewMode === 'grid') {
    if (tableContainer) tableContainer.classList.add('hidden');
    if (gridContainer) {
      gridContainer.classList.remove('hidden');
      renderGridCards(filtered, gridContainer);
    }
  } else {
    if (gridContainer) gridContainer.classList.add('hidden');
    if (tableContainer) {
      tableContainer.classList.remove('hidden');
      renderTableRows(filtered);
    }
  }
}

function renderTableRows(items) {
  const tbody = document.getElementById('inventory-table-body');
  if (!tbody) return;

  const q = state.searchQuery;
  let html = '';

  items.forEach((item, index) => {
    const unit = item.unit || 'pcs';
    const qty = formatNumberClean(item.stock);
    const step = getStockStepForUnit(unit);

    let stockBadge = '';
    let stockColorClass = '';
    if (qty === 0) {
      stockBadge = `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
        <span class="w-1.5 h-1.5 rounded-full bg-rose-600"></span> Out of Stock
      </span>`;
      stockColorClass = 'text-rose-600 font-bold';
    } else if (isLowStockItem(item)) {
      stockBadge = `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
        <span class="w-1.5 h-1.5 rounded-full bg-amber-600"></span> Low Stock
      </span>`;
      stockColorClass = 'text-amber-700 font-bold';
    } else {
      stockBadge = `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> In Stock
      </span>`;
      stockColorClass = 'text-slate-800 font-semibold';
    }

    const sizeDisplay =
      item.size && item.size.trim() !== ''
        ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-mono font-semibold bg-slate-100 text-slate-800 border border-slate-200">${highlightText(item.size, q)}</span>`
        : `<span class="text-slate-400 font-mono text-sm">-</span>`;

    const subcategoryBadge = item.subcategory
      ? `<span class="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200">${highlightText(item.subcategory, q)}</span>`
      : `<span class="text-xs text-slate-400 font-mono">-</span>`;

    const totalVal = formatNumberClean((Number(item.price) || 0) * qty);
    const stockWithUnitHtml = `${highlightText(String(qty), q)} <span class="text-xs font-medium text-slate-500">${highlightText(unit, q)}</span>`;

    html += `
      <tr id="item-row-${item.id}" class="hover:bg-slate-50/80 transition-colors border-b border-slate-200/80 group">
        <td class="py-3.5 px-4 text-xs font-mono text-slate-400">
          #${index + 1}
        </td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs uppercase flex-shrink-0 border border-blue-100">
              ${escapeHtml(item.name.substring(0, 2))}
            </div>
            <div>
              <div class="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-sm">
                ${highlightText(item.name, q)}
              </div>
              <div class="text-[11px] text-slate-400 font-mono">ID: ${highlightText(item.id, q)}</div>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4">
          ${sizeDisplay}
        </td>
        <td class="py-3.5 px-4">
          <span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            ${highlightText(item.category, q)}
          </span>
        </td>
        <td class="py-3.5 px-4">
          ${subcategoryBadge}
        </td>
        <td class="py-3.5 px-4">
          <span class="font-mono-numbers font-semibold text-slate-900 text-sm">
            Rs. ${(Number(item.price) || 0).toLocaleString()}
          </span>
        </td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-2">
            <span class="font-mono-numbers text-sm whitespace-nowrap ${stockColorClass}">
              ${stockWithUnitHtml}
            </span>
            <div class="inline-flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              <button 
                onclick="quickAdjustStock('${item.id}', -1)" 
                title="Decrease ${step} ${escapeHtml(unit)}"
                class="w-5 h-5 flex items-center justify-center rounded text-slate-600 hover:bg-white hover:text-slate-900 transition-all text-xs font-bold ${qty === 0 ? 'opacity-30 cursor-not-allowed' : ''}" 
                ${qty === 0 ? 'disabled' : ''}>
                -
              </button>
              <button 
                onclick="quickAdjustStock('${item.id}', 1)" 
                title="Increase ${step} ${escapeHtml(unit)}"
                class="w-5 h-5 flex items-center justify-center rounded text-slate-600 hover:bg-white hover:text-slate-900 transition-all text-xs font-bold">
                +
              </button>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4">
          ${stockBadge}
        </td>
        <td class="py-3.5 px-4">
          <span class="font-mono-numbers text-xs text-slate-600">
            Rs. ${totalVal.toLocaleString()}
          </span>
        </td>
        <td class="py-3.5 px-4 text-right">
          <div class="flex items-center justify-end gap-1">
            <button 
              onclick="openEditItemModal('${item.id}')" 
              title="Edit Item"
              class="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
            </button>
            <button 
              onclick="promptDeleteItem('${item.id}')" 
              title="Delete Item"
              class="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

function renderGridCards(items, container) {
  const q = state.searchQuery;
  let html = '';

  items.forEach(item => {
    const unit = item.unit || 'pcs';
    const qty = formatNumberClean(item.stock);
    const step = getStockStepForUnit(unit);

    let stockBadge = '';
    if (qty === 0) {
      stockBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">Out of Stock</span>`;
    } else if (isLowStockItem(item)) {
      stockBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">Low: ${qty} ${escapeHtml(unit)}</span>`;
    } else {
      stockBadge = `<span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">Stock: ${qty} ${escapeHtml(unit)}</span>`;
    }

    const subcategoryText = item.subcategory ? ` • ${item.subcategory}` : '';
    const sizeText = item.size && item.size.trim() !== '' ? item.size : '-';

    html += `
      <div id="item-card-${item.id}" class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm card-hover flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-3">
            <span class="text-[11px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
              ${highlightText(item.category + subcategoryText, q)}
            </span>
            ${stockBadge}
          </div>

          <h3 class="text-base font-bold text-slate-900 mb-1 leading-snug">
            ${highlightText(item.name, q)}
          </h3>
          <p class="text-xs text-slate-500 mb-4 font-mono">
            Size: <strong class="text-slate-800">${highlightText(sizeText, q)}</strong>
          </p>

          <div class="bg-slate-50 rounded-xl p-3 mb-4 flex items-center justify-between border border-slate-100">
            <div>
              <div class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Unit Price</div>
              <div class="text-base font-bold text-slate-900 font-mono-numbers">Rs. ${(Number(item.price) || 0).toLocaleString()}</div>
            </div>
            <div class="text-right">
              <div class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Quantity</div>
              <div class="text-base font-bold text-slate-800 font-mono-numbers">${highlightText(String(qty), q)} ${highlightText(unit, q)}</div>
            </div>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div class="inline-flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
            <button 
              onclick="quickAdjustStock('${item.id}', -1)" 
              title="Decrease ${step} ${escapeHtml(unit)}"
              class="w-6 h-6 flex items-center justify-center rounded text-slate-700 hover:bg-white text-xs font-bold ${qty === 0 ? 'opacity-30 cursor-not-allowed' : ''}" 
              ${qty === 0 ? 'disabled' : ''}>-</button>
            <span class="px-2 text-xs font-semibold font-mono text-slate-700">${qty} ${escapeHtml(unit)}</span>
            <button 
              onclick="quickAdjustStock('${item.id}', 1)" 
              title="Increase ${step} ${escapeHtml(unit)}"
              class="w-6 h-6 flex items-center justify-center rounded text-slate-700 hover:bg-white text-xs font-bold">+</button>
          </div>

          <div class="flex items-center gap-1">
            <button 
              onclick="openEditItemModal('${item.id}')" 
              title="Edit Item"
              class="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
            </button>
            <button 
              onclick="promptDeleteItem('${item.id}')" 
              title="Delete Item"
              class="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// -------------------------------------------------------------
// EVENT HANDLERS & NAVIGATION SWITCHERS
// -------------------------------------------------------------
function switchCategory(catKey) {
  state.activeCategory = catKey;
  state.activeSubcategory = 'ALL';
  closeMobileSidebar();
  renderApp();
}

function switchSubcategory(subKey) {
  state.activeSubcategory = subKey;
  renderApp();
}

function setStockFilter(filter) {
  state.stockFilter = filter;
  renderItemList();
}

function setViewMode(mode) {
  state.viewMode = mode;
  const tableBtn = document.getElementById('view-mode-table-btn');
  const gridBtn = document.getElementById('view-mode-grid-btn');

  if (mode === 'table') {
    tableBtn?.classList.add('bg-white', 'shadow-sm', 'text-blue-600');
    tableBtn?.classList.remove('text-slate-500');
    gridBtn?.classList.remove('bg-white', 'shadow-sm', 'text-blue-600');
    gridBtn?.classList.add('text-slate-500');
  } else {
    gridBtn?.classList.add('bg-white', 'shadow-sm', 'text-blue-600');
    gridBtn?.classList.remove('text-slate-500');
    tableBtn?.classList.remove('bg-white', 'shadow-sm', 'text-blue-600');
    tableBtn?.classList.add('text-slate-500');
  }

  renderItemList();
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById('main-sidebar');
  const overlay = document.getElementById('mobile-sidebar-overlay');
  state.sidebarOpen = !state.sidebarOpen;

  if (state.sidebarOpen) {
    sidebar?.classList.remove('-translate-x-full');
    overlay?.classList.remove('hidden');
  } else {
    sidebar?.classList.add('-translate-x-full');
    overlay?.classList.add('hidden');
  }
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('main-sidebar');
  const overlay = document.getElementById('mobile-sidebar-overlay');
  state.sidebarOpen = false;
  sidebar?.classList.add('-translate-x-full');
  overlay?.classList.add('hidden');
}

function togglePasswordVisibility() {
  const pwdInput = document.getElementById('login-password');
  const eyeIcon = document.getElementById('pwd-eye-icon');
  if (!pwdInput) return;

  if (pwdInput.type === 'password') {
    pwdInput.type = 'text';
    if (eyeIcon) {
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/>`;
    }
  } else {
    pwdInput.type = 'password';
    if (eyeIcon) {
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>`;
    }
  }
}

function escapeHtml(string) {
  if (!string) return '';
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// -------------------------------------------------------------
// INITIALIZATION
// -------------------------------------------------------------
window.addEventListener('DOMContentLoaded', () => {
  checkAuthSession();
  state.items = loadItemsFromStorage();

  // Category dropdown listener inside Add/Edit Modal
  const categorySelect = document.getElementById('item-category-input');
  if (categorySelect) {
    categorySelect.addEventListener('change', e => {
      updateModalSubcategoryOptions(e.target.value);
    });
  }

  // Include Size checkbox toggle listener
  const includeSizeCheckbox = document.getElementById('include-size-checkbox');
  if (includeSizeCheckbox) {
    includeSizeCheckbox.addEventListener('change', e => {
      toggleSizeInputVisibility(e.target.checked, true);
    });
  }

  // Search inputs listeners
  const globalSearchInput = document.getElementById('global-search-input');
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', e => handleSearchInput(e.target.value));
    globalSearchInput.addEventListener('focus', () => {
      if (state.searchQuery && state.searchQuery.trim().length > 0) {
        renderSearchAutocomplete(state.searchQuery);
      }
    });
  }

  const tableSearchInput = document.getElementById('search-items-input');
  if (tableSearchInput) {
    tableSearchInput.addEventListener('input', e => handleSearchInput(e.target.value));
  }

  const mobileSearchInput = document.getElementById('mobile-search-input');
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', e => handleSearchInput(e.target.value));
  }

  // Keyboard shortcuts (Ctrl+K or '/' to focus search, Esc to close dropdown/modals)
  window.addEventListener('keydown', e => {
    if (!state.isAuthenticated) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const searchBox = document.getElementById('global-search-input');
      searchBox?.focus();
      searchBox?.select();
    }
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      const searchBox = document.getElementById('global-search-input');
      searchBox?.focus();
      searchBox?.select();
    }
    if (e.key === 'Escape') {
      closeSearchAutocomplete();
      closeItemModal();
      closeDeleteModal();
    }
  });

  // Close autocomplete dropdown on outside click
  document.addEventListener('click', e => {
    const searchContainer = document.getElementById('global-search-container');
    if (searchContainer && !searchContainer.contains(e.target)) {
      closeSearchAutocomplete();
    }
  });

  renderApp();
});
