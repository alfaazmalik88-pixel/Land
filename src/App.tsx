import { useMemo, useState } from 'react';
import { BookOpen, Calculator, Compass, MapPin } from 'lucide-react';
import { AreaConverter } from './components/AreaConverter';
import { BlogFilter, BlogSection } from './components/BlogSection';
import { KhatauniCalculator } from './components/KhatauniCalculator';
import { BlogCategory } from './data/blogs';
import { getStateProfile, INDIAN_STATES, StateCode } from './data/landUnits';

type ActiveTab = 'converter' | 'khatauni' | 'blogs';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('khatauni');
  const [selectedState, setSelectedState] = useState<StateCode>('UP');
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [blogFilter, setBlogFilter] = useState<BlogFilter>('all');

  const stateProfile = useMemo(() => getStateProfile(selectedState), [selectedState]);

  const handleOpenBlog = (postId: string) => {
    setSelectedBlogId(postId);
    setActiveTab('blogs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTool = (tool: BlogCategory) => {
    setActiveTab(tool);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBlogsTab = () => {
    setSelectedBlogId(null);
    setActiveTab('blogs');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F5] text-slate-900">
      {/* Compact Top Header */}
      <header className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('khatauni');
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Indian Land &amp; Plot Area Converter
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setActiveTab('converter')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'converter' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              Area Converter
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('khatauni')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'khatauni' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              Khatauni Calculator
            </button>
            <button
              type="button"
              onClick={handleSelectBlogsTab}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'blogs' ? 'text-slate-900 font-semibold' : ''
              }`}
            >
              Hinglish Blogs
            </button>
          </nav>

          <div className="shrink-0">
            <a
              href="#bhulekh-portals-heading"
              onClick={() => setActiveTab('khatauni')}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0 inline-flex items-center"
            >
              Bhulekh Portals
            </a>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main id="top" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Intro & Workspace Controls */}
        <div className="space-y-5">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {activeTab === 'khatauni'
                ? 'Khatauni Calculator (Hectare & Hissa)'
                : activeTab === 'blogs'
                ? 'Hinglish Land & Khatauni Blogs'
                : 'Indian Land & Plot Area Converter'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              {activeTab === 'khatauni'
                ? 'Convert 4-decimal Khatauni Hectare (Raqba) into Bigha, Biswa, Katha, Gaj, and Sq Ft and calculate Hissa / Batwara shares.'
                : activeTab === 'blogs'
                ? 'Area Converter ke 5 aur Khatauni Calculator ke 5 detailed Hinglish guides — Bigha, Gaj, Kanal, Hectare aur Bhulekh ki poori jankari.'
                : 'Fast, zero-login conversion across Bigha, Biswa, Katha, Guntha, Kanal, Marla, Gaj, Sq Ft, Acre, and Hectare.'}
            </p>
          </div>

          {/* Workspace Toolbar: Tab Switcher + State Selector */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 bg-white p-2.5 rounded-2xl border border-slate-200/80">
            {/* Segmented Tab Controls */}
            <div
              role="tablist"
              aria-label="Calculator modes"
              className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'converter'}
                onClick={() => setActiveTab('converter')}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeTab === 'converter'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                Area Converter
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'khatauni'}
                onClick={() => setActiveTab('khatauni')}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeTab === 'khatauni'
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                Khatauni Calculator (Hectare &amp; Hissa)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'blogs'}
                onClick={handleSelectBlogsTab}
                className={`min-h-[44px] px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${
                  activeTab === 'blogs'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                Hinglish Blogs (10)
              </button>
            </div>

            {/* State Selector */}
            {activeTab !== 'blogs' && (
              <div className="flex items-center gap-2.5 px-1.5">
                <label
                  htmlFor="indian-state-select"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  Indian State:
                </label>
                <select
                  id="indian-state-select"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value as StateCode)}
                  className="w-full lg:w-56 h-11 px-3 text-sm font-medium text-slate-900 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                >
                  {INDIAN_STATES.map((state) => (
                    <option key={state.code} value={state.code}>
                      {state.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Active Tab Content */}
        {activeTab === 'khatauni' ? (
          <KhatauniCalculator stateProfile={stateProfile} onOpenBlog={handleOpenBlog} />
        ) : activeTab === 'converter' ? (
          <AreaConverter stateProfile={stateProfile} onOpenBlog={handleOpenBlog} />
        ) : (
          <BlogSection
            selectedPostId={selectedBlogId}
            filter={blogFilter}
            onSelectPost={(postId) => {
              setSelectedBlogId(postId);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onChangeFilter={setBlogFilter}
            onOpenTool={handleOpenTool}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200/80 bg-white mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <span>Indian Land &amp; Plot Area Converter · Instant client-side calculation</span>
          <span>viralclipai.in/land-area-converter</span>
        </div>
      </footer>
    </div>
  );
}
