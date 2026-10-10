document.addEventListener('DOMContentLoaded', () => {
  const cards = [...document.querySelectorAll('.document-card')];
  const filters = [...document.querySelectorAll('[data-document-filter]')];
  const modal = document.getElementById('documentPreviewModal');
  const modalImage = document.getElementById('documentPreviewImage');
  const modalTitle = document.getElementById('documentPreviewTitle');
  const grid = document.getElementById('professionalDocumentGrid');
  let previousFocus = null;

  filters.forEach((filter) => filter.addEventListener('click', () => {
    const selected = filter.dataset.documentFilter;
    filters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    cards.forEach((card) => {
      card.hidden = selected !== 'all' && card.dataset.documentType !== selected;
    });
  }));

  function openModal(path, title, trigger) {
    if (!modal || !modalImage) return;
    previousFocus = trigger || document.activeElement;
    modalImage.src = path;
    modalImage.alt = title || 'Document preview';
    modalTitle.textContent = title || 'Document preview';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.document-modal-close')?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImage.src = '';
    document.body.style.overflow = '';
    previousFocus?.focus?.();
  }

  grid?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-document-preview]');
    if (!button) return;
    openModal(button.dataset.documentPreview, button.dataset.documentTitle, button);
  });
  modal?.querySelectorAll('[data-document-close]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });
});
