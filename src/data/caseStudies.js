const caseStudies = [
    {
        id: "last",

        /* ---------- INTRO (TOP SECTION) ---------- */
        intro: {
            label: "LAST CUP CAFE",
            title:
                "Aligning Business & User Goals Through User-Centric Redesign",
            description:
                "A website redesign focused on enhancing usability and aligning the online experience with the community-driven brand.",

            cta: {
                text: "View Prototype",
                link: "#",
            },

            meta: {
                year: "2024",
                duration: "4 Weeks",
                role: "Sole UX/UI Designer",
            },
        },

        /* ---------- CONTENT SECTIONS ---------- */
        sections: [
            {
                type: "hero",
                image: "/images/pic.png",
            },

            {
                type: "intro-text",
                text: "Aligning business and user goals through thoughtful redesign...",
            },

            {
                type: "full-image",
                image: "/images/pic.png",
            },

            {
                type: "text-block",
                label: "THE PROBLEM",
                title: "Users struggled with navigation",
                content:
                    "The previous website lacked structure, making it difficult for users to find key information quickly.",
            },

            {
                type: "image-grid",
                columns: 3,
                images: ["/images/pic.png", "/images/pic.png", "/images/pic.png"],
            },

            {
                type: "split",
                image: "/images/pic.png",
                content:
                    "We simplified the layout and focused on clear navigation and usability.",
                reverse: false,
            },

            {
                type: "callout",
                text: "Design is not just how it looks — it's how it works.",
            },

            {
                type: "split",
                image: "/images/pic.png",
                content:
                    "Wireframes helped validate structure before visual design.",
                reverse: true,
            },

            {
                type: "full-image",
                image: "/images/pic.png",
            },

            {
                type: "text-block",
                label: "FINAL THOUGHTS",
                title: "What this project taught me",
                content:
                    "This project reinforced the importance of aligning user needs with business goals.",
            },
        ],
    },
];

export default caseStudies;