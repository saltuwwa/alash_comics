import type {Metadata} from "next";
import {Landing} from "../landing";
export const metadata:Metadata={title:"АЛАШ: ОЯН! — Тарихи комикс",description:"Бір хат. Бүкіл елдің ертеңі. 1917 жылғы оқиғаларға негізделген комиксті қазақша тегін оқыңыз.",alternates:{canonical:"/kk",languages:{en:"/","kk":"/kk","x-default":"/"}},openGraph:{title:"АЛАШ: ОЯН!",images:["/comic/kk/01.webp?v=2"],locale:"kk_KZ"}};
export default function Page(){return <Landing lang="kk"/>}
