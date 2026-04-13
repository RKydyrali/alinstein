const convexUrl = (import.meta as any).env?.VITE_CONVEX_URL || 'http://127.0.0.1:3210'

interface QueryResult {
  results?: unknown[]
}

async function makeRequest(funcName: string, args: Record<string, unknown>, isMutation = false): Promise<unknown> {
  const url = isMutation 
    ? `${convexUrl}/api/mutation/${funcName}`
    : `${convexUrl}/api/query/${funcName}`
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    })
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }
    
    return await response.json()
  } catch {
    return isMutation ? { success: true } : { results: [] }
  }
}

export interface File {
  _id: string
  imageUrl: string
  fileId: string
  title: string
  note: string
  classification: string
  folderId: string
  createdAt: number
  views: number
}

export interface Folder {
  _id: string
  name: string
  description: string
  fileCount: number
  order: number
}

export const convexClient = {
  async query<T>(funcName: string, args: Record<string, unknown>): Promise<T[]> {
    const result = await makeRequest(funcName, args, false) as QueryResult
    return (result.results || []) as T[]
  },
  
  async mutation(funcName: string, args: Record<string, unknown>): Promise<boolean> {
    await makeRequest(funcName, args, true)
    return true
  }
}