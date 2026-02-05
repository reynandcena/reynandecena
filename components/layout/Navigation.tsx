"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { Card } from "../ui/card";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
	{ href: "#about", label: "ABOUT ME" },
	{ href: "#designs", label: "FIGMA DESIGNS" },
	{ href: "#websites", label: "LIVE WEBSITES" },
	{ href: "#ai", label: "AI-POWERED SOLUTIONS" },
	{ href: "#experience", label: "WORK EXPERIENCE" },
];

export function Navigation() {
	const [isOpen, setIsOpen] = useState(false);

	const handleLinkClick = () => {
		setIsOpen(false);
	};

	return (
		<Card className="p-0 shadow-none rounded-md gap-0">
			<div className="flex items-center justify-between px-4 lg:px-8 py-4">
				{/* Mobile menu button */}
				<button
					onClick={() => setIsOpen(!isOpen)}
					className="lg:hidden p-2 hover:bg-accent rounded-md transition-colors"
					aria-label="Toggle menu"
				>
					{isOpen ? (
						<X className="w-6 h-6" />
					) : (
						<Menu className="w-6 h-6" />
					)}
				</button>

				{/* Desktop navigation */}
				<div className="hidden lg:flex items-center gap-8 uppercase">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="text-sm font-medium hover:text-orange-500 transition-colors"
						>
							{link.label}
						</a>
					))}
				</div>

				<ThemeToggle />
			</div>

			{/* Mobile navigation */}
			<div
				className={`lg:hidden overflow-hidden transition-all duration-300 ${
					isOpen ? "max-h-96 border-t" : "max-h-0"
				}`}
			>
				<div className="flex flex-col p-4 space-y-4">
					{navLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							onClick={handleLinkClick}
							className="text-sm font-medium hover:text-orange-500 transition-colors uppercase py-2"
						>
							{link.label}
						</a>
					))}
				</div>
			</div>
		</Card>
	);
}
