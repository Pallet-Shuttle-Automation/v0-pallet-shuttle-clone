import { put } from '@vercel/blob'

export async function uploadToBlobStorage(
  file: File | Buffer,
  fileName: string,
  mimeType: string
): Promise<{ url: string; filename: string }> {
  try {
    const timestamp = Date.now()
    const uniqueFileName = `${timestamp}-${fileName}`

    // Convert Buffer to Uint8Array for put()
    let fileData = file
    if (file instanceof Buffer) {
      fileData = new Uint8Array(file)
    }

    const result = await put(uniqueFileName, fileData, {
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
