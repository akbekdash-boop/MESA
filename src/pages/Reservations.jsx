import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function generateNext14Days() {
  const days = []
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const today = new Date()
  for (let i = 0; i < 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push({
      key: d.toISOString().split('T')[0],
      dayName: dayNames[d.getDay()],
      date: d.getDate(),
      month: monthNames[d.getMonth()],
      label: `${d.getDate()} ${monthNames[d.getMonth()]}`,
    })
  }
  return days
}

function generateTimeSlots() {
  const slots = []
  // Lunch: 12:00 – 15:00
  for (let h = 12; h < 15; h++) {
    slots.push({ time: `${h}:00`, session: 'Lunch' })
    slots.push({ time: `${h}:30`, session: 'Lunch' })
  }
  slots.push({ time: '15:00', session: 'Lunch' })
  // Dinner: 19:00 – 22:30
  for (let h = 19; h <= 22; h++) {
    slots.push({ time: `${h}:00`, session: 'Dinner' })
    if (h < 22) slots.push({ time: `${h}:30`, session: 'Dinner' })
  }
  slots.push({ time: '22:30', session: 'Dinner' })
  return slots
}

// Mock unavailable slots for realism
const UNAVAILABLE = ['13:00', '13:30', '20:00', '20:30', '21:00']

const DAYS = generateNext14Days()
const TIME_SLOTS = generateTimeSlots()

