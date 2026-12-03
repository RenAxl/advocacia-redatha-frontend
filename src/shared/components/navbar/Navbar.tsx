import { useLocation } from "react-router-dom";
import "./Navbar.css";

interface NavbarProps {
  sidebarCollapsed: boolean;
  onSidebarToggle: () => void;
}

export function Navbar({ sidebarCollapsed, onSidebarToggle }: NavbarProps) {
  const { pathname } = useLocation();
  const pageName = pathname.startsWith("/roles") ? "Perfis" : "Usuários";
  const pageAction = pathname.includes("/create") ? "Cadastrar" : pathname.endsWith("/edit") ? "Editar" : "";

  return (
    <nav className={`navbar main-navbar${sidebarCollapsed ? " sidebar-collapsed" : ""}`}>
      <div className="container-fluid h-100 d-flex align-items-center">
        <button
          className="btn navbar-hamburger"
          type="button"
          aria-label="Abrir menu"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebarOffcanvas"
          aria-controls="sidebarOffcanvas"
        >
          <i className="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <button className="btn navbar-hamburger navbar-hamburger-desktop" type="button"
          aria-label={sidebarCollapsed ? "Abrir menu" : "Fechar menu"} aria-expanded={!sidebarCollapsed}
          aria-controls="sidebarOffcanvas" onClick={onSidebarToggle}>
          <i className="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <div className="navbar-context" aria-label="Página atual">
          <span className="navbar-context-label">Escritório</span>
          <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          <span className="navbar-page-name">{pageName}</span>
          {pageAction && <span className="navbar-page-action">{pageAction}</span>}
        </div>
        <span className="user-caption ms-auto">Advocacia Redatha</span>
      </div>
    </nav>
  );
}
