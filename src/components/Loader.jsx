import { useEffect, useState } from 'react'

export default function Loader() {
  const [hidden, setHidden] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setHidden(true), 1400)
    const t2 = setTimeout(() => setGone(true), 2100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`loader ${hidden ? 'hide' : ''}`} aria-hidden="true">
      <div className="loader-cube">
        <div className="face f1">S</div>
        <div className="face f2">N</div>
        <div className="face f3">&lt;/&gt;</div>
        <div className="face f4">{'{ }'}</div>
        <div className="face f5" />
        <div className="face f6" />
      </div>
      <p className="loader-text">Loading portfolio<span className="dots" /></p>
    </div>
  )
}
