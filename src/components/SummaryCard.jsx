import { AlertCircle, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { formatMoney, matchedItems, order, pendingItems } from '../data/order'

export default function SummaryCard({ onDownload }) {
  const hasPending = pendingItems.length > 0
  return (
    <section aria-labelledby="summary-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 id="summary-title" className="text-lg font-semibold text-slate-900">
        Итого по заявке
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        {hasPending
          ? 'Предварительная стоимость по оценённым позициям'
          : 'Стоимость всех позиций заявки'}
      </p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
          {formatMoney(order.totalKopecks)}
        </span>
        <span className="text-lg font-semibold text-slate-500">₽</span>
      </div>

      {hasPending && (
        <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 ring-1 ring-inset ring-amber-100">
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          <span>
            Итог <strong>не окончательный</strong>: {pendingItems.length} позиция ещё не оценена, её цена уточняется.
            После подбора сумма может измениться.
          </span>
        </div>
      )}

      <dl className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500">Оценённых позиций</dt>
          <dd className="font-medium text-slate-900">
            {matchedItems.length} из {order.totalCount}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500">Ожидает подбора</dt>
          <dd className={`font-medium ${hasPending ? 'text-amber-700' : 'text-emerald-700'}`}>
            {pendingItems.length}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-slate-500">НДС</dt>
          <dd className="text-right text-slate-900">В том числе 20%</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={onDownload}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Скачать счёт PDF
        <ArrowRight size={16} />
      </button>

      <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500">
        <Info size={13} className="mt-0.5 shrink-0" />
        Учебный счёт. Не предназначен для оплаты.
      </p>

      {!hasPending && (
        <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-emerald-700">
          <CheckCircle2 size={13} className="mt-0.5 shrink-0" />
          Все позиции оценены, итог окончательный.
        </p>
      )}
    </section>
  )
}
