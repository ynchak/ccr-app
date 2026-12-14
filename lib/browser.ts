/**
 * Open each link in a new tab.
 * noreferrer: gomer resets the connection (ERR_CONNECTION_RESET) when a Referer from this app is sent.
 * noopener: the new tab gets no window.opener link back to the app.
 */
export const openInNewTabs = (links: string[]) => {
  for (const link of links) {
    window.open(link, '_blank', 'noopener,noreferrer');
  }
};

export const copyToClipboard = (text: string) => navigator.clipboard.writeText(text);
