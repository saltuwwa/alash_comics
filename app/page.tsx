import type {Metadata} from "next";
import {Landing} from "./landing";
import {origin} from "./site-origin";
export const metadata:Metadata={alternates:{canonical:"/",languages:{en:"/","kk":"/kk","x-default":"/"}},openGraph:{title:"ALASH: AWAKEN! — Historical graphic novel",description:"One letter. A nation's future. Read the illustrated story of 1917 free.",url:origin,type:"website",images:["/comic/en/01.webp?v=2"]},twitter:{card:"summary_large_image",images:["/comic/en/01.webp?v=2"]}};
export default function Page(){return <Landing lang="en"/>}
