import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Mountain, Building } from "lucide-react"

export default function HomePage() {
  const continents = [
    { name: "Europe", slug: "europe", description: "Discover historic landmarks across Europe" },
    { name: "North America", slug: "north-america", description: "Explore natural wonders and iconic sites" },
    { name: "Asia", slug: "asia", description: "Ancient temples and modern marvels" },
    { name: "Africa", slug: "africa", description: "Wildlife reserves and cultural heritage" },
    { name: "South America", slug: "south-america", description: "From Machu Picchu to Christ the Redeemer" },
    { name: "Oceania", slug: "oceania", description: "Island paradises and unique landscapes" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Globe className="h-8 w-8 text-blue-600" />
          <h1 className="text-4xl font-bold text-gray-900">World Landmarks</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover amazing landmarks from around the world. From natural wonders to architectural marvels, explore the
          most iconic places on Earth.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {continents.map((continent) => (
          <a key={continent.slug} href={`/${continent.slug}/`}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mountain className="h-5 w-5 text-blue-600" />
                  {continent.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{continent.description}</p>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Mountain className="h-4 w-4" />
            <span>Natural Landmarks</span>
          </div>
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            <span>Man-made Landmarks</span>
          </div>
        </div>
      </div>
    </div>
  )
}
