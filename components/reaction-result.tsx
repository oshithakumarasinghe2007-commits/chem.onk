"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FlaskConical, Scale, Zap, Droplets, Leaf, Atom } from "lucide-react"

export interface ReactionData {
  balancedEquation: string
  reactionType: string
  reactants: string[]
  products: string[]
  conditions?: string
  explanation?: string
}

interface ReactionResultProps {
  data: ReactionData | null
}

const reactionTypeConfig: Record<string, { label: string; icon: typeof Droplets; color: string }> = {
  "acid-base": {
    label: "Acid-Base",
    icon: Droplets,
    color: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  },
  redox: {
    label: "Redox",
    icon: Zap,
    color: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  },
  precipitation: {
    label: "Precipitation",
    icon: FlaskConical,
    color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  "organic-addition": {
    label: "Organic Addition",
    icon: Leaf,
    color: "bg-green-500/20 text-green-400 border-green-500/30",
  },
  combustion: {
    label: "Combustion",
    icon: Zap,
    color: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  },
  synthesis: {
    label: "Synthesis",
    icon: Atom,
    color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  },
  decomposition: {
    label: "Decomposition",
    icon: FlaskConical,
    color: "bg-red-500/20 text-red-400 border-red-500/30",
  },
  "single-displacement": {
    label: "Single Displacement",
    icon: Zap,
    color: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  },
  "double-displacement": {
    label: "Double Displacement",
    icon: Atom,
    color: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  },
  neutralization: {
    label: "Neutralization",
    icon: Droplets,
    color: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  },
  polymerization: {
    label: "Polymerization",
    icon: Atom,
    color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
  },
  hydrolysis: {
    label: "Hydrolysis",
    icon: Droplets,
    color: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  },
  oxidation: {
    label: "Oxidation",
    icon: Zap,
    color: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  },
  reduction: {
    label: "Reduction",
    icon: Zap,
    color: "bg-lime-500/20 text-lime-400 border-lime-500/30",
  },
  other: {
    label: "Chemical Reaction",
    icon: Atom,
    color: "bg-gray-500/20 text-gray-400 border-gray-500/30",
  },
}

export function ReactionResult({ data }: ReactionResultProps) {
  if (!data) return null

  const typeConfig = reactionTypeConfig[data.reactionType] || reactionTypeConfig.other
  const TypeIcon = typeConfig.icon

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg text-foreground">
            <Scale className="h-5 w-5 text-primary" />
            Balanced Equation
          </CardTitle>
          <Badge variant="outline" className={`gap-1.5 ${typeConfig.color}`}>
            <TypeIcon className="h-3.5 w-3.5" />
            {typeConfig.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
          <p className="text-center font-mono text-xl font-semibold tracking-wide text-foreground">
            {data.balancedEquation}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Reactants</h4>
            <div className="flex flex-wrap gap-2">
              {data.reactants.map((reactant, i) => (
                <span
                  key={i}
                  className="rounded-md border border-border bg-secondary px-3 py-1.5 font-mono text-sm text-foreground"
                >
                  {reactant}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Products</h4>
            <div className="flex flex-wrap gap-2">
              {data.products.map((product, i) => (
                <span
                  key={i}
                  className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-sm text-primary"
                >
                  {product}
                </span>
              ))}
            </div>
          </div>
        </div>

        {data.conditions && (
          <div className="rounded-md border border-border bg-secondary/50 px-4 py-3">
            <span className="text-sm text-muted-foreground">
              <span className="font-medium">Conditions:</span> {data.conditions}
            </span>
          </div>
        )}

        {data.explanation && (
          <div className="rounded-md border border-primary/20 bg-primary/5 px-4 py-3">
            <span className="text-sm text-foreground">
              <span className="font-medium text-primary">Explanation:</span> {data.explanation}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
