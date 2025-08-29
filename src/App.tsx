import { BrowserRouter } from 'react-router-dom'
import { AppRouter } from './router'
import { ErrorBoundary } from './components/common/ErrorBoundary/index'
import { Toaster } from 'react-hot-toast'

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <AppRouter />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App