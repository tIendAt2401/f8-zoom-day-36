import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.scss'
function Header(){
    const navLinks = [
        {
            path:'/',
            name: 'Home'
        },
        {
            path:'/about',
            name: 'About'
        },
        {
            path:'/contact',
            name: 'Contact'
        },
        {
            path:'/posts',
            name: 'Posts'
        },
        {
            path:'/privacy',
            name: 'Privacy'
        },

    ]
    return (
        <header className={styles.headerWrapper}>
            <div className="container">
                <div className={styles.headerInner}>
                    <Link to="/" className={styles.brandArea}>
                    <div className={styles.brandMark}>R</div>
                    <span className={styles.brandText}>React</span>
                </Link>
                <nav>
                    <ul className={styles.primaryNav}>
                        {
                            navLinks.map((nav, index) => (
                                <li key={index}>
                                    <NavLink className={(({isActive}) => isActive ? styles.activeLink : styles.navLink)} to={nav.path}>
                                        {nav.name}
                                    </NavLink>
                                </li>
                            ))
                        }
                    </ul>
                </nav>
                <div className={styles.actionArea}>
                    <Link className={styles.secondaryBtn} to={'/register'}>
                        Sign up
                    </Link>
                    <Link className={styles.primaryBtn} to={'/login'}>
                        Log in
                    </Link>
                </div>
                </div>
            </div>
        </header>
    )
}
export default Header;