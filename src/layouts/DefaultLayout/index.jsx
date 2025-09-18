import { Outlet } from "react-router-dom"
import Header from "../components/Header"
import Footer from "./components/Footer"
import styles from "./DefaultLayout.module.scss"
function DefaultLayout() {
    return (
        <div className={styles.layoutRoot}>
            <Header/>
            <div className={styles.contentArea}>
                <div className="container">
                    <div className={styles.pageSlot}>
                        <Outlet/>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    )
}
export default DefaultLayout;