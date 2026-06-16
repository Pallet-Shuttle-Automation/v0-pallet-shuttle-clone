import { put } from '@vercel/blob'

export async function uploadToBlobStorage(
  file: File | Buffer | Blob | ArrayBuffer,
  fileName: string,
  mimeType: string
): Promise<{ url: string; filename: string }> {
  try {
    const timestamp = Date.now()
    const uniqueFileName = `${timestamp}-${fileName}`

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
