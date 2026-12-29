import { useSyncExternalStore } from 'react'
import { NA_SERVERU, naPromenuPuta, put } from './put'

export const usePut = () => useSyncExternalStore(naPromenuPuta, put, () => NA_SERVERU)
