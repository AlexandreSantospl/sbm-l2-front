import { MainLayout } from '@/app/layouts/main-layout'
import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_private')({
  component: () => (
    <MainLayout>
      <Outlet />
    </MainLayout>
  ),
})
