"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Beaker, Plus, Sparkles } from "lucide-react"

interface ReactionInputProps {
  onPredict: (reactants: string) => void
  isLoading: boolean
}

export function ReactionInput({ onPredict, isLoading }: ReactionInputProps) {
  const [reactant1, setReactant1] = useState("")
  const [reactant2, setReactant2] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (reactant1.trim() && reactant2.trim()) {
      onPredict(`${reactant1.trim()} + ${reactant2.trim()}`)
    }
  }

  const exampleReactions = [
    { r1: "HCl", r2: "NaOH", label: "Acid-Base" },
    { r1: "CH4", r2: "O2", label: "Combustion" },
    { r1: "AgNO3", r2: "NaCl", label: "Precipitation" },
    { r1: "Zn", r2: "H2SO4", label: "Redox" },
    { r1: "C2H4", r2: "Br2", label: "Organic Addition" },
    { r1: "H2", r2: "Cl2", label: "Synthesis" },
  ]

  const setExample = (r1: string, r2: string) => {
    setReactant1(r1)
    setReactant2(r2)
  }

  return (
    <div className="w-full space-y-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div className="relative flex-1 w-full">
            <Beaker className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Reactant 1 (e.g., HCl)"
              value={reactant1}
              onChange={(e) => setReactant1(e.target.value)}
              className="h-12 bg-secondary pl-11 text-base placeholder:text-muted-foreground"
            />
            <span className="absolute -bottom-1 left-3 text-[10px] font-medium text-primary/70">Reactant 1</span>
          </div>
          
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/50">
            <Plus className="h-5 w-5 text-primary" />
          </div>
          
          <div className="relative flex-1 w-full">
            <Beaker className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Reactant 2 (e.g., NaOH)"
              value={reactant2}
              onChange={(e) => setReactant2(e.target.value)}
              className="h-12 bg-secondary pl-11 text-base placeholder:text-muted-foreground"
            />
            <span className="absolute -bottom-1 left-3 text-[10px] font-medium text-primary/70">Reactant 2</span>
          </div>
        </div>
        
        <Button
          type="submit"
          disabled={!reactant1.trim() || !reactant2.trim() || isLoading}
          className="h-12 gap-2 bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Sparkles className="h-4 w-4" />
          {isLoading ? "Predicting..." : "Predict Reaction"}
        </Button>
      </form>
      
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted-foreground">Try:</span>
        {exampleReactions.map((example) => (
          <button
            key={`${example.r1}-${example.r2}`}
            type="button"
            onClick={() => setExample(example.r1, example.r2)}
            className="group rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <span className="font-medium">{example.r1} + {example.r2}</span>
            <span className="ml-1.5 text-xs text-muted-foreground/70 group-hover:text-muted-foreground">
              {example.label}
            </span>
          </button>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">
        AI-powered: Enter ANY two chemical reactants and get balanced equations, reaction types, and mechanisms.
      </p>
    </div>
  )
}
