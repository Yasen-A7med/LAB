import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { jsPDF } from 'jspdf';
import type { CertificateElement, CertificateTemplate } from '../types';
import { drawCertificateToCanvas } from './certificateRenderer';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Renders page 1 of an uploaded PDF file into a high-res PNG CertificateTemplate.
 */
export async function renderPdfTemplatePage1(file: File): Promise<CertificateTemplate> {
  const buffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
  const page = await pdf.getPage(1);

  const baseViewport = page.getViewport({ scale: 1 });
  const targetWidth = 1920;
  const scale = Math.min(2.5, Math.max(1.5, targetWidth / baseViewport.width));
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context for PDF rendering.');
  }

  await page.render({ canvas, canvasContext: ctx, viewport }).promise;
  const src = canvas.toDataURL('image/png');
  const width = canvas.width;
  const height = canvas.height;
  canvas.width = 0;
  canvas.height = 0;

  return {
    name: file.name,
    src,
    width,
    height,
    aspectRatio: width / height,
  };
}

/**
 * Generates a single multi-page PDF containing all certificates.
 */
export async function exportBatchToPdf(options: {
  templateImage: HTMLImageElement;
  elements: CertificateElement[];
  rows: Record<string, string>[];
  onProgress: (current: number, total: number) => void;
}): Promise<Blob> {
  const { templateImage, elements, rows, onProgress } = options;
  const w = templateImage.naturalWidth || 1920;
  const h = templateImage.naturalHeight || 1080;
  const orientation = w >= h ? 'landscape' : 'portrait';

  const pdf = new jsPDF({
    orientation,
    unit: 'px',
    format: [w, h],
    compress: true,
  });

  const canvas = document.createElement('canvas');
  for (let i = 0; i < rows.length; i++) {
    await drawCertificateToCanvas(canvas, templateImage, elements, rows[i], {
      scale: 1,
      format: 'jpeg',
      quality: 0.92,
    });
    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    if (i > 0) {
      pdf.addPage([w, h], orientation);
    }
    pdf.addImage(imgData, 'JPEG', 0, 0, w, h, undefined, 'FAST');
    onProgress(i + 1, rows.length);
    await new Promise((r) => setTimeout(r, 4));
  }

  canvas.width = 0;
  canvas.height = 0;
  return pdf.output('blob');
}
