import { useEffect, useId, useRef, useState } from 'react'
import spurLogo from './assets/logo.svg'
import { connectionOptions } from './connection-options'

function Header() {
  return (
    <header className="topbar flex items-center justify-between gap-4 border-b border-line bg-white">
      <div className="flex shrink-0 items-center gap-2 text-base font-semibold">
        <img src={spurLogo} width="24" height="24" alt="" />
        <span>Spur</span>
      </div>
      <div className="workspace flex min-w-0 items-center gap-2.5">
        <span className="avatar grid size-8 shrink-0 place-items-center rounded-full bg-brand font-medium text-white" aria-hidden="true">A</span>
        <div className="min-w-0">
          <div className="workspace-name truncate font-medium">Ayushi Gohel</div>
          <div className="workspace-details truncate font-semibold text-muted">Workspace 13852 · Free</div>
        </div>
        <svg className="ml-1 size-3.5 shrink-0 text-muted" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="m4.5 4.75 2.5-2.5 2.5 2.5m-5 4.5L7 11.75l2.5-2.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </header>
  )
}

function StepIndicator({ current, total }) {
  return (
    <div className="step-indicator text-center">
      <div className="mb-2 flex justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span key={index} className={index + 1 === current ? 'step step-current' : 'step'} />
        ))}
      </div>
      <p>Step {current} of {total}</p>
    </div>
  )
}

function CreditCallout() {
  return (
    <aside className="credit-callout mx-auto flex items-center gap-3.5 rounded-2xl border border-line bg-white">
      <span className="gift-tile grid size-9 shrink-0 place-items-center rounded-xl" aria-hidden="true">
        <span className="gift-icon block size-[18px]" />
      </span>
      <div>
        <h2 className="callout-title">Get <span className="tabular-nums">₹100</span> in free credits</h2>
        <p className="credit-description text-muted">Connect your number and your first messages to customers are on us.</p>
      </div>
    </aside>
  )
}

function ConnectionCard({ option, checked, onChange }) {
  const id = useId()

  return (
    <label className="connection-card relative flex h-full cursor-pointer flex-col items-center rounded-2xl border text-center">
      <input
        type="radio"
        className="sr-only"
        name="whatsapp-connection"
        value={option.id}
        checked={checked}
        onChange={onChange}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
      />
      <span className="card-radio" aria-hidden="true" />
      <img className="card-illustration" src={option.illustration} width="341" height="288" alt="" />
      <span className="card-title" id={`${id}-title`}>{option.title}</span>
      <span className="card-description" id={`${id}-description`}>{option.description}</span>
    </label>
  )
}

function HelpBanner({ onHelp }) {
  return (
    <aside className="help-banner rounded-2xl">
      <div className="flex min-w-0 items-center gap-6">
        <span className="help-icon grid size-7 shrink-0 place-items-center rounded-full font-semibold text-white" aria-hidden="true">?</span>
        <div>
          <h2 className="callout-title">Not sure which option is right for you?</h2>
          <p className="help-description">We're here to help you choose.</p>
        </div>
      </div>
      <button type="button" className="help-button inline-flex shrink-0 items-center gap-1.5 font-medium" onClick={onHelp}>
        Help me choose
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2 7h9.5m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </button>
    </aside>
  )
}

function OnboardingDialog({ title, children, onClose }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog ref={dialogRef} className="onboarding-dialog w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-white p-6" aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId} className="mb-4 text-xl font-semibold">{title}</h2>
      {children}
      <button type="button" className="primary-button mt-6 px-6" onClick={() => dialogRef.current.close()}>Close</button>
    </dialog>
  )
}

export default function App() {
  const [selectedId, setSelectedId] = useState(connectionOptions[0].id)
  const [dialog, setDialog] = useState(null)
  const selectedOption = connectionOptions.find(({ id }) => id === selectedId)

  return (
    <>
      <Header />
      <main className="onboarding mx-auto">
        <StepIndicator current={2} total={3} />
        <div className="intro text-center">
          <h1>Let's connect your WhatsApp</h1>
          <p className="mx-auto text-muted">Choose how you currently use WhatsApp. We'll guide you through the easiest way to connect.</p>
        </div>

        <CreditCallout />

        <form onSubmit={(event) => {
          event.preventDefault()
          setDialog('continue')
        }}>
          <fieldset className="connection-options grid grid-cols-1 gap-6 md:grid-cols-3">
            <legend className="sr-only">How do you currently use WhatsApp?</legend>
            {connectionOptions.map((option) => (
              <ConnectionCard key={option.id} option={option} checked={selectedId === option.id} onChange={() => setSelectedId(option.id)} />
            ))}
          </fieldset>

          <HelpBanner onHelp={() => setDialog('help')} />

          <div className="continue-actions text-center">
            <button className="primary-button continue-button w-full" type="submit">Continue</button>
            <p className="text-muted">Don't worry. We'll guide you through the connection process.</p>
          </div>
        </form>
      </main>

      {dialog === 'help' && (
        <OnboardingDialog title="Help me choose" onClose={() => setDialog(null)}>
          <dl className="space-y-4">
            {connectionOptions.map(({ id, title, description }) => (
              <div key={id}>
                <dt className="font-semibold">{title}</dt>
                <dd className="mt-1 text-sm leading-5 text-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </OnboardingDialog>
      )}
      {dialog === 'continue' && (
        <OnboardingDialog title="Connection option confirmed" onClose={() => setDialog(null)}>
          <p className="font-semibold">{selectedOption.title}</p>
          <p className="mt-2 text-sm leading-5 text-muted">{selectedOption.nextStep}</p>
        </OnboardingDialog>
      )}
    </>
  )
}
