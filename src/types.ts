export type Item = {
    id: string;
    title: string;
    imageSrc: string;
    colSpan?: string;
    alt ?: string;
    padding ?: string;
    aspect ?: string;
    onClick?: () => void;
}