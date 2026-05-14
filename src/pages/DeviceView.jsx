import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

const API_BASE = import.meta.env.VITE_API_URL || 'https://YOUR_BACKEND_URL'

const fields = [
  { label: 'اسم الجهاز', key: 'deviceName' },
  { label: 'كود الجهاز', key: 'deviceCode' },
  { label: 'القسم', key: 'department' },
  { label: 'الماركة', key: 'brand' },
  { label: 'الشركة', key: 'supplierCompany' },
  { label: 'تاريخ التركيب', key: 'installationDate' },
  { label: 'الحالة', key: 'currentStatus' },
  { label: 'آخر عطل', key: 'lastFault' },
  { label: 'آخر صيانة', key: 'lastMaintenance' },
]

function DeviceView() {
  const { code } = useParams()
  const [device, setDevice] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function fetchDevice() {
      setLoading(true)
      try {
        const res = await fetch(`${API_BASE}/device/${code}`)
        if (!res.ok) throw new Error('Not found')
        const data = await res.json()
        if (!cancelled) setDevice(data)
      } catch {
        if (!cancelled) setDevice(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchDevice()

    return () => { cancelled = true }
  }, [code])

  if (loading) return <Loading />
  if (!device) return <ErrorState />

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <div className="icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </div>
          <h1>{device.deviceName}</h1>
        </div>
        <div className="card-body">
          {fields.map(({ label, key }) => (
            <div className="field" key={key}>
              <span className="label">{label}</span>
              <span className="value">{device[key] || '—'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DeviceView
