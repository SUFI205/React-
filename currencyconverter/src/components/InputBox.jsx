function InputBox({ label, amount, onAmountChange, onCurrencyChange, currencyOptions = [], selectedCurrency = "usd", amountDisabled = false }) {
    return (
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
            <div className="flex justify-between mb-3">
                <label className="text-white/70 text-sm font-medium">{label}</label>
                <label className="text-white/70 text-sm font-medium">Currency Type</label>
            </div>
            <div className="flex items-center gap-4">
                <input
                    type="number"
                    placeholder="0"
                    disabled={amountDisabled}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                    className="w-full bg-transparent text-white text-2xl font-semibold outline-none placeholder-white/30"
                />
                <select
                    value={selectedCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    className="bg-white/20 text-white rounded-xl px-3 py-2 outline-none cursor-pointer border border-white/20 min-w-[90px]"
                >
                    {currencyOptions.map(currency => (
                        <option key={currency} value={currency} className="bg-gray-800 text-white">
                            {currency.toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}

export default InputBox;