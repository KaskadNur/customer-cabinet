import raw from './order.json'

// Нормализация учебных данных в удобную для интерфейса модель.
// Суммы хранятся в копейках, чтобы не терять точность при расчётах.
export const order = {
  number: raw.number,
  paymentStatus: raw.paymentStatus,
  currency: raw.currency,
  totalKopecks: raw.totalKopecks,
  totalCount: raw.totalCount,
  processedCount: raw.processedCount,
  payer: raw.payer,
  invoice: raw.invoice,
  items: raw.items,
  requestedAt: '2026-12-18T10:24:00+03:00',
  manager: 'Анна Смирнова',
  delivery: {
    method: 'Самовывоз со склада',
    address: 'г. Москва, учебный склад, ул. Примерная, 1',
  },
}

export const formatMoney = (kopecks) =>
  new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(kopecks / 100)
    .replace(/\u00a0/g, ' ')

export const formatMoneyShort = (kopecks) =>
  new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(kopecks / 100)

export const formatDate = (iso) =>
  new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))

// Итог по оценённым позициям (проверяем учебный итог).
export const pricedTotal = order.items.reduce(
  (sum, item) => sum + (item.lineTotalKopecks ?? 0),
  0,
)

export const pendingItems = order.items.filter((item) => item.status === 'pending')
export const matchedItems = order.items.filter((item) => item.status === 'matched')

// Счёт должен совпадать с order.json; расхождение подсвечиваем в консоли при разработке.
if (import.meta.env.DEV && pricedTotal !== order.totalKopecks) {
  console.warn('Сумма оценённых позиций не совпадает с итогом из order.json', {
    pricedTotal,
    totalKopecks: order.totalKopecks,
  })
}
