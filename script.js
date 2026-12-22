// Show the current year in the footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---- Content from the editable files in the content folder ----
async function loadJSON(path) {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error('Could not load ' + path);
  return res.json();
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
}

function setPhone(id, phone) {
  const el = document.getElementById(id);
  if (!el || !phone) return;
  const digits = phone.replace(/[^\d+]/g, '');
  el.textContent = phone;
  // Numbers without a country code are treated as US numbers
  el.href = 'tel:' + (digits.startsWith('+') ? digits : '+1' + digits);
}

async function loadSite() {
  try {
    const d = await loadJSON('content/site.json');
    setText('hero-title', d.hero_title);
    setText('hero-text', d.hero_text);
    setText('donate-text', d.donate_text);
    setText('facebook', d.facebook);
    setText('linkedin', d.linkedin);
    setPhone('phone', d.phone);
    setPhone('donate-phone', d.phone);

    const address = document.getElementById('address');
    if (address && d.address) {
      address.textContent = '';
      d.address.split('\n').forEach((line, i) => {
        if (i) address.appendChild(document.createElement('br'));
        address.appendChild(document.createTextNode(line));
      });
    }

    const email = document.getElementById('email');
    if (email && d.email) {
      email.textContent = '';
      const link = document.createElement('a');
      link.href = 'mailto:' + d.email;
      link.textContent = d.email;
      email.appendChild(link);
    }

    const goals = document.querySelectorAll('.goals > div');
    (d.goals || []).forEach((goal, i) => {
      if (!goals[i]) return;
      goals[i].querySelector('b').textContent = goal.number;
      goals[i].querySelector('span').textContent = goal.label;
    });
  } catch (err) {
    // If the file cannot be loaded, the text already in the page stays
  }
}

function formatDate(value) {
  const date = new Date(value);
  if (isNaN(date)) return '';
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

async function loadNews() {
  const lists = document.querySelectorAll('[data-news]');
  if (!lists.length) return;
  try {
    const d = await loadJSON('content/news.json');
    const items = (d.items || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (!items.length) return;

    lists.forEach(list => {
      const limit = parseInt(list.dataset.limit, 10) || items.length;
      list.textContent = '';
      items.slice(0, limit).forEach(item => {
        const article = document.createElement('article');
        article.className = 'news-item';

        const title = document.createElement('h3');
        title.textContent = item.title;

        const meta = document.createElement('div');
        meta.className = 'news-meta';
        meta.textContent = [item.type, formatDate(item.date)].filter(Boolean).join(' · ');

        article.append(title, meta);
        String(item.body || '').split(/\n+/).forEach(line => {
          if (!line.trim()) return;
          const p = document.createElement('p');
          p.textContent = line;
          article.appendChild(p);
        });
        list.appendChild(article);
      });
    });
  } catch (err) {
    // Keep the "No news yet" message
  }
}

loadSite();
loadNews();

// ---- Share links in the footer ----
document.querySelectorAll('[data-share]').forEach(link => {
  const text = 'ACT – Advocacy, Community Service and Training';
  if (link.dataset.share === 'whatsapp') {
    link.href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + location.origin + '/');
  } else {
    link.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.origin + '/');
  }
  link.target = '_blank';
  link.rel = 'noopener';
});

// ---- Gallery: photos and videos from content/gallery.json ----
function youtubeId(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

async function loadGallery() {
  const grid = document.querySelector('[data-gallery]');
  if (!grid) return;
  try {
    const d = await loadJSON('content/gallery.json');
    const fragment = document.createDocumentFragment();

    (d.items || []).forEach(item => {
      let media = null;
      if (item.type === 'Video') {
        const id = youtubeId(item.video_link);
        if (id) {
          media = document.createElement('iframe');
          media.src = 'https://www.youtube-nocookie.com/embed/' + id;
          media.title = item.title || 'Video';
          media.loading = 'lazy';
          media.allowFullscreen = true;
        } else if (item.file) {
          media = document.createElement('video');
          media.src = item.file;
          media.controls = true;
          media.preload = 'metadata';
        }
      } else if (item.file) {
        media = document.createElement('a');
        media.href = item.file;
        media.target = '_blank';
        media.rel = 'noopener';
        const img = document.createElement('img');
        img.src = item.file;
        img.alt = item.title || 'ACT photo';
        img.loading = 'lazy';
        media.appendChild(img);
      }
      if (!media) return;

      const figure = document.createElement('figure');
      figure.className = 'g-item';
      figure.appendChild(media);
      if (item.title || item.caption) {
        const caption = document.createElement('figcaption');
        if (item.title) {
          const strong = document.createElement('strong');
          strong.textContent = item.title;
          caption.appendChild(strong);
        }
        if (item.caption) {
          const span = document.createElement('span');
          span.textContent = item.caption;
          caption.appendChild(span);
        }
        figure.appendChild(caption);
      }
      fragment.appendChild(figure);
    });

    if (fragment.children.length) {
      grid.textContent = '';
      grid.appendChild(fragment);
    }
  } catch (err) {
    // Keep the "coming soon" message
  }
}

loadGallery();
