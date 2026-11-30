(() => {
  'use strict';

  const I18N = {
    ru: {
      giftsCat: 'Подарки',
      searchPlaceholder: 'Поиск по названию NFT / номеру',
      feed: 'Feed',
      chipNft: 'NFT',
      chipModel: 'Модель',
      chipBackdrop: 'Фон',
      chipSymbol: 'Символ',
      chipPrice: 'Цена',
      chipPremarket: 'Пре-Маркет',
      chipLuckyBuy: 'Lucky Buy',
      chipUnupgraded: 'Неулучшенные',
      chipCrafted: 'Скрафченные',
      chipTransferable: 'Передаваемые',
      chipStakeable: 'Можно стейкать',
      buyBulk: 'Купить оптом',
      buyBulkConfirm: 'В корзину',
      navMarket: 'Маркет',
      navOrders: 'Ордера',
      navHub: 'Игровой хаб',
      navFrost: 'Frost Fest',
      navStorage: 'Хранилище',
      allOrders: 'Все ордера',
      myOrders: 'Мои ордера',
      colCollection: 'Коллекция',
      colQty: 'Кол-во',
      colPrice: 'Цена',
      noMyOrders: 'У вас пока нет активных ордеров',
      createOrder: 'Создать ордер',
      onSaleTab: 'На продаже',
      storageTab: 'Хранилище',
      emptyOnSaleTitle: 'Нет подарков в продаже',
      emptyOnSaleSub: 'Выставьте предметы на продажу — они появятся здесь.',
      emptyStorageTitle: 'Хранилище пусто',
      emptyStorageSub: 'Купите подарки на маркете или переведите их через @mrktbank.',
      viewGiftsBtn: 'Посмотреть подарки',
      mrktPoints: 'MRKT Points',
      luckyCards: 'Lucky Cards',
      twoFaOff: 'Выкл.',
      twoFaOn: 'Вкл.',
      twoFaLabel: 'Двухфакторная аутентификация',
      cs2Skins: 'CS2-скины',
      freeWithdrawBanner: 'БЕСПЛАТНЫЙ ВЫВОД ПОДАРКОВ!',
      gramBalanceLabel: 'Баланс GRAM',
      ordersLabel: 'Ордера',
      offersLabel: 'Офферы',
      quickActionsTitle: 'БЫСТРЫЕ ДЕЙСТВИЯ',
      actionWithdraw: 'Вывод',
      actionDeposit: 'Ввод',
      actionAdd: 'Добавить',
      historyTitle: 'ИСТОРИЯ',
      hubTitle: 'Игровой хаб',
      hubSubtitle: 'Испытайте удачу с Lucky Cards и участвуйте в розыгрышах подарков',
      playLuckySpin: 'Испытать удачу (1 Lucky Card)',
      activeGiveaways: 'Розыгрыши каналов',
      joinGiveaway: 'Участвовать',
      joinedGiveaway: 'Вы участвуете ✓',
      frostTitle: 'Frost Fest',
      frostSubtitle: 'Зимние коллекции, праздничные NFT и бонусные задания',
      buyNow: 'Купить сейчас',
      model: 'Модель',
      backdrop: 'Фон',
      symbol: 'Узор',
      floor: 'Флор',
      fee: 'Комиссия',
      seller: 'Продавец',
      listForSale: 'Выставить на продажу',
      cancelSale: 'Снять с продажи',
      cartTitle: 'Корзина',
      cartEmpty: 'Корзина пуста',
      checkoutAll: 'Купить все',
      depositTitle: 'Пополнение GRAM и подарков',
      filtersTitle: 'Фильтры маркета',
      resetFilters: 'Сбросить',
      applyFilters: 'Применить',
    },
    en: {
      giftsCat: 'Gifts',
      searchPlaceholder: 'Search by NFT name / number',
      feed: 'Feed',
      chipNft: 'NFT',
      chipModel: 'Model',
      chipBackdrop: 'Backdrop',
      chipSymbol: 'Symbol',
      chipPrice: 'Price',
      chipPremarket: 'Pre-Market',
      chipLuckyBuy: 'Lucky Buy',
      chipUnupgraded: 'Unupgraded',
      chipCrafted: 'Crafted',
      chipTransferable: 'Transferable',
      chipStakeable: 'Stakeable',
      buyBulk: 'Buy in bulk',
      buyBulkConfirm: 'Add to cart',
      navMarket: 'Market',
      navOrders: 'Orders',
      navHub: 'Game Hub',
      navFrost: 'Frost Fest',
      navStorage: 'Storage',
      allOrders: 'All Orders',
      myOrders: 'My Orders',
      colCollection: 'Collection',
      colQty: 'Qty',
      colPrice: 'Price',
      noMyOrders: 'You have no active orders yet',
      createOrder: 'Create Order',
      onSaleTab: 'On Sale',
      storageTab: 'Storage',
      emptyOnSaleTitle: 'No gifts on sale',
      emptyOnSaleSub: 'List items for sale — they will appear here.',
      emptyStorageTitle: 'Storage is empty',
      emptyStorageSub: 'Buy gifts on the Market or transfer them via @mrktbank.',
      viewGiftsBtn: 'Browse Gifts',
      mrktPoints: 'MRKT Points',
      luckyCards: 'Lucky Cards',
      twoFaOff: 'Off',
      twoFaOn: 'On',
      twoFaLabel: 'Two-factor authentication',
      cs2Skins: 'CS2 Skins',
      freeWithdrawBanner: 'FREE GIFT WITHDRAWALS!',
      gramBalanceLabel: 'GRAM Balance',
      ordersLabel: 'Orders',
      offersLabel: 'Offers',
      quickActionsTitle: 'QUICK ACTIONS',
      actionWithdraw: 'Withdraw',
      actionDeposit: 'Deposit',
      actionAdd: 'Add',
      historyTitle: 'HISTORY',
      hubTitle: 'Game Hub',
      hubSubtitle: 'Try your luck with Lucky Cards and join channel gift drops',
      playLuckySpin: 'Try Lucky Buy (1 Lucky Card)',
      activeGiveaways: 'Channel Giveaways',
      joinGiveaway: 'Join',
      joinedGiveaway: 'Joined ✓',
      frostTitle: 'Frost Fest',
      frostSubtitle: 'Winter collections, seasonal NFTs and bonus rewards',
      buyNow: 'Buy Now',
      model: 'Model',
      backdrop: 'Backdrop',
      symbol: 'Symbol',
      floor: 'Floor',
      fee: 'Fee',
      seller: 'Seller',
      listForSale: 'List for Sale',
      cancelSale: 'Cancel Sale',
      cartTitle: 'Cart',
      cartEmpty: 'Cart is empty',
      checkoutAll: 'Checkout All',
      depositTitle: 'Deposit GRAM & Gifts',
      filtersTitle: 'Market Filters',
      resetFilters: 'Reset',
      applyFilters: 'Apply',
    },
  };

  const SVG = {
    diamond: (cls = 'w-4', fill = '#FACC15', facet = '#FEF08A') =>
      `<svg class="${cls}" viewBox="0 0 24 24" fill="none" width="15" height="15"><path d="M6.5 4.5H17.5L22 10L12 20.5L2 10L6.5 4.5Z" fill="${fill}"/><path d="M6.5 4.5H17.5L15 10H9L6.5 4.5Z" fill="${facet}" fill-opacity="0.45"/></svg>`,
    clover: (size = 14, color = 'currentColor') =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" style="color:${color}"><path d="M12 10.5C9.5 10.5 8 8.6 8 6.5C8 4.4 9.7 3 12 3C14.3 3 16 4.4 16 6.5C16 8.6 14.5 10.5 12 10.5ZM10.5 12C10.5 14.5 8.6 16 6.5 16C4.4 16 3 14.3 3 12C3 9.7 4.4 8 6.5 8C8.6 8 10.5 9.5 10.5 12ZM13.5 12C13.5 9.5 15.4 8 17.5 8C19.6 8 21 9.7 21 12C21 14.3 19.6 16 17.5 16C15.4 16 13.5 14.5 13.5 12ZM12 13.5C14.5 13.5 16 15.4 16 17.5C16 19.6 14.3 21 12 21C9.7 21 8 19.6 8 17.5C8 15.4 9.5 13.5 12 13.5Z" fill="currentColor"/><path d="M12 14L13.5 22H10.8L12 14Z" fill="currentColor"/></svg>`,
    mrktPoint: () =>
      `<svg width="26" height="26" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="13" fill="#EAB308"/><circle cx="14" cy="14" r="10.5" fill="#FACC15"/><path d="M9 19V10.2C9 9.65 9.65 9.35 10.08 9.7L14 12.9L17.92 9.7C18.35 9.35 19 9.65 19 10.2V19" stroke="#18181B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    frost: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`,
    bag: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    megaphone: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
    menu: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    cart: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
    check: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    plus: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    gift: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>`,
    crosshair: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/></svg>`,
    sticker: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M14 3v4a2 2 0 0 0 2 2h4"/></svg>`,
    send: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
    search: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    sliders: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>`,
    doc: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
    sort: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>`,
    grid: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    gamepad: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>`,
    box: (size = 18) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    lock: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    tag: (size = 40) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
    x: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    trash: (size = 14) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    arrowDown: (size = 16) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>`,
    info: (size = 15) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
  };

  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const formatGram = (val) => {
    const n = Number(val);
    if (n >= 1000) return n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ');
    if (Number.isInteger(n)) return String(n);
    return String(+n.toFixed(4));
  };

  const formatCountdown = (sec) => {
    if (sec <= 0) return '00:00:00';
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const initialTabFromUrl = () => {
    const p = new URLSearchParams(window.location.search).get('tab');
    const map = { market: 'market', orders: 'orders', hub: 'hub', giveaways: 'hub', frost: 'frost', storage: 'storage', gifts: 'storage', profile: 'profile' };
    return map[p] || 'market';
  };

  const ui = {
    lang: 'ru',
    activeTab: initialTabFromUrl(),
    category: 'gifts',
    ordersSubTab: 'all',
    storageSubTab: 'on_sale',
    profileAssetTab: 'gifts',
    stakeableOnly: false,
    ordersPriceDesc: true,
    bulkMode: false,
    bulkSelected: new Set(),
    modal: null, // { type: 'detail'|'filter'|'cart'|'feed'|'deposit'|'order'|'menu', gift?, orderCol? }
    toast: null,
    filters: {
      query: '',
      collections: [],
      backdrops: [],
      minPrice: '',
      maxPrice: '',
      preMarketOnly: false,
      luckyBuyOnly: false,
      unupgradedOnly: false,
      craftedOnly: false,
      transferableOnly: false,
      sort: 'price_asc',
    },
    server: null,
  };

  const t = (key) => I18N[ui.lang][key] || key;

  let toastTimer = null;
  const showToast = (msg) => {
    ui.toast = msg;
    render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      ui.toast = null;
      render();
    }, 2400);
  };

  const api = async (url, method = 'GET', body = null) => {
    const opts = { method, headers: {} };
    if (body !== null) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    const res = await fetch(url, opts);
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || 'Ошибка запроса');
    if (data.state) ui.server = data.state;
    else if (data.marketGifts) ui.server = data;
    return data;
  };

  const renderToolbar = (mode) => {
    if (!ui.server) return '';
    const cartCount = ui.server.cartIds.length;
    const showExtra = mode !== 'orders';
    const showSearch = mode !== 'orders';
    const f = ui.filters;

    return `
      <div class="cat-row">
        <div class="cat-pills">
          <button class="cat-pill ${ui.category === 'gifts' ? 'active' : ''}" data-cat="gifts">${SVG.gift(14)}<span>${t('giftsCat')}</span></button>
          <button class="cat-pill ${ui.category === 'cs2' ? 'active' : ''}" data-cat="cs2">${SVG.crosshair(14)}</button>
          ${showExtra ? `<button class="cat-pill ${ui.category === 'stickers' ? 'active' : ''}" data-cat="stickers">${SVG.sticker(14)}</button>
          <button class="cat-pill ${ui.category === 'channels' ? 'active' : ''}" data-cat="channels">${SVG.send(14)}</button>` : ''}
        </div>
        ${showExtra ? `<button class="icon-sq" id="btn-open-cart" aria-label="${t('cartTitle')}">${SVG.cart(16)}${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}</button>` : ''}
      </div>
      ${showSearch ? `
      <div class="search-row">
        <div class="search-wrap">
          <span class="search-icon">${SVG.search(14)}</span>
          <input class="search-input" id="search-input" value="${esc(f.query)}" placeholder="${esc(t('searchPlaceholder'))}" />
          ${f.query ? `<button class="search-clear" id="btn-clear-search">${SVG.x(13)}</button>` : ''}
        </div>
        <button class="feed-btn" id="btn-open-feed">${SVG.doc(14)}<span>${t('feed')}</span></button>
      </div>` : ''}
      <div class="chips-row">
        <div class="chips-scroll">
          <button class="chip icon-only" id="btn-open-filter">${SVG.sliders(14)}</button>
          <button class="chip ${f.collections.length ? 'active' : ''}" data-open-filter="1">${t('chipNft')} ▾</button>
          <button class="chip" data-open-filter="1">${t('chipModel')} ▾</button>
          <button class="chip ${f.backdrops.length ? 'active' : ''}" data-open-filter="1">${t('chipBackdrop')} ▾</button>
          <button class="chip" data-open-filter="1">${t('chipSymbol')} ▾</button>
          <button class="chip ${f.minPrice || f.maxPrice ? 'active' : ''}" data-open-filter="1">${t('chipPrice')} ▾</button>
          ${mode === 'orders'
            ? `<button class="chip ${ui.stakeableOnly ? 'active' : ''}" id="btn-toggle-stakeable">${t('chipStakeable')}</button>`
            : `
              <button class="chip ${f.preMarketOnly ? 'active' : ''}" data-toggle-filter="preMarketOnly">${t('chipPremarket')}</button>
              <button class="chip ${f.luckyBuyOnly ? 'active' : ''}" data-toggle-filter="luckyBuyOnly">${SVG.clover(12, '#34D399')}<span>${t('chipLuckyBuy')}</span></button>
              <button class="chip ${f.unupgradedOnly ? 'active' : ''}" data-toggle-filter="unupgradedOnly">${t('chipUnupgraded')}</button>
              <button class="chip ${f.craftedOnly ? 'active' : ''}" data-toggle-filter="craftedOnly">${t('chipCrafted')}</button>
              <button class="chip ${f.transferableOnly ? 'active' : ''}" data-toggle-filter="transferableOnly">${t('chipTransferable')}</button>
            `}
        </div>
        <button class="chip icon-only" id="btn-toggle-sort">${SVG.sort(14)}</button>
      </div>
    `;
  };

  const renderGiftCard = (g, showCartBtn = true) => {
    const inCart = ui.server.cartIds.includes(g.id);
    const bulkSel = ui.bulkSelected.has(g.id);
    return `
      <article class="nft-card ${bulkSel ? 'bulk-selected' : ''}">
        <button class="nft-img-btn" data-gift-id="${esc(g.id)}">
          <img class="nft-img" src="${esc(g.imageUrl)}" alt="${esc(g.collectionTitle)} #${g.number}" />
          ${g.isFrostFest ? `<span class="badge-frost">${SVG.frost(10)}<span>Frost Fest</span></span>` : ''}
          <span class="badge-stack-right">
            ${g.hasLuckyBuy ? `<span class="badge-sq">${SVG.clover(13, '#fff')}</span>` : ''}
            ${g.hasBagBadge ? `<span class="badge-sq">${SVG.bag(12)}</span>` : ''}
          </span>
          ${g.isMinted ? `<span class="badge-minted">Minted</span>` : ''}
          ${ui.bulkMode ? `<span class="bulk-check ${bulkSel ? 'on' : ''}">${SVG.check(13)}</span>` : ''}
        </button>
        <button class="nft-meta-btn" data-gift-id="${esc(g.id)}">
          <div class="nft-title">${esc(g.collectionTitle)}</div>
          <div class="nft-num mono">#${g.number}</div>
        </button>
        <div class="nft-actions">
          <button class="price-btn mono" data-gift-id="${esc(g.id)}">
            ${SVG.diamond('', '#A1A1AA', '#E4E4E7')}
            <span>${formatGram(g.priceGram)}</span>
          </button>
          ${showCartBtn ? `<button class="cart-btn ${inCart ? 'in-cart' : ''}" data-cart-id="${esc(g.id)}" aria-label="В корзину">${inCart ? SVG.check(14) : SVG.cart(14)}</button>` : ''}
        </div>
      </article>
    `;
  };

  const filteredMarketGifts = () => {
    const f = ui.filters;
    const q = f.query.trim().toLowerCase();
    const minP = f.minPrice ? parseFloat(f.minPrice) : null;
    const maxP = f.maxPrice ? parseFloat(f.maxPrice) : null;
    const list = ui.server.marketGifts.filter((g) => {
      if (f.collections.length && !f.collections.includes(g.collectionTitle)) return false;
      if (f.backdrops.length && !f.backdrops.includes(g.backdropName)) return false;
      if (minP !== null && !Number.isNaN(minP) && g.priceGram < minP) return false;
      if (maxP !== null && !Number.isNaN(maxP) && g.priceGram > maxP) return false;
      if (f.preMarketOnly && !g.isPreMarket) return false;
      if (f.luckyBuyOnly && !g.hasLuckyBuy) return false;
      if (f.unupgradedOnly && !g.isUnupgraded) return false;
      if (f.craftedOnly && !g.isCrafted) return false;
      if (f.transferableOnly && !g.isTransferable) return false;
      if (q && !`${g.collectionTitle} ${g.modelName} ${g.backdropName} #${g.number}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return [...list].sort((a, b) => (f.sort === 'price_desc' ? b.priceGram - a.priceGram : a.priceGram - b.priceGram));
  };

  const renderMarket = () => {
    const list = filteredMarketGifts();
    return `
      ${renderToolbar('market')}
      ${ui.category !== 'gifts'
        ? `<div class="surface-card" style="padding:48px 16px;text-align:center;">
             <div style="font-size:14px;font-weight:700;">${esc(ui.category.toUpperCase())}</div>
             <p style="font-size:12px;color:#9ca3af;margin:6px 0 14px;">Вернитесь во вкладку «Подарки» для просмотра NFT-каталога.</p>
             <button class="empty-cta" style="margin-top:0" data-cat="gifts">${t('giftsCat')}</button>
           </div>`
        : `<div class="nft-grid">${list.map((g) => renderGiftCard(g, true)).join('')}</div>`}
      ${ui.category === 'gifts' ? `
      <div class="bulk-floating">
        <button class="bulk-pill ${ui.bulkMode ? 'active' : ''}" id="btn-bulk-toggle">${SVG.cart(14)}<span>${t('buyBulk')}</span></button>
        ${ui.bulkMode && ui.bulkSelected.size > 0 ? `<button class="bulk-confirm" id="btn-bulk-confirm">${t('buyBulkConfirm')} (${ui.bulkSelected.size})</button>` : ''}
      </div>` : ''}
    `;
  };

  const renderOrders = () => {
    let cols = ui.server.orderCollections.filter((c) => {
      if (ui.stakeableOnly && !c.stakeable) return false;
      if (ui.filters.collections.length && !ui.filters.collections.includes(c.title)) return false;
      return true;
    });
    cols = [...cols].sort((a, b) => (ui.ordersPriceDesc ? b.maxPrice - a.maxPrice : a.maxPrice - b.maxPrice));

    return `
      ${renderToolbar('orders')}
      <div class="subtabs-bar">
        <div class="subtabs-left">
          <button class="subtab-btn ${ui.ordersSubTab === 'all' ? 'active' : ''}" data-orders-sub="all">${t('allOrders')}</button>
          <button class="subtab-btn ${ui.ordersSubTab === 'mine' ? 'active' : ''}" data-orders-sub="mine">${t('myOrders')}${ui.server.userOrders.length ? ` (${ui.server.userOrders.length})` : ''}</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;padding-bottom:6px;">
          <button class="yellow-plus-btn" id="btn-new-order">${SVG.plus(16)}</button>
          <span style="color:#9ca3af;display:inline-flex;">${SVG.info(16)}</span>
        </div>
      </div>
      ${ui.ordersSubTab === 'all'
        ? `<div>
            <div class="orders-head">
              <span>${t('colCollection')}</span>
              <span>${t('colQty')}</span>
              <button id="btn-orders-sort" style="border:none;background:transparent;color:#9ca3af;display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:11px;cursor:pointer;">
                <span>${t('colPrice')}</span>${SVG.sort(12)}
              </button>
            </div>
            ${cols.map((c) => `
              <button class="orders-row" data-order-col="${esc(c.id)}">
                <div class="orders-col-info">
                  <img class="thumb-32" src="${esc(c.imageUrl)}" alt="${esc(c.title)}" />
                  <span style="font-size:13px;font-weight:500;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(c.title)}</span>
                </div>
                <div style="padding-right:12px;">
                  <div class="mono" style="font-size:11px;color:#9ca3af;">${c.filledCount}/${c.totalCount}</div>
                  <div class="progress-track"><div class="progress-fill" style="width:${(c.filledCount / c.totalCount) * 100}%"></div></div>
                </div>
                <div class="mono" style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:12px;font-weight:600;color:#fff;">
                  ${SVG.diamond('', '#A1A1AA', '#E4E4E7')}<span>${formatGram(c.minPrice)}</span><span style="color:#71717a">-</span>${SVG.diamond('', '#A1A1AA', '#E4E4E7')}<span>${formatGram(c.maxPrice)}</span>
                </div>
              </button>`).join('')}
          </div>`
        : ui.server.userOrders.length === 0
        ? `<div class="empty-box"><p style="font-size:13px;color:#9ca3af;">${t('noMyOrders')}</p><button class="empty-cta" style="background:#FACC15;color:#000;font-weight:700;" id="btn-new-order-empty">${t('createOrder')}</button></div>`
        : ui.server.userOrders.map((o) => `
            <div class="surface-card" style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:10px;">
                <img class="thumb-32" src="${esc(o.imageUrl)}" alt="" />
                <div>
                  <div style="font-size:13px;font-weight:600;">${esc(o.collectionTitle)}</div>
                  <div class="mono" style="font-size:11px;color:#9ca3af;">${o.filledCount}/${o.totalCount} · ${formatGram(o.priceGram)} GRAM</div>
                </div>
              </div>
              <button class="chip" data-cancel-order="${esc(o.id)}">${ui.lang === 'ru' ? 'Отменить' : 'Cancel'}</button>
            </div>`).join('')}
    `;
  };

  const renderHub = () => `
    <div style="display:flex;align-items:center;gap:10px;padding-top:4px;">
      <div class="icon-sq" style="width:36px;height:36px;color:#fff;">${SVG.gamepad(20)}</div>
      <div>
        <div style="font-size:15px;font-weight:700;">${t('hubTitle')}</div>
        <div style="font-size:11.5px;color:#9ca3af;">${t('hubSubtitle')}</div>
      </div>
    </div>
    <div class="surface-card" style="background:linear-gradient(135deg,#1b231e,#1b1c21);border-color:rgba(52,211,153,0.28);display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:38px;border-radius:10px;background:rgba(52,211,153,0.18);color:#34d399;display:flex;align-items:center;justify-content:center;">${SVG.clover(20)}</div>
          <div>
            <div style="font-size:14px;font-weight:700;">Lucky Buy</div>
            <div style="font-size:11.5px;color:#9ca3af;">${ui.server.luckyCards} Lucky Cards</div>
          </div>
        </div>
        <span class="mono" style="padding:4px 10px;border-radius:8px;background:rgba(52,211,153,0.15);color:#6ee7b7;font-size:12px;font-weight:700;">🍀 ${ui.server.luckyCards}</span>
      </div>
      <button class="cta-yellow" style="background:#10b981;padding:10px;" id="btn-play-lucky">${t('playLuckySpin')}</button>
    </div>
    <div style="font-size:13px;font-weight:700;padding-top:4px;">🏆 ${t('activeGiveaways')}</div>
    ${ui.server.giveaways.map((gw) => {
      const pct = Math.min(100, Math.round((gw.participantsCount / gw.maxParticipants) * 100));
      return `
        <div class="surface-card" style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;gap:12px;">
            <img src="${esc(gw.imageUrl)}" alt="" style="width:54px;height:54px;border-radius:10px;object-fit:cover;flex-shrink:0;" />
            <div style="flex:1;min-width:0;">
              <div style="display:flex;justify-content:space-between;font-size:11px;color:#9ca3af;">
                <span style="font-weight:600;color:#e4e4e7;">${esc(gw.hostChannel)}</span>
                <span class="mono">${formatCountdown(gw.endsInSeconds)}</span>
              </div>
              <div style="font-size:13.5px;font-weight:700;margin-top:2px;">${esc(gw.title)}</div>
              <div style="font-size:12px;color:#facc15;font-weight:600;margin-top:2px;">${esc(gw.prizeLabel)}</div>
            </div>
          </div>
          <div>
            <div class="mono" style="display:flex;justify-content:space-between;font-size:11px;color:#9ca3af;margin-bottom:4px;">
              <span>${gw.participantsCount} / ${gw.maxParticipants}</span>
              <span>🏆 ${gw.winnersCount} · ~${formatGram(gw.prizeGramValue)} GRAM</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
          <button class="empty-cta" style="margin-top:0;width:100%;${gw.joined ? 'background:rgba(16,185,129,0.16);color:#6ee7b7;border:1px solid rgba(16,185,129,0.35);' : ''}" data-join-gw="${esc(gw.id)}">
            ${gw.joined ? t('joinedGiveaway') : t('joinGiveaway')}
          </button>
        </div>`;
    }).join('')}
  `;

  const renderFrost = () => {
    const frostGifts = ui.server.marketGifts.filter((g) => g.isFrostFest);
    return `
      <div class="surface-card" style="background:linear-gradient(135deg,#0f2942,#162235,#1b1c21);border-color:rgba(56,189,248,0.3);display:flex;align-items:center;gap:10px;">
        <div class="icon-sq frost" style="width:40px;height:40px;background:rgba(56,189,248,0.18);">${SVG.frost(20)}</div>
        <div>
          <div style="font-size:15px;font-weight:700;">${t('frostTitle')}</div>
          <div style="font-size:11.5px;color:#bae6fd;">${t('frostSubtitle')}</div>
        </div>
      </div>
      <div class="nft-grid">${frostGifts.map((g) => renderGiftCard(g, true)).join('')}</div>
    `;
  };

  const renderStorage = () => {
    const onSale = ui.server.myGifts.filter((g) => g.isOnSale);
    const stored = ui.server.myGifts.filter((g) => !g.isOnSale);
    const list = ui.storageSubTab === 'on_sale' ? onSale : stored;
    return `
      ${renderToolbar('storage')}
      <div class="subtabs-bar">
        <div class="subtabs-left">
          <button class="subtab-btn ${ui.storageSubTab === 'on_sale' ? 'active' : ''}" data-storage-sub="on_sale">${t('onSaleTab')} (${onSale.length})</button>
          <button class="subtab-btn ${ui.storageSubTab === 'storage' ? 'active' : ''}" data-storage-sub="storage">${t('storageTab')} (${stored.length})</button>
        </div>
        <span style="color:#9ca3af;padding-bottom:8px;">${SVG.info(16)}</span>
      </div>
      ${list.length === 0
        ? `<div class="empty-box">
             <div style="color:#71717a;">${SVG.tag(40)}</div>
             <h3 class="empty-title">${ui.storageSubTab === 'on_sale' ? t('emptyOnSaleTitle') : t('emptyStorageTitle')}</h3>
             <p class="empty-sub">${ui.storageSubTab === 'on_sale' ? t('emptyOnSaleSub') : t('emptyStorageSub')}</p>
             <button class="empty-cta" id="btn-go-market">${t('viewGiftsBtn')}</button>
           </div>`
        : `<div class="nft-grid">${list.map((g) => renderGiftCard(g, false)).join('')}</div>`}
    `;
  };

  const renderProfile = () => {
    const s = ui.server;
    return `
      <div class="grid-2">
        <div class="surface-card stat-card">
          ${SVG.mrktPoint()}
          <div>
            <div class="stat-val mono">${s.points}</div>
            <div class="stat-lbl">${t('mrktPoints')}</div>
          </div>
        </div>
        <div class="surface-card stat-card">
          <div style="width:28px;height:28px;border-radius:999px;background:rgba(16,185,129,0.16);color:#34d399;display:flex;align-items:center;justify-content:center;">${SVG.clover(16)}</div>
          <div>
            <div class="stat-val mono">${s.luckyCards}</div>
            <div class="stat-lbl">${t('luckyCards')}</div>
          </div>
        </div>
      </div>

      <button class="surface-card twofa-row" id="btn-toggle-2fa">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:28px;height:28px;border-radius:8px;background:rgba(245,158,11,0.16);color:#fbbf24;display:flex;align-items:center;justify-content:center;">${SVG.lock(15)}</div>
          <div>
            <div style="font-size:13px;font-weight:700;">${s.twoFaEnabled ? t('twoFaOn') : t('twoFaOff')}</div>
            <div style="font-size:11px;color:#9ca3af;">${t('twoFaLabel')}</div>
          </div>
        </div>
        <span class="switch-track ${s.twoFaEnabled ? 'on' : ''}"><span class="switch-thumb"></span></span>
      </button>

      <div class="grid-2" style="border-bottom:1px solid rgba(255,255,255,0.08);">
        <button class="subtab-btn ${ui.profileAssetTab === 'gifts' ? 'active' : ''}" style="display:flex;align-items:center;justify-content:center;gap:6px;" data-prof-asset="gifts">${SVG.gift(14)}<span>${t('giftsCat')}</span></button>
        <button class="subtab-btn ${ui.profileAssetTab === 'cs2' ? 'active' : ''}" style="display:flex;align-items:center;justify-content:center;gap:6px;" data-prof-asset="cs2">${SVG.crosshair(14)}<span>${t('cs2Skins')}</span></button>
      </div>

      <div class="promo-rainbow">
        <span>${t('freeWithdrawBanner')}</span>
        <img src="/static/nfts/plushpepe-142.jpg" alt="Plush Pepe" />
      </div>

      <div class="grid-2">
        <div class="gram-balance-card">
          ${SVG.diamond('', '#FACC15', '#FEF08A')}
          <div>
            <div class="mono" style="font-size:20px;font-weight:700;line-height:1;">${formatGram(s.balanceGram)}</div>
            <div style="font-size:11.5px;color:#9ca3af;margin-top:6px;">${t('gramBalanceLabel')}</div>
          </div>
        </div>
        <div class="mini-stack">
          <button class="mini-stack-card" id="btn-prof-orders">
            <span style="display:flex;align-items:center;gap:8px;">${SVG.doc(14)}<span>${t('ordersLabel')}</span></span>
            <span class="mono" style="font-weight:700;color:#fff;">${s.userOrders.length}</span>
          </button>
          <div class="mini-stack-card gold">
            <span>% ${t('offersLabel')}</span>
            <span class="mono" style="font-weight:700;color:#fff;">${s.offersCount}</span>
          </div>
        </div>
      </div>

      <div style="font-size:11px;font-weight:600;color:#71717a;letter-spacing:0.05em;padding-top:4px;">${t('quickActionsTitle')}</div>
      <div class="grid-3">
        <button class="quick-btn" id="btn-withdraw">${SVG.arrowDown(15)}<span>${t('actionWithdraw')}</span></button>
        <button class="quick-btn" id="btn-prof-deposit">${SVG.plus(15)}<span>${t('actionDeposit')}</span></button>
        <button class="quick-btn" id="btn-prof-add">${SVG.gift(15)}<span>${t('actionAdd')}</span></button>
      </div>

      <div style="font-size:11px;font-weight:600;color:#71717a;letter-spacing:0.05em;padding-top:6px;">${t('historyTitle')}</div>
      <div style="font-size:12px;color:#9ca3af;">${esc(s.profileHistory[0]?.dateGroup || '28 октября')}</div>
      ${s.profileHistory.map((h) => `
        <div class="history-row">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:32px;height:32px;border-radius:8px;background:#25272e;display:flex;align-items:center;justify-content:center;">${SVG.clover(15, '#e4e4e7')}</div>
            <div>
              <div style="font-size:13px;font-weight:600;">${esc(h.title)}</div>
              <div class="mono" style="font-size:11px;color:#71717a;">${esc(h.time)}</div>
            </div>
          </div>
          <div class="mono" style="display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;">
            <span>${esc(h.deltaText.split(' ')[0])}</span>
            ${h.isClover ? SVG.clover(13, '#e4e4e7') : SVG.diamond('', '#A1A1AA', '#E4E4E7')}
            <span>${esc(h.deltaText.split(' ').slice(1).join(' '))}</span>
          </div>
        </div>`).join('')}
    `;
  };

  const renderModal = () => {
    const m = ui.modal;
    if (!m) return '';
    let title = '';
    let body = '';

    if (m.type === 'detail' && m.gift) {
      const g = m.gift;
      const inCart = ui.server.cartIds.includes(g.id);
      title = `${g.collectionTitle} #${g.number}`;
      body = `
        <div class="detail-img-wrap"><img class="nft-img" src="${esc(g.imageUrl)}" alt="${esc(title)}" /></div>
        <div class="grid-3">
          <div class="surface-card" style="padding:10px;"><div style="font-size:10px;color:#71717a;">${t('model')}</div><div style="font-size:12px;font-weight:600;margin-top:2px;">${esc(g.modelName)}</div><div class="mono" style="font-size:10.5px;color:#9ca3af;">${g.modelRarityPercent}%</div></div>
          <div class="surface-card" style="padding:10px;"><div style="font-size:10px;color:#71717a;">${t('backdrop')}</div><div style="font-size:12px;font-weight:600;margin-top:2px;">${esc(g.backdropName)}</div><div class="mono" style="font-size:10.5px;color:#9ca3af;">${g.backdropRarityPercent}%</div></div>
          <div class="surface-card" style="padding:10px;"><div style="font-size:10px;color:#71717a;">${t('symbol')}</div><div style="font-size:12px;font-weight:600;margin-top:2px;">${esc(g.symbolName)}</div><div class="mono" style="font-size:10.5px;color:#9ca3af;">${g.symbolRarityPercent}%</div></div>
        </div>
        <div class="surface-card" style="padding:0;">
          <div style="padding:8px 12px;display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid rgba(255,255,255,0.05);"><span style="color:#9ca3af;">${t('floor')}</span><span class="mono" style="font-weight:600;">${formatGram(g.floorGram)} GRAM</span></div>
          <div style="padding:8px 12px;display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid rgba(255,255,255,0.05);"><span style="color:#9ca3af;">${t('fee')}</span><span class="mono" style="color:#34d399;font-weight:600;">0.9%</span></div>
          <div style="padding:8px 12px;display:flex;justify-content:space-between;font-size:12px;"><span style="color:#9ca3af;">${t('seller')}</span><span>${esc(g.sellerUsername)}</span></div>
        </div>
        ${g.isOwnedByMe
          ? `<div style="display:flex;gap:8px;"><input id="sell-price-input" type="number" step="0.1" value="${formatGram(g.isOnSale ? g.priceGram : g.floorGram)}" class="search-input mono" style="padding-left:12px;" /><button class="cta-yellow" style="width:auto;padding:0 16px;" id="btn-list-gift">${t('listForSale')}</button></div>
             ${g.isOnSale ? `<button class="empty-cta" style="margin-top:0;width:100%;color:#fb7185;" id="btn-cancel-sale">${t('cancelSale')}</button>` : ''}`
          : `<div style="display:flex;gap:8px;">
              <button class="cta-yellow" id="btn-buy-one">${t('buyNow')} · ${formatGram(g.priceGram)} GRAM</button>
              <button class="icon-sq" style="width:46px;height:44px;border-radius:12px;" id="btn-detail-cart">${inCart ? SVG.check(16) : SVG.cart(16)}</button>
            </div>`}
      `;
    } else if (m.type === 'cart') {
      const items = ui.server.marketGifts.filter((g) => ui.server.cartIds.includes(g.id));
      const total = items.reduce((s, g) => s + g.priceGram, 0);
      title = `${t('cartTitle')} (${items.length})`;
      body = items.length === 0
        ? `<div style="padding:36px 0;text-align:center;color:#9ca3af;font-size:13px;">${t('cartEmpty')}</div>`
        : `${items.map((i) => `
            <div class="surface-card" style="padding:8px;display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${esc(i.imageUrl)}" class="thumb-32" style="width:40px;height:40px;" />
                <div><div style="font-size:13px;font-weight:600;">${esc(i.collectionTitle)} #${i.number}</div><div style="font-size:11px;color:#9ca3af;">${esc(i.modelName)}</div></div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="mono" style="font-size:12.5px;font-weight:700;">${formatGram(i.priceGram)}</span>
                <button class="icon-sq" style="width:28px;height:28px;" data-remove-cart="${esc(i.id)}">${SVG.trash(13)}</button>
              </div>
            </div>`).join('')}
          <button class="cta-yellow" id="btn-checkout-all">${t('checkoutAll')} (${items.length}) · ${formatGram(total)} GRAM</button>`;
    } else if (m.type === 'feed') {
      title = 'Live Feed';
      body = ui.server.feed.map((ev) => `
        <div class="surface-card" style="padding:8px 10px;display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="${esc(ev.imageUrl)}" class="thumb-32" style="width:38px;height:38px;" />
            <div>
              <div style="font-size:12.5px;font-weight:600;">${esc(ev.collectionTitle)} #${ev.giftNumber}</div>
              <div style="font-size:11px;color:#9ca3af;">${esc(ev.actor)} · ${esc(ev.timeAgo)}</div>
            </div>
          </div>
          <span class="mono" style="font-size:12px;font-weight:700;">${formatGram(ev.priceGram)} GRAM</span>
        </div>`).join('');
    } else if (m.type === 'deposit') {
      title = t('depositTitle');
      body = `
        <button class="cta-yellow" id="btn-demo-deposit">+100 GRAM (тестовое пополнение)</button>
        <div class="surface-card" style="font-size:12px;color:#d4d4d8;">Отправьте подарок боту @mrktbank или протестируйте добавление NFT в Хранилище:</div>
        <button class="empty-cta" style="margin-top:0;width:100%;" id="btn-demo-add-nft">Добавить тестовый NFT в Хранилище</button>
      `;
    } else if (m.type === 'filter') {
      const cols = [...new Set(ui.server.marketGifts.map((g) => g.collectionTitle))];
      title = t('filtersTitle');
      body = `
        <div style="font-size:11px;font-weight:600;color:#9ca3af;">${t('chipNft')}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${cols.map((c) => `<button class="chip ${ui.filters.collections.includes(c) ? 'active' : ''}" data-filter-col="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
        <div class="grid-2">
          <input id="f-min" class="search-input mono" style="padding-left:10px;" type="number" placeholder="От GRAM" value="${esc(ui.filters.minPrice)}" />
          <input id="f-max" class="search-input mono" style="padding-left:10px;" type="number" placeholder="До GRAM" value="${esc(ui.filters.maxPrice)}" />
        </div>
        <div class="grid-2">
          <button class="empty-cta" style="margin-top:0;" id="btn-filter-reset">${t('resetFilters')}</button>
          <button class="cta-yellow" style="padding:10px;" id="btn-filter-apply">${t('applyFilters')}</button>
        </div>
      `;
    } else if (m.type === 'order') {
      const cols = ui.server.orderCollections;
      const selId = m.orderCol?.id || cols[0]?.id;
      title = t('createOrder');
      body = `
        <select id="order-col-select" class="search-input" style="padding-left:10px;">
          ${cols.map((c) => `<option value="${esc(c.id)}" ${c.id === selId ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}
        </select>
        <input id="order-price-input" class="search-input mono" style="padding-left:10px;" type="number" step="0.1" value="15" />
        <button class="cta-yellow" id="btn-submit-order">${t('createOrder')}</button>
      `;
    } else if (m.type === 'menu') {
      title = 'MRKT';
      body = `
        <div class="surface-card" style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:13px;font-weight:600;">Язык / Language</span>
          <div style="display:flex;gap:6px;">
            <button class="chip ${ui.lang === 'ru' ? 'active' : ''}" data-set-lang="ru">RU</button>
            <button class="chip ${ui.lang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
          </div>
        </div>
        <div class="surface-card" style="font-size:12px;color:#9ca3af;">
          <div style="color:#fff;font-weight:600;margin-bottom:4px;">Python FastAPI + aiogram 3</div>
          <div>Бот OceanGram: @mrkt_offbot</div>
        </div>
      `;
    }

    return `
      <div class="sheet-backdrop" id="sheet-backdrop">
        <div class="sheet-panel">
          <div class="sheet-header">
            <div class="sheet-handle"></div>
            <div class="sheet-title-row">
              <h3 class="sheet-title">${esc(title)}</h3>
              <button class="sheet-close" id="btn-close-sheet">${SVG.x(15)}</button>
            </div>
          </div>
          <div class="sheet-body">${body}</div>
        </div>
      </div>
    `;
  };

  const render = () => {
    const root = document.getElementById('app');
    if (!root || !ui.server) return;
    const savedScrollY = window.scrollY;
    const s = ui.server;
    const initial = (s.username || 'W')[0].toUpperCase();

    let viewHtml = '';
    if (ui.activeTab === 'market') viewHtml = renderMarket();
    else if (ui.activeTab === 'orders') viewHtml = renderOrders();
    else if (ui.activeTab === 'hub') viewHtml = renderHub();
    else if (ui.activeTab === 'frost') viewHtml = renderFrost();
    else if (ui.activeTab === 'storage') viewHtml = renderStorage();
    else if (ui.activeTab === 'profile') viewHtml = renderProfile();

    root.innerHTML = `
      <div class="phone-frame">
        ${ui.toast ? `<div class="toast"><div class="toast-inner">${esc(ui.toast)}</div></div>` : ''}
        <header class="topbar">
          <div class="topbar-left">
            <button class="profile-pill ${ui.activeTab === 'profile' ? 'active' : ''}" id="btn-profile">
              <span class="avatar-sq">${esc(initial)}</span>
              ${ui.activeTab === 'profile'
                ? `<span style="font-size:13px;font-weight:600;">${esc(s.username)}</span>`
                : `<span class="balance-inline mono">${SVG.diamond('', '#FACC15', '#FEF08A')}<span>${formatGram(s.balanceGram)}</span></span>`}
            </button>
            ${ui.activeTab === 'profile' ? '' : `<button class="plus-circle" id="btn-top-deposit">${SVG.plus(12)}</button>`}
          </div>
          <div class="topbar-actions">
            <button class="icon-sq frost" id="btn-top-frost">${SVG.frost(16)}</button>
            <button class="icon-sq" id="btn-top-bag">${SVG.bag(15)}</button>
            <button class="icon-sq" id="btn-top-feed">${SVG.megaphone(15)}</button>
            <button class="icon-sq" id="btn-top-menu">${SVG.menu(15)}</button>
          </div>
        </header>

        <main class="main-content">${viewHtml}</main>

        <nav class="bottom-nav">
          <div class="bottom-nav-grid">
            <button class="nav-item ${ui.activeTab === 'market' ? 'active' : ''}" data-nav="market">${SVG.grid(18)}<span>${t('navMarket')}</span></button>
            <button class="nav-item ${ui.activeTab === 'orders' ? 'active' : ''}" data-nav="orders">${SVG.doc(18)}<span>${t('navOrders')}</span></button>
            <button class="nav-item ${ui.activeTab === 'hub' ? 'active' : ''}" data-nav="hub">${SVG.gamepad(18)}<span>${t('navHub')}</span></button>
            <button class="nav-item frost ${ui.activeTab === 'frost' ? 'active' : ''}" data-nav="frost">${SVG.frost(18)}<span>${t('navFrost')}</span></button>
            <button class="nav-item ${ui.activeTab === 'storage' ? 'active' : ''}" data-nav="storage">${SVG.box(18)}<span>${t('navStorage')}</span></button>
          </div>
          <div class="watermark">@mrkt</div>
        </nav>

        ${renderModal()}
      </div>
    `;

    window.scrollTo(0, savedScrollY);
    bindEvents();
  };

  const bindEvents = () => {
    const on = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.onclick = fn;
    };

    on('btn-profile', () => {
      ui.activeTab = ui.activeTab === 'profile' ? 'market' : 'profile';
      render();
    });
    on('btn-top-deposit', () => { ui.modal = { type: 'deposit' }; render(); });
    on('btn-top-bag', () => { ui.modal = { type: 'deposit' }; render(); });
    on('btn-top-frost', () => { ui.activeTab = 'frost'; render(); });
    on('btn-top-feed', () => { ui.modal = { type: 'feed' }; render(); });
    on('btn-top-menu', () => { ui.modal = { type: 'menu' }; render(); });
    on('btn-open-cart', () => { ui.modal = { type: 'cart' }; render(); });
    on('btn-open-feed', () => { ui.modal = { type: 'feed' }; render(); });
    on('btn-open-filter', () => { ui.modal = { type: 'filter' }; render(); });
    on('btn-close-sheet', () => { ui.modal = null; render(); });

    const backdrop = document.getElementById('sheet-backdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target === backdrop) { ui.modal = null; render(); }
      };
    }

    const search = document.getElementById('search-input');
    if (search) {
      search.oninput = (e) => {
        ui.filters.query = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInput = document.getElementById('search-input');
        if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(pos, pos); }
      };
    }
    on('btn-clear-search', () => { ui.filters.query = ''; render(); });
    on('btn-toggle-sort', () => {
      ui.filters.sort = ui.filters.sort === 'price_asc' ? 'price_desc' : 'price_asc';
      render();
    });
    on('btn-toggle-stakeable', () => { ui.stakeableOnly = !ui.stakeableOnly; render(); });
    on('btn-orders-sort', () => { ui.ordersPriceDesc = !ui.ordersPriceDesc; render(); });
    on('btn-new-order', () => { ui.modal = { type: 'order', orderCol: null }; render(); });
    on('btn-new-order-empty', () => { ui.modal = { type: 'order', orderCol: null }; render(); });
    on('btn-go-market', () => { ui.activeTab = 'market'; render(); });
    on('btn-prof-orders', () => { ui.activeTab = 'orders'; render(); });
    on('btn-prof-deposit', () => { ui.modal = { type: 'deposit' }; render(); });
    on('btn-prof-add', () => { ui.modal = { type: 'deposit' }; render(); });
    on('btn-withdraw', () => showToast('Запрос на вывод GRAM отправлен (демо)'));

    on('btn-bulk-toggle', () => {
      ui.bulkMode = !ui.bulkMode;
      ui.bulkSelected.clear();
      render();
    });

    on('btn-bulk-confirm', async () => {
      try {
        await api('/api/cart/bulk', 'POST', { giftIds: [...ui.bulkSelected] });
        const count = ui.bulkSelected.size;
        ui.bulkMode = false;
        ui.bulkSelected.clear();
        showToast(`Добавлено в корзину: ${count} шт.`);
      } catch (e) { showToast(e.message); }
    });

    on('btn-toggle-2fa', async () => {
      await api('/api/profile/two-fa', 'POST');
      render();
    });

    on('btn-play-lucky', async () => {
      try {
        const res = await api('/api/hub/lucky', 'POST');
        showToast(res.message);
      } catch (e) { showToast(e.message); }
    });

    on('btn-buy-one', async () => {
      try {
        const g = ui.modal.gift;
        await api('/api/buy', 'POST', { giftIds: [g.id] });
        ui.modal = null;
        showToast(`Куплено: ${g.collectionTitle} #${g.number}`);
      } catch (e) { showToast(e.message); }
    });

    on('btn-detail-cart', async () => {
      const g = ui.modal.gift;
      const res = await api('/api/cart/toggle', 'POST', { giftId: g.id });
      showToast(res.added ? `${g.collectionTitle} #${g.number} в корзине` : 'Убрано из корзины');
    });

    on('btn-list-gift', async () => {
      const p = parseFloat(document.getElementById('sell-price-input')?.value || '0');
      if (!Number.isNaN(p) && p > 0) {
        await api('/api/storage/list', 'POST', { giftId: ui.modal.gift.id, priceGram: p });
        ui.modal = null;
        showToast(`Выставлено за ${formatGram(p)} GRAM`);
      }
    });

    on('btn-cancel-sale', async () => {
      await api('/api/storage/cancel', 'POST', { giftId: ui.modal.gift.id });
      ui.modal = null;
      showToast('Снято с продажи');
    });

    on('btn-checkout-all', async () => {
      try {
        const res = await api('/api/buy', 'POST', { giftIds: ui.server.cartIds });
        ui.modal = null;
        showToast(`Куплено (${res.boughtCount}) за ${formatGram(res.total)} GRAM`);
      } catch (e) { showToast(e.message); }
    });

    on('btn-demo-deposit', async () => {
      await api('/api/deposit', 'POST', { amount: 100 });
      ui.modal = null;
      showToast('Баланс пополнен: +100 GRAM');
    });

    on('btn-demo-add-nft', async () => {
      await api('/api/storage/add-demo', 'POST');
      ui.modal = null;
      ui.activeTab = 'storage';
      ui.storageSubTab = 'storage';
      showToast('NFT добавлен в Хранилище');
    });

    on('btn-filter-reset', () => {
      ui.filters = { ...ui.filters, collections: [], backdrops: [], minPrice: '', maxPrice: '', preMarketOnly: false, luckyBuyOnly: false, unupgradedOnly: false, craftedOnly: false, transferableOnly: false };
      ui.modal = null;
      render();
    });

    on('btn-filter-apply', () => {
      ui.filters.minPrice = document.getElementById('f-min')?.value || '';
      ui.filters.maxPrice = document.getElementById('f-max')?.value || '';
      ui.modal = null;
      render();
    });

    on('btn-submit-order', async () => {
      const colId = document.getElementById('order-col-select')?.value;
      const p = parseFloat(document.getElementById('order-price-input')?.value || '0');
      if (colId && !Number.isNaN(p) && p > 0) {
        await api('/api/orders', 'POST', { collectionId: colId, priceGram: p });
        ui.modal = null;
        showToast('Ордер создан');
      }
    });

    document.querySelectorAll('[data-nav]').forEach((b) => (b.onclick = () => { ui.activeTab = b.dataset.nav; render(); }));
    document.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => { ui.category = b.dataset.cat; render(); }));
    document.querySelectorAll('[data-orders-sub]').forEach((b) => (b.onclick = () => { ui.ordersSubTab = b.dataset.ordersSub; render(); }));
    document.querySelectorAll('[data-storage-sub]').forEach((b) => (b.onclick = () => { ui.storageSubTab = b.dataset.storageSub; render(); }));
    document.querySelectorAll('[data-prof-asset]').forEach((b) => (b.onclick = () => { ui.profileAssetTab = b.dataset.profAsset; render(); }));
    document.querySelectorAll('[data-open-filter]').forEach((b) => (b.onclick = () => { ui.modal = { type: 'filter' }; render(); }));

    document.querySelectorAll('[data-toggle-filter]').forEach((b) => {
      b.onclick = () => { ui.filters[b.dataset.toggleFilter] = !ui.filters[b.dataset.toggleFilter]; render(); };
    });

    document.querySelectorAll('[data-filter-col]').forEach((b) => {
      b.onclick = () => {
        const c = b.dataset.filterCol;
        ui.filters.collections = ui.filters.collections.includes(c) ? ui.filters.collections.filter((x) => x !== c) : [...ui.filters.collections, c];
        render();
      };
    });

    document.querySelectorAll('[data-gift-id]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.giftId;
        if (ui.bulkMode) {
          if (ui.bulkSelected.has(id)) ui.bulkSelected.delete(id);
          else ui.bulkSelected.add(id);
          render();
          return;
        }
        const gift = ui.server.marketGifts.find((g) => g.id === id) || ui.server.myGifts.find((g) => g.id === id);
        if (gift) { ui.modal = { type: 'detail', gift }; render(); }
      };
    });

    document.querySelectorAll('[data-cart-id]').forEach((b) => {
      b.onclick = async () => {
        const res = await api('/api/cart/toggle', 'POST', { giftId: b.dataset.cartId });
        showToast(res.added ? 'Добавлено в корзину' : 'Убрано из корзины');
      };
    });

    document.querySelectorAll('[data-remove-cart]').forEach((b) => {
      b.onclick = async () => { await api('/api/cart/toggle', 'POST', { giftId: b.dataset.removeCart }); render(); };
    });

    document.querySelectorAll('[data-order-col]').forEach((b) => {
      b.onclick = () => {
        const col = ui.server.orderCollections.find((c) => c.id === b.dataset.orderCol);
        ui.modal = { type: 'order', orderCol: col };
        render();
      };
    });

    document.querySelectorAll('[data-cancel-order]').forEach((b) => {
      b.onclick = async () => { await api('/api/orders/cancel', 'POST', { orderId: b.dataset.cancelOrder }); showToast('Ордер отменён'); };
    });

    document.querySelectorAll('[data-join-gw]').forEach((b) => {
      b.onclick = async () => { await api('/api/hub/giveaway/toggle', 'POST', { giveawayId: b.dataset.joinGw }); render(); };
    });

    document.querySelectorAll('[data-set-lang]').forEach((b) => {
      b.onclick = () => { ui.lang = b.dataset.setLang; render(); };
    });
  };

  async function boot() {
    try {
      const inTgWebView = Boolean(
        window.TelegramWebviewProxy ||
        window.location.hash.includes('tgWebAppData') ||
        window.location.search.includes('tgWebAppPlatform')
      );
      if (inTgWebView && !window.Telegram?.WebApp) {
        const sc = document.createElement('script');
        sc.src = 'https://telegram.org/js/telegram-web-app.js';
        sc.async = true;
        sc.onload = () => {
          window.Telegram?.WebApp?.ready?.();
          window.Telegram?.WebApp?.expand?.();
          window.Telegram?.WebApp?.setHeaderColor?.('#121316');
          window.Telegram?.WebApp?.setBackgroundColor?.('#121316');
        };
        document.head.appendChild(sc);
      } else if (window.Telegram?.WebApp) {
        window.Telegram.WebApp.ready?.();
        window.Telegram.WebApp.expand?.();
      }
    } catch {}

    await api('/api/state');
    render();
    setInterval(() => {
      if (ui.server && ui.activeTab === 'hub') {
        ui.server.giveaways.forEach((g) => {
          if (g.status === 'active' && g.endsInSeconds > 0) g.endsInSeconds -= 1;
        });
        render();
      }
    }, 1000);
  }

  boot();
})();
