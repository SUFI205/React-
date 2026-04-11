import { useState, useCallback, useRef } from 'react'
   
function App() {
  const [length, setLength] = useState(12)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [upperAllowed, setUpperAllowed] = useState(true)
  const [lowerAllowed, setLowerAllowed] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)
  const passRef = useRef(null)

  const generatePassword = useCallback(() => {
    let str = ''
    if (lowerAllowed) str += 'abcdefghijklmnopqrstuvwxyz'
    if (upperAllowed) str += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (numberAllowed) str += '0123456789'
    if (charAllowed) str += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    if (!str) return

    let pass = ''
    for (let i = 0; i < length; i++)
      pass += str[Math.floor(Math.random() * str.length)]
    setPassword(pass)
    setCopied(false)
  }, [length, numberAllowed, charAllowed, upperAllowed, lowerAllowed])

  const copyPassword = () => {
    navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getStrength = () => {
    let score = 0
    if (password.length >= 8) score++
    if (password.length >= 14) score++
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    if (score <= 1) return { label: 'Weak', color: 'bg-red-500', bars: 1 }
    if (score <= 2) return { label: 'Fair', color: 'bg-yellow-500', bars: 2 }
    if (score <= 3) return { label: 'Good', color: 'bg-green-500', bars: 3 }
    return { label: 'Strong', color: 'bg-purple-600', bars: 4 }
  }

  const strength = password ? getStrength() : null

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl p-8 shadow-xl border border-gray-800">

        <h1 className="text-2xl font-semibold text-white mb-1">Password Generator</h1>
        <p className="text-sm text-gray-400 mb-6">Create a strong, secure password instantly.</p>

        {/* Password display */}
        <div className="flex items-center gap-3 bg-gray-800 rounded-xl px-4 py-3 mb-6 border border-gray-700">
          <span ref={passRef} className="flex-1 font-mono text-sm text-white break-all min-h-[20px]">
            {password || 'Click generate'}
          </span>
          <button
            onClick={copyPassword}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              copied ? 'bg-green-700 text-green-100' : 'bg-purple-700 text-purple-100 hover:bg-purple-600'
            }`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {/* Length slider */}
        <label className="text-xs text-gray-400 font-medium mb-2 block">Length: {length}</label>
        <input
          type="range" min="4" max="32" value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-purple-600 mb-6"
        />

        {/* Toggles */}
        <p className="text-xs text-gray-400 font-medium mb-3">Include</p>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[
            { label: 'Uppercase', state: upperAllowed, setter: setUpperAllowed },
            { label: 'Lowercase', state: lowerAllowed, setter: setLowerAllowed },
            { label: 'Numbers', state: numberAllowed, setter: setNumberAllowed },
            { label: 'Symbols', state: charAllowed, setter: setCharAllowed },
          ].map(({ label, state, setter }) => (
            <div
              key={label}
              onClick={() => setter(p => !p)}
              className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 cursor-pointer hover:border-gray-600 transition-all"
            >
              <span className="text-sm text-gray-200">{label}</span>
              <div className={`w-9 h-5 rounded-full relative transition-all ${state ? 'bg-purple-600' : 'bg-gray-600'}`}>
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-all ${state ? 'left-4' : 'left-0.5'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Strength */}
        {strength && (
          <div className="flex items-center gap-3 mb-6">
            <div className="flex gap-1">
              {[1,2,3,4].map(i => (
                <div key={i} className={`w-7 h-1.5 rounded-full transition-all ${i <= strength.bars ? strength.color : 'bg-gray-700'}`} />
              ))}
            </div>
            <span className="text-xs text-gray-400">{strength.label}</span>
          </div>
        )}

        <button
          onClick={generatePassword}
          className="w-full bg-purple-700 hover:bg-purple-600 text-white font-medium py-3 rounded-xl transition-all active:scale-95"
        >
          Generate password
        </button>
      </div>
    </div>
  )
}

export default App