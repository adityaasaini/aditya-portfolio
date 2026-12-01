"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
  resumeDownloadUrl: string;
  resumeIsExternal: boolean;
}

export function Navbar({ resumeDownloadUrl, resumeIsExternal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
  ];

  return (
    <header
      className="header_area"
      style={{
        position: "fixed",
        top: "20px",
        left: 0,
        right: 0,
        zIndex: 9999,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: "950px",
          padding: "0 15px",
        }}
      >
        <nav
          className="custom-nav flex flex-wrap items-center justify-between"
          style={{
            background: "rgba(15, 15, 15, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
            width: "100%",
            transition: "all 0.3s ease",
          }}
        >
          <Link href="/" style={{ textDecoration: "none", marginRight: 0 }}>
            <span
              style={{
                color: "#ffffff",
                fontWeight: 800,
                fontSize: "22px",
                letterSpacing: "0.5px",
                fontFamily: "var(--font-quicksand), sans-serif",
              }}
            >
              Aditya<span style={{ color: "#00b894" }}>.</span>
            </span>
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden border-none outline-none p-[5px] cursor-pointer ml-auto bg-transparent"
          >
            <span
              style={{
                backgroundColor: "#ffffff",
                display: "block",
                width: "22px",
                height: "2px",
                marginBottom: "5px",
                borderRadius: "2px",
              }}
            />
            <span
              style={{
                backgroundColor: "#ffffff",
                display: "block",
                width: "22px",
                height: "2px",
                marginBottom: "5px",
                borderRadius: "2px",
              }}
            />
            <span
              style={{
                backgroundColor: "#ffffff",
                display: "block",
                width: "22px",
                height: "2px",
                borderRadius: "2px",
              }}
            />
          </button>

          <div
            className={`w-full lg:w-auto lg:flex lg:items-center ${
              menuOpen
                ? "block mt-4 p-5 rounded-[20px] bg-[rgba(15,15,15,0.95)] border border-white/10 backdrop-blur-md"
                : "hidden"
            }`}
          >
            <ul className="flex flex-col lg:flex-row items-center gap-[15px] lg:gap-[20px] m-0 p-0 list-none">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`nav-link-custom ${isActive ? "active-nav" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}

              <li>
                <a
                  href={resumeDownloadUrl}
                  target={resumeIsExternal ? "_blank" : undefined}
                  rel={resumeIsExternal ? "noopener noreferrer" : undefined}
                  download={!resumeIsExternal ? "Aditya_Saini_Resume.pdf" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="nav-link-custom flex items-center justify-center gap-[5px]"
                >
                  Resume <i className="fa fa-download" style={{ fontSize: "11px" }} />
                </a>
              </li>

              <li className="lg:ml-3 mt-2 lg:mt-0">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="contact-btn"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
