import Link from "next/link";
import { getNotionContent } from "./integration/notion";

export default async function Home() {
  const content = await getNotionContent();
  content.sort((a, b) => a.number - b.number);

  const linkButtonClasses = [
    "bg-linear-to-r from-[#EE4D2D] to-[#FF5722] basis-auto rounded-full",
    "font-bold text-white w-12 h-12 flex justify-center items-center",
    "hover:brightness-110 transition-all duration-100 shadow-md",
    "shadow-[#ee4d2d]/20 text-lg active:scale-80 active:from-[#d6391a] active:to-[#e64a19]"
  ]

  return (
    <div className="flex items-center justify-center w-full h-full">
      <main className="flex w-full flex-wrap gap-5 items-center justify-center p-0 my-4 mx-2">
        {
          content.map((item, index) => {
            return (
              <Link
                className={linkButtonClasses.join(" ")}
                key={index}
                href={item.link}
              >
                {item.number}
              </Link>
            )
          })
        }
      </main>
    </div>
  );
}
