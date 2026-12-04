// Content comes from constants.js (window.SITE).
if (!window.SITE) throw new Error('constants.js did not load. Check it sits next to main.js and the <script src="constants.js"> filename matches exactly.');
const S = window.SITE;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const text = (sel, value) => $$(sel).forEach(el => { el.textContent = value; });

// ---------- shared: name, bio, copyright ----------
text('[data-site-name]', S.name);
text('[data-site-bio]', S.bio);
text('[data-copy]', S.copyright);

// ---------- shared: live clock ----------
if ($('[data-time]')) {
    const { timeZone, locale, label } = S.place;
    const day = new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone });
    const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone });
    const tick = () => {
        const now = new Date();
        text('[data-day]', day.format(now));
        text('[data-time]', time.format(now));
    };
    text('[data-place]', label);
    tick();
    setInterval(tick, 1000);
}

const caseUrl = c => `case-study.html?case=${encodeURIComponent(c.slug)}`;

// ---------- home: link rows + featured item ----------
if ($('[data-feature]')) {
    const feature = $('[data-feature]');
    const thumbs = $('[data-thumbs]');
    const link = $('[data-feature-link]');
    const entries = [];

    // Hover or focus a case or playground item to feature it.
    // Cases link to their case study; playground items only preview.
    function setFeature(entry) {
        const c = entry.item;
        link.textContent = c.title;
        if (entry.clickable) link.href = caseUrl(c);
        else link.removeAttribute('href');
        feature.classList.toggle('is-static', !entry.clickable);
        text('[data-feature-type]', c.type);
        text('[data-feature-summary]', c.summary);
        thumbs.replaceChildren(...[0, 1].map(n => {
            const cell = document.createElement('div');
            cell.className = 'thumb';
            const im = (c.images || [])[n];
            if (im && im.src) {
                const img = document.createElement('img');
                img.src = im.src;
                img.alt = im.alt || '';
                cell.append(img);
            }
            return cell;
        }));
        entries.forEach(e => e.el.classList.toggle('is-active', e === entry));
    }

    function addItem(list, item, clickable) {
        const li = document.createElement('li');
        const el = document.createElement(clickable ? 'a' : 'span');
        el.textContent = item.title;
        if (clickable) el.href = caseUrl(item);
        else el.tabIndex = 0; // focusable so keyboard users can preview it, but not a link
        li.append(el);
        const entry = { el, item, clickable };
        entries.push(entry);
        el.addEventListener('focus', () => setFeature(entry));
        el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setFeature(entry); });
        $(`[data-list="${list}"]`).append(li);
    }

    S.cases.forEach(c => addItem('cases', c, true));
    S.playground.forEach(p => addItem('playground', p, false));

    S.elsewhere.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.textContent = item.label;
        a.href = item.href;
        if (/^https?:/.test(a.href) && !a.href.startsWith(location.origin)) { a.rel = 'noopener'; a.target = '_blank'; }
        li.append(a);
        $('[data-list="elsewhere"]').append(li);
    });

    setFeature(entries[0]);
}

// ---------- case study: fill from ?case=slug, mark current section ----------
if (document.body.classList.contains('case')) {
    const c = S.cases.find(x => x.slug === new URLSearchParams(location.search).get('case'));
    if (c) {
        text('[data-case-title]', c.title);
        text('[data-case-type]', c.type);
        text('[data-case-summary]', c.summary);
        text('[data-case-role]', c.role);
        text('[data-case-team]', c.team);
        text('[data-case-timeline]', c.timeline);
        document.title = `${c.title} | ${S.name}`;
    }

    const links = $$('.toc a[href^="#"]');
    const sections = links.map(a => $(a.getAttribute('href')));
    const setCurrent = id => links.forEach(a => {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
    if (sections.length) {
        setCurrent(sections[0].id);
        const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCurrent(e.target.id)),
            { rootMargin: '-20% 0px -70% 0px' });
        sections.forEach(s => io.observe(s));
        addEventListener('scroll', () => {
            if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) setCurrent(sections.at(-1).id);
        }, { passive: true });
    }
}