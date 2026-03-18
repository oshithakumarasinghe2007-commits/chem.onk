"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GitBranch, ArrowRight, Circle } from "lucide-react"

interface MechanismStep {
  step: number
  description: string
  species: string[]
}

interface MechanismDiagramProps {
  reactionType: string
  steps: MechanismStep[]
}

export function MechanismDiagram({ reactionType, steps }: MechanismDiagramProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg text-foreground">
          <GitBranch className="h-5 w-5 text-accent" />
          Reaction Mechanism
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Mechanism flowchart */}
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-2">
            {steps.map((step, index) => (
              <div key={step.step} className="flex items-center gap-2 md:flex-col md:gap-3">
                {/* Step content */}
                <div className="flex flex-1 flex-col items-center">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                    {step.step}
                  </div>
                  <div className="rounded-lg border border-border bg-secondary p-3 text-center">
                    <div className="mb-2 flex flex-wrap justify-center gap-1.5">
                      {step.species.map((species, i) => (
                        <span
                          key={i}
                          className="rounded border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary"
                        >
                          {species}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                
                {/* Arrow (not on last item) */}
                {index < steps.length - 1 && (
                  <div className="flex items-center justify-center px-2 md:hidden">
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Desktop arrows */}
          <div className="absolute top-12 hidden w-full md:flex">
            {steps.slice(0, -1).map((_, index) => (
              <div
                key={index}
                className="flex flex-1 items-center justify-center"
                style={{ marginLeft: index === 0 ? "12.5%" : "0" }}
              >
                <div className="flex items-center gap-1 text-muted-foreground">
                  <div className="h-px w-8 bg-border lg:w-16" />
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-border pt-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
            <span>Intermediate species</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ArrowRight className="h-3 w-3" />
            <span>Electron transfer / Bond formation</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
