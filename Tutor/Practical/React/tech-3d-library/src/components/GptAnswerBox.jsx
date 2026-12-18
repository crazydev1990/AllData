
import React, { useEffect, useMemo, useState } from "react";

const INDEX_URL = "/searchIndex.json";
const OPENAI_URL = "https://api.openai.com/v1/responses";
const MODEL = "gpt-6.2-sol";

// 1. Normalize text
function normalizeText(value = "") {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 2. Get search keywords
function getTokens(value = "") {
  return normalizeText(value)
    .split(/\s+/u)
    .filter(Boolean);
}

// 3. Check selected technology
function matchesTechnology(itemTech, selectedTech) {
  if (!selectedTech || selectedTech === "All") {
    return true;
  }

  return normalizeText(itemTech) === normalizeText(selectedTech);
}

// 4. Calculate relevance score
function calculateScore(item, query) {
  const searchText = normalizeText(query);
  const keywords = getTokens(query);

  const title = normalizeText(item.title);
  const text = normalizeText(item.text);
  const subPath = normalizeText(item.subPath);

  if (!searchText || !text) return 0;

  const titleTokens = new Set(getTokens(title));
  const textTokens = new Set(getTokens(text));
  const folderTokens = new Set(getTokens(subPath));

  let score = 0;
  let matchedKeywords = 0;

  if (title.includes(searchText)) score += 100;
  if (text.includes(searchText)) score += 80;
  if (subPath.includes(searchText)) score += 40;

  for (const keyword of keywords) {
    const foundInTitle = titleTokens.has(keyword);
    const foundInText = textTokens.has(keyword);
    const foundInFolder = folderTokens.has(keyword);

    if (foundInTitle) score += 15;
    if (foundInText) score += 10;
    if (foundInFolder) score += 5;

    if (foundInTitle || foundInText || foundInFolder) {
      matchedKeywords++;
    }
  }

  if (matchedKeywords === keywords.length) {
    score += 30;
  }

  return score;
}

// 5. Search all matching PDF chunks
function searchPDFContent(searchIndex, query, selectedTech) {
  if (!query.trim() || !Array.isArray(searchIndex)) {
    return [];
  }

  return searchIndex
    .filter((item) => {
      if (
        !item ||
        typeof item.text !== "string" ||
        !item.text.trim()
      ) {
        return false;
      }

      if (
        item.extractionStatus &&
        item.extractionStatus !== "success"
      ) {
        return false;
      }

      return matchesTechnology(item.tech, selectedTech);
    })
    .map((item) => ({
      ...item,
      score: calculateScore(item, query),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return (a.part || 0) - (b.part || 0);
    });
}

// 6. Remove duplicate chunks
function removeDuplicateChunks(results) {
  const seen = new Set();

  return results.filter((item) => {
    const key = [
      item.bookId,
      normalizeText(item.text),
    ].join("|");

    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}

// 7. Get PDF source label
function getSourceLabel(item) {
  return `${item.title || "PDF Document"} | ${
    item.tech || "General"
  } | Part ${item.part || 1}`;
}

// 8. Prepare PDF content for AI
function buildAIInstructions(query, results) {
  const sourceContent = results
    .map((item, index) => {
      return [
        `SOURCE ${index + 1}: ${getSourceLabel(item)}`,
        item.subPath ? `Folder: ${item.subPath}` : "",
        item.text,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join(
      "\n\n================ SOURCE BREAK ================\n\n"
    );

  return `
You are a beginner-friendly technical interview tutor.

Answer the user's topic in SIMPLE, NATURAL GUJARATI only.

Assume the learner is a non-technical beginner.

Keep technical terms such as React, useState, Redux, API,
and JavaScript in English, but explain their meaning
in simple Gujarati.

Use only the supplied PDF source content for source-based facts.

Do not claim something is in the PDFs if it is not.

If the PDF content does not explain a requested detail,
clearly say in Gujarati:

"આ માહિતી આપેલી PDF માં સ્પષ્ટ રીતે મળી નથી."

You may add a clearly labelled
"સરળ સમજ માટે વધારાની નોંધ"
only when needed to make the source understandable.

Always use exactly these sections:

1. Definition
2. Need / Purpose
3. Usage
4. Full Form (if any)
5. Major Points to Consider

For section 5, use clear Gujarati bullet points.

If a full form does not exist or is not relevant,
write "લાગુ પડતું નથી".

Use a simple example only if the supplied PDF content supports one.

Do not begin with greetings or a long introduction.

Finish with a short, easy-to-remember summary.

USER TOPIC:
${query}

PDF CONTENT:
${sourceContent}
`.trim();
}

// 9. Extract AI response text
function extractOutputText(data) {
  if (
    typeof data.output_text === "string" &&
    data.output_text.trim()
  ) {
    return data.output_text.trim();
  }

  const parts = [];

  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (
        content.type === "output_text" &&
        content.text
      ) {
        parts.push(content.text);
      }
    }
  }

  return parts.join("\n").trim();
}

// 10. Main component
export default function GptAnswerBox({
  query = "",
  selectedTech = "All",
  onClose,
}) {
  const [searchIndex, setSearchIndex] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [copied, setCopied] = useState(false);

  const [apiKey, setApiKey] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  // 11. Load PDF search index
  useEffect(() => {
    let active = true;

    async function loadIndex() {
      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch(INDEX_URL, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `Search index loading failed: ${response.status}`
          );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error(
            "Invalid searchIndex.json format."
          );
        }

        if (active) {
          setSearchIndex(data);
        }
      } catch (error) {
        if (active) {
          setLoadError(
            error.message || "Unable to load PDF index."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadIndex();

    return () => {
      active = false;
    };
  }, []);

  // 12. Search matching PDF content
  const results = useMemo(() => {
    return removeDuplicateChunks(
      searchPDFContent(
        searchIndex,
        query,
        selectedTech
      )
    );
  }, [searchIndex, query, selectedTech]);

  // 13. Create PDF answer
  const pdfAnswer = useMemo(() => {
    if (!query.trim()) {
      return "Search a topic to find matching PDF content.";
    }

    if (!results.length) {
      return `આપેલી PDF માં "${query}" માટે સંબંધિત માહિતી મળી નથી.`;
    }

    return (
      `Topic: ${query}\n` +
      `મળેલા PDF Sections: ${results.length}\n\n` +
      results
        .map((item, index) => (
          `SECTION ${index + 1}: ${getSourceLabel(item)}\n\n${item.text}`
        ))
        .join(
          "\n\n========================================\n\n"
        )
    );
  }, [results, query]);

  // 14. Generate AI answer
  async function handleGenerateAIAnswer() {
    setAiError("");
    setAiAnswer("");

    if (!apiKey.trim()) {
      setAiError(
        "કૃપા કરીને તમારી OpenAI API Key દાખલ કરો."
      );
      return;
    }

    if (!query.trim()) {
      setAiError("પહેલાં કોઈ Topic Search કરો.");
      return;
    }

    if (!results.length) {
      setAiError(
        "આ Topic માટે PDF માં Content મળ્યું નથી."
      );
      return;
    }

    setAiLoading(true);

    try {
      const response = await fetch(OPENAI_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey.trim()}`,
        },

        body: JSON.stringify({
          model: MODEL,

          instructions:
            "Answer in simple Gujarati using the exact requested five-section format. Ground the answer in the provided PDF content.",

          input: buildAIInstructions(query, results),

          max_output_tokens: 1800,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const message =
          data?.error?.message ||
          `OpenAI API request failed with status ${response.status}.`;

        throw new Error(message);
      }

      const text = extractOutputText(data);

      if (!text) {
        throw new Error(
          "AI તરફથી વાંચી શકાય એવો જવાબ મળ્યો નથી."
        );
      }

      setAiAnswer(text);
    } catch (error) {
      setAiError(
        error.message ||
        "AI જવાબ મેળવવામાં સમસ્યા આવી. API Key, Model access અને Network તપાસો."
      );
    } finally {
      setAiLoading(false);
    }
  }

  // 15. Copy answer
  async function handleCopy(textToCopy) {
    try {
      await navigator.clipboard.writeText(textToCopy);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (error) {
      alert("Unable to copy answer.");
    }
  }

  // 16. Styles
  const styles = {
    container: {
      background: "#151515",
      color: "#f5f5f5",
      border: "1px solid #b58b35",
      borderRadius: "12px",
      padding: "20px",
      marginTop: "16px",
      width: "100%",
      boxSizing: "border-box",
      boxShadow: "0 4px 18px rgba(0,0,0,0.25)",
    },

    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "12px",
      marginBottom: "14px",
    },

    heading: {
      fontSize: "18px",
      fontWeight: "700",
      color: "#e6bd62",
      margin: 0,
    },

    button: {
      background: "transparent",
      color: "#e6bd62",
      border: "1px solid #8f702e",
      borderRadius: "6px",
      padding: "8px 12px",
      cursor: "pointer",
    },

    input: {
      width: "100%",
      boxSizing: "border-box",
      background: "#222",
      color: "#fff",
      border: "1px solid #555",
      borderRadius: "6px",
      padding: "10px",
      marginTop: "8px",
    },

    answer: {
      whiteSpace: "pre-wrap",
      lineHeight: "1.8",
      fontSize: "14px",
      overflowWrap: "anywhere",
      maxHeight: "700px",
      overflowY: "auto",
    },

    resultBox: {
      borderTop: "1px solid #444",
      marginTop: "18px",
      paddingTop: "14px",
    },

    resultTitle: {
      color: "#e6bd62",
      fontWeight: "600",
      marginBottom: "10px",
    },

    source: {
      display: "block",
      color: "#ddd",
      textDecoration: "none",
      padding: "12px 0",
      borderBottom: "1px solid #333",
      fontSize: "13px",
    },

    muted: {
      color: "#aaa",
      fontSize: "13px",
    },

    error: {
      color: "#ff8585",
      whiteSpace: "pre-wrap",
      fontSize: "13px",
    },

    warning: {
      color: "#ffd58a",
      background: "#332817",
      border: "1px solid #765a2a",
      borderRadius: "6px",
      padding: "10px",
      fontSize: "12px",
      lineHeight: "1.6",
      marginTop: "10px",
    },
  };

  // 17. UI
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h3 style={styles.heading}>
          Interview Cracker – AI Gujarati Answer
        </h3>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            style={styles.button}
            onClick={() =>
              handleCopy(aiAnswer || pdfAnswer)
            }
            disabled={
              loading ||
              !!loadError ||
              (!results.length && !aiAnswer)
            }
          >
            {copied ? "Copied!" : "Copy Answer"}
          </button>

          {onClose && (
            <button
              type="button"
              style={styles.button}
              onClick={onClose}
            >
              Close
            </button>
          )}
        </div>
      </div>

      <div style={styles.muted}>
        Model: {MODEL} | Technology: {selectedTech} |
        Topic: {query || "No keyword"}
      </div>

      <div style={{ marginTop: "16px" }}>
        <label
          htmlFor="openai-api-key"
          style={styles.resultTitle}
        >
          OpenAI API Key
        </label>

        <input
          id="openai-api-key"
          type="password"
          autoComplete="off"
          spellCheck="false"
          placeholder="તમારી API Key અહીં દાખલ કરો"
          value={apiKey}
          onChange={(event) =>
            setApiKey(event.target.value)
          }
          style={styles.input}
        />

        <div style={styles.warning}>
          સુરક્ષા: Backend વગર API Key Browser માંથી
          ઉપયોગમાં લેવાય છે. Browser DevTools અથવા Network
          માં Key દેખાઈ શકે છે. આ રીત ફક્ત પોતાના
          કમ્પ્યુટર પર ખાનગી Testing માટે છે.
          Public Website પર આ Key ક્યારેય વાપરશો નહીં.
          Key અહીં દાખલ કર્યા પછી પણ આ Component તેને
          Storage માં સાચવતું નથી.
        </div>

        <button
          type="button"
          style={{
            ...styles.button,
            marginTop: "12px",
          }}
          onClick={handleGenerateAIAnswer}
          disabled={
            loading ||
            aiLoading ||
            !results.length
          }
        >
          {aiLoading
            ? "AI જવાબ તૈયાર કરી રહ્યું છે..."
            : "Generate Gujarati AI Answer"}
        </button>
      </div>

      <div style={{ marginTop: "18px" }}>
        {loading ? (
          <p style={styles.muted}>
            Loading PDF knowledge base...
          </p>
        ) : loadError ? (
          <p style={styles.error}>
            {loadError}
          </p>
        ) : (
          <>
            <div style={styles.resultTitle}>
              {aiAnswer
                ? "AI Interview Answer"
                : "PDF Search Content"}
            </div>

            {aiError && (
              <p style={styles.error}>
                {aiError}
              </p>
            )}

            <div style={styles.answer}>
              {aiAnswer || pdfAnswer}
            </div>

            <div style={styles.resultBox}>
              <div style={styles.resultTitle}>
                Matching PDF Sources ({results.length})
              </div>

              {results.length === 0 ? (
                <p style={styles.muted}>
                  No matching PDF content found.
                </p>
              ) : (
                results.map((item, index) => (
                  <a
                    key={`${item.bookId}-${item.part}-${index}`}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.source}
                  >
                    <strong>
                      {item.title || "PDF Document"}
                    </strong>

                    <div>
                      {item.tech || "General"}
                      {" | Part "}
                      {item.part || 1}
                    </div>

                    <p style={styles.muted}>
                      {item.text.slice(0, 300)}
                      {item.text.length > 300
                        ? "..."
                        : ""}
                    </p>
                  </a>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
