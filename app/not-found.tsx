import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="notfound-page">
      <section className="block">
        <div className="container">
          <div className="card card--narrow">
            <div className="card__text">
              <h1>404 — Page Not Found</h1>
              <p>Sorry, the page you are looking for does not exist.</p>
              <Link href="/" className="button">
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
