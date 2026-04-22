"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import projects from "@/data/projects";

export default function Projects() {
    return (
        <section
            id="case-studies"
            style={{
                paddingTop: "140px",
                paddingBottom: "140px",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px", // tighter like original
                    margin: "0 auto",
                    padding: "0 24px",
                }}
            >
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        columnGap: "40px",
                        rowGap: "72px",
                    }}
                >
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: i * 0.08,
                                ease: [0.4, 0, 0.2, 1],
                            }}
                        >
                            <Link href={`/projects/${ project.id }`}>

                                {/* IMAGE WRAPPER */}
                                <div
                                    style={{
                                        borderRadius: "14px",
                                        overflow: "hidden",
                                        background: "#eee",
                                    }}
                                >

                                    <motion.img
                                        src={project.image}
                                        alt={project.title}
                                        whileHover={{
                                            scale: 1.04,
                                        }}
                                        transition={{
                                            duration: 0.45,
                                            ease: [0.4, 0, 0.2, 1],
                                        }}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            aspectRatio: "4 / 3", // 🔥 important
                                            objectFit: "cover",
                                            display: "block",
                                        }}
                                    />
                                </div>

                                {/* TEXT */}
                                <div style={{ marginTop: "14px" }}>
                                    <h3
                                        style={{
                                            fontSize: "20px",
                                            fontWeight: 600,
                                            letterSpacing: "-0.01em",
                                            marginBottom: "6px",
                                        }}
                                    >
                                        {project.title}
                                    </h3>

                                    <p
                                        style={{
                                            fontSize: "15px",
                                            lineHeight: "1.6",
                                            color: "#6b6b6b",
                                            maxWidth: "90%",
                                        }}
                                    >
                                        {project.description}
                                    </p>
                                </div>

                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}