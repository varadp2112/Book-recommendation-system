"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Heart, BookOpen } from "lucide-react"

interface BookCardProps {
  book: {
    id: number
    title: string
    author: string
    genre: string
    rating: number
    year: number
    description: string
    mood: string[]
    cover: string
  }
  onAddToFavorites: (id: number) => void
  index: number
}

export function BookCard({ book, onAddToFavorites, index }: BookCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group"
    >
      <Card className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300 h-full overflow-hidden">
        <div className="relative">
          <img
            src={book.cover || "/placeholder.svg"}
            alt={book.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          <div className="absolute top-2 right-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onAddToFavorites(book.id)}
              className="bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm"
            >
              <Heart className="w-4 h-4" />
            </Button>
          </div>

          <div className="absolute bottom-2 left-2 right-2">
            <div className="flex items-center justify-between">
              <Badge className="bg-purple-600/80 text-white backdrop-blur-sm">
                <Star className="w-3 h-3 mr-1" />
                {book.rating}
              </Badge>
              <Badge variant="outline" className="border-white/50 text-white backdrop-blur-sm">
                {book.year}
              </Badge>
            </div>
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          <div>
            <h3 className="font-bold text-white text-lg mb-1 line-clamp-2">{book.title}</h3>
            <p className="text-gray-300 text-sm">by {book.author}</p>
          </div>

          <div className="flex flex-wrap gap-1">
            <Badge variant="outline" className="text-xs border-purple-400 text-purple-300">
              {book.genre}
            </Badge>
            {book.mood.slice(0, 2).map((mood) => (
              <Badge
                key={mood}
                variant="secondary"
                className="text-xs bg-gradient-to-r from-purple-500/20 to-blue-500/20"
              >
                {mood}
              </Badge>
            ))}
          </div>

          <p className="text-gray-400 text-sm line-clamp-3">{book.description}</p>

          <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all duration-300">
            <BookOpen className="w-4 h-4 mr-2" />
            Add to Reading List
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
