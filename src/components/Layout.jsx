import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useState } from 'react';
import { useCart } from '../context/CartContext.js';

function Layout() {
  const { count } = useCart();
  const [search, setSearch] = useState()
  const navigate = useNavigate()


function handleSearch(e) {
    e.preventDefault();

    const query = search.trim();

    if (query !== "") {
        navigate(`/search?q=${encodeURIComponent(query)}`);
    }
}


  return (
    <div>
      <header className="header">
        <Link to="/" className="logo">🛍 Creator Store</Link>
        <form onSubmit={handleSearch}>

          <input type="text"
          placeholder='Пошук товарів...' 
          value={search}
          onChange={(e) => setSearch(e.target.value)}/>

          <button type='submit' >Знайти</button>
        </form>

        <nav className="nav">
          <NavLink to="/categories" end>Категорії</NavLink>
          <NavLink to="/" end>Каталог</NavLink>
          <NavLink to="/cart">
            🛒 Кошик <span className="badge">{count}</span>
          </NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet /> {/* тут з'являється поточна сторінка */}
      </main>
      <footer className="footer">
        <p>© 2024 Creator Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
