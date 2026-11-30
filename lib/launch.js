// Disciple launch gate. Before this moment /disciple and every link to it are hidden on production;
// they appear on their own once it passes (no redeploy). Preview deployments always show them.
export const DISCIPLE_LAUNCH = Date.parse('2026-12-01T18:00:00Z'); // 12:00 PM CST, Dec 1 2026
const preview = env => !!env && env !== 'production';
export const discipleLive = (now = Date.now(), env) => preview(env) || now >= DISCIPLE_LAUNCH;
