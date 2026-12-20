import { useEffect, useState } from 'react'
import { profile } from '../data'
import { useReveal } from '../hooks'
import { GithubIcon } from './Icons'

// Reads public data straight from the GitHub API in the visitor's browser (no backend).
const USER = profile.github.split('/').filter(Boolean).pop()
const CACHE_KEY = `gh-activity-${USER}`

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  HTML: '#e34c26',
  CSS: '#563d7c',
  EJS: '#a91e50',
  Other: '#64748b',
}

async function loadGithub() {
  const cached = sessionStorage.getItem(CACHE_KEY)
  if (cached) return JSON.parse(cached)

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${USER}`),
    fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`),
  ])
  if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API unavailable')
  const user = await userRes.json()
  const repos = (await reposRes.json()).filter((r) => !r.fork)

  const langCount = {}
  repos.forEach((r) => {
    const lang = r.language || 'Other'
    langCount[lang] = (langCount[lang] || 0) + 1
  })
  const languages = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count, pct: (count / repos.length) * 100 }))

  const data = {
    publicRepos: user.public_repos,
    followers: user.followers,
    since: new Date(user.created_at).getFullYear(),
    languages,
    recent: repos.slice(0, 6).map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      updated: timeAgo(r.pushed_at || r.updated_at),
    })),
  }
  sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
  return data
}

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

export default function GithubActivity() {
  const [ref, visible] = useReveal()
  const [state, setState] = useState({ status: 'loading' })

  // Only call GitHub once the block scrolls into view
  useEffect(() => {
    if (!visible) return
    let alive = true
    loadGithub()
      .then((data) => alive && setState({ status: 'ready', data }))
      .catch(() => alive && setState({ status: 'error' }))
    return () => {
      alive = false
    }
  }, [visible])

  return (
    <div ref={ref} className={`gh-block reveal ${visible ? 'visible' : ''}`}>
      <div className="gh-head">
        <span className="gh-icon">
          <GithubIcon />
        </span>
        <div>
          <h3>Live from GitHub</h3>
          <a href={profile.github} target="_blank" rel="noreferrer" className="muted">
            github.com/{USER}
          </a>
        </div>
        <span className="gh-live">
          <span className="status-dot" /> Live data
        </span>
      </div>

      {state.status === 'loading' && (
        <div className="gh-skeleton">
          <div /> <div /> <div />
        </div>
      )}

      {state.status === 'error' && (
        <p className="gh-error">
          Couldn't load GitHub data right now.{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">
            See my repositories on GitHub →
          </a>
        </p>
      )}

      {state.status === 'ready' && (
        <>
          <div className="gh-stats">
            <div>
              <strong>{state.data.publicRepos}</strong>
              <span>Public repos</span>
            </div>
            <div>
              <strong>{state.data.languages.length}</strong>
              <span>Languages</span>
            </div>
            <div>
              <strong>{state.data.followers}</strong>
              <span>Followers</span>
            </div>
            <div>
              <strong>{state.data.since}</strong>
              <span>Coding on GitHub since</span>
            </div>
          </div>

          <div className="gh-langs">
            <div className="lang-bar">
              {state.data.languages.map((l) => (
                <span
                  key={l.name}
                  style={{ width: `${l.pct}%`, background: LANG_COLORS[l.name] || LANG_COLORS.Other }}
                  title={`${l.name}: ${l.count} repos`}
                />
              ))}
            </div>
            <ul className="lang-legend">
              {state.data.languages.map((l) => (
                <li key={l.name}>
                  <span className="lang-dot" style={{ background: LANG_COLORS[l.name] || LANG_COLORS.Other }} />
                  {l.name} <span className="muted">{Math.round(l.pct)}%</span>
                </li>
              ))}
            </ul>
          </div>

          <h4 className="gh-sub">Recently updated repositories</h4>
          <div className="gh-repos">
            {state.data.recent.map((r) => (
              <a key={r.name} className="gh-repo" href={r.url} target="_blank" rel="noreferrer">
                <span className="repo-name">{r.name.replace(/[-_]+/g, ' ').trim()}</span>
                <span className="repo-desc">{r.description || 'No description yet.'}</span>
                <span className="repo-meta">
                  {r.language && (
                    <span>
                      <span className="lang-dot" style={{ background: LANG_COLORS[r.language] || LANG_COLORS.Other }} />
                      {r.language}
                    </span>
                  )}
                  <span>★ {r.stars}</span>
                  <span>Updated {r.updated}</span>
                </span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
