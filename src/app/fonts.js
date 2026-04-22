import localFont from "next/font/local";

export const siteFont = localFont({
    src: [
        {
            path: "../../public/fonts/BricolageGrotesque-Regular.ttf",
            weight: "400",
        },
        {
            path: "../../public/fonts/BricolageGrotesque-Bold.ttf",
            weight: "500",
        },
    ],
    display: "swap",
});