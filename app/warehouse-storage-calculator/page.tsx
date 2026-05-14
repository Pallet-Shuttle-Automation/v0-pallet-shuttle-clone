"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calculator, Building2, Layers, Box, Ruler, ArrowRight, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useState, useEffect } from "react"

const rackingTypes = [
  { label: "Selective Racking (12' Aisle)", density: 0.42, description: "42% density" },
  { label: "Selective Reach (9' Aisle)", density: 0.48, description: "48% density" },
  { label: "Double Deep Racking", density: 0.55, description: "55% density" },
  { label: "VNA (Very Narrow Aisle)", density: 0.54, description: "54% density" },
  { label: "Drive-In Racking", density: 0.65, description: "65% density" },
  { label: "Push Back Racking", density: 0.60, description: "60% density" },
  { label: "Pallet Flow Racking", density: 0.70, description: "70% density" },
  { label: "Pallet Shuttle System", density: 0.85, description: "85% density" },
]

const palletSizes = [
  { label: '48" x 40" (GMA Standard)', width: 48, depth: 40 },
  { label: '42" x 42" (Telecom)', width: 42, depth: 42 },
  { label: '48" x 48" (Drum)', width: 48, depth: 48 },
  { label: '48" x 42" (Chemical)', width: 48, depth: 42 },
  { label: '40" x 40" (Dairy)', width: 40, depth: 40 },
]

const calculatorArticles = [
  {
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system...",
    slug: "how-to-choose-the-right-automated-storage-system",
    date: "Nov 5, 2023",
    image: "/images/news/robotic-warehouse.png"
  },
  {
    title: "Unlock More Storage and Efficiency with a High-Density Pallet Shuttle System",
    excerpt: "The Importance of Efficient Bulk Storage Solutions - Hiring dependable and skilled warehouse forklift drivers...",
    slug: "unlock-more-storage-and-efficiency-with-a-high-density-pallet-shuttle-system",
    date: "Nov 20, 2023",
    image: "/images/news/pallet-shuttle-cart.png"
  },
  {
    title: "Push Back Racking Or Pallet Shuttle Systems? How To Choose",
    excerpt: "Efficient warehouse storage solutions have always been at the forefront of supply chain optimization...",
    slug: "push-back-racking-or-pallet-shuttle-systems-how-to-choose",
    date: "Nov 15, 2023",
    image: "/images/news/pallet-racking-installation.png"
  }
]

export default function StorageCalculatorPage() {
  const [length, setLength] = useState("")
  const [width, setWidth] = useState("")
  const [ceilingHeight, setCeilingHeight] = useState("")
  const [palletHeight, setPalletHeight] = useState("")
  const [rackingTypeIndex, setRackingTypeIndex] = useState(7)
  const [palletSizeIndex, setPalletSizeIndex] = useState(0)

  const [results, setResults] = useState({
    totalSqFt: 0,
    usableSpace: 0,
    palletPositions: 0,
    rackLevels: 0,
    palletsPerThousand: 0,
    cubicFeet: 0,
    budget4D: 0,
    budget4DLite: 0,
    budgetSelective: 0,
    budgetSelectiveReach: 0,
    budgetDoubleDeep: 0,
    budgetPushBack: 0,
    budgetDriveIn: 0,
    budgetPalletFlow: 0,
    budgetVNA: 0,
  })

  // Reverse calculator state (Pallet Position to Space)
  const [reversePalletPositions, setReversePalletPositions] = useState("")
  const [reverseCeilingHeight, setReverseCeilingHeight] = useState("32")
  const [reversePalletHeight, setReversePalletHeight] = useState("48")
  const [reverseRackingTypeIndex, setReverseRackingTypeIndex] = useState(7)
  const [reversePalletSizeIndex, setReversePalletSizeIndex] = useState(0)

  const [reverseResults, setReverseResults] = useState({
    requiredSqFt: 0,
    suggestedLength: 0,
    suggestedWidth: 0,
    rackLevels: 0,
    budget4D: 0,
    budget4DLite: 0,
    budgetSelective: 0,
    budgetSelectiveReach: 0,
    budgetDoubleDeep: 0,
    budgetPushBack: 0,
    budgetDriveIn: 0,
    budgetPalletFlow: 0,
    budgetVNA: 0,
  })

  useEffect(() => {
    const racking = rackingTypes[rackingTypeIndex]
    const pallet = palletSizes[palletSizeIndex]
    
    const lengthNum = parseFloat(length) || 0
    const widthNum = parseFloat(width) || 0
    const ceilingHeightNum = parseFloat(ceilingHeight) || 0
    const palletHeightNum = parseFloat(palletHeight) || 0
    
    const totalSqFt = Math.max(0, lengthNum * widthNum)
    const usableSpace = Math.max(0, totalSqFt * racking.density)
    
    // Calculate rack levels based on ceiling height and pallet height
    // Assume 6" clearance per level and 6" beam height
    const palletHeightFt = palletHeightNum / 12
    const levelHeight = palletHeightFt + 0.5 + 0.5 // pallet + clearance + beam
    const rackLevels = levelHeight > 0 ? Math.max(0, Math.floor((ceilingHeightNum - 1) / levelHeight)) : 0
    
    // Calculate pallet positions per square foot
    const palletAreaSqFt = (pallet.width / 12) * (pallet.depth / 12)
    const aisleMultiplier = racking.density > 0.7 ? 0.9 : 0.85 // Less aisle space for dense systems
    const palletsPerSqFt = palletAreaSqFt > 0 ? (usableSpace / palletAreaSqFt) * aisleMultiplier : 0
    
    const palletPositions = rackLevels > 0 ? Math.max(0, Math.floor(palletsPerSqFt * rackLevels / rackLevels) * rackLevels) : 0
    const palletsPerThousand = totalSqFt > 0 ? Math.max(0, (palletPositions / totalSqFt) * 1000) : 0
    const cubicFeet = Math.max(0, totalSqFt * ceilingHeightNum)
    
    // Budget calculations
    const positionsRounded = Math.max(0, Math.round(palletPositions))
    const budget4D = Math.max(0, positionsRounded * 370)
    const budget4DLite = Math.max(0, positionsRounded * 310)
    const budgetSelective = Math.max(0, positionsRounded * 80)
    const budgetSelectiveReach = Math.max(0, positionsRounded * 80)
    const budgetDoubleDeep = Math.max(0, positionsRounded * 110)
    const budgetPushBack = Math.max(0, positionsRounded * 165)
    const budgetDriveIn = Math.max(0, positionsRounded * 125)
    const budgetPalletFlow = Math.max(0, positionsRounded * 380)
    const budgetVNA = Math.max(0, positionsRounded * 85)

    setResults({
      totalSqFt,
      usableSpace: Math.max(0, Math.round(usableSpace)),
      palletPositions: positionsRounded,
      rackLevels: Math.max(0, rackLevels),
      palletsPerThousand: Math.max(0, Math.round(palletsPerThousand * 10) / 10),
      cubicFeet,
      budget4D,
      budget4DLite,
      budgetSelective,
      budgetSelectiveReach,
      budgetDoubleDeep,
      budgetPushBack,
      budgetDriveIn,
      budgetPalletFlow,
      budgetVNA,
    })
  }, [length, width, ceilingHeight, palletHeight, rackingTypeIndex, palletSizeIndex])

  // Reverse calculator effect (Pallet Position to Space)
  useEffect(() => {
    const racking = rackingTypes[reverseRackingTypeIndex]
    const pallet = palletSizes[reversePalletSizeIndex]
    
    const palletPositionsNum = parseFloat(reversePalletPositions) || 0
    const ceilingHeightNum = parseFloat(reverseCeilingHeight) || 0
    const palletHeightNum = parseFloat(reversePalletHeight) || 0
    
    // Calculate rack levels based on ceiling height and pallet height
    const palletHeightFt = palletHeightNum / 12
    const levelHeight = palletHeightFt + 0.5 + 0.5 // pallet + clearance + beam
    const rackLevels = levelHeight > 0 ? Math.max(0, Math.floor((ceilingHeightNum - 1) / levelHeight)) : 0
    
    // Calculate required space
    const palletAreaSqFt = (pallet.width / 12) * (pallet.depth / 12)
    const aisleMultiplier = racking.density > 0.7 ? 0.9 : 0.85
    
    // Reverse calculation: from pallet positions to required space
    const palletsPerLevel = rackLevels > 0 ? Math.ceil(palletPositionsNum / rackLevels) : palletPositionsNum
    const usableSpaceNeeded = palletAreaSqFt > 0 ? (palletsPerLevel * palletAreaSqFt) / aisleMultiplier : 0
    const requiredSqFt = racking.density > 0 ? Math.ceil(usableSpaceNeeded / racking.density) : 0
    
    // Suggest dimensions (roughly square for efficiency)
    const sqrtArea = Math.sqrt(requiredSqFt)
    const suggestedLength = Math.ceil(sqrtArea * 1.2) // Slightly longer than wide
    const suggestedWidth = Math.ceil(sqrtArea / 1.2)
    
    // Budget calculations
    const positionsRounded = Math.max(0, Math.round(palletPositionsNum))
    const budget4D = Math.max(0, positionsRounded * 370)
    const budget4DLite = Math.max(0, positionsRounded * 310)
    const budgetSelective = Math.max(0, positionsRounded * 80)
    const budgetSelectiveReach = Math.max(0, positionsRounded * 80)
    const budgetDoubleDeep = Math.max(0, positionsRounded * 110)
    const budgetPushBack = Math.max(0, positionsRounded * 165)
    const budgetDriveIn = Math.max(0, positionsRounded * 125)
    const budgetPalletFlow = Math.max(0, positionsRounded * 380)
    const budgetVNA = Math.max(0, positionsRounded * 85)

    setReverseResults({
      requiredSqFt,
      suggestedLength,
      suggestedWidth,
      rackLevels: Math.max(0, rackLevels),
      budget4D,
      budget4DLite,
      budgetSelective,
      budgetSelectiveReach,
      budgetDoubleDeep,
      budgetPushBack,
      budgetDriveIn,
      budgetPalletFlow,
      budgetVNA,
    })
  }, [reversePalletPositions, reverseCeilingHeight, reversePalletHeight, reverseRackingTypeIndex, reversePalletSizeIndex])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageHero
          title="Warehouse Storage Calculator"
          subtitle="Pallet Position & Budget Estimator"
          description="Calculate storage capacity from space dimensions, or determine required space from pallet positions."
          badge="Planning Tool"
          ctaText=""
          backgroundImage="/images/capacity-calculator.jpg"
        />

        {/* Calculator Section */}
        <section id="storage-calculator" className="py-12 sm:py-16 md:py-20 bg-background">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Space to Pallet Position Calculator
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
                Enter your warehouse dimensions to estimate storage capacity and budget
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
                
                {/* Input Section */}
                <div className="bg-card rounded-xl shadow-lg border border-border p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Facility Specifications</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Warehouse Length (ft)
                        </label>
                        <Input
                          type="text"
                          value={length}
                          onChange={(e) => setLength(e.target.value)}
                          placeholder="Enter length"
                          className="text-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Warehouse Width (ft)
                        </label>
                        <Input
                          type="text"
                          value={width}
                          onChange={(e) => setWidth(e.target.value)}
                          placeholder="Enter width"
                          className="text-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Ceiling Height (ft)
                        </label>
                        <Input
                          type="text"
                          value={ceilingHeight}
                          onChange={(e) => setCeilingHeight(e.target.value)}
                          placeholder="Enter height"
                          className="text-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Pallet Height (inches)
                        </label>
                        <Input
                          type="text"
                          value={palletHeight}
                          onChange={(e) => setPalletHeight(e.target.value)}
                          placeholder="Enter height"
                          className="text-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Racking Type
                      </label>
                      <select
                        value={rackingTypeIndex}
                        onChange={(e) => setRackingTypeIndex(Number(e.target.value))}
                        className="w-full h-10 px-3 py-2 text-base bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {rackingTypes.map((type, index) => (
                          <option key={index} value={index}>
                            {type.label} ({type.description})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Pallet Size
                      </label>
                      <select
                        value={palletSizeIndex}
                        onChange={(e) => setPalletSizeIndex(Number(e.target.value))}
                        className="w-full h-10 px-3 py-2 text-base bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {palletSizes.map((size, index) => (
                          <option key={index} value={index}>
                            {size.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Floor Plan Comparison */}
                  <div className="mt-8 pt-6 border-t border-border flex-1 flex flex-col">
                    <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">Floor Plan Comparison</h3>
                    <div className="grid grid-cols-2 gap-4 flex-1">
                      {/* Selective Racking Floor Plan */}
                      <div className="border border-border rounded-lg p-4 bg-muted/30 flex flex-col">
                        <p className="text-xs font-medium text-muted-foreground mb-3 text-center">Selective Racking (42%)</p>
                        <div className="flex-1 bg-background rounded border border-border p-3 relative min-h-[200px]">
                          <svg viewBox="0 0 100 120" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                            {/* Row 1 */}
                            <rect x="5" y="5" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="5" y="35" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="5" y="65" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="5" y="95" width="12" height="20" fill="currentColor" className="text-primary/60" />
                            
                            {/* Row 2 */}
                            <rect x="27" y="5" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="27" y="35" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="27" y="65" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="27" y="95" width="12" height="20" fill="currentColor" className="text-primary/60" />
                            
                            {/* Row 3 */}
                            <rect x="49" y="5" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="49" y="35" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="49" y="65" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="49" y="95" width="12" height="20" fill="currentColor" className="text-primary/60" />
                            
                            {/* Row 4 */}
                            <rect x="71" y="5" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="71" y="35" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="71" y="65" width="12" height="25" fill="currentColor" className="text-primary/60" />
                            <rect x="71" y="95" width="12" height="20" fill="currentColor" className="text-primary/60" />
                            
                            {/* Aisle markers */}
                            <rect x="19" y="5" width="6" height="110" fill="currentColor" className="text-muted-foreground/20" />
                            <rect x="41" y="5" width="6" height="110" fill="currentColor" className="text-muted-foreground/20" />
                            <rect x="63" y="5" width="6" height="110" fill="currentColor" className="text-muted-foreground/20" />
                            <rect x="85" y="5" width="10" height="110" fill="currentColor" className="text-muted-foreground/20" />
                          </svg>
                          <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground bg-background/80 px-1 rounded">Wide aisles required</div>
                        </div>
                      </div>

                      {/* Pallet Shuttle Floor Plan */}
                      <div className="border-2 border-accent rounded-lg p-4 bg-accent/5 flex flex-col">
                        <p className="text-xs font-medium text-accent mb-3 text-center">Pallet Shuttle (85%)</p>
                        <div className="flex-1 bg-background rounded border border-accent/30 p-3 relative min-h-[200px]">
                          <svg viewBox="0 0 100 120" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                            {/* Dense storage blocks - Left side */}
                            <rect x="5" y="5" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="5" y="24" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="5" y="43" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="5" y="62" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="5" y="81" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="5" y="100" width="42" height="15" fill="currentColor" className="text-accent/70" />
                            
                            {/* Dense storage blocks - Right side */}
                            <rect x="53" y="5" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="53" y="24" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="53" y="43" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="53" y="62" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="53" y="81" width="42" height="16" fill="currentColor" className="text-accent/70" />
                            <rect x="53" y="100" width="42" height="15" fill="currentColor" className="text-accent/70" />
                            
                            {/* Single aisle */}
                            <rect x="48" y="5" width="4" height="110" fill="currentColor" className="text-muted-foreground/20" />
                            
                            {/* Shuttle indicator lines */}
                            <line x1="8" y1="13" x2="44" y2="13" stroke="currentColor" className="text-primary" strokeWidth="0.5" strokeDasharray="2,1" />
                            <line x1="56" y1="32" x2="92" y2="32" stroke="currentColor" className="text-primary" strokeWidth="0.5" strokeDasharray="2,1" />
                            <line x1="8" y1="51" x2="44" y2="51" stroke="currentColor" className="text-primary" strokeWidth="0.5" strokeDasharray="2,1" />
                            <line x1="56" y1="70" x2="92" y2="70" stroke="currentColor" className="text-primary" strokeWidth="0.5" strokeDasharray="2,1" />
                            <line x1="8" y1="89" x2="44" y2="89" stroke="currentColor" className="text-primary" strokeWidth="0.5" strokeDasharray="2,1" />
                          </svg>
                          <div className="absolute bottom-2 right-2 text-[10px] text-accent font-medium bg-background/80 px-1 rounded">2x storage capacity</div>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-3 text-center">
                      Pallet Shuttle eliminates forklift aisles, doubling storage in the same footprint
                    </p>
                  </div>
                </div>

                {/* Results Section */}
                <div className="bg-primary rounded-xl shadow-lg p-8 text-primary-foreground">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <Calculator className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold">Estimated Storage Capacity</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Total Square Footage</p>
                      <p className="text-3xl font-bold">{results.totalSqFt.toLocaleString()} SF</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Usable Space ({Math.round(rackingTypes[rackingTypeIndex].density * 100)}%)</p>
                      <p className="text-3xl font-bold">{results.usableSpace.toLocaleString()} SF</p>
                    </div>
                    <div className="bg-accent/90 rounded-lg p-4 col-span-2">
                      <p className="text-sm opacity-90 mb-1">Total Pallet Positions</p>
                      <p className="text-5xl font-bold">{results.palletPositions.toLocaleString()}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Rack Levels</p>
                      <p className="text-3xl font-bold">{results.rackLevels}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Pallets/1000 SF</p>
                      <p className="text-3xl font-bold">{results.palletsPerThousand}</p>
                    </div>
                  </div>

                  {/* Budget Section - Dynamic based on selected racking type */}
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <h3 className="text-lg font-semibold mb-4">
                      {rackingTypes[rackingTypeIndex].label} Budget
                    </h3>
                    
                    {/* Selective Racking 12' Aisle (index 0) */}
                    {rackingTypeIndex === 0 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Selective Racking (12&apos; Aisle)</p>
                          <p className="text-2xl font-bold">${results.budgetSelective.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetSelective * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Selective Reach 9' Aisle (index 1) */}
                    {rackingTypeIndex === 1 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Selective Reach (9&apos; Aisle)</p>
                          <p className="text-2xl font-bold">${results.budgetSelectiveReach.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetSelectiveReach * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Double Deep Racking (index 2) */}
                    {rackingTypeIndex === 2 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Double Deep Racking</p>
                          <p className="text-2xl font-bold">${results.budgetDoubleDeep.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetDoubleDeep * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* VNA - Very Narrow Aisle (index 3) */}
                    {rackingTypeIndex === 3 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">VNA (Very Narrow Aisle)</p>
                          <p className="text-2xl font-bold">${results.budgetVNA.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetVNA * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Drive-In Racking (index 4) */}
                    {rackingTypeIndex === 4 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Drive-In Racking</p>
                          <p className="text-2xl font-bold">${results.budgetDriveIn.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetDriveIn * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Push Back Racking (index 5) */}
                    {rackingTypeIndex === 5 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Push Back Racking</p>
                          <p className="text-2xl font-bold">${results.budgetPushBack.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetPushBack * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Pallet Flow Racking (index 6) */}
                    {rackingTypeIndex === 6 && (
                      <>
                        <div className="bg-white/10 rounded-lg p-4">
                          <p className="text-sm opacity-90 mb-2">Pallet Flow Racking</p>
                          <p className="text-2xl font-bold">${results.budgetPalletFlow.toLocaleString()}.00</p>
                          <div className="mt-3 pt-3 border-t border-white/20">
                            <p className="text-xs opacity-70">60 Month Lease Payment</p>
                            <p className="text-lg font-semibold">${(results.budgetPalletFlow * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}

                    {/* Pallet Shuttle System (index 7) */}
                    {rackingTypeIndex === 7 && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-accent/90 rounded-lg p-4">
                            <p className="text-sm opacity-90 mb-2">4D Fully Autonomous</p>
                            <p className="text-2xl font-bold">${results.budget4D.toLocaleString()}.00</p>
                            <div className="mt-3 pt-3 border-t border-white/20">
                              <p className="text-xs opacity-70">60 Month Lease Payment</p>
                              <p className="text-lg font-semibold">${(results.budget4D * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                            </div>
                          </div>
                          <div className="bg-white/15 rounded-lg p-4">
                            <p className="text-sm opacity-90 mb-2">4D Semi-Autonomous</p>
                            <p className="text-2xl font-bold">${results.budget4DLite.toLocaleString()}.00</p>
                            <div className="mt-3 pt-3 border-t border-white/20">
                              <p className="text-xs opacity-70">60 Month Lease Payment</p>
                              <p className="text-lg font-semibold">${(results.budget4DLite * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                            </div>
                          </div>
                        </div>
                        <p className="text-xs opacity-60 mt-4 italic">
                          * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                        </p>
                      </>
                    )}
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-sm opacity-80 mb-4">
                      Want a detailed analysis for your specific requirements?
                    </p>
                    <Link href="/contact">
                      <Button className="w-full bg-white text-primary hover:bg-white/90 gap-2">
                        Get Custom Consultation
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pallet Position to Space Calculator Section */}
        <section id="reverse-calculator" className="py-12 sm:py-16 md:py-20 bg-muted">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                Pallet Position to Space Calculator
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
                Enter your desired pallet positions to calculate required warehouse space
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
                
                {/* Input Section */}
                <div className="bg-card rounded-xl shadow-lg border border-border p-4 sm:p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Box className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground">Storage Requirements</h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Desired Pallet Positions
                      </label>
                      <Input
                        type="text"
                        value={reversePalletPositions}
                        onChange={(e) => setReversePalletPositions(e.target.value)}
                        placeholder="Enter number of pallets"
                        className="text-lg"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Ceiling Height (ft)
                        </label>
                        <Input
                          type="text"
                          value={reverseCeilingHeight}
                          onChange={(e) => setReverseCeilingHeight(e.target.value)}
                          placeholder="Enter height"
                          className="text-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Pallet Height (inches)
                        </label>
                        <Input
                          type="text"
                          value={reversePalletHeight}
                          onChange={(e) => setReversePalletHeight(e.target.value)}
                          placeholder="Enter height"
                          className="text-lg"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Pallet Size
                      </label>
                      <select
                        value={reversePalletSizeIndex}
                        onChange={(e) => setReversePalletSizeIndex(Number(e.target.value))}
                        className="w-full h-10 px-3 py-2 text-base bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        {palletSizes.map((size, index) => (
                          <option key={index} value={index}>
                            {size.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Racking Type Selection Grid */}
                    <div className="mt-6 pt-6 border-t border-border">
                      <label className="block text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Select Racking Type
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {rackingTypes.map((type, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setReverseRackingTypeIndex(index)}
                            className={`p-3 rounded-lg border text-left transition-all ${
                              reverseRackingTypeIndex === index
                                ? 'border-primary bg-primary/10 ring-2 ring-primary'
                                : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50'
                            }`}
                          >
                            <p className={`text-sm font-medium ${reverseRackingTypeIndex === index ? 'text-primary' : 'text-foreground'}`}>
                              {type.label}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {type.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Results Section */}
                <div className="bg-primary rounded-xl shadow-lg p-4 sm:p-6 md:p-8 text-primary-foreground">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 flex items-center justify-center">
                      <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold">Required Warehouse Space</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    <div className="bg-white/10 rounded-lg p-4 col-span-2">
                      <p className="text-sm opacity-80 mb-1">Required Square Footage</p>
                      <p className="text-4xl sm:text-5xl font-bold">{reverseResults.requiredSqFt.toLocaleString()} SF</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Suggested Length</p>
                      <p className="text-2xl sm:text-3xl font-bold">{reverseResults.suggestedLength} ft</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Suggested Width</p>
                      <p className="text-2xl sm:text-3xl font-bold">{reverseResults.suggestedWidth} ft</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Rack Levels</p>
                      <p className="text-2xl sm:text-3xl font-bold">{reverseResults.rackLevels}</p>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-sm opacity-80 mb-1">Pallet Positions</p>
                      <p className="text-2xl sm:text-3xl font-bold">{parseInt(reversePalletPositions || "0").toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Budget Section */}
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <h3 className="text-lg font-semibold mb-4">
                      {rackingTypes[reverseRackingTypeIndex].label} Budget
                    </h3>
                    
                    {/* Budget display based on racking type */}
                    {reverseRackingTypeIndex === 7 ? (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-accent rounded-lg p-4">
                            <p className="text-sm opacity-90 mb-2 text-accent-foreground">4D Fully Autonomous</p>
                            <p className="text-xl sm:text-2xl font-bold text-accent-foreground">${reverseResults.budget4D.toLocaleString()}.00</p>
                            <div className="mt-3 pt-3 border-t border-white/20">
                              <p className="text-xs opacity-70 text-accent-foreground">60 Month Lease</p>
                              <p className="text-base sm:text-lg font-semibold text-accent-foreground">${(reverseResults.budget4D * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                            </div>
                          </div>
                          <div className="bg-white/15 rounded-lg p-4">
                            <p className="text-sm opacity-90 mb-2">4D Semi-Autonomous</p>
                            <p className="text-xl sm:text-2xl font-bold">${reverseResults.budget4DLite.toLocaleString()}.00</p>
                            <div className="mt-3 pt-3 border-t border-white/20">
                              <p className="text-xs opacity-70">60 Month Lease</p>
                              <p className="text-base sm:text-lg font-semibold">${(reverseResults.budget4DLite * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="bg-white/10 rounded-lg p-4">
                        <p className="text-sm opacity-90 mb-2">{rackingTypes[reverseRackingTypeIndex].label}</p>
                        <p className="text-xl sm:text-2xl font-bold">
                          ${(reverseRackingTypeIndex === 0 ? reverseResults.budgetSelective :
                             reverseRackingTypeIndex === 1 ? reverseResults.budgetSelectiveReach :
                             reverseRackingTypeIndex === 2 ? reverseResults.budgetDoubleDeep :
                             reverseRackingTypeIndex === 3 ? reverseResults.budgetVNA :
                             reverseRackingTypeIndex === 4 ? reverseResults.budgetDriveIn :
                             reverseRackingTypeIndex === 5 ? reverseResults.budgetPushBack :
                             reverseResults.budgetPalletFlow).toLocaleString()}.00
                        </p>
                        <div className="mt-3 pt-3 border-t border-white/20">
                          <p className="text-xs opacity-70">60 Month Lease Payment</p>
                          <p className="text-base sm:text-lg font-semibold">
                            ${((reverseRackingTypeIndex === 0 ? reverseResults.budgetSelective :
                               reverseRackingTypeIndex === 1 ? reverseResults.budgetSelectiveReach :
                               reverseRackingTypeIndex === 2 ? reverseResults.budgetDoubleDeep :
                               reverseRackingTypeIndex === 3 ? reverseResults.budgetVNA :
                               reverseRackingTypeIndex === 4 ? reverseResults.budgetDriveIn :
                               reverseRackingTypeIndex === 5 ? reverseResults.budgetPushBack :
                               reverseResults.budgetPalletFlow) * 0.0195).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
                          </p>
                        </div>
                      </div>
                    )}
                    <p className="text-xs opacity-60 mt-4 italic">
                      * This budget is subject to system throughput, seismic area and fire protection needs. Steel and freight pricing will have impact as well.
                    </p>
                  </div>

                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-sm opacity-80 mb-4">
                      Want a detailed analysis for your specific requirements?
                    </p>
                    <Link href="/contact">
                      <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                        Get Custom Consultation
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Use the Pallet Shuttle System?
              </h2>
              <p className="text-lg text-muted-foreground">
                Maximize your warehouse storage density with our advanced pallet shuttle solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-card rounded-xl p-6 shadow-md border border-border hover-lift">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Layers className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">85% Storage Density</h3>
                <p className="text-muted-foreground">
                  Pallet Shuttle systems achieve up to 85% storage density compared to 42% with selective racking.
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-md border border-border hover-lift">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Box className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Double Your Capacity</h3>
                <p className="text-muted-foreground">
                  Store twice as many pallets in the same footprint by eliminating unnecessary aisles.
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-md border border-border hover-lift">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Ruler className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Flexible Configuration</h3>
                <p className="text-muted-foreground">
                  Configure lanes of any depth to match your SKU profiles and throughput requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <span className="inline-block text-accent font-semibold text-sm tracking-wide uppercase mb-3">
                  Learn More
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Related Articles
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                  Explore insights on storage capacity planning and warehouse optimization.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {calculatorArticles.map((article, index) => (
                  <Card 
                    key={index} 
                    className="group hover:shadow-lg transition-shadow bg-card border-border overflow-hidden"
                  >
                    <Link href={`/news/${article.slug}`} className="block h-40 bg-muted relative overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                        <Calendar className="h-4 w-4" />
                        {article.date}
                      </div>
                      <CardTitle className="text-lg text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-muted-foreground line-clamp-2 mb-4">
                        {article.excerpt}
                      </CardDescription>
                      <Link 
                        href={`/news/${article.slug}`} 
                        className="text-accent text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Read More 
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button variant="outline" size="lg" asChild>
                  <Link href="/news">
                    View All Articles
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
