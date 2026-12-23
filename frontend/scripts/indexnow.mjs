const HOST = "www.aformix.com";
const ALLOWED_ORIGIN = `https://${HOST}`;
const KEY = "ed79ece347d5b6b64167453b2b5ae429";
const KEY_LOCATION = `${ALLOWED_ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const rawUrls = process.argv.slice(2);

if (rawUrls.length === 0) {
  console.error(
    `Usage: node scripts/indexnow.mjs <url1> [url2 ...]\nOnly ${ALLOWED_ORIGIN} URLs are accepted.`
  );
  process.exit(1);
}

const urlList = [];
for (const raw of rawUrls) {
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    console.error(`Invalid URL: ${raw}`);
    process.exit(1);
  }

  if (parsed.origin !== ALLOWED_ORIGIN) {
    console.error(
      `Rejected URL (must start with ${ALLOWED_ORIGIN}): ${raw}`
    );
    process.exit(1);
  }

  urlList.push(parsed.toString());
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response status: ${response.status} ${response.statusText}`);

if (!response.ok) {
  const body = await response.text();
  if (body) {
    console.error(body);
  }
  process.exit(1);
}

