import Counter from "@/components/Counter";
import Book from "@/components/Book";
import SushiFooter from "@/components/SushiFooter";
import SliceTitle from "@/components/SliceTitle";

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap flex min-h-16 items-center justify-between gap-3">
          <a href="#main" className="logo">Umi Counter</a>
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-4">
            <a className="nav hidden sm:flex" href="#menu">Menu</a>
            <a className="nav hidden sm:flex" href="#visit">Visit</a>
            <a className="btn" href="#board">Your board</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <div className="wrap overflow-x-clip py-14 sm:py-20">
          <SliceTitle />
          <p className="mt-5 max-w-xl text-lg">Watch the belt, take what looks good and build your own board. Pick it up when it suits you.</p>
          <p className="mt-7 flex flex-wrap gap-3"><a className="btn" href="#belt">Start picking</a><a className="btn btn-line" href="#menu">Read the menu</a></p>
        </div>
        <Counter />
        <Book />
        </main>
      <SushiFooter />
    </>
  );
}
