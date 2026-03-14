import React, { useState, useEffect } from 'react'
import QRScanner from '../components/QRScanner'
import { TIERS, getTierForUser } from '../data/rewards'

// ─── Hardcoded staff accounts ─────────────────────────────────────────────────
const STAFF_ACCOUNTS = [
  { username: 'mesa_staff', password: 'bey2024',   role: 'staff' },
  { username: 'mesa_admin', password: 'admin2024', role: 'admin' },
]

// ─── Mock customer (Sara) ─────────────────────────────────────────────────────
const MOCK_SARA = {
  userId: 'sara_001',
  name: 'Sara',
  tier: 'Friend',
  points: 387,
  visits: 6,
  mesaCards: [
    { id: 'sandwich', name: '10 × Any Sandwich', total: 10, remaining: 7 },
  ],
}

// ─── Shared styles ─────────────────────────────────────────────────────────────
const inputStyle = {
  width: '100%',
  minHeight: 56,
  background: '#FFFFFF',
  borderRadius: 16,
  border: 'none',
  padding: '0 16px',
  fontFamily: "'DM Sans', sans-serif",
  fontSize: 15,
  color: '#1B2F6E',
  outline: 'none',
  boxShadow: '0 2px 12px rgba(27,47,110,0.08)',
  boxSizing: 'border-box',
}

const navyBtn = {
  width: '100%',
  minHeight: 56,
  background: '#1B2F6E',
  color: '#FDF0E6',
  borderRadius: 16,
  border: 'none',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  fontSize: 16,
  cursor: 'pointer',
}

const coralBtn = {
  width: '100%',
  minHeight: 56,
  background: '#E8593C',
  color: '#FFFFFF',
  borderRadius: 16,
  border: 'none',
  fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600,
  fontSize: 16,
  cursor: 'pointer',
}

function Label({ children }) {
  return (
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: '#1B2F6E', marginBottom: 6 }}>
      {children}
    </p>
  )
}

function Muted({ children, style }) {
  return (
    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#9B8E85', ...style }}>
      {children}
    </p>
  )
}

// ─── Tier badge ───────────────────────────────────────────────────────────────
function TierPill({ tier }) {
  const bg = tier === 'Family' ? '#F2A623' : tier === 'Friend' ? '#1D9E75' : '#B0A898'
  return (
    <span style={{
      background: bg, color: '#FFF', borderRadius: 20,
      padding: '2px 10px', fontSize: 12,
      fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
    }}>
      {tier}
    </span>
  )
}

