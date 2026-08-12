import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.team.airskedge',
  appName: 'AirSkedge Owner',
  webDir: 'www',
  bundledWebRuntime: false,
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#412C39'
    },
    StatusBar: {
      backgroundColor: '#412C39',
      style: 'LIGHT'
    }
  }
};

export default config;