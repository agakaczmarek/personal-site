import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EDEBE9] max-w-[42rem] mx-auto px-6 sm:px-8 py-28 sm:py-32">
      <h1 className="text-2xl font-medium tracking-tight text-neutral-900">
        aga kaczmarek ☼
      </h1>
      <p className="mt-6 text-[15px] leading-relaxed text-neutral-500">
      ceo by accident, systems thinker by choice. building tonik, staying sane(ish). 


      </p>

      <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-1">
        <li>
          <a
            className="text-sm lowercase text-neutral-600 hover:text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-500 underline-offset-2 transition-colors duration-150"
            href="https://github.com/agakaczmarek"
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            className="text-sm lowercase text-neutral-600 hover:text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-500 underline-offset-2 transition-colors duration-150"
            href="https://x.com/agkaczmarek"
          >
            X
          </a>
        </li>
        <li>
          <a
            className="text-sm lowercase text-neutral-600 hover:text-neutral-900 underline decoration-neutral-300 hover:decoration-neutral-500 underline-offset-2 transition-colors duration-150"
            href="https://www.linkedin.com/in/aga-kaczmarek/"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </main>
  );
}
