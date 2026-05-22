import { useState } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        {/* Logo placeholder */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>R</span>
          <span className={styles.logoText}>Reelax</span>
        </div>

        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} viewBox="0 0 20 20" fill="none">
            <circle cx="9" cy="9" r="6" stroke="#aaa" strokeWidth="1.5" />
            <path d="M13.5 13.5L17 17" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            className={styles.searchInput}
            placeholder="Find influencers to collaborate with"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.btnUpgrade}>⭐ Upgrade</button>
        <button className={styles.btnCreate}>+ Create</button>
        <div className={styles.avatar}>M</div>
        <button className={styles.menuBtn}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="#555" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
