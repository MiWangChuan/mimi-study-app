import React, { useMemo, useState } from 'react';
import { Home, Layers, Calculator, Languages, BookOpen, Printer } from 'lucide-react';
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
  { id: 'home', label: '今日总览', shortLabel: '总览', icon: Home },
  { id: 'flashcards', label: '5 分钟闪卡', shortLabel: '闪卡', icon: Layers },
  { id: 'math', label: '数学排雷', shortLabel: '数学', icon: Calculator },
  { id: 'english', label: '英语快反', shortLabel: '英语', icon: Languages },
  { id: 'chinese', label: '语文工作台', shortLabel: '语文', icon: BookOpen },
  { id: 'bookmarks', label: '防呆书签', shortLabel: '书签', icon: Printer },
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
    <div className="min-h-screen pb-20 md:pb-10">
      {/* Top Header (Desktop & Mobile) */}
      <header className="no-print sticky top-0 z-30 border-b border-[#E5E2DC] bg-[#F7F6F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button onClick={() => setTab('home')} className="flex items-center gap-2.5 text-left">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D93829] text-sm font-black text-white">
              蜜
            </span>
            <div>
              <div className="text-sm font-bold leading-tight text-[#1C1B18]">蜜蜜提分工作台</div>
              <div className="text-[10px] text-[#78716C]">初一上精准巩固 · 轻量化防呆</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#1C1B18] text-white'
                      : 'text-[#57534E] hover:bg-[#EAE7E1] hover:text-[#1C1B18]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-6">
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

      {/* Mobile / iPad Bottom Tab Bar */}
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E2DC] bg-white/95 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-6 py-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
                  active ? 'text-[#D93829]' : 'text-[#78716C]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
