import type { MetadataRoute } from 'next';
import { origin } from './site-origin';
export default function robots(): MetadataRoute.Robots {
  return {rules:[{userAgent:'*',allow:'/',disallow:['/studio','/api/']},{userAgent:['GPTBot','CCBot','Google-Extended'],disallow:'/'}],sitemap:origin+'/sitemap.xml'};
}
