import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Такої сторінки немає 🤷</p>
      <Link to="/">← На головну</Link>
    </div>
  );
}

export default NotFoundPage;
