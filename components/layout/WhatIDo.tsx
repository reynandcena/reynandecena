export function WhatIDo() {
	const skills = [
		{
			title: "UI & UX DESIGN",
			description:
				"I design intuitive, visually refined interfaces with a strong focus on usability, accessibility, and seamless user interactions.",
			number: "01",
		},
		{
			title: "PRODUCT DESIGN",
			description:
				"I translate complex ideas and requirements into clear user flows, wireframes, and practical design solutions.",
			number: "02",
		},
		{
			title: "DESIGN SYSTEMS",
			description:
				"I build and maintain scalable design systems in Figma to ensure consistency, efficiency, and easy collaboration.",
			number: "03",
		},
		{
			title: "UX STRATEGY",
			description:
				"I use research, data, and UX principles to frame problems, align with business goals, and guide design decisions.",
			number: "04",
		},
		{
			title: "CMS PLATFORMS",
			description:
				"I build and customize websites using WordPress, Wix, and Webflow, delivering flexible, content-managed solutions for clients.",
			number: "05",
		},
		{
			title: "FRONTEND DEVELOPMENT",
			description:
				"I develop responsive, performant web applications using Next.js, React.js, and TypeScript, bridging design and code seamlessly.",
			number: "06",
		},
	];

	return (
		<section id="skills">
			<h2 className="text-2xl font-bold tracking-wide mb-6">
				WHAT I DO?
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
				{skills.map((skill) => (
					<div
						key={skill.number}
						className="relative bg-background border border-border rounded-md p-6 overflow-hidden"
					>
						<h3 className="text-xl font-bold mb-2">
							{skill.title}
						</h3>
						<p className="text-base text-muted-foreground relative z-10">
							{skill.description}
						</p>
						<span className="absolute -bottom-20 right-4 text-[148px] font-black dark:text-white/6 text-black/4">
							{skill.number}
						</span>
					</div>
				))}
			</div>
		</section>
	);
}
