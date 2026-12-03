import { useContext } from "react";
import { SessionContext } from "../../services/SessionContext";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export function Sidebar({ collapsed = false }: { collapsed?: boolean }) {
  const { setting } = useContext(SessionContext);

  return (
    <aside
      id="sidebarOffcanvas"
      className={`sidebar offcanvas-md offcanvas-start d-flex flex-column${collapsed ? " sidebar-collapsed" : ""}`}
      tabIndex={-1}
      aria-labelledby="sidebarOffcanvasLabel"
    >
      <div className="sidebar-header">
        <div className="d-flex align-items-center w-100">
          <div className="system-icon me-2">
            <i className={`fa-solid ${setting.icon}`} aria-hidden="true" />
          </div>
          <div className="sidebar-brand-text">
            <div className="system-name" id="sidebarOffcanvasLabel">
              {setting.companyName}
            </div>
            <span className="system-caption">Gestão jurídica</span>
          </div>
          <button type="button" className="btn-close btn-close-white d-md-none ms-auto"
            data-bs-dismiss="offcanvas" data-bs-target="#sidebarOffcanvas" aria-label="Fechar menu" />
        </div>
      </div>
      <nav className="sidebar-nav flex-grow-1" aria-label="Navegação principal">
        <ul className="sidebar-menu list-unstyled mb-0">
          <li className="header"><span className="header-chip">ADMINISTRAÇÃO</span></li>
          <li className="treeview">
            <NavLink to="/users" className="d-flex align-items-center nav-link px-3">
              <i className="fa-solid fa-user me-2" aria-hidden="true" />
              <span>Usuários</span>
            </NavLink>
          </li>
          <li className="treeview">
            <NavLink to="/roles" className="d-flex align-items-center nav-link px-3">
              <i className="fa-solid fa-user-shield me-2" aria-hidden="true" />
              <span>Perfis</span>
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="sidebar-footer">
        <i className="fa-solid fa-scale-balanced" aria-hidden="true" />
        <div><strong>{setting.companyName}</strong><span>Sua rotina organizada</span></div>
      </div>
    </aside>
  );
}
