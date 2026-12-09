const config = {
  appId: 'com.crazyseed.player',
  appName: 'CrazySeed Player & Studio Pro',
  webDir: 'www',
  backgroundColor: '#000000',
  server: { androidScheme: 'https', cleartext: true },
  android: { allowMixedContent: true, backgroundColor: '#000000' },
  plugins: {
    SplashScreen: { launchShowDuration: 0, backgroundColor: '#000000' },
    StatusBar: { style: 'DARK', backgroundColor: '#000000', overlaysWebView: false },
    Keyboard: { resizeOnFullScreen: true }
  }
};
module.exports = config;
