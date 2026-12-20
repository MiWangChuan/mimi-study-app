import React, { useState } from 'react';
import { Printer, CheckSquare, Square, RotateCcw } from 'lucide-react';
import { loadChecklist, saveChecklist } from '../lib/storage';

interface BookmarkCard {
  id: string;
  subject: string;
  title: string;
  accent: string;
  items: { id: string; text: string }[];
}

const BOOKMARK_CARDS: BookmarkCard[] = [
  {
    id: 'bm-math',
    subject: '数学',
    title: '交卷前 20 分钟 · 定点排雷 3 步法',
    accent: 'border-t-4 border-t-[#2B5C8F]',
    items: [
      { id: 'm1', text: '① 符号专查：移项、去括号、-a - b 遮住原答案重算一次正负号' },
      { id: 'm2', text: '② 系数点对点：合并同类项/代入求值用笔尖指着上一行核对（防 -12→-1、2b³ 漏乘 2、(5/3)x 漏乘 3）' },
      { id: 'm3', text: '③ 收尾专查：度分秒满 60 进 1、结果是否需还原基准值、解方程不写“原式=”，通扫防漏题' },
      { id: 'm4', text: '④ 几何规范：禁止写大白话，用“设基础角 α → 表示相关角 → 和差消 α”符号链条' },
    ],
  },
  {
    id: 'bm-eng',
    subject: '英语',
    title: '交卷前 2 分钟 · 输出五项快检',
    accent: 'border-t-4 border-t-[#0F766E]',
    items: [
      { id: 'e1', text: '① 要点打钩：对照作文提示逐项打钩（时间/地点/活动/好处/联系方式）零遗漏' },
      { id: 'e2', text: '② 动词照妖镜：见到 do/does/did/can/will/might 后面必须动词原形；查全文时态一致' },
      { id: 'e3', text: '③ 介词与代词：具体时刻必配 at（不写 around at）；查主格/宾格/人称转换' },
      { id: 'e4', text: '④ 不可数名词：homework / housework / news / fun / advice 绝不加 -s' },
      { id: 'e5', text: '⑤ 拼写与断句：扫 flowers/quarter/lunch/guitar 等易吞字母词，断开逗号拼接句' },
    ],
  },
  {
    id: 'bm-cn',
    subject: '语文',
    title: '阅读概括 & 作文考场防失血',
    accent: 'border-t-4 border-t-[#B42318]',
    items: [
      { id: 'c1', text: '① 概括三要素：主语统一 + 原文最具辨识度的核心动词 + 因果/结果' },
      { id: 'c2', text: '② 主观题贴原文：按分值拆点（3–4 分至少 2 层），答案里必须出现原文具体事件或原词' },
      { id: 'c3', text: '③ 古诗看清哪一联：不把尾联思乡套到颔联，先分清是“修辞”还是“环境描写”' },
      { id: 'c4', text: '④ 作文先列 3 分钟提纲：绝不硬套旧文，紧扣新题眼写出“参照物 + 落差 + 细节瞬间”' },
    ],
  },
  {
    id: 'bm-small',
    subject: '史地政生',
    title: '小四门 · 零细节失分卡',
    accent: 'border-t-4 border-t-[#2E7D5B]',
    items: [
      { id: 's1', text: '① 历史材料题：题干标①②防漏问；划出材料原文先提炼，防背书跑题；区分汉文帝 vs 北魏孝文帝' },
      { id: 's2', text: '② 道法主观题：多图/多材料编 A/B/C 确保全用上；评析题先肯定再提建议；嵌教材黑体词' },
      { id: 's3', text: '③ 地理防 2 分漏：交卷前专查填序号①②还是字母 A/B，所有相对高度/温差算术重算一遍' },
      { id: 's4', text: '④ 生物模型与类群：选材紧扣“结构与功能相适应”（细胞壁→硬质盒），对比表填完整' },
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

  const reset = () => {
    setCheckedMap({});
    saveChecklist({});
  };

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[#1C1B18]">考场防呆检查书签</h1>
          <p className="text-xs text-[#57534E]">
            手机上可当考前自检清单逐条打钩；电脑端点击「打印 A4 书签」可直接剪下压在书桌角
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E2DC] bg-white px-3.5 py-2 text-xs font-medium text-[#57534E] hover:bg-[#FAF9F6]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重置勾选
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1B18] px-4 py-2 text-xs font-semibold text-white hover:bg-[#292524]"
          >
            <Printer className="h-3.5 w-3.5" /> 打印 A4 书签
          </button>
        </div>
      </div>

      {/* Print Header */}
      <div className="hidden print-only mb-4 border-b border-black pb-2">
        <h1 className="text-lg font-bold">蜜蜜专属 · 初一上考场防呆检查书签（沿边框剪下压书桌角）</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {BOOKMARK_CARDS.map((card) => (
          <div
            key={card.id}
            className={`print-card rounded-2xl border border-[#E5E2DC] bg-white p-5 ${card.accent}`}
          >
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#F5F5F4] px-2.5 py-0.5 text-[11px] font-bold text-[#1C1B18]">
                {card.subject}
              </span>
              <span className="no-print text-[11px] text-[#78716C]">
                {card.items.filter((i) => checkedMap[i.id]).length} / {card.items.length} 已确认
              </span>
            </div>
            <h2 className="mt-2.5 text-base font-bold text-[#1C1B18]">{card.title}</h2>
            <ul className="mt-3.5 space-y-2.5">
              {card.items.map((item) => {
                const isDone = !!checkedMap[item.id];
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      className={`flex w-full items-start gap-2.5 rounded-xl p-2 text-left text-xs leading-relaxed transition ${
                        isDone ? 'bg-[#F0FDF4] text-[#166534]' : 'hover:bg-[#FAF9F6] text-[#292524]'
                      }`}
                    >
                      {isDone ? (
                        <CheckSquare className="no-print mt-0.5 h-4 w-4 shrink-0 text-[#2E7D5B]" />
                      ) : (
                        <Square className="no-print mt-0.5 h-4 w-4 shrink-0 text-[#A8A29E]" />
                      )}
                      <span>{item.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
