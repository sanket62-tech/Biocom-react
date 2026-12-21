import { APP_NAME } from '@/constants'
import { ENV } from '@/config/env'

// App shell: compose providers and routes here (see src/app/).
function App() {
  return (
    <main>
      <h1>{APP_NAME}</h1>
      <p>Mode: {ENV.MODE}</p>
    </main>
  )
}

export default App
