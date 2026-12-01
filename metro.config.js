const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// msarinc-common has its own node_modules; its copies of these packages must not be bundled
// next to the app's, or React / native views (e.g. RNSVG*) end up registered twice.
config.resolver = {
  ...config.resolver,
  extraNodeModules: {
    ...config.resolver.extraNodeModules,
    react: path.resolve(__dirname, 'node_modules/react'),
    'react-native': path.resolve(__dirname, 'node_modules/react-native'),
    'react-native-svg': path.resolve(__dirname, 'node_modules/react-native-svg'),
    'lucide-react-native': path.resolve(__dirname, 'node_modules/lucide-react-native'),
    '@react-native-async-storage/async-storage': path.resolve(
      __dirname,
      'node_modules/@react-native-async-storage/async-storage'
    ),
    // One Supabase client library, so the session common creates is the one the app reads.
    '@supabase/supabase-js': path.resolve(__dirname, 'node_modules/@supabase/supabase-js'),
    'expo-linking': path.resolve(__dirname, 'node_modules/expo-linking'),
    'expo-web-browser': path.resolve(__dirname, 'node_modules/expo-web-browser'),
  },
  blockList: [
    /msarinc-common\/.*node_modules\/react\/.*/,
    /msarinc-common\/.*node_modules\/react-native\/.*/,
    /msarinc-common\/.*node_modules\/react-is\/.*/,
    /msarinc-common\/.*node_modules\/react-devtools-core\/.*/,
    /msarinc-common\/.*node_modules\/react-dom\/.*/,
    /msarinc-common\/.*node_modules\/react-native-svg\/.*/,
    /msarinc-common\/.*node_modules\/lucide-react-native\/.*/,
    /msarinc-common\/.*node_modules\/@react-native-async-storage\/.*/,
    /msarinc-common\/.*node_modules\/@supabase\/.*/,
    /msarinc-common\/.*node_modules\/expo-linking\/.*/,
    /msarinc-common\/.*node_modules\/expo-web-browser\/.*/,
  ],
};

module.exports = config;
