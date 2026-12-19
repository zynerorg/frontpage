import { statutesDocument } from "@/stadgar/document";

const logoUrl = "https://s3.zyner.org/brand/logo.svg";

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

export async function downloadStatutesPdf(
  markdown: string,
  title: string,
  adopted: string,
) {
  const pdfMake = await loadPdfMake();
  const response = await fetch(logoUrl);

  if (!response.ok) {
    throw new Error("Could not load the logo");
  }

  const logo = await response.text();

  await pdfMake
    .createPdf(statutesDocument(markdown, logo, title, adopted))
    .download("stadgar.pdf");
}
