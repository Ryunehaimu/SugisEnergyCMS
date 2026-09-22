import { prisma } from './prisma';

export async function getCmsData() {
  try {
    const contents = await prisma.cmsContent.findMany();
    if (contents.length === 0) return null;

    const data: Record<string, any> = {};
    contents.forEach((item) => {
      data[item.key] = item.data;
    });

    return data;
  } catch (error) {
    console.error('Error fetching CMS data from DB:', error);
    return null;
  }
}
