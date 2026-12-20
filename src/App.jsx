import { CheckCircle2, ChevronRight, Clock3, Mail, MessageSquare, Phone } from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import AppHeader from './components/AppHeader'
import DemoControls from './components/DemoControls'
import InvoiceCard from './components/InvoiceCard'
import ItemsTable from './components/ItemsTable'
import RequisitesCard from './components/RequisitesCard'
import StatusPanel from './components/StatusPanel'
import SummaryCard from './components/SummaryCard'
import { formatDate, order, pendingItems } from './data/order'

const nextStepByStatus = {
  received: {
    title: 'Мы уже приняли заявку',
    text: 'Менеджер проверит состав и реквизиты. Действий с вашей стороны пока не требуется.',
  },
  processing: {
    title: 'Менеджер проверяет заявку',
    text: 'Обычно это занимает несколько часов в рабочее время. Мы уведомим вас о результате.',
  },
  sourcing: {
    title: 'Идёт подбор товаров',
    text: 'Мы ищем товары поставщиков под ваши позиции. Одна позиция может быть подобрана позже остальных.',
  },
  offer_ready: {
    title: 'Проверьте предложение',
    text: 'Все позиции оценены. Проверьте состав и сроки, затем скачайте счёт.',
  },
  invoiced: {
    title: 'Скачайте счёт и оплатите',
    text: 'Счёт сформирован. После оплаты отгрузка начнётся в сроки, указанные в позициях.',
  },
  shipping: {
    title: 'Заказ готовится к отгрузке',
    text: 'Мы сообщим трек-номер или время самовывоза, когда товар будет готов.',
  },
  completed: {
    title: 'Заявка завершена',
    text: 'Если нужен закрывающий документ или повторная закупка, напишите менеджеру.',
  },
  needs_info: {
    title: 'Ответьте менеджеру',
    text: 'Уточнение нужно, чтобы завершить подбор. Ответьте по почте или в чате заявки.',
  },
}

export default function App() {
  const [statusId, setStatusId] = useState('invoiced')
  const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus)
  const [toast, setToast] = useState(null)

  const nextStep = nextStepByStatus[statusId] ?? nextStepByStatus.processing

  const handleDownload = useCallback(() => {
    const link = document.createElement('a')
    link.href = `${import.meta.env.BASE_URL}materials/invoice-demo.pdf`
    link.download = `schet-${order.invoice.number}.pdf`
    document.body.appendChild(link)
    link.click()
    link.remove()
    setToast('Счёт скачивается. Файл — учебный, не для оплаты.')
    window.setTimeout(() => setToast(null), 4000)
  }, [])

  const dateLabel = useMemo(() => formatDate(order.requestedAt), [])

  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <AppHeader />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <nav aria-label="Хлебные крошки" className="mb-4 flex items-center gap-1.5 text-xs text-slate-500">
          <a href="#" className="hover:text-slate-800">Заявки</a>
          <ChevronRight size={13} />
          <span className="text-slate-700">Заявка № {order.number}</span>
        </nav>

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Заявка № {order.number}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <span>Создана {dateLabel}</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:inline-block" />
              <span>Менеджер: {order.manager}</span>
            </p>
          </div>
          <a
            href="mailto:manager@example.com"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <Mail size={15} />
            Написать менеджеру
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div className="space-y-5">
            <StatusPanel statusId={statusId} paymentStatus={paymentStatus} />
            <ItemsTable statusId={statusId} />

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Clock3 size={19} />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Что дальше</h2>
                  <p className="mt-1 text-sm font-medium text-slate-800">{nextStep.title}</p>
                  <p className="mt-0.5 text-sm text-slate-600">{nextStep.text}</p>
                </div>
              </div>

              {pendingItems.length > 0 && (
                <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-600">
                  <p className="font-medium text-slate-800">Не ждите неизвестную позицию</p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Позиция «{pendingItems[0].clientName}» не потеряна: она в работе у поставщика.
                    Когда появится цена, мы пришлём обновлённое предложение и новый счёт.
                  </p>
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
                <a href="mailto:manager@example.com" className="flex items-center gap-2 rounded-lg px-2 py-2 text-slate-600 hover:bg-slate-50">
                  <Mail size={15} className="text-slate-400" /> Почта
                </a>
                <a href="tel:+70000000000" className="flex items-center gap-2 rounded-lg px-2 py-2 text-slate-600 hover:bg-slate-50">
                  <Phone size={15} className="text-slate-400" /> Телефон
                </a>
                <a href="#" className="flex items-center gap-2 rounded-lg px-2 py-2 text-slate-600 hover:bg-slate-50">
                  <MessageSquare size={15} className="text-slate-400" /> Чат по заявке
                </a>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20" aria-label="Документы и реквизиты">
            <SummaryCard onDownload={handleDownload} />
            <InvoiceCard onDownload={handleDownload} />
            <RequisitesCard />
            <DemoControls
              statusId={statusId}
              setStatusId={setStatusId}
              paymentStatus={paymentStatus}
              setPaymentStatus={setPaymentStatus}
            />
          </aside>
        </div>
      </main>

      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 АкваСнаб. Учебный прототип кабинета покупателя.</p>
          <p>Все реквизиты и документы вымышленные · Не для реальных платежей</p>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm text-white shadow-lg"
        >
          <CheckCircle2 size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  )
}
