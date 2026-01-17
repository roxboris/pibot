import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';

export interface ProcessedImages {
  preview: { path: string; url: string };
  full: { path: string; url: string };
  metadata: { width: number; height: number; fileSize: bigint };
}

export class ImageProcessingService {
  constructor(
    private readonly uploadDir: string,
    private readonly baseUrl: string
  ) {}

  async processPhoto(filePath: string, filename: string): Promise<ProcessedImages> {
    const metadata = await sharp(filePath).metadata();
    const stats = await fs.stat(filePath);

    const previewFilename = `preview_${filename}`;
    const previewPath = path.join(this.uploadDir, 'previews', previewFilename);
    
    await sharp(filePath)
      .resize(800, 800, { fit: 'inside', withoutEnlargement: true })
      .composite([{
        input: Buffer.from(
          '<svg width="800" height="800"><text x="50%" y="50%" text-anchor="middle" font-size="48" fill="rgba(255,255,255,0.3)" transform="rotate(-45 400 400)">PREVIEW</text></svg>'
        ),
        gravity: 'center'
      }])
      .jpeg({ quality: 80 })
      .toFile(previewPath);

    const fullFilename = `full_${filename}`;
    const fullPath = path.join(this.uploadDir, 'full', fullFilename);
    await fs.rename(filePath, fullPath);

    return {
      preview: {
        path: previewPath,
        url: `${this.baseUrl}/uploads/previews/${previewFilename}`
      },
      full: {
        path: fullPath,
        url: `${this.baseUrl}/uploads/full/${fullFilename}`
      },
      metadata: {
        width: metadata.width || 0,
        height: metadata.height || 0,
        fileSize: BigInt(stats.size)
      }
    };
  }
}
