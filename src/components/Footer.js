
"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
                marginTop: "120px",
                padding: "120px 24px",
                borderRadius: "32px",
                background: "#f5f5f5",
                textAlign: "center",
            }}
        >
            <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    style={{
                        fontSize: "14px",
                        letterSpacing: "0.15em",
                        color: "#777"
                    }}
                >
                    LIKE WHAT YOU SEE?
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{
                        fontSize: "clamp(56px, 10vw, 120px)",
                        margin: "20px 0",
                        fontWeight: 700,
                    }}
                >
                    Let’s Connect!
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "16px",
                    }}
                >
                    <a className="btn-primary" style={{
                        padding: "14px 28px",
                        background: "#111",
                        color: "#fff",
                        borderRadius: "12px",
                        fontSize: "16px",
                        textDecoration: "none",
                        transition: "all 250ms var(--ease)",
                    }}>Resume</a>
                    <a className="btn-secondary" style={{
                        padding: "14px 28px",
                        border: "1px solid #ccc",
                        borderRadius: "12px",
                        fontSize: "16px",
                        color: "#000",
                        textDecoration: "none",
                        transition: "all 250ms var(--ease)",
                    }}>LinkedIn</a>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        marginTop: "40px",
                        fontSize: "14px",
                        color: "#777",
                    }}
                >
                    mtfredette@gmail.com
                </motion.p>

            </div>
        </motion.section>
    );
}