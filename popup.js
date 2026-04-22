const STORAGE_KEY = "enabled";

const toggle = document.getElementById("enabled-toggle");
const statusText = document.getElementById("status-text");

function renderStatus(enabled) {
  statusText.textContent = enabled
    ? 'The "Most relevant" section will be hidden.'
    : 'The "Most relevant" section will stay visible.';
}

chrome.storage.sync.get({ [STORAGE_KEY]: true }, (result) => {
  const enabled = result[STORAGE_KEY];
  toggle.checked = enabled;
  renderStatus(enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;

  chrome.storage.sync.set({ [STORAGE_KEY]: enabled }, () => {
    renderStatus(enabled);
  });
});
