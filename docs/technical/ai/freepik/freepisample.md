// freepik-sample.ts
import axios from "axios";
import fs from "fs";
import path from "path";

/**
 * NOTE: Freepik API keys are server-side only (private API keys).
 * Do NOT put the API key into browser-side code. See Freepik auth doc. :contentReference[oaicite:1]{index=1}
 */
const FREEPIK_API_BASE = "https://api.freepik.com/v1";
const API_KEY = process.env.FREEPIK_API_KEY || "<YOUR_API_KEY_HERE>"; // set this in env in production

// Minimal TypeScript types for the parts we use
type Resource = {
  id: number;
  title: string;
  type: string; // "photo" | "vector" | "psd" | ...
  preview_url?: string;
};

type SearchResponse = {
  total: number;
  page: number;
  limit: number;
  results: Resource[];
};

async function searchFreepik(query: string, page = 1, limit = 10): Promise<SearchResponse> {
  const url = `${FREEPIK_API_BASE}/resources`;
  const params = {
    q: query,
    page,
    limit,
    order: "relevance",
  };

  const headers = {
    "x-freepik-api-key": API_KEY,
    "Accept": "application/json",
  };

  const resp = await axios.get(url, { params, headers });
  // The docs show a /resources endpoint for searching/listing resources. :contentReference[oaicite:2]{index=2}
  return resp.data as SearchResponse;
}

async function getResourceDetails(resourceId: number) {
  const url = `${FREEPIK_API_BASE}/resources/${resourceId}`;
  const headers = { "x-freepik-api-key": API_KEY, "Accept": "application/json" };
  const resp = await axios.get(url, { headers });
  return resp.data;
}

async function downloadResource(resourceId: number, outDir = "./downloads") {
  // Docs: there is a "download a resource" endpoint which returns/downloads asset. :contentReference[oaicite:3]{index=3}
  const url = `${FREEPIK_API_BASE}/resources/${resourceId}/download`;
  const headers = { "x-freepik-api-key": API_KEY, "Accept": "application/json" };

  // Depending on the API behavior this may redirect to a CDN URL or return a JSON with a download URL.
  // We'll handle both cases: direct binary stream or JSON with "download_url".
  const resp = await axios.get(url, { headers, responseType: "stream", validateStatus: s => s < 400 });

  // If the response is JSON-like (application/json), axios with stream may still give a stream;
  // for robust usage, check content-type header:
  const contentType = resp.headers["content-type"] || "";
  await fs.promises.mkdir(outDir, { recursive: true });

  if (contentType.includes("application/json")) {
    // parse JSON stream to get download_url (fallback)
    const chunks: Buffer[] = [];
    for await (const chunk of resp.data) chunks.push(Buffer.from(chunk));
    const text = Buffer.concat(chunks).toString("utf8");
    const json = JSON.parse(text);
    if (json.download_url) {
      // fetch the actual file
      const fileResp = await axios.get(json.download_url, { responseType: "stream" });
      const filename = path.join(outDir, `${resourceId}${path.extname(json.download_url.split("?")[0]) || ".bin"}`);
      const writer = fs.createWriteStream(filename);
      fileResp.data.pipe(writer);
      await new Promise((res, rej) => writer.on("finish", res).on("error", rej));
      return filename;
    } else {
      throw new Error("No download_url in JSON response");
    }
  } else {
    // assume stream of bytes (content-disposition may give filename)
    const disposition = resp.headers["content-disposition"] || "";
    let filename = `${resourceId}.asset`;
    const match = /filename="?([^"]+)"?/.exec(disposition);
    if (match) filename = match[1];
    const outPath = path.join(outDir, filename);
    const writer = fs.createWriteStream(outPath);
    resp.data.pipe(writer);
    await new Promise((res, rej) => writer.on("finish", res).on("error", rej));
    return outPath;
  }
}

// Example usage
(async () => {
  try {
    // Search for "nano banana"
    const query = "nano banana";
    console.log(`Searching Freepik for: "${query}" ...`);
    const results = await searchFreepik(query, 1, 12);
    console.log(`Found ${results.total} results. Showing up to ${results.results.length}:`);
    results.results.forEach(r => {
      console.log(`- ID: ${r.id} | ${r.type} | ${r.title} | preview: ${r.preview_url ?? "n/a"}`);
    });

    if (results.results.length) {
      const first = results.results[0];
      console.log("\nGetting details for first result (id:", first.id, ") ...");
      const details = await getResourceDetails(first.id);
      console.log("Resource details:", details);

      // If you want to download the first resource:
      // const savedPath = await downloadResource(first.id);
      // console.log("Saved to:", savedPath);
    } else {
      console.log("No results for that query.");
    }
  } catch (err: any) {
    console.error("Error:", err.response?.data ?? err.message ?? err);
  }
})();