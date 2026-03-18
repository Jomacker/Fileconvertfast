document.addEventListener('DOMContentLoaded', () => {
  // ---- TinyMCE editor ------------------------------------------------------
  if (window.tinymce) {
    tinymce.init({
      selector: '#postContent',
      height: 520,
      menubar: false,
      branding: false,
      plugins: [
        'link',
        'lists',
        'image',
        'media',
        'table',
        'code',
        'autolink',
        'preview',
        'fullscreen'
      ],
      toolbar:
        'undo redo | blocks | bold italic underline | alignleft aligncenter alignright | bullist numlist | link image media | table | code fullscreen',
      content_style:
        "body { font-family: 'DM Sans', sans-serif; font-size: 14px; }"
    });
  }

  // ---- Excerpt counter -----------------------------------------------------
  const excerpt = document.getElementById('postExcerpt');
  const excerptCount = document.getElementById('excerptCount');
  function updateExcerptCount() {
    if (!excerpt || !excerptCount) return;
    excerptCount.textContent = `${excerpt.value.length}/280`;
  }
  if (excerpt) {
    excerpt.addEventListener('input', updateExcerptCount);
    updateExcerptCount();
  }

  // ---- SEO meta description counter ---------------------------------------
  const meta = document.getElementById('metaDescription');
  const metaCount = document.getElementById('metaCount');
  function updateMetaCount() {
    if (!meta || !metaCount) return;
    metaCount.textContent = `${meta.value.length}/160`;
  }
  if (meta) {
    meta.addEventListener('input', updateMetaCount);
    updateMetaCount();
  }

  // ---- Schedule toggle -----------------------------------------------------
  const status = document.getElementById('postStatus');
  const scheduleWrap = document.getElementById('scheduleWrap');
  function updateScheduleVisibility() {
    if (!status || !scheduleWrap) return;
    scheduleWrap.classList.toggle('d-none', status.value !== 'schedule');
  }
  if (status) {
    status.addEventListener('change', updateScheduleVisibility);
    updateScheduleVisibility();
  }

  // ---- Tags input (chips) --------------------------------------------------
  const tagField = document.getElementById('tagField');
  const tagChips = document.getElementById('tagChips');
  const tagsHidden = document.getElementById('tagsHidden');
  const tags = new Set();

  function normalizeTag(t) {
    return String(t || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, 32);
  }

  function renderTags() {
    if (!tagChips || !tagsHidden) return;
    tagChips.innerHTML = '';
    [...tags].forEach((t) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tag-chip';
      chip.innerHTML = `<span class="tag-chip__text"></span><span class="tag-chip__x" aria-hidden="true">×</span>`;
      chip.querySelector('.tag-chip__text').textContent = t;
      chip.addEventListener('click', () => {
        tags.delete(t);
        renderTags();
      });
      tagChips.appendChild(chip);
    });
    tagsHidden.value = [...tags].join(',');
  }

  function tryAddTag(raw) {
    const t = normalizeTag(raw);
    if (!t) return;
    tags.add(t);
    renderTags();
  }

  if (tagField) {
    tagField.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        tryAddTag(tagField.value.replace(/,$/, ''));
        tagField.value = '';
      } else if (e.key === 'Backspace' && tagField.value === '' && tags.size > 0) {
        // quick remove last
        const last = [...tags].pop();
        tags.delete(last);
        renderTags();
      }
    });
    tagField.addEventListener('blur', () => {
      if (tagField.value.trim()) {
        tryAddTag(tagField.value);
        tagField.value = '';
      }
    });
  }

  // ---- Featured image preview ---------------------------------------------
  const featured = document.getElementById('featuredImage');
  const featuredPreview = document.getElementById('featuredPreview');
  const featuredPreviewImg = document.getElementById('featuredPreviewImg');
  const featuredMeta = document.getElementById('featuredMeta');
  const removeFeatured = document.getElementById('removeFeatured');

  function resetFeatured() {
    if (featured) featured.value = '';
    if (featuredPreview) featuredPreview.classList.add('d-none');
    if (featuredPreviewImg) featuredPreviewImg.src = '';
    if (featuredMeta) featuredMeta.textContent = '';
  }

  if (featured) {
    featured.addEventListener('change', () => {
      const file = featured.files && featured.files[0];
      if (!file) return resetFeatured();
      if (!file.type.startsWith('image/')) return resetFeatured();

      const url = URL.createObjectURL(file);
      if (featuredPreviewImg) featuredPreviewImg.src = url;
      if (featuredMeta) featuredMeta.textContent = `${file.name} • ${(file.size / 1024).toFixed(0)} KB`;
      if (featuredPreview) featuredPreview.classList.remove('d-none');
    });
  }
  if (removeFeatured) removeFeatured.addEventListener('click', resetFeatured);

  // ---- Preview button (client-side) ---------------------------------------
  const previewBtn = document.getElementById('previewBtn');
  const titleEl = document.getElementById('postTitle');
  const slugEl = document.getElementById('postSlug');

  function getEditorHtml() {
    if (window.tinymce && tinymce.get('postContent')) return tinymce.get('postContent').getContent();
    const ta = document.getElementById('postContent');
    return ta ? ta.value : '';
  }

  function slugify(input) {
    return String(input || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 80);
  }

  if (titleEl && slugEl) {
    titleEl.addEventListener('blur', () => {
      if (!slugEl.value.trim()) slugEl.value = slugify(titleEl.value);
    });
  }

  if (previewBtn) {
    previewBtn.addEventListener('click', () => {
      const title = (titleEl && titleEl.value) || 'Untitled post';
      const excerptVal = (excerpt && excerpt.value) || '';
      const contentHtml = getEditorHtml();
      const now = new Date().toLocaleString();

      const w = window.open('', '_blank');
      if (!w) return;
      w.document.open();
      w.document.write(`
<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Preview - ${escapeHtml(title)}</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
      body { background:#f6f8fb; }
      .preview-wrap { max-width: 900px; margin: 32px auto; }
      .preview-card { border: 0; border-radius: 14px; box-shadow: 0 8px 24px rgba(17,20,45,0.08); }
      .meta { color:#777e89; font-size: 0.9rem; }
      .content img, .content video { max-width: 100%; height: auto; }
    </style>
  </head>
  <body>
    <div class="preview-wrap">
      <div class="card preview-card">
        <div class="card-body p-4 p-md-5">
          <div class="meta mb-2">Preview • ${escapeHtml(now)}</div>
          <h1 class="fw-bold mb-3">${escapeHtml(title)}</h1>
          ${excerptVal ? `<p class="lead text-muted">${escapeHtml(excerptVal)}</p>` : ''}
          <hr class="my-4" />
          <div class="content">${contentHtml || '<p class="text-muted">No content yet.</p>'}</div>
        </div>
      </div>
    </div>
  </body>
</html>
      `);
      w.document.close();
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ---- Save buttons (UI prototype) ----------------------------------------
  const publishBtn = document.getElementById('publishBtn');
  const saveDraftBtn = document.getElementById('saveDraftBtn');
  const primarySaveBtn = document.getElementById('primarySaveBtn');
  const form = document.getElementById('postForm');
  const statusSelect = document.getElementById('postStatus');

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'admin-toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(() => el.classList.add('show'), 10);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 250);
    }, 2200);
  }

  function submitWith(kind) {
    const t = (titleEl && titleEl.value.trim()) || '';
    if (!t) return showToast('Add a title first.');
    if (!form) return;
    if (statusSelect) {
      statusSelect.value = kind === 'draft' ? 'draft' : kind === 'schedule' ? 'schedule' : 'publish';
      statusSelect.dispatchEvent(new Event('change'));
    }
    form.submit();
  }

  if (publishBtn) publishBtn.addEventListener('click', () => submitWith('publish'));
  if (saveDraftBtn) saveDraftBtn.addEventListener('click', () => submitWith('draft'));
  if (primarySaveBtn) primarySaveBtn.addEventListener('click', () => submitWith('publish'));
});

