import { Link, NavLink } from 'react-router-dom'
import styles from './AdminHeader.module.scss'
function AdminHeader(){
    return (
        <header className={styles.headerWrapper}>
            <div className={styles.headerInner}>
                <div className={styles.titleArea}>
                    <NavLink to={'/admin'} className={styles.pageHeading} end>
                        Admin                    
                    </NavLink>
                    <NavLink to={'/admin/users'} className={styles.pageHeading} end>
                        Manage Users                   
                    </NavLink>
                    <NavLink to={'/admin/settings'} className={styles.pageHeading} end>
                        Settings                    
                    </NavLink>
                </div>
            </div>
        </header>
    )
}
export default AdminHeader;