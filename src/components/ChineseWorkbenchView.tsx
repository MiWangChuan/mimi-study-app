import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Eye, Save, PenTool, FileText } from 'lucide-react';
import { CHINESE_SUMMARY_DRILLS, ESSAY_PROMPTS } from '../data/chineseDrills';
import { loadOutlines, saveOutline } from '../lib/storage';

interface Props {
  onCompleted: () => void;
}

export const ChineseWorkbenchView: React.FC<Props> = ({ onCompleted }) => {
  const [subTab, setSubTab] = useState<'summary' | 'essay'>('summary');

  // Summary drill state
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [showOld, setShowOld] = useState<Record<string, boolean>>({});

  // Essay outline state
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
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1C1B18]">语文提分工作台（第一优先级）</h1>
          <p className="text-xs text-[#57534E]">
            专攻期中丢分最多的两块：现代文/文言概括三要素（-11 分）与作文题眼重构（32.5 → 35+）
          </p>
        </div>
        <div className="flex rounded-xl border border-[#E5E2DC] bg-white p-1">
          <button
            onClick={() => setSubTab('summary')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              subTab === 'summary' ? 'bg-[#B42318] text-white' : 'text-[#57534E]'
            }`}
          >
            <FileText className="h-3.5 w-3.5" /> 概括三要素改写
          </button>
          <button
            onClick={() => setSubTab('essay')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              subTab === 'essay' ? 'bg-[#B42318] text-white' : 'text-[#57534E]'
            }`}
          >
            <PenTool className="h-3.5 w-3.5" /> 作文 3 分钟破题卡
          </button>
        </div>
      </div>

      {subTab === 'summary' ? (
        <div className="space-y-4">
          {CHINESE_SUMMARY_DRILLS.map((drill, idx) => {
            const val = answers[drill.id] || '';
            const isChecked = !!checked[drill.id];
            const evalResults = drill.requiredElements.map((el) => ({
              ...el,
              hit: el.keywords.some((kw) => val.includes(kw)),
            }));
            const hitCount = evalResults.filter((r) => r.hit).length;

            return (
              <div key={drill.id} className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#FEF3F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#B42318]">
                    真题改写 #{idx + 1} · {drill.source}
                  </span>
                  {drill.mimiOldAnswer && (
                    <button
                      onClick={() => setShowOld((prev) => ({ ...prev, [drill.id]: !prev[drill.id] }))}
                      className="inline-flex items-center gap-1 text-xs text-[#78716C] hover:text-[#1C1B18]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {showOld[drill.id] ? '隐藏旧答案' : '对比当时写的旧答案'}
                    </button>
                  )}
                </div>

                <div className="mt-3 rounded-xl bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-[#44403C]">
                  <strong>原文语境：</strong>
                  {drill.context}
                </div>

                {showOld[drill.id] && drill.mimiOldAnswer && (
                  <div className="mt-2 rounded-xl border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2 text-xs text-[#991B1B]">
                    <strong>期中原答：</strong>「{drill.mimiOldAnswer}」
                  </div>
                )}

                <p className="mt-3.5 text-sm font-bold text-[#1C1B18]">{drill.question}</p>

                <textarea
                  rows={2}
                  value={val}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [drill.id]: e.target.value }))}
                  placeholder="在这里写下你的答案，写完点下方「三要素自动检测」..."
                  className="mt-2.5 w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] p-3 text-sm outline-none focus:border-[#B42318] focus:bg-white"
                />

                <div className="mt-3 flex items-center justify-between">
                  <button
                    onClick={() => handleCheckSummary(drill.id)}
                    disabled={!val.trim()}
                    className="rounded-xl bg-[#B42318] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    三要素自动检测
                  </button>
                  {isChecked && (
                    <span className="text-xs font-bold text-[#1C1B18]">
                      命中要素：{hitCount} / {evalResults.length}
                    </span>
                  )}
                </div>

                {isChecked && (
                  <div className="mt-4 space-y-3 border-t border-[#EFECE6] pt-4 text-xs">
                    <div className="flex flex-wrap gap-2">
                      {evalResults.map((r) => (
                        <span
                          key={r.label}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold ${
                            r.hit
                              ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]'
                              : 'border-[#FECDCA] bg-[#FEF3F2] text-[#B42318]'
                          }`}
                        >
                          {r.hit ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                          {r.label}：{r.hit ? '已包含' : `缺失（标答：${r.idealText}）`}
                        </span>
                      ))}
                    </div>

                    <div className="rounded-xl bg-[#F0FDF4] p-3 text-[#14532D]">
                      <strong>参考标答：</strong>
                      {drill.standardAnswer}
                    </div>
                    <p className="text-[#57534E]">
                      <strong>提分点拨：</strong>
                      {drill.tip}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Prompt Picker */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {ESSAY_PROMPTS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedEssay(p.id);
                  setShowSample(false);
                }}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  selectedEssay === p.id
                    ? 'bg-[#B42318] text-white'
                    : 'border border-[#E5E2DC] bg-white text-[#57534E] hover:bg-[#FAF9F6]'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="rounded-md bg-[#FEF3F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#B42318]">
                  {currentPrompt.material}
                </span>
                <h2 className="mt-2 text-lg font-bold text-[#1C1B18]">{currentPrompt.title}</h2>
              </div>
              <button
                onClick={() => setShowSample((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E5E2DC] px-3 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF9F6]"
              >
                <Eye className="h-3.5 w-3.5" /> {showSample ? '收起示范提纲' : '查看高分示范提纲'}
              </button>
            </div>
            <p className="mt-1 text-xs text-[#57534E]">{currentPrompt.focusQuestion}</p>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-[#1C1B18]">① 参照物（平时/以前是什么状态？）</label>
                <textarea
                  rows={3}
                  value={currentOutline.baseline}
                  onChange={(e) => updateField('baseline', e.target.value)}
                  placeholder="一句话写清楚原本的胆怯/忽略/习惯..."
                  className="mt-1.5 w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] p-3 text-xs leading-relaxed outline-none focus:border-[#B42318] focus:bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#1C1B18]">② 落差与转折（这次发生了什么不同？）</label>
                <textarea
                  rows={3}
                  value={currentOutline.contrast}
                  onChange={(e) => updateField('contrast', e.target.value)}
                  placeholder="写清触发事件、紧张犹豫到决定迈步的转折..."
                  className="mt-1.5 w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] p-3 text-xs leading-relaxed outline-none focus:border-[#B42318] focus:bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#1C1B18]">③ 细节特写（5 秒钟动作 / 感官镜头）</label>
                <textarea
                  rows={3}
                  value={currentOutline.detail}
                  onChange={(e) => updateField('detail', e.target.value)}
                  placeholder="把你最擅长的动作/心理细节放这里..."
                  className="mt-1.5 w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] p-3 text-xs leading-relaxed outline-none focus:border-[#B42318] focus:bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#1C1B18]">④ 点题升华（紧扣新题眼收束）</label>
                <textarea
                  rows={3}
                  value={currentOutline.insight}
                  onChange={(e) => updateField('insight', e.target.value)}
                  placeholder="扣回题目关键词（如“别样”“长大”“我可以”）..."
                  className="mt-1.5 w-full rounded-xl border border-[#D6D3CD] bg-[#FAF9F6] p-3 text-xs leading-relaxed outline-none focus:border-[#B42318] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={handleSaveOutline}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-4 py-2 text-xs font-semibold text-white hover:bg-[#292524]"
              >
                <Save className="h-3.5 w-3.5" /> 保存我的提纲
              </button>
              {savedToast && <span className="text-xs font-semibold text-[#2E7D5B]">已保存到本地！</span>}
            </div>

            {showSample && (
              <div className="mt-5 space-y-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 text-xs leading-relaxed text-[#14532D]">
                <div className="font-bold">一类卷重构示范（参考思路，不死背）：</div>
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
