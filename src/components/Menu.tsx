import { NavLink } from 'react-router-dom';

function Menu() {
  const items = [
    { to: '/', label: 'Главная' },
    { to: '/drift', label: 'Дрифт-такси' },
    { to: '/timeattack', label: 'Time Attack' },
    { to: '/forza', label: 'Forza Karting' },
  ];

  return (
    <nav className="menu">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `menu__item${isActive ? ' menu__item-active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Menu;