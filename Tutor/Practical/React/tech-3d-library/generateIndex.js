
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Folders
const libraryDir = path.join(__dirname, "public", "library");
const booksOutputFile = path.join(__dirname, "src", "booksData.json");
const searchOutputFile = path.join(__dirname, "public", "searchIndex.json");

// Poppler location
const PDFTOTEXT_PATH = String.raw`C:\Users\Yash\Downloads\Release-26.09.0-0\poppler-26.09.0\Library\bin\pdftotext.exe`;

// Chunk settings
const CHUNK_SIZE = 1200;
const CHUNK_OVERLAP = 180;

// 1. Clean extracted PDF text
function cleanText(text) {
  return String(text || "")
    .normalize("NFKC")
    .replace(/\r\n?/g, "\n")
    .replace(/\0/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// 2. Extract text from PDF
function extractPDFText(pdfPath) {
  try {
    const output = execFileSync(
      PDFTOTEXT_PATH,
      ["-enc", "UTF-8", "-layout", pdfPath, "-"],
      {
        encoding: "utf8",
        maxBuffer: 200 * 1024 * 1024,
        windowsHide: true
      }
    );

    return {
      success: true,
      text: cleanText(output),
      error: null
    };
  } catch (error) {
    return {
      success: false,
      text: "",
      error: error.message
    };
  }
}

// 3. Split long text into chunks
function splitLongText(text) {
  const words = text.split(/\s+/).filter(Boolean);
  const chunks = [];

  let currentWords = [];
  let currentLength = 0;

  for (const word of words) {
    const extraLength = word.length + (currentWords.length ? 1 : 0);

    if (
      currentLength + extraLength > CHUNK_SIZE &&
      currentWords.length > 0
    ) {
      chunks.push(currentWords.join(" "));

      // Keep previous words for context
      let overlapWords = [];
      let overlapLength = 0;

      for (let i = currentWords.length - 1; i >= 0; i--) {
        const item = currentWords[i];
        const itemLength = item.length + (overlapWords.length ? 1 : 0);

        if (overlapLength + itemLength > CHUNK_OVERLAP) {
          break;
        }

        overlapWords.unshift(item);
        overlapLength += itemLength;
      }

      currentWords = overlapWords;
      currentLength = overlapLength;
    }

    currentWords.push(word);
    currentLength += word.length + (currentWords.length > 1 ? 1 : 0);
  }

  if (currentWords.length) {
    chunks.push(currentWords.join(" "));
  }

  return chunks;
}

// 4. Create chunks from PDF text
function createChunks(text) {
  if (!text) return [];

  const paragraphs = text
    .split(/\n{2,}/)
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  const chunks = [];
  let current = "";

  for (const paragraph of paragraphs) {
    // Split very large paragraphs
    if (paragraph.length > CHUNK_SIZE) {
      if (current.trim()) {
        chunks.push(current.trim());
        current = "";
      }

      chunks.push(...splitLongText(paragraph));
      continue;
    }

    const combined = current
      ? current + "\n\n" + paragraph
      : paragraph;

    if (combined.length > CHUNK_SIZE && current) {
      chunks.push(current.trim());

      const overlap = current.slice(-CHUNK_OVERLAP);
      current = overlap + "\n\n" + paragraph;
    } else {
      current = combined;
    }
  }

  if (current.trim()) {
    chunks.push(current.trim());
  }

  return chunks.filter(chunk => chunk.length > 0);
}

// 5. Get PDF folder information
function getFolderInfo(pdfPath) {
  const relativePath = path.relative(libraryDir, pdfPath);
  const parts = relativePath.split(path.sep);

  return {
    tech: parts.length > 1 ? parts[0] : "General",
    subPath: parts.length > 2
      ? parts.slice(1, -1).join("/")
      : "",
    relativePath: relativePath.split(path.sep).join("/")
  };
}

// 6. Find all PDFs recursively
function getAllPDFs(folder) {
  if (!fs.existsSync(folder)) {
    return [];
  }

  let files = [];

  const entries = fs.readdirSync(folder, {
    withFileTypes: true
  });

  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      files.push(...getAllPDFs(fullPath));
    } else if (
      entry.isFile() &&
      /\.pdf$/i.test(entry.name)
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

// 7. Create stable PDF ID
function createBookId(relativePath) {
  return crypto
    .createHash("sha1")
    .update(relativePath)
    .digest("hex")
    .slice(0, 16);
}

// 8. Create browser PDF URL
function createPDFUrl(relativePath) {
  return "/library/" +
    relativePath
      .split("/")
      .map(encodeURIComponent)
      .join("/");
}

// 9. Process one PDF
function processPDF(pdfPath) {
  const folderInfo = getFolderInfo(pdfPath);

  const fileName = path.basename(pdfPath);
  const title = path.basename(
    pdfPath,
    path.extname(pdfPath)
  );

  const id = createBookId(folderInfo.relativePath);
  const url = createPDFUrl(folderInfo.relativePath);

  const extracted = extractPDFText(pdfPath);

  const book = {
    id,
    tech: folderInfo.tech,
    subPath: folderInfo.subPath,
    title,
    fileName,
    relativePath: folderInfo.relativePath,
    url,
    extractionStatus: "success"
  };

  if (!extracted.success) {
    console.error("Extraction Error:", fileName);

    book.extractionStatus = "error";

    return {
      book,
      status: "error",
      chunks: []
    };
  }

  if (!extracted.text) {
    console.warn("No Text Found:", fileName);

    book.extractionStatus = "no-text";

    return {
      book,
      status: "no-text",
      chunks: []
    };
  }

  const textChunks = createChunks(extracted.text);

  const chunks = textChunks.map((text, index) => ({
    bookId: id,
    tech: folderInfo.tech,
    subPath: folderInfo.subPath,
    title,
    url,
    part: index + 1,
    text,
    extractionStatus: "success"
  }));

  console.log(
    `Indexed: ${fileName} | ${chunks.length} chunks`
  );

  return {
    book,
    status: "success",
    chunks
  };
}

// 10. Generate complete search index
function generateIndex() {
  console.log("\nStarting Interview Cracker Indexing...\n");

  if (!fs.existsSync(libraryDir)) {
    console.error("Library folder not found:", libraryDir);
    process.exitCode = 1;
    return;
  }

  if (!fs.existsSync(PDFTOTEXT_PATH)) {
    console.error("pdftotext.exe not found:", PDFTOTEXT_PATH);
    process.exitCode = 1;
    return;
  }

  const pdfFiles = getAllPDFs(libraryDir);

  const books = [];
  const searchIndex = [];

  let successfulPDFs = 0;
  let failedPDFs = 0;
  let noTextPDFs = 0;

  for (const pdfPath of pdfFiles) {
    const result = processPDF(pdfPath);

    books.push(result.book);
    searchIndex.push(...result.chunks);

    if (result.status === "success") successfulPDFs++;
    if (result.status === "error") failedPDFs++;
    if (result.status === "no-text") noTextPDFs++;
  }

  fs.mkdirSync(path.dirname(booksOutputFile), {
    recursive: true
  });

  fs.mkdirSync(path.dirname(searchOutputFile), {
    recursive: true
  });

  fs.writeFileSync(
    booksOutputFile,
    JSON.stringify(books, null, 2),
    "utf8"
  );

  fs.writeFileSync(
    searchOutputFile,
    JSON.stringify(searchIndex, null, 2),
    "utf8"
  );

  console.log("\n========== INDEX SUMMARY ==========");
  console.log("Total PDFs:", pdfFiles.length);
  console.log("Successful PDFs:", successfulPDFs);
  console.log("No Text PDFs:", noTextPDFs);
  console.log("Failed PDFs:", failedPDFs);
  console.log("Total Search Chunks:", searchIndex.length);
  console.log("===================================\n");

  console.log("Generated:", booksOutputFile);
  console.log("Generated:", searchOutputFile);
}

generateIndex();
