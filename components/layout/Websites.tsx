import { aiprojects } from "@/data/ai-projects";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { websites } from "@/data/websites";

export function Websites() {
	return (
		<section id="websites">
			<h2 className="text-2xl font-bold tracking-wide mb-6 uppercase">
				Live Websites
			</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{websites.map((project) => (
					<Card
						key={project.title}
						className="p-0 shadow-none rounded-md gap-0 bg-background"
					>
						<div className="relative aspect-video ">
							<Image
								src={project.image}
								alt={project.title}
								fill
								className="object-cover rounded-t-md"
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							/>
						</div>
						<div className="p-6 space-y-4">
							<h3 className="text-xl uppercase">
								{project.title}
							</h3>
							<div className="flex flex-wrap gap-2 mb-4">
								{project.technologies.map((tech) => (
									<div key={tech}>
										<Badge
											variant="secondary"
											className="cursor-default"
										>
											{tech}
										</Badge>
									</div>
								))}
							</div>
							<div className="flex items-center justify-between mt-8">
								<a
									href={project.demoLink}
									target="_blank"
									rel="noopener noreferrer"
									className="w-full text-[#EB5838] flex gap-4 items-center"
								>
									Explore <MoveRight className="w-5 h-5" />
								</a>
							</div>
						</div>
					</Card>
				))}
			</div>
		</section>
	);
}
