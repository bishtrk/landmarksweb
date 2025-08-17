import { notFound } from "next/navigation"
import { parseUrl, constructJsonPath, generateBreadcrumbs } from "@/lib/utils"
import { fetchDataServer } from "@/lib/server-utils"
import { getAllRoutes } from "@/lib/static-generation"
import type { LandmarkData, Location } from "@/types/landmark"
import Breadcrumb from "@/components/breadcrumb"
import LandmarkPage from "@/components/landmark-page"
import LocationPage from "@/components/location-page"

interface PageProps {
  params: Promise<{ slug: string[] }>
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params

  if (!slug || slug.length < 1) {
    notFound()
  }

  try {
    const parsed = parseUrl(slug)
    const jsonPath = constructJsonPath(parsed)
    const breadcrumbs = generateBreadcrumbs(parsed)

    if (parsed.isLocation) {
      const locationData = await fetchDataServer<Location>(jsonPath)

      if (!locationData) {
        console.error("Location data not found at path:", jsonPath)
        notFound()
      }

      const currentPath = `/${slug.join("/")}/`

      return (
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb items={breadcrumbs} />
          <LocationPage location={locationData} currentPath={currentPath} />
        </div>
      )
    } else {
      const landmarkData = await fetchDataServer<LandmarkData>(jsonPath)

      if (!landmarkData || !landmarkData.landmarks || landmarkData.landmarks.length === 0) {
        console.error("Landmark data not found at path:", jsonPath)
        notFound()
      }

      // Get the first landmark from the array
      const landmark = landmarkData.landmarks[0]

      return (
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb items={breadcrumbs} />
          <LandmarkPage landmark={landmark} />
        </div>
      )
    }
  } catch (error) {
    console.error("Error parsing URL or fetching data:", error)
    notFound()
  }
}

export async function generateStaticParams() {
  try {
    const routes = getAllRoutes()
    console.log(`Generating ${routes.length} static routes:`)
    routes.forEach((route) => console.log(`  /${route.slug.join("/")}/`))
    return routes
  } catch (error) {
    console.error("Error generating static params:", error)
    return []
  }
}

// Force static generation
export const dynamic = "force-static"
export const dynamicParams = false
