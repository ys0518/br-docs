import { createFileRoute } from '@tanstack/react-router'
import Homepage from '@/pages/HomePage'

export const Route = createFileRoute('/')({
  component: Homepage,
})
