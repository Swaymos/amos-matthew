"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();

    const [show, setShow] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [open, setOpen] = useState(false);

    /* ---------- detect screen ---------- */
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    /* ---------- hide on scroll ---------- */
    useEffect(() => {
        const handleScroll = () => {
            const current = window.scrollY;

            if (current > lastScrollY && current > 80) {
                setShow(false);
            } else {
                setShow(true);
            }

            setLastScrollY(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    /* ---------- UNIVERSAL SCROLL FUNCTION ---------- */
    const scrollTo = (id) => (e) => {
        e.preventDefault();
        setOpen(false);

        // if not homepage → go home first
        if (pathname !== "/") {
            router.push(`/#${ id }`);
            return;
        }

        const el = document.getElementById(id);

        if (el) {
            el.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    return (
        <nav style={nav(show)}>
            <div style={inner(isMobile)}>

                {/* LOGO */}
                <Link href="/" onClick={() => setOpen(false)}>
                    <span style={logo}>Matt Fredette</span>
                </Link>

                {/* DESKTOP */}
                {!isMobile && (
                    <div style={links}>
                        <Link style={link} href="/">
                            Home
                        </Link>
                        <span onClick={scrollTo("case-studies")} style={link}>Case Sudies</span>
                        <span onClick={scrollTo("about-me")} style={link}>About Me</span>
                        <Link style={link} href="https://drive.google.com/file/d/1Qwi4cuRpYzkElBXg-G7bYd7rUqczqlCE/view?usp=sharing">
                            Resume
                        </Link>
                    </div>
                )}

                {/* MOBILE HAMBURGER */}
                {isMobile && (
                    <div onClick={() => setOpen(!open)} style={hamburger}>
                        <span style={bar(open, 1)} />
                        <span style={bar(open, 2)} />
                        <span style={bar(open, 3)} />
                    </div>
                )}
            </div>

            {/* MOBILE MENU */}
            {open && isMobile && (
                <div style={mobileMenu}>
                    <Link href="/">
                        Home
                    </Link>
                    <span onClick={scrollTo("work")} style={mobileLink}>Case Sudies</span>
                    <span onClick={scrollTo("about")} style={mobileLink}>About Me</span>
                    <Link href="https://drive.google.com/file/d/1Qwi4cuRpYzkElBXg-G7bYd7rUqczqlCE/view?usp=sharing">
                        Resume
                    </Link>
                </div>
            )}
        </nav>
    );
}

/* ---------- styles ---------- */

const nav = (show) => ({
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 1000,
    transform: show ? "translateY(0)" : "translateY(-100%)",
    transition: "transform 0.35s ease",
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(10px)",
});

const inner = (isMobile) => ({
    maxWidth: "1040px",
    margin: "0 auto",
    padding: isMobile ? "18px 20px" : "28px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
});

const logo = { fontSize: "16px", cursor: "pointer" };

const links = { display: "flex", gap: "24px" };

const link = { cursor: "pointer", fontSize: "16px" };

const hamburger = {
    width: "24px",
    height: "18px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
};

const bar = (open, i) => ({
    height: "2px",
    background: "#000",
    transition: "0.3s",
    transform:
        open && i === 1
            ? "rotate(45deg) translateY(6px)"
            : open && i === 3
                ? "rotate(-45deg) translateY(-6px)"
                : "none",
    opacity: open && i === 2 ? 0 : 1,
});

const mobileMenu = {
    padding: "20px",
    background: "#fff",
};

const mobileLink = {
    padding: "12px 0",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
};