import { useEffect, useRef, useState } from 'react'
import { content as c } from './content.js'

// One page, one column, top to bottom.
// name -> bio -> read more -> ministry -> personal -> newsletter -> contact
export default function App() {
  const path = window.location.pathname
    .replace(/\/index\.html$/, '')
    .replace(/\/+$/, '')
  if (path.endsWith('/newsletter')) return <NewsletterPage />

  const [open, setOpen] = useState(false)

  // Anchor links such as nobukichiwata.xyz/#newsletter land straight on
  // that section. React renders after the browser looks for the anchor,
  // so scroll to it once the page exists.
  useEffect(() => {
    if (!window.location.hash) return
    const target = document.querySelector(window.location.hash)
    if (target) target.scrollIntoView()
  }, [])

  return (
    <main className="page">
      <h1>{c.name}</h1>
      <p className="bio">{c.bio}</p>

      {open &&
        c.readMore.map((line, i) => (
          <p className="bio" key={i}>
            {line}
          </p>
        ))}
      <button
        className="read-more"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {open ? 'read less' : 'read more'}
      </button>

      {c.linkGroups.map((group) => (
        <section key={group.heading}>
          <h2>{group.heading}</h2>
          <ul className="links">
            {group.links.map((link) => (
              <li key={link.label}>
                <a href={link.url}>{link.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section id="newsletter">
        <h2>{c.newsletterHeading}</h2>
        <p className="bio">{c.newsletterText}</p>
        <BeehiivEmbed />
      </section>

      <section id="contact">
        <h2>{c.contactHeading}</h2>
        <p className="bio">{c.contactText}</p>
        <ContactForm />
      </section>
    </main>
  )
}

function NewsletterPage() {
  return (
    <main className="page">
      <h1>
        <a className="site-title-link" href="/">
          {c.name}
        </a>
      </h1>

      <section>
        <h2>{c.newsletterHeading}</h2>
        <p className="bio">{c.newsletterText}</p>
        <BeehiivEmbed />
      </section>
    </main>
  )
}

// Beehiiv embed. The script is beehiiv's own embed helper, loaded once.
// The iframe is the subscribe form itself, styled in beehiiv to match
// this page, so signup finishes here instead of on beehiiv's site.
function BeehiivEmbed() {
  useEffect(() => {
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://subscribe-forms.beehiiv.com/embed.js'
    document.body.appendChild(script)
    return () => script.remove()
  }, [])

  return (
    <div className="beehiiv-embed-wrap">
      <iframe
        src={c.beehiivFormUrl}
        className="beehiiv-embed"
        title="newsletter signup"
        frameBorder="0"
        scrolling="no"
        style={{
          width: '100%',
          height: '46px',
          margin: 0,
          borderRadius: '0px',
          backgroundColor: 'transparent',
          boxShadow: 'none',
          maxWidth: '100%',
        }}
      />
    </div>
  )
}

// Spam layers, in order:
// 1. Honeypot field (_gotcha). People never see it. Bots fill every field,
//    and Formspree silently ignores any submission where it has a value.
// 2. Time trap. A real person needs a few seconds to write a message.
//    Anything submitted almost instantly gets a fake success and is dropped.
// 3. Formspree server side: Formshield spam filter, reCAPTCHA, and domain
//    restriction to nobukichiwata.xyz, all switched on in form settings.
// The page itself never exposes an email address.
function ContactForm() {
  const [status, setStatus] = useState('idle')
  const renderedAt = useRef(Date.now())

  async function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    // Time trap: too fast to be a person writing a message.
    if (Date.now() - renderedAt.current < 3000) {
      setStatus('sent')
      form.reset()
      return
    }

    if (!c.formspreeFormId) {
      setStatus('not-ready')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(
        `https://formspree.io/f/${c.formspreeFormId}`,
        {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' },
        },
      )
      if (response.ok) {
        setStatus('sent')
        form.reset()
        renderedAt.current = Date.now()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input
        type="text"
        name="name"
        placeholder="name"
        aria-label="name"
        autoComplete="name"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="email"
        aria-label="email"
        autoComplete="email"
        required
      />
      <textarea
        name="message"
        placeholder="message"
        aria-label="message"
        required
        minLength={10}
      />
      {/* Honeypot. Hidden from sight, screen readers, and keyboard. */}
      <div className="honeypot" aria-hidden="true">
        <label>
          leave this field empty
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <input type="hidden" name="_subject" value="message from nobukichiwata.xyz" />
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'sending' : 'send'}
      </button>
      {status === 'sent' && (
        <p className="form-status">thanks. your message is on its way.</p>
      )}
      {status === 'error' && (
        <p className="form-status">
          something went wrong. please try again, or reach out on instagram.
        </p>
      )}
      {status === 'not-ready' && (
        <p className="form-status">
          this form is not connected yet. please reach out on instagram.
        </p>
      )}
    </form>
  )
}
