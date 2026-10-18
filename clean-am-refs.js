const fs = require('fs');
const files = ['index.html', 'faq.html', 'giveaway.html', 'partners.html', 'results.html'];

for (const file of files) {
  let c = fs.readFileSync(file, 'utf8');
  const original = c;

  // Remove hreflang="am" alternate link tags
  c = c.replace(/<link rel="alternate" hreflang="am" href="[^"]*" \/>\r?\n/g, '');
  // Remove hreflang="x-default" alternate link tags
  c = c.replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>\r?\n/g, '');
  // Remove hreflang="en" alternate link tags (redundant when only one language)
  c = c.replace(/<link rel="alternate" hreflang="en" href="[^"]*" \/>\r?\n/g, '');

  // Remove entire lang-switch div blocks (desktop nav)
  c = c.replace(/        <div class="lang-switch" aria-label="Language">\r?\n          <a href="[^"]*" class="lang-switch__link is-active"[^<]*<\/a>\r?\n          <a href="[^"]*" class="lang-switch__link"[^<]*<\/a>\r?\n        <\/div>\r?\n/g, '');
  // Remove entire lang-switch div blocks (mobile nav)
  c = c.replace(/      <div class="lang-switch" aria-label="Language">\r?\n        <a href="[^"]*" class="lang-switch__link is-active"[^<]*<\/a>\r?\n        <a href="[^"]*" class="lang-switch__link"[^<]*<\/a>\r?\n      <\/div>\r?\n/g, '');

  if (c !== original) {
    fs.writeFileSync(file, c, 'utf8');
    console.log('Updated: ' + file);
  } else {
    console.log('No changes: ' + file);
  }
}
