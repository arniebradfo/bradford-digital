/** v6 Engineer/Designer mode: saved choice, else dark system preference = engineer. Runs before paint to avoid a flash. */
export const initializeMode = /*js*/ `
(function () {
  var mode;
  try { mode = localStorage.getItem('mode'); } catch (e) {}
  if (mode !== 'engineer' && mode !== 'designer') {
    mode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'engineer' : 'designer';
  }
  document.documentElement.setAttribute('data-mode', mode);
})();
`;

export const initializeTheme = /*js*/ `

if (document != null && window != null && window.matchMedia) {

  function updateTheme(e) {
    if (e.matches) {
      // Dark mode
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      // Light mode
      document.documentElement.setAttribute('data-theme', 'light')
    }
  }

  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
  updateTheme(prefersDarkScheme);
  prefersDarkScheme.addEventListener('change', updateTheme);
  
}

`;
