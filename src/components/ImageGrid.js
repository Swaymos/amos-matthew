export default function ImageGrid({ images, columns = 2 }) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(${ columns }, 1fr)`,
                gap: "16px",
                marginTop: "var(--space-section)",
            }}
        >
            {images.map((src, i) => (
                <img
                    key={i}
                    src={src}
                    alt=""
                    style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                    }}
                />
            ))}
        </div>
    );
}