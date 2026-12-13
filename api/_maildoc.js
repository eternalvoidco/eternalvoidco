// Phone mail apps in dark mode repaint a black message onto a white page.
// These messages are already black. "light only" tells the app not to recolor
// them, and the gradient repeats the black in a form those apps leave alone.
export const VOID_BG = "background-color:#000000;background-image:linear-gradient(#000000,#000000);";

export function voidMailDocument(title, inner) {
    return `<!DOCTYPE html>
<html lang="en" style="margin:0;padding:0;${VOID_BG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${title}</title>
<style>
:root { color-scheme: light only; supported-color-schemes: light; }
html,body { margin:0!important; padding:0!important; background-color:#000000!important; background-image:linear-gradient(#000000,#000000)!important; }
@media (prefers-color-scheme: dark) {
  html,body { background-color:#000000!important; background-image:linear-gradient(#000000,#000000)!important; }
}
</style>
</head>
<body style="margin:0;padding:0;${VOID_BG}">
${inner}
</body>
</html>`;
}
