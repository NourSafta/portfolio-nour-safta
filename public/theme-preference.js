try {
  var storedTheme = window.localStorage.getItem("theme");
  var prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  document.documentElement.classList.toggle(
    "dark",
    storedTheme ? storedTheme === "dark" : prefersDark
  );
} catch {
  document.documentElement.classList.remove("dark");
}
