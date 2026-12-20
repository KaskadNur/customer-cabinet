import { Download, FileText, ShieldCheck } from 'lucide-react'
import { order } from '../data/order'

export default function InvoiceCard({ onDownload }) {
  return (
    <section id="invoice" aria-labelledby="invoice-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
          <FileText size={19} />
        </span>
        <div className="min-w-0">
          <h2 id="invoice-title" className="text-lg font-semibold text-slate-900">
            Счёт на оплату
          </h2>
          <p className="text-sm text-slate-500">№ {order.invoice.number}</p>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Учебный PDF-счёт по заявке № {order.number}. Его можно скачать и открыть в любом
        PDF-просмотрщике.
      </p>

      <button
        type="button"
        onClick={onDownload}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <Download size={16} />
        Скачать PDF-счёт
      </button>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
        <ShieldCheck size={15} className="mt-0.5 shrink-0 text-slate-400" />
        <span>{order.invoice.note} Все реквизиты в документе вымышленные.</span>
      </div>
    </section>
  )
}
