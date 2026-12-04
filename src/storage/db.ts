import type { Receipt, Opportunity, MediaAsset } from '../types'

// ============================================================
// IndexedDB Persistence Layer
// Local-first. All data stays in the browser.
// ============================================================

const DB_NAME = 'frankenflow'
const DB_VERSION = 1

export type DBStores = {
  receipts: Receipt
  opportunities: Opportunity
  mediaAssets: MediaAsset
}

let dbInstance: IDBDatabase | null = null

function openDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance)

  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)

    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result
      if (!db.objectStoreNames.contains('receipts')) {
        db.createObjectStore('receipts', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('opportunities')) {
        db.createObjectStore('opportunities', { keyPath: 'id' })
      }
      if (!db.objectStoreNames.contains('mediaAssets')) {
        db.createObjectStore('mediaAssets', { keyPath: 'id' })
      }
    }

    req.onsuccess = (e) => {
      dbInstance = (e.target as IDBOpenDBRequest).result
      resolve(dbInstance)
    }

    req.onerror = () => reject(req.error)
  })
}

function getStore<K extends keyof DBStores>(
  db: IDBDatabase,
  storeName: K,
  mode: IDBTransactionMode
): IDBObjectStore {
  return db.transaction(storeName, mode).objectStore(storeName)
}

export async function getAll<K extends keyof DBStores>(store: K): Promise<DBStores[K][]> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = getStore(db, store, 'readonly').getAll()
    req.onsuccess = () => resolve(req.result as DBStores[K][])
    req.onerror = () => reject(req.error)
  })
}

export async function putItem<K extends keyof DBStores>(store: K, item: DBStores[K]): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = getStore(db, store, 'readwrite').put(item)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

export async function putMany<K extends keyof DBStores>(store: K, items: DBStores[K][]): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite')
    const s = tx.objectStore(store)
    for (const item of items) s.put(item)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deleteItem<K extends keyof DBStores>(store: K, id: string): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = getStore(db, store, 'readwrite').delete(id)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

export async function clearStore<K extends keyof DBStores>(store: K): Promise<void> {
  const db = await openDB()
  return new Promise((resolve, reject) => {
    const req = getStore(db, store, 'readwrite').clear()
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}
