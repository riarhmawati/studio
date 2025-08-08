import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19.3,2.5c-2.8,2.8-2.8,7.4,0,10.2s7.4,2.8,10.2,0" transform="translate(-8, 0)" />
      <path d="M6.3,13.5c-2.8,2.8-2.8,7.4,0,10.2s7.4,2.8,10.2,0" transform="translate(-2, -8)" />
      <path d="M12.8,8.5c-2.8,2.8-2.8,7.4,0,10.2s7.4,2.8,10.2,0" transform="translate(-8, -3)" />
    </svg>
  ),
};
