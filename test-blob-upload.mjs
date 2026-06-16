import { put } from '@vercel/blob';

const token = process.env.BLOB_READ_WRITE_TOKEN;
console.log('[Test] Token available:', !!token);
console.log('[Test] Token starts with:', token ? token.substring(0, 20) : 'N/A');

if (!token) {
  console.error('[Test] BLOB_READ_WRITE_TOKEN not set!');
  process.exit(1);
}

try {
  const buffer = Buffer.from('test content');
  const result = await put(`test-${Date.now()}.txt`, buffer, {
    access: 'private',
    contentType: 'text/plain',
  });
  console.log('[Test] Upload successful:', result.url);
} catch (error) {
  console.error('[Test] Upload failed:', error.message);
  console.error('[Test] Error details:', error);
}
