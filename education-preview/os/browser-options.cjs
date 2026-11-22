const hasChannelEnv = 'PORTAL_BROWSER_CHANNEL' in process.env;
const rawChannel = hasChannelEnv
  ? String(process.env.PORTAL_BROWSER_CHANNEL ?? '').trim()
  : (process.platform === 'win32' ? 'msedge' : '');
const normalizedChannel = rawChannel.toLowerCase();
const channel = (!rawChannel || normalizedChannel === 'chromium' || normalizedChannel === 'default')
  ? null
  : rawChannel;

module.exports = {
  headless: true,
  ...(channel ? { channel } : {}),
  ...(process.env.CI ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : {})
};
