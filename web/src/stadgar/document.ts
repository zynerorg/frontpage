import { Lexer, type Token, type Tokens } from "marked";

type PdfInline = {
  text: string | PdfInline[];
  bold?: boolean;
  italics?: boolean;
};

type PdfBlock =
  | { text: PdfInline[]; style: string; margin?: number[]; color?: string }
  | { ol: PdfBlock[]; start: number }
  | { stack: PdfBlock[] }
  | { svg: string; width: number; height: number }
  | { columns: PdfBlock[]; columnGap: number; margin: number[] };

function inline(tokens: Token[] | undefined): PdfInline[] {
  if (!tokens) {
    return [];
  }

  const parts: PdfInline[] = [];

  for (const token of tokens) {
    switch (token.type) {
      case "strong": {
        parts.push({ text: inline(token.tokens), bold: true });
        break;
      }
      case "em": {
        parts.push({ text: inline(token.tokens), italics: true });
        break;
      }
      case "text":
      case "escape": {
        parts.push({ text: token.text });
        break;
      }
      default: {
        if ("tokens" in token && token.tokens) {
          parts.push(...inline(token.tokens));
        }
      }
    }
  }

  return parts;
}

function orderedList(token: Tokens.List): PdfBlock {
  return {
    ol: token.items.map((item) => listItem(item)),
    start: typeof token.start === "number" ? token.start : 1,
  };
}

function listItem(item: Tokens.ListItem): PdfBlock {
  const parts: PdfBlock[] = [];

  for (const child of item.tokens) {
    switch (child.type) {
      case "list": {
        parts.push(orderedList(child));
        break;
      }
      case "paragraph": {
        parts.push({ text: inline(child.tokens), style: "body" });
        break;
      }
      case "text": {
        parts.push({
          text: child.tokens ? inline(child.tokens) : [{ text: child.text }],
          style: "body",
        });
        break;
      }
      default: {
        break;
      }
    }
  }

  if (parts.length === 1) {
    return parts[0];
  }

  return { stack: parts };
}

function blocks(tokens: Token[]) {
  const content: PdfBlock[] = [];

  for (const token of tokens) {
    switch (token.type) {
      case "heading": {
        let style = "section";

        if (token.depth === 1) {
          style = "title";
        } else if (token.depth === 2) {
          style = "part";
        }

        content.push({ text: inline(token.tokens), style });
        break;
      }
      case "blockquote": {
        for (const child of token.tokens) {
          if (child.type !== "paragraph") {
            continue;
          }

          content.push({
            text: inline(child.tokens),
            style: "body",
            color: "#616161",
          });
        }

        break;
      }
      case "paragraph": {
        content.push({ text: inline(token.tokens), style: "body" });
        break;
      }
      case "list": {
        content.push(orderedList(token));
        break;
      }
      default: {
        break;
      }
    }
  }

  return content;
}

export function statutesDocument(markdown: string, logo: string) {
  return {
    info: {
      title: "Stadgar",
      author: "Zyner",
    },
    pageSize: "A4" as const,
    pageMargins: [56, 64, 56, 56] as [number, number, number, number],
    defaultStyle: {
      font: "Roboto",
      fontSize: 11,
      lineHeight: 1.25,
    },
    styles: {
      title: { fontSize: 22, bold: true, margin: [0, 0, 0, 8] },
      part: { fontSize: 16, bold: true, margin: [0, 18, 0, 8] },
      section: { fontSize: 13, bold: true, margin: [0, 12, 0, 4] },
      body: { margin: [0, 0, 0, 6] },
    },
    content: blocks(Lexer.lex(markdown)),
    footer(current: number) {
      return {
        columns: [
          { svg: logo, width: 14, height: 14 },
          {
            width: "*",
            text: "För den ideella föreningen Zyner (802551-0390)",
            fontSize: 9,
            color: "#616161",
            margin: [6, 2, 0, 0],
          },
          {
            width: "auto",
            text: String(current),
            alignment: "right" as const,
            fontSize: 9,
            color: "#616161",
            margin: [0, 2, 0, 0],
          },
        ],
        margin: [56, 22, 56, 0] as [number, number, number, number],
      };
    },
  };
}
