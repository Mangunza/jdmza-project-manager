import { Link } from "react-router-dom";

import useAuth from "./auth/userAuth";

import styles from "./../assets/css/header.module.css";

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <nav className={styles.header}>
      <div className={styles.headerContainer}>
        <Link to="/" className={styles.logo}>
          Jdmz-tech
        </Link>

        <ul className={styles.headerLinks}>
          {/* Menus visíveis para Admin e Manager */}
          {user && ["admin", "manager"].includes(user.role) && (
            <li className={styles.headerItem}>
              <Link to="/user-list">List User</Link>
            </li>
          )}

          {/* Apenas Admin */}
          {user?.role === "admin" && (
            <>
              <li className={styles.headerItem}>
                <Link to="/user-update">Edit User</Link>
              </li>

              <li className={styles.headerItem}>
                <Link to="/user-delete">Delete User</Link>
              </li>
            </>
          )}

          {/* Utilizador não autenticado */}
          {!user ? (
            <>
              <li className={styles.headerItem}>
                <Link to="/login">Login</Link>
              </li>

              <li className={styles.headerItem}>
                <Link to="/signup">Signup</Link>
              </li>
            </>
          ) : (
            <>
              {/* Nome do utilizador */}
              <li className={styles.headerItem}>
                <span>
                  Olá,{" "}
                  <Link
                    to="/user-profile"
                    className={styles.headerUser}
                  >
                    {user.name}
                  </Link>
                </span>
              </li>

              {/* Logout */}
              <li className={styles.headerItem}>
                <button
                  type="button"
                  className={styles.headerLogout}
                  onClick={logout}
                >
                  Sair
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Header;