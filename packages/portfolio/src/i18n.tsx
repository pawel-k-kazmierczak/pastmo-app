import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './resource/en.json';

// the translations
// (tip move them in a JSON file and import them)
const resources = {
    en: {
        translation: en
    }
};

export const DEFAULT_LANG: string = 'pl';

i18n.use(initReactI18next) // passes i18n down to react-i18next
    .init({
        resources,
        lng: DEFAULT_LANG,

        keySeparator: false, // we do not use keys in form messages.welcome
        nsSeparator: false, // keys are full Polish sentences and may contain ':'

        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
