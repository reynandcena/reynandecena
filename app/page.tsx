import {
	Sidebar,
	Navigation,
	AboutMe,
	WhatIDo,
	MyDesigns,
	AI,
	Work,
	Websites,
} from "@/components/layout";
import { Card } from "@/components/ui/card";

export default function Home() {
	return (
		<div className="container mx-auto flex flex-col lg:flex-row p-4 gap-4">
			<Sidebar />

			<main className="flex-1 lg:ml-84 space-y-4">
				<Navigation />
				<Card className="p-6 shadow-none rounded-md gap-0 space-y-8">
					<AboutMe />
					<hr />
					<WhatIDo />
					<hr />
					<MyDesigns />
					<hr />
					<Websites />
					<hr />
					<AI />
					<hr />
					<Work />
				</Card>
			</main>
		</div>
	);
}
