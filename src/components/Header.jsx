import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Header() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    const value = query.trim()
    if (value) {
      navigate('/search?q=' + encodeURIComponent(value))
      setQuery('')
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to='/' className="logo">
          <span className="logo-icon">▶</span>
          <span>MovieBox</span>
        </Link>

        <nav className="nav">
          <NavLink to='/' className="nav-item">Главная</NavLink>
          <NavLink to='/movies' className="nav-item">Фильмы</NavLink>
          <NavLink to='/about' className="nav-item">О проекте</NavLink>
        </nav>

        <form className="search" onSubmit={handleSubmit}>
          <span className="search-icon">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск фильмов"
          />
        </form>
      </div>
    </header>
  );
}
