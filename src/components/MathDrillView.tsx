import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, XCircle, AlertTriangle, Compass } from 'lucide-react';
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
  const [drills, setDrills] = useState<MathQuestion[]>(() => buildMathDrillSet().filter((q) => q.category !== 'geometry'));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  // Geometry guided blanks state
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
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1C1B18]">数学保底排雷 & 几何设元导角</h1>
          <p className="text-xs text-[#57534E]">
            专打期中/单元测超 60% 的低级丢分点，每次点击「换一组新题」自动生成新数字
          </p>
        </div>
        <div className="flex rounded-xl border border-[#E5E2DC] bg-white p-1">
          <button
            onClick={() => setMode('calc')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === 'calc' ? 'bg-[#2B5C8F] text-white' : 'text-[#57534E]'
            }`}
          >
            保底计算排雷（6 题）
          </button>
          <button
            onClick={() => setMode('geometry')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              mode === 'geometry' ? 'bg-[#2B5C8F] text-white' : 'text-[#57534E]'
            }`}
          >
            第六章几何规范（2 题）
          </button>
        </div>
      </div>

      {mode === 'calc' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-xs text-[#1E3A8A]">
            <span>
              <strong>排雷纪律：</strong>写完先用笔尖核对一次符号与系数，再点「提交判题」。
            </span>
            <button
              onClick={regenerateCalc}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2B5C8F] px-3 py-1.5 font-semibold text-white hover:bg-[#1E446B]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> 换一组新题
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {drills.map((q, idx) => {
              const isSub = !!submitted[q.id];
              const isOk = isSub && q.acceptedAnswers.some((a) => normMath(a) === normMath(answers[q.id] || ''));
              return (
                <div key={q.id} className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                      第 {idx + 1} 题 · {q.categoryLabel}
                    </span>
                    {isSub &&
                      (isOk ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2E7D5B]">
                          <CheckCircle2 className="h-4 w-4" /> 排雷成功
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D93829]">
                          <XCircle className="h-4 w-4" /> 踩雷了
                        </span>
                      ))}
                  </div>

                  <p className="mt-3 text-base font-bold text-[#1C1B18]">{q.prompt}</p>
                  {q.subPrompt && <p className="mt-1 text-xs text-[#78716C]">{q.subPrompt}</p>}

                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={answers[q.id] || ''}
                      disabled={isSub}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && checkCalc(q)}
                      placeholder="输入答案..."
                      className="flex-1 rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] px-3.5 py-2 text-sm font-medium outline-none focus:border-[#2B5C8F] focus:bg-white"
                    />
                    <button
                      onClick={() => checkCalc(q)}
                      disabled={isSub || !(answers[q.id] || '').trim()}
                      className="rounded-xl bg-[#1C1B18] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
                    >
                      提交
                    </button>
                  </div>

                  {isSub && (
                    <div className="mt-4 space-y-2.5 border-t border-[#EFECE6] pt-3.5 text-xs">
                      <div className="font-semibold text-[#1C1B18]">
                        标准答案：<span className="text-[#2E7D5B]">{q.answer}</span>
                      </div>
                      <ul className="space-y-1 text-[#57534E]">
                        {q.solutionSteps.map((st, sIdx) => (
                          <li key={sIdx}>• {st}</li>
                        ))}
                      </ul>
                      <div className="flex items-start gap-1.5 rounded-lg bg-[#FEF3F2] p-2.5 text-[#991B1B]">
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D93829]" />
                        <span>{q.trapNote}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {GEOMETRY_GUIDED_DRILLS.map((q) => {
            const vals = geoInputs[q.id] || [];
            const checked = !!geoChecked[q.id];
            return (
              <div key={q.id} className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#2B5C8F]">
                  <Compass className="h-4 w-4" />
                  {q.categoryLabel}
                </div>
                <h2 className="mt-2 text-base font-bold leading-relaxed text-[#1C1B18]">{q.prompt}</h2>
                {q.subPrompt && <p className="mt-1 text-xs text-[#78716C]">{q.subPrompt}</p>}

                <div className="mt-4 space-y-3 rounded-xl border border-[#EFECE6] bg-[#FAF9F6] p-4 text-sm leading-loose">
                  {q.guidedBlanks?.map((b, bIdx) => {
                    const userVal = vals[bIdx] || '';
                    const ok = checked && b.accepted.some((a) => normMath(a) === normMath(userVal));
                    return (
                      <div key={bIdx} className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[#292524]">{b.before}</span>
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) => {
                            const next = [...vals];
                            next[bIdx] = e.target.value;
                            setGeoInputs((prev) => ({ ...prev, [q.id]: next }));
                          }}
                          placeholder="可用 a 代替 α"
                          className={`w-32 rounded-lg border px-2.5 py-1 text-xs font-mono font-semibold outline-none ${
                            checked
                              ? ok
                                ? 'border-[#2E7D5B] bg-[#F0FDF4] text-[#166534]'
                                : 'border-[#D93829] bg-[#FEF3F2] text-[#B42318]'
                              : 'border-[#D6D3CD] bg-white focus:border-[#2B5C8F]'
                          }`}
                        />
                        {checked && !ok && (
                          <span className="text-xs font-semibold text-[#2E7D5B]">（应为 {b.answer}）</span>
                        )}
                        {b.after && <span className="text-[#57534E]">{b.after}</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => checkGeometry(q)}
                    className="rounded-xl bg-[#2B5C8F] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E446B]"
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
                    className="text-xs text-[#78716C] hover:text-[#1C1B18]"
                  >
                    清空重练
                  </button>
                </div>

                {checked && (
                  <div className="mt-4 rounded-xl bg-[#FEF3F2] p-3.5 text-xs text-[#991B1B]">
                    <strong>为什么练这道题：</strong>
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
