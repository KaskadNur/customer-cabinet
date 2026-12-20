import { AlertTriangle, Check, Clock, FileText, Info } from 'lucide-react'
import {
  NEEDS_INFO,
  PAYMENT_STATUSES,
  PROCESSING_STAGES,
} from '../data/statuses'
import { order, pendingItems } from '../data/order'

const toneClasses = {
  warning: 'bg-amber-50 text-amber-800 ring-amber-200',
  success: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  info: 'bg-blue-50 text-blue-800 ring-blue-200',
  danger: 'bg-red-50 text-red-800 ring-red-200',
}

export default function StatusPanel({ statusId, paymentStatus }) {
  const needsInfo = statusId === NEEDS_INFO.id
  const currentIndex = needsInfo
    ? PROCESSING_STAGES.findIndex((s) => s.id === 'processing')
    : PROCESSING_STAGES.findIndex((s) => s.id === statusId)
  const current = PROCESSING_STAGES[currentIndex]
  const next = PROCESSING_STAGES[currentIndex + 1]
  const payment = PAYMENT_STATUSES[paymentStatus]

  const headline = needsInfo
    ? 'Нужно уточнение по заявке'
    : statusId === 'received'
      ? 'Заявка получена'
      : statusId === 'completed'
        ? 'Заявка завершена'
        : current.label

  const subline = needsInfo
    ? 'Менеджеру не хватает данных, чтобы завершить подбор. Проверьте сообщение ниже.'
    : statusId === 'completed'
      ? 'Все этапы пройдены. Спасибо, что работаете с нами.'
      : next
        ? `Следующий этап: ${next.label.toLowerCase()}.`
        : current.description

  const progress = needsInfo
    ? 35
    : ((currentIndex + 1) / PROCESSING_STAGES.length) * 100

  return (
    <section
      aria-labelledby="status-title"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                needsInfo ? 'bg-red-100 text-red-600' : 'bg-blue-600 text-white'
              }`}
            >
              {needsInfo ? <AlertTriangle size={20} /> : <Clock size={20} />}
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Статус обработки
              </p>
              <h2 id="status-title" className="mt-0.5 text-lg font-semibold text-slate-900 sm:text-xl">
                {headline}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">{subline}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${
                toneClasses[needsInfo ? 'danger' : 'info']
              }`}
            >
              <FileText size={13} />
              Заявка № {order.number}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${toneClasses[payment.tone]}`}
              title="Статус оплаты ведётся отдельно от обработки заявки"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {payment.label}
            </span>
          </div>
        </div>

        {needsInfo && (
          <div className="mt-4 flex gap-2.5 rounded-xl bg-red-50 p-3 text-sm text-red-800 ring-1 ring-inset ring-red-100">
            <Info size={17} className="mt-0.5 shrink-0" />
            <p>
              Уточните, пожалуйста, допустима ли замена позиции{' '}
              <strong>«Тройник DN160/110 45°»</strong> на аналог другого производителя.
              Ответьте менеджеру в чате заявки или по почте.
            </p>
          </div>
        )}

        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
            <span>Прогресс обработки</span>
            <span className="font-medium text-slate-700">{Math.round(progress)}%</span>
          </div>
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Прогресс обработки заявки"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                needsInfo ? 'bg-red-400' : 'bg-blue-600'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <ol className="flex flex-wrap gap-x-5 gap-y-3 p-5 sm:p-6">
        {PROCESSING_STAGES.map((stage, index) => {
          const done = !needsInfo && index < currentIndex
          const active = index === currentIndex
          const future = index > currentIndex
          return (
            <li key={stage.id} className="flex min-w-0 items-start gap-2" aria-current={active ? 'step' : undefined}>
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ring-1 ${
                  done
                    ? 'bg-emerald-500 text-white ring-emerald-500'
                    : active
                      ? 'bg-blue-600 text-white ring-blue-600'
                      : 'bg-white text-slate-400 ring-slate-200'
                }`}
              >
                {done ? <Check size={13} strokeWidth={3} /> : index + 1}
              </span>
              <span
                className={`min-w-0 text-xs leading-snug ${
                  active
                    ? 'font-semibold text-slate-900'
                    : future
                      ? 'text-slate-400'
                      : 'text-slate-600'
                }`}
              >
                {stage.short}
              </span>
            </li>
          )
        })}
      </ol>

      {pendingItems.length > 0 && !needsInfo && (
        <div className="flex items-start gap-2.5 border-t border-amber-100 bg-amber-50/70 px-5 py-3 text-sm text-amber-900 sm:px-6">
          <AlertTriangle size={17} className="mt-0.5 shrink-0" />
          <p>
            {pendingItems.length === 1 ? 'Одна позиция' : `${pendingItems.length} позиции`} ещё
            ожидает подбора поставщиком. Итог по заявке может измениться после её оценки.
          </p>
        </div>
      )}
    </section>
  )
}
