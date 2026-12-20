import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { ENGLISH_DRILLS, normalizeEnglish } from '../data/englishDrills';

interface Props {
  onSolved: (correct: boolean) => void;
}

const CATS = [
  { id: 'all', label: '全部 14 题' },
  { id: 'verb_base', label: '动词还原' },
  { id: 'prep_at', label: '介词与不可数' },
  { id: 'phrase', label: '典范与短语' },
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

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[#007E94]">输出精度训练</p>
          <h1 className="mt-0.5 text-[30px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            英语快反纠错
          </h1>
          <p className="mt-1 text-[14px] text-[#6E6E73]">
            改编自期中、统练与典范 7-4 真实失分原句，练成动词还原的条件反射。
          </p>
        </div>
        <button
          onClick={() => {
            setInputs({});
            setChecked({});
          }}
          className="inline-flex self-start items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#6E6E73] shadow-xs transition hover:text-[#1D1D1F]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 清空重练
        </button>
      </div>

      {/* Category Pills */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {CATS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              cat === c.id
                ? 'bg-[#1D1D1F] text-white'
                : 'bg-white text-[#6E6E73] shadow-xs hover:text-[#1D1D1F]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {list.map((d, idx) => {
          const isChecked = !!checked[d.id];
          const isOk =
            isChecked &&
            d.acceptedAnswers.some((a) => normalizeEnglish(a) === normalizeEnglish(inputs[d.id] || ''));

          return (
            <div key={d.id} className="apple-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-semibold text-[#86868B]">
                  {String(idx + 1).padStart(2, '0')} · {d.ruleTag}
                </span>
                {isChecked &&
                  (isOk ? (
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#248A3D]">
                      <CheckCircle2 className="h-4 w-4" /> 完全正确
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#D70015]">
                      <XCircle className="h-4 w-4" /> 请对照下方解析
                    </span>
                  ))}
              </div>

              <p className="mt-2.5 text-[15px] font-semibold text-[#1D1D1F]">{d.prompt}</p>

              {d.brokenSentence && (
                <div className="mt-3 rounded-2xl bg-[#FF3B30]/[0.06] px-4 py-3 font-mono text-[14px] text-[#B42318]">
                  {d.brokenSentence}
                </div>
              )}

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={inputs[d.id] || ''}
                  disabled={isChecked}
                  onChange={(e) => setInputs((prev) => ({ ...prev, [d.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheck(d.id, d.acceptedAnswers)}
                  placeholder={d.mode === 'fill' ? '输入短语...' : '输入改正后的完整英文句子...'}
                  className="apple-input flex-1 rounded-full px-4 py-2.5 text-[14px] outline-none"
                />
                <button
                  onClick={() => handleCheck(d.id, d.acceptedAnswers)}
                  disabled={isChecked || !(inputs[d.id] || '').trim()}
                  className="rounded-full bg-[#0071E3] px-6 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0077ED] disabled:opacity-35"
                >
                  核对
                </button>
              </div>

              {isChecked && (
                <div className="mt-4 space-y-2 border-t border-black/[0.05] pt-4 text-[13px]">
                  <div>
                    <span className="text-[#86868B]">参考答案：</span>
                    <span className="font-mono font-semibold text-[#248A3D]">{d.answer}</span>
                  </div>
                  <p className="leading-relaxed text-[#6E6E73]">{d.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
