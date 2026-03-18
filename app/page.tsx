"use client"

import { useState } from "react"
import { ReactionInput } from "@/components/reaction-input"
import { ReactionResult, type ReactionData } from "@/components/reaction-result"
import { MechanismDiagram } from "@/components/mechanism-diagram"
import { Atom, FlaskConical, Microscope, Zap } from "lucide-react"

interface MechanismStep {
  step: number
  description: string
  species: string[]
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [reactionData, setReactionData] = useState<ReactionData | null>(null)
  const [mechanismSteps, setMechanismSteps] = useState<MechanismStep[]>([])
  const [error, setError] = useState<string | null>(null)

  const handlePredict = async (reactants: string) => {
    setIsLoading(true)
    setReactionData(null)
    setMechanismSteps([])
    setError(null)
    
    try {
      const response = await fetch('/api/predict-reaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reactants }),
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to predict reaction')
      }
      
      if (data.reaction) {
        setReactionData(data.reaction)
        setMechanismSteps(data.mechanism?.map((m: { step: number; description: string; species: string }) => ({
          ...m,
          species: [m.species],
        })) || [])
      }
    } catch (err) {
      console.error("Prediction failed:", err)
      setError(err instanceof Error ? err.message : 'Failed to predict reaction')
      setReactionData({
        balancedEquation: "Unable to predict reaction",
        reactionType: "synthesis",
        reactants: [reactants],
        products: [],
        conditions: "Please check your input format and try again",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex-1">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Atom className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">ChemPredict</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Documentation
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              API
            </a>
            <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              About
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border px-4 py-16 text-center md:py-24">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-3.5 w-3.5" />
            AI-Powered Chemistry
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Predict Chemical Reactions Instantly
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Enter your reactants and get balanced equations, reaction types, and detailed mechanism diagrams in seconds.
          </p>
        </div>
      </section>

      {/* Input Section */}
      <section className="border-b border-border bg-card/30 px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <ReactionInput onPredict={handlePredict} isLoading={isLoading} />
        </div>
      </section>

      {/* Results Section */}
      {(reactionData || isLoading) && (
        <section className="px-4 py-12">
          <div className="mx-auto max-w-4xl space-y-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full border-4 border-secondary" />
                  <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                </div>
                <p className="text-muted-foreground">Analyzing reaction...</p>
              </div>
            ) : (
              <>
                <ReactionResult data={reactionData} />
                {mechanismSteps.length > 0 && reactionData && (
                  <MechanismDiagram
                    reactionType={reactionData.reactionType}
                    steps={mechanismSteps}
                  />
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* Features Section */}
      {!reactionData && !isLoading && (
        <section className="px-4 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-12 text-center text-2xl font-semibold text-foreground">
              Powerful Chemistry Tools
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              <FeatureCard
                icon={<FlaskConical className="h-6 w-6" />}
                title="Balanced Equations"
                description="Automatically balance chemical equations with coefficients calculated using stoichiometry."
              />
              <FeatureCard
                icon={<Zap className="h-6 w-6" />}
                title="Reaction Classification"
                description="Identify reaction types including acid-base, redox, precipitation, and organic reactions."
              />
              <FeatureCard
                icon={<Microscope className="h-6 w-6" />}
                title="Mechanism Diagrams"
                description="Visualize step-by-step reaction mechanisms with intermediate species."
              />
            </div>
          </div>
        </section>
      )}

      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <Atom className="h-4 w-4 text-primary" />
            <span>ChemPredict</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <img 
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/White%20Watermark-VC11gbh2JL5U8ioyPGCCuZBxTPjkax.png" 
              alt="Watermark"
              className="h-16 w-auto opacity-90"
            />
            <p>©OshithaKumarasinghe</p>
          </div>
          <p>Built for chemists, by chemists.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}
