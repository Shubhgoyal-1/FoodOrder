/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all files that contain Nativewind classes.
    content: ["./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#FE8C00",
                white: {
                    DEFAULT: "#ffffff",
                    100: "#fafafa",
                    200: "#FE8C00",
                },
                gray: {
                    100: "#878787",
                    200: "#878787",
                },
                dark: {
                    100: "#181C2E",
                },
                error: "#F14141",
                success: "#2F9B65",
            },
            fontFamily: {
                quicksand: "quicksandRegular",
                "quicksand-bold": "quicksandBold",
                "quicksand-semibold": "quicksandSemiBold",
                "quicksand-light": "quicksandLight",
                "quicksand-medium": "quicksandMedium",
            },
        },
    },
    plugins: [],
}