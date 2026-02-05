import { designs } from "@/data/designs";
import { Card } from "../ui/card";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { MoveRight } from "lucide-react";
import Link from "next/link";

export function MyDesigns() {
	return (
		<section id="designs">
			<h2 className="text-2xl font-bold tracking-wide mb-6 uppercase">
				Figma Designs
			</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{designs.map((project) => (
					<Card
						key={project.id}
						className="p-0 shadow-none rounded-md gap-0 bg-background"
					>
						<div className="relative aspect-video">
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
							<div className="flex items-center justify-between mt-8">
								<Link
									href={`/designs/${project.id}`}
									className="w-full text-[#EB5838] flex gap-4 items-center hover:opacity-70 transition-opacity"
								>
									View Details
									<MoveRight className="w-5 h-5" />
								</Link>
							</div>
						</div>
					</Card>
				))}
			</div>
		</section>
	);
}
