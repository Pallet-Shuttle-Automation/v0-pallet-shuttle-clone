import { put } from '@vercel/blob'

export async function uploadToBlobStorage(
  file: File | Buffer,
  fileName: string,
  mimeType: string
): Promise<{ url: string; filename: string }> {
  try {
    const blob = new Blob([file], { type: mimeType })
    const timestamp = Date.now()
    const uniqueFileName = `${timestamp}-${fileName}`

    const result = await put(uniqueFileName, blob, {
      access: 'public',
      contentType: mimeType,
    })

    return {
      url: result.url,
      filename: fileName,
    }
  } catch (error) {
    console.error('[Blob Upload] Error uploading file:', error)
    throw new Error(`Failed to upload file: ${fileName}`)
  }
}
