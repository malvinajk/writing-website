import ReactMarkdown from "react-markdown"

type BookProps = {
    text: string
}

const Book = ({text}: BookProps) => {
  return (
      <div className="prose"><ReactMarkdown>{text}</ReactMarkdown></div>
  )
}

export default Book