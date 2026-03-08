'use client'

import { useEffect, useRef } from 'react'

// Simple polling-based realtime替代方案
// 由于不再使用Supabase，这个hook提供基本的轮询功能
export function useRealtime(table: string, callback: (payload: any) => void, intervalMs: number = 5000) {
  const callbackRef = useRef(callback)
  callbackRef.current = callback
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Simple polling as a replacement for Supabase realtime
    // In a production environment, you might want to implement WebSocket or Server-Sent Events
    
    const poll = async () => {
      try {
        // This is a placeholder - in actual implementation, 
        // you would fetch the latest data from the API
        // The callback is called to allow the component to refresh data
        callbackRef.current({ type: 'polling', table, timestamp: Date.now() })
      } catch (error) {
        console.log(`Polling error for ${table}`)
      }
    }
    
    // Start polling
    intervalRef.current = setInterval(poll, intervalMs)
    
    // Initial call
    poll()
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [table, intervalMs])
}
