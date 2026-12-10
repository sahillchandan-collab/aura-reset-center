// Injected before page scripts: an in-memory window.claude with db, user, sample and downloads.
// window.__CRM_CFG = {me, owner, names, seed:{path:data}} is set by the test before this runs.
(() => {
  const cfg = window.__CRM_CFG || {};
  const store = new Map(Object.entries(cfg.seed || {}));
  const listeners = new Set();
  let n = 0;
  const newId = () => 'id' + Date.now().toString(36) + (n++).toString(36);
  const clone = (x) => (x === undefined ? undefined : JSON.parse(JSON.stringify(x)));
  const segs = (p) => String(p).split('/').filter(Boolean);
  const check = (p, wantDoc) => {
    const s = segs(p);
    if (!s.length || (s.length % 2 === 0) !== wantDoc) throw { code: 'invalid_argument', message: 'bad path ' + p };
    return s.join('/');
  };
  const notify = () => setTimeout(() => listeners.forEach((l) => { try { l(); } catch (e) { console.error('listener', e); } }), 0);
  const docSnap = (path) => {
    const d = store.get(path);
    return { id: path.split('/').pop(), ref: docRef(path), exists: d !== undefined, data: () => clone(d), metadata: { fromCache: false, hasPendingWrites: false } };
  };
  function docRef(p) {
    const path = check(p, true);
    return {
      id: path.split('/').pop(), path,
      collection: (c) => collRef(path + '/' + c),
      async get() { return docSnap(path); },
      async set(data, opts) {
        if (JSON.stringify(data).length > 262144) throw { code: 'invalid_argument', message: 'too large' };
        store.set(path, opts && opts.merge ? { ...(store.get(path) || {}), ...clone(data) } : clone(data)); notify();
      },
      async update(patch) {
        if (!store.has(path)) throw { code: 'not_found', message: 'no doc ' + path };
        store.set(path, { ...store.get(path), ...clone(patch) }); notify();
      },
      async delete() { store.delete(path); notify(); },
      onSnapshot(cb, err) {
        const fire = () => cb(docSnap(path));
        listeners.add(fire); setTimeout(fire, 0);
        return () => listeners.delete(fire);
      },
    };
  }
  function query(path, wh = [], ob = [], lim = 0) {
    const run = () => {
      let rows = [...store.keys()].filter((k) => { const s = k.split('/'); return s.length === segs(path).length + 1 && k.startsWith(path + '/'); }).map((k) => docSnap(k));
      for (const [f, op, v] of wh) rows = rows.filter((r) => { const x = r.data()[f]; return op === '==' ? x === v : op === '!=' ? x !== v : op === '>' ? x > v : op === '>=' ? x >= v : op === '<' ? x < v : op === '<=' ? x <= v : op === 'in' ? v.includes(x) : op === 'array-contains' ? (x || []).includes(v) : true; });
      for (const [f, dir] of ob.slice().reverse()) rows.sort((a, b) => { const x = a.data()[f], y = b.data()[f]; return (x > y ? 1 : x < y ? -1 : 0) * (dir === 'desc' ? -1 : 1); });
      if (lim) rows = rows.slice(0, lim);
      return { docs: rows, size: rows.length, empty: !rows.length, metadata: { fromCache: false, hasPendingWrites: false } };
    };
    return {
      where: (f, op, v) => query(path, [...wh, [f, op, v]], ob, lim),
      orderBy: (f, dir = 'asc') => query(path, wh, [...ob, [f, dir]], lim),
      limit: (k) => query(path, wh, ob, k),
      async get() { return run(); },
      onSnapshot(cb, err) { const fire = () => cb(run()); listeners.add(fire); setTimeout(fire, 0); return () => listeners.delete(fire); },
    };
  }
  function collRef(p) {
    const path = check(p, false);
    return Object.assign(query(path), {
      id: path.split('/').pop(), path,
      doc: (id) => docRef(path + '/' + (id || newId())),
      async add(data) {
        if (JSON.stringify(data).length > 262144) throw { code: 'invalid_argument', message: 'too large' };
        const id = newId(); store.set(path + '/' + id, clone(data)); notify(); return docRef(path + '/' + id);
      },
    });
  }
  const db = { doc: docRef, collection: collRef };
  const user = {
    id: async () => cfg.me, isOwner: async () => !!cfg.owner, canEdit: async () => !!cfg.owner, can: async () => true,
    me: async () => ({ id: cfg.me, name: cfg.names[cfg.me] || '' }), name: async () => cfg.names[cfg.me] || '',
    profiles: async (ids) => Object.fromEntries(ids.map((i) => [i, { id: i, name: cfg.names[i] || '' }])),
    search: async () => [], avatarUrl: async () => null, email: async () => null,
  };
  const JSONREPLY = { to: 'To whom it may concern', toAddr: '', subject: 'Salary certificate', body: 'Dear Sir or Madam,\n\nThis is to certify that Yasir works with Botany Properties L.L.C as a Sales Agent since [add: joining date].\n\nThis certificate is issued at his request.', verdict: 'Solid day with one viewing booked.', well: ['Logged calls all day.', 'Booked a viewing.'], fix: ['Contacts below target.'], tomorrow: ['Call before 11.', 'Clear follow-ups.', 'Book a viewing.'], note: 'Keep going.', highlights: ['Consistent logging.'], improve: ['More contacts.'], trend: 'Steady.', focus: ['Contacts', 'Viewings', 'Deals'] };
  const sample = async (input, opts = {}) => {
    window.__samples = (window.__samples || 0) + 1;
    const s = typeof input === 'string' ? input : JSON.stringify(input);
    if (/MODE: ROLEPLAY/.test(s) && !(opts && opts.kind)) return { text: 'PROSPECT: I saw your reel. What do you have in Dubai South?\nCOACH: Ask about budget and goal before sending listings.', truncated: false };
    if (/FORMAT \(Markdown only/.test(s)) return { text: '# Investment proposal for Sample Client\n\n## Your goals\n- Budget [add: …]\n\n## Shortlist\n| Property | Area | Price (AED) |\n|---|---|---|\n| Sample Tower 2BR | Dubai South | [add: price] |\n\n## Next step\nBook the viewings this week.', truncated: false };
    return { text: 'Sample reply from Layla.', truncated: false };
  };
  sample.json = async () => { window.__samples = (window.__samples || 0) + 1; return clone(JSONREPLY); };
  sample.limits = async () => ({ images: true, maxBytes: 1e6 });
  window.__downloads = [];
  const downloads = { save: async ({ filename, data }) => { window.__downloads.push({ filename, size: data.size, type: data.type }); return { filename }; } };
  window.__dump = () => Object.fromEntries(store);
  window.claude = { use: async (name) => ({ db, user, sample, downloads }[name] || null) };
})();
