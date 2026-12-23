import Link from "next/link";
import SpikeMark from "./SpikeMark";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container-1200">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <SpikeMark size={20} />
              <span className="name">Andreas Tersenov</span>
            </div>
            <p className="blurb">
              {site.role} at the {site.affiliation}. Working at the intersection of weak
              gravitational lensing, simulation-based inference, and deep learning for the physical
              sciences.
            </p>
          </div>
          <div>
            <div className="col-h">Site</div>
            <Link className="lk" href="/">About</Link>
            <Link className="lk" href="/publications">Publications</Link>
            <Link className="lk" href="/repositories">Repositories</Link>
            <Link className="lk" href="/cv">CV</Link>
            <Link className="lk" href="/presentations">Presentations</Link>
            <Link className="lk" href="/teaching">Teaching</Link>
            <Link className="lk" href="/academy">Academy</Link>
            <Link className="lk" href="/blog">Blog</Link>
          </div>
          <div>
            <div className="col-h">Profiles</div>
            <a className="lk" href="https://github.com/AndreasTersenov" target="_blank" rel="noreferrer">GitHub</a>
            <a className="lk" href={site.arxiv} target="_blank" rel="noreferrer">arXiv</a>
            <a className="lk" href="https://orcid.org/0009-0007-5348-6701" target="_blank" rel="noreferrer">ORCID</a>
            <a className="lk" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Andreas Tersenov</span>
          <span>{site.affiliation}</span>
        </div>
      </div>
    </footer>
  );
}
