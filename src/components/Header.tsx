import { Send } from "lucide-react";

export function Header() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#gallery" aria-label="Name Shelf home">
        <span className="brand-symbol">NS</span>
        <span>Name Shelf</span>
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#gallery">Gallery</a>
        <a href="#featured">Featured</a>
        <a href="#categories">Categories</a>
        <a href="#contact">Contact</a>
      </nav>

      <a className="header-cta" href="#contact">
        <Send aria-hidden="true" size={17} />
        Contact to Buy
      </a>
    </header>
  );
}
