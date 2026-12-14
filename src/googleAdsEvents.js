const NEW_GOOGLE_ADS_ACCOUNT_ID = "AW-18625693536";

// These destinations were copied from the matching Google Ads actions.
export const GOOGLE_ADS_CONVERSION_ACTIONS = Object.freeze({
  form: Object.freeze({
    actionId: "7944588627",
    sendTo: `${NEW_GOOGLE_ADS_ACCOUNT_ID}/uzuaCNOao8wdEOCOtrFF`,
  }),
  whatsapp: Object.freeze({
    sendTo: `${NEW_GOOGLE_ADS_ACCOUNT_ID}/ry1WCMC2ocwdEOCOtrFF`,
  }),
  phone: Object.freeze({
    sendTo: `${NEW_GOOGLE_ADS_ACCOUNT_ID}/NB-ECNCao8wdEOCOtrFF`,
  }),
});

function isConfiguredSendTo(sendTo) {
  return Boolean(sendTo) && !sendTo.includes("_TODO");
}

export function reportNewGoogleAdsConversion(actionName, params = {}) {
  const action = GOOGLE_ADS_CONVERSION_ACTIONS[actionName];
  if (!action || !isConfiguredSendTo(action.sendTo)) {
    if (import.meta.env?.DEV) {
      console.info(`[Google Ads] ${actionName} aguardando o label completo da conversão.`);
    }
    return false;
  }

  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return false;
  }

  window.gtag("event", "conversion", {
    send_to: action.sendTo,
    ...params,
  });
  return true;
}
