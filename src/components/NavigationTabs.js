import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Directors', path: '/directors', colorClass: 'nav-directors' },
  { label: 'Producers', path: '/producers', colorClass: 'nav-producers' },
  { label: 'Stars', path: '/stars', colorClass: 'nav-stars' },
  { label: 'Genres', path: '/genres', colorClass: 'nav-genres' },
  { label: 'Movies', path: '/movies', colorClass: 'nav-movies' }
];

function NavigationTabs() {
  return (
    <nav className="dashboard-nav" aria-label="Dashboard menu">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `dashboard-nav-button ${item.colorClass} ${isActive ? 'active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default NavigationTabs;