// ─── Customer card ────────────────────────────────────────────────────────────
function CustomerCard({ customer, lookupMethod }) {
  return (
    <div style={{ background: '#FFF', borderRadius: 20, padding: 16, boxShadow: '0 2px 16px rgba(27,47,110,0.08)', marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 20, color: '#1B2F6E', margin: 0 }}>
          {customer.name}
        </p>
        {lookupMethod === 'qr' && (
          <span style={{ background: '#1D9E75', color: '#FFF', fontSize: 11, padding: '3px 9px', borderRadius: 20, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
            Scanned via QR
          </span>
        )}
        {lookupMethod === 'manual' && (
          <span style={{ background: '#B0A898', color: '#FFF', fontSize: 11, padding: '3px 9px', borderRadius: 20, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>
            Manual lookup
          </span>
        )}
      </div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <TierPill tier={customer.tier} />
        <Muted style={{ margin: 0 }}>{customer.points} pts · {customer.visits} visits</Muted>
      </div>
    </div>
  )
}

// ─── Login screen ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const account = STAFF_ACCOUNTS.find(a => a.username === username && a.password === password)
    if (!account) {
      setError('Incorrect username or password.')
      return
    }
    sessionStorage.setItem('mesa_staff_session', JSON.stringify(account))
    onLogin(account)
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: '40px 20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: '#1B2F6E', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', color: '#FDF0E6', fontSize: 24 }}>م</span>
        </div>
        <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 24, color: '#1B2F6E', margin: 0 }}>Staff login</p>
        <Muted>Mesa by The Bey Cook</Muted>
      </div>

      <div>
        <Label>Username</Label>
        <input style={inputStyle} value={username} onChange={e => setUsername(e.target.value)} placeholder="mesa_staff" autoComplete="username" />
      </div>
      <div>
        <Label>Password</Label>
        <input style={inputStyle} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
      </div>
      {error && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#E8593C', margin: 0 }}>{error}</p>}
      <button type="submit" style={navyBtn}>Log in</button>
    </form>
  )
}

// ─── Admin home ───────────────────────────────────────────────────────────────
function AdminHome({ onScanQR, onPhoneLookup }) {
  return (
    <div style={{ padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 22, color: '#1B2F6E', margin: 0 }}>Log a customer order</p>
      <Muted>Identify the customer first</Muted>

      <button onClick={onScanQR} style={coralBtn}>
        📷 Scan customer QR
      </button>
      <button onClick={onPhoneLookup} style={{ ...navyBtn, background: '#FFF', color: '#1B2F6E', border: '2px solid #1B2F6E' }}>
        📞 Enter phone number
      </button>
    </div>
  )
}

// ─── QR scanner screen ────────────────────────────────────────────────────────
function ScannerScreen({ onCustomerFound, onCancel }) {
  const [error, setError] = useState('')
  const [permissionDenied, setPermissionDenied] = useState(false)

  const handleScan = (text) => {
    if (!text.startsWith('MESA:')) {
      setError('Invalid QR — ask customer to open the Mesa app')
      return
    }
    onCustomerFound(MOCK_SARA, 'qr')
  }

  const handlePermissionDenied = () => {
    setPermissionDenied(true)
  }

  if (permissionDenied) {
    return (
      <div style={{ padding: 20 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#1B2F6E', marginBottom: 16 }}>
          Camera access denied. Use phone number lookup instead.
        </p>
        <button onClick={onCancel} style={{ ...navyBtn, background: '#E8593C' }}>
          Switch to phone lookup
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px 20px 24px' }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 20, color: '#1B2F6E', marginBottom: 16, margin: '0 0 16px' }}>
        Scan customer QR
      </p>

      <QRScanner onScanSuccess={handleScan} onPermissionDenied={handlePermissionDenied} />

      {error && (
        <div style={{ marginTop: 12, background: '#FFF0EE', borderRadius: 12, padding: '10px 14px' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#E8593C', margin: 0 }}>{error}</p>
        </div>
      )}

      <Muted style={{ textAlign: 'center', marginTop: 12 }}>Point camera at customer's app screen</Muted>

      <button onClick={onCancel} style={{ background: 'none', border: 'none', color: '#9B8E85', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, marginTop: 16, display: 'block', margin: '16px auto 0', cursor: 'pointer' }}>
        Cancel
      </button>
    </div>
  )
}

// ─── Phone lookup screen ──────────────────────────────────────────────────────
function PhoneLookupScreen({ onCustomerFound, onCancel }) {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')

  const handleLookup = () => {
    const digits = phone.replace(/\s/g, '').replace('+351', '')
    if (!digits.startsWith('9')) {
      setError('No account found. Ask the customer to sign up on the app.')
      return
    }
    onCustomerFound(MOCK_SARA, 'manual')
  }

  return (
    <div style={{ padding: '20px 20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 20, color: '#1B2F6E', margin: 0 }}>
        Phone number lookup
      </p>
      <div>
        <Label>Customer phone number</Label>
        <div style={{ display: 'flex', alignItems: 'center', background: '#FFF', borderRadius: 16, boxShadow: '0 2px 12px rgba(27,47,110,0.08)', overflow: 'hidden' }}>
          <span style={{ padding: '0 12px', color: '#9B8E85', fontFamily: "'DM Sans', sans-serif", fontSize: 15, whiteSpace: 'nowrap' }}>+351</span>
          <input
            style={{ ...inputStyle, boxShadow: 'none', borderRadius: 0, paddingLeft: 0 }}
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="9XX XXX XXX"
            type="tel"
          />
        </div>
      </div>
      {error && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#E8593C', margin: 0 }}>{error}</p>}
      <button onClick={handleLookup} style={coralBtn}>Look up</button>
      <button onClick={onCancel} style={{ background: 'none', border: 'none', color: '#9B8E85', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
        Cancel
      </button>
    </div>
  )
}

// ─── Log order screen ─────────────────────────────────────────────────────────
function LogOrderScreen({ customer, lookupMethod, onSuccess, role }) {
  const [amount, setAmount] = useState('')
  const [markVisit, setMarkVisit] = useState(true)
  const [useMesaCard, setUseMesaCard] = useState(false)
  const [selectedCard, setSelectedCard] = useState('')
  const [adjAmount, setAdjAmount] = useState('')
  const [adjReason, setAdjReason] = useState('Compensation')
  const [adjOpen, setAdjOpen] = useState(false)

  const tierDef = TIERS.find(t => t.name === customer.tier) || TIERS[0]
  const multiplier = tierDef.multiplierValue
  const parsedAmount = parseFloat(amount) || 0
  const earnedPts = Math.round(parsedAmount * multiplier)

  const handleLog = () => {
    if (!amount || parsedAmount <= 0) return
    const newPts = customer.points + earnedPts
    const newVisits = markVisit ? customer.visits + 1 : customer.visits
    onSuccess({
      ...customer,
      points: newPts,
      visits: newVisits,
    }, earnedPts)
  }

  const handleAdjustment = () => {
    const adjPts = parseInt(adjAmount) || 0
    if (adjPts === 0) return
    onSuccess({
      ...customer,
      points: customer.points + adjPts,
    }, adjPts, true, adjReason)
  }

  return (
    <div style={{ padding: '20px 20px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <CustomerCard customer={customer} lookupMethod={lookupMethod} />

      {/* Order amount */}
      <div>
        <Label>Order amount</Label>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', fontFamily: "'DM Sans', sans-serif", color: '#1B2F6E', fontWeight: 600, fontSize: 20 }}>€</span>
          <input
            style={{ ...inputStyle, paddingLeft: 32, fontSize: 20, fontWeight: 600 }}
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>
        {parsedAmount > 0 && (
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#1D9E75', marginTop: 6, fontWeight: 600 }}>
            This will earn {earnedPts} pts ({tierDef.multiplier} tier rate)
          </p>
        )}
      </div>

      {/* Mark as visit */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FFF', borderRadius: 16, padding: '14px 16px', boxShadow: '0 2px 12px rgba(27,47,110,0.08)' }}>
        <div>
          <Label>Mark as visit</Label>
          <Muted>Increments visit count by 1</Muted>
        </div>
        <input
          type="checkbox"
          checked={markVisit}
          onChange={e => setMarkVisit(e.target.checked)}
          style={{ width: 20, height: 20, accentColor: '#1B2F6E', cursor: 'pointer' }}
        />
      </div>

      {/* Mesa card toggle */}
      {customer.mesaCards?.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#FFF', borderRadius: 16, padding: '14px 16px', boxShadow: '0 2px 12px rgba(27,47,110,0.08)' }}>
            <div>
              <Label>Mesa Card use</Label>
              <Muted>Deduct 1 use from a bundle</Muted>
            </div>
            <button
              onClick={() => setUseMesaCard(!useMesaCard)}
              style={{
                width: 48, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: useMesaCard ? '#1B2F6E' : '#D1C9C2', position: 'relative', transition: 'background 0.2s',
              }}
            >
              <span style={{
                position: 'absolute', top: 2, width: 20, height: 20, borderRadius: 10, background: '#FFF',
                transition: 'left 0.2s', left: useMesaCard ? 26 : 2,
                boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
          {useMesaCard && (
            <select
              value={selectedCard}
              onChange={e => setSelectedCard(e.target.value)}
              style={{ ...inputStyle, marginTop: 8 }}
            >
              <option value="">Select a Mesa Card</option>
              {customer.mesaCards.map(c => (
                <option key={c.id} value={c.id}>{c.name} — {c.remaining} uses left</option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* Log button */}
      <button
        onClick={handleLog}
        disabled={!amount || parsedAmount <= 0}
        style={{ ...coralBtn, opacity: (!amount || parsedAmount <= 0) ? 0.5 : 1, cursor: (!amount || parsedAmount <= 0) ? 'not-allowed' : 'pointer' }}
      >
        Log points
      </button>

      {/* Manual adjustment — admin only */}
      {role === 'admin' && (
        <div style={{ borderTop: '1px solid #E8DDD5', paddingTop: 16 }}>
          <button
            onClick={() => setAdjOpen(!adjOpen)}
            style={{ background: 'none', border: 'none', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, color: '#9B8E85', cursor: 'pointer', padding: 0 }}
          >
            {adjOpen ? '▲' : '▼'} Manual adjustment
          </button>

          {adjOpen && (
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <Label>Points amount (positive or negative)</Label>
                <input
                  style={inputStyle}
                  type="number"
                  value={adjAmount}
                  onChange={e => setAdjAmount(e.target.value)}
                  placeholder="-50 or +100"
                />
              </div>
              <div>
                <Label>Reason</Label>
                <select value={adjReason} onChange={e => setAdjReason(e.target.value)} style={inputStyle}>
                  <option>Compensation</option>
                  <option>Event bonus</option>
                  <option>Error correction</option>
                  <option>Challenge award</option>
                  <option>Other</option>
                </select>
              </div>
              <button onClick={handleAdjustment} style={coralBtn}>Apply adjustment</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Success screen ───────────────────────────────────────────────────────────
function SuccessScreen({ customer, ptsAdded, isAdjustment, adjReason, onReset }) {
  return (
    <div style={{ padding: '60px 20px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ width: 72, height: 72, borderRadius: 36, background: '#1D9E75', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
        <span style={{ color: '#FFF', fontSize: 32 }}>✓</span>
      </div>
      <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: 22, color: '#1B2F6E', margin: '0 0 8px' }}>
        {ptsAdded >= 0 ? `+${ptsAdded}` : ptsAdded} pts added to {customer.name}
      </p>
      {isAdjustment && adjReason && (
        <Muted style={{ marginBottom: 8 }}>Reason: {adjReason}</Muted>
      )}
      <Muted style={{ marginBottom: 4 }}>New balance: {customer.points} pts</Muted>
      <Muted>Visits: {customer.visits}</Muted>

      <button onClick={onReset} style={{ ...coralBtn, marginTop: 40 }}>
        Log another order
      </button>
    </div>
  )
}

// ─── Main Admin component ─────────────────────────────────────────────────────
export default function Admin() {
  const [staffSession, setStaffSession] = useState(() => {
    try {
      const s = sessionStorage.getItem('mesa_staff_session')
      return s ? JSON.parse(s) : null
    } catch {
      return null
    }
  })

  const [screen, setScreen] = useState('home') // 'home' | 'scanner' | 'phone' | 'order' | 'success'
  const [customer, setCustomer] = useState(null)
  const [lookupMethod, setLookupMethod] = useState(null)
  const [successData, setSuccessData] = useState(null)

  const handleLogin = (account) => setStaffSession(account)

  const handleLogout = () => {
    sessionStorage.removeItem('mesa_staff_session')
    setStaffSession(null)
    setScreen('home')
    setCustomer(null)
  }

  const handleCustomerFound = (c, method) => {
    setCustomer(c)
    setLookupMethod(method)
    setScreen('order')
  }

  const handleSuccess = (updatedCustomer, ptsAdded, isAdjustment = false, adjReason = '') => {
    setCustomer(updatedCustomer)
    setSuccessData({ ptsAdded, isAdjustment, adjReason })
    setScreen('success')
  }

  const handleReset = () => {
    setScreen('home')
    setCustomer(null)
    setLookupMethod(null)
    setSuccessData(null)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#1B2F6E', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 0 24px' }}>
      <div style={{
        width: '100%',
        maxWidth: 430,
        background: '#FDF0E6',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        borderTop: '4px solid #E8593C',
        boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
      }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', background: '#FDF0E6', borderBottom: '1px solid #F0E0D0' }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 16, color: '#1B2F6E', margin: 0 }}>
            Mesa — Staff
          </p>
          {staffSession && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8E85' }}>
                {staffSession.username} · {staffSession.role}
              </span>
              <button
                onClick={handleLogout}
                style={{ background: 'none', border: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#E8593C', fontWeight: 600, cursor: 'pointer' }}
              >
                Log out
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {!staffSession ? (
            <LoginScreen onLogin={handleLogin} />
          ) : screen === 'home' ? (
            <AdminHome
              onScanQR={() => setScreen('scanner')}
              onPhoneLookup={() => setScreen('phone')}
            />
          ) : screen === 'scanner' ? (
            <ScannerScreen
              onCustomerFound={handleCustomerFound}
              onCancel={() => setScreen('home')}
            />
          ) : screen === 'phone' ? (
            <PhoneLookupScreen
              onCustomerFound={handleCustomerFound}
              onCancel={() => setScreen('home')}
            />
          ) : screen === 'order' ? (
            <LogOrderScreen
              customer={customer}
              lookupMethod={lookupMethod}
              onSuccess={handleSuccess}
              role={staffSession.role}
            />
          ) : screen === 'success' ? (
            <SuccessScreen
              customer={customer}
              ptsAdded={successData.ptsAdded}
              isAdjustment={successData.isAdjustment}
              adjReason={successData.adjReason}
              onReset={handleReset}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
