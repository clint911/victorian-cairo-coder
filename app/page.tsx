"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Code, Crown, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function CairoCoder() {
  const [apiKey, setApiKey] = useState("")
  const [isApiKeySet, setIsApiKeySet] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello user, I have served and I shall serve.\n\nGreetings, esteemed developer! I am your Victorian-era Cairo contract scribe. How may I assist you in crafting exquisite smart contracts today?\n\nHello user, I have served and I shall serve.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const savedApiKey = localStorage.getItem("cairo-coder-api-key")
    if (savedApiKey) {
      setApiKey(savedApiKey)
      setIsApiKeySet(true)
    }
  }, [])

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/cairo-chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
          apiKey: apiKey,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response")
      }

      const data = await response.json()

      // Add greeting before and after the response
      const formattedContent = `Hello user, I have served and I shall serve.\n\n${data.content}\n\nHello user, I have served and I shall serve.`

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: formattedContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Hello user, I have served and I shall serve.\n\nI apologize, but I encountered an error while processing your request. Please try again.\n\nHello user, I have served and I shall serve.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Ornate Header */}
      <div className="border-b-4 border-amber-800 bg-gradient-to-r from-amber-900 via-red-900 to-amber-900 shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-4">
            <Crown className="h-8 w-8 text-amber-300" />
            <h1 className="text-4xl font-bold text-amber-100 font-serif tracking-wide">Victorian Cairo Codex</h1>
            <Code className="h-8 w-8 text-amber-300" />
          </div>
          <p className="text-center text-amber-200 mt-2 font-serif italic">
            "Where Elegance Meets Smart Contract Excellence"
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="shadow-2xl border-4 border-amber-800 bg-gradient-to-br from-amber-50 to-orange-100">
          <CardHeader className="bg-gradient-to-r from-amber-800 to-red-800 text-white border-b-4 border-amber-900">
            <CardTitle className="flex items-center justify-center space-x-2 font-serif text-2xl">
              <Sparkles className="h-6 w-6" />
              <span>Distinguished Cairo Contract Parlour</span>
              <Sparkles className="h-6 w-6" />
            </CardTitle>
          </CardHeader>

          <CardContent className="p-0">
            {!isApiKeySet ? (
              // API Key Input Section
              <div className="p-8 bg-gradient-to-br from-amber-50 to-orange-100 border-b-4 border-amber-800">
                <div className="max-w-md mx-auto">
                  <div className="text-center mb-6">
                    <Crown className="h-12 w-12 text-amber-700 mx-auto mb-4" />
                    <h3 className="text-2xl font-serif font-bold text-amber-900 mb-2">Enter Your Royal API Key</h3>
                    <p className="text-amber-700 font-serif italic">
                      Please provide your Cairo Coder API key to begin your distinguished coding journey
                    </p>
                  </div>
                  <div className="space-y-4">
                    <Input
                      type="password"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="Your Cairo Coder API Key..."
                      className="border-2 border-amber-600 focus:border-amber-800 bg-white font-serif text-amber-900 placeholder:text-amber-600"
                    />
                    <Button
                      onClick={() => {
                        if (apiKey.trim()) {
                          setIsApiKeySet(true)
                          localStorage.setItem("cairo-coder-api-key", apiKey)
                        }
                      }}
                      disabled={!apiKey.trim()}
                      className="w-full bg-gradient-to-r from-amber-700 to-red-700 hover:from-amber-800 hover:to-red-800 text-white border-2 border-amber-800 shadow-lg font-serif"
                    >
                      <Sparkles className="h-4 w-4 mr-2" />
                      Begin Royal Coding Session
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Chat Messages */}
                <ScrollArea className="h-96 p-6 bg-gradient-to-b from-amber-25 to-orange-25">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
                      >
                        <div
                          className={cn(
                            "max-w-[80%] rounded-lg p-4 shadow-lg border-2",
                            message.role === "user"
                              ? "bg-gradient-to-br from-amber-600 to-red-600 text-white border-amber-700"
                              : "bg-gradient-to-br from-amber-100 to-orange-100 text-amber-900 border-amber-300",
                          )}
                        >
                          <div className="font-serif">
                            {message.role === "assistant" && message.content.includes("```") ? (
                              <div>
                                <div className="mb-2 text-sm font-semibold text-amber-800">
                                  Generated Cairo Contract:
                                </div>
                                <pre className="bg-slate-800 text-green-400 p-3 rounded text-sm overflow-x-auto border border-amber-400">
                                  <code>{message.content.replace(/```cairo\n?|```/g, "")}</code>
                                </pre>
                              </div>
                            ) : (
                              <p className="whitespace-pre-wrap">{message.content}</p>
                            )}
                          </div>
                          <div
                            className={cn(
                              "text-xs mt-2 opacity-70",
                              message.role === "user" ? "text-amber-100" : "text-amber-700",
                            )}
                          >
                            {message.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gradient-to-br from-amber-100 to-orange-100 text-amber-900 border-2 border-amber-300 rounded-lg p-4 shadow-lg">
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-amber-800"></div>
                            <span className="font-serif italic">Crafting your exquisite contract...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="border-t-4 border-amber-800 bg-gradient-to-r from-amber-100 to-orange-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-xs text-amber-700 font-serif italic">API Key: ••••••••{apiKey.slice(-4)}</div>
                    <Button
                      onClick={() => {
                        setIsApiKeySet(false)
                        setApiKey("")
                        localStorage.removeItem("cairo-coder-api-key")
                      }}
                      variant="outline"
                      size="sm"
                      className="border-amber-600 text-amber-700 hover:bg-amber-100 font-serif text-xs"
                    >
                      Change Key
                    </Button>
                  </div>
                  <div className="flex space-x-4">
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Describe your desired Cairo contract with Victorian eloquence..."
                      className="flex-1 border-2 border-amber-600 focus:border-amber-800 bg-white font-serif text-amber-900 placeholder:text-amber-600"
                      disabled={isLoading}
                    />
                    <Button
                      onClick={sendMessage}
                      disabled={isLoading || !input.trim()}
                      className="bg-gradient-to-r from-amber-700 to-red-700 hover:from-amber-800 hover:to-red-800 text-white border-2 border-amber-800 shadow-lg font-serif px-6"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Dispatch
                    </Button>
                  </div>
                  <p className="text-xs text-amber-700 mt-2 font-serif italic text-center">
                    Press Enter to send your distinguished request to the Cairo scribes
                  </p>
                </div>
              </>
            )}
          </CardContent>

          {/* Decorative Footer */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-amber-800 font-serif">
              <div className="w-16 h-px bg-amber-600"></div>
              <Crown className="h-4 w-4" />
              <span className="text-sm italic">Est. in the Digital Victorian Era</span>
              <Crown className="h-4 w-4" />
              <div className="w-16 h-px bg-amber-600"></div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
