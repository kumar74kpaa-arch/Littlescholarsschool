
"use client"

import { useState, useRef, useEffect } from "react"
import { preschoolChatbotInquiry } from "@/ai/flows/preschool-chatbot-inquiry"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, X, Send, Loader2, Sparkles, Bot, User } from "lucide-react"

type Message = {
  role: "user" | "bot"
  content: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hello! I'm Sparkling AI, your Little Scholars assistant. How can I help you today?" }
  ])
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMsg = input.trim()
    setInput("")
    setMessages(prev => [...prev, { role: "user", content: userMsg }])
    setLoading(true)

    try {
      const response = await preschoolChatbotInquiry(userMsg)
      setMessages(prev => [...prev, { role: "bot", content: response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: "bot", content: "I'm sorry, I'm having trouble connecting right now. Please try again or contact us directly at 95407 40386!" }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {!isOpen && (
        <Button 
          size="icon" 
          className="h-16 w-16 rounded-full bg-primary shadow-2xl transition-transform hover:scale-110"
          onClick={() => setIsOpen(true)}
        >
          <Sparkles className="h-8 w-8" />
        </Button>
      )}

      {isOpen && (
        <Card className="flex h-[500px] w-[350px] flex-col border-2 border-primary/20 shadow-2xl animate-in slide-in-from-bottom-4 duration-300 sm:w-[400px]">
          <CardHeader className="flex flex-row items-center justify-between border-b bg-primary py-4 text-white">
            <CardTitle className="flex items-center gap-2 font-headline text-lg">
              <Sparkles className="h-6 w-6" /> Sparkling AI
            </CardTitle>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-white hover:bg-white/20" 
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea className="h-full p-4">
              <div className="flex flex-col gap-4">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={`flex items-start gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${msg.role === "user" ? "bg-accent" : "bg-secondary"}`}>
                      {msg.role === "user" ? <User className="h-4 w-4 text-white" /> : <Bot className="h-4 w-4 text-secondary-foreground" />}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-sm ${
                      msg.role === "user" 
                        ? "bg-primary text-white rounded-tr-none" 
                        : "bg-muted text-foreground rounded-tl-none"
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                      <Bot className="h-4 w-4" />
                    </div>
                    <Loader2 className="h-4 w-4 animate-spin" />
                  </div>
                )}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter className="border-t p-4">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex w-full items-center gap-2"
            >
              <Input 
                placeholder="Ask Sparkling AI anything..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="rounded-full border-primary/20"
                disabled={loading}
              />
              <Button size="icon" className="rounded-full shrink-0" disabled={loading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}
