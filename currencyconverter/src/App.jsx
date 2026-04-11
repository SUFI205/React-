import { useState } from 'react'
import InputBox from './components/InputBox'
import useCurrencyInfo from './hooks/usecurrencyinfo'

function App() {
    const [amount, setAmount] = useState(0)
    const [from, setFrom] = useState("usd")
    const [to, setTo] = useState("inr")
    const [convertedAmount, setConvertedAmount] = useState(0)

    const currencyInfo = useCurrencyInfo(from)
    const options = Object.keys(currencyInfo)

    const swap = () => {
        setFrom(to)
        setTo(from)
        setAmount(convertedAmount)
        setConvertedAmount(amount)
    }

    const convert = () => {
        setConvertedAmount(amount * (currencyInfo[to] || 0))
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900 flex items-center justify-center px-4">
            <div className="w-full max-w-md">

                <h1 className="text-3xl font-bold text-white text-center mb-2">Currency Converter</h1>
                <p className="text-white/50 text-center text-sm mb-8">Live exchange rates</p>

                <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 shadow-2xl">

                    <InputBox
                        label="From"
                        amount={amount}
                        currencyOptions={options}
                        selectedCurrency={from}
                        onAmountChange={setAmount}
                        onCurrencyChange={setFrom}
                    />

                    {/* Swap button */}
                    <div className="flex justify-center my-4 relative">
                        <button
                            onClick={swap}
                            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-xl font-medium transition-all active:scale-95 shadow-lg"
                        >
                            ⇅ Swap
                        </button>
                    </div>

                    <InputBox
                        label="To"
                        amount={convertedAmount.toFixed(2)}
                        currencyOptions={options}
                        selectedCurrency={to}
                        onCurrencyChange={setTo}
                        amountDisabled={true}
                    />

                    <button
                        onClick={convert}
                        className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-2xl transition-all active:scale-95 shadow-lg text-lg"
                    >
                        Convert {from.toUpperCase()} to {to.toUpperCase()}
                    </button>

                </div>
            </div>
        </div>
    )
}

export default App