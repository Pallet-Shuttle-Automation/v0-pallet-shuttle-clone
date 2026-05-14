import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User, Share2, Clock } from "lucide-react"
import Link from "next/link"
import { CalendlyPopup } from "@/components/calendly-popup"
import { notFound } from "next/navigation"

// Article content type with rich formatting support
interface ArticleSection {
  type: 'paragraph' | 'heading' | 'subheading' | 'list' | 'quote' | 'image'
  content?: string
  items?: string[]
  src?: string
  alt?: string
  caption?: string
}

// Article data - in a real app this would come from a CMS or database
const articles: Record<string, {
  title: string
  excerpt: string
  content: ArticleSection[]
  date: string
  author: string
  category: string
  image?: string
  readTime?: string
}> = {
  "take-this-job-and-fork-it-embracing-innovation": {
    title: "Take This Job and Fork-IT: Embracing Innovation in the Workplace",
    excerpt: "Pallet Shuttle's Fork-IT AMRs and Automated storage helps reduce forklift labor with \"Dock to Stock\" pallet storage automation.",
    content: [
      { type: 'heading', content: 'The Challenge of Modern Warehousing' },
      { type: 'paragraph', content: 'Warehouse operators and manufacturing engineers are constantly challenged to reduce forklift usage for tedious and redundant pallet handling. In manufacturing operations, material handling processes are typically lower priority since capital and productivity enhancements are focused on the manufacturing processes.' },
      { type: 'heading', content: 'The Fork-IT Solution' },
      { type: 'paragraph', content: 'The Pallet Shuttle Fork-IT AMRs combined with high density automated storage creates a true "Dock to Stock" solution that greatly increases space utilization and reduces manual forklift labor. The turnkey automated system does not require conveyors nor stack cranes.' },
      { type: 'subheading', content: 'Key Components' },
      { type: 'list', items: [
        'Advanced robotics for seamless pallet movement',
        'High precision storage racking systems',
        'Pallet Shuttle TRAK-IT Robotic Control Software',
        'Seamless ERP and WMS integration'
      ]},
      { type: 'heading', content: 'TRAK-IT Software Integration' },
      { type: 'paragraph', content: 'The TRAK-IT system is provided as a SaaS model and can be interfaced with any existing ERP or WMS. As the supply industry continues to automate, current ERPs and WMS systems are not prepared to meet the needs of controlling robots versus forklift drivers.' },
      { type: 'quote', content: 'TRAK-IT provides the bridge between current legacy ERP and WMS to provide robotic control for both ASRS and AMR systems.' },
    ],
    date: "2024-01-15",
    author: "Jenny Ann V",
    category: "AMR Solutions",
    image: "/images/news/fork-it-agv.png",
    readTime: "5 min read",
  },
  "reduce-redundant-forklift-costs-with-amrs-and-agvs": {
    title: "Reduce Redundant Forklift Costs with AMRs and AGVs",
    excerpt: "Warehouse automation is no longer a futuristic concept; it's a present-day necessity for businesses seeking efficiency.",
    content: [
      { type: 'heading', content: 'The Future of Warehouse Automation' },
      { type: 'paragraph', content: 'Warehouse automation is no longer a futuristic concept; it\'s a present-day necessity for businesses seeking efficiency, cost reduction, and improved safety. At the forefront of this revolution are Autonomous Mobile Robots (AMRs) and Automated Guided Vehicles (AGVs).' },
      { type: 'heading', content: 'Hidden Costs of Traditional Forklifts' },
      { type: 'paragraph', content: 'Traditional forklift operations come with significant costs that many businesses overlook:' },
      { type: 'list', items: [
        'Operator salaries, training, and benefits',
        'Equipment maintenance and repairs',
        'Hidden costs of workplace injuries',
        'Inconsistent performance and human error'
      ]},
      { type: 'paragraph', content: 'AMRs and AGVs can dramatically reduce these expenses while improving operational consistency.' },
      { type: 'heading', content: '24/7 Operation Capability' },
      { type: 'paragraph', content: 'Unlike forklifts that require constant human operation, AMRs can work around the clock with minimal supervision. They don\'t take breaks, don\'t call in sick, and maintain consistent performance levels throughout their operation.' },
      { type: 'quote', content: 'The ROI on AMR and AGV implementations often surprises warehouse managers. While the initial investment may seem substantial, the reduction in labor costs, improved accuracy, and increased throughput typically deliver payback within 18-24 months.' },
    ],
    date: "2024-01-10",
    author: "Pallet Shuttle Team",
    category: "Cost Reduction",
    image: "/images/news/equipment-lineup.png",
    readTime: "4 min read",
  },
  "10-clear-signs-its-time-to-automate-your-warehouse": {
    title: "10 Clear Signs It's Time to Automate Your Warehouse",
    excerpt: "Warehouse operations are at the heart of supply chain efficiency. However, as markets evolve and customer demands increase...",
    content: [
      { type: 'heading', content: 'Is Your Warehouse Ready for Automation?' },
      { type: 'paragraph', content: 'Warehouse operations are at the heart of supply chain efficiency. However, as markets evolve and customer expectations increase, many warehouses find themselves struggling to keep pace with demand using traditional methods.' },
      { type: 'heading', content: 'The 10 Clear Signs' },
      { type: 'subheading', content: '1. Labor Shortages' },
      { type: 'paragraph', content: 'If you\'re consistently struggling to find and retain qualified warehouse workers, automation can help fill the gap and reduce dependency on hard-to-find labor.' },
      { type: 'subheading', content: '2. Increasing Order Volumes' },
      { type: 'paragraph', content: 'When your current infrastructure can\'t handle growing order volumes, it\'s time to consider automated solutions that can scale with your business.' },
      { type: 'subheading', content: '3. High Error Rates' },
      { type: 'paragraph', content: 'Manual processes inevitably lead to errors. If your error rate is climbing, automation can significantly improve accuracy to 99.9%+.' },
      { type: 'subheading', content: '4. Space Constraints' },
      { type: 'paragraph', content: 'Running out of floor space? High-density automated storage systems can dramatically increase storage capacity by 40-80%.' },
      { type: 'subheading', content: '5. Safety Concerns' },
      { type: 'paragraph', content: 'Frequent accidents or near-misses indicate that reducing manual material handling through automation could improve workplace safety significantly.' },
      { type: 'quote', content: 'Automation isn\'t just about efficiency - it\'s about creating a safer, more reliable operation that can grow with your business.' },
    ],
    date: "2024-01-05",
    author: "Pallet Shuttle Team",
    category: "Automation",
    image: "/images/news/10-signs-automate-thumb.png",
    readTime: "6 min read",
  },
  "what-is-a-2d-semi-automated-pallet-shuttle": {
    title: "What Is a 2D Semi-Automated Pallet Shuttle?",
    excerpt: "When it comes to warehouse efficiency and storage optimization, businesses are turning to innovative solutions like the 2D Pallet Shuttle.",
    content: [
      { type: 'heading', content: 'Understanding 2D Pallet Shuttle Systems' },
      { type: 'paragraph', content: 'When it comes to warehouse efficiency and storage optimization, businesses are turning to innovative solutions like the 2D Pallet Shuttle system to maximize their storage capacity and streamline operations.' },
      { type: 'heading', content: 'How It Works' },
      { type: 'paragraph', content: 'A 2D semi-automated pallet shuttle operates within a racking system, moving pallets horizontally within lanes. The shuttle is placed by a forklift at the entrance of a lane and then autonomously transports pallets to available positions.' },
      { type: 'heading', content: 'Key Benefits' },
      { type: 'list', items: [
        'Increased storage density up to 80% more capacity',
        'Reduced forklift travel time and operator fatigue',
        'Improved safety by minimizing forklift traffic in the racking system',
        'FIFO or LIFO inventory management flexibility',
        'Lower energy consumption than fully automated systems'
      ]},
      { type: 'heading', content: 'Ideal Use Cases' },
      { type: 'paragraph', content: 'The 2D system is ideal for businesses looking to upgrade from traditional selective racking without the full investment of a 4D fully automated system. It provides a clear upgrade path as your operation grows.' },
    ],
    date: "2023-12-28",
    author: "Pallet Shuttle Team",
    category: "Technology",
    image: "/images/news/warehouse-racking.png",
    readTime: "4 min read",
  },
  "enhancing-e-commerce-fulfillment-using-asrs-automated-solutions": {
    title: "Enhancing E-Commerce Fulfillment using ASRS Automated Solutions",
    excerpt: "E-commerce has become one of the fastest-growing sectors in global trade, and with that growth comes increasing fulfillment challenges.",
    content: [
      { type: 'heading', content: 'The E-Commerce Fulfillment Challenge' },
      { type: 'paragraph', content: 'E-commerce has become one of the fastest-growing sectors in global trade, and with that growth comes increasing fulfillment challenges that traditional warehouse operations struggle to meet.' },
      { type: 'heading', content: 'ASRS: The Solution for Modern E-Commerce' },
      { type: 'paragraph', content: 'Automated Storage and Retrieval Systems (ASRS) provide e-commerce operations with the speed, accuracy, and scalability needed to compete in today\'s fast-paced market.' },
      { type: 'heading', content: 'Key Performance Improvements' },
      { type: 'list', items: [
        'Reduce order fulfillment times from hours to minutes',
        'Improve picking accuracy to 99.9%+',
        'Maximize vertical storage space utilization',
        'Enable 24/7 operation without additional labor costs'
      ]},
      { type: 'heading', content: 'Seamless Integration' },
      { type: 'paragraph', content: 'The integration of ASRS with existing WMS platforms enables real-time inventory visibility and intelligent order routing for optimal efficiency.' },
      { type: 'quote', content: 'In e-commerce, speed and accuracy are everything. ASRS delivers both while reducing operational costs.' },
    ],
    date: "2023-12-20",
    author: "Pallet Shuttle Team",
    category: "E-Commerce",
    image: "/images/news/automation-showcase.png",
    readTime: "5 min read",
  },
  "pallet-shuttle-automation-high-density-storage-solutions": {
    title: "Pallet Shuttle Automation High Density Storage Solutions",
    excerpt: "Who We Are and Why It Matters - Warehousing, manufacturing, and logistics operations increasingly rely on cutting-edge technology.",
    content: [
      { type: 'heading', content: 'Who We Are and Why It Matters' },
      { type: 'paragraph', content: 'Warehousing, manufacturing, and logistics operations increasingly rely on cutting-edge technology to improve efficiency, reduce costs, and scale operations effectively.' },
      { type: 'heading', content: 'Our Expertise' },
      { type: 'paragraph', content: 'Pallet Shuttle Automation specializes in high-density storage solutions that maximize your existing warehouse footprint while reducing labor requirements.' },
      { type: 'heading', content: 'Scalable Solutions' },
      { type: 'list', items: [
        'Semi-automated 2D shuttle systems for entry-level automation',
        'Fully automated 4D systems with integrated AGVs',
        'Scalable options for operations of all sizes',
        'Custom configurations for unique requirements'
      ]},
      { type: 'heading', content: 'End-to-End Support' },
      { type: 'paragraph', content: 'With over decades of combined experience in warehouse automation, our team provides end-to-end solutions from design to implementation and ongoing support.' },
    ],
    date: "2023-12-15",
    author: "Pallet Shuttle Team",
    category: "Storage",
    image: "/images/news/pallet-shuttle-cart.png",
    readTime: "4 min read",
  },
  "lowering-labor-costs-for-the-modern-warehouse-with-vision-based-agvs": {
    title: "Lowering Labor Costs for the Modern Warehouse with Vision Based AGVs",
    excerpt: "Efficiency and flexibility are crucial in today's fast-paced logistics and manufacturing sectors. Vision-based AGVs offer a solution.",
    content: [
      { type: 'heading', content: 'The Rise of Vision-Based AGVs' },
      { type: 'paragraph', content: 'Efficiency and flexibility are crucial in today\'s fast-paced logistics and manufacturing sectors. Vision-based Automated Guided Vehicles (AGVs) offer a compelling solution for warehouses looking to reduce labor costs while improving operational efficiency.' },
      { type: 'heading', content: 'Advanced Navigation Technology' },
      { type: 'paragraph', content: 'Unlike traditional AGVs that rely on fixed infrastructure like magnetic tape or embedded wires, vision-based AGVs use cameras and AI to navigate dynamically through changing environments.' },
      { type: 'heading', content: 'Key Advantages' },
      { type: 'list', items: [
        'Lower installation costs - no floor modifications needed',
        'Easy reconfiguration as warehouse layouts change',
        'Safe operation alongside human workers',
        'Dynamic path planning around obstacles'
      ]},
      { type: 'heading', content: 'ROI Timeline' },
      { type: 'quote', content: 'Vision-based AGVs can deliver ROI within 12-24 months through reduced labor costs, improved throughput, and 24/7 operation capabilities.' },
    ],
    date: "2023-12-10",
    author: "Pallet Shuttle Team",
    category: "AGVs",
    image: "/images/news/reach-truck-moveit.png",
    readTime: "4 min read",
  },
  "future-automation-for-smarter-warehousing": {
    title: "Future Automation for Smarter Warehousing",
    excerpt: "Warehouse automation and high-density storage solutions powered by Automated Guided Vehicles (AGVs) are transforming logistics.",
    content: [
      { type: 'heading', content: 'The Transformation of Warehousing' },
      { type: 'paragraph', content: 'Warehouse automation and high-density storage solutions powered by Automated Guided Vehicles (AGVs) are transforming logistics and supply chain operations across industries.' },
      { type: 'heading', content: 'Intelligent Systems' },
      { type: 'paragraph', content: 'The future of warehousing lies in intelligent systems that can adapt to changing demands, optimize space utilization, and operate with minimal human intervention.' },
      { type: 'heading', content: 'Emerging Technologies' },
      { type: 'list', items: [
        'AI-powered inventory management',
        'Predictive maintenance systems',
        'Integrated robotics platforms',
        'Real-time analytics and optimization'
      ]},
      { type: 'paragraph', content: 'These technologies are converging to create truly smart warehouse environments.' },
      { type: 'quote', content: 'Companies that invest in automation today are positioning themselves for competitive advantage in an increasingly demanding marketplace.' },
    ],
    date: "2023-12-05",
    author: "Pallet Shuttle Team",
    category: "Future Trends",
    image: "/images/news/automated-warehouse-floor.png",
    readTime: "4 min read",
  },
  "smart-storage-decisions-how-pallet-flow-and-pallet-shuttle-compare": {
    title: "Smart Storage Decisions: How Pallet Flow And Pallet Shuttle Compare",
    excerpt: "Efficient warehouse management is built on the foundation of reliable storage solutions, particularly high-density pallet storage.",
    content: [
      { type: 'heading', content: 'Comparing High-Density Storage Solutions' },
      { type: 'paragraph', content: 'Efficient warehouse management is built on the foundation of reliable storage solutions. When it comes to high-density pallet storage, two popular options stand out: pallet flow racking and pallet shuttle systems.' },
      { type: 'heading', content: 'Pallet Flow Systems' },
      { type: 'paragraph', content: 'Pallet flow systems use gravity rollers to move pallets from the loading end to the picking end, ideal for FIFO inventory management with perishable goods.' },
      { type: 'heading', content: 'Pallet Shuttle Systems' },
      { type: 'list', items: [
        'Both FIFO and LIFO capabilities',
        'Higher density storage potential',
        'Can be upgraded to full automation over time',
        'Lower maintenance requirements'
      ]},
      { type: 'heading', content: 'Making the Right Choice' },
      { type: 'paragraph', content: 'The choice between systems depends on your specific inventory characteristics, throughput requirements, and long-term automation goals.' },
    ],
    date: "2023-11-28",
    author: "Pallet Shuttle Team",
    category: "Comparison",
    image: "/images/news/manual-vs-automation.png",
    readTime: "5 min read",
  },
  "unlock-more-storage-and-efficiency-with-a-high-density-pallet-shuttle-system": {
    title: "Unlock More Storage and Efficiency with a High-Density Pallet Shuttle System",
    excerpt: "The Importance of Efficient Bulk Storage Solutions - Hiring dependable and skilled warehouse forklift drivers is becoming increasingly difficult.",
    content: [
      { type: 'heading', content: 'The Labor Challenge' },
      { type: 'paragraph', content: 'Hiring dependable and skilled warehouse forklift drivers is becoming increasingly difficult in today\'s labor market. High-density pallet shuttle systems offer a solution that reduces labor dependency while maximizing storage capacity.' },
      { type: 'heading', content: 'Dramatic Capacity Increase' },
      { type: 'paragraph', content: 'A pallet shuttle system can increase storage capacity by 40-80% compared to selective racking by eliminating the need for multiple access aisles.' },
      { type: 'heading', content: 'Benefits of Automated Shuttles' },
      { type: 'list', items: [
        'Reduced forklift travel time and wear',
        'Improved safety with fewer forklift movements',
        'Consistent, reliable pallet handling',
        'Lower energy consumption per pallet moved'
      ]},
      { type: 'heading', content: 'Scalable Growth Path' },
      { type: 'paragraph', content: 'These systems are scalable - start with manual forklift loading and upgrade to full AGV automation as your operation grows.' },
    ],
    date: "2023-11-20",
    author: "Pallet Shuttle Team",
    category: "Efficiency",
    image: "/images/news/asrs-racking-system.png",
    readTime: "4 min read",
  },
  "push-back-racking-or-pallet-shuttle-systems-how-to-choose": {
    title: "Push Back Racking Or Pallet Shuttle Systems? How To Choose",
    excerpt: "Efficient warehouse storage solutions have always been at the forefront of supply chain optimization. With increasing demands...",
    content: [
      { type: 'heading', content: 'Choosing the Right Storage System' },
      { type: 'paragraph', content: 'Efficient warehouse storage solutions have always been at the forefront of supply chain optimization. With increasing demands for faster fulfillment and limited warehouse space, choosing the right high-density storage system is critical.' },
      { type: 'heading', content: 'Push Back Racking' },
      { type: 'paragraph', content: 'Push back racking uses a system of nested carts on inclined rails, allowing storage of 2-6 pallets deep with LIFO inventory management.' },
      { type: 'heading', content: 'Pallet Shuttle Systems' },
      { type: 'list', items: [
        'Store 20+ pallets deep',
        'Both FIFO and LIFO options available',
        'Clear path to full automation',
        'Lower maintenance than push back systems'
      ]},
      { type: 'heading', content: 'Our Recommendation' },
      { type: 'quote', content: 'For operations with fewer SKUs and higher volume per SKU, pallet shuttle typically offers better ROI and future-proofing.' },
    ],
    date: "2023-11-15",
    author: "Pallet Shuttle Team",
    category: "Comparison",
    image: "/images/news/warehouse-transformation.png",
    readTime: "5 min read",
  },
  "pallet-shuttle-or-drive-in-racking-how-to-choose": {
    title: "Pallet Shuttle or Drive-In Racking? How to Choose",
    excerpt: "When it comes to modern warehouse operations, efficient storage solutions are critical for optimizing space, reducing costs.",
    content: [
      { type: 'heading', content: 'Comparing Storage Solutions' },
      { type: 'paragraph', content: 'When it comes to modern warehouse operations, efficient storage solutions are critical for optimizing space and reducing operational costs.' },
      { type: 'heading', content: 'Drive-In Racking Challenges' },
      { type: 'paragraph', content: 'Drive-in racking requires forklifts to enter the racking structure, which can cause damage and safety concerns while limiting storage depth.' },
      { type: 'heading', content: 'Pallet Shuttle Advantages' },
      { type: 'list', items: [
        'Forklifts stay outside the racking structure',
        'Dramatically reduced rack damage',
        'Improved safety for operators',
        'Deeper storage lanes possible'
      ]},
      { type: 'heading', content: 'Operational Benefits' },
      { type: 'paragraph', content: 'The shuttle system also reduces forklift operator fatigue and increases throughput by handling the repetitive in-lane pallet movements automatically.' },
    ],
    date: "2023-11-10",
    author: "Pallet Shuttle Team",
    category: "Comparison",
    image: "/images/news/pallet-racking-installation.png",
    readTime: "4 min read",
  },
  "how-to-choose-the-right-automated-storage-system": {
    title: "How To Choose The Right Automated Storage System",
    excerpt: "Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system could be the answer.",
    content: [
      { type: 'heading', content: 'Finding the Right Fit' },
      { type: 'paragraph', content: 'Struggling with limited storage space or ineffective warehouse management? Investing in an automated storage system could be the answer to improving efficiency and maximizing your warehouse potential.' },
      { type: 'heading', content: 'Key Factors to Consider' },
      { type: 'list', items: [
        'Your SKU profile and inventory characteristics',
        'Throughput requirements (picks per hour)',
        'Available ceiling height for vertical storage',
        'Budget for initial investment and ongoing operations'
      ]},
      { type: 'heading', content: 'Start Small, Scale Up' },
      { type: 'paragraph', content: 'Semi-automated solutions like 2D shuttle systems offer a lower entry point with the option to upgrade to full automation over time.' },
      { type: 'heading', content: 'Partner Selection' },
      { type: 'quote', content: 'Working with an experienced automation partner who can analyze your specific operation and recommend the right solution is essential for success.' },
    ],
    date: "2023-11-05",
    author: "Pallet Shuttle Team",
    category: "Buying Guide",
    image: "/images/news/robotic-warehouse.png",
    readTime: "5 min read",
  },
  "take-this-job-and-fork-it": {
    title: "Take this Job and Fork-IT",
    excerpt: "Revolutionizing Manufacturing and Distribution Operations with Advanced Autonomous Counterbalance AMR Solutions.",
    content: [
      { type: 'heading', content: 'Revolutionizing Material Handling' },
      { type: 'paragraph', content: 'Revolutionizing Manufacturing and Distribution Operations with Advanced Autonomous Counterbalance AMR Solutions.' },
      { type: 'heading', content: 'The Fork-IT Solution' },
      { type: 'paragraph', content: 'The Fork-IT autonomous counterbalance is designed specifically for dock-to-stock operations, eliminating the need for dedicated forklift operators for repetitive pallet movements.' },
      { type: 'heading', content: 'Safety and Performance' },
      { type: 'list', items: [
        'Integrated sensors for obstacle detection',
        'Vision systems for precise navigation',
        'Safe operation alongside human workers',
        'Consistent high throughput performance'
      ]},
      { type: 'heading', content: 'Complete Integration' },
      { type: 'paragraph', content: 'Combined with 4D Pallet Shuttle systems, Fork-IT creates a complete automated material handling solution from receiving dock to storage location.' },
    ],
    date: "2023-10-28",
    author: "Pallet Shuttle Team",
    category: "AMR Solutions",
    image: "/images/news/move-it-pallet-jack.png",
    readTime: "4 min read",
  },
  "augmented-reality-the-future-of-training": {
    title: "Augmented Reality the Future of Training",
    excerpt: "The integration of Virtual Reality (VR) and Augmented Reality (AR) into vocational training presents a significant opportunity.",
    content: [
      { type: 'heading', content: 'The Future of Warehouse Training' },
      { type: 'paragraph', content: 'The integration of Virtual Reality (VR) and Augmented Reality (AR) into vocational training presents a significant opportunity for improving safety and reducing training costs in warehouse operations.' },
      { type: 'heading', content: 'Safe Learning Environment' },
      { type: 'paragraph', content: 'AR training allows new operators to learn equipment operation in a safe, virtual environment before working with actual machinery.' },
      { type: 'heading', content: 'Key Benefits' },
      { type: 'list', items: [
        'Reduced training time by up to 50%',
        'Minimized equipment damage from inexperienced operators',
        'Improved knowledge retention',
        'Consistent training quality across locations'
      ]},
      { type: 'heading', content: 'Growing Importance' },
      { type: 'quote', content: 'As automation systems become more sophisticated, AR training will become increasingly important for technicians maintaining and operating these systems.' },
    ],
    date: "2023-10-20",
    author: "Pallet Shuttle Team",
    category: "Training",
    image: "/images/news/ar-training-interface.png",
    readTime: "4 min read",
  },
}

// Generate static params for all articles
export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }))
}

// Generate metadata for each article
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articles[slug]
  if (!article) {
    return { title: "Article Not Found" }
  }
  return {
    title: `${article.title} | Pallet Shuttle News`,
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = articles[slug]

  if (!article) {
    notFound()
  }

  return (
    <>
      <Header />
      <main>
<PageHero
  title={article.title}
  subtitle={`By ${article.author} • ${new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}${article.readTime ? ` • ${article.readTime}` : ''}`}
  badge={article.category}
  ctaText=""
  backgroundImage="/images/robotics-trends.jpg"
  />

        {/* Article Content */}
        <section className="py-8 sm:py-12 md:py-16">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Main Article */}
              <div className="lg:w-2/3">
                {article.image && (
                  <div className="mb-6 sm:mb-10 rounded-lg sm:rounded-xl overflow-hidden shadow-lg aspect-video bg-muted">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <article className="prose prose-lg max-w-none">
                  {article.content.map((section, index) => {
                    switch (section.type) {
                      case 'heading':
                        return (
                          <h2 key={index} className="text-xl sm:text-2xl font-bold text-foreground mt-6 sm:mt-8 mb-3 sm:mb-4 first:mt-0">
                            {section.content}
                          </h2>
                        )
                      case 'subheading':
                        return (
                          <h3 key={index} className="text-lg sm:text-xl font-semibold text-foreground mt-5 sm:mt-6 mb-2 sm:mb-3">
                            {section.content}
                          </h3>
                        )
                      case 'paragraph':
                        return (
                          <p key={index} className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                            {section.content}
                          </p>
                        )
                      case 'list':
                        return (
                          <ul key={index} className="list-disc list-outside ml-4 sm:ml-6 mb-4 sm:mb-6 space-y-2">
                            {section.items?.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-muted-foreground leading-relaxed text-sm sm:text-base pl-1">
                                {item}
                              </li>
                            ))}
                          </ul>
                        )
                      case 'quote':
                        return (
                          <blockquote key={index} className="border-l-4 border-primary pl-4 sm:pl-6 py-2 my-6 sm:my-8 bg-primary/5 rounded-r-lg">
                            <p className="text-foreground italic text-base sm:text-lg leading-relaxed">
                              {section.content}
                            </p>
                          </blockquote>
                        )
                      case 'image':
                        return (
                          <figure key={index} className="my-6 sm:my-8">
                            <div className="rounded-lg overflow-hidden aspect-video bg-muted">
                              <img 
                                src={section.src} 
                                alt={section.alt || ''} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            {section.caption && (
                              <figcaption className="text-xs sm:text-sm text-muted-foreground mt-2 text-center">
                                {section.caption}
                              </figcaption>
                            )}
                          </figure>
                        )
                      default:
                        return null
                    }
                  })}
                </article>

                {/* Share Section */}
                <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="text-xs sm:text-sm text-muted-foreground">Share this article:</span>
                      <div className="flex gap-2">
                        <button className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <Link href="/news">
                      <Button variant="outline">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        More Articles
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Related Articles Sidebar */}
              <aside className="lg:w-1/3" aria-labelledby="related-articles-heading">
                <div className="lg:sticky lg:top-24">
                  <h2 id="related-articles-heading" className="text-base sm:text-lg font-bold text-foreground mb-4">Related Articles</h2>
                  <div className="flex flex-col gap-3">
                    {Object.entries(articles)
                      .filter(([articleSlug]) => articleSlug !== slug)
                      .filter(([, a]) => a.category === article.category)
                      .slice(0, 6)
                      .concat(
                        Object.entries(articles)
                          .filter(([articleSlug]) => articleSlug !== slug)
                          .filter(([, a]) => a.category !== article.category)
                          .slice(0, 6)
                      )
                      .slice(0, 6)
                      .map(([articleSlug, relatedArticle]) => (
                        <Link 
                          key={articleSlug} 
                          href={`/news/${articleSlug}`}
                          className="group flex gap-3 bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-shadow p-2"
                        >
                          <div className="w-20 h-14 flex-shrink-0 rounded overflow-hidden bg-muted">
                            <img 
                              src={relatedArticle.image || "/images/robotics-trends.jpg"} 
                              alt={relatedArticle.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] text-accent font-medium">{relatedArticle.category}</span>
                            <h3 className="text-xs font-semibold text-foreground mt-0.5 line-clamp-2 group-hover:text-primary transition-colors">
                              {relatedArticle.title}
                            </h3>
                          </div>
                        </Link>
                      ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Articles Section */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-3 sm:px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-6 sm:mb-8">More Articles You May Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Object.entries(articles)
                .filter(([articleSlug]) => articleSlug !== slug)
                .filter(([, a]) => a.category === article.category)
                .slice(0, 6)
                .concat(
                  Object.entries(articles)
                    .filter(([articleSlug]) => articleSlug !== slug)
                    .filter(([, a]) => a.category !== article.category)
                    .slice(0, 6)
                )
                .slice(0, 6)
                .map(([articleSlug, relatedArticle]) => (
                  <Link 
                    key={articleSlug} 
                    href={`/news/${articleSlug}`}
                    className="group block bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img 
                        src={relatedArticle.image || "/images/robotics-trends.jpg"} 
                        alt={relatedArticle.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-accent font-medium bg-accent/10 px-2 py-0.5 rounded-full">{relatedArticle.category}</span>
                        {relatedArticle.readTime && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {relatedArticle.readTime}
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-semibold text-foreground mt-2 sm:mt-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {relatedArticle.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 line-clamp-2">
                        {relatedArticle.excerpt}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2 sm:mt-3">
                        {new Date(relatedArticle.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-10 sm:py-16 bg-muted/50">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6">Ready to Transform Your Warehouse?</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 px-2">
                Schedule a discovery call with our design team to discuss how Pallet Shuttle can optimize your operations.
              </p>
<CalendlyPopup 
    text="Schedule a Discovery Call"
    className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground h-11 px-8 rounded-md font-medium transition-colors cursor-pointer"
  />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
