import { getCollection } from 'astro:content';
import { byRank, type ProjectCard } from './explore';
export const cards=async ():Promise<ProjectCard[]> => (await getCollection('projects')).map(({id,data})=>({id,...data})).sort(byRank);
