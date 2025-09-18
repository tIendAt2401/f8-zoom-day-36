import { Link } from 'react-router-dom';
import styles from './Register.module.scss';

export default function Register() {
    return (
        <section className={styles.registerSection}>
            <h1 className={styles.pageTitle}>Create account</h1>
            <p className={styles.pageIntro}>
                Lorem ipsum dolor sit amet.
            </p>

            <form
                className={styles.formBlock}
                onSubmit={(e) => e.preventDefault()}
            >
                <div className={styles.formRow}>
                    <label className={styles.formLabel}>Full name</label>
                    <input
                        className={styles.formInput}
                        type="text"
                        placeholder="Jane Cooper"
                    />
                </div>
                <div className={styles.formRow}>
                    <label className={styles.formLabel}>Email</label>
                    <input
                        className={styles.formInput}
                        type="email"
                        placeholder="you@example.com"
                    />
                </div>
                <div className={styles.formRow}>
                    <label className={styles.formLabel}>Password</label>
                    <input
                        className={styles.formInput}
                        type="password"
                        placeholder="••••••••"
                    />
                </div>
                <div className={styles.formActions}>
                    <button
                        className={styles.primaryBtn}
                        type="button"
                    >
                        Sign up
                    </button>
                    <Link
                        className={styles.ghostLink}
                        to={'/login'}
                    >
                        I already have an account
                    </Link>
                </div>
            </form>
        </section>
    );
}