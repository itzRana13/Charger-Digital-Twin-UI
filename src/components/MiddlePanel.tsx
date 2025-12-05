import React from 'react'
import { useChargerStatus } from '../hooks/useChargerStatus'
import { useDiagnostics } from '../hooks/useDiagnostics'
import mcbPhaseRedIcon from '../assets/middle/Frame1.svg'
import mcbPhaseNeutralIcon from '../assets/middle/Frame2.svg'
import mcbPhaseBlueIcon from '../assets/middle/Frame3.svg'
import doorOpenIcon from '../assets/middle/door_open.svg'
import doorCloseIcon from '../assets/middle/door_close.svg'
import gunIcon from '../assets/middle/CCS2.svg'
import temperatureIcon from '../assets/middle/device_thermostat.svg'
import chargerIcon from '../assets/middle/charger.svg'
import humidityIcon from '../assets/middle/humidity_low.svg'
import gun from '../assets/middle/gun.svg'


export default function MiddlePanel() {
  const { status } = useChargerStatus('zx200')
  const { startDiagnostics, running } = useDiagnostics('zx200')

  return (
    <div className="h-full flex flex-col gap-3 xs:gap-4 text-xs sm:text-[11px]">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 xs:gap-4">
        <section className="md:col-span-2 rounded-xl bg-[#0D111D] border border-[#0D111D] px-3 xs:px-4 py-3 xs:py-4 flex flex-col justify-between">
          <div>
            <div className="text-xs xs:text-sm uppercase tracking-wide text-[#F0F0F0]">
              Diagnose Charger
            </div>
            <p className="mt-1 text-[10px] xs:text-[12px] text-[#AEAEAE]">
              Scan to start diagnosis
            </p>
          </div>

          <button
            className="mt-3 xs:mt-4 inline-flex h-9 xs:h-10 px-4 xs:px-6 items-center justify-center rounded-md bg-[#87C445] text-[10px] xs:text-xs font-semibold text-black disabled:bg-[#3b5740] disabled:text-black/70 transition-colors"
            onClick={() => startDiagnostics()}
            disabled={running}
          >
            {running ? 'Diagnosing…' : 'Scan'}
          </button>
        </section>

        <section className="md:col-span-4 rounded-xl bg-[#0D111D] border border-[#0D111D] px-3 xs:px-4 py-3 xs:py-4 flex flex-col gap-2 xs:gap-3">
          <header className="flex items-center justify-between">
            <div>
              <div className=" flex items-center gap-3 text-[11px] uppercase tracking-wide text-gray-400">
                Door Status
                <span className="w-2 h-2 rounded-full bg-[#7CFC6B]" />
              </div>
              <p className="mt-1 text-[11px] text-gray-500">Status of charger doors</p>
            </div>
            {/* <div className="inline-flex items-center gap-1 text-[11px] text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7CFC6B]" />
              <span>OK</span>
            </div> */}
          </header>

          <div className="mt-4 flex text-[11px]">
            <Door label="Front Door" status="Closed" position="first" />
            <Door label="Left Door" status="Closed" position="middle" />
            <Door label="Right Door" status="Open" highlight position="last" />
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 xs:gap-4">
        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-3 xs:px-4 py-3 xs:py-4 flex flex-col gap-3 xs:gap-4">

          <div className="mt-2 flex gap-8 items-stretch">
            <div className='flex flex-col justify-between pt-0 p-3'>
              <div className="flex items-center gap-2">
                <span className="text-lg uppercase tracking-wide text-white">
                  MCB
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#7CFC6B]" />
              </div>
              <div className="space-y-1 text-[11px] text-gray-100 min-w-[110px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-500 text-sm">kWh</span>
                  <span className='text-white text-sm'>62 kWh</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-500 text-sm">Hz</span>
                  <span className='text-white text-sm'>60 Hz</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-500 text-sm">PF</span>
                  <span className='text-white text-sm'>0.8 PF</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-gray-500 text-sm">Earthing</span>
                  <span className='text-white text-sm'>Earthing</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-evenly items-end">
              <MeterBar
                label="L1"
                iconSrc={mcbPhaseRedIcon}
                voltage="1000 V"
                current="60 A"
                value={status?.power?.l1}
              />
              <MeterBar
                label="L2"
                iconSrc={mcbPhaseNeutralIcon}
                voltage="1000 V"
                current="60 A"
                value={status?.power?.l2}
              />
              <MeterBar
                label="L3"
                iconSrc={mcbPhaseBlueIcon}
                voltage="1000 V"
                current="60 A"
                value={status?.power?.l3}
              />
            </div>
          </div>
        </section>

        <section className=" rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-4 flex flex-col justify-between">
          <div>
            <div className="text-base uppercase tracking-wide text-white">
              Emergency Stop
            </div>
            <p className="mt-1 text-sm font-normal text-gray-500">Emergency stop status</p>
          </div>

          <div className="mt-4 flex flex-col items-end justify-end gap-1 text-[11px]">
            <div className="flex items-start gap-2 text-gray-300">
              <span className="inline-flex w-3.5 h-3.5 items-center justify-center rounded-full border border-gray-500 mt-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0F0F0]" />
              </span>
              <div className="text-gray-400">
                <span className='text-sm font-normal text-gray-500'>Stop button</span>
                <div className="text-sm text-gray-100">Not engaged</div>
              </div>
            </div>

          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 xs:gap-4">
        <section className="md:col-span-4 rounded-xl bg-[#0D111D] border border-[#0D111D] px-3 xs:px-4 py-3 xs:py-4 flex flex-col gap-4 xs:gap-6 sm:gap-8">
          <header>
            <div className="text-sm uppercase tracking-wide text-white">
              Temperature
            </div>
            <p className="mt-1 text-xs font-normal text-gray-500">
              Temperature and humidity in and around charger
            </p>
          </header>

          <div className="flex text-[11px]">
            <div className="flex-1 pr-3">
              <TempColumn
                label="EXTERNAL"
                icon={temperatureIcon}
                temperature={status?.temperature ?? 37}
                humidity={30}
              />
            </div>

            <div className="w-px bg-[#111827] mx-2" />

            <div className="flex-1 px-3">
              <TempColumn
                label="CHARGER"
                icon={chargerIcon}
                temperature={42}
                humidity={34}
                isCharger
              />
            </div>

            <div className="w-px bg-[#111827] mx-2" />

            <div className="flex-1 pl-4 space-y-3">
              <GunTemp label="GUN 1" temperature={29} />
              <GunTemp label="GUN 2" temperature={39} />
            </div>
          </div>
        </section>

        <section className="md:col-span-2 rounded-xl bg-[#0D111D] border border-[#0D111D] px-3 xs:px-4 py-3 xs:py-4 flex flex-col gap-4 xs:gap-6 sm:gap-8">
          <header>
            <div className="text-[11px] uppercase tracking-wide text-gray-400">
              Gun Status
            </div>
            <p className="mt-1 text-[11px] text-gray-500">
              Gun Armed/Charging Status
            </p>
          </header>

          <div className="space-y-6 text-[11px]">
            <GunStatus label="GUN 1" status="ARMED" />
            <GunStatus label="GUN 2" status="Charging" highlight />
          </div>
        </section>
      </div>
    </div>
  )
}

