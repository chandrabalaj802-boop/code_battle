function SiteHeader({
  activePage = 'home',
  onHome,
  onLeaderboard,
  showNavigation = true,
}) {
  function navigate(event, callback) {
    event.preventDefault()
    if (callback) callback()
  }

  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="Code Battle home">
        CODE <span>BATTLE</span>
      </a>
      {showNavigation && (
        <nav aria-label="Main navigation">
          <a
            className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
            href="#home"
            onClick={(event) => navigate(event, onHome)}
          >
            Home
          </a>
          <a
            className={`nav-link ${activePage === 'leaderboard' ? 'active' : ''}`}
            href="#leaderboard"
            aria-disabled={!onLeaderboard}
            onClick={(event) => navigate(event, onLeaderboard)}
          >
            Leaderboard
          </a>
        </nav>
      )}
    </header>
  )
}

export default SiteHeader
