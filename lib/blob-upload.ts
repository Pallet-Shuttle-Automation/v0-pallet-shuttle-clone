import { put } from '@vercel/blob'

export async function uploadToBlobStorage(
  file: File | Buffer | Blob | ArrayBuffer,
  fileName: string,
  mimeType: string
): Promise<{ url: string; filename: string }> {
  try {
    const timestamp = Date.now()
    const uniqueFileName = `rfi-${timestamp}-${fileName}`.replace(/[^a-z0-9.-]/gi, '-').toLowerCase()

    // Convert different file types to the format put() expects
    let fileData: any = file
    
    if (file instanceof ArrayBuffer) {
      fileData = new Uint8Array(file)
    } else if (file instanceof Blob && !(file instanceof File)) {
      // Blob but not File - read as array buffer
      fileData = await file.arrayBuffer()
    } else if (file instanceof Buffer) {
      fileData = new Uint8Array(file)
    }

    console.log('[Blob Upload] Uploading file:', uniqueFileName, 'Type:', mimeType)

    const result = await put(uniqueFileName, fileData, {
      access: 'private',
      contentType: mimeType,
    })

    console.log('[Blob Upload] Successfully uploaded:', result.url)

    return {
      url: result.url,
      filename: fileName,
    }
  } catch (error) {
    console.error('[Blob Upload] Error uploading file:', fileName, 'Error:', error)
    throw error
  }
}
