/* model for every "story" */
export interface Memory {
    id: string;
    type: 'image' | 'video';
    title: string;
    date: string;
    url: string;
    duration: number;
    theme: {
        primary: string;
        secondary: string;
        text: string;
        surface: string;
    };
}