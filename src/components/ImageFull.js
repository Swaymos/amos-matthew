export default function ImageFull({ images }) {
    return (
        <div
            style={{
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