// Two versions of the app live in this project and share the same look (src/ui, src/parts):
//   npm start      -> the full app, routes in src/app
//   npm run move   -> the focused version: feed, groups, events, signal a place, routes in src/move/routes
module.exports = ({ config }) =>
  process.env.NADHIF === 'move'
    ? { ...config, plugins: config.plugins.map((p) => (p === 'expo-router' ? ['expo-router', { root: 'src/move/routes' }] : p)) }
    : config;
