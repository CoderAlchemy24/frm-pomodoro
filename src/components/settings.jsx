import React, {useState, useEffect} from "react";

export default function Settings({ durations, onChangeDurations, onSave, onClose  }) {
    
    const [pomodoro, setPomodoro] = useState(durations.pomodoro)
    const [shortBreak, setShortBreak] = useState(durations.short)
    const [longBreak, setLongBreak] = useState(durations.long)

    const [selectedFont, setSelectedFont] = useState('--main-font');
    const [selectedColor, setSelectedColor] = useState('--main-color');

    useEffect(() => {
        setPomodoro(durations.pomodoro)
        setShortBreak(durations.short)
        setLongBreak(durations.long)
      }, [durations])
    
      const clampInt = (v, min, max) =>
        Math.max(min, Math.min(max, parseInt(v || 0, 10)))
    
       const handlePomodoro = (v) => {
        setPomodoro(v)
        onChangeDurations?.({ pomodoro: clampInt(v, 1, 90) })
      }
      const handleShort = (v) => {
        setShortBreak(v)
        onChangeDurations?.({ short: clampInt(v, 1, 30) })
      }
      const handleLong = (v) => {
        setLongBreak(v)
        onChangeDurations?.({ long: clampInt(v, 1, 60) })
      }
    
      const handleSave = () => {
        onSave({
          pomodoro: clampInt(pomodoro, 1, 90),
          short: clampInt(shortBreak, 1, 30),
          long: clampInt(longBreak, 1, 60),
        })
      } 

     const handleFontSelect = (e) => {
      const newFont = e.currentTarget.getAttribute('data-value');
         setSelectedFont(newFont);
            console.log(newFont);
            document.documentElement.style.setProperty('--main-font', newFont);
        
    }


    const handleColorSelect = (e) => {
         const newColor = e.currentTarget.getAttribute('data-value');
         setSelectedColor(newColor);
            console.log(newColor);

            document.documentElement.style.setProperty('--main-color', newColor);
        
    }

    const closeSettings = () => {
        onClose();  
    }   

   
    return(
        <div className="settings">
            <div className="settings-header">
                <h2 className="title">Settings</h2>
                <svg 
                  
                  xmlns="http://www.w3.org/2000/svg" 
                  width="14" height="14"
                  onClick={closeSettings} 
                  tabIndex="0"
                  role="button"
                  aria-label="Close settings"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      closeSettings();
                    }
                  }}
                  
                  >
                    
                    <path fill="#1E213F" fillRule="evenodd" d="M11.95.636l1.414 1.414L8.414 7l4.95 4.95-1.414 1.414L7 8.414l-4.95 4.95L.636 11.95 5.586 7 .636 2.05 2.05.636 7 5.586l4.95-4.95z" opacity=".5"/></svg>
            </div>
            <hr/>
            <h3>Time ( minutes ):</h3>
            <div className="time-inputs-wrapper">
                <div className="time-input-wrp">
                   <label htmlFor="pomodoro-input" className="time-label">pomodoro</label>
                   <input type="number" 
                          id="pomodoro-input" 
                          className="time-input"
                          value={pomodoro} 
                          min={1} max={90}
                          onChange={e => handlePomodoro(e.target.value)}
                           />
                </div>
                <div className="time-input-wrp">
                  <label htmlFor="short-break-input" className="time-label">short break</label>
                  <input type="number" 
                         id="short-break-input" 
                         className="time-input" 
                         min={1} max={30}
                         value={shortBreak} 
                         onChange={e => handleShort(e.target.value)}
                       />
                </div>
                <div className="time-input-wrp">
                  <label htmlFor="long-break-input" className="time-label">long break</label>
                  <input type="number" 
                         id="long-break-input" 
                         className="time-input" 
                         min={1} max={60}
                         value={longBreak} 
                         onChange={e => handleLong(e.target.value)}
                          />  
                </div>
            </div>
          
            <div className="font-inputs-wrapper">
                <p className="subTitle">Font:</p>
            
                <div className="font-btns">
                <button id="font1-btn" className="font-select" data-value="Kumbh Sans"  onClick={handleFontSelect}  >Aa</button>
                <button id="font2-btn" className="font-select" data-value="Roboto Slab" onClick={handleFontSelect}  >Aa</button>
                <button id="font3-btn" className="font-select" data-value="Space Mono"  onClick={handleFontSelect}  >Aa</button>  
                </div>
            </div>

            <div className="color-inputs-wrapper">
                <p className="subTitle">Color:</p>
            
                <div className="color-btns">
                <button id="color1-button" className="color-input" data-value="#70f3f8" onClick={handleColorSelect} >
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                       <path d="M0.707031 5.20709L4.65966 9.15972L13.1123 0.707092" stroke="#161932" strokeWidth="2"/>
                     </svg></button>
                <button id="color2-button" className="color-input" data-value="#f87070" onClick={handleColorSelect} >
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                       <path d="M0.707031 5.20709L4.65966 9.15972L13.1123 0.707092" stroke="#161932" strokeWidth="2"/>
                     </svg></button>
                <button id="color3-button" className="color-input" data-value="#d881f8" onClick={handleColorSelect} >
                    <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                       <path d="M0.707031 5.20709L4.65966 9.15972L13.1123 0.707092" stroke="#161932" strokeWidth="2"/>
                     </svg>
                    </button>  
                </div>
            </div>
            <div className="settings-save-btn-wrapper">
                <button className="settings-save-btn" onClick={handleSave}>Apply</button>
            </div>
        </div>
    )
}   