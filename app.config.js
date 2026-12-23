// Two versions of the app live in this project and share the same look (src/ui, src/parts):
//   npm start      -> the full app, routes in src/app
//   npm run move   -> the focused version: feed, groups, events, signal a place, routes in src/move/routes
// WEB_BASE is the folder of the site when the web version is not at the root of a domain (see scripts/deploy-web.sh).
module.exports = ({ config }) => ({
  ...config,
  ...(process.env.WEB_BASE ? { experiments: { ...config.experiments, baseUrl: process.env.WEB_BASE } } : {}),
  plugins: process.env.NADHIF === 'move'
    ? config.plugins.map((p) => (p === 'expo-router' ? ['expo-router', { root: 'src/move/routes' }] : p))
    : config.plugins,
});
