import React from 'react';
import {
  Languages,
  BookmarkCheck,
  ChevronRight,
} from 'lucide-react';
import { DailyStats, TabId } from '../types';

interface Props {
  stats: DailyStats;
  dueCount: number;
  totalCards: number;
  onNavigate: (tab: TabId) => void;
}

const SUBJECTS = [
  { name: '语文', score: '81', pct: 81, focus: '概括三要素 · 贴文作答 · 作文破题', status: '首要提分', dot: 'bg-[#FF3B30]' },
  { name: '数学', score: '92', pct: 92, focus: '跨行系数与负号排雷 · 第六章几何导角', status: '保底排雷', dot: 'bg-[#0071E3]' },
  { name: '英语', score: '94.5', pct: 94.5, focus: '动词原形快反 · 介词 at · 典范短语', status: '输出精度', dot: 'bg-[#30B0C7]' },
  { name: '历史', score: '稳健', pct: 88, focus: '材料题圈问划材 · 易混朝代人物', status: '材料规范', dot: 'bg-[#FF9500]' },
  { name: '道法', score: '100', pct: 100, focus: '多材料用全 · 教材黑体采分词', status: '稳定优势', dot: 'bg-[#34C759]' },
  { name: '地理', score: '98', pct: 98, focus: '交卷前 2 分钟查符号格式与算术', status: '绝对优势', dot: 'bg-[#34C759]' },
  { name: '生物', score: '98+', pct: 98, focus: '类群对比表填满 · 结构功能匹配', status: '绝对优势', dot: 'bg-[#34C759]' },
];

