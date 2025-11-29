"use client"

import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { useEffect, useRef, useState } from "react"
import { ChatMessage } from "./chat-message"
import { ChatInput } from "./chat-input"
import { Bot, MessageCircle, Headphones, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ChatWindow() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "in_progress"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput("")
  }

  const handleContactOperator = () => {
    alert("Функция связи с оператором будет доступна в ближайшее время!")
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-primary hover:bg-accent transition-all duration-300 shadow-lg flex items-center justify-center z-50 group"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* Chat window */}
      <div
        className={`fixed bottom-24 right-6 w-[380px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-120px)] bg-background rounded-3xl shadow-2xl border border-border flex flex-col overflow-hidden z-40 transition-all duration-300 ${isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {/* Header */}
        <div className="bg-primary px-5 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-primary-foreground">AVIBANK AI</h2>
            <p className="text-xs text-primary-foreground/80">{isLoading ? "Печатает..." : "Онлайн"}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleContactOperator}
            className="text-primary-foreground hover:bg-white/20 rounded-full gap-2"
          >
            <Headphones className="w-4 h-4" />
            <span className="hidden sm:inline">Оператор</span>
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-6">
              <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
                <Bot className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Добро пожаловать!</h3>
              <p className="text-muted-foreground text-sm">
                Я AI-ассистент AVIBANK. Задайте мне любой вопрос, и я постараюсь помочь!
              </p>
            </div>
          ) : (
            messages.map((message) => {
              const textContent = message.parts
                .filter((part): part is { type: "text"; text: string } => part.type === "text")
                .map((part) => part.text)
                .join("")

              return <ChatMessage key={message.id} role={message.role as "user" | "assistant"} content={textContent} />
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <ChatInput value={input} onChange={setInput} onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </>
  )
}
