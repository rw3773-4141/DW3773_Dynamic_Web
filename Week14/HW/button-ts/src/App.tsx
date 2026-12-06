import {useState} from 'react'
import {GoBell, GoCheck, GoTrash} from 'react-icons/go'
import Button from './components/Button'
import Badge from './components/Badge'

const App = () => {
  const [clicks, setClicks] = useState(0)
  const [message, setMessage] = useState('Try the buttons and the clickable badge.')
  const selectBadge = () => setMessage('You selected the info badge.')

  return (
    <main className="mx-auto max-w-2xl space-y-8 px-6 py-10">
      <h1 className="text-3xl font-bold">Buttons and badges</h1>
      <section aria-labelledby="buttons-title" className="space-y-4">
        <h2 id="buttons-title" className="text-xl font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setClicks(clicks + 1)}><GoBell aria-hidden="true" />Buy now</Button>
          <Button variant="secondary" rounded>Secondary</Button>
          <Button variant="danger" onClick={() => setMessage('Delete button clicked.')}><GoTrash aria-hidden="true" />Delete</Button>
          <Button variant="warning" outline rounded>Are you sure?</Button>
          <Button variant="success" outline>Success</Button>
          <Button variant="secondary" disabled>Disabled</Button>
        </div>
        <p role="status" className="text-sm text-gray-600">Button clicks: {clicks}</p>
      </section>
      <section aria-labelledby="badges-title" className="space-y-4">
        <h2 id="badges-title" className="text-xl font-semibold">Badges</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="info" size="sm">New</Badge>
          <Badge variant="success" icon={<GoCheck aria-hidden="true" />} iconLabel="Completed">Saved</Badge>
          <Badge variant="warning" size="lg">Needs review</Badge>
          <Badge variant="info" className="cursor-pointer px-5" role="button" tabIndex={0} onClick={selectBadge} onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              selectBadge()
            }
          }}>Click me</Badge>
        </div>
        <p aria-live="polite" className="text-sm text-gray-600">{message}</p>
      </section>
    </main>
  )
}

export default App
