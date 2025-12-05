import React from 'react'
import { useNotifications } from '../hooks/useNotifications'
import LiveNotificationIcon from '../assets/right/live_noti.svg'
import WarningIcon from '../assets/right/warning.svg'
import ErrorIcon from '../assets/right/notification_important.svg'
import ArrowRightIcon from '../assets/right/arrow_forward.svg'

export default function RightPanel() {
  const { notifications } = useNotifications('zx200')

  return (
    <div className="h-full flex flex-col text-xs sm:text-[11px]">
      <header className="flex items-center justify-between mb-3 xs:mb-4">
        <div className="flex items-center gap-1.5 xs:gap-2 min-w-0">
          <img src={LiveNotificationIcon} alt="notification" className="w-4 h-4 xs:w-5 xs:h-5 flex-shrink-0" />
          <h3 className="text-xs xs:text-sm sm:text-base font-semibold text-white truncate">
            Live Notifications
          </h3>
        </div>
        <button className="text-[10px] xs:text-xs sm:text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1 flex-shrink-0 ml-2">
          <span className="hidden xs:inline">More</span>
          <span className='text-xs xs:text-sm'>&gt;</span>
        </button>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto pr-1 custom-scroll">
        {notifications.length === 0 && (
          <div className="text-sm text-gray-500">No notifications</div>
        )}

        <ul className="space-y-2">
          {notifications.map((n, idx) => (
            <li
              key={idx}
              className="rounded-md bg-[#101625] border border-[#101625] px-2 xs:px-3 py-2 xs:py-2.5 hover:border-[#101625] transition-colors"
            >
              <div className="flex flex-col gap-2 xs:gap-3 sm:gap-4">
                <div className='flex items-center justify-between w-full'>

                  <span className="text-[10px] text-gray-400 whitespace-nowrap">
                    {n.time}
                  </span>
                  <div
                    className={`flex items-center gap-1.5 px-2 py-0.5 rounded ${n.type === 'warning'
                      ? 'bg-[#FFD05A33]'
                      : 'bg-[#FF5A6533]'
                      }`}
                  >
                    {n.type === 'warning' ? (
                      <img src={WarningIcon} alt="warning" />
                    ) : (
                      <img src={ErrorIcon} alt="error" />
                    )}
                    <span
                      className={`text-[9px] font-semibold ${n.type === 'warning' ? 'text-[#FF9500]' : 'text-[#E74739]'
                        }`}
                    >
                      {n.type === 'warning' ? '000004' : '000013'}
                    </span>
                  </div>
                </div>
                <div className='flex items-center gap-3'>

                  <span className="text-[11px] font-medium text-white flex-1">
                    {n.message}
                  </span>

                  <img src={ArrowRightIcon} alt="arrowRight" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
