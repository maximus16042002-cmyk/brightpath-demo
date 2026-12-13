// Two back ends behind one small API:
// - "firebase": enquiries go to Firestore, the admin page needs a Firebase login.
// - "demo": no Firebase config, so enquiries are kept in this browser's
//   localStorage. Good for running the site locally or showing it offline.

export const mode = import.meta.env.VITE_FIREBASE_API_KEY ? 'firebase' : 'demo'

const LOCAL_KEY = 'brightpath-demo-enquiries'

const fb = () => import('./firebase.js')
const fs = () => import('firebase/firestore')
const fa = () => import('firebase/auth')

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY)) ?? []
  } catch {
    return []
  }
}

function writeLocal(list) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(list))
}

export async function addEnquiry(value) {
  if (mode === 'demo') {
    const list = readLocal()
    list.push({ ...value, id: crypto.randomUUID(), status: 'new', createdAt: new Date().toISOString() })
    writeLocal(list)
    return
  }
  const [{ db }, { addDoc, collection, serverTimestamp }] = await Promise.all([fb(), fs()])
  await addDoc(collection(db, 'enquiries'), { ...value, status: 'new', createdAt: serverTimestamp() })
}

export async function listEnquiries() {
  if (mode === 'demo') {
    return readLocal()
      .map((e) => ({ ...e, createdAt: new Date(e.createdAt) }))
      .sort((a, b) => b.createdAt - a.createdAt)
  }
  const [{ db }, { collection, getDocs, orderBy, query }] = await Promise.all([fb(), fs()])
  const snap = await getDocs(query(collection(db, 'enquiries'), orderBy('createdAt', 'desc')))
  return snap.docs.map((d) => {
    const data = d.data()
    return { ...data, id: d.id, createdAt: data.createdAt?.toDate?.() ?? null }
  })
}

export async function setStatus(id, status) {
  if (mode === 'demo') {
    writeLocal(readLocal().map((e) => (e.id === id ? { ...e, status } : e)))
    return
  }
  const [{ db }, { doc, updateDoc }] = await Promise.all([fb(), fs()])
  await updateDoc(doc(db, 'enquiries', id), { status })
}

// Calls back with the signed-in user (or null). Returns an unsubscribe function.
export function watchUser(callback) {
  if (mode === 'demo') {
    callback({ email: 'demo mode' })
    return () => {}
  }
  let unsubscribe = () => {}
  let cancelled = false
  Promise.all([fb(), fa()]).then(([{ auth }, { onAuthStateChanged }]) => {
    if (!cancelled) unsubscribe = onAuthStateChanged(auth, callback)
  })
  return () => {
    cancelled = true
    unsubscribe()
  }
}

export async function signIn(email, password) {
  const [{ auth }, { signInWithEmailAndPassword }] = await Promise.all([fb(), fa()])
  await signInWithEmailAndPassword(auth, email, password)
}

export async function signOutUser() {
  if (mode === 'demo') return
  const [{ auth }, { signOut }] = await Promise.all([fb(), fa()])
  await signOut(auth)
}
