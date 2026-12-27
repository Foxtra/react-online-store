import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { selectCartCount } from '../store/cartSelectors';
import { useAppSelector } from '../store/hooks';

export function Header() {
  const navigate = useNavigate();
  const cartCount = useAppSelector(selectCartCount);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const openSearch = () => {
    setSearchOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 0);
  };

  const submitSearch = (value: string) => {
    const query = value.trim();

    if (!query) {
      setSearchOpen(false);
      setSearchValue('');
      return;
    }

    navigate(`/catalog.html?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  const handleSearchIconClick = () => {
    if (!searchOpen) {
      openSearch();
      return;
    }

    submitSearch(searchValue);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitSearch(searchValue);
  };

  return (
    <header className="container">
      <div className="row">
        <div className="col">
          <nav className="navbar navbar-expand-sm navbar-light bg-light">
            <Link className="navbar-brand" to="/">
              <img src="/img/header-logo.png" alt="Bosa Noga" />
            </Link>
            <div className="collapse navbar-collapse" id="navbarMain">
              <ul className="navbar-nav mr-auto">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/" end>
                    Главная
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/catalog.html">
                    Каталог
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/about.html">
                    О магазине
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/contacts.html">
                    Контакты
                  </NavLink>
                </li>
              </ul>
              <div>
                <div className="header-controls-pics">
                  <div
                    data-id="search-expander"
                    className="header-controls-pic header-controls-search"
                    onClick={handleSearchIconClick}
                  />
                  <Link className="header-controls-pic header-controls-cart" to="/cart.html">
                    {cartCount > 0 ? (
                      <div className="header-controls-cart-full">{cartCount}</div>
                    ) : null}
                    <div className="header-controls-cart-menu" />
                  </Link>
                </div>
                <form
                  data-id="search-form"
                  className={`header-controls-search-form form-inline${searchOpen ? '' : ' invisible'}`}
                  onSubmit={handleSearchSubmit}
                >
                  <input
                    ref={inputRef}
                    className="form-control"
                    placeholder="Поиск"
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                  />
                </form>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
