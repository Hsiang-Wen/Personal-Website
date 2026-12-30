// Fades items in as they scroll into view. Without JavaScript everything is simply visible.
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('seen');
        watcher.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll('.reveal').forEach((item) => watcher.observe(item));
}
