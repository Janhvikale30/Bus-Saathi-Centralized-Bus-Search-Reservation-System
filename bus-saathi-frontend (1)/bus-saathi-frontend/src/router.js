import { useEffect, useState } from 'react'

// Tiny hash router: #/customer/book/12  ->  '/customer/book/12'
const read = () => (window.location.hash.replace(/^#/, '') || '/')

export function useRoute() {
  const [path, setPath] = useState(read())
  useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

export const navigate = (to) => { window.location.hash = to }
