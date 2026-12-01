import 'dotenv/config';
import { withAppBuildGradle, withGradleProperties } from '@expo/config-plugins';
import palettes from './src/theme/palettes.json' with { type: 'json' };
import pkg from './package.json' with { type: 'json' };

// ---------------------------------------------------------------------------
// Uygulamanın kimliği. Yeni proje açınca SADECE burayı değiştir
// (CLAUDE.md'deki "Projeyi yeniden adlandırma" bölümüne bak).
// ---------------------------------------------------------------------------
const APP_NAME = 'Vibe Template'; // Ekranda görünen ad
const SLUG = 'vibe-template'; // Küçük harf, boşluksuz; link şeması da bu (vibe-template://)
const ANDROID_PACKAGE = 'com.example.vibetemplate'; // Play Store'a yüklendikten sonra DEĞİŞTİRİLEMEZ

// Release builds are signed with a local keystore (repo root, gitignored); its path, alias and
// passwords come from .env. Without the passwords the plugin is skipped and only debug builds work.
function withReleaseSigningConfig(config) {
    config = withGradleProperties(config, (c) => {
        const props = {
            MYAPP_RELEASE_STORE_FILE: `../../${process.env.MYAPP_RELEASE_STORE_FILE || 'release.keystore'}`,
            MYAPP_RELEASE_KEY_ALIAS: process.env.MYAPP_RELEASE_KEY_ALIAS || '',
            MYAPP_RELEASE_STORE_PASSWORD: process.env.MYAPP_RELEASE_STORE_PASSWORD || '',
            MYAPP_RELEASE_KEY_PASSWORD: process.env.MYAPP_RELEASE_KEY_PASSWORD || '',
        };
        for (const [key, value] of Object.entries(props)) {
            const existing = c.modResults.find((p) => p.type === 'property' && p.key === key);
            if (existing) existing.value = value;
            else c.modResults.push({ type: 'property', key, value });
        }
        return c;
    });

    return withAppBuildGradle(config, (c) => {
        let contents = c.modResults.contents;
        if (!contents.includes('signingConfigs.release')) {
            contents = contents.replace(
                /(signingConfigs\s*\{[\s\S]*?debug\s*\{[\s\S]*?\})(\s*\n\s*\})/,
                '$1\n        release {\n            storeFile file(MYAPP_RELEASE_STORE_FILE)\n            storePassword MYAPP_RELEASE_STORE_PASSWORD\n            keyAlias MYAPP_RELEASE_KEY_ALIAS\n            keyPassword MYAPP_RELEASE_KEY_PASSWORD\n        }$2'
            );
            contents = contents.replace(
                /(buildTypes\s*\{[\s\S]*?release\s*\{[\s\S]*?)signingConfig\s+signingConfigs\.debug/,
                '$1signingConfig signingConfigs.release'
            );
        }
        c.modResults.contents = contents;
        return c;
    });
}

export default ({ config }) => ({
    ...config,
    name: APP_NAME,
    slug: SLUG,
    version: pkg.version,
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    scheme: SLUG,
    android: {
        package: ANDROID_PACKAGE,
        // Play Console needs a strictly increasing versionCode; the pre-commit hook keeps the patch
        // equal to the master commit count.
        versionCode: Number(pkg.version.split('.')[2]) || 1,
        adaptiveIcon: {
            foregroundImage: './assets/adaptive-icon.png',
            backgroundColor: palettes.light.primary,
        },
    },
    web: {
        favicon: './assets/favicon.png',
    },
    plugins: process.env.MYAPP_RELEASE_STORE_PASSWORD ? [withReleaseSigningConfig] : [],
});
