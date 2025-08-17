import fs from "fs"
import path from "path"

export interface RouteParams {
  slug: string[]
}

export function getAllRoutes(): RouteParams[] {
  const routes: RouteParams[] = []
  const jsonDir = path.join(process.cwd(), "public", "jsons")

  // Check if the jsons directory exists
  if (!fs.existsSync(jsonDir)) {
    console.warn("JSON directory not found at:", jsonDir)
    return routes
  }

  function scanDirectory(dirPath: string, currentSlug: string[] = []): void {
    if (!fs.existsSync(dirPath)) return

    try {
      const items = fs.readdirSync(dirPath, { withFileTypes: true })

      for (const item of items) {
        if (item.isDirectory()) {
          // Recursively scan subdirectories
          scanDirectory(path.join(dirPath, item.name), [...currentSlug, item.name])
        } else if (item.isFile() && item.name.endsWith(".json")) {
          const fileName = item.name.replace(".json", "")

          // Skip if filename matches the parent directory (location files)
          const parentDir = path.basename(dirPath)
          if (fileName === parentDir) {
            // This is a location file, add route for the directory
            if (currentSlug.length > 0) {
              routes.push({ slug: [...currentSlug] })
            }
          } else {
            // This is a landmark file
            routes.push({ slug: [...currentSlug, fileName] })
          }
        }
      }
    } catch (error) {
      console.warn(`Error reading directory ${dirPath}:`, error)
    }
  }

  // Start scanning from the jsons directory
  scanDirectory(jsonDir)

  // Add continent-level routes
  try {
    const continents = fs
      .readdirSync(jsonDir, { withFileTypes: true })
      .filter((item) => item.isDirectory())
      .map((item) => item.name)

    for (const continent of continents) {
      routes.push({ slug: [continent] })
    }
  } catch (error) {
    console.warn("Error reading continents:", error)
  }

  return routes
}
