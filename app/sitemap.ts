import type { MetadataRoute } from 'next';
import { origin } from './site-origin';
export default function sitemap(): MetadataRoute.Sitemap {
 const langs = {en:origin+'/',kk:origin+'/kk','x-default':origin+'/'};
 const reader = {en:origin+'/read/en',kk:origin+'/read/kk'};
 return [{url:origin+'/',alternates:{languages:langs}},{url:origin+'/kk',alternates:{languages:langs}},{url:origin+'/read/en',alternates:{languages:reader}},{url:origin+'/read/kk',alternates:{languages:reader}}];
}
