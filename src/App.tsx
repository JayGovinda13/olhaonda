import { lazy } from 'react'
import { createBrowserRouter, RouterProvider, type RouteObject } from 'react-router'
import { AuthProvider } from './auth/AuthProvider'
import { FEATURES, HAS_COMMUNITY } from './config/env'
import { AccessGate } from './components/community/AccessGate'
import { Layout } from './layout/Layout'
import ForecastPage from './pages/ForecastPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import RouteError from './pages/RouteError'

// Fórum e fotos carregam sob demanda: a previsão abre mais rápido.
const ForumPage = lazy(() => import('./pages/forum/ForumPage'))
const ThreadPage = lazy(() => import('./pages/forum/ThreadPage'))
const PhotosPage = lazy(() => import('./pages/photos/PhotosPage'))
const SessionPage = lazy(() => import('./pages/photos/SessionPage'))
const SellPage = lazy(() => import('./pages/photos/SellPage'))
const PurchasesPage = lazy(() => import('./pages/photos/PurchasesPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const RulesPage = lazy(() => import('./pages/RulesPage'))
const GuiaPage = lazy(() => import('./pages/GuiaPage'))
const GuiaArtigoPage = lazy(() => import('./pages/GuiaArtigoPage'))
const SpotForumPage = lazy(() => import('./pages/forum/SpotForumPage'))
const SignUpPage = lazy(() => import('./pages/SignUpPage'))
const MySpotsPage = lazy(() => import('./pages/MySpotsPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const AdminPage = lazy(() => import('./pages/AdminPage'))
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'))
const UnsubscribePage = lazy(() => import('./pages/UnsubscribePage'))

// Rotas desligadas no ambiente (ex.: fórum e fotos em produção) nem entram no roteador.
const routes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: 'pico/:id', element: <ForecastPage /> },
  { path: 'privacidade', element: <PrivacyPage /> },
  { path: 'sobre', element: <AboutPage /> },
  { path: 'regras', element: <RulesPage /> },
  { path: 'descadastrar', element: <UnsubscribePage /> },
  { path: 'guia', element: <GuiaPage /> },
  { path: 'guia/:slug', element: <GuiaArtigoPage /> },
  ...(FEATURES.forum
    ? [
        // leitura aberta; criar tópico, responder, denunciar e favoritar pedem conta (a tela pede entrar ou criar conta)
        { path: 'forum', element: <ForumPage /> },
        { path: 'forum/:id', element: <ThreadPage /> },
        { path: 'pico/:id/forum', element: <SpotForumPage /> },
      ]
    : []),
  // conta, favoritos e alertas existem onde há comunidade (staging hoje)
  ...(HAS_COMMUNITY
    ? [
        { path: 'cadastro', element: <SignUpPage /> },
        { path: 'meus-picos', element: <AccessGate><MySpotsPage /></AccessGate> },
        { path: 'perfil', element: <ProfilePage /> },
        { path: 'admin', element: <AdminPage /> },
        { path: 'redefinir-senha', element: <ResetPasswordPage /> },
      ]
    : []),
  ...(FEATURES.photos
    ? [
        { path: 'fotos', element: <PhotosPage /> },
        { path: 'fotos/sessao/:id', element: <SessionPage /> },
        { path: 'fotos/vender', element: <SellPage /> },
        { path: 'fotos/compras', element: <PurchasesPage /> },
      ]
    : []),
  // qualquer outro endereço: "página não encontrada" (sem anúncio e fora do índice), em vez de mandar para a home
  { path: '*', element: <NotFoundPage /> },
]

const router = createBrowserRouter([{ element: <Layout />, children: [{ errorElement: <RouteError />, children: routes }] }])

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}
