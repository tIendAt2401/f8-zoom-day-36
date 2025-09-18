import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import styles from './AuthLayout.module.scss'
import AuthSidebar from './components/AuthSidebar'
function AuthLayout() {
    return (
        <div className={styles.authRoot}>
            <Header/>
            <main className={styles.contentArea}>
                <div className="container">
                    <div className={styles.grid}>
                        <aside className={styles.sidebarColumn}>
                            <AuthSidebar/>
                        </aside>
                        <section className={styles.brandShell}>
                            <div className={styles.brandInner}>
                                <Outlet/>
                            </div>
                        </section>
                    </div>

                </div>
            </main>
        </div>
    )
}
export default AuthLayout;