import React, { useEffect, useRef } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

export default function QRScanner({ onScanSuccess, onPermissionDenied }) {
  const html5QrCodeRef = useRef(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    const html5QrCode = new Html5Qrcode('qr-reader-admin')
    html5QrCodeRef.current = html5QrCode

    html5QrCode.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 250, height: 250 } },
      (decodedText) => {
        if (!mountedRef.current) return
        html5QrCode.stop()
          .catch(() => {})
          .finally(() => {
            if (mountedRef.current) onScanSuccess(decodedText)
          })
      },
      () => {}, // Per-frame scan errors are expected — ignore
    ).catch((err) => {
      if (mountedRef.current && onPermissionDenied) {
        onPermissionDenied(err)
      }
    })

    return () => {
      mountedRef.current = false
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current.stop()
          .then(() => html5QrCodeRef.current.clear())
          .catch(() => {})
      }
    }
  }, [])

  return (
    <div className="relative w-full" style={{ maxWidth: 320, margin: '0 auto' }}>
      {/* html5-qrcode mounts the video into this div */}
      <div id="qr-reader-admin" style={{ width: '100%' }} />

      {/* Coral scan frame overlay */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 250,
          height: 250,
          border: '3px solid #E8593C',
          borderRadius: 8,
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        {/* Animated scan line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: 2,
            background: 'rgba(232,89,60,0.8)',
            animation: 'scanLine 1.5s linear infinite',
          }}
        />
      </div>
    </div>
  )
}
