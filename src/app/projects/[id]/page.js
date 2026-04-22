import caseStudies from "@/data/caseStudies";

export default async function Page({ params }) {
    const { id } = await params;

    const caseStudy = caseStudies.find((p) => p.id === id);

    if (!caseStudy) {
        return <div style={{ padding: "120px" }}>Project not found</div>;
    }

    return (
        <main>

            {/* 🔥 INTRO / HERO SECTION */}
            <section style={wrapper}>
                <div style={container}>

                    {/* LEFT */}
                    <div style={left}>
                        <p style={label}>{caseStudy.intro.label || "CASE STUDY"}</p>

                        <h1 style={title}>{caseStudy.intro.title}</h1>

                        <p style={description}>{caseStudy.intro.description}</p>

                        {caseStudy.cta && (
                            <a href={caseStudy.cta.link} target="_blank">
                                <button style={button}>{caseStudy.cta.text}</button>
                            </a>
                        )}
                    </div>

                    {/* RIGHT CARD */}
                    <div style={card}>
                        {caseStudy.intro.meta?.year && (
                            <InfoRow label="YEAR" value={caseStudy.intro.meta.year} />
                        )}
                        {caseStudy.intro.meta?.duration && (
                            <InfoRow label="DURATION" value={caseStudy.intro.meta.duration} />
                        )}
                        {caseStudy.intro.meta?.role && (
                            <InfoRow label="ROLE" value={caseStudy.intro.meta.role} />
                        )}
                    </div>

                </div>
            </section>

            {/* 🔥 CASE STUDY CONTENT */}
            <section style={{ padding: "0 24px" }}>
                <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
                    {caseStudy.sections?.map((section, i) => {

                        /* HERO IMAGE */
                        if (section.type === "hero") {
                            return (
                                <section key={i} style={{ marginTop: "80px" }}>
                                    <img src={section.image} style={heroImage} />
                                </section>
                            );
                        }

                        /* INTRO TEXT */
                        if (section.type === "intro") {
                            return (
                                <section key={i} style={introWrap}>
                                    <p style={introText}>{section.text}</p>
                                </section>
                            );
                        }

                        /* FULL IMAGE */
                        if (section.type === "full-image") {
                            return (
                                <section key={i} style={{ marginTop: "100px" }}>
                                    <img src={section.image} style={fullImage} />
                                </section>
                            );
                        }

                        /* TEXT BLOCK */
                        if (section.type === "text-block") {
                            return (
                                <section key={i} style={textWrap}>
                                    <p style={sectionLabel}>{section.title}</p>
                                    <p style={body}>{section.content}</p>
                                </section>
                            );
                        }

                        /* IMAGE GRID */
                        if (section.type === "image-grid") {
                            return (
                                <section key={i} style={{ marginTop: "80px" }}>
                                    <div style={{
                                        display: "grid",
                                        gridTemplateColumns: `repeat(${ section.columns },1fr)`,
                                        gap: "16px",
                                    }}>
                                        {section.images.map((img, idx) => (
                                            <img key={idx} src={img} style={{ width: "100%" }} />
                                        ))}
                                    </div>
                                </section>
                            );
                        }

                        /* SPLIT SECTION */
                        if (section.type === "split") {
                            return (
                                <section key={i} style={split(section.reverse)}>
                                    <img src={section.image} style={{ width: "100%" }} />

                                    <div style={{ maxWidth: "420px" }}>
                                        <p style={body}>{section.text}</p>
                                    </div>
                                </section>
                            );
                        }

                        /* CALLOUT */
                        if (section.type === "callout") {
                            return (
                                <section key={i} style={calloutWrap}>
                                    <p style={calloutText}>{section.text}</p>
                                </section>
                            );
                        }

                        return null;
                    })}
                </div>
            </section>

        </main>
    );
}

/* ---------- COMPONENTS ---------- */

function InfoRow({ label, value }) {
    return (
        <div style={row}>
            <span style={rowLabel}>{label}</span>
            <span style={rowValue}>{value}</span>
        </div>
    );
}

/* ---------- STYLES ---------- */

const wrapper = {
    padding: "140px 24px 80px",
    background: "#f5f5f5",
};

const container = {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: "80px",
    alignItems: "center",
};

const left = {
    maxWidth: "640px",
};

const label = {
    fontSize: "12px",
    letterSpacing: "0.2em",
    color: "#c4550c",
    marginBottom: "16px",
    fontWeight: 500,
};

const title = {
    fontSize: "56px",
    lineHeight: "1.1",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    marginBottom: "20px",
    color: "#111",
};

const description = {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#555",
    marginBottom: "28px",
};

const button = {
    padding: "14px 22px",
    borderRadius: "10px",
    border: "1px solid #c4550c",
    background: "transparent",
    color: "#c4550c",
    fontSize: "14px",
    cursor: "pointer",
};

const card = {
    background: "#fff",
    padding: "32px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
};

const row = {
    display: "flex",
    justifyContent: "space-between",
};

const rowLabel = {
    fontSize: "12px",
    letterSpacing: "0.15em",
    color: "#c4550c",
};

const rowValue = {
    fontSize: "16px",
    color: "#222",
};

const heroImage = {
    width: "100%",
    borderRadius: "16px",
};

const introWrap = {
    maxWidth: "680px",
    margin: "80px auto",
    textAlign: "center",
};

const introText = {
    fontSize: "20px",
    lineHeight: "1.7",
};

const fullImage = {
    width: "100%",
    borderRadius: "16px",
};

const textWrap = {
    maxWidth: "720px",
    marginTop: "120px",
};

const sectionLabel = {
    fontSize: "12px",
    letterSpacing: "0.15em",
    color: "#777",
    marginBottom: "12px",
};

const body = {
    fontSize: "17px",
    lineHeight: "1.7",
    color: "#444",
};

const split = (reverse) => ({
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "60px",
    alignItems: "center",
    marginTop: "120px",
    direction: reverse ? "rtl" : "ltr",
});

const calloutWrap = {
    marginTop: "120px",
    padding: "60px",
    background: "#f5f5f5",
    borderRadius: "16px",
    textAlign: "center",
};

const calloutText = {
    fontSize: "22px",
    fontWeight: 500,
};