import ReactMarkdown from "react-markdown";
import { useEffect } from "react";

type BookProps = {
    text: string,
    onClose: () => void;
}

const Book = ({text, onClose}: BookProps) => {
    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = ""
        }
    },[] ) 

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-dark/80" onClick={e => e.target === e.currentTarget && onClose()}>
          <div className="relative aspect-1112/1536 w-[min(95vw,calc(95vh*0.724))] bg-[url('/images/OldPage.png')] bg-contain bg-no-repeat bg-center py:20 md:py-10">
            <button type="button" aria-label="Close" onClick={onClose} className="absolute top-2 right-2 z-10 text-accent px-5">X</button>
              <div className="overflow-y-auto absolute inset-x-[10%] top-[12%] bottom-[12%]">
                  <div className="prose font-long-text prose-headings:font-title prose-headings:text-3xl"><ReactMarkdown>{text}</ReactMarkdown></div>
            </div>
            
        </div>
    </div>
  )
}

export default Book