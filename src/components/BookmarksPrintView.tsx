import React, { useState } from 'react';
import { Printer, Check, RotateCcw } from 'lucide-react';
import { loadChecklist, saveChecklist } from '../lib/storage';

interface BookmarkCard {
  id: string;
  subject: string;
  title: string;
  dot: string;
  items: { id: string; text: string }[];
}

const BOOKMARK_CARDS: BookmarkCard[] = [
  {
    id: 'bm-math',
    subject: '数学',
    title: '交卷前 20 分钟 · 定点排雷',
    dot: 'bg-[#0071E3]',
    items: [
      { id: 'm1', text: '符号专查：移项、去括号、-a - b 遮住原答案重算一次正负号' },
      { id: 'm2', text: '系数点对点：合并同类项与代入求值笔尖逐行核对（防 -12→-1、2b³ 漏乘 2、(5/3)x 漏乘 3）' },
      { id: 'm3', text: '收尾专查：度分秒满 60 进 1、结果是否需还原基准值、解方程不写“原式=”' },
      { id: 'm4', text: '几何规范：禁止写大白话，用“设基础角 α → 表示相关角 → 和差消 α”符号链条' },
    ],
  },
  {
    id: 'bm-eng',
    subject: '英语',
    title: '交卷前 2 分钟 · 输出五项快检',
    dot: 'bg-[#30B0C7]',
    items: [
      { id: 'e1', text: '要点打钩：对照作文提示逐项打钩（时间/地点/活动/好处/联系方式）零遗漏' },
      { id: 'e2', text: '动词照妖镜：见到 do/does/did/can/will/might 后面必须动词原形；查全文时态一致' },
      { id: 'e3', text: '介词与代词：具体时刻必配 at（不写 around at）；查主格/宾格/人称转换' },
      { id: 'e4', text: '不可数名词：homework / housework / news / fun / advice 绝不加 -s' },
      { id: 'e5', text: '拼写与断句：扫 flowers/quarter/lunch/guitar 等易吞字母词，断开逗号拼接句' },
    ],
  },
  {
    id: 'bm-cn',
    subject: '语文',
    title: '阅读概括 & 作文防失血',
    dot: 'bg-[#FF3B30]',
    items: [
      { id: 'c1', text: '概括三要素：主语统一 + 原文最具辨识度的核心动词 + 因果/结果' },
      { id: 'c2', text: '主观题贴原文：按分值拆点（3–4 分至少 2 层），答案里必须出现原文具体事件或原词' },
      { id: 'c3', text: '古诗看清哪一联：不把尾联思乡套到颔联，先分清“修辞”与“环境描写”' },
      { id: 'c4', text: '作文先列 3 分钟提纲：绝不硬套旧文，紧扣新题眼写出“参照物 + 落差 + 细节瞬间”' },
    ],
  },
  {
    id: 'bm-small',
    subject: '史地政生',
    title: '小四门 · 零细节失分卡',
    dot: 'bg-[#34C759]',
    items: [
      { id: 's1', text: '历史材料题：题干标①②防漏问；先提炼原文再结合所学；区分汉文帝 vs 北魏孝文帝' },
      { id: 's2', text: '道法主观题：多图/多材料编 A/B/C 确保全用上；评析题先肯定再提建议；嵌教材黑体词' },
      { id: 's3', text: '地理防 2 分漏：交卷前专查序号①② vs 字母 A/B，所有相对高度/温差算术重算一遍' },
      { id: 's4', text: '生物模型与类群：选材紧扣“结构与功能相适应”（细胞壁→硬质盒），对比表填完整' },
    ],
  },
];

export const BookmarksPrintView: React.FC = () => {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => loadChecklist());

  const toggle = (id: string) => {
    const next = { ...checkedMap, [id]: !checkedMap[id] };
    setCheckedMap(next);
    saveChecklist(next);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[#6E6E73]">考前热身与桌角打印</p>
          <h1 className="mt-0.5 text-[30px] font-bold tracking-[-0.025em] text-[#1D1D1F]">
            考场防呆书签
          </h1>
          <p className="mt-1 text-[14px] text-[#6E6E73]">
            像 Apple 提醒事项一样考前逐条勾选，也可一键打印 A4 书签剪下压在书桌角。
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setCheckedMap({});
              saveChecklist({});
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-[#6E6E73] shadow-xs transition hover:text-[#1D1D1F]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重置
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-2 text-[13px] font-medium text-white shadow-xs transition hover:bg-[#0077ED]"
          >
            <Printer className="h-3.5 w-3.5" /> 打印 A4 书签
          </button>
        </div>
      </div>

      {/* Print Header */}
      <div className="hidden print-only mb-4 border-b border-black pb-2">
        <h1 className="text-lg font-bold">蜜蜜专属 · 初一上考场防呆检查书签（沿边框剪下压书桌角）</h1>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {BOOKMARK_CARDS.map((card) => {
          const doneCount = card.items.filter((i) => checkedMap[i.id]).length;
          return (
            <div key={card.id} className="print-card apple-card p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${card.dot}`} />
                  <span className="text-[13px] font-semibold text-[#1D1D1F]">{card.subject}</span>
                </div>
                <span className="no-print text-[12px] tabular-nums text-[#86868B]">
                  {doneCount} / {card.items.length}
                </span>
              </div>

              <h2 className="mt-2 text-[18px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                {card.title}
              </h2>

              <ul className="mt-4 divide-y divide-black/[0.05]">
                {card.items.map((item) => {
                  const isDone = !!checkedMap[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="flex w-full items-start gap-3 py-3 text-left transition"
                      >
                        <span
                          className={`no-print mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                            isDone
                              ? 'border-[#0071E3] bg-[#0071E3] text-white'
                              : 'border-[#C7C7CC] bg-white'
                          }`}
                        >
                          {isDone && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-[13.5px] leading-relaxed transition ${
                            isDone ? 'text-[#86868B] line-through' : 'text-[#1D1D1F]'
                          }`}
                        >
                          {item.text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};
