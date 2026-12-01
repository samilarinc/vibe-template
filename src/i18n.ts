import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { commonResources } from '@msarinc/i18n-common';
import tr from './locales/tr.json';

// Turkish only; another language is one more JSON file under locales/ and one more entry here.
i18n.use(initReactI18next).init({
    resources: {
        tr: { translation: tr, common: commonResources.tr },
    },
    lng: 'tr',
    fallbackLng: 'tr',
    interpolation: { escapeValue: false },
});

export default i18n;
