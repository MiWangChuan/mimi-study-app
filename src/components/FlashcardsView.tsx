import React, { useMemo, useState } from 'react';
import { RotateCcw, Eye, Check, Flame, AlertTriangle } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { FlashcardDeck, SRSState } from '../types';
import { rateCard, saveSRS } from '../lib/storage';

interface Props {
  srsMap: Record<string, SRSState>;
  onUpdateSRS: (next: Record<string, SRSState>) => void;
  onCardReviewed: () => void;
}

const DECKS: { id: FlashcardDeck; label: string }[] = [
  { id: 'all', label: '全部卡片' },
  { id: 'english_dianfan', label: '典范与短语' },
  { id: 'english_spelling', label: '英语拼写/介词' },
  { id: 'chinese_wenyan', label: '语文文言/字词' },
  { id: 'history_mix', label: '历史易混' },
  { id: 'politics_bio', label: '道法/地生' },
];

export const FlashcardsView: React.FC<Props> = ({ srsMap, onUpdateSRS, onCardReviewed }) => {
  const [deck, setDeck] = useState<FlashcardDeck>('all');
  const [onlyDue, setOnlyDue] = useState(false);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  const cards = useMemo(() => {
    const now = Date.now();
    return FLASHCARDS.filter((c) => {
      if (deck !== 'all' && c.deck !== deck) return false;
      if (onlyDue) {
        const st = srsMap[c.id];
        return !st || st.dueAt <= now;
      }
      return true;
    });
  }, [deck, onlyDue, srsMap]);

  const safeIndex = cards.length > 0 ? index % cards.length : 0;
  const current = cards[safeIndex];

  const handleRate = (rating: 'again' | 'good' | 'easy') => {
    if (!current) return;
    const nextState = rateCard(srsMap[current.id], rating);
    const updated = { ...srsMap, [current.id]: nextState };
    saveSRS(updated);
    onUpdateSRS(updated);
    onCardReviewed();
    setSessionDone((n) => n + 1);
    setFlipped(false);
    if (!onlyDue) {
      setIndex((i) => (i + 1) % Math.max(1, cards.length));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1C1B18]">5 分钟易混语块闪卡</h1>
          <p className="text-xs text-[#57534E]">
            按艾宾浩斯遗忘曲线调度 · 专记典范英语短语、易吞字母词、文言实词与易混朝代
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setOnlyDue((v) => !v);
              setIndex(0);
              setFlipped(false);
            }}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              onlyDue
                ? 'border-[#D93829] bg-[#FEF3F2] text-[#B42318]'
                : 'border-[#E5E2DC] bg-white text-[#57534E]'
            }`}
          >
            {onlyDue ? '仅看今日待复习' : '查看全部卡片'}
          </button>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-3 py-1.5 text-xs font-semibold text-[#166534]">
            <Flame className="h-3.5 w-3.5" /> 本轮已刷 {sessionDone} 张
          </span>
        </div>
      </div>

      {/* Deck Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {DECKS.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              setDeck(d.id);
              setIndex(0);
              setFlipped(false);
            }}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              deck === d.id
                ? 'bg-[#1C1B18] text-white'
                : 'border border-[#E5E2DC] bg-white text-[#57534E] hover:bg-[#FAF9F6]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Main Flashcard */}
      {!current ? (
        <div className="rounded-2xl border border-[#E5E2DC] bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0FDF4] text-[#2E7D5B]">
            <Check className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-bold text-[#1C1B18]">本组待复习卡片已全部清空</h2>
          <p className="mt-1 text-sm text-[#57534E]">很棒，可以切换到「查看全部卡片」巩固，或去练 5 分钟数学/英语微练。</p>
          <button
            onClick={() => setOnlyDue(false)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-4 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 显示全部卡片
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs text-[#78716C]">
            <span>
              {current.deckLabel} · 第 {safeIndex + 1} / {cards.length} 张
            </span>
            {srsMap[current.id]?.reps ? (
              <span className="text-[#2E7D5B]">
                已掌握 {srsMap[current.id].reps} 次（当前间隔 {srsMap[current.id].intervalDays} 天）
              </span>
            ) : (
              <span>新卡片</span>
            )}
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[290px] cursor-pointer rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8 shadow-xs transition hover:border-[#D6D3CD] flex flex-col justify-between"
          >
            <div>
              <span className="inline-block rounded-md bg-[#F5F5F4] px-2.5 py-1 text-[11px] font-semibold text-[#57534E]">
                {current.deckLabel}
              </span>
              <h2 className="mt-5 text-xl sm:text-2xl font-bold leading-snug text-[#1C1B18]">
                {current.front}
              </h2>
              {current.hint && !flipped && (
                <p className="mt-3 inline-block rounded-lg bg-[#FAF9F6] px-3 py-1.5 font-mono text-xs text-[#78716C]">
                  提示：{current.hint}
                </p>
              )}
            </div>

            {!flipped ? (
              <div className="mt-8 flex items-center justify-center border-t border-dashed border-[#E5E2DC] pt-4 text-xs font-medium text-[#78716C]">
                <Eye className="mr-1.5 h-4 w-4" /> 先在心里说出答案，再点击卡片翻面核对
              </div>
            ) : (
              <div className="mt-6 space-y-3 border-t border-[#E5E2DC] pt-5">
                <div className="rounded-xl bg-[#F0FDF4] p-4">
                  <div className="text-[11px] font-semibold text-[#166534]">标准答案 / 正确语块</div>
                  <div className="mt-1 text-lg font-bold text-[#14532D]">{current.back}</div>
                  <div className="mt-1.5 text-xs text-[#166534]/90">例句：{current.example}</div>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-[#FEF3F2] p-3.5 text-xs text-[#991B1B]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D93829]" />
                  <span>
                    <strong>避坑提醒：</strong>
                    {current.pitfall}
                  </span>
                </div>
              </div>
            )}
          </div>

          {flipped ? (
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => handleRate('again')}
                className="rounded-xl border border-[#FECDCA] bg-[#FEF3F2] py-3 text-center transition hover:bg-[#FEE4E2]"
              >
                <div className="text-sm font-bold text-[#B42318]">没记住</div>
                <div className="text-[11px] text-[#B42318]/80">10 分钟后再推</div>
              </button>
              <button
                onClick={() => handleRate('good')}
                className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] py-3 text-center transition hover:bg-[#DBEAFE]"
              >
                <div className="text-sm font-bold text-[#1D4ED8]">记住了</div>
                <div className="text-[11px] text-[#1D4ED8]/80">1–3 天后复习</div>
              </button>
              <button
                onClick={() => handleRate('easy')}
                className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] py-3 text-center transition hover:bg-[#DCFCE7]"
              >
                <div className="text-sm font-bold text-[#166534]">秒杀</div>
                <div className="text-[11px] text-[#166534]/80">拉长复习间隔</div>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setFlipped(true)}
              className="w-full rounded-xl bg-[#1C1B18] py-3.5 text-sm font-semibold text-white transition hover:bg-[#292524]"
            >
              翻面核对答案
            </button>
          )}
        </div>
      )}
    </div>
  );
};
