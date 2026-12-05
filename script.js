// Add the live URL for each project when it is available.
const projectLinks = {
  claims: "https://medcheck-cancer-claim-verifier-uwcgw6w22q3btep5pjjmet.streamlit.app/",
  roads: "",
};

for (const [project, url] of Object.entries(projectLinks)) {
  const shortcut = document.querySelector(`[data-demo="${project}"]`);
  if (!shortcut || !url) continue;

  shortcut.href = url;
  shortcut.target = "_blank";
  shortcut.rel = "noopener noreferrer";
  shortcut.removeAttribute("aria-disabled");
  shortcut.classList.remove("is-pending");
  shortcut.querySelector("small")?.remove();
}
