import Link from "next/link";
import { sitePath } from "../../site.config.mjs";

export function Header() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="page-width">
        <div className="header-inner">
          <div className="header-layout">
            <Link className="home-link" href="/">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v12h5v-7h4v7h5V9" />
              </svg>
              Home
            </Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/research">Research</Link>
              <Link href="/writing">Public writing &amp; engagement</Link>
              <Link href="/teaching">Teaching</Link>
              <Link href="/service">Service</Link>
              <Link href="/file-drawer">File drawer</Link>
              <a href={sitePath("/Jacob_Edenhofer_CV.pdf")}>CV</a>
            </nav>
            <nav className="mobile-nav" aria-label="Main navigation">
              <a className="home-link" href={sitePath("/")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="m3 10 9-7 9 7" />
                  <path d="M5 9v12h5v-7h4v7h5V9" />
                </svg>
                Home
              </a>
              <details className="mobile-menu">
                <summary>
                  Menu
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                </summary>
                <div className="mobile-menu-links">
                  <a href={sitePath("/research/")}>Research</a>
                  <a href={sitePath("/writing/")}>Public writing &amp; engagement</a>
                  <a href={sitePath("/teaching/")}>Teaching</a>
                  <a href={sitePath("/service/")}>Service</a>
                  <a href={sitePath("/file-drawer/")}>File drawer</a>
                  <a href={sitePath("/Jacob_Edenhofer_CV.pdf")}>CV</a>
                </div>
              </details>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
