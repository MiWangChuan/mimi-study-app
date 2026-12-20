import React, { useMemo, useState } from 'react';
import { Home, Layers, Calculator, Languages, BookOpen, BookmarkCheck } from 'lucide-react';
import { TabId } from './types';
import { FLASHCARDS } from './data/flashcards';
import { bumpStats, loadSRS, loadTodayStats } from './lib/storage';
import { HomeDashboard } from './components/HomeDashboard';
import { FlashcardsView } from './components/FlashcardsView';
import { MathDrillView } from './components/MathDrillView';
import { EnglishDrillView } from './components/EnglishDrillView';
import { ChineseWorkbenchView } from './components/ChineseWorkbenchView';
import { BookmarksPrintView } from './components/BookmarksPrintView';

const NAV_ITEMS: { id: TabId; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: '概览', shortLabel: '概览', icon: Home },
  { id: 'flashcards', label: '闪卡', shortLabel: '闪卡', icon: Layers },
  { id: 'math', label: '数学', shortLabel: '数学', icon: Calculator },
  { id: 'english', label: '英语', shortLabel: '英语', icon: Languages },
  { id: 'chinese', label: '语文', shortLabel: '语文', icon: BookOpen },
  { id: 'bookmarks', label: '书签', shortLabel: '书签', icon: BookmarkCheck },
];

export default function App() {
  const [tab, setTab] = useState<TabId>('home');
  const [srsMap, setSrsMap] = useState(() => loadSRS());
  const [stats, setStats] = useState(() => loadTodayStats());

  const dueCount = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => !srsMap[c.id] || srsMap[c.id].dueAt <= now).length;
  }, [srsMap]);

  return (
    <div className="min-h-screen bg-[#F5F5F7] pb-28 md:pb-16">
      {/* macOS / Apple.com style frosted glass header */}
      <header className="no-print apple-glass sticky top-0 z-30 border-b border-black/[0.06]">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-6">
          <button
            onClick={() => setTab('home')}
            className="flex items-center gap-2.5 text-left transition opacity-95 hover:opacity-100"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-[9px] bg-[#1D1D1F] text-[13px] font-semibold tracking-tight text-white shadow-xs">
              蜜
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              蜜蜜提分工作台
            </span>
          </button>

          {/* Centered Apple Segmented Pill Navigation (Desktop) */}
          <nav className="hidden items-center rounded-full bg-black/[0.05] p-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right subtle status pill */}
          <div className="hidden items-center gap-1.5 text-[12px] font-medium text-[#6E6E73] md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34C759]" />
            <span>初一上</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-5 py-8 sm:px-6 sm:py-10">
        {tab === 'home' && (
          <HomeDashboard
            stats={stats}
            dueCount={dueCount}
            totalCards={FLASHCARDS.length}
            onNavigate={setTab}
          />
        )}
        {tab === 'flashcards' && (
          <FlashcardsView
            srsMap={srsMap}
            onUpdateSRS={setSrsMap}
            onCardReviewed={() =>
              setStats(bumpStats((s) => ({ ...s, flashcardsReviewed: s.flashcardsReviewed + 1 })))
            }
          />
        )}
        {tab === 'math' && (
          <MathDrillView
            onSolved={(correct) =>
              setStats(
                bumpStats((s) => ({
                  ...s,
                  mathSolved: s.mathSolved + 1,
                  mathCorrect: s.mathCorrect + (correct ? 1 : 0),
                }))
              )
            }
          />
        )}
        {tab === 'english' && (
          <EnglishDrillView
            onSolved={(correct) =>
              setStats(
                bumpStats((s) => ({
                  ...s,
                  englishSolved: s.englishSolved + 1,
                  englishCorrect: s.englishCorrect + (correct ? 1 : 0),
                }))
              )
            }
          />
        )}
        {tab === 'chinese' && (
          <ChineseWorkbenchView
            onCompleted={() =>
              setStats(bumpStats((s) => ({ ...s, chineseCompleted: s.chineseCompleted + 1 })))
            }
          />
        )}
        {tab === 'bookmarks' && <BookmarksPrintView />}
      </main>

      {/* iOS 18 Floating Frosted Pill Dock (Mobile / iPad) */}
      <nav className="no-print fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md md:hidden">
        <div className="apple-dock-glass grid grid-cols-6 rounded-[24px] border border-black/[0.06] px-1.5 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-[18px] py-1.5 text-[10px] font-medium transition-all ${
                  active ? 'bg-[#0071E3]/10 text-[#0071E3]' : 'text-[#6E6E73]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
