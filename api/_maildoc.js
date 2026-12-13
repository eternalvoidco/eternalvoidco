// Phone mail apps paint a white sheet behind the message. The black has to be
// on a full-width table cell, and the message has to declare itself dark, or
// that sheet stays white around the card.
export const VOID_BG = "background-color:#000000;background-image:linear-gradient(#000000,#000000);";

export function voidMailDocument(title, inner) {
    return `<!DOCTYPE html>
<html lang="en" style="margin:0;padding:0;${VOID_BG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${title}</title>
<style>
:root { color-scheme: dark; supported-color-schemes: dark; }
html, body { margin:0!important; padding:0!important; width:100%!important; background-color:#000000!important; background-image:linear-gradient(#000000,#000000)!important; }
@media (prefers-color-scheme: dark) {
  html, body { background-color:#000000!important; background-image:linear-gradient(#000000,#000000)!important; }
}
</style>
</head>
<body class="body" style="margin:0;padding:0;width:100%;${VOID_BG}">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#000000" style="width:100%;min-width:100%;border-collapse:collapse;${VOID_BG}">
<tr>
<td align="center" bgcolor="#000000" style="${VOID_BG}padding:28px 12px;">
${inner}
</td>
</tr>
</table>
</body>
</html>`;
}
