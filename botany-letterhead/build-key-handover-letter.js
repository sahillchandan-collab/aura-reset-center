// Builds an example key handover acknowledgement on the Botany Properties letterhead: signed and stamped.
// Usage: node build-key-handover-letter.js
//   (writes examples/Botany_Properties_Key_Handover_Acknowledgement_EXAMPLE.docx)
// The client and property details are sample data. The signature is a typed sample in a script font
// (assets/signature-sahill-sample.png): replace it with a scan of the real signature before real use.
const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, AlignmentType, Table, TableRow, TableCell,
  WidthType, BorderStyle, ShadingType, HorizontalPositionRelativeFrom, VerticalPositionRelativeFrom,
  TextWrappingType, LevelFormat } = require('docx');

const A = (f) => path.join(__dirname, 'assets', f);
const GREEN = '283718';
const MUTED = '5A6B4A';
const EMU = 914400;
const barH = (40 / 2550) * 8.5 * EMU;

// ---- Letter details (edit these) ----
const L = {
  date: '10 December 2026',
  ref: 'BP/KH/2026/014',
  client: 'Mr. John Smith',
  clientRole: 'Owner',
  unit: 'Apartment 1204',
  building: 'Sample Residences',
  community: 'Arjan, Dubai, United Arab Emirates',
  purpose: 'marketing the apartment for lease, conducting viewings with prospective tenants and handing over to the incoming tenant',
  items: [
    ['Main door key', '2'],
    ['Bedroom door keys', '2'],
    ['Building access cards', '2'],
    ['Parking remote / tag', '1'],
    ['Mailbox key', '1'],
  ],
  condition: 'Keys and cards received in working order. Apartment vacant, furnished as per the owner’s inventory.',
  signer: 'Sahill Jarnail Chandan Jarnail',
  designation: 'Owner',
};

const header = new Header({ children: [new Paragraph({ children: [new ImageRun({
  type: 'png', data: fs.readFileSync(A('letterhead-header-band.png')),
  transformation: { width: 816, height: Math.round(816 * 560 / 2550) },
  floating: {
    horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 },
    verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: 0 },
    wrap: { type: TextWrappingType.TOP_AND_BOTTOM }, behindDocument: true, allowOverlap: true,
  },
})] })] });

const footer = new Footer({ children: [
  new Paragraph({ alignment: AlignmentType.CENTER,
    border: { top: { style: BorderStyle.SINGLE, size: 6, color: GREEN, space: 6 } }, spacing: { before: 0, after: 0 },
    children: [new TextRun({ text: 'BOTANY PROPERTIES L.L.C', bold: true, color: GREEN, size: 18, characterSpacing: 40 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40, after: 0 },
    children: [new TextRun({ text: 'Dubai, United Arab Emirates', color: MUTED, size: 16 })] }),
  new Paragraph({ children: [new ImageRun({
    type: 'png', data: fs.readFileSync(A('letterhead-footer-bar.png')),
    transformation: { width: 816, height: 13 },
    floating: {
      horizontalPosition: { relative: HorizontalPositionRelativeFrom.PAGE, offset: 0 },
      verticalPosition: { relative: VerticalPositionRelativeFrom.PAGE, offset: Math.round(11 * EMU - barH) },
      wrap: { type: TextWrappingType.NONE }, behindDocument: true, allowOverlap: true,
    },
  })] }),
] });

// Stamp sits in its own middle column between the two sign-off blocks, so it never touches text.
const stamp = new ImageRun({
  type: 'png', data: fs.readFileSync(A('botany-stamp-for-documents.png')),
  transformation: { width: 118, height: 118, rotation: -8 },
});
const signature = new ImageRun({
  type: 'png', data: fs.readFileSync(A('signature-sahill-sample.png')),
  transformation: { width: 150, height: Math.round(150 * 288 / 1174) },
});

const P = (children, opts = {}) => new Paragraph({ spacing: { after: 100, line: 252 }, ...opts, children });
const T = (text, o = {}) => new TextRun({ text, ...o });
const keep = { keepNext: true, keepLines: true };
const numbered = (children) => P(children, { numbering: { reference: 'numbers', level: 0 }, alignment: AlignmentType.JUSTIFIED, spacing: { after: 60, line: 247 } });

// Items table
const cols = [5960, 2400];
const cell = (text, i, { head = false, bold = false } = {}) => new TableCell({
  width: { size: cols[i], type: WidthType.DXA },
  shading: head ? { type: ShadingType.CLEAR, fill: 'E9EEE3', color: 'auto' } : undefined,
  margins: { top: 50, bottom: 50, left: 110, right: 110 },
  children: [new Paragraph({ alignment: i === 1 ? AlignmentType.CENTER : AlignmentType.LEFT, spacing: { after: 0 },
    children: [new TextRun({ text, bold: bold || head, size: 20, color: head ? GREEN : undefined })] })],
});
const total = L.items.reduce((s, [, q]) => s + Number(q), 0);
const table = new Table({
  width: { size: 8360, type: WidthType.DXA }, columnWidths: cols,
  rows: [
    new TableRow({ children: [cell('Item received', 0, { head: true }), cell('Quantity', 1, { head: true })] }),
    ...L.items.map(([n, q]) => new TableRow({ cantSplit: true, children: [cell(n, 0), cell(q, 1)] })),
    new TableRow({ children: [cell('Total items', 0, { bold: true }), cell(String(total), 1, { bold: true })] }),
  ],
});

const line = (lbl, value = '______________________________') => P([T(lbl, { bold: true }), T(value)], { spacing: { after: 70 }, ...keep });

const NB = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: NB, bottom: NB, left: NB, right: NB, insideHorizontal: NB, insideVertical: NB };
const sp = (children, o = {}) => new Paragraph({ spacing: { after: 50, line: 240 }, ...o, children });
const label = (t) => sp([T(t, { bold: true, color: GREEN, size: 17, characterSpacing: 30 })], { spacing: { after: 30 } });
const kv = (k, v) => sp([T(k, { bold: true }), T(v)]);
function signTable() {
  const w = [3500, 1760, 3100];
  const c = (i, children, o = {}) => new TableCell({ width: { size: w[i], type: WidthType.DXA }, borders: noBorders,
    margins: { top: 0, bottom: 0, left: i ? 80 : 0, right: 80 }, ...o, children });
  return new Table({ width: { size: 8360, type: WidthType.DXA }, columnWidths: w, borders: noBorders,
    rows: [new TableRow({ cantSplit: true, children: [
      c(0, [label('RECEIVED BY'), sp([T('For and on behalf of', { bold: true })], { spacing: { after: 0 } }),
        sp([T('BOTANY PROPERTIES L.L.C', { bold: true })], { spacing: { after: 0 } }),
        sp([signature], { spacing: { before: 20, after: 0 } }),
        kv('Name: ', L.signer), kv('Designation: ', L.designation), kv('Date: ', L.date)]),
      c(1, [sp([stamp], { alignment: AlignmentType.CENTER, spacing: { before: 160 } })]),
      c(2, [label('HANDED OVER BY'), sp([T('Owner', { bold: true })], { spacing: { after: 0 } }),
        sp([T('')], { spacing: { after: 0 } }),
        sp([T('Signature: ', { bold: true }), T('___________________')], { spacing: { before: 330, after: 50 } }),
        kv('Name: ', L.client), kv('Date: ', '_______________________')]),
    ] })] });
}

const body = [
  P([T('KEY HANDOVER ACKNOWLEDGEMENT', { bold: true, size: 28, color: GREEN })], { spacing: { after: 160 }, ...keep }),
  P([T('Date: ', { bold: true }), T(L.date), T('  Ref: ', { bold: true }), T(L.ref)]),
  P([T('To: ', { bold: true }), T(`${L.client}, ${L.clientRole}`)]),
  P([T('Property: ', { bold: true }), T(`${L.unit}, ${L.building}, ${L.community}`)], { spacing: { after: 160 } }),
  P([T(`Dear ${L.client},`)]),
  P([T('This letter confirms that '), T('BOTANY PROPERTIES L.L.C', { bold: true }),
    T(` has today received the following keys and access items for the above property from you, for the purpose of ${L.purpose}.`)],
    { alignment: AlignmentType.JUSTIFIED, spacing: { after: 140, line: 252 } }),
  table,
  P([T('Condition on receipt: ', { bold: true }), T(L.condition)], { spacing: { before: 120, after: 140 } }),
  P([T('While the keys are in our care, Botany Properties undertakes to:')], { spacing: { after: 80 }, ...keep }),
  numbered([T('Keep the keys and access items secure at our office and record every time they are taken out and returned.')]),
  numbered([T('Use them only for the purpose stated above, and arrange viewings with your prior approval.')]),
  numbered([T('Not make copies or hand the keys to any third party without your written consent, other than to the incoming tenant at a signed handover.')]),
  numbered([T('Return all items to you, or to a person you nominate in writing, within two working days of your written request.')]),
  P([T('Please sign below to confirm the handover. A copy of this acknowledgement is provided for your records.')],
    { alignment: AlignmentType.JUSTIFIED, spacing: { before: 100, after: 180 } }),

  signTable(),
];

const doc = new Document({
  styles: { default: { document: { run: { font: 'Calibri', size: 20, color: '1A1A1A' } } } },
  numbering: { config: [
    { reference: 'numbers', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
  ] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 3150, right: 1440, bottom: 1400, left: 1440, header: 0, footer: 500 } } },
    headers: { default: header }, footers: { default: footer },
    children: body,
  }],
});

const out = path.join(__dirname, 'examples', 'Botany_Properties_Key_Handover_Acknowledgement_EXAMPLE.docx');
Packer.toBuffer(doc).then(b => { fs.writeFileSync(out, b); console.log('written', out); });
