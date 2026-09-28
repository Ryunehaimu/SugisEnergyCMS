import { prisma } from './prisma';
import cmsFallback from '@/data/cms.json';

export type CmsData = Record<string, any>;

/**
 * Fetches CMS content from the database, merged over the cms.json defaults.
 * The JSON file acts as a fallback so pages keep rendering when the database
 * is unreachable or a section has not been stored yet.
 */
export async function getCmsData(): Promise<CmsData> {
  const data: CmsData = { ...(cmsFallback as object) };

  try {
    const contents = await prisma.cmsContent.findMany();
    contents.forEach((item) => {
      data[item.key] = item.data;
    });
  } catch (error) {
    console.error('Error fetching CMS data from DB:', error);
  }

  return data;
}
