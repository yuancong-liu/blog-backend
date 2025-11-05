import sharp from 'sharp';
import { storage, db, collections } from '@/config/firebase';
import { v4 as uuidv4 } from 'uuid';
import type { ImageAsset } from '@/types/blog.types';
import { FieldValue, type Timestamp, type DocumentSnapshot } from 'firebase-admin/firestore';
import type { File } from '@google-cloud/storage';

type ImageVariant = {
  name: string;
  width: number;
  quality: number;
};

const IMAGE_VARIANTS: ImageVariant[] = [
  { name: 'thumbnail', width: 400, quality: 80 },
  { name: 'medium', width: 1024, quality: 85 },
  { name: 'large', width: 1920, quality: 90 },
];

export class ImageService {
  private bucket = storage.bucket();

  async uploadImage(
    file: Buffer,
    filename: string,
    mimeType: string,
    postId?: string
  ): Promise<ImageAsset> {
    const imageId = uuidv4();
    const ext = filename.split('.').pop() || 'jpg';
    const basePath = postId ? `posts/${postId}` : 'uploads';

    const metadata = await sharp(file).metadata();
    const urls: Record<string, string> = {};

    const originalPath = `${basePath}/${imageId}/original.${ext}`;
    const originalFile = this.bucket.file(originalPath);
    await originalFile.save(file, {
      metadata: {
        contentType: mimeType,
        cacheControl: 'public, max-age=31536000',
      },
    });
    await originalFile.makePublic();
    urls.originalUrl = originalFile.publicUrl();

    const variants = await Promise.all(
      IMAGE_VARIANTS.map(async (variant) => {
        if (metadata.width && metadata.width <= variant.width) {
          return null;
        }

        const resized = await sharp(file)
          .resize(variant.width, undefined, {
            withoutEnlargement: true,
            fit: 'inside',
          })
          .jpeg({ quality: variant.quality, progressive: true })
          .toBuffer();

        const variantPath = `${basePath}/${imageId}/${variant.name}.jpg`;
        const variantFile = this.bucket.file(variantPath);

        await variantFile.save(resized, {
          metadata: {
            contentType: 'image/jpeg',
            cacheControl: 'public, max-age=31536000',
          },
        });
        await variantFile.makePublic();

        return {
          name: variant.name,
          url: variantFile.publicUrl(),
        };
      })
    );

    variants.filter(Boolean).forEach((variant) => {
      if (variant) {
        urls[`${variant.name}Url`] = variant.url;
      }
    });

    const imageAsset: ImageAsset = {
      id: imageId,
      originalUrl: urls.originalUrl || '',
      thumbnailUrl: urls.thumbnailUrl,
      mediumUrl: urls.mediumUrl,
      largeUrl: urls.largeUrl,
      width: metadata.width,
      height: metadata.height,
      size: file.length,
      mimeType,
      uploadedAt: FieldValue.serverTimestamp() as unknown as Timestamp,
    };

    await db
      .collection(collections.images)
      .doc(imageId)
      .set({
        ...imageAsset,
        postId,
        filename,
      });

    return imageAsset;
  }

  async deleteImage(imageId: string): Promise<void> {
    const imageDoc = await db.collection(collections.images).doc(imageId).get();

    if (!imageDoc.exists) {
      throw new Error('Image not found');
    }

    const imageData = imageDoc.data();
    if (!imageData) {
      throw new Error('Image data not found');
    }
    const postId = imageData.postId;
    const basePath = postId ? `posts/${postId}` : 'uploads';

    const files = await this.bucket.getFiles({
      prefix: `${basePath}/${imageId}/`,
    });

    await Promise.all(files[0].map((file: File) => file.delete()));

    await db.collection(collections.images).doc(imageId).delete();
  }

  async optimizeImage(buffer: Buffer): Promise<Buffer> {
    const metadata = await sharp(buffer).metadata();

    if (!metadata.width || !metadata.height) {
      throw new Error('Invalid image');
    }

    const maxWidth = 2400;
    const shouldResize = metadata.width > maxWidth;

    let pipeline = sharp(buffer);

    if (shouldResize) {
      pipeline = pipeline.resize(maxWidth, undefined, {
        withoutEnlargement: true,
        fit: 'inside',
      });
    }

    if (metadata.format === 'png' && metadata.channels === 4) {
      return pipeline.png({ quality: 90, compressionLevel: 9 }).toBuffer();
    } else {
      return pipeline.jpeg({ quality: 85, progressive: true }).toBuffer();
    }
  }

  async getImagesByPost(postId: string): Promise<ImageAsset[]> {
    const snapshot = await db.collection(collections.images).where('postId', '==', postId).get();

    return snapshot.docs.map(
      (doc: DocumentSnapshot) =>
        ({
          id: doc.id,
          ...doc.data(),
        }) as ImageAsset
    );
  }
}

export const imageService = new ImageService();
