import { createContext, useContext } from 'react'
import no from './no.js'
import en from './en.js'
import lt from './lt.js'

export const translations = { no, en, lt }

export const LangContext = createContext({ t: no, lang: 'no', setLang: () => {} })

export function useLang() {
  return useContext(LangContext)
}
