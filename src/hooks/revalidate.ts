import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

// Purge the cached frontend whenever content changes in the dashboard.
const purge = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // revalidatePath throws outside a Next.js request (e.g. during seeding), safe to ignore.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  purge()
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  purge()
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  purge()
  return doc
}
