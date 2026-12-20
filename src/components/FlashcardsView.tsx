import React, { useMemo, useState } from 'react';
import { RotateCcw, Check } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { FlashcardDeck, SRSState } from '../types';
import { rateCard, saveSRS } from '../lib/storage';

interface Props {
  srsMap: Record<string, SRSState>;
  onUpdateSRS: (next: Record<string, SRSState>) => void;
  onCardReviewed: () => void;
}

const DECKS: { id: FlashcardDeck; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'english_dianfan', label: '典范短语' },
  { id: 'english_spelling', label: '拼写与介词' },
  { id: 'chinese_wenyan', label: '文言与字词' },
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
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3.5">
          <img
            src="./mascots/buddy-flashcard.webp?v=3"
            alt="闪卡伙伴"
            className="h-14 w-14 shrink-0 rounded-2xl bg-white object-cover p-0.5 shadow-xs"
          />
          <div>
            <p className="text-[13px] font-semibold text-[#FF9500]">间隔重复记忆</p>
            <h1 className="mt-0.5 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
              5 分钟闪卡
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="inline-flex rounded-full bg-black/[0.05] p-1">
            <button
              onClick={() => {
                setOnlyDue(false);
                setIndex(0);
                setFlipped(false);
              }}
              className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition ${
                !onlyDue ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => {
                setOnlyDue(true);
                setIndex(0);
                setFlipped(false);
              }}
              className={`rounded-full px-3.5 py-1 text-[12px] font-medium transition ${
                onlyDue ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
              }`}
            >
              仅待复习
            </button>
          </div>
          <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium tabular-nums text-[#6E6E73] shadow-xs">
            本轮 {sessionDone} 张
          </span>
        </div>
      </div>

      {/* Deck Pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {DECKS.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              setDeck(d.id);
              setIndex(0);
              setFlipped(false);
            }}
            className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              deck === d.id
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#6E6E73] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:text-[#1D1D1F]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Main 3D Card */}
      {!current ? (
        <div className="apple-card p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#34C759]/12 text-[#248A3D]">
            <Check className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-[20px] font-semibold text-[#1D1D1F]">本组待复习已全部清空</h2>
          <p className="mt-1.5 text-[14px] text-[#6E6E73]">
            记忆状态已同步保存，可以切回「全部」巩固，或进入数学/英语微练。
          </p>
          <button
            onClick={() => setOnlyDue(false)}
            className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0077ED]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 查看全部卡片
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Thin Apple progress bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px] text-[#86868B] tabular-nums">
              <span>
                {current.deckLabel} · {safeIndex + 1} / {cards.length}
              </span>
              <span>
                {srsMap[current.id]?.reps
                  ? `已掌握 ${srsMap[current.id].reps} 次 · 间隔 ${srsMap[current.id].intervalDays} 天`
                  : '新卡片'}
              </span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-black/[0.06]">
              <div
                className="h-full rounded-full bg-[#1D1D1F] transition-all duration-300"
                style={{ width: `${((safeIndex + 1) / cards.length) * 100}%` }}
              />
            </div>
          </div>

          {/* 3D Flip Container */}
          <div className="card-scene">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`card-flipper min-h-[340px] cursor-pointer ${flipped ? 'is-flipped' : ''}`}
            >
              {/* Front Face */}
              <div className="card-face apple-card absolute inset-0 flex flex-col justify-between p-7 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold tracking-wide text-[#86868B]">
                    {current.deckLabel}
                  </span>
                  <span className="text-[12px] text-[#86868B]">点击翻面</span>
                </div>

                <div className="my-auto py-6 text-center">
                  <h2 className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-[#1D1D1F] sm:text-[28px]">
                    {current.front}
                  </h2>
                  {current.hint && (
                    <p className="mt-4 inline-block rounded-full bg-[#F5F5F7] px-4 py-1.5 font-mono text-[13px] text-[#6E6E73]">
                      {current.hint}
                    </p>
                  )}
                </div>

                <div className="text-center text-[12px] text-[#86868B]">
                  先在心里说出完整表达，再轻点卡片核对
                </div>
              </div>

              {/* Back Face */}
              <div className="card-face card-face-back apple-card absolute inset-0 flex flex-col justify-between p-7 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-[#248A3D]">标准表达</span>
                  <span className="text-[12px] text-[#86868B]">再次点击翻回</span>
                </div>

                <div className="my-auto space-y-5 py-4">
                  <div className="text-center">
                    <div className="text-[24px] font-bold tracking-[-0.02em] text-[#1D1D1F] sm:text-[26px]">
                      {current.back}
                    </div>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E6E73]">
                      {current.example}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F5F5F7] px-4 py-3.5 text-[13px] leading-relaxed text-[#424245]">
                    <span className="font-semibold text-[#D70015]">避坑提醒：</span>
                    {current.pitfall}
                  </div>
                </div>

                <div className="text-center text-[11px] text-[#86868B]">
                  根据刚才的熟练度在下方选择下次复习时间
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          {flipped ? (
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleRate('again')}
                className="apple-card-interactive py-3.5 text-center"
              >
                <div className="text-[15px] font-semibold text-[#D70015]">没记住</div>
                <div className="mt-0.5 text-[11px] text-[#86868B]">10 分钟后</div>
              </button>
              <button
                onClick={() => handleRate('good')}
                className="apple-card-interactive py-3.5 text-center"
              >
                <div className="text-[15px] font-semibold text-[#0071E3]">记住了</div>
                <div className="mt-0.5 text-[11px] text-[#86868B]">1–3 天后</div>
              </button>
              <button
                onClick={() => handleRate('easy')}
                className="apple-card-interactive py-3.5 text-center"
              >
                <div className="text-[15px] font-semibold text-[#248A3D]">秒杀</div>
                <div className="mt-0.5 text-[11px] text-[#86868B]">拉长间隔</div>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setFlipped(true)}
              className="w-full rounded-full bg-[#0071E3] py-3.5 text-[15px] font-medium text-white shadow-xs transition hover:bg-[#0077ED]"
            >
              翻面核对答案
            </button>
          )}
        </div>
      )}
    </div>
  );
};
