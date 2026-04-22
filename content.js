const TARGET_PATH = "/feed/subscriptions";
const HIDDEN_ATTRIBUTE = "data-yt-most-relevant-hidden";

function normalizeText(value) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function isSubscriptionsPage() {
  return window.location.pathname === TARGET_PATH;
}

function findSectionHeading(section) {
  const headingSelectors = [
    "#title",
    "#header #title",
    "yt-formatted-string#title",
    "h2",
    "h3"
  ];

  for (const selector of headingSelectors) {
    const element = section.querySelector(selector);
    const text = normalizeText(element?.textContent ?? "");

    if (text) {
      return text;
    }
  }

  return "";
}

function hideMatchingSections() {
  const sections = document.querySelectorAll(
    "ytd-rich-section-renderer, ytd-item-section-renderer, ytd-shelf-renderer"
  );

  for (const section of sections) {
    const heading = findSectionHeading(section);
    const shouldHide = heading === "most relevant";

    if (shouldHide) {
      section.setAttribute(HIDDEN_ATTRIBUTE, "true");
    } else {
      section.removeAttribute(HIDDEN_ATTRIBUTE);
    }
  }
}

function applyVisibility() {
  if (!isSubscriptionsPage()) {
    document
      .querySelectorAll(`[${HIDDEN_ATTRIBUTE}]`)
      .forEach((section) => section.removeAttribute(HIDDEN_ATTRIBUTE));
    return;
  }

  hideMatchingSections();
}

let scheduled = false;

function scheduleApplyVisibility() {
  if (scheduled) {
    return;
  }

  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    applyVisibility();
  });
}

const observer = new MutationObserver(() => {
  scheduleApplyVisibility();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

window.addEventListener("yt-navigate-finish", scheduleApplyVisibility);
window.addEventListener("popstate", scheduleApplyVisibility);

scheduleApplyVisibility();
