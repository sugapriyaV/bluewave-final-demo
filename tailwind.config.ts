import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
theme:{extend:{colors:{ivory:"#FFFFFF",sand:"#D3E6E6",gold:"#02DAD7",goldd:"#007C80",ink:"#111111",mist:"#F3F4F6",chart:"#007C80"},
fontFamily:{serif:["var(--font-sans)","sans-serif"],sans:["var(--font-sans)","sans-serif"]}}},plugins:[]} satisfies Config;
