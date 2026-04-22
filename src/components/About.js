"use client";

import aboutData from "@/data/about";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about-me"
            style={{
                paddingTop: "120px",
                paddingBottom: "120px",
                display: "flex",
                justifyContent: "center",
            }}
        >
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                style={{
                    maxWidth: "1000px",
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: "1fr 360px",
                    gap: "80px",
                    padding: "0 24px",
                }}
            >
                {/* TEXT */}
                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{
                            fontSize: "40px",
                            fontWeight: 600,
                            marginBottom: "24px",
                        }}
                    >
                        About Me
                    </motion.h2>

                    {aboutData.map((about, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            style={{
                                fontSize: "18px",
                                lineHeight: "1.75",
                                color: "#555",
                                marginBottom: "24px",
                                maxWidth: "620px",
                            }}
                        >
                            {about.text}
                        </motion.p>
                    ))}
                </div>

                {/* IMAGE */}
                <motion.img
                    src="/images/about.jpg"
                    alt="Matt"
                    initial={{ opacity: 0, y: 40, rotate: 6 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                    transition={{ duration: 0.6 }}
                    style={{
                        width: "100%",
                        height: '200px',
                        borderRadius: "16px",
                        transform: "rotate(2deg)",
                        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
                    }}
                />
            </motion.div>
        </section>
    );
}