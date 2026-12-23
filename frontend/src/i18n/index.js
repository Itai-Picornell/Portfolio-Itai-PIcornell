import { createI18n } from 'vue-i18n'
import en from './en.json'
import es from './es.json'

// One instance per page. The build renders the pages at the same time, and with a
// shared instance a page could get the texts of the other language.
export const createAppI18n = () =>
    createI18n({
        legacy: false,
        locale: 'en',
        fallbackLocale: 'en',
        messages: { en, es },
    })
