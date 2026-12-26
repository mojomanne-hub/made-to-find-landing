import localFont from "next/font/local";

/** Schrift der Startseite und der Ratgeber (liegt auf dem eigenen Server) */
export const schrift = localFont({ src: "./fonts/schibsted-grotesk.woff2", weight: "400 900", variable: "--schrift", display: "swap" });
