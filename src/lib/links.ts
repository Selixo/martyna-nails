export const isExternal = (href: string) => /^https?:\/\//.test(href);

export const isProtocol = (href: string) => /^(tel|mailto|sms):/.test(href);
