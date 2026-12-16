import ReactMarkdown from "react-markdown"

type BookProps = {
    text: string,
    onClose: () => void;
}

const Book = ({text, onClose}: BookProps) => {
  return (
    <div>
        <button type="button" aria-label="Close" onClick={onClose}>X</button>
        <div className="prose"><ReactMarkdown>{text}</ReactMarkdown></div>
    </div>
  )
}

export default Book