/* global process */
const config = {
  server: `http://localhost:${process.env.VITE_DEV_PORT}${(process.env.PROXY_PATH || '').replace(/\/+$/, '')}/`,
  appUuid: '',
  accountToken: '',
  pageId: '', // create an html page in universal app first
};

export default config;
