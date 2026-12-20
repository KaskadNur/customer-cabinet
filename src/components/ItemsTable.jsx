import { AlertTriangle, ChevronDown, CornerDownRight, Package } from 'lucide-react'
import { useState } from 'react'
import { formatMoney, order, pendingItems } from '../data/order'

export default function ItemsTable({ statusId }) {
  const pendingVisible = statusId !== 'received' && statusId !== 'processing'
  const [expanded, setExpanded] = useState(null)

  return (
    <section aria-labelledby="items-title" className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
            <Package size={18} />
          </span>
          <div>
            <h2 id="items-title" className="text-lg font-semibold text-slate-900">
              Состав заявки
            </h2>
            <p className="text-sm text-slate-500">
              Ваши позиции и предложенные товары поставщика
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700">
            {order.items.length} позиций
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-inset ring-emerald-100">
            {order.processedCount} подобрано
          </span>
          {order.items.length - order.processedCount > 0 && (
            <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-700 ring-1 ring-inset ring-amber-100">
              {order.items.length - order.processedCount} ожидает подбора
            </span>
          )}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden lg:block">
        <table className="w-full table-fixed text-sm">
          <colgroup>
            <col className="w-9" />
            <col />
            <col className="w-[74px]" />
            <col className="w-[86px]" />
            <col className="w-[100px]" />
            <col className="w-[118px]" />
          </colgroup>
          <thead>
            <tr className="border-b border-slate-100 text-left text-[11px] font-medium uppercase tracking-wide text-slate-500">
              <th scope="col" className="py-3 pl-4 pr-1">#</th>
              <th scope="col" className="px-2 py-3">Позиция и предложенный товар</th>
              <th scope="col" className="px-2 py-3 text-right">Кол-во</th>
              <th scope="col" className="px-2 py-3 text-right">Цена</th>
              <th scope="col" className="px-2 py-3 text-right">Сумма</th>
              <th scope="col" className="px-2 py-3 pr-4">Отгрузка</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <tr key={item.id} className="align-top hover:bg-slate-50/60">
                <td className="py-4 pl-4 pr-1 text-xs text-slate-400">{item.id}</td>
                <td className="px-2 py-4">
                  <p className="font-medium leading-snug text-slate-900 break-words">
                    {item.clientName}
                  </p>
                  {item.supplierName ? (
                    <div className="mt-1.5 flex items-start gap-1 text-[13px] leading-snug text-slate-600">
                      <CornerDownRight size={13} className="mt-0.5 shrink-0 text-slate-400" />
                      <span className="min-w-0 break-words">
                        {item.supplierName}
                        <span className="ml-1 whitespace-nowrap font-mono text-[10px] text-slate-400">
                          {item.supplierSku}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <p className="mt-1.5 flex items-center gap-1 text-[13px] italic text-amber-700">
                      <AlertTriangle size={12} /> Ещё не подобран
                    </p>
                  )}
                </td>
                <td className="px-2 py-4 text-right tabular-nums">
                  <span className="font-medium text-slate-900">{item.quantity}</span>{' '}
                  <span className="text-xs text-slate-500">{item.unit}</span>
                </td>
                <td className="px-2 py-4 text-right text-[13px] tabular-nums text-slate-700">
                  {item.unitPriceKopecks != null ? (
                    `${formatMoney(item.unitPriceKopecks)} ₽`
                  ) : (
                    <span className="text-[11px] font-medium text-amber-700">Уточняется</span>
                  )}
                </td>
                <td className="px-2 py-4 text-right text-[13px] font-semibold tabular-nums text-slate-900">
                  {item.lineTotalKopecks != null ? (
                    `${formatMoney(item.lineTotalKopecks)} ₽`
                  ) : (
                    <span className="text-[11px] font-medium text-amber-700">Не оценено</span>
                  )}
                </td>
                <td className="px-2 py-4 pr-4 text-xs leading-snug text-slate-600">
                  {item.shippingEta ? (
                    item.shippingEta
                  ) : (
                    <span className="text-slate-400">Уточняется</span>
                  )}
                  <span
                    className={`mt-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset ${
                      item.status === 'matched'
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-100'
                        : 'bg-amber-50 text-amber-700 ring-amber-100'
                    }`}
                  >
                    {item.status === 'matched' ? 'Подобрано' : 'Ожидает'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-slate-200 bg-slate-50/80">
              <td colSpan={4} className="py-3 pl-4 pr-2 text-sm font-medium text-slate-600">
                Итог по оценённым позициям
              </td>
              <td className="px-2 py-3 text-right text-[15px] font-bold tabular-nums whitespace-nowrap text-slate-900">
                {formatMoney(order.totalKopecks)} ₽
              </td>
              <td className="px-2 py-3 pr-4 text-[11px] text-slate-500">
                9 из 10 позиций
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="divide-y divide-slate-100 lg:hidden">
        {order.items.map((item) => {
          const open = expanded === item.id
          return (
            <li key={item.id} className="p-4">
              <button
                type="button"
                onClick={() => setExpanded(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-3 text-left"
                aria-expanded={open}
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">Позиция {item.id}</p>
                  <p className="mt-0.5 break-words font-medium text-slate-900">{item.clientName}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.quantity} {item.unit} ·{' '}
                    {item.lineTotalKopecks != null ? `${formatMoney(item.lineTotalKopecks)} ₽` : 'цена уточняется'}
                  </p>
                </div>
                <ChevronDown
                  size={18}
                  className={`mt-1 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
                />
              </button>
              {open && (
                <div className="mt-3 space-y-2 rounded-xl bg-slate-50 p-3 text-sm">
                  <Row label="Предложенный товар" value={item.supplierName ?? 'Ещё не подобран'} sub={item.supplierSku} />
                  <Row label="Количество" value={`${item.quantity} ${item.unit}`} />
                  <Row label="Цена за единицу" value={item.unitPriceKopecks != null ? `${formatMoney(item.unitPriceKopecks)} ₽` : '—'} />
                  <Row label="Сумма по позиции" value={item.lineTotalKopecks != null ? `${formatMoney(item.lineTotalKopecks)} ₽` : '—'} bold />
                  <Row label="Срок отгрузки" value={item.shippingEta ?? 'Уточняется'} />
                  <Row label="Статус" value={item.status === 'matched' ? 'Подобрано' : 'Ожидает подбора'} />
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {pendingVisible && pendingItems.length > 0 && (
        <div className="border-t border-slate-100 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-inset ring-amber-100">
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
            <p>
              <strong>«{pendingItems[0].clientName}»</strong> пока ожидает подбора и не включена в итог{' '}
              {formatMoney(order.totalKopecks)} ₽. После подбора цена и общий итог могут измениться,
              счёт будет переоформлен.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

function Row({ label, value, sub, bold }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-slate-500">{label}</span>
      <span className={`text-right ${bold ? 'font-semibold text-slate-900' : 'text-slate-800'}`}>
        {value}
        {sub && <span className="ml-1 font-mono text-[11px] text-slate-400">{sub}</span>}
      </span>
    </div>
  )
}
