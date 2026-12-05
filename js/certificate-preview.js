(() => {
  const triggers = document.querySelectorAll('.certificate-preview-trigger');
  const dialog = document.getElementById('certificatePreviewDialog');
  const close = dialog?.querySelector('.certificate-preview-close');
  const previewImage = dialog?.querySelector('img');
  if (!triggers.length || !dialog || !close || !previewImage) return;

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const certificate = trigger.querySelector('img');
      if (!certificate) return;
      previewImage.src = certificate.src;
      previewImage.alt = `Expanded ${certificate.alt}`;
      dialog.showModal();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
