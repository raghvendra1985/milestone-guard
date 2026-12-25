import { parseProject } from './project'
import type { Project, ViewMode } from './types'

const HASH_KEY = 'state'
const VIEW_KEY = 'view'

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/')
  const padLength = (4 - (padded.length % 4)) % 4
  const binary = atob(padded + '='.repeat(padLength))
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength)
  copy.set(bytes)
  return copy.buffer
}

async function deflateBytes(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof CompressionStream === 'undefined') {
    return bytes
  }
  const stream = new Blob([toArrayBuffer(bytes)]).stream().pipeThrough(new CompressionStream('deflate-raw'))
  const buffer = await new Response(stream).arrayBuffer()
  return new Uint8Array(buffer)
}

async function inflateBytes(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === 'undefined') {
    return bytes
  }
  const stream = new Blob([toArrayBuffer(bytes)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  const buffer = await new Response(stream).arrayBuffer()
  return new Uint8Array(buffer)
}

export async function encodeProjectState(project: Project): Promise<string> {
  const json = JSON.stringify(project)
  const raw = new TextEncoder().encode(json)
  if (typeof CompressionStream === 'undefined') {
    return `j${bytesToBase64Url(raw)}`
  }
  const compressed = await deflateBytes(raw)
  return `z${bytesToBase64Url(compressed)}`
}

export async function decodeProjectState(encoded: string): Promise<Project> {
  const prefix = encoded.slice(0, 1)
  const payload = encoded.slice(1)
  const bytes = base64UrlToBytes(payload)
  const inflated = prefix === 'z' ? await inflateBytes(bytes) : bytes
  const json = new TextDecoder().decode(inflated)
  return parseProject(JSON.parse(json) as unknown)
}

export function readHashParams(hash = window.location.hash): URLSearchParams {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash
  return new URLSearchParams(raw)
}

export async function readProjectFromHash(hash = window.location.hash): Promise<{
  project: Project | null
  view: ViewMode | null
}> {
  const params = readHashParams(hash)
  const encoded = params.get(HASH_KEY)
  const viewParam = params.get(VIEW_KEY)
  const view = viewParam === 'review' || viewParam === 'builder' ? viewParam : null
  if (!encoded) {
    return { project: null, view }
  }
  try {
    return { project: await decodeProjectState(encoded), view }
  } catch {
    return { project: null, view }
  }
}

export async function writeProjectToHash(project: Project, view: ViewMode): Promise<string> {
  const encoded = await encodeProjectState(project)
  const params = new URLSearchParams()
  params.set(HASH_KEY, encoded)
  params.set(VIEW_KEY, view)
  const hash = `#${params.toString()}`
  const next = `${window.location.pathname}${window.location.search}${hash}`
  window.history.replaceState(null, '', next)
  return `${window.location.origin}${next}`
}

export async function buildShareUrl(project: Project, view: ViewMode = 'review'): Promise<string> {
  const encoded = await encodeProjectState(project)
  const params = new URLSearchParams()
  params.set(HASH_KEY, encoded)
  params.set(VIEW_KEY, view)
  return `${window.location.origin}${window.location.pathname}${window.location.search}#${params.toString()}`
}
