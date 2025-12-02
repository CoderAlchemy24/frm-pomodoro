import React, { useEffect, useState, useMemo } from "react";

function polarToCartesian(cx, cy, r, angleDeg) {
  const a = (angleDeg - 90) * Math.PI / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;

  return `M ${start.x} ${start.y}
          A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

    export default function Clock({ selectedColor, time }) {
      const [elapsed, setElapsed] = useState(0)
      const [running, setRunning] = useState(false)
      const [finished, setFinished] = useState(false)
    
      const totalSeconds = useMemo(() => Math.max(1, (time || 0) * 60), [time])
    
      useEffect(() => {
        setElapsed(0)
        setRunning(false)
        setFinished(false)
      }, [totalSeconds])
    
      useEffect(() => {
        if (!running || finished) return
        if (elapsed >= totalSeconds) {
          setFinished(true)
          setRunning(false)
          return
        }
        const id = setInterval(() => {
          setElapsed(prev => prev + 1)
        }, 1000)
        return () => clearInterval(id)
      }, [running, elapsed, finished, totalSeconds])
    
      useEffect(() => {
        if (elapsed >= totalSeconds) {
          setFinished(true)
          setRunning(false)
        }
      }, [elapsed, totalSeconds])
    
      const angle = (elapsed / totalSeconds) * 360
      const d = describeArc(169, 169, 166, 0, angle)
    
      const formatTime = (s) => {
        const m = Math.floor(s / 60)
        const sec = s % 60
        return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
      }
    
      const handleClick = () => {
        if (!running && !finished && elapsed === 0) {
          setRunning(true) // START
        } else if (running && !finished) {
          setRunning(false) // PAUSE
        } else if (!running && !finished && elapsed > 0) {
          setRunning(true) // Continue after PAUSE
        } else if (!running && finished) {
          setElapsed(0)
          setFinished(false)
          setRunning(true) // START
        }
      }
    
      let label = 'START'
      if (running && !finished) label = 'PAUSE'
      else if (!running && !finished && elapsed > 0) label = 'RESTART'
      else if (!running && finished) label = 'START'
      
    
    return(
        <div className="clock">
            <div className="inner" onClick={handleClick}>
                <div className="progress-bar">
                    <svg width="339" height="339" viewBox="0 0 340 340">
                       <path id="arc" d={d}
                         stroke={selectedColor}
                         strokeWidth="8"
                         strokeLinecap="round"
                         fill="none" 
                         />
                        <text id="txt-time"
                            x="169"
                            y="159"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="40"
                             fill={selectedColor}
                          >
                             {formatTime(elapsed)}
                       </text>
                       <text id="txt-pause"
                            x="169"
                            y="229"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="20"
                             fill={selectedColor}
                             tabIndex="0"
                              onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleClick();
                            }
                          }}
                          >
                            {label}
                       </text>
                    </svg>
                </div>
            </div>
        </div>
    )
}