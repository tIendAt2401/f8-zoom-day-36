import { Link, NavLink } from 'react-router-dom';
import styles from './AdminSidebar.module.scss';
function AdminSidebar() {
    const sideLinks = [
        {
            path: '/admin',
            name: "Dasboard"
        },
        {
            path: '/admin/users',
            name: "Manage Users"
        },
        {
            path: '/admin/settings',
            name: "Settings"
        }
    ]
    return (
        <nav className={styles.sidebarWrapper}>
                <Link to={'/'} className={styles.brandBlock}>
                    <div className={styles.brandMark}>R</div>
                    <div className={styles.brandText}>
                        <strong>ReactRouter</strong>
                        <span>MultipleLayout</span>
                    </div>
                </Link>
                <ul className={styles.menuList}>
                    {
                        sideLinks.map((link, index) => (
                            <li key={index}>
                                <NavLink end to={link.path} className={({isActive}) => isActive ? styles.activeLink : styles.menuLink}>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>
        </nav>
    )
}
export default AdminSidebar;