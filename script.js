document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadBtn');
  const toast = document.getElementById('dlToast');

  if (downloadBtn && toast) {
    downloadBtn.addEventListener('click', () => {
      toast.textContent = 'Starting download: bicimuse.apk';
      setTimeout(() => {
        toast.textContent = '';
      }, 3000);
    });
  }
});
