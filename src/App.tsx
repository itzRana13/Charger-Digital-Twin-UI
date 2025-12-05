import React, { useState } from 'react'
import LeftPanel from './components/LeftPanel'
import MiddlePanel from './components/MiddlePanel'
import RightPanel from './components/RightPanel'
import InfoPanel from './components/InfoPanel'
import logoIcon from './assets/logo.svg'
import home from './assets/home.svg'
import homeIcon from './assets/home.svg'
import graphIcon from './assets/graph.svg'
import fuelIcon from './assets/fuel.svg'
import notificationIcon from './assets/notification.svg'
import warningIcon from './assets/warning.svg'
import accountCircleIcon from './assets/account_circle.svg'
import confirmationIcon from './assets/confirmation_number.svg'
import avatarIcon from './assets/Account.svg'
import dropdown from './assets/expand_more.svg'
import notifications from './assets/notifications.svg'
import help from './assets/help.svg'
import add from './assets/add.svg'
import filterIcon from './assets/filter_list.svg'
import search from './assets/Search.svg'
import charger from './assets/ev_station.svg'
import arrowLeft from './assets/keyboard_backspace.svg'
import arrow_down from './assets/arrow_downward_alt.svg'
import tabInfoIcon from './assets/tab/info.svg'
import tabEvStationIcon from './assets/tab/ev_station.svg'
import tabNotificationImportantIcon from './assets/tab/notification_important.svg'
import tabSettingsAlertIcon from './assets/tab/settings_alert.svg'

const tabItems = [
    {
        label: 'Info',
        icon: <img src={tabInfoIcon} alt="Info" className="w-4 h-4" />,
    },
    {
        label: 'Digital Twin',
        icon: <img src={tabEvStationIcon} alt="Digital Twin" className="w-4 h-4" />,
    },
    {
        label: 'Fault',
        icon: <img src={tabNotificationImportantIcon} alt="Fault" className="w-4 h-4" />,
    },
    {
        label: 'Alarm',
        icon: <img src={tabInfoIcon} alt="Alarm" className="w-4 h-4" />,
    },
    {
        label: 'Configuration',
        icon: <img src={tabSettingsAlertIcon} alt="Configuration" className="w-4 h-4" />,
    },
    {
        label: 'Maintenance',
        icon: <img src={tabSettingsAlertIcon} alt="Maintenance" className="w-4 h-4" />,
    },
]

