
import React, { useState, useEffect, useCallback } from 'react';
import { CrystalCard } from './components/CrystalCard';
import { getAlmanacDataSync } from './services/geminiService';
import { AlmanacEvent } from './types';

const App: React.FC = () => {
  // 初始化日期：2026年1月1日
  const [currentDate, setCurrentDate] = useState<Date>(() => {
    return new Date(2026, 0, 1);
  });

  // 使用同步方法直接初始化数据，避免首屏 null 状态
  const [eventData, setEventData] = useState<AlmanacEvent>(() => getAlmanacDataSync(currentDate));
  
  // 状态控制：导航锁与视觉过渡状态
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // 核心导航函数：处理数据更新和视觉过渡
  const performNavigation = useCallback((newDate: Date) => {
    // 1. 锁定导航，防止狂点
    setIsNavigating(true);
    
    // 2. 开启过渡动画 (光束收缩，内容淡出)
    setIsTransitioning(true);

    // 3. 极短的延迟 (100ms) 用于让收缩动画播放一点点，增加物理质感，
    //    然后立即切换数据，实现“瞬间”感，但带有动效缓冲
    setTimeout(() => {
      // 更新数据 (同步、瞬间)
      setEventData(getAlmanacDataSync(newDate));
      setCurrentDate(newDate);

      // 4. 数据更新后，恢复视觉 (光束射出，内容淡入)
      setTimeout(() => {
        setIsTransitioning(false);
        setIsNavigating(false);
      }, 100); 
    }, 150);
  }, []);

  // 边缘点击导航
  const navigateDay = useCallback((direction: number) => {
    if (isNavigating) return;

    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + direction);
    
    // 保持年份在 2026
    if (newDate.getFullYear() !== 2026) {
      newDate.setFullYear(2026);
      if (direction > 0) newDate.setMonth(0, 1); // 循环到年初
      else newDate.setMonth(11, 31); // 循环到年尾
    }

    performNavigation(newDate);
  }, [currentDate, isNavigating, performNavigation]);

  // 全息跳转
  const handleJump = useCallback((monthIndex: number, day: number) => {
    const newDate = new Date(2026, monthIndex, day);
    // 跳转不需要 performNavigation 的过渡，因为 CrystalCard 内部有 FlashBang 遮罩
    setCurrentDate(newDate);
    setEventData(getAlmanacDataSync(newDate));
  }, []);

  // 滚轮监听
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isNavigating) return; // 节流

      if (Math.abs(e.deltaY) > 20) {
        if (e.deltaY > 0) navigateDay(1);
        else navigateDay(-1);
      }
    };

    window.addEventListener('wheel', handleWheel);
    return () => window.removeEventListener('wheel', handleWheel);
  }, [navigateDay, isNavigating]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Ambient Light */}
      <div className="absolute top-1/2 left-full w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0"
           style={{ background: 'radial-gradient(circle, rgba(240, 185, 11, 0.08) 0%, transparent 60%)' }}>
      </div>

      {/* Main Card Render */}
      <div className="transform transition-transform duration-500 hover:scale-[1.02] z-10">
        <CrystalCard 
          data={eventData} 
          isTransitioning={isTransitioning}
          onNavigate={navigateDay}
          onJump={handleJump}
        />
      </div>

      {/* Context info */}
      <div className="absolute bottom-8 text-white/20 font-code text-[10px] tracking-[0.2em] uppercase z-0 pointer-events-none">
        SCROLL or CLICK EDGES to NAVIGATE • CLICK DATE to JUMP
      </div>
    </div>
  );
};

export default App;
