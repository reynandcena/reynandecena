import { Mail, MapPin, MoveRight, Phone } from "lucide-react";
import Image from "next/image";
import { CiLinkedin } from "react-icons/ci";
import { Card } from "../ui/card";
import { PiLinkedinLogo } from "react-icons/pi";

export function Sidebar() {
	return (
		<>
			<aside className="w-full lg:w-80 lg:min-h-screen lg:fixed space-y-4">
				{/* Profile Image */}
				<Card className="p-0 shadow-none rounded-md gap-0">
					<div className="w-full aspect-square overflow-hidden">
						<Image
							src="/images/avatar.jpg"
							alt="Reynan Decena"
							width={300}
							height={300}
							className="w-full h-full object-cover rounded-t-md"
						/>
					</div>
					<div className="p-6 space-y-2">
						<h1 className="text-4xl">REYNAN DECENA</h1>
						<p className="text-[#EB5838] text-base font-medium">
							Senior UI/UX Designer
						</p>
					</div>
					<div className="flex items-center gap-2 text-base p-4 border-t">
						<MapPin className="w-4 h-4" />
						<span>Nueva Ecija, Philippines</span>
					</div>
				</Card>

				<Card className="p-0 shadow-none rounded-md gap-0">
					<div className="p-6 space-y-4">
						<h2 className="text-2xl tracking-wide ">CONTACT ME</h2>

						<div className="space-y-6">
							<div className="flex gap-4 items-center">
								<Mail className="w-6 h-6" />
								<div className="space-y-1">
									<p className="text-xs text-muted-foreground">
										Email
									</p>
									<a
										href="mailto:reynan.apps@gmail.com"
										className="flex items-center gap-4 hover:opacity-70 transition-opacity"
									>
										<p className="text-base">
											reynan.apps@gmail.com
										</p>
									</a>
								</div>
							</div>

							<hr />
							<div className="flex gap-4 items-center">
								<Phone className="w-6 h-6" />
								<div className="space-y-1">
									<p className="text-xs text-muted-foreground">
										Cellphone Number
									</p>
									<a
										href="tel:+639665349297"
										className="flex items-center gap-4 hover:opacity-70 transition-opacity"
									>
										<p className="text-base">
											+63 966 534 9297
										</p>
									</a>
								</div>
							</div>

							<hr />

							<div className="flex gap-4 items-center">
								<CiLinkedin className="w-8 h-8" />

								<div className="space-y-1">
									<p className="text-xs text-muted-foreground">
										LinkedIn
									</p>
									<a
										href="https://linkedin.com/in/reynandecena"
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center gap-4 hover:opacity-70 transition-opacity"
									>
										<p className="text-base">
											linkedin.com/in/reynandecena
										</p>
									</a>
								</div>
							</div>
						</div>
					</div>
					{/* <div className="p-4">
						<button className="w-full flex items-center justify-between bg-background border border-border rounded-full p-4 hover:bg-accent transition-colors group">
							<span className="font-semibold">Download CV</span>
							<span className="w-10 h-10 rounded-full bg-[#EB5838] flex items-center justify-center group-hover:bg-orange-600 transition-colors">
								<MoveRight className="w-5 h-5 text-white" />
							</span>
						</button>
					</div> */}
				</Card>
			</aside>
		</>
	);
}
