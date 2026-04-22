"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            style={{
                paddingTop: "160px",
                paddingBottom: "120px",
                textAlign: "center",
            }}
        >
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>

                {/* HEADLINE */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{
                        fontSize: "clamp(48px, 6vw, 80px)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: "1.05",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "16px",
                        flexWrap: "wrap",
                    }}
                >
                    <span>Hi,</span>

                    <motion.img
                        src="/images/profile.jpg"
                        alt="profile"
                        initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
                        animate={{ scale: 1, rotate: -6, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        style={{
                            width: "64px",
                            height: "64px",
                            borderRadius: "12px",
                            transform: "rotate(-6deg)",
                            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                        }}
                    />

                    <span>I'm Matt!</span>
                </motion.h1>

                {/* SUBTEXT */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    style={{
                        marginTop: "28px",
                        fontSize: "18px",
                        lineHeight: "1.7",
                        color: "#555",
                        maxWidth: "640px",
                        marginLeft: "auto",
                        marginRight: "auto",
                    }}
                >
                    A product and visual designer who spent a decade understanding
                    people before designing for them — now crafting intuitive,
                    human-centered tools that meet users where they are.
                </motion.p>

                {/* ARROW */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{
                        marginTop: "48px",
                        fontSize: "28px",
                    }}
                >
                    ↓
                </motion.div>

            </div>
        </section>
    );
}