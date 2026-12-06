// Cloudinary path, tested without network: the SDK's upload call is replaced by a fake.
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetModules();
});

describe('saveProductImage with Cloudinary configured', () => {
  it('stores WebP resized to 1200 px and returns an f_auto,q_auto delivery URL', async () => {
    vi.stubEnv('CLOUDINARY_CLOUD_NAME', 'demo-cloud');
    vi.stubEnv('CLOUDINARY_API_KEY', 'key');
    vi.stubEnv('CLOUDINARY_API_SECRET', 'secret');
    vi.resetModules();

    const { v2: cloudinary } = await import('cloudinary');
    const uploadSpy = vi.spyOn(cloudinary.uploader, 'upload_stream').mockImplementation((options, callback) => ({
      end: () => callback(null, { public_id: 'openaisle/products/abc123', version: 1765000000 }),
    }));
    const { saveProductImage } = await import('../src/services/storage.service.js');

    const result = await saveProductImage({ buffer: Buffer.from('x'), mimetype: 'image/jpeg' }, 'http://ignored');

    expect(result).toEqual({
      storage: 'cloudinary',
      url: 'https://res.cloudinary.com/demo-cloud/image/upload/f_auto,q_auto/v1765000000/openaisle/products/abc123',
    });
    const [options] = uploadSpy.mock.calls[0];
    expect(options).toMatchObject({ folder: 'openaisle/products', format: 'webp' });
    expect(options.transformation[0]).toMatchObject({ width: 1200, height: 1200, crop: 'limit' });
  });
});
