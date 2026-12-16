import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#080A0D] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <a
            href="#home"
            className="inline-flex items-baseline font-display text-lg font-extrabold text-[#F8FAFC]"
          >
            <span>{portfolioData.brand.name}</span>
            <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#EB3B4E]" aria-hidden="true" />
          </a>
          {/* <p className="text-xs text-[#94A3B8] sm:text-sm">
            &copy; {CURRENT_YEAR} {portfolioData.footer.copyrightName}. {portfolioData.footer.note}
          </p> */}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-[#141820] px-4 py-2 text-xs font-semibold text-[#F8FAFC] shadow-red-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EB3B4E]/50 hover:bg-[#1B202B] sm:text-sm"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#EB3B4E]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
