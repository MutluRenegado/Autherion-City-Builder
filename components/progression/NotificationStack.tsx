/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useState } from 'react';
import { progressionService } from '../../services/progression';
import { eventBus } from '../../engine/events/EventBus';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  icon: string;
  type: 'achievement' | 'level' | 'era' | 'unlock' | 'mission';
}

export const NotificationStack: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    const addNotification = (notif: Omit<NotificationItem, 'id'>) => {
      const id = Date.now().toString() + Math.random();
      setNotifications(prev => [...prev, { ...notif, id }]);
      
      // Auto dismiss after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    };

    const handleBuildingUnlock = ({ building }: any) => {
      addNotification({
        title: 'New Building Unlocked!',
        message: `You can now construct: ${building}`,
        icon: '🏗️',
        type: 'unlock'
      });
    };

    const handleCustomNotification = (data: any) => {
      addNotification({
        title: data.title || 'System Alert',
        message: data.text || data.message || '',
        icon: data.icon || '📢',
        type: data.type || 'unlock'
      });
    };

    progressionService.on('BUILDING_UNLOCKED', handleBuildingUnlock);
    const unsubCustom = eventBus.on('SHOW_NOTIFICATION', handleCustomNotification);

    return () => {
      progressionService.off('BUILDING_UNLOCKED', handleBuildingUnlock);
      unsubCustom();
    };
  }, []);

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-24 left-4 z-50 flex flex-col gap-2 pointer-events-none">
      {notifications.map(notif => (
        <div key={notif.id} className="bg-[#0b1220]/95 backdrop-blur-md border border-slate-700/80 rounded-lg p-3 shadow-xl w-72 animate-in slide-in-from-left-8 fade-in duration-300">
          <div className="flex gap-3 items-center">
            <div className="text-2xl shrink-0 bg-slate-800 p-2 rounded-lg border border-slate-700">
              {notif.icon}
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-black text-cyan-400 uppercase tracking-wider">{notif.title}</span>
              <span className="text-[11px] text-slate-300 leading-tight mt-0.5">{notif.message}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
