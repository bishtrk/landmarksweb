import fs from "fs"
import path from "path"

export async function getStaticData<T>(filePath: string): Promise<T | null> {
  try {
    const fullPath = path.join(process.cwd(), "public", filePath)

    if (!fs.existsSync(fullPath)) {
      console.warn(`File not found: ${fullPath}`)
      return null
    }

    const fileContents = fs.readFileSync(fullPath, "utf8")
    return JSON.parse(fileContents) as T
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error)
    return null
  }
}

export async function fetchDataServer<T>(path: string): Promise<T | null> {
  // For static generation, use file system
  return await getStaticData<T>(path)
}
