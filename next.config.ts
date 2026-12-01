// A single static route: assetPrefix avoids vinext beta's basePath export bug.
const assetPrefix = (process.env.PAGES_BASE_PATH || '').replace(/\/$/, '');
const config = { output: 'export', assetPrefix };
export default config;
