import { useState } from 'react'
import { DEMO_PROCESSING_STATES } from '../data/statuses'
import { order } from '../data/order'

export default function DemoControls({ statusId, setStatusId, paymentStatus, setPaymentStatus }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-slate-700">Демо-режим: переключение состояний</p>
        <p className="text-xs text-slate-500">Не является частью реального кабинета</p>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-slate-600">Этап обработки</span>
          <select
            value={statusId}
            onChange={(e) => setStatusId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
          >
            {DEMO_PROCESSING_STATES.map((id) => (
              <option key={id} value={id}>
                {id === 'needs_info' ? 'Требует уточнения' : labelFor(id)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-medium text-slate-600">Статус оплаты</span>
          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
          >
            <option value="unpaid">Счёт не оплачен</option>
            <option value="partial">Частично оплачено</option>
            <option value="paid">Оплачено</option>
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Номер заявки: {order.number} · Менеджер: {order.manager}
      </p>
    </div>
  )
}

function labelFor(id) {
  const map = {
    received: 'Заявка получена',
    processing: 'В обработке',
    sourcing: 'Подбор товаров',
    offer_ready: 'Предложение готово',
    invoiced: 'Счёт выставлен',
    shipping: 'Отгрузка',
    completed: 'Завершено',
  }
  return map[id]
}
