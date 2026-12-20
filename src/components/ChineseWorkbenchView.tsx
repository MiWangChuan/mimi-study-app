import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Eye, Save } from 'lucide-react';
import { CHINESE_SUMMARY_DRILLS, ESSAY_PROMPTS } from '../data/chineseDrills';
import { loadOutlines, saveOutline } from '../lib/storage';

interface Props {
  onCompleted: () => void;
}

export const ChineseWorkbenchView: React.FC<Props> = ({ onCompleted }) => {
  const [subTab, setSubTab] = useState<'summary' | 'essay'>('summary');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showOld, setShowOld] = useState<Record<string, boolean>>({});

  const [selectedEssay, setSelectedEssay] = useState(ESSAY_PROMPTS[0].id);
  const [outlines, setOutlines] = useState(() => loadOutlines());
  const [showSample, setShowSample] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const currentPrompt = ESSAY_PROMPTS.find((p) => p.id === selectedEssay) || ESSAY_PROMPTS[0];
  const currentOutline = outlines[selectedEssay] || {
    promptId: selectedEssay,
    baseline: '',
    contrast: '',
    detail: '',
    insight: '',
    updatedAt: 0,
  };

  const handleCheckSummary = (id: string) => {
    if (!checked[id]) {
      onCompleted();
    }
    setChecked((prev) => ({ ...prev, [id]: true }));
  };

  const updateField = (field: 'baseline' | 'contrast' | 'detail' | 'insight', value: string) => {
    const next = { ...currentOutline, [field]: value, updatedAt: Date.now() };
    setOutlines((prev) => ({ ...prev, [selectedEssay]: next }));
  };

  const handleSaveOutline = () => {
    saveOutline(currentOutline);
    onCompleted();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3.5">
          <img
            src="./mascots/buddy-chinese.webp?v=3"
            alt="语文伙伴"
            className="h-14 w-14 shrink-0 rounded-2xl bg-white object-cover p-0.5 shadow-xs"
          />
          <div>
            <p className="text-[13px] font-semibold text-[#D70015]">第一提分优先级</p>
            <h1 className="mt-0.5 text-[28px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
              语文工作台
            </h1>
            <p className="mt-0.5 text-[13.5px] text-[#6E6E73]">
              主语 + 核心动词 + 结果，一个都别漏哦。
            </p>
          </div>
        </div>

        <div className="inline-flex self-start rounded-full bg-black/[0.05] p-1">
          <button
            onClick={() => setSubTab('summary')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              subTab === 'summary' ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
            }`}
          >
            概括改写
          </button>
          <button
            onClick={() => setSubTab('essay')}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
              subTab === 'essay' ? 'bg-white text-[#1D1D1F] shadow-xs' : 'text-[#6E6E73]'
            }`}
          >
            作文破题卡
          </button>
        </div>
      </div>

      {subTab === 'summary' ? (
        <div className="space-y-5">
          {CHINESE_SUMMARY_DRILLS.map((drill, idx) => {
            const val = answers[drill.id] || '';
            const isChecked = !!checked[drill.id];
            const evalResults = drill.requiredElements.map((el) => ({
              ...el,
              hit: el.keywords.some((kw) => val.includes(kw)),
            }));
            const hitCount = evalResults.filter((r) => r.hit).length;

            return (
              <div key={drill.id} className="apple-card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#86868B]">
                    真题 0{idx + 1} · {drill.source}
                  </span>
                  {drill.mimiOldAnswer && (
                    <button
                      onClick={() => setShowOld((prev) => ({ ...prev, [drill.id]: !prev[drill.id] }))}
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-[#0071E3] hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {showOld[drill.id] ? '收起旧答案' : '对比期中原答'}
                    </button>
                  )}
                </div>

                <div className="mt-3.5 rounded-2xl bg-[#F5F5F7] p-4 text-[14px] leading-[1.75] text-[#424245]">
                  {drill.context}
                </div>

                {showOld[drill.id] && drill.mimiOldAnswer && (
                  <div className="mt-2.5 rounded-2xl bg-[#FF3B30]/[0.06] px-4 py-2.5 text-[13px] text-[#B42318]">
                    期中原答：「{drill.mimiOldAnswer}」
                  </div>
                )}

                <p className="mt-4 text-[15px] font-semibold text-[#1D1D1F]">{drill.question}</p>

                <textarea
                  rows={2}
                  value={val}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [drill.id]: e.target.value }))}
                  placeholder="用自己的话写出精炼答案..."
                  className="apple-input mt-3 w-full rounded-2xl p-4 text-[14px] leading-relaxed outline-none"
                />

                <div className="mt-3.5 flex items-center justify-between">
                  <button
                    onClick={() => handleCheckSummary(drill.id)}
                    disabled={!val.trim()}
                    className="rounded-full bg-[#0071E3] px-5 py-2 text-[13px] font-medium text-white transition hover:bg-[#0077ED] disabled:opacity-35"
                  >
                    三要素自动检测
                  </button>
                  {isChecked && (
                    <span className="text-[13px] font-semibold tabular-nums text-[#1D1D1F]">
                      命中要素：{hitCount} / {evalResults.length}
                    </span>
                  )}
                </div>

                {isChecked && (
                  <div className="mt-5 space-y-3.5 border-t border-black/[0.05] pt-4 text-[13px]">
                    <div className="flex flex-wrap gap-2">
                      {evalResults.map((r) => (
                        <span
                          key={r.label}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium ${
                            r.hit
                              ? 'bg-[#34C759]/12 text-[#248A3D]'
                              : 'bg-[#FF3B30]/10 text-[#D70015]'
                          }`}
                        >
                          {r.hit ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <AlertCircle className="h-3.5 w-3.5" />
                          )}
                          {r.label}：{r.hit ? '已包含' : `缺失（${r.idealText}）`}
                        </span>
                      ))}
                    </div>

                    <div className="rounded-2xl bg-[#34C759]/[0.08] px-4 py-3 text-[#1B5E20]">
                      <span className="font-semibold">参考标答：</span>
                      {drill.standardAnswer}
                    </div>
                    <p className="leading-relaxed text-[#6E6E73]">{drill.tip}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {ESSAY_PROMPTS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedEssay(p.id);
                  setShowSample(false);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                  selectedEssay === p.id
                    ? 'bg-[#1D1D1F] text-white'
                    : 'bg-white text-[#6E6E73] shadow-xs hover:text-[#1D1D1F]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="apple-card p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-semibold text-[#0071E3]">{currentPrompt.material}</p>
                <h2 className="mt-1 text-[22px] font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  {currentPrompt.title}
                </h2>
              </div>
              <button
                onClick={() => setShowSample((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3.5 py-1.5 text-[12px] font-medium text-[#1D1D1F] transition hover:bg-[#EAEAEF]"
              >
                <Eye className="h-3.5 w-3.5" />
                {showSample ? '收起示范' : '查看高分示范提纲'}
              </button>
            </div>
            <p className="mt-1.5 text-[13px] text-[#6E6E73]">{currentPrompt.focusQuestion}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                { key: 'baseline' as const, title: '01 参照物', placeholder: '平时或以前是什么状态？' },
                { key: 'contrast' as const, title: '02 落差与转折', placeholder: '这次发生了什么不同的触发瞬间？' },
                { key: 'detail' as const, title: '03 细节特写', placeholder: '放进一个 5 秒钟的动作或心理特写...' },
                { key: 'insight' as const, title: '04 点题升华', placeholder: '紧扣新题眼收束全文...' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[13px] font-semibold text-[#1D1D1F]">{field.title}</label>
                  <textarea
                    rows={3}
                    value={currentOutline[field.key]}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="apple-input mt-2 w-full rounded-2xl p-3.5 text-[13px] leading-relaxed outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                onClick={handleSaveOutline}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-2.5 text-[13px] font-medium text-white transition hover:bg-[#0077ED]"
              >
                <Save className="h-3.5 w-3.5" /> 保存提纲
              </button>
              {savedToast && (
                <span className="text-[13px] font-medium text-[#248A3D]">已保存到本地</span>
              )}
            </div>

            {showSample && (
              <div className="mt-6 space-y-2.5 rounded-2xl bg-[#F5F5F7] p-5 text-[13px] leading-relaxed text-[#424245]">
                <div className="font-semibold text-[#1D1D1F]">一类卷重构思路示范</div>
                <p>{currentPrompt.sampleOutline.baseline}</p>
                <p>{currentPrompt.sampleOutline.contrast}</p>
                <p>{currentPrompt.sampleOutline.detail}</p>
                <p>{currentPrompt.sampleOutline.insight}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
