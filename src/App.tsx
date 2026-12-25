import { lazy, Suspense } from 'react'
import { Landing } from './components/Landing'
import { Order } from './components/Order'
import { Sample } from './components/Sample'
import { Answer } from './components/Answer'

/** The configurator carries the 3D engine, so it is only downloaded when a product is opened. */
const Configurator = lazy(() => import('./components/Configurator').then((m) => ({ default: m.Configurator })))

/** Front page by default; `?p=<product>` opens the configurator, `?order` the order page, `?sample` the finish sample request, `?answer` the answer to a quote. */
export function App() {
  const query = new URLSearchParams(window.location.search)
  if (query.has('order')) return <Order />
  if (query.has('sample')) return <Sample />
  if (query.has('answer')) return <Answer />
  if (!query.has('p')) return <Landing />
  return (
    <Suspense fallback={<div className="loading" aria-busy="true" />}>
      <Configurator />
    </Suspense>
  )
}
