export interface Project {
	title: string;
	description: string;
	technologies: string[];
	githubLink: string;
	demoLink: string;
	image: string;
}

export interface Work {
	id: string;
	logo: string;
	title: string;
	company: string;
	term: string;
	datefrom: string;
	dateend: string;
	duration: string;
	country: string;
}

export interface Design {
	id: string;
	image: string;
	title: string;
	overview: string;
	colors: string[];
	heading: string;
	bodyFont: string;
	tools: string[];
	prototype: string;
}