export default function App() {
    const [activeTab, setActiveTab] = useState('Digital Twin')
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-[#050e18] text-gray-100">
            <div className="flex h-screen overflow-hidden">
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="sm:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-md bg-[#0e2138] border border-[#1f3c58] flex items-center justify-center text-white"
                    aria-label="Toggle menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {mobileMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                {mobileMenuOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 z-30 sm:hidden"
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}

                <aside className={`${mobileMenuOpen ? 'fixed' : 'hidden'} sm:flex sm:static w-[68px] bg-gradient-to-b from-[#091325] via-[#081226] to-[#081220] flex-col items-center pt-6 pb-4 border-r border-[#0f1c2d] z-40 h-full`}>
                    <div className="mb-8 flex items-center justify-center">
                        <img src={logoIcon} alt="Zynetic logo" className="h-8 w-8" />
                    </div>

                    <nav className="flex-1 flex flex-col items-center gap-4">
                        {[
                            { icon: homeIcon, label: 'Dashboard' },
                            { icon: graphIcon, label: 'Network' },
                            { icon: fuelIcon, label: 'Chargers', active: true },
                            { icon: notificationIcon, label: 'Notifications' },
                            { icon: warningIcon, label: 'Alarms' },
                            { icon: accountCircleIcon, label: 'Operators' },
                            { icon: confirmationIcon, label: 'Tickets' },
                        ].map((item, index) => (
                            <button
                                key={item.label}
                                className={`w-10 h-10 rounded-[12px] flex items-center justify-center transition-colors border border-transparent ${item.active
                                    ? 'bg-[#0e2138] border-[#1f3c58] shadow-[0_0_0_1px_rgba(124,252,107,0.3)]'
                                    : 'hover:bg-[#0f1d30]'
                                    }`}
                                aria-label={item.label}
                            >
                                <img
                                    src={item.icon}
                                    alt={`${item.label} icon`}
                                    className={`h-5 w-5 ${item.active ? '' : 'opacity-80'}`}
                                />
                            </button>
                        ))}
                    </nav>

                    <div className="mt-auto w-full flex flex-col items-center pt-4 border-t border-[#0f1c2d]">
                        <div className="w-11 h-11 rounded-full  overflow-hidden flex items-center justify-center bg-[#091525]">
                            <img src={avatarIcon} alt="Operator avatar" className="h-10 w-10 object-cover" />
                        </div>
                    </div>
                </aside>

                <main className="flex-1 px-2 xs:px-4 sm:px-6 py-3 sm:py-4 md:py-6 overflow-auto">
                    <div className="max-w-[1480px] mx-auto flex flex-col gap-3 sm:gap-4 md:gap-5 h-full">
                        <header className="space-y-2 sm:space-y-3 md:space-y-4">
                            <div className="rounded-[18px] px-3 xs:px-4 sm:px-5 py-3 sm:py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                <div className="flex items-center gap-2 xs:gap-3 text-[10px] xs:text-xs text-gray-400">
                                    <span className="inline-flex items-center gap-1 text-gray-500">
                                        <img src={home} alt="Home" className="w-3 h-3 xs:w-4 xs:h-4" />
                                    </span>
                                    <span>&gt;</span>
                                    <span className="truncate">Charger Management</span>
                                </div>

                                <div className="flex flex-wrap gap-1.5 xs:gap-2 sm:gap-4 items-center text-[10px] xs:text-xs">
                                    <button className="px-2 xs:px-3 py-1.5 xs:py-2 rounded-md bg-[#0b1723] border border-[#1d3145] flex items-center gap-1 xs:gap-2 text-[10px] xs:text-sm">
                                        <span className="text-gray-400 hidden xs:inline">Vendor</span>
                                        <span className="flex items-center justify-center"> <img src={dropdown} alt="Dropdown" className="w-3 h-3 xs:w-4 xs:h-4" /></span>
                                    </button>

                                    <div className="flex items-center bg-[#0b1a2d] border border-[#1f334e] rounded-md pr-1.5 xs:pr-2 pl-2 xs:pl-4 py-1.5 xs:py-2 gap-2 xs:gap-3 text-[10px] xs:text-sm text-gray-100 shadow-[0_15px_30px_rgba(3,10,18,0.6)] flex-1 xs:flex-initial min-w-0">
                                        <img src={search} alt="Search" className="w-3 h-3 xs:w-4 xs:h-4 flex-shrink-0" />
                                        <input
                                            className="bg-transparent focus:outline-none text-white placeholder:text-gray-500 w-full xs:w-32 sm:w-40 md:w-52 text-[10px] xs:text-xs"
                                            placeholder="Charger/Hub"
                                        />
                                        <div className="flex items-center gap-1 px-2 xs:px-3 py-0.5 xs:py-1 rounded-[10px] text-[10px] xs:text-xs flex-shrink-0">
                                            <span>All</span>
                                            <img src={dropdown} alt="Dropdown" className="w-2.5 h-2.5 xs:w-3 xs:h-3 opacity-80" />
                                        </div>
                                    </div>

                                    <button className="h-8 xs:h-10 px-2 xs:px-4 rounded-md bg-[#0b1a2d] border border-[#2f4868] text-[10px] xs:text-sm text-white flex items-center gap-1 xs:gap-2 bg-transparent hover:bg-white/5 transition">
                                        <img src={filterIcon} alt="Filter" className="w-3 h-3 xs:w-4 xs:h-4" />
                                        <span className="hidden xs:inline">Filter</span>
                                    </button>

                                    <button className="w-7 h-7 xs:w-8 xs:h-8 rounded-full flex items-center justify-center flex-shrink-0">
                                        <img src={notifications} alt="Notification" className="w-6 h-6 xs:w-8 xs:h-8" />
                                    </button>
                                    <button className="hidden sm:flex w-7 h-7 xs:w-8 xs:h-8 rounded-full items-center justify-center flex-shrink-0">
                                        <img src={help} alt="Help" className="w-6 h-6 xs:w-8 xs:h-8" />
                                    </button>
                                    <button className="hidden sm:flex w-7 h-7 xs:w-8 xs:h-8 rounded-full text-xl items-center justify-center flex-shrink-0">
                                        <img src={add} alt="Add" className="w-6 h-6 xs:w-8 xs:h-8" />
                                    </button>
                                </div>
                            </div>

                            <div className="rounded-t-2xl bg-[#15172780] px-3 xs:px-4 sm:px-5 py-2 flex flex-col gap-2 sm:gap-3 md:flex-row md:items-center md:justify-between">
                                <div className="flex items-center gap-1 text-xs xs:text-sm text-gray-200">
                                    <button className="rounded-full flex items-center justify-center text-white">
                                        <img src={arrowLeft} alt="Arrow Left" className="w-5 h-5 xs:w-6 xs:h-6" />
                                    </button>
                                    <div className="flex items-center gap-1 min-w-0">
                                        <img src={charger} alt="Charger" className="w-5 h-5 xs:w-6 xs:h-6 flex-shrink-0" />
                                        <div className="items-center min-w-0">
                                            <span className="text-xs xs:text-sm font-semibold text-white truncate block">ZYNIND001</span>
                                            <p className="text-[8px] xs:text-[9px] text-gray-400 truncate">80 kW · Dual Gun</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5 xs:gap-2 text-[10px] xs:text-xs">
                                    <button className="px-2 xs:px-3 sm:px-4 py-1 rounded-md bg-[#0b1723] border border-[#1d3145] flex items-center gap-1 text-[10px] xs:text-xs">
                                        <span className="text-sm xs:text-lg">+ </span>
                                        <span className="hidden xs:inline">Add Charger</span>
                                        <span className="xs:hidden">Add</span>
                                    </button>
                                    <button className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9 rounded-md bg-[#0b1723] border border-[#1d3145] flex items-center justify-center text-gray-300 flex-shrink-0">
                                        <img src={arrow_down} alt="down" className="w-7 h-7 xs:w-8 xs:h-8 sm:w-9 sm:h-9" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-start sm:justify-around gap-2 xs:gap-3 sm:gap-4 text-xs xs:text-sm sm:text-base text-[#ADB7D2] border-b border-[#adb7d2ae] overflow-x-auto scrollbar-hide -mx-2 xs:-mx-4 sm:mx-0 px-2 xs:px-4 sm:px-0">
                                {tabItems.map(({ label, icon }) => (
                                    <button
                                        key={label}
                                        onClick={() => setActiveTab(label)}
                                        className={`pb-2 border-b-2 transition-colors flex items-center gap-1 xs:gap-2 whitespace-nowrap flex-shrink-0 ${activeTab === label
                                            ? 'border-[#80F763] text-[#80F763]'
                                            : 'border-transparent hover:text-white'
                                            }`}
                                    >
                                        <span className="inline-flex items-center gap-1 xs:gap-2">
                                            <span className="text-current w-3 h-3 xs:w-4 xs:h-4">{icon}</span>
                                            <span className="text-[10px] xs:text-xs sm:text-sm">{label}</span>
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </header>

                        {activeTab === 'Info' ? (
                            <InfoPanel />
                        ) : (
                            <section className="grid grid-cols-1 md:grid-cols-12 gap-3 xs:gap-4 flex-1 min-h-0">
                                <div className="md:col-span-3 h-full">
                                    <div className="h-full rounded-2xl">
                                        <LeftPanel />
                                    </div>
                                </div>

                                <div className="md:col-span-6 h-full flex flex-col gap-3 xs:gap-4">
                                    <div className="flex-1 rounded-2xl">
                                        <MiddlePanel />
                                    </div>
                                </div>

                                <div className="md:col-span-3 h-full">
                                    <div className="card h-full rounded-2xl p-3 xs:p-4 border border-[#172735]">
                                        <RightPanel />
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>
                </main>
            </div>
        </div>
    )
}
