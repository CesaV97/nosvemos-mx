import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .trim()
}

export function generateSlug(title) {
  const base = slugify(title)
  const suffix = Math.random().toString(36).substring(2, 7)
  return `${base}-${suffix}`
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date, formatStr = 'dd MMMM yyyy') {
  if (!date) return ''
  const d = new Date(date)
  const months = [
    'enero','febrero','marzo','abril','mayo','junio',
    'julio','agosto','septiembre','octubre','noviembre','diciembre'
  ]
  const day = d.getDate()
  const month = months[d.getMonth()]
  const year = d.getFullYear()
  return `${day} de ${month} de ${year}`
}

export function getWhatsAppUrl(phone, message) {
  const clean = phone.replace(/\D/g, '')
  const full = clean.startsWith('52') ? clean : `52${clean}`
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`
}
