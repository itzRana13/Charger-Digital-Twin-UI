import React from 'react'
import { useChargerStatus } from '../hooks/useChargerStatus'
import { useNotifications } from '../hooks/useNotifications'

export default function InfoPanel() {
  const { status } = useChargerStatus('zx200')
  const { notifications } = useNotifications('zx200')
  const activeAlerts = notifications.filter((n) => n.type === 'warning' || n.type === 'error')

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-4">
        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Charger Status</h3>
            <div className="flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${status?.status === 'online' ? 'bg-[#7CFC6B]' : 'bg-red-500'
                  }`}
              />
              <span className="text-xs text-gray-300 capitalize">
                {status?.status || 'Unknown'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Health:</span>
            <span className="text-xs text-white">{status?.health || 'N/A'}</span>
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">Charger Information</h3>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Model" value="ZYNIND-80" />
            <Field label="Serial Number" value="ZYN-DXB-80-2024-01" />
            <Field label="Rated Power" value="80 kW" />
            <Field label="Connector Type" value="CCS2 / CHAdeMO" />
            <Field label="Port Type" value="Dual Gun" />
            <Field label="Installation" value="Floor mount / Outdoor" />
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">Connectivity</h3>
          <div className="space-y-2">
            <ConnectivityItem label="WiFi" status={status?.connectivity?.wifi} />
            <ConnectivityItem label="LAN" status={status?.connectivity?.lan} />
            <ConnectivityItem label="SIM" status={status?.connectivity?.sim} />
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">Weather & Environment</h3>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Weather" value={status?.weather || 'N/A'} />
            <Field label="Temperature" value={`${status?.temperature || 'N/A'}°C`} />
            <Field label="Location" value={status?.location || 'N/A'} />
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">Installation Details</h3>
          <div className="space-y-2">
            <Field label="Location" value="Zynetic HQ, Sheikh Zayed Rd" />
            <Field label="Door No." value="12B" />
            <Field label="Email" value="ops@zynetic.com" />
            <Field label="Phone" value="+971 4 123 4567" />
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">AC Unit Status</h3>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7CFC6B]" />
            <span className="text-xs text-gray-300">Operational</span>
          </div>
          <div className="mt-2">
            <Field label="Temperature" value="45°C" />
          </div>
        </section>

        <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3">
          <h3 className="text-sm font-semibold text-white mb-3">Energy Consumed</h3>
          <div className="text-lg font-semibold text-white">
            {status?.power
              ? `${(status.power.l1 + status.power.l2 + status.power.l3).toFixed(1)} kWh`
              : '62 kWh'}
          </div>
          <div className="mt-2 text-xs text-gray-400">
            Total from L1, L2, L3 phases
          </div>
        </section>

        {activeAlerts.length > 0 && (
          <section className="rounded-xl bg-[#0D111D] border border-[#0D111D] px-4 py-3 lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-3">
              Active Alerts ({activeAlerts.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {activeAlerts.slice(0, 6).map((alert, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded border ${alert.type === 'error'
                      ? 'bg-[#FF5A6533] border-[#E74739]'
                      : 'bg-[#FFD05A33] border-[#FF9500]'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold ${alert.type === 'error' ? 'text-[#E74739]' : 'text-[#FF9500]'
                        }`}
                    >
                      {alert.type === 'error' ? 'ERROR' : 'WARNING'}
                    </span>
                    <span className="text-xs text-gray-300">{alert.time}</span>
                  </div>
                  <div className="text-xs text-white mt-1">{alert.message}</div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

type ConnectivityItemProps = {
  label: string
  status?: boolean
}

function ConnectivityItem({ label, status }: ConnectivityItemProps) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-400">{label}</span>
      <div className="flex items-center gap-2">
        <span
          className={`w-2 h-2 rounded-full ${status ? 'bg-[#7CFC6B]' : 'bg-gray-600'}`}
        />
        <span className="text-xs text-gray-300">
          {status ? 'Connected' : 'Disconnected'}
        </span>
      </div>
    </div>
  )
}

type FieldProps = {
  label: string
  value: string
}

function Field({ label, value }: FieldProps) {
  return (
    <div className="space-y-0.5">
      <div className="text-[10px] uppercase tracking-wide text-gray-500">{label}</div>
      <div className="text-[11px] text-gray-100">{value}</div>
    </div>
  )
}

