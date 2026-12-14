const openInNewTab = (links) => {
  for (const link of links) {
    // noreferrer: don't send Referer (gomer drops cross-site requests with it)
    // noopener: the new tab gets no window.opener link back to the app
    window.open(link, '_blank', 'noopener,noreferrer');
  }
};
const addToClipboard = (text) => {
  window.navigator.clipboard.writeText(text);
};
export { addToClipboard, openInNewTab };
