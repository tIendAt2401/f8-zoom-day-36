import { Link, NavLink } from "react-router-dom"
import styles from "./AuthSidebar.module.scss"
function AuthSidebar(){
    const navLinks = [
        {
            path: '/login',
            name: 'Login',
        },
        {
            path: '/register',
            name: 'Sign up',
        },
        {
            path: '/forgot',
            name: 'Forgot password',
        },
    ]
    return (
        <nav className={styles.sidebarRoot}>
            <Link className={styles.brandBlock} to={'/login'}>
                <div className={styles.brandMark}>R</div>
                <div className={styles.brandText}>
                    <strong>React</strong>
                    <span>Account</span>
                </div>
            </Link>
            <ul className={styles.linkList}>
                {
                    navLinks.map((nav, index) => (
                        <li key={index}>
                            <NavLink to={nav.path} className={({isActive}) => isActive ? styles.activeLink : styles.linkItem}>
                                {nav.name}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
            <div className={styles.sideNote}>
                <p>Contact Admin</p>
            </div>
        </nav>
    )
}
export default AuthSidebar;