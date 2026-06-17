import { put } from '@vercel/blob'

export async function uploadToBlobStorage(
  file: File | Buffer | Blob | ArrayBuffer,
  fileName: string,
  mimeType: string
): Promise<{ url: string; filename: string }> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) {
    throw new Error('BLOB_READ_WRITE_TOKEN is not set — cannot upload files.')
  }

  const timestamp = Date.now()
  const uniqueFileName = `rfi-${timestamp}-${fileName}`.replace(/[^a-z0-9._-]/gi, '-').toLowerCase()

  // Normalise all input types to Uint8Array so @vercel/blob always gets a
  // concrete binary value regardless of the caller's input type.
  let fileData: Uint8Array

  if (file instanceof ArrayBuffer) {
    fileData = new Uint8Array(file)
  } else if (Buffer.isBuffer(file)) {
    fileData = new Uint8Array(file.buffer, file.byteOffset, file.byteLength)
  } else if (file instanceof Uint8Array) {
    fileData = file
  } else if (file instanceof Blob) {
    // File extends Blob — covers both cases
    fileData = new Uint8Array(await file.arrayBuffer())
  } else {
    throw new Error(`Unsupported file type: ${typeof file}`)
  }

  console.log('[Blob Upload] Uploading:', uniqueFileName, '| size:', fileData.byteLength, '| type:', mimeType)

  const result = await put(uniqueFileName, fileData, {
    access: 'public',
    contentType: mimeType,
    token,
  })

  console.log('[Blob Upload] Uploaded OK:', result.url)

  return {
    url: result.url,
    filename: fileName,
  }
}
