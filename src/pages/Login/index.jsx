import { Link } from 'react-router-dom';
import styles from './Login.module.scss'
function Login(){
    return (
        <section className={styles.loginSection}>
            <h1 className={styles.pageTitle}>Login</h1>
            <p className={styles.pageIntro}>Lorem ipsum dolor sit amet.</p>
            <form className={styles.formBlock} onSubmit={(e) => e.preventDefault()}>
                <div className={styles.formRow}>
                    <label className={styles.formLabel}>Email</label>
                    <input type="email" className={styles.formInput} placeholder="you@example.com"/>
                </div>
                <div className={styles.formRow}>
                    <label className={styles.formLabel}>Password</label>
                    <input type="email" className={styles.formInput} placeholder="********"/>
                </div>
                <div className={styles.formAction}>
                    <button className={styles.primatyBtn} type='button'>Sign in</button>
                    <Link className={styles.forgotLink}  to={'/forgot'}>Forgot password?</Link>
                </div>
            </form>
            <p className={styles.switchLine}>
                New here? <Link to={'/regiter'}>Create an account</Link>
            </p>
        </section>
    )
}
export default Login;