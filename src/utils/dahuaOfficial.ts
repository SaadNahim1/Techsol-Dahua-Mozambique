/**
 * Utility for official Dahua Security product integrations, datasheets, and references
 * Based on https://www.dahuasecurity.com/
 */

import { Product } from '../types';

export function isDahuaProduct(product?: Product | { brand?: string; model?: string; name?: string } | null): boolean {
  if (!product) return false;
  const brand = (product.brand || '').toLowerCase();
  const model = (product.model || '').toUpperCase();
  const name = (product.name || '').toLowerCase();

  return (
    brand.includes('dahua') ||
    model.startsWith('DH-') ||
    model.startsWith('DHI-') ||
    model.startsWith('HAC-') ||
    model.startsWith('IPC-') ||
    model.startsWith('XVR') ||
    model.startsWith('NVR') ||
    model.startsWith('PFM') ||
    name.includes('dahua')
  );
}

/**
 * Returns the official Dahua Security search/product documentation page URL
 * e.g. https://www.dahuasecurity.com/search?keyword=DH-HAC-HFW1209CP-A-LED
 */
export function getDahuaOfficialUrl(product: Product): string {
  if (product.dahuaOfficialUrl) {
    return product.dahuaOfficialUrl;
  }
  const cleanModel = product.model.trim();
  return `https://www.dahuasecurity.com/search?keyword=${encodeURIComponent(cleanModel)}`;
}

/**
 * Returns the direct or documentation URL for the product datasheet
 */
export function getDahuaDatasheetUrl(product: Product): string {
  if (product.datasheetUrl) {
    return product.datasheetUrl;
  }
  const cleanModel = product.model.trim();
  return `https://www.dahuasecurity.com/search?keyword=${encodeURIComponent(cleanModel)}`;
}

/**
 * Generates an official, printable Techsol + Dahua Technical Datasheet
 * that opens in a clean window ready to print or save as PDF
 */
export function openPrintableDatasheet(product: Product): void {
  const isDahua = isDahuaProduct(product);
  const printWindow = window.open('', '_blank', 'width=900,height=1000');
  if (!printWindow) {
    // If popup blocked, open Dahua search directly
    window.open(getDahuaDatasheetUrl(product), '_blank');
    return;
  }

  const specsRows = Object.entries(product.specs || {})
    .map(
      ([key, val]) => `
      <tr>
        <td style="padding: 9px 14px; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #475569; width: 35%; background: #F8FAFC;">${key}</td>
        <td style="padding: 9px 14px; border-bottom: 1px solid #E2E8F0; color: #0F172A; font-weight: 500;">${val}</td>
      </tr>
    `
    )
    .join('');

  const highlightsList = (product.highlights || [])
    .map((h) => `<li style="margin-bottom: 6px; color: #334155;">${h}</li>`)
    .join('');

  const html = `
    <!DOCTYPE html>
    <html lang="pt">
    <head>
      <meta charset="utf-8" />
      <title>Ficha Técnica Oficial - ${product.model} | TECHSOL Moçambique</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          margin: 0;
          padding: 30px;
          color: #0F172A;
          background: #FFFFFF;
        }
        @media print {
          body { padding: 0; }
          .no-print { display: none !important; }
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 3px solid #D3121A;
          padding-bottom: 20px;
          margin-bottom: 25px;
        }
        .logo-title {
          font-size: 26px;
          font-weight: 900;
          color: #0F172A;
          letter-spacing: -0.5px;
        }
        .logo-sub {
          font-size: 11px;
          color: #64748B;
          font-weight: 600;
          margin-top: 2px;
        }
        .badge-dahua {
          display: inline-block;
          background: #FEF2F2;
          color: #D3121A;
          border: 1px solid #FECACA;
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
          margin-bottom: 6px;
        }
        .prod-grid {
          display: flex;
          gap: 25px;
          margin-bottom: 25px;
        }
        .prod-img {
          width: 240px;
          height: 240px;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px;
          background: #F8FAFC;
        }
        .prod-img img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }
        .prod-info {
          flex: 1;
        }
        .model-title {
          font-size: 22px;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 4px 0;
        }
        .model-code {
          font-family: monospace;
          color: #D3121A;
          font-size: 14px;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .desc {
          font-size: 13px;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 14px;
        }
        .specs-table {
          width: 100%;
          border-collapse: collapse;
          border: 1px solid #E2E8F0;
          border-radius: 8px;
          overflow: hidden;
          font-size: 12px;
          margin-top: 15px;
        }
        .actions-bar {
          background: #F1F5F9;
          padding: 12px 20px;
          border-radius: 10px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }
        .btn {
          background: #D3121A;
          color: #FFFFFF;
          border: none;
          padding: 8px 18px;
          border-radius: 8px;
          font-weight: bold;
          font-size: 13px;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .btn-outline {
          background: #FFFFFF;
          color: #0F172A;
          border: 1px solid #CBD5E1;
        }
        .footer {
          margin-top: 35px;
          border-top: 1px solid #E2E8F0;
          padding-top: 15px;
          font-size: 11px;
          color: #64748B;
          display: flex;
          justify-content: space-between;
        }
      </style>
    </head>
    <body>
      <div class="actions-bar no-print">
        <div>
          <strong style="color: #0F172A; font-size: 13px;">Ficha Técnica Comercial & Especificações</strong>
          <span style="color: #64748B; font-size: 12px; margin-left: 8px;">TECHSOL SU LDA · Distribuidor Moçambique</span>
        </div>
        <div style="display: flex; gap: 10px;">
          <button class="btn" onclick="window.print()">🖨️ Imprimir / Guardar PDF</button>
          <a class="btn btn-outline" href="${getDahuaOfficialUrl(product)}" target="_blank">🌐 Ver no DahuaSecurity.com</a>
        </div>
      </div>

      <div class="header">
        <div>
          <div class="logo-title">TECHSOL</div>
          <div class="logo-sub">Segurança Inteligente. Futuro Garantido. | Maputo, Moçambique</div>
          <div style="font-size: 10px; color: #94A3B8; margin-top: 2px;">Av. Josina Machel 923 · Tel/WhatsApp: +258 84 000 0000 · info@techsol.co.mz</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 18px; font-weight: 900; color: #D3121A;">alhua</div>
          <div style="font-size: 9px; font-weight: 800; letter-spacing: 1px; color: #0F172A;">TECHNOLOGY</div>
          <div style="font-size: 10px; font-weight: 700; color: #0066CC; margin-top: 2px;">MOZAMBIQUE PARTNER 🇲🇿</div>
        </div>
      </div>

      <div class="prod-grid">
        <div class="prod-img">
          <img src="${product.image}" alt="${product.name}" onerror="this.src='/images/cam_hfw1439.jpg'" />
        </div>
        <div class="prod-info">
          <div class="badge-dahua">${isDahua ? 'Equipamento Oficial Dahua Security' : product.brand}</div>
          <h1 class="model-title">${product.name}</h1>
          <div class="model-code">Modelo / Referência: ${product.model} · SKU: ${product.sku}</div>
          <p class="desc">${product.description}</p>
          <div style="font-size: 12px; color: #0F172A; font-weight: 600; margin-bottom: 6px;">Destaques do Equipamento:</div>
          <ul style="font-size: 12px; padding-left: 18px; margin: 0 0 12px 0;">
            ${highlightsList}
          </ul>
          <div style="display: flex; gap: 20px; font-size: 12px; background: #F8FAFC; padding: 10px 14px; border-radius: 8px; border: 1px solid #E2E8F0;">
            <div><strong>Garantia:</strong> ${product.warranty}</div>
            <div><strong>Disponibilidade:</strong> ${product.stockStatus}</div>
            <div><strong>Preço B2B:</strong> ${new Intl.NumberFormat('pt-MZ').format(product.priceMZN)} MT</div>
          </div>
        </div>
      </div>

      <h2 style="font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; color: #334155; margin-top: 20px; border-bottom: 2px solid #E2E8F0; padding-bottom: 6px;">
        Especificações Técnicas Oficiais
      </h2>

      <table class="specs-table">
        <tbody>
          ${specsRows}
        </tbody>
      </table>

      <div class="footer">
        <div>Documento emitido por TECHSOL SU LDA · Fornecedor oficial Dahua em Moçambique · Suporte: Av. Josina Machel 923, Maputo</div>
        <div>Fonte: www.dahuasecurity.com · Garantia Oficial 1 Ano</div>
      </div>
    </body>
    </html>
  `;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
}