export const HomeDashboard: React.FC<Props> = ({ stats, dueCount, totalCards, onNavigate }) => {
  const totalActions = stats.flashcardsReviewed + stats.mathSolved + stats.englishSolved + stats.chineseCompleted;
  const dailyGoal = 10;
  const pct = Math.min(100, Math.round((totalActions / dailyGoal) * 100));
  const r = 30;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <div className="space-y-8">
      {/* Apple Hero Card with Pixar 3D Mascot & Floating Pills */}
      <section className="apple-card overflow-hidden p-6 sm:p-8">
        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* Left: Typography + Focus Ring */}
          <div className="space-y-5 md:col-span-7">
            <div>
              <p className="text-[13px] font-semibold tracking-wide text-[#0071E3]">
                初一上 · 专属提分伙伴
              </p>
              <h1 className="mt-1.5 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#1D1D1F] sm:text-[38px]">
                嗨，蜜蜜，今天轻松进步一点点
              </h1>
              <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#6E6E73]">
                不用刷题海，每天只要 5–10 分钟，把卷面上那些“明明会做却丢掉的分”稳稳拿回来。
              </p>
            </div>

            {/* Inline Apple Focus Ring Pill */}
            <div className="inline-flex items-center gap-4 rounded-2xl bg-[#F5F5F7] px-4 py-3">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r={r} fill="none" stroke="#E5E5EA" strokeWidth="6" />
                  <circle
                    cx="36"
                    cy="36"
                    r={r}
                    fill="none"
                    stroke={pct >= 100 ? '#34C759' : '#0071E3'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <span className="absolute text-[13px] font-bold tabular-nums text-[#1D1D1F]">
                  {pct}%
                </span>
              </div>
              <div>
                <div className="text-[12px] font-semibold text-[#6E6E73]">今日轻量目标</div>
                <div className="mt-0.5 text-[20px] font-bold leading-none tabular-nums text-[#1D1D1F]">
                  {totalActions}
                  <span className="ml-1 text-[13px] font-normal text-[#86868B]">/ {dailyGoal} 项</span>
                </div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-[#6E6E73] tabular-nums">
                  <span>闪卡 {stats.flashcardsReviewed}</span>
                  <span>·</span>
                  <span>微练 {stats.mathSolved + stats.englishSolved}</span>
                  <span>·</span>
                  <span>语文 {stats.chineseCompleted}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 3D Pixar Character + Floating Tag Pills */}
          <div className="relative mx-auto flex w-full max-w-[260px] items-center justify-center md:col-span-5 md:max-w-[290px]">
            <img
              src="./mascots/hero-mimi.webp?v=3"
              alt="蜜蜜学习伙伴"
              className="w-full select-none object-contain mix-blend-multiply"
            />
            <span className="animate-float-slow pointer-events-none absolute top-3 -left-2 rounded-full border border-[#FF9500]/30 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1D1D1F] shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
              每日 5 分钟
            </span>
            <span className="animate-float-delayed pointer-events-none absolute top-12 -right-2 rounded-full border border-[#0071E3]/25 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1D1D1F] shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
              稳拿保底分
            </span>
            <span className="animate-float-slow pointer-events-none absolute bottom-4 -left-1 rounded-full border border-[#34C759]/30 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1D1D1F] shadow-[0_4px_14px_rgba(0,0,0,0.06)]">
              不刷题海
            </span>
          </div>
        </div>
      </section>

      {/* Apple Bento Grid with 3D Subject Buddies */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {/* Featured Card 1: Flashcards */}
        <button
          onClick={() => onNavigate('flashcards')}
          className="apple-card-interactive group relative flex min-h-[210px] flex-col justify-between overflow-hidden p-6 text-left lg:col-span-3"
        >
          <div className="relative z-10 max-w-[62%]">
            <span className="inline-block rounded-full bg-[#FF9500]/12 px-3 py-1 text-[11px] font-semibold text-[#C93400] tabular-nums">
              待复习 {dueCount} / {totalCards}
            </span>
            <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              5 分钟易混闪卡
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6E6E73]">
              典范 7-4 短语、易吞字母拼写、《狼》《诫子书》实词与汉文帝/孝文帝。
            </p>
          </div>
          <div className="relative z-10 mt-5 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            开始复习
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
          <img
            src="./mascots/buddy-flashcard.webp?v=3"
            alt="闪卡伙伴"
            className="pointer-events-none absolute -right-2 -bottom-2 h-36 w-36 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105 sm:h-40 sm:w-40"
          />
        </button>

        {/* Featured Card 2: Chinese Workbench */}
        <button
          onClick={() => onNavigate('chinese')}
          className="apple-card-interactive group relative flex min-h-[210px] flex-col justify-between overflow-hidden p-6 text-left lg:col-span-3"
        >
          <div className="relative z-10 max-w-[62%]">
            <span className="inline-block rounded-full bg-[#FF3B30]/10 px-3 py-1 text-[11px] font-semibold text-[#D70015]">
              第一优先级
            </span>
            <h2 className="mt-3 text-[20px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
              语文概括 & 作文破题
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#6E6E73]">
              期中《偷读记》三要素自动检测，搭配 3 分钟“一材多用”作文提纲重构。
            </p>
          </div>
          <div className="relative z-10 mt-5 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            进入工作台
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
          <img
            src="./mascots/buddy-chinese.webp?v=3"
            alt="语文伙伴"
            className="pointer-events-none absolute -right-2 -bottom-2 h-36 w-36 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105 sm:h-40 sm:w-40"
          />
        </button>

        {/* Card 3: Math with 3D Math Buddy */}
        <button
          onClick={() => onNavigate('math')}
          className="apple-card-interactive group relative flex min-h-[188px] flex-col justify-between overflow-hidden p-6 text-left lg:col-span-2"
        >
          <div className="relative z-10 max-w-[66%]">
            <span className="inline-block rounded-full bg-[#0071E3]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3]">
              动态出题
            </span>
            <h2 className="mt-2.5 text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              数学排雷 & 导角
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              系数、负号、度分秒变式与第六章几何规范。
            </p>
          </div>
          <div className="relative z-10 mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            去排雷
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
          <img
            src="./mascots/buddy-math.webp?v=3"
            alt="数学伙伴"
            className="pointer-events-none absolute -right-3 -bottom-2 h-32 w-32 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        {/* Card 4: English */}
        <button
          onClick={() => onNavigate('english')}
          className="apple-card-interactive group flex min-h-[188px] flex-col justify-between p-6 text-left lg:col-span-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#30B0C7]/12 text-[#007E94]">
            <Languages className="h-5 w-5" />
          </span>
          <div className="mt-4">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              英语输出快反
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              专打助动词/情态动词还原、时间介词 at 与不可数名词。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            去练习
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>

        {/* Card 5: Bookmarks */}
        <button
          onClick={() => onNavigate('bookmarks')}
          className="apple-card-interactive group flex min-h-[188px] flex-col justify-between p-6 text-left sm:col-span-2 lg:col-span-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-[#1D1D1F]/8 text-[#1D1D1F]">
            <BookmarkCheck className="h-5 w-5" />
          </span>
          <div className="mt-4">
            <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F]">
              考场防呆书签
            </h2>
            <p className="mt-1 text-[13px] leading-relaxed text-[#6E6E73]">
              考前逐条勾选热身，支持 A4 一键打印压在书桌角。
            </p>
          </div>
          <div className="mt-4 inline-flex items-center text-[13px] font-semibold text-[#0071E3]">
            打开与打印
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </button>
      </section>

      {/* iOS 18 Inset Grouped List: 7-Subject Mastery */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between px-1">
          <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#1D1D1F]">
            七科画像
          </h2>
          <span className="text-[12px] text-[#86868B]">基于 2026.11 期中与近期作业</span>
        </div>

        <div className="apple-card overflow-hidden divide-y divide-black/[0.05]">
          {SUBJECTS.map((s) => (
            <div
              key={s.name}
              className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${s.dot}`} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-semibold text-[#1D1D1F]">{s.name}</span>
                    <span className="text-[12px] text-[#86868B]">{s.status}</span>
                  </div>
                  <p className="truncate text-[13px] text-[#6E6E73]">{s.focus}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-4">
                <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-[#F2F2F7] sm:block">
                  <div
                    className={`h-full rounded-full ${s.dot}`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
                <span className="w-11 text-right text-[15px] font-semibold tabular-nums text-[#1D1D1F]">
                  {s.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
