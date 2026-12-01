// Apply the saved theme and direction before first paint (avoids a light flash).
try {
  var t = localStorage.getItem('mizan.theme');
  if (t === 'dark' || ((!t || t === 'system') && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark');
  if (localStorage.getItem('mizan.lang') === 'ar') { document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl'; }
} catch (e) { /* storage unavailable */ }
