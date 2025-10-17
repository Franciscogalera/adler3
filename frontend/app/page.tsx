import Hero from '@/app/components/tailwindplus/Hero'

export default function Page() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <Hero />

      {/* Additional Components */}
      <div className="container mx-auto py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Weitere Komponenten
            </h2>
          </div>

          <div className="space-y-8">
            {/* Hier kommen weitere TailwindPlus Komponenten */}
            <section className="bg-white rounded-lg border border-gray-200 p-8">
              <h3 className="text-2xl font-semibold mb-4">Komponente 2</h3>
              <p className="text-gray-600">
                Platzhalter für deine zweite TailwindPlus Komponente
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
