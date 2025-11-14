export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2.5a9.5 9.5 0 0 0 -9.5 9.5a9.5 9.5 0 0 0 9.5 9.5a9.5 9.5 0 0 0 9.5 -9.5" />
    <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" />
    <path d="M2.5 12a9.5 9.5 0 0 1 9.5 -9.5" />
    <path d="M12 2.5l4.5 4.5" />
    <path d="M12 2.5l-4.5 4.5" />
    <path d="M12 12l4.5 4.5" />
    <path d="M12 12l-4.5 4.5" />
    <path d="M12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0" />
  </svg>
);
