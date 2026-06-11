"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const palletTypes = [
  {
    name: "Standard Plastic Pallet",
    description: "Heavy-duty HDPE pallet for general warehouse and distribution use. Stackable design with four-way entry.",
    image: "/images/pallets/plastic-pallet-standard.jpg",
    specs: ["48\" x 40\"", "Dynamic Load: 2,800 lbs", "Static Load: 8,000 lbs"]
  },
  {
    name: "Orbis Container Pallet",
    description: "Integrated plastic container and pallet system for closed-loop supply chains. Collapsible walls maximize return freight efficiency.",
    image: "/images/pallets/orbis-container-pallet.png",
    specs: ["48\" x 45\"", "Capacity: 1,500 lbs", "Collapsible Design"]
  },
  {
    name: "Nestable Plastic Pallet",
    description: "Space-saving design that nests when empty, reducing return transport costs. Ideal for one-way shipping.",
    image: "/images/pallets/nestable-pallet.jpg",
    specs: ["48\" x 40\"", "Dynamic Load: 2,200 lbs", "9:1 Nesting Ratio"]
  },
  {
    name: "Rackable Plastic Pallet",
    description: "Reinforced structure for use in selective racking systems. Built for ASRS and automated warehouse environments.",
    image: "/images/pallets/rackable-pallet.jpg",
    specs: ["48\" x 40\"", "Racking Load: 2,800 lbs", "ASRS Compatible"]
  },
  {
    name: "Export Plastic Pallet",
    description: "Lightweight design for international shipping. ISPM-15 exempt, no fumigation or heat treatment required.",
    image: "/images/pallets/export-pallet.jpg",
    specs: ["48\" x 40\"", "Weight: 15 lbs", "ISPM-15 Exempt"]
  },
  {
    name: "Hygienic Plastic Pallet",
    description: "Food-grade certified for pharmaceutical, food, and cleanroom environments. Easy to clean and sanitize.",
    image: "/images/pallets/hygienic-pallet.jpg",
    specs: ["48\" x 40\"", "FDA Compliant", "Antimicrobial Option"]
  },
  {
    name: "Custom Steel Pallets",
    description: "Heavy-duty galvanized steel pallets for extreme load requirements and harsh environments. Fully customizable to your specifications.",
    image: "/images/pallets/steel-pallet.jpg",
    specs: ["Custom Sizes", "Capacity: 5,000+ lbs", "Corrosion Resistant"]
  }
]

export function PalletSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [imageCache, setImageCache] = useState<{ [key: string]: boolean }>({})

  // Preload next image
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % palletTypes.length
    const nextImage = palletTypes[nextIndex].image
    
    if (!imageCache[nextImage]) {
      const img = new (typeof window !== 'undefined' ? window.Image : Image)()
      img.onload = () => {
        setImageCache(prev => ({ ...prev, [nextImage]: true }))
      }
      img.src = nextImage
    }
  }, [currentIndex, imageCache])

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % palletTypes.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + palletTypes.length) % palletTypes.length)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const currentPallet = useMemo(() => palletTypes[currentIndex], [currentIndex])

  return (
    <div className="relative">
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="grid md:grid-cols-2">
          {/* Image Section */}
          <div className="relative aspect-square md:aspect-[4/3] flex items-center justify-center p-4 bg-muted/30">
            <div className="relative w-full h-full max-w-[400px] max-h-[400px] mx-auto">
              <Image
                src={currentPallet.image}
                alt={currentPallet.name}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                quality={90}
                placeholder="empty"
                loading="eager"
              />
            </div>
            
            {/* Navigation Arrows */}
            <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  prevSlide()
                  setIsAutoPlaying(false)
                }}
                className="h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border-border hover:bg-background pointer-events-auto"
                aria-label="Previous pallet"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => {
                  nextSlide()
                  setIsAutoPlaying(false)
                }}
                className="h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border-border hover:bg-background pointer-events-auto"
                aria-label="Next pallet"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            {/* Slide Counter */}
            <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium">
              {currentIndex + 1} / {palletTypes.length}
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-2">
              Plastic Pallet
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {currentPallet.name}
            </h3>
            <p className="text-muted-foreground text-base sm:text-lg mb-6">
              {currentPallet.description}
            </p>
            
            {/* Specs */}
            <div className="space-y-2 mb-6">
              {currentPallet.specs.map((spec, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 text-sm text-foreground"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {spec}
                </div>
              ))}
            </div>

            {/* Dot Indicators */}
            <div className="flex gap-2">
              {palletTypes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex 
                      ? "w-8 bg-accent" 
                      : "w-2 bg-border hover:bg-muted-foreground"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="mt-4 grid grid-cols-7 gap-2">
        {palletTypes.map((pallet, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
              index === currentIndex 
                ? "border-accent" 
                : "border-transparent hover:border-border"
            }`}
            aria-label={`View ${pallet.name}`}
          >
            <Image
              src={pallet.image}
              alt={pallet.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 16vw, 8vw"
              quality={75}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
