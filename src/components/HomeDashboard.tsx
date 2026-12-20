import React from 'react';
import {
  Layers,
  Calculator,
  Languages,
  BookOpen,
  Printer,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Target,
} from 'lucide-react';
import { DailyStats, TabId } from '../types';

interface Props {
  stats: DailyStats;
  dueCount: number;
  totalCards: number;
  onNavigate: (tab: TabId) => void;
}

const SUBJECT_SNAPSHOT = [
  { name: '语文', score: '81', tag: '头号提分', color: 'text-[#B42318] bg-[#FEF3F2] border-[#FECDCA]', note: '概括三要素 + 贴文作答 + 作文破题' },
  { name: '数学', score: '92', tag: '保底排雷', color: 'text-[#1D4ED8] bg-[#EFF6FF] border-[#BFDBFE]', note: '跨行系数/负号排雷 + 几何设元导角' },
  { name: '英语', score: '94.5', tag: '输出精度', color: 'text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]', note: '动词原形快反 + 典范短语 + 介词 at' },
  { name: '历史', score: '稳健', tag: '材料两步', color: 'text-[#92400E] bg-[#FFFBEB] border-[#FDE68A]', note: '圈问①② + 贴材提炼 + 易混朝代' },
  { name: '道法', score: '100', tag: '稳住优势', color: 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]', note: '材料用全 + 教材黑体采分词' },
  { name: '地理', score: '98', tag: '绝对优势', color: 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]', note: '考前 2 分钟查序号格式与算术' },
  { name: '生物', score: '98+', tag: '绝对优势', color: 'text-[#166534] bg-[#F0FDF4] border-[#BBF7D0]', note: '对比表填满 + 结构功能相适应' },
];

export const HomeDashboard: React.FC<Props> = ({ stats, dueCount, totalCards, onNavigate }) => {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3F2] px-3 py-1 text-xs font-medium text-[#B42318]">
              <Sparkles className="h-3.5 w-3.5" />
              初一上精准巩固 · 每天 5–10 分钟，只打真实失分点
            </div>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#1C1B18]">
              蜜蜜的提分工作台
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              不刷题海、不加负担。用最短时间把“会做但丢分”的保底分稳稳拿回来。
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:min-w-[270px]">
            <div className="rounded-xl border border-[#EBE8E2] bg-[#FAF9F6] p-3 text-center">
              <div className="text-xl font-bold text-[#1C1B18]">{stats.flashcardsReviewed}</div>
              <div className="mt-0.5 text-[11px] text-[#78716C]">今日闪卡</div>
            </div>
            <div className="rounded-xl border border-[#EBE8E2] bg-[#FAF9F6] p-3 text-center">
              <div className="text-xl font-bold text-[#1C1B18]">
                {stats.mathSolved + stats.englishSolved}
              </div>
              <div className="mt-0.5 text-[11px] text-[#78716C]">今日微练</div>
            </div>
            <div className="rounded-xl border border-[#EBE8E2] bg-[#FAF9F6] p-3 text-center">
              <div className="text-xl font-bold text-[#2E7D5B]">{stats.chineseCompleted}</div>
              <div className="mt-0.5 text-[11px] text-[#78716C]">语文改写</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <button
          onClick={() => onNavigate('flashcards')}
          className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 text-left transition hover:border-[#D93829]/50 hover:shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3F2] text-[#D93829]">
                <Layers className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#FEF3F2] px-2.5 py-0.5 text-xs font-semibold text-[#B42318]">
                待复习 {dueCount}/{totalCards}
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#1C1B18]">5 分钟易混闪卡</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              典范 7-4 漏词、易吞字母拼写、《狼》《诫子书》文言实词、汉文帝 vs 孝文帝。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#D93829] group-hover:translate-x-0.5 transition">
            开始刷卡 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('math')}
          className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 text-left transition hover:border-[#2B5C8F]/50 hover:shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2B5C8F]">
                <Calculator className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-medium text-[#1D4ED8]">
                动态出题
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#1C1B18]">数学保底排雷 & 几何导角</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              专打跨行抄漏系数、移项丢负号、度分秒 60 进位、分数方程与设元导角规范。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2B5C8F] group-hover:translate-x-0.5 transition">
            进入排雷 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('english')}
          className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 text-left transition hover:border-[#0F766E]/50 hover:shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                <Languages className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-xs font-medium text-[#0F766E]">
                14 道真题变式
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#1C1B18]">英语输出精度快反</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              专练 Does/can/might + 动词原形、时间介词 at、不可数名词与典范短语。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] group-hover:translate-x-0.5 transition">
            开始快反 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('chinese')}
          className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 text-left transition hover:border-[#B42318]/50 hover:shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3F2] text-[#B42318]">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#FEF3F2] px-2.5 py-0.5 text-xs font-semibold text-[#B42318]">
                第一优先级
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#1C1B18]">语文概括改写 & 作文破题</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              《偷读记》三要素自动检测 + 《上前去》素材 3 分钟“一材多用”提纲重构。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#B42318] group-hover:translate-x-0.5 transition">
            打开工作台 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          onClick={() => onNavigate('bookmarks')}
          className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 text-left transition hover:border-[#44403C]/50 hover:shadow-sm sm:col-span-2 lg:col-span-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F4] text-[#292524]">
                <Printer className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-[#F5F5F4] px-2.5 py-0.5 text-xs font-medium text-[#44403C]">
                支持 A4 一键打印
              </span>
            </div>
            <h2 className="mt-3.5 text-base font-bold text-[#1C1B18]">考场防呆检查书签 & 考前自检</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
              把数学 3 步排雷、英语 5 项快检、历史/道法编号法、地生 2 分钟防漏卡印成桌角书签，考前勾选热身。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#292524] group-hover:translate-x-0.5 transition">
            查看与打印书签 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>

      {/* 7-Subject Overview */}
      <section className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-[#D93829]" />
          <h2 className="text-sm font-bold text-[#1C1B18]">七科期中画像与主攻方向</h2>
        </div>
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_SNAPSHOT.map((item) => (
            <div
              key={item.name}
              className="flex items-start justify-between gap-3 rounded-xl border border-[#EFECE6] bg-[#FAF9F6] p-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#1C1B18]">{item.name}</span>
                  <span className={`rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${item.color}`}>
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#57534E]">{item.note}</p>
              </div>
              <span className="shrink-0 text-sm font-bold tabular-nums text-[#1C1B18]">{item.score}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-[#78716C]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D5B]" />
          <span>所有进度自动保存在当前设备本地，随时在手机、iPad 或电脑上碎片化练习。</span>
        </div>
      </section>
    </div>
  );
};
