import { Link } from 'react-router-dom';
import styles  from './AdminFooter.module.scss'
function AdminFooter(){
    return (
        <footer className={styles.footerWrapper}>
            <div className={styles.footerInner}>
                <p className={styles.copyrightText}>
                    © 2025 ReactRouter • Admin Console
                </p>
                <Link
                    className={styles.linkItem}
                    to={'/'}
                >
                    Home
                </Link>
            </div>
        </footer>
    )
}
export default AdminFooter;