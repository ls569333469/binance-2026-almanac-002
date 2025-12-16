
import React, { useState, useEffect } from 'react';
import { AlmanacEvent, BINANCE_LOGO_PATHS } from '../types';

interface CrystalCardProps {
  data: AlmanacEvent;
  isTransitioning: boolean; // 新增：控制视觉过渡状态
  onNavigate: (direction: number) => void;
  onJump: (monthIndex: number, day: number) => void;
}

export const CrystalCard: React.FC<CrystalCardProps> = ({ data, isTransitioning, onNavigate, onJump }) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [flashActive, setFlashActive] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(0); // 0-11
  const [selectedDay, setSelectedDay] = useState(1);     // 1-31

  // 每次打开选择器时，初始化为当前卡片的日期
  useEffect(() => {
    if (pickerOpen) {
      const monthIdx = new Date(Date.parse(data.month + " 1, 2026")).getMonth();
      setSelectedMonth(isNaN(monthIdx) ? 0 : monthIdx);
      setSelectedDay(parseInt(data.date) || 1);
    }
  }, [pickerOpen, data]);

  const handleInitiateJump = () => {
    setPickerOpen(false);
    setFlashActive(true);
    
    // 在闪光最强时切换数据
    setTimeout(() => {
      onJump(selectedMonth, selectedDay);
    }, 300);

    setTimeout(() => {
      setFlashActive(false);
    }, 600);
  };

  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // 渲染描述文本
  const renderDescription = (text: string) => {
    return (
      <p className="font-hei text-[14px] leading-[1.8] text-white/85 font-light text-justify">
        {text}
      </p>
    );
  };

  // 核心视觉状态控制：如果正在加载、正在转场、或者打开了选择器，光束和内容需要隐藏或变暗
  const hideVisuals = isTransitioning || pickerOpen;

  return (
    <div 
      className="crystal-card relative flex flex-col overflow-hidden transition-all duration-700"
      style={{
        width: '380px',
        height: '680px',
        borderRadius: '32px',
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(30px) brightness(1.15)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 50px 100px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.05), 0 0 80px rgba(240, 185, 11, 0.06)'
      }}
    >
      {/* 边缘导航热区 */}
      <div 
        className="absolute top-0 bottom-0 left-0 w-[80px] z-40 cursor-pointer group"
        onClick={() => onNavigate(-1)}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[rgba(240,185,11,0.15)] to-transparent pointer-events-none" />
      </div>
      <div 
        className="absolute top-0 bottom-0 right-0 w-[80px] z-40 cursor-pointer group"
        onClick={() => onNavigate(1)}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-l from-[rgba(240,185,11,0.15)] to-transparent pointer-events-none" />
      </div>

      {/* 白屏闪光层 */}
      <div 
        className={`absolute inset-0 bg-white mix-blend-overlay z-[60] pointer-events-none transition-opacity duration-300 ${flashActive ? 'opacity-100' : 'opacity-0'}`} 
      />

      {/* 头部信息 */}
      <div className={`header-bar px-[35px] pt-[35px] flex justify-between items-center z-10 transition-opacity duration-300 ${pickerOpen ? 'opacity-30' : 'opacity-100'}`}>
        <svg 
          className="w-[32px] h-[32px] drop-shadow-[0_0_10px_rgba(240,185,11,0.5)]" 
          viewBox="0 0 32 32" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="fill-binance-yellow">
            {BINANCE_LOGO_PATHS.map((d, i) => <path key={i} d={d} />)}
          </g>
        </svg>
        <div className="font-song text-[16px] text-white font-bold tracking-[2px] shadow-white/20 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          二零二六 · 知识年鉴
        </div>
      </div>

      {/* 视觉主区域 */}
      <div className="visual-area relative flex-grow flex flex-col justify-center pl-[35px]">
        
        {/* 背景线框 LOGO */}
        <svg 
          className={`absolute top-[48%] left-[50%] w-[340px] h-[340px] -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none transition-all duration-500 ${pickerOpen ? 'opacity-0 scale-90' : 'opacity-[0.06] scale-100'}`} 
          viewBox="0 0 32 32" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="fill-none stroke-white stroke-[0.8] stroke-opacity-60">
             {BINANCE_LOGO_PATHS.map((d, i) => <path key={i} d={d} />)}
          </g>
        </svg>

        {/* 能量光束 (状态核心) */}
        <div 
          className={`energy-beam absolute top-[50%] -left-[25%] h-[3px] z-[1] -rotate-[15deg] shadow-[0_0_25px_#F0B90B] animate-beam-pulse transition-all duration-500 ease-in-out`}
          style={{ 
            background: 'linear-gradient(90deg, transparent, #F0B90B, transparent)',
            width: hideVisuals ? '0%' : '150%', // 转场时收缩
            opacity: hideVisuals ? 0 : 0.85     // 转场时淡出
          }}
        >
        </div>

        {/* 日期数字 */}
        <div className={`date-group relative z-[2] transition-all duration-300 ${hideVisuals ? 'opacity-0 translate-x-4 blur-sm' : 'opacity-100'}`}>
          <div className="month-label font-code text-[14px] text-binance-yellow tracking-[4px] uppercase mb-[5px] flex items-center">
            <span className="inline-block w-[6px] h-[6px] bg-binance-yellow mr-[10px] shadow-[0_0_5px_#F0B90B]"></span>
            {data.month}
          </div>
          <div 
            className={`date-huge font-ui text-[110px] font-extrabold text-white leading-none tracking-[-5px] drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] -ml-[5px] cursor-pointer transition-transform duration-300 hover:scale-105 hover:translate-x-2 hover:drop-shadow-[0_0_60px_#F0B90B]`}
            onClick={() => setPickerOpen(true)}
          >
            {data.date}
          </div>
          <div className="weekday-cn font-hei text-[14px] text-white/70 tracking-[2px] mt-[10px] pl-[5px] border-l border-white/30 ml-[5px]">
            {data.weekday}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div 
        className={`content-pane px-[35px] py-[40px] z-[5] transition-all duration-300 ${hideVisuals ? 'opacity-0 translate-y-4 blur-md' : 'opacity-100'}`}
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 15%, rgba(0,0,0,0) 100%)' }}
      >
        <div className="tag-container inline-flex items-center mb-[18px] px-[8px] py-[4px] pl-[6px] bg-white/5 rounded-[4px] border border-white/10 backdrop-blur-[4px]">
          <div className="tag-dot w-[6px] h-[6px] bg-binance-yellow rounded-full mr-[8px] shadow-[0_0_8px_#F0B90B] animate-dot-breathe"></div>
          <span className="tag-text font-hei text-[11px] text-white/90 tracking-[1px] font-medium">
            {data.tag}
          </span>
        </div>

        <h1 className="title-cn font-hei text-[28px] font-bold text-white m-0 mb-[15px] leading-[1.3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] min-h-[72px]">
          {data.title}
        </h1>

        <div className="desc-wrapper min-h-[120px]">
          {renderDescription(data.description)}
        </div>

        <div className="footer-meta mt-[30px] flex justify-between items-end font-code text-[10px] text-white/40">
          <span>NO. {String(data.dayOfYear).padStart(3, '0')} / 365</span>
          <span className="binance-brand text-white font-bold tracking-[2px] opacity-80">BINANCE</span>
        </div>
      </div>

      {/* 全息选择器 */}
      <div 
        className={`holo-overlay absolute inset-0 bg-black/80 backdrop-blur-xl z-50 flex flex-col justify-center items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${pickerOpen ? 'clip-circle-open opacity-100 pointer-events-auto' : 'clip-circle-closed opacity-0 pointer-events-none'}`}
        style={{ clipPath: pickerOpen ? 'circle(150% at 50% 50%)' : 'circle(0% at 50% 50%)' }}
      >
         <div className="holo-roller-stage flex gap-[30px] relative perspective-[1000px] h-[240px] w-full justify-center mask-gradient">
            {/* Lens Highlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60px] border-t border-b border-binance-yellow/50 bg-binance-yellow/5 shadow-[0_0_30px_rgba(240,185,11,0.1)] pointer-events-none z-0"></div>
            
            {/* Month Column */}
            <div className="holo-col w-[80px] h-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory text-center py-[90px] z-10 no-scrollbar">
               {months.map((m, idx) => (
                 <div 
                   key={m} 
                   className={`holo-item h-[50px] leading-[50px] font-code text-[18px] snap-center cursor-pointer transition-all duration-300 ${selectedMonth === idx ? 'text-binance-yellow text-[24px] font-bold scale-125 shadow-glow' : 'text-white/20 hover:text-white/60'}`}
                   onClick={() => setSelectedMonth(idx)}
                 >
                   {m}
                 </div>
               ))}
            </div>

            {/* Day Column */}
            <div className="holo-col w-[80px] h-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory text-center py-[90px] z-10 no-scrollbar">
               {days.map((d) => (
                 <div 
                   key={d} 
                   className={`holo-item h-[50px] leading-[50px] font-code text-[18px] snap-center cursor-pointer transition-all duration-300 ${selectedDay === d ? 'text-binance-yellow text-[24px] font-bold scale-125 shadow-glow' : 'text-white/20 hover:text-white/60'}`}
                   onClick={() => setSelectedDay(d)}
                 >
                   {String(d).padStart(2, '0')}
                 </div>
               ))}
            </div>
         </div>

         <button 
           className="holo-btn mt-[60px] px-[40px] py-[12px] bg-transparent border border-binance-yellow text-binance-yellow font-code text-[12px] tracking-[2px] uppercase relative overflow-hidden group transition-all duration-300 hover:text-black hover:shadow-[0_0_30px_rgba(240,185,11,0.4)]"
           onClick={handleInitiateJump}
         >
            <span className="relative z-10">Initiate Jump</span>
            <div className="absolute top-0 left-[-100%] w-full h-full bg-binance-yellow transition-all duration-300 group-hover:left-0 z-0"></div>
         </button>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .mask-gradient { mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent); }
        .shadow-glow { text-shadow: 0 0 15px #F0B90B; }
      `}</style>
    </div>
  );
};
