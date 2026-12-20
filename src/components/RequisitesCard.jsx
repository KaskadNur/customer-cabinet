import { Building2, Mail, MapPin, Phone, User } from 'lucide-react'
import { order } from '../data/order'

export default function RequisitesCard() {
  const p = order.payer
  return (
    <section id="requisites" aria-labelledby="req-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Реквизиты покупателя
          </p>
          <h2 id="req-title" className="mt-0.5 text-lg font-semibold text-slate-900">
            {p.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Плательщик по заявке № {order.number}
          </p>
        </div>
        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
          Учебные данные
        </span>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
        <div className="flex items-start gap-2.5">
          <User size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <dt className="text-xs text-slate-500">Контактное лицо</dt>
            <dd className="truncate font-medium text-slate-900">Иван Петров</dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Building2 size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <dt className="text-xs text-slate-500">ИНН / КПП</dt>
            <dd className="font-mono text-slate-900">
              {p.inn} / {p.kpp}
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5 sm:col-span-2">
          <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <dt className="text-xs text-slate-500">Юридический адрес</dt>
            <dd className="text-slate-900">{p.address}</dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Mail size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <dt className="text-xs text-slate-500">Электронная почта</dt>
            <dd className="truncate text-blue-600">
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Phone size={16} className="mt-0.5 shrink-0 text-slate-400" />
          <div className="min-w-0">
            <dt className="text-xs text-slate-500">Телефон</dt>
            <dd className="text-slate-900">+7 (000) 000-00-00</dd>
          </div>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-slate-500">
        {p.note} Реквизиты нужны для выставления счёта; при обнаружении ошибки
        сообщите менеджеру до оплаты.
      </p>
    </section>
  )
}
