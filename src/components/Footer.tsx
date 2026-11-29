import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/40 backdrop-blur-2xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3
              className="text-2xl logo hover:opacity-80 transition-opacity duration-300 text-black"
              style={{ letterSpacing: "-0.04em" }}
            >
              e'eora
            </h3>
            <p className="text-sm text-muted font-light leading-relaxed max-w-xs">
              Quiet luxury. Thoughtfully crafted fragrances that speak softly.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="eyebrow mb-6">
              Shop
            </h4>
            <ul className="hover-list space-y-3 text-sm text-gray-600  font-light">
              <li>
                <Link
                  href="/fragrances"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  All Fragrances
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured-collection"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout#order-summary"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  View Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="eyebrow mb-6">
              About
            </h4>
            <ul className="hover-list space-y-3 text-sm text-gray-600  font-light">
              <li>
                <Link
                  href="/about"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/policies"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  Policies
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="eyebrow mb-6">
              Connect
            </h4>
            <ul className="hover-list space-y-3 text-sm text-gray-600  font-light">
              <li>
                <a
                  href="https://www.instagram.com/eeora.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-u text-foreground/80 hover:text-foreground"
                >
                  Instagram
                </a>
              </li>
              <li>
                {/* No Facebook account yet - make this a link once it exists */}
                <span className="text-foreground/50">
                  Facebook{" "}
                  <span className="text-[11px] uppercase tracking-[0.14em]">
                    (coming soon)
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-line my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-600  font-light">
          <p>
            &copy; 2026 <span className="logo">e'eora</span>. All
            rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/policies#terms-conditions"
              className="hover:text-black  transition-colors"
            >
              Terms & Policy
            </Link>
            <Link
              href="/policies#damaged-or-incorrect-products"
              className="hover:text-black  transition-colors"
            >
              Damaged Products
            </Link>
            <Link
              href="/policies#shipping-delivery"
              className="hover:text-black  transition-colors"
            >
              Shipping Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
