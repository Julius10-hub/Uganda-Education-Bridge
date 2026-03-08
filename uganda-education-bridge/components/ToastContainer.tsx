"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useToast } from "@/contexts/ToastContext"

interface ToastState {
  id: string
  type: "success" | "error" | "info" | "warning"
  message: string
}

const toastIcons = {
  success: "✓",
  error: "✕",
  info: "ℹ",
  warning: "⚠",
}

const toastColors = {
  success: "bg-green-100 text-green-800 border-green-300",
  error: "bg-red-100 text-red-800 border-red-300",
  info: "bg-blue-100 text-blue-800 border-blue-300",
  warning: "bg-yellow-100 text-yellow-800 border-yellow-300",
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed top-4 right-4 z-[999] space-y-2 pointer-events-none">
      {toasts.map((toast) => (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={`px-4 py-3 rounded-lg border pointer-events-auto flex items-center gap-3 ${
            toastColors[toast.type]
          }`}
        >
          <span className="text-xl">{toastIcons[toast.type]}</span>
          <span>{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-2 text-lg hover:opacity-70"
          >
            ×
          </button>
        </motion.div>
      ))}
    </div>
  )
}
