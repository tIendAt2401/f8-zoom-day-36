import { Link } from "react-router-dom";
import styles from "./Footer.module.scss"
function Footer(){
    const navLinks= [
        {
            path: '/privacy',
            name: 'Privacy',
        },
        {
            path: '/contact',
            name: 'Contact',
        },
        {
            path: '/about',
            name: 'About',
        },
    ]
    return (
        <footer className={styles.footerWrapper}>
            <div className="container">
                <div className={styles.footerInner}>
                    <Link className={styles.footerBrand} to='/'>
                        <div className={styles.footerMark}>R</div>
                        <div className={styles.footerText}>
                            <strong>React</strong>
                            <span>Multiple Layouts</span>
                        </div>
                    </Link>
                    <ul className={styles.footerLinks}>
                        {
                            navLinks.map((nav, index) => (
                                <Link key={index} to={nav.path}>
                                    {nav.name}
                                </Link>
                            ))
                        }
                    </ul>
                    <div className={styles.footerCta}>
                        <Link to={'/admin'} className={styles.downloadBtn}>
                            Admin
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default Footer;