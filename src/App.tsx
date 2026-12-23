import Card from "./components/Card";
import type { Item } from "./types";
import Book from "./components/Book";
import { useState } from "react";

const texts = import.meta.glob<string>("./assets/text/*.md", {eager: true, query: "?raw", import: "default"});
console.log(texts)
const items: Item[] = [
  {
    id: "chewed-up",
    title: "Chewed Up",
    imageSrc: "/images/glove-inverted3.png",
    alt: "",
    padding: "p-5"
  },
  {
    id: "vampire",
    title: "The Myth of a Vampire",
    imageSrc: "/images/dagger2.png",
    alt: "",
    padding: "p-10",

  },
  {
    id: "mrs-grieve-escapes",
    title: "Mrs. Grieve Escapes",
    imageSrc: "/images/torch.gif",
    alt: "",
    padding: "p-10",
  },
  {
    id: "byron",
    title: "I Awaken Hungover in Lord Byron's Bed",
    imageSrc: "/images/arm2.png",
    colSpan: "md:col-span-6",
    alt: "",
    aspect: "aspect-3/1"
  },
  {
    id: "fatigued",
    title: "Fatigued",
    imageSrc: "/images/devil.png",
    alt: "",
    padding: "py-5"
  },
  {
    id: "mirrorshades",
    title: "Mirrorshades",
    imageSrc: "/images/death.gif",
    alt: "",
  }
]

const App = () => {

  const [activeId, setActiveId] = useState<string | null>(null);
  const key = activeId ? `./assets/text/${activeId}.md` : undefined;
  const openText = key ? texts[key] : undefined;

  return (
    <div>
      <header className="border-b-4 border-dotted bg-accent shadow-[inset_30px_-30px_20px_rgba(0,0,0,0.4),inset_-15px_15px_20px_rgba(140,98,96,0.5)]">
        <div className="text-center p-5">
          <h1 className="">Malvina Janasik</h1>
          <h2 className="text-2xl">Inventory of Stories</h2>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-7 p-6 md:p-20 text-center">
        { items.map(item => <Card key={item.id} id={item.id} title={item.title} imageSrc={item.imageSrc} colSpan={item.colSpan} alt={item.alt} padding={item.padding} aspect={item.aspect} onClick={() => setActiveId(item.id)} />) }
      </div>
      
      {openText && <Book text={openText} onClose={() => setActiveId(null)} />}

    </div>
  )
}

export default App