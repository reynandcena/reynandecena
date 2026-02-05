import { designs } from "@/data/designs";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DesignPageProps {
	params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
	return designs.map((design) => ({
		id: design.id,
	}));
}

export async function generateMetadata({ params }: DesignPageProps) {
	const { id } = await params;
	const design = designs.find((d) => d.id === id);

	if (!design) {
		return {
			title: "Design Not Found",
		};
	}

	return {
		title: `${design.title} | Reynan Decena`,
		description: `Case study for ${design.title} - UI/UX Design Project`,
	};
}

export default async function DesignPage({ params }: DesignPageProps) {
	const { id } = await params;
	const design = designs.find((d) => d.id === id);

	if (!design) {
		notFound();
	}

	return (
		<div className="min-h-screen">
			<div className="container mx-auto px-4 py-8 max-w-5xl">
				{/* Back Navigation */}
				<Link
					href="/#designs"
					className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
				>
					<ArrowLeft className="w-4 h-4" />
					<span>Back to Portfolio</span>
				</Link>

				{/* Hero Section */}
				<Card className="p-0 shadow-none rounded-md overflow-hidden mb-8">
					<div className="relative aspect-video w-full">
						<Image
							src={design.image}
							alt={design.title}
							fill
							className="object-cover"
							priority
							sizes="(max-width: 1024px) 100vw, 1024px"
						/>
					</div>
				</Card>

				{/* Title & Meta */}
				<div className="mb-12">
					<h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
						{design.title}
					</h1>

					{/* Tools Used */}
					<div className="flex flex-wrap gap-2">
						{design.tools.map((tool) => (
							<Badge
								key={tool}
								variant="secondary"
								className="text-sm"
							>
								{tool}
							</Badge>
						))}
					</div>
				</div>

				{/* Overview Section */}
				<section className="mb-12">
					<h2 className="text-2xl font-bold tracking-wide mb-6">
						OVERVIEW
					</h2>
					<div
						className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground space-y-4"
						dangerouslySetInnerHTML={{ __html: design.overview }}
					/>
				</section>

				<hr className="my-12" />

				{/* Typography Section */}
				<section className="mb-12">
					<h2 className="text-2xl font-bold tracking-wide mb-6">
						TYPOGRAPHY
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						<Card className="p-6 shadow-none">
							<p className="text-sm text-muted-foreground mb-2">
								Heading Font
							</p>
							<p
								className="text-3xl"
								style={{ fontFamily: design.heading }}
							>
								{design.heading}
							</p>
							<p
								className="text-xl mt-2 text-muted-foreground"
								style={{ fontFamily: design.heading }}
							>
								Aa Bb Cc Dd Ee Ff Gg
							</p>
						</Card>
						<Card className="p-6 shadow-none">
							<p className="text-sm text-muted-foreground mb-2">
								Body Font
							</p>
							<p
								className="text-3xl"
								style={{ fontFamily: design.bodyFont }}
							>
								{design.bodyFont}
							</p>
							<p
								className="text-xl mt-2 text-muted-foreground"
								style={{ fontFamily: design.bodyFont }}
							>
								Aa Bb Cc Dd Ee Ff Gg
							</p>
						</Card>
					</div>
				</section>

				<hr className="my-12" />

				{/* Color Palette Section */}
				<section className="mb-12">
					<h2 className="text-2xl font-bold tracking-wide mb-6">
						COLOR PALETTE
					</h2>
					<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
						{design.colors.map((color, index) => (
							<div key={index} className="space-y-2">
								<div
									className="aspect-square rounded-lg border border-border"
									style={{ backgroundColor: color }}
								/>
								<p className="text-sm text-center font-mono text-muted-foreground">
									{color}
								</p>
							</div>
						))}
					</div>
				</section>

				<hr className="my-12" />

				{/* Prototype CTA */}
				<section className="mb-12">
					<Card className="p-8 shadow-none text-center">
						<h2 className="text-2xl font-bold tracking-wide mb-4">
							VIEW PROTOTYPE
						</h2>
						<p className="text-muted-foreground mb-6">
							Experience the interactive prototype on Figma
						</p>
						<Button
							asChild
							size="lg"
							className="w-fit mx-auto bg-[#EB5838] text-white px-8 py-6 rounded-full hover:bg-orange-600 transition-colors font-semibold"
						>
							<Link
								href={design.prototype}
								target="_blank"
								rel="noopener noreferrer"
							>
								Open Prototype
								<ExternalLink className="w-5 h-5" />
							</Link>
						</Button>
					</Card>
				</section>

				{/* Back to Portfolio */}
				<div className="text-center pb-8">
					<Link
						href="/#designs"
						className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
					>
						<ArrowLeft className="w-4 h-4" />
						<span>Back to Portfolio</span>
					</Link>
				</div>
			</div>
		</div>
	);
}
