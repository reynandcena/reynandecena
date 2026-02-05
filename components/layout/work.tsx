import { works } from "@/data/work";
import Image from "next/image";

export function Work() {
	return (
		<section id="experience">
			<h2 className="text-2xl font-bold tracking-wide mb-6 uppercase">
				Work Experience
			</h2>
			<div className="space-y-4">
				{works.map((work) => (
					<div
						key={work.id}
						className="flex items-start gap-4 p-4 bg-background border border-border rounded-md"
					>
						<div className="w-12 h-12 rounded-md bg-blue-500 flex items-center justify-center overflow-hidden shrink-0">
							<Image
								src={work.logo}
								alt={work.company}
								width={48}
								height={48}
								className="w-full h-full object-cover rounded-md"
							/>
						</div>
						<div className="space-y-1">
							<h3 className="tracking-wide text-xl uppercase">
								{work.title}
							</h3>
							<p className="text-base">
								{work.company} · {work.term}
							</p>
							<p className="text-base">
								{work.datefrom} - {work.dateend}
							</p>
							<p className="text-base">{work.country}</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
