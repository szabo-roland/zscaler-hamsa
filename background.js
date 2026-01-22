const TARGET_ISSUER_STRING = "Zscaler";

const flaggedTabs = new Set();

browser.webRequest.onHeadersReceived.addListener(
  async (details) => {
    if (details.type !== 'main_frame') return;

    try {
      const securityInfo = await browser.webRequest.getSecurityInfo(
        details.requestId,
        { certificateChain: true }
      );

      flaggedTabs.delete(details.tabId);

      if (securityInfo.state === "secure" && securityInfo.certificates.length > 0) {
        const issuer = securityInfo.certificates[0].issuer;

        console.log(`Checking issuer for Tab ${details.tabId}:`, issuer);

        if (issuer.toLowerCase().includes(TARGET_ISSUER_STRING.toLowerCase())) {
           console.log("MATCH FOUND! Flagging tab.");
           flaggedTabs.add(details.tabId);
        }
      }
    } catch (error) {
      console.error("Security Info Error:", error);
    }
  },
  { urls: ["<all_urls>"] },
  ["blocking"]
);

browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "checkCertStatus" && sender.tab) {
    const isFlagged = flaggedTabs.has(sender.tab.id);
    sendResponse({ flagged: isFlagged });
  }
});