type DoorProps = {
  label: string
  status: 'Closed' | 'Open'
  highlight?: boolean
  position?: 'first' | 'middle' | 'last'
}

function Door({ label, status, highlight, position }: DoorProps) {
  const isOpen = status === 'Open'
  const dividerClass =
    position === 'first' ? '' : 'border-l border-[#111827]'
  const iconSrc = isOpen ? doorOpenIcon : doorCloseIcon

  return (
    <div className={`flex-1 px-2 ${dividerClass}`}>
      <div className="text-sm text-gray-500 uppercase tracking-wide">
        {label}
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="inline-flex w-7 h-7 items-center justify-center">
          <img
            src={iconSrc}
            alt={status === 'Open' ? 'Door open' : 'Door closed'}
            className={`w-6 h-6 ${highlight ? 'text-[#f6b000]' : ''}`}
          />
        </span>
        <span
          className={`text-base font-semibold ${isOpen ? 'text-[#f6b000]' : 'text-gray-100'
            }`}
        >
          {status}
        </span>
      </div>
    </div>
  )
}

type MeterBarProps = {
  label: string
  iconSrc: string
  voltage: string
  current: string
  value?: number
}

function MeterBar({ label, iconSrc, voltage, current, value }: MeterBarProps) {
  return (
    <div className="flex flex-col items-center justify-end gap-2 text-[10px]">
      <div className="text-gray-400 mb-1">{label}</div>
      <img src={iconSrc} alt={label} className="h-28 w-auto" />
      <div className="text-[9px] text-gray-400 leading-tight text-center">
        {voltage}
        <br />
        {current}
      </div>
      {value !== undefined && (
        <div className="text-[9px] text-gray-300 text-center">
          {value.toFixed(1)} kW
        </div>
      )}
    </div>
  )
}

type TempColumnProps = {
  label: string
  icon: string
  temperature: number
  humidity: number
  isCharger?: boolean
}

function TempColumn({ label, icon, temperature, humidity, isCharger }: TempColumnProps) {
  const isSvgIcon = icon.includes('/') || icon.includes('.svg') || icon.length > 3

  return (
    <div className="space-y-3">
      <div className="flex  gap-2">
        {isSvgIcon ? (
          <img src={icon} alt={label} className="w-5 h-5" />
        ) : (
          <span className="text-lg">{icon}</span>
        )}
        <div>
          <div className="text-[10px] text-gray-100 uppercase tracking-wide">
            {label}
          </div>
          <div className="text-sm font-semibold text-gray-100">
            {temperature}° C
          </div>
        </div>
      </div>
      <div className="flex  gap-2">
        <img src={humidityIcon} alt="Humidity" className="w-5 h-5" />
        <div>
          <div className="text-[10px] text-gray-100 uppercase tracking-wide">
            HUMIDITY
          </div>
          <div className="text-sm font-semibold text-gray-100">
            {humidity} %
          </div>
        </div>
      </div>
    </div>
  )
}

type GunTempProps = {
  label: string
  temperature: number
}

function GunTemp({ label, temperature }: GunTempProps) {
  return (
    <div className="flex  gap-2">
      <img src={gun} alt="gun" className="w-5 h-5" />
      <div>
        <div className="text-[10px] text-gray-100 uppercase tracking-wide">
          {label}
        </div>
        <div className="text-sm font-semibold text-gray-100">
          {temperature}° C
        </div>
      </div>
    </div>
  )
}

type GunStatusProps = {
  label: string
  status: string
  highlight?: boolean
}

function GunStatus({ label, status, highlight }: GunStatusProps) {
  return (
    <div className="flex items-center gap-2">
      <img src={gunIcon} alt="gun" />
      <div>
        <div className="text-[10px] text-gray-500 uppercase tracking-wide">
          {label}
        </div>
        <div
          className={`text-sm font-semibold ${highlight ? 'text-[#7CFC6B]' : 'text-gray-100'
            }`}
        >
          {status}
        </div>
      </div>
    </div>
  )
}
