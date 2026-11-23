export interface Trait {
	id: string;
	icon: string;
	label: string;
}

export const TRAITS: readonly Trait[] = [
	{ id: 'authentic', icon: 'award', label: 'Authentic'},
	{ id: 'passionate', icon: 'burst', label: 'Passionate' },
	{ id: 'creative', icon: 'paintbrush', label: 'Creative' },
	{ id: 'empathetic', icon: 'heart', label: 'Empathetic' },
	{ id: 'curious', icon: 'lightbulb', label: 'Curious' },
	{ id: 'thinker', icon: 'brain', label: 'Thinker' },
];
