import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { buildMathDrillSet, GEOMETRY_GUIDED_DRILLS } from '../data/mathEngine';
import { MathQuestion } from '../types';

interface Props {
  onSolved: (correct: boolean) => void;
}

function normMath(s: string): string {
  return s
    .trim()
    .replace(/\s+/g, '')
    .replace(/＋/g, '+')
    .replace(/－|—/g, '-')
    .replace(/′/g, "'")
    .toLowerCase();
}

export const MathDrillView: React.FC<Props> = ({ onSolved }) => {
  const [mode, setMode] = useState<'calc' | 'geometry'>('calc');
  const [drills, setDrills] = useState<MathQuestion[]>(() =>
    buildMathDrillSet().filter((q) => q.category !== 'geometry')
  );
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const [geoInputs, setGeoInputs] = useState<Record<string, string[]>>({
    'geo-1': ['', '', '', '', ''],
    'geo-2': ['', '', '', ''],
  });
  const [geoChecked, setGeoChecked] = useState<Record<string, boolean>>({});

  const regenerateCalc = () => {
    setDrills(buildMathDrillSet().filter((q) => q.category !== 'geometry'));
    setAnswers({});
    setSubmitted({});
  };

  const checkCalc = (q: MathQuestion) => {
    if (submitted[q.id]) return;
    const raw = normMath(answers[q.id] || '');
    const isOk = q.acceptedAnswers.some((a) => normMath(a) === raw);
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    onSolved(isOk);
  };

  const checkGeometry = (q: MathQuestion) => {
    if (!q.guidedBlanks) return;
    const vals = geoInputs[q.id] || [];
    const allOk = q.guidedBlanks.every((b, idx) =>
      b.accepted.some((a) => normMath(a) === normMath(vals[idx] || ''))
    );
    if (!geoChecked[q.id]) {
      onSolved(allOk);
    }
    setGeoChecked((prev) => ({ ...prev, [q.id]: true }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3.5">
          <img
            src="./mascots/buddy-math.webp?v=2"
            alt="数学伙伴"
            className="h-14 w-14 shrink-0 rounded-2xl bg-white object-cover p-0.5 shadow-xs"
          />
          <div>
            <p className="text-[13px] font-semibold text-[#0071E3]">动态同构变式</p>
            <h1 className="mt-0.5 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
              数学保底排雷
            </h1>
            <p className="mt-0.5 text-[13.5px] text-[#6E6E73]">
              提交前先用笔尖核对正负号和系数，保底分一分不丢。
            </p>
          </div>
        </div>

        <div className="inline-flex self-start rounded-full bg-black/[0.05] p-1">
          <button
            onClick={() => setMode('calc')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              mode === 'calc' ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
            }`}
          >
            保底计算（6 题）
          </button>
          <button
            onClick={() => setMode('geometry')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              mode === 'geometry' ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
            }`}
          >
            几何导角（2 题）
          </button>
        </div>
      </div>

      {mode === 'calc' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-[13px] text-[#6E6E73]">
              提交前用笔尖核对一次符号与系数
            </span>
            <button
              onClick={regenerateCalc}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[13px] font-medium text-[#0071E3] shadow-xs transition hover:bg-[#F9F9FB]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> 换一组新题
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {drills.map((q, idx) => {
              const isSub = !!submitted[q.id];
              const isOk =
                isSub && q.acceptedAnswers.some((a) => normMath(a) === normMath(answers[q.id] || ''));
              return (
                <div key={q.id} className="apple-card flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-[#86868B]">
                        0{idx + 1} · {q.categoryLabel}
                      </span>
                      {isSub &&
                        (isOk ? (
                          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#248A3D]">
                            <CheckCircle2 className="h-4 w-4" /> 正确
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#D70015]">
                            <XCircle className="h-4 w-4" /> 踩雷
                          </span>
                        ))}
                    </div>

                    <p className="mt-3 text-[17px] font-semibold leading-snug text-[#1D1D1F]">
                      {q.prompt}
                    </p>
                    {q.subPrompt && (
                      <p className="mt-1.5 text-[13px] text-[#86868B]">{q.subPrompt}</p>
                    )}

                    <div className="mt-5 flex gap-2.5">
                      <input
                        type="text"
                        value={answers[q.id] || ''}
                        disabled={isSub}
                        onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && checkCalc(q)}
                        placeholder="输入答案"
                        className="apple-input flex-1 rounded-full px-4 py-2.5 text-[14px] font-medium outline-none"
                      />
                      <button
                        onClick={() => checkCalc(q)}
                        disabled={isSub || !(answers[q.id] || '').trim()}
                        className="rounded-full bg-[#0071E3] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0077ED] disabled:opacity-35"
                      >
                        提交
                      </button>
                    </div>
                  </div>

                  {isSub && (
                    <div className="mt-5 space-y-2.5 border-t border-black/[0.05] pt-4 text-[13px]">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[#86868B]">标准答案</span>
                        <span className="font-mono text-[15px] font-bold text-[#248A3D]">
                          {q.answer}
                        </span>
                      </div>
                      <ul className="space-y-1 text-[#424245]">
                        {q.solutionSteps.map((st, sIdx) => (
                          <li key={sIdx}>{st}</li>
                        ))}
                      </ul>
                      <div className="rounded-2xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#6E6E73]">
                        <span className="font-semibold text-[#D70015]">错因提醒：</span>
                        {q.trapNote}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {GEOMETRY_GUIDED_DRILLS.map((q) => {
            const vals = geoInputs[q.id] || [];
            const checked = !!geoChecked[q.id];
            return (
              <div key={q.id} className="apple-card p-6 sm:p-8">
                <span className="text-[12px] font-semibold text-[#0071E3]">{q.categoryLabel}</span>
                <h2 className="mt-2 text-[18px] font-semibold leading-relaxed text-[#1D1D1F]">
                  {q.prompt}
                </h2>
                {q.subPrompt && (
                  <p className="mt-1 text-[13px] text-[#6E6E73]">{q.subPrompt}</p>
                )}

                <div className="mt-5 space-y-3.5 rounded-2xl bg-[#F5F5F7] p-5 text-[14px] leading-loose">
                  {q.guidedBlanks?.map((b, bIdx) => {
                    const userVal = vals[bIdx] || '';
                    const ok = checked && b.accepted.some((a) => normMath(a) === normMath(userVal));
                    return (
                      <div key={bIdx} className="flex flex-wrap items-center gap-2">
                        <span className="text-[#1D1D1F]">{b.before}</span>
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) => {
                            const next = [...vals];
                            next[bIdx] = e.target.value;
                            setGeoInputs((prev) => ({ ...prev, [q.id]: next }));
                          }}
                          placeholder="可用 a 替 α"
                          className={`w-32 rounded-xl border px-3 py-1 text-[13px] font-mono font-semibold outline-none transition ${
                            checked
                              ? ok
                                ? 'border-[#34C759] bg-[#34C759]/10 text-[#248A3D]'
                                : 'border-[#FF3B30] bg-[#FF3B30]/8 text-[#D70015]'
                              : 'border-black/[0.08] bg-white focus:border-[#0071E3]'
                          }`}
                        />
                        {checked && !ok && (
                          <span className="text-[12px] font-semibold text-[#248A3D]">
                            应为 {b.answer}
                          </span>
                        )}
                        {b.after && <span className="text-[#6E6E73]">{b.after}</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <button
                    onClick={() => checkGeometry(q)}
                    className="rounded-full bg-[#0071E3] px-6 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0077ED]"
                  >
                    核对推导步骤
                  </button>
                  <button
                    onClick={() => {
                      setGeoInputs((prev) => ({
                        ...prev,
                        [q.id]: (q.guidedBlanks || []).map(() => ''),
                      }));
                      setGeoChecked((prev) => ({ ...prev, [q.id]: false }));
                    }}
                    className="text-[13px] font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
                  >
                    清空重练
                  </button>
                </div>

                {checked && (
                  <div className="mt-4 rounded-2xl bg-[#F5F5F7] px-4 py-3 text-[13px] text-[#424245]">
                    <span className="font-semibold text-[#1D1D1F]">为什么要练这一步：</span>
                    {q.trapNote}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
