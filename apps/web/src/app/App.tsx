import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Layout } from './Layout';
import { TaskListPage } from '@/pages/TaskListPage';
import { TaskPage } from '@/pages/TaskPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const SettingsPage = lazy(() => import('@/pages/SettingsPage'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<TaskListPage />} />
          <Route path="tasks/:id" element={<TaskPage />} />
          <Route
            path="settings"
            element={
              <Suspense fallback={<p>Загрузка…</p>}>
                <SettingsPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