function ConfirmationCard({ booking, onDone }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center px-4 pb-8">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-mesa-lg fade-in">
        <div className="text-center mb-5">
          <div className="w-16 h-16 rounded-full bg-mesa-teal/10 flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">✓</span>
          </div>
          <h3 className="font-playfair font-semibold text-xl text-mesa-navy">Table Booked!</h3>
          <p className="font-dm text-gray-500 text-sm mt-1">We'll see you at Mesa</p>
        </div>
        <div className="bg-mesa-cream rounded-2xl p-4 space-y-2 mb-5">
          <div className="flex justify-between">
            <span className="font-dm text-sm text-gray-500">Date</span>
            <span className="font-dm text-sm font-semibold text-mesa-navy">{booking.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-dm text-sm text-gray-500">Time</span>
            <span className="font-dm text-sm font-semibold text-mesa-navy">{booking.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-dm text-sm text-gray-500">Guests</span>
            <span className="font-dm text-sm font-semibold text-mesa-navy">{booking.party} {booking.party === 1 ? 'guest' : 'guests'}</span>
          </div>
          {booking.notes && (
            <div className="flex justify-between">
              <span className="font-dm text-sm text-gray-500">Notes</span>
              <span className="font-dm text-sm font-semibold text-mesa-navy text-right max-w-[60%]">{booking.notes}</span>
            </div>
          )}
        </div>
        <button
          onClick={onDone}
          className="w-full py-3.5 bg-mesa-navy text-mesa-cream rounded-2xl font-dm font-semibold active:scale-95"
        >
          Done
        </button>
      </div>
    </div>
  )
}

export default function Reservations() {
  const { user, addReservation, cancelReservation } = useApp()
  const [selectedDay, setSelectedDay] = useState(DAYS[0].key)
  const [selectedTime, setSelectedTime] = useState(null)
  const [partySize, setPartySize] = useState(2)
  const [notes, setNotes] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(null)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)

  const selectedDayObj = DAYS.find(d => d.key === selectedDay)
  const lunchSlots = TIME_SLOTS.filter(s => s.session === 'Lunch')
  const dinnerSlots = TIME_SLOTS.filter(s => s.session === 'Dinner')

  const handleBook = () => {
    if (!selectedTime) return
    const booking = {
      date: `${selectedDayObj.date} ${selectedDayObj.month}`,
      time: selectedTime,
      party: partySize,
      notes: notes.trim(),
    }
    addReservation(booking)
    setShowConfirmation(booking)
  }

  const handleConfirmDone = () => {
    setShowConfirmation(null)
    setSelectedTime(null)
    setNotes('')
  }

  return (
    <div className="page-enter pb-6">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <h1 className="font-playfair italic text-2xl text-mesa-navy">Reserve a Table</h1>
        <p className="font-dm text-sm text-gray-500 mt-0.5">At Mesa, Cascais — The Bey Cook awaits</p>
      </div>

      {/* Upcoming reservation */}
      {user?.upcomingReservation && (
        <div className="mx-5 mb-5 bg-mesa-navy rounded-2xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <p className="font-dm text-white/60 text-xs uppercase tracking-widest mb-2">Upcoming</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-playfair font-semibold text-white text-lg">
                {user.upcomingReservation.date} · {user.upcomingReservation.time}
              </p>
              <p className="font-dm text-white/70 text-sm mt-0.5">
                {user.upcomingReservation.party} {user.upcomingReservation.party === 1 ? 'guest' : 'guests'}
              </p>
            </div>
            {!showCancelConfirm ? (
              <button
                onClick={() => setShowCancelConfirm(true)}
                className="font-dm text-xs text-red-300 font-semibold active:scale-95"
              >
                Cancel
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => setShowCancelConfirm(false)}
                  className="font-dm text-xs text-white/60 font-semibold"
                >
                  Keep
                </button>
                <button
                  onClick={() => { cancelReservation(); setShowCancelConfirm(false) }}
                  className="font-dm text-xs text-red-300 font-semibold"
                >
                  Confirm cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Date picker */}
      <div className="px-5 mb-5">
        <h2 className="font-playfair font-semibold text-mesa-navy mb-3">Choose a date</h2>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {DAYS.map(day => (
            <button
              key={day.key}
              onClick={() => { setSelectedDay(day.key); setSelectedTime(null) }}
              className={`flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-2xl transition-all active:scale-95 ${
                selectedDay === day.key
                  ? 'bg-mesa-coral text-white'
                  : 'bg-white text-mesa-navy shadow-mesa'
              }`}
            >
              <span className="font-dm text-xs font-medium opacity-70">{day.dayName}</span>
              <span className="font-playfair font-bold text-xl leading-tight">{day.date}</span>
              <span className="font-dm text-xs opacity-70">{day.month}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time slots */}
      <div className="px-5 mb-5">
        <h2 className="font-playfair font-semibold text-mesa-navy mb-3">Choose a time</h2>
        <p className="font-dm text-xs text-gray-400 mb-2 uppercase tracking-widest">Lunch</p>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {lunchSlots.map(slot => {
            const unavailable = UNAVAILABLE.includes(slot.time)
            const selected = selectedTime === slot.time
            return (
              <button
                key={slot.time}
                disabled={unavailable}
                onClick={() => setSelectedTime(slot.time)}
                className={`py-2.5 rounded-xl font-dm text-sm font-medium transition-all active:scale-95 ${
                  unavailable
                    ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    : selected
                    ? 'bg-mesa-coral text-white shadow-mesa-card'
                    : 'bg-white text-mesa-navy shadow-mesa'
                }`}
              >
                {slot.time}
              </button>
            )
          })}
        </div>
        <p className="font-dm text-xs text-gray-400 mb-2 uppercase tracking-widest">Dinner</p>
        <div className="grid grid-cols-3 gap-2">
          {dinnerSlots.map(slot => {
            const unavailable = UNAVAILABLE.includes(slot.time)
            const selected = selectedTime === slot.time
            return (
              <button
                key={slot.time}
                disabled={unavailable}
                onClick={() => setSelectedTime(slot.time)}
                className={`py-2.5 rounded-xl font-dm text-sm font-medium transition-all active:scale-95 ${
                  unavailable
                    ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                    : selected
                    ? 'bg-mesa-coral text-white shadow-mesa-card'
                    : 'bg-white text-mesa-navy shadow-mesa'
                }`}
              >
                {slot.time}
              </button>
            )
          })}
        </div>
      </div>

      {/* Party size */}
      <div className="px-5 mb-5">
        <h2 className="font-playfair font-semibold text-mesa-navy mb-3">Party size</h2>
        <div className="flex gap-2 flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7, '8+'].map(n => (
            <button
              key={n}
              onClick={() => setPartySize(n === '8+' ? 8 : n)}
              className={`w-12 h-12 rounded-xl font-dm font-semibold text-sm transition-all active:scale-95 ${
                (n === '8+' ? partySize >= 8 : partySize === n)
                  ? 'bg-mesa-navy text-mesa-cream'
                  : 'bg-white text-mesa-navy shadow-mesa'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Special requests */}
      <div className="px-5 mb-6">
        <h2 className="font-playfair font-semibold text-mesa-navy mb-3">Special requests</h2>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          placeholder="Any dietary requirements or special occasions?"
          rows={3}
          className="w-full bg-white rounded-2xl p-4 font-dm text-sm text-mesa-navy placeholder-gray-400 resize-none shadow-mesa border-0 outline-none focus:ring-2 focus:ring-mesa-coral/30"
        />
      </div>

      {/* CTA */}
      <div className="px-5">
        <button
          onClick={handleBook}
          disabled={!selectedTime}
          className={`w-full py-4 rounded-2xl font-playfair italic text-lg transition-all active:scale-95 border-l-4 border-mesa-coral ${
            selectedTime
              ? 'bg-mesa-navy text-mesa-cream cursor-pointer'
              : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
          }`}
        >
          Book my table
        </button>
        {!selectedTime && (
          <p className="font-dm text-xs text-gray-400 text-center mt-2">Select a date and time to continue</p>
        )}
      </div>

      {/* Confirmation */}
      {showConfirmation && (
        <ConfirmationCard booking={showConfirmation} onDone={handleConfirmDone} />
      )}
    </div>
  )
}
