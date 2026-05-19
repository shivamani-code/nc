"use client"
import React, { useEffect, useRef } from "react"

let tvScriptLoadingPromise: Promise<void> | null = null

export function TradingViewChart({ symbol }: { symbol: string }) {
  const onLoadScriptRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    onLoadScriptRef.current = createWidget

    if (!tvScriptLoadingPromise) {
      tvScriptLoadingPromise = new Promise((resolve) => {
        const script = document.createElement("script")
        script.id = "tradingview-widget-loading-script"
        script.src = "https://s3.tradingview.com/tv.js"
        script.type = "text/javascript"
        script.onload = () => resolve()
        document.head.appendChild(script)
      })
    }

    tvScriptLoadingPromise.then(() => onLoadScriptRef.current && onLoadScriptRef.current())

    return () => {
      onLoadScriptRef.current = null
    }

    function createWidget() {
      if (document.getElementById("tradingview_chart") && "TradingView" in window) {
        new (window as any).TradingView.widget({
          autosize: true,
          symbol: `BINANCE:${symbol}USDT`,
          interval: "15", // 15 minute candles
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1", // 1 = candles, 2 = line, 3 = area
          locale: "en",
          enable_publishing: false,
          backgroundColor: "rgba(0, 0, 0, 0)", // Transparent background for glassmorphism
          gridColor: "rgba(255, 255, 255, 0.05)",
          hide_top_toolbar: false, // Show timeframes
          hide_legend: false,
          save_image: false,
          toolbar_bg: "rgba(0, 0, 0, 0)",
          container_id: "tradingview_chart",
        })
      }
    }
  }, [symbol])

  return (
    <div className="tradingview-widget-container h-full w-full rounded-2xl overflow-hidden glass-card border border-white/5 relative z-10">
      <div id="tradingview_chart" className="h-full w-full" />
    </div>
  )
}
