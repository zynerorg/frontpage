import { statutesDocument } from "@/stadgar/document";

interface PdfClient {
  addVirtualFileSystem: (vfs: Record<string, string>) => void;
  createPdf: (definition: unknown) => {
    download: (filename?: string) => Promise<void>;
  };
}

let client: Promise<PdfClient> | undefined;

function loadPdfMake() {
  client ??= (async () => {
    const pdfMake = (await import("pdfmake/build/pdfmake")).default;
    const fonts = await import("pdfmake/build/vfs_fonts");

    pdfMake.addVirtualFileSystem(fonts.default);

    return pdfMake;
  })();

  return client;
}

export async function downloadStatutesPdf(markdown: string) {
  const pdfMake = await loadPdfMake();

  await pdfMake.createPdf(statutesDocument(markdown)).download("stadgar.pdf");
}
