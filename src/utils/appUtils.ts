// Clear browser cache and optimize performance
const clearCache = () => {
  // Clear localStorage
  localStorage.clear();
  
  // Clear sessionStorage  
  sessionStorage.clear();
  
  // Clear any cached data
  if ('caches' in window) {
    caches.keys().then(names => {
      names.forEach(name => {
        caches.delete(name);
      });
    });
  }
  
  console.log('✅ Cache cleared successfully!');
};

// Optimize performance
const optimizePerformance = () => {
  // Disable console logs in production
  if (import.meta.env.PROD) {
    console.log = () => {};
    console.warn = () => {};
    console.error = () => {};
  }
  
  // Preload critical resources
  const preloadLink = document.createElement('link');
  preloadLink.rel = 'preload';
  preloadLink.as = 'style';
  preloadLink.href = '/src/index.css';
  document.head.appendChild(preloadLink);
};

// Auto-refresh prevention
const preventAutoRefresh = () => {
  // Disable automatic page refresh
  window.addEventListener('beforeunload', (e) => {
    // Only show warning if user has unsaved changes
    const hasUnsavedChanges = sessionStorage.getItem('hasUnsavedChanges') === 'true';
    if (hasUnsavedChanges) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  });
};

// Initialize
const initApp = () => {
  optimizePerformance();
  preventAutoRefresh();
  
  // Clear cache on first load if needed
  const shouldClearCache = new URLSearchParams(window.location.search).get('clearCache');
  if (shouldClearCache === 'true') {
    clearCache();
    // Remove query parameter and reload
    const url = new URL(window.location);
    url.searchParams.delete('clearCache');
    window.history.replaceState({}, document.title, url.toString());
  }
};

// Export for use
window.clearCache = clearCache;
window.initApp = initApp;

export { clearCache, optimizePerformance, preventAutoRefresh, initApp };