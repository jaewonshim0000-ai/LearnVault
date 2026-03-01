import React, { useState } from 'react';
import { Search, Upload, ArrowUp, ArrowDown, FileText, Lock, Crown, BookOpen, Menu, Bell, User, Filter, Download } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('trending');
  
  const classes = [
    { id: 'apush', name: 'AP US History', count: 1240 },
    { id: 'apphysics1', name: 'AP Physics 1', count: 856 },
    { id: 'apcalcbc', name: 'AP Calculus BC', count: 1024 },
    { id: 'apbio', name: 'AP Biology', count: 932 },
    { id: 'apchem', name: 'AP Chemistry', count: 745 },
    { id: 'apgov', name: 'AP US Government', count: 612 },
  ];

  const notes = [
    { id: 1, title: 'Unit 3: Period 3 (1754-1800) Complete Review', author: 'historybuff99', class: 'AP US History', upvotes: 342, pages: 14, format: 'PDF', isLocked: false },
    { id: 2, title: 'Kinematics & Dynamics Formula Sheet + Examples', author: 'physics_nerd', class: 'AP Physics 1', upvotes: 289, pages: 5, format: 'PDF', isLocked: true },
    { id: 3, title: 'Taylor Series & Maclaurin Series Ultimate Guide', author: 'calc_god', class: 'AP Calculus BC', upvotes: 215, pages: 8, format: 'PDF', isLocked: true },
    { id: 4, title: 'Cellular Respiration & Photosynthesis Diagrams', author: 'bio_hacker', class: 'AP Biology', upvotes: 198, pages: 12, format: 'IMG', isLocked: true },
    { id: 5, title: 'Acids and Bases Titration Curves Summary', author: 'chem_wiz', class: 'AP Chemistry', upvotes: 156, pages: 6, format: 'PDF', isLocked: true },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-indigo-600" />
            <span className="text-xl font-bold text-slate-900 tracking-tight">StudyVault</span>
          </div>
          
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search for notes, classes, or topics..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-full focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full">
              <span className="text-sm font-medium text-amber-700">Credits: 0</span>
              <div className="h-4 w-px bg-amber-300 mx-1"></div>
              <span className="text-xs text-amber-600">2 uploads needed</span>
            </div>
            
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-full text-sm font-medium transition-colors">
              <Upload className="w-4 h-4" />
              Upload Notes
            </button>
            
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-full text-sm font-medium shadow-sm hover:shadow transition-all">
              <Crown className="w-4 h-4" />
              <span className="hidden sm:inline">Premium</span>
            </button>
            
            <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-200 cursor-pointer">
              JS
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl mx-auto w-full flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 border-r border-slate-200 bg-white hidden md:block py-6 px-4">
          <div className="mb-8">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">My Classes</h3>
            <div className="space-y-1">
              {classes.slice(0, 3).map(c => (
                <button key={c.id} className="w-full flex items-center justify-between px-2 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg group transition-colors">
                  <span className="font-medium group-hover:text-indigo-600">{c.name}</span>
                </button>
              ))}
              <button className="w-full text-left px-2 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition-colors">
                + Add Class
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Browse All</h3>
            <div className="space-y-1">
              {classes.map(c => (
                <button key={c.id} className="w-full flex items-center justify-between px-2 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg group transition-colors">
                  <span className="truncate">{c.name}</span>
                  <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{c.count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 py-6 px-4 sm:px-6 lg:px-8">
          {/* Credit Banner */}
          <div className="mb-8 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-2xl font-bold mb-2">Unlock the Vault</h2>
              <p className="text-indigo-100 mb-6">Upload 2 high-quality study guides or class notes to earn 1 download credit. Help the community and get help in return.</p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="px-6 py-2.5 bg-white text-indigo-600 font-semibold rounded-full hover:bg-indigo-50 transition-colors shadow-sm flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload a Note
                </button>
                <span className="text-sm text-indigo-200">or</span>
                <button className="px-6 py-2.5 bg-indigo-800/50 hover:bg-indigo-800/70 text-white font-semibold rounded-full transition-colors border border-indigo-400/30 flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-400" />
                  Get Premium (Unlimited)
                </button>
              </div>
            </div>
            {/* Decorative background elements */}
            <div className="absolute -right-10 -top-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute right-20 -bottom-20 w-48 h-48 bg-violet-400/20 rounded-full blur-2xl"></div>
          </div>

          {/* Feed Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl">
              {['trending', 'recent', 'top'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-lg capitalize transition-all ${
                    activeTab === tab 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Notes Feed */}
          <div className="space-y-4">
            {notes.map((note) => (
              <div key={note.id} className="bg-white border border-slate-200 rounded-2xl p-4 hover:shadow-md transition-shadow flex gap-4 group cursor-pointer">
                {/* Voting Column */}
                <div className="flex flex-col items-center justify-start gap-1 min-w-[40px]">
                  <button className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors">
                    <ArrowUp className="w-5 h-5" />
                  </button>
                  <span className="text-sm font-bold text-slate-700">{note.upvotes}</span>
                  <button className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors">
                    <ArrowDown className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className="text-lg font-semibold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {note.title}
                    </h3>
                    {note.isLocked ? (
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-emerald-50 text-emerald-600">
                        <Download className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                    <span className="font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{note.class}</span>
                    <span>•</span>
                    <span>By <span className="font-medium text-slate-700 hover:underline">{note.author}</span></span>
                    <span>•</span>
                    <span>{note.pages} pages</span>
                    <span>•</span>
                    <span className="uppercase">{note.format}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {note.isLocked ? (
                      <button className="text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 px-4 py-1.5 rounded-lg transition-colors flex items-center gap-2">
                        Unlock (1 Credit)
                      </button>
                    ) : (
                      <button className="text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-1.5 rounded-lg transition-colors flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
              Load More Notes
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
