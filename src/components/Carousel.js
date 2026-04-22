"use client";

import { useRef } from "react";

export default function Carousel({ images }) {
    const ref = useRef();

    return (
        <div
            style={{
                marginTop: "var(--space-section)",
                overflow: "hidden",
            }}
        >
            <div
                ref={ref}
                style={{
                    display: "flex",
                    gap: "16px",
                    overflowX: "auto",
                    scrollSnapType: "x mandatory",
                    paddingBottom: "10px",
                }}
            >
                {images.map((src, i) => (
                    <div
                        key={i}
                        style={{
                            minWidth: "80%",
                            flexShrink: 0,
                            scrollSnapAlign: "start",
                        }}
                    >
                        <img
                            src={src}
                            alt=""
                            style={{
                                width: "100%",
                                display: "block",
                            }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}