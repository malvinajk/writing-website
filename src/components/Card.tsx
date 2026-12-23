import type { Item } from "../types";

const Card = ({
    colSpan = "md:col-span-2", imageSrc, alt, title, padding, aspect = "aspect-square", onClick }: Item) => {
  return (
    
    <button onClick={onClick} type="button" className={`${colSpan} cursor-pointer border-4 border-dotted shadow-[inset_30px_-30px_20px_rgba(0,0,0,0.4),inset_-15px_15px_20px_rgba(140,98,96,0.5)]`}>
        <img className={`w-full ${aspect} object-contain ${padding}`} src={imageSrc} alt={alt} />
        <span>{title}</span>
    </button>
    
  )
}

export default Card