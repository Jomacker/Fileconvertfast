/**
 * ConvertFast - Client-side JavaScript
 * Sidebar toggles, drag & drop, unit converter
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Sidebar Toggle Submenus ───────────────────────────────
  document.querySelectorAll('.nav-toggle > .toggle-trigger').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = trigger.closest('.nav-toggle');
      // Close all others
      document.querySelectorAll('.nav-toggle.open').forEach(open => {
        if (open !== parent) open.classList.remove('open');
      });
      parent.classList.toggle('open');
    });
  });

  // ─── Elements ──────────────────────────────────────────────
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  const uploadContent = document.getElementById('uploadContent');
  const uploadPreview = document.getElementById('uploadPreview');
  const previewName = document.getElementById('previewName');
  const previewSize = document.getElementById('previewSize');
  const removeFile = document.getElementById('removeFile');
  const conversionType = document.getElementById('conversionType');
  const acceptedTypes = document.getElementById('acceptedTypes');
  const converterForm = document.getElementById('converterForm');
  const convertBtn = document.getElementById('convertBtn');
  const unitPanel = document.getElementById('unitConverterPanel');

  // Mobile sidebar
  const mobileSidebarToggle = document.getElementById('mobileSidebarToggle');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.left-sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  function toggleSidebar() {
    sidebar.classList.toggle('show');
    overlay.classList.toggle('active');
  }

  if (mobileSidebarToggle) mobileSidebarToggle.addEventListener('click', toggleSidebar);
  if (sidebarToggle) sidebarToggle.addEventListener('click', toggleSidebar);
  if (overlay) overlay.addEventListener('click', toggleSidebar);

  // ─── Conversion Type Change ────────────────────────────────
  if (conversionType) {
    conversionType.addEventListener('change', () => {
      const selected = conversionType.selectedOptions[0];
      if (selected && selected.dataset.exts) {
        const exts = selected.dataset.exts;
        acceptedTypes.textContent = `Accepted: ${exts}`;
        acceptedTypes.className = 'badge bg-primary-subtle text-primary';
        const mimes = selected.dataset.mimes || '';
        fileInput.setAttribute('accept', mimes);
      }
      // Reset file if mismatch
      if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const ext = '.' + file.name.split('.').pop().toLowerCase();
        const allowedExts = (selected.dataset.exts || '').split(',');
        if (!allowedExts.includes(ext)) resetFileInput();
      }
    });
  }

  // ─── Drag & Drop ──────────────────────────────────────────
  if (uploadArea) {
    ['dragenter', 'dragover'].forEach(evt => {
      uploadArea.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); uploadArea.classList.add('drag-over'); });
    });
    ['dragleave', 'drop'].forEach(evt => {
      uploadArea.addEventListener(evt, (e) => { e.preventDefault(); e.stopPropagation(); uploadArea.classList.remove('drag-over'); });
    });
    uploadArea.addEventListener('drop', (e) => {
      const files = e.dataTransfer.files;
      if (files.length > 0) { fileInput.files = files; handleFileSelect(files[0]); }
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) handleFileSelect(fileInput.files[0]);
    });
  }

  function handleFileSelect(file) {
    if (file.size > 10 * 1024 * 1024) { alert('File is too large. Maximum 10MB.'); resetFileInput(); return; }
    if (previewName) previewName.textContent = file.name;
    if (previewSize) previewSize.textContent = formatFileSize(file.size);
    if (uploadContent) uploadContent.classList.add('d-none');
    if (uploadPreview) uploadPreview.classList.remove('d-none');
  }

  if (removeFile) {
    removeFile.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); resetFileInput(); });
  }

  function resetFileInput() {
    if (fileInput) fileInput.value = '';
    if (uploadContent) uploadContent.classList.remove('d-none');
    if (uploadPreview) uploadPreview.classList.add('d-none');
  }

  // ─── Form Submit Loading ──────────────────────────────────
  if (converterForm) {
    converterForm.addEventListener('submit', () => {
      if (convertBtn) {
        const btnText = convertBtn.querySelector('.btn-text');
        const btnLoading = convertBtn.querySelector('.btn-loading');
        if (btnText) btnText.classList.add('d-none');
        if (btnLoading) btnLoading.classList.remove('d-none');
        convertBtn.disabled = true;
      }
    });
  }

  // ─── Unit Converter ───────────────────────────────────────
  const unitType = document.getElementById('unitType');
  const unitInput = document.getElementById('unitInput');
  const unitOutput = document.getElementById('unitOutput');
  const unitConvertBtn = document.getElementById('unitConvertBtn');

  if (unitConvertBtn) {
    unitConvertBtn.addEventListener('click', () => {
      if (!unitType || !unitType.value) { alert('Please select a unit conversion type.'); return; }
      const val = parseFloat(unitInput.value);
      if (isNaN(val)) { alert('Please enter a valid number.'); return; }

      const opt = unitType.selectedOptions[0];
      const factor = parseFloat(opt.dataset.factor);
      const formula = opt.dataset.formula;
      let result;

      if (formula === 'c-to-f') {
        result = (val * 9/5) + 32;
      } else if (formula === 'f-to-c') {
        result = (val - 32) * 5/9;
      } else if (!isNaN(factor)) {
        result = val * factor;
      }

      if (result !== undefined) {
        unitOutput.value = parseFloat(result.toFixed(6));
      }
    });

    // Also convert on Enter key
    if (unitInput) {
      unitInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); unitConvertBtn.click(); }
      });
    }
  }

  // ─── Scroll to result ─────────────────────────────────────
  const resultSection = document.getElementById('resultSection');
  if (resultSection) resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

  function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }
});

/**
 * Global: select conversion from sidebar link
 */
function selectConversion(key) {
  // Check if it's a unit conversion
  const unitSelect = document.getElementById('unitType');
  const fileForm = document.getElementById('converterForm');
  const unitPanel = document.getElementById('unitConverterPanel');

  if (unitSelect) {
    // Check if this key exists in unit select
    const unitOption = unitSelect.querySelector(`option[value="${key}"]`);
    if (unitOption) {
      // Show unit panel, hide file form
      if (unitPanel) unitPanel.classList.remove('d-none');
      if (fileForm) fileForm.classList.add('d-none');
      unitSelect.value = key;
      return;
    }
  }

  // File conversion — show form, hide unit panel
  if (unitPanel) unitPanel.classList.add('d-none');
  if (fileForm) fileForm.classList.remove('d-none');

  const select = document.getElementById('conversionType');
  if (select) {
    select.value = key;
    select.dispatchEvent(new Event('change'));
  }
}
