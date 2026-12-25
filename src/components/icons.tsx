const base = { "aria-hidden": true, focusable: false, viewBox: "0 0 24 24" } as const;

export const WhatsAppIcon = ({ className = "size-6" }: { className?: string }) => (
  <svg {...base} className={className} fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.200 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.300.7 3.100.6.5-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200l-.7-.3Z" /></svg>
);
export const PlusIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 22 22" className={className} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M11 2.500v17M2.500 11h17" /></svg>
);
export const ChevronIcon = ({ className = "size-4" }: { className?: string }) => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="m3.500 6 4.500 4.500L12.500 6" /></svg>
);
export const CheckIcon = ({ className = "size-6" }: { className?: string }) => (
  <svg {...base} className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 4.500 4.500L19 7" /></svg>
);
export const ExternalIcon = ({ className = "size-4" }: { className?: string }) => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h8v8M13 3 3.500 12.500" /></svg>
);
