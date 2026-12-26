import type htmlToPdfmake from "html-to-pdfmake"

const logoUrl = "https://s3.zyner.org/brand/logo.svg"
const muted = "#64748b"
const border = "#e2e8f0"
const marginX = 48
const marginBottom = 72

type PdfMake = {
  addVirtualFileSystem: (vfs: Record<string, string>) => void
  createPdf: (definition: Record<string, unknown>) => {
    download: (filename: string) => Promise<void>
  }
}

type PageSize = {
  width: number
}

function virtualFonts(module: unknown): Record<string, string> {
  const value = module && typeof module === "object" && "default" in module
    ? module.default
    : module

  if (value && typeof value === "object" && "vfs" in value && value.vfs && typeof value.vfs === "object") {
    return value.vfs as Record<string, string>
  }

  return value as Record<string, string>
}

async function loadPdfMake(): Promise<PdfMake> {
  const pdfMakeModule = await import("pdfmake/build/pdfmake")
  const fontsModule = await import("pdfmake/build/vfs_fonts")
  const pdfMake = (pdfMakeModule.default ?? pdfMakeModule) as PdfMake
  pdfMake.addVirtualFileSystem(virtualFonts(fontsModule))
  return pdfMake
}

async function loadConverter(): Promise<typeof htmlToPdfmake> {
  const imported = await import("html-to-pdfmake")
  return (imported.default ?? imported) as unknown as typeof htmlToPdfmake
}

async function loadLogo(): Promise<string | undefined> {
  try {
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.src = logoUrl
    await image.decode()

    const size = 128
    const canvas = document.createElement("canvas")
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext("2d")
    if (!context) {
      return undefined
    }

    context.beginPath()
    context.roundRect(0, 0, size, size, size / 5)
    context.clip()
    context.drawImage(image, 0, 0, size, size)
    return canvas.toDataURL("image/png")
  } catch {
    return undefined
  }
}

function footer(currentPage: number, pageSize: PageSize, line: string, logo?: string) {
  const columns: Record<string, unknown>[] = []

  if (logo) {
    columns.push({ image: logo, width: 30, height: 30 })
  }

  columns.push({
    text: line,
    fontSize: 10,
    color: muted,
    margin: [0, logo ? 10 : 0, 0, 0],
  })
  columns.push({
    text: String(currentPage),
    width: "auto",
    fontSize: 10,
    color: muted,
    margin: [8, logo ? 10 : 0, 0, 0],
  })

  return {
    margin: [marginX, 14, marginX, 0],
    stack: [
      {
        canvas: [{
          type: "line",
          x1: 0,
          y1: 0,
          x2: pageSize.width - marginX * 2,
          y2: 0,
          lineWidth: 0.5,
          lineColor: border,
        }],
      },
      {
        margin: [0, 8, 0, 0],
        columnGap: 8,
        columns,
      },
    ],
  }
}

export async function downloadStatutesPdf(options: {
  html: string
  title: string
  adoption: string
  footer: string
}) {
  const [pdfMake, convert, logo] = await Promise.all([
    loadPdfMake(),
    loadConverter(),
    loadLogo(),
  ])

  const converted = convert(options.html, {
    removeExtraBlanks: true,
    collapseMargins: true,
    defaultStyles: {
      h2: { fontSize: 18, bold: true, marginBottom: "", margin: [0, 20, 0, 6] },
      h3: { fontSize: 15, bold: true, marginBottom: "", margin: [0, 14, 0, 4] },
      p: { margin: [0, 0, 0, 8] },
      ul: { marginBottom: 8, marginLeft: 12 },
      ol: { marginBottom: 8, marginLeft: 12 },
    },
  })
  const body = Array.isArray(converted) ? converted : [converted]

  await pdfMake.createPdf({
    pageSize: "A4",
    pageMargins: [marginX, 56, marginX, marginBottom],
    info: { title: options.title },
    language: "sv-SE",
    defaultStyle: {
      font: "Roboto",
      fontSize: 11,
      lineHeight: 1.3,
    },
    content: [
      { text: options.title, fontSize: 22, bold: true, margin: [0, 0, 0, 4] },
      ...(options.adoption
        ? [{ text: options.adoption, fontSize: 11, color: muted, margin: [0, 0, 0, 16] }]
        : []),
      ...body,
    ],
    footer: (currentPage: number, _pageCount: number, pageSize: PageSize) => {
      return footer(currentPage, pageSize, options.footer, logo)
    },
  }).download("stadgar.pdf")
}
