import type { LocalImageService } from 'astro';
import { baseService } from 'astro/assets';
import sharpService, { type SharpImageServiceConfig } from 'astro/assets/services/sharp';
import sharp from 'sharp';

/**
 * Extends Astro's Sharp image service with an `upscaleNearest` option, which upscales images with
 * nearest-neighbour sampling. Lets link previews show small images crisply, where
 * `image-rendering: pixelated` cannot be used.
 */
const imageService: LocalImageService<SharpImageServiceConfig> = {
  ...sharpService,

  propertiesToHash: [...baseService.propertiesToHash!, 'upscaleNearest'],

  async getURL(options, imageConfig, logger) {
    let url = await sharpService.getURL(options, imageConfig, logger);

    if (options.upscaleNearest) {
      url += '&upscaleNearest';
    }

    return url;
  },

  async parseURL(url, imageConfig, logger) {
    const transform = await sharpService.parseURL(url, imageConfig, logger);

    if (transform !== undefined && url.searchParams.has('upscaleNearest')) {
      transform.upscaleNearest = true;
    }

    return transform;
  },

  async transform(inputBuffer, transform, imageConfig, logger) {
    if (transform.upscaleNearest) {
      const data = await sharp(inputBuffer, { animated: true })
        .resize({ width: Number(transform.width), kernel: 'nearest' })
        .webp({ lossless: true })
        .toBuffer();

      return { data, format: 'webp' };
    }

    return sharpService.transform(inputBuffer, transform, imageConfig, logger);
  },
};

export default imageService;
