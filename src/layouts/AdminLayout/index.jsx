import { Outlet } from 'react-router-dom'
import AdminHeader from './components/AdminHeader'
import AdminSidebar from './components/AdminSidebar'
import AdminFooter from './components/AdminFooter'
import styles from './AdminLayout.module.scss'
function AdminLayout(){
    return (
        <div className={styles.adminRoot}>
            <aside className={styles.sidebarArea}>
                <AdminSidebar/>
            </aside>
            <div className={styles.mainColumn}>
                <AdminHeader/>
                <main className={styles.contentArea}>
                    <div className="container">
                        <p style={{color: "red"}}>Hello from AdminLayout</p>
                        <div className={styles.pageSlot}>
                            <Outlet/>
                        </div>
                    </div>
                </main>
                <AdminFooter/>
            </div>
        </div>
    )
}
export default AdminLayout;