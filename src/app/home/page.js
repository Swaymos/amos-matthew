
"use client"

import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function House() {
    return (
        <main style={{ padding: "0 24px" }}>
            <Navbar />
            <div style={{ maxWidth: "1300px", margin: "20px auto" }}>
                <Hero />
                <About />
                <Projects />
                <Footer />
            </div>
        </main>
    );
}