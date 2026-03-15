
"use client"

import { useState } from "react"
import { suggestActivity, ParentActivitySuggesterOutput } from "@/ai/flows/parent-activity-suggester"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, Lightbulb } from "lucide-react"

const availablePrograms = ["Playgroup", "Nursery", "Kindergarten", "Home Tuition"]

export default function ActivitySuggestor() {
  const [age, setAge] = useState(3)
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>(["Playgroup"])
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ParentActivitySuggesterOutput | null>(null)

  const handleSuggest = async () => {
    setLoading(true)
    try {
      const output = await suggestActivity({
        childAge: age,
        programsOffered: selectedPrograms
      })
      setResult(output)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const toggleProgram = (program: string) => {
    setSelectedPrograms(prev => 
      prev.includes(program) 
        ? prev.filter(p => p !== program) 
        : [...prev, program]
    )
  }

  return (
    <section id="activity" className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-headline text-3xl font-bold text-primary sm:text-4xl">AI Learning Lab</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Get personalized activity ideas based on your child's age and interests.
          </p>
        </div>
        
        <div className="mx-auto max-w-4xl grid gap-8 lg:grid-cols-2">
          <Card className="border-2 border-primary/20 shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Activity Planner</CardTitle>
              <CardDescription>Tell us about your little scholar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between font-bold">
                  <label>Child's Age</label>
                  <span className="text-primary">{age} Years</span>
                </div>
                <Slider 
                  value={[age]} 
                  onValueChange={(v) => setAge(v[0])} 
                  max={10} 
                  step={1} 
                  className="py-4"
                />
              </div>

              <div className="space-y-4">
                <label className="font-bold">Interested Programs</label>
                <div className="grid grid-cols-2 gap-4">
                  {availablePrograms.map(p => (
                    <div key={p} className="flex items-center space-x-2">
                      <Checkbox 
                        id={p} 
                        checked={selectedPrograms.includes(p)} 
                        onCheckedChange={() => toggleProgram(p)} 
                      />
                      <label htmlFor={p} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {p}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={handleSuggest} 
                className="w-full bg-primary h-12 text-lg font-bold" 
                disabled={loading || selectedPrograms.length === 0}
              >
                {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Lightbulb className="mr-2 h-5 w-5" />}
                Generate Ideas
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {result ? (
              <Card className="border-2 border-secondary h-full shadow-lg animate-in fade-in slide-in-from-right-4 duration-500">
                <CardHeader>
                  <CardTitle className="font-headline text-primary flex items-center gap-2">
                    Suggested for Your Child
                  </CardTitle>
                  <CardDescription className="italic">"{result.reasoning}"</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {result.activityIdeas.map((idea, i) => (
                      <li key={i} className="flex gap-3 bg-white p-4 rounded-xl shadow-sm border border-secondary/20">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold">
                          {i + 1}
                        </div>
                        <span className="text-sm leading-relaxed">{idea}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-[2.5rem] border-4 border-dashed border-muted p-12 text-center text-muted-foreground">
                <Lightbulb className="mb-4 h-16 w-16 opacity-20" />
                <p className="text-lg">Fill in the details and hit generate to see magic!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
