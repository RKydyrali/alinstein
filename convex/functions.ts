import { query, mutation } from './_generated/server'
import { v } from './_generated/validation'

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('files').collect()
  }
})

export const getAllFolders = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('folders').collect()
  }
})

export const upload = mutation({
  args: v.object({
    imageUrl: v.string(),
    fileId: v.string(),
    title: v.string(),
    note: v.string(),
    classification: v.string(),
    folderId: v.string(),
    createdAt: v.number(),
    views: v.number()
  }),
  handler: async (ctx, args) => {
    await ctx.db.insert('files', args)
  }
})

export const createInitialData = mutation({
  args: {},
  handler: async (ctx) => {
    const existingFolders = await ctx.db.query('folders').collect()
    if (existingFolders.length > 0) return

    await ctx.db.insert('folders', {
      name: 'EXPERIMENTS',
      description: 'Physics experiments and schematics',
      fileCount: 0,
      order: 1
    })
    await ctx.db.insert('folders', {
      name: 'CORRESPONDENCE',
      description: 'Personal and professional letters',
      fileCount: 0,
      order: 2
    })
    await ctx.db.insert('folders', {
      name: 'THEORIES',
      description: 'Unpublished theories',
      fileCount: 0,
      order: 3
    })
  }
})