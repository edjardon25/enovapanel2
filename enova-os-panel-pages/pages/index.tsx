import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Enova OS Panel</title>
        <meta name="description" content="Minimal Next.js + Tailwind starter (Pages Router)" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <main className="min-h-screen flex items-center justify-center p-6 bg-gray-50 text-gray-900">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Enova OS Panel</h1>
          <p className="mt-3 text-base">Pages Router starter is running ✅</p>
        </div>
      </main>
    </>
  )
}
