import React from 'react'
import digitalTwinIllustration from '../assets/F.svg'
import arrowLeft from '../assets/tab/arrowleft.svg'
import arrowRight from '../assets/tab/arrowRight.svg'

export default function LeftPanel() {
  return (
    <div className="h-full flex flex-col gap-3 xs:gap-4 text-xs sm:text-[11px] text-gray-200 pb-4 xs:pb-6 sm:pb-8">
      <div className="flex flex-col items-center gap-2 xs:gap-3 h-full">
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-0">
          <div className="w-full h-full rounded-lg overflow-visible bg-transparent flex items-center justify-center">
            <img
              src={digitalTwinIllustration}
              alt="Digital twin cabinet"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="relative w-[85%] xs:w-[78%] mt-2 xs:mt-3 sm:mt-4">
            <div className="flex items-center justify-between bg-[#1517274D] px-2 xs:px-3 sm:px-4 py-1.5 xs:py-2 text-[10px] xs:text-[11px] text-gray-200">
              <button className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-600 hover:text-white transition-colors">
                <img src={arrowLeft} alt="arrowLeft" className="w-4 h-4 xs:w-5 xs:h-5" />
              </button>
              <span className="text-[10px] xs:text-xs text-gray-200">Front View</span>
              <button className="w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-300 hover:text-white transition-colors">
                <img src={arrowRight} alt="arrowRight" className="w-4 h-4 xs:w-5 xs:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
