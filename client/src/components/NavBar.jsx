import { Link, NavLink } from "react-router-dom";

export default function NavBar() {
  const linkBase = "px-3 py-2 rounded hover:bg-base-200";
  return (
    <div className="navbar bg-base-100 shadow mb-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl">
          BookShop
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink
              to="/items"
              className={({ isActive }) =>
                isActive ? linkBase + " bg-base-200 font-semibold" : linkBase
              }
            >
              Items
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/items/new"
              className={({ isActive }) =>
                isActive ? linkBase + " bg-base-200 font-semibold" : linkBase
              }
            >
              Add Item
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
