// Frankfurter's latest ECB reference rate as of 2026-11-27.
const USD_TO_INR_RATE = 93

const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
})

export const convertToRupees = (amount, currency = 'USD') => {
  const numericAmount = Number(amount)

  if (currency === 'INR') {
    return numericAmount
  }

  if (currency === 'USD') {
    return numericAmount * USD_TO_INR_RATE
  }

  throw new Error(`Unsupported currency: ${currency}`)
}

export const formatRupees = (amount) => rupeeFormatter.format(Number(amount))

export const formatPriceInRupees = (amount, currency = 'USD') =>
  formatRupees(convertToRupees(amount, currency))
