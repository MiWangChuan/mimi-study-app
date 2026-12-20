import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import { ENGLISH_DRILLS, normalizeEnglish } from '../data/englishDrills';

interface Props {
  onSolved: (correct: boolean) => void;
}

const CATS = [
  { id: 'all', label: '全部 14 题' },
  { id: 'verb_base', label: '动词还原快反' },
  { id: 'prep_at', label: '时间介词与不可数' },
  { id: 'phrase', label: '典范与单元语块' },
] as const;

export const EnglishDrillView: React.FC<Props> = ({ onSolved }) => {
  const [cat, setCat] = useState<'all' | 'verb_base' | 'prep_at' | 'phrase'>('all');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const list = useMemo(() => {
    if (cat === 'all') return ENGLISH_DRILLS;
    if (cat === 'prep_at') {
      return ENGLISH_DRILLS.filter((d) => d.category === 'prep_at' || d.category === 'uncountable');
    }
    return ENGLISH_DRILLS.filter((d) => d.category === cat);
  }, [cat]);

  const handleCheck = (id: string, accepted: string[]) => {
    if (checked[id]) return;
    const ok = accepted.some((a) => normalizeEnglish(a) === normalizeEnglish(inputs[id] || ''));
    setChecked((prev) => ({ ...prev, [id]: true }));
    onSolved(ok);
  };

  const resetAll = () => {
    setInputs({});
    setChecked({});
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1C1B18]">英语输出精度快反训练</h1>
          <p className="text-xs text-[#57534E]">
            全部改编自期中/单元统练与典范 7-4 真实失分原句，练成“见到助动词/情态动词立刻还原”的肌肉记忆
          </p>
        </div>
        <button
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF9F6]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 清空重练
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              cat === c.id
                ? 'bg-[#0F766E] text-white'
                : 'border border-[#E5E2DC] bg-white text-[#57534E] hover:bg-[#FAF9F6]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        {list.map((d, idx) => {
          const isChecked = !!checked[d.id];
          const isOk =
            isChecked && d.acceptedAnswers.some((a) => normalizeEnglish(a) === normalizeEnglish(inputs[d.id] || ''));
          return (
            <div key={d.id} className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                    #{idx + 1} · {d.categoryLabel}
                  </span>
                  <span className="text-[11px] text-[#78716C]">{d.ruleTag}</span>
                </div>
                {isChecked &&
                  (isOk ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2E7D5B]">
                      <CheckCircle2 className="h-4 w-4" /> 完全正确
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D93829]">
                      <XCircle className="h-4 w-4" /> 再核对一下
                    </span>
                  ))}
              </div>

              <p className="mt-3 text-sm font-semibold text-[#1C1B18]">{d.prompt}</p>
              {d.brokenSentence && (
                <div className="mt-2 rounded-xl border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 font-mono text-sm text-[#991B1B]">
                  原错句：{d.brokenSentence}
                </div>
              )}

              <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={inputs[d.id] || ''}
                  disabled={isChecked}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [d.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheck(d.id, d.acceptedAnswers)}
                  placeholder={d.mode === 'fill' ? '输入短语...' : '输入改正后的完整英文句子...'}
                  className="flex-1 rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-3.5 py-2.5 text-sm outline-none focus:border-[#0F766E] focus:bg-white"
                />
                <button
                  onClick={() => handleCheck(d.id, d.acceptedAnswers)}
                  disabled={isChecked || !(inputs[d.id] || '').trim()}
                  className="rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-40"
                >
                  判题
                </button>
              </div>

              {isChecked && (
                <div className="mt-3.5 space-y-2 border-t border-[#EFECE6] pt-3 text-xs">
                  <div className="font-semibold text-[#1C1B18]">
                    参考答案：<span className="font-mono text-[#2E7D5B]">{d.answer}</span>
                  </div>
                  <div className="flex items-start gap-1.5 rounded-lg bg-[#FAF9F6] p-2.5 text-[#44403C]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                    <span>{d.explanation}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
