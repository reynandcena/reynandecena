import type { Metadata } from "next";
import { Anton, Urbanist } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { BackToTop } from "@/components/ui/back-to-top";

const anton = Anton({
	variable: "--font-anton",
	subsets: ["latin"],
	weight: "400",
});

const urbanist = Urbanist({
	variable: "--font-urbanist",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Reynan Decena | Senior UI/UX Designer",
	description: "Portfolio of Reynan Decena - Senior UI/UX Designer with over 8 years of experience crafting intuitive, user-centered digital experiences.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head />
			<body className={`${anton.variable} ${urbanist.variable}`}>
				<ThemeProvider
					attribute="class"
					defaultTheme="dark"
					enableSystem
					disableTransitionOnChange
				>
					{children}
					<BackToTop />
				</ThemeProvider>
			</body>
		</html>
	);
}
