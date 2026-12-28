# Botany Sales CRM

Yasir's sales CRM for Botany Properties, adapted from the Yontro sales CRM.
Published at https://claude.ai/artifact/DM4M7XQtSpKgHNwQVL1teT with the capabilities in `capabilities.json`.

- `index.html` is the published page (images embedded as data URIs).
- `botany-knowledge.js` holds the sales knowledge (`PRODUCT`, `PSYCH`) copied into the page.
- `build/test.js` + `build/stub.js`: Playwright test with an in-memory `window.claude` stub.
  Run: `NODE_PATH=/opt/node22/lib/node_modules node crm/sales/build/test.js` (paths inside may need adjusting).
- `build/test-a2a.js`: checks the A2A agreement document type (Papers → Make a document). Run: `node crm/sales/build/test-a2a.js`.
- Brochure and invitation designs live in `brochureHTML(d)` and `inviteHTML(d)` in `index.html`.
