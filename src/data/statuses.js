// Статусная модель заявки.
// Процесс обработки заявки и статус оплаты намеренно разделены:
// подбор товаров и выставление счёта не означают, что счёт оплачен.

export const PROCESSING_STAGES = [
  {
    id: 'received',
    label: 'Заявка получена',
    short: 'Получена',
    description: 'Заявка зарегистрирована в учётной системе.',
  },
  {
    id: 'processing',
    label: 'В обработке',
    short: 'Обработка',
    description: 'Менеджер проверяет состав заявки и реквизиты.',
  },
  {
    id: 'sourcing',
    label: 'Подбор товаров',
    short: 'Подбор',
    description: 'Мы подбираем товары поставщиков под ваши позиции.',
  },
  {
    id: 'offer_ready',
    label: 'Предложение готово',
    short: 'Предложение',
    description: 'Все позиции оценены, можно проверить предложение.',
  },
  {
    id: 'invoiced',
    label: 'Счёт выставлен',
    short: 'Счёт',
    description: 'Счёт сформирован и доступен для скачивания.',
  },
  {
    id: 'shipping',
    label: 'Отгрузка',
    short: 'Отгрузка',
    description: 'Товар готовится к отгрузке или уже передан перевозчику.',
  },
  {
    id: 'completed',
    label: 'Завершено',
    short: 'Завершено',
    description: 'Заявка закрыта.',
  },
]

export const PAYMENT_STATUSES = {
  unpaid: {
    label: 'Счёт не оплачен',
    tone: 'warning',
    description: 'Оплата по счёту ещё не поступила.',
  },
  paid: {
    label: 'Оплачено',
    tone: 'success',
    description: 'Оплата по счёту получена.',
  },
  partial: {
    label: 'Частично оплачено',
    tone: 'info',
    description: 'Поступила часть суммы по счёту.',
  },
}

// Состояние «требует уточнения» — исключение, а не этап линейного процесса.
export const NEEDS_INFO = {
  id: 'needs_info',
  label: 'Требует уточнения',
  tone: 'danger',
}

export const DEMO_PROCESSING_STATES = [
  'received',
  'processing',
  'sourcing',
  'offer_ready',
  'invoiced',
  'shipping',
  'completed',
  'needs_info',
]
