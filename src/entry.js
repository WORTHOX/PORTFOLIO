import { isCompactScreen, mobilePath, pageTitle, mobileSections } from './mobileLanding';

const path = mobilePath(location.pathname);
const url = new URL(location.href);
if (mobileSections[path] && url.searchParams.get('return') === '1') {
  url.searchParams.delete('return');
  // A prerendered detail has no client router. Carry its return intent into
  // the immersive app, retaining all other URL/history fields.
  history.replaceState({ ...history.state, usr: { ...history.state?.usr, reverseAnimation: true } }, '', url);
}
const root = document.getElementById('root');
const immersive = new URLSearchParams(location.search).get('experience') === '3d' || history.state?.usr?.fromImmersive;
const detail = root.querySelector('[data-mobile-detail]');

if (detail?.dataset.mobileDetail === path && !immersive) {
  // Direct content links keep their fast, prerendered HTML and small interaction bundle.
  import('./mobileEnhancements').then(({ enhanceMobileDetail }) => enhanceMobileDetail(detail));
} else {
  // Start the real immersive app on every landing route. Keep only a loading status
  // until React mounts; no alternate preview page or interaction is required.
  if (!root.querySelector('.experience-startup')) root.replaceChildren();
  const title = pageTitle(path);
  if (title) document.title = title;
  const app = import('./main.jsx');
  // On touch-first screens, load the active scene in parallel with the app to
  // avoid waiting for React to mount before requesting the 3D dependencies.
  if (isCompactScreen()) {
    const scenes = {
      '/': () => import('./pages/landing/HomeLanding.jsx'),
      '/works': () => import('./pages/landing/WorksLanding.jsx'),
      '/projects': () => import('./pages/landing/ProjectsLanding.jsx'),
      '/interests': () => import('./pages/landing/InterestsLanding.jsx'),
    };
    scenes[path]?.().catch(() => {});
  }
  app.catch(() => {
    root.textContent = 'Unable to load the experience. Please refresh the page.';
  });
}
