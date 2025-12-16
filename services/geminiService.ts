
import { AlmanacEvent } from "../types";
import { getEventContent } from "../data/staticEvents";

// Data Engine Service
// 负责组装日期数据和静态内容，返回完整的 AlmanacEvent 对象
export const getAlmanacDataSync = (date: Date): AlmanacEvent => {
  const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
  const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  
  const monthIndex = date.getMonth();
  const targetDay = date.getDate();
  
  // 1. 获取内容 (O(1) 复杂度)
  const content = getEventContent(monthIndex, targetDay);

  // 2. 计算 Day of Year (用于页码显示)
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  // 3. 立即返回
  return {
    date: targetDay.toString().padStart(2, '0'), // 补零美化
    month: monthNames[monthIndex],
    weekday: weekdays[date.getDay()],
    tag: content.tag,
    title: content.title,
    description: content.description,
    yearOfEvent: content.yearOfEvent,
    dayOfYear: dayOfYear
  };
};

// 兼容旧的异步调用 (如果其他组件还在用)
export const fetchAlmanacData = async (date: Date): Promise<AlmanacEvent> => {
  return getAlmanacDataSync(date);
};
