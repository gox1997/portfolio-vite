import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const distDirectory = join(projectRoot, "dist");
const templatePath = join(distDirectory, "index.html");
const template = await readFile(templatePath, "utf8");

const siteUrl = "https://portfolio-vite-dun.vercel.app";
const projects = [
  {
    slug: "property-booking-manager",
    title: "Property Booking Manager",
    description: "A full-stack property-management application for accommodation operators, with authenticated property, guest and booking workflows. Explore the architecture, PostgreSQL safeguards and testing evidence.",
    image: "/assets/promanage.png",
    imageAlt: "Property Booking Manager application dashboard",
    headline: "A booking workflow where the database—not just the interface—protects the data.",
    live: "https://property-booking-manager.vercel.app/",
    repository: "https://github.com/gox1997/property-booking-manager",
    keywords: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Row-Level Security", "Vitest"]
  },
  {
    slug: "chat-application",
    title: "Chat Application",
    description: "A real-time browser chat prototype built with Next.js, React and Scaledrone. Explore its shared-room messaging flow, event-driven UI and implementation trade-offs.",
    image: "/assets/scaledrone.png",
    imageAlt: "Scaledrone chat application interface",
    headline: "A small real-time messaging experience built around live room events.",
    live: "https://chat-app-scaledrone-six.vercel.app/",
    repository: "https://github.com/gox1997/chat-app-scaledrone",
    keywords: ["Next.js", "React", "Scaledrone", "Real-time messaging", "CSS Modules"]
  },
  {
    slug: "e-commerce-interface",
    title: "E-commerce Interface",
    description: "A responsive React storefront prototype with product discovery, filtering, favourites, cart management and a simulated multi-step checkout. Explore the frontend architecture and browser-persistence boundaries.",
    image: "/assets/shop-screenshot.png",
    imageAlt: "E-commerce storefront project interface",
    headline: "A storefront prototype that connects product discovery to a complete client-side shopping flow.",
    live: "https://ecommerce-app-virid-two.vercel.app/",
    repository: "https://github.com/gox1997/ecommerce-app",
    keywords: ["React", "Vite", "React Router", "Tailwind CSS", "Context API", "localStorage"]
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description: "A React weather application with city search, current conditions, a five-day forecast and recent searches. Explore concurrent API requests, request states and browser-side persistence.",
    image: "/assets/weather-app_screenshot.png",
    imageAlt: "Weather dashboard application interface",
    headline: "A focused weather dashboard that turns a city search into current conditions and a forecast.",
    live: "https://weather-app-git-main-goranskaljac97gmailcoms-projects.vercel.app/",
    repository: "https://github.com/gox1997/weather-app",
    keywords: ["React", "Vite", "JavaScript", "Tailwind CSS", "OpenWeather API"]
  }
];

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

function replaceTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`Could not find ${label} in the base HTML template.`);
  return html.replace(pattern, replacement);
}

for (const project of projects) {
  const url = `${siteUrl}/projects/${project.slug}`;
  const imageUrl = `${siteUrl}${project.image}`;
  const title = `${project.title} — Goran Škaljac`;
  let html = template;

  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`, "title");
  html = replaceTag(html, /<meta name="description"[^>]*\/?\s*>/, `<meta name="description" content="${escapeHtml(project.description)}" />`, "description");
  html = replaceTag(html, /<link rel="canonical"[^>]*\/?\s*>/, `<link rel="canonical" href="${url}" />`, "canonical URL");
  html = replaceTag(html, /<meta property="og:type"[^>]*\/?\s*>/, '<meta property="og:type" content="article" />', "Open Graph type");
  html = replaceTag(html, /<meta property="og:url"[^>]*\/?\s*>/, `<meta property="og:url" content="${url}" />`, "Open Graph URL");
  html = replaceTag(html, /<meta property="og:title"[^>]*\/?\s*>/, `<meta property="og:title" content="${escapeHtml(title)}" />`, "Open Graph title");
  html = replaceTag(html, /<meta property="og:description"[^>]*\/?\s*>/, `<meta property="og:description" content="${escapeHtml(project.description)}" />`, "Open Graph description");
  html = replaceTag(html, /<meta property="og:image"[^>]*\/?\s*>/, `<meta property="og:image" content="${imageUrl}" />`, "Open Graph image");
  html = replaceTag(html, /<meta property="og:image:alt"[^>]*\/?\s*>/, `<meta property="og:image:alt" content="${escapeHtml(project.imageAlt)}" />`, "Open Graph image alt");
  html = replaceTag(html, /<meta name="twitter:title"[^>]*\/?\s*>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`, "Twitter title");
  html = replaceTag(html, /<meta name="twitter:description"[^>]*\/?\s*>/, `<meta name="twitter:description" content="${escapeHtml(project.description)}" />`, "Twitter description");
  html = replaceTag(html, /<meta name="twitter:image"[^>]*\/?\s*>/, `<meta name="twitter:image" content="${imageUrl}" />`, "Twitter image");

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    headline: project.headline,
    description: project.description,
    url,
    image: imageUrl,
    author: {
      "@type": "Person",
      name: "Goran Škaljac",
      url: siteUrl
    },
    keywords: project.keywords,
    codeRepository: project.repository,
    workExample: project.live
  };
  html = html.replace("</head>", `  <script type="application/ld+json">${JSON.stringify(structuredData)}</script>\n  </head>`);

  const noScriptContent = `<noscript><main><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.description)}</p><p>${escapeHtml(project.headline)}</p><p>Project by Goran Škaljac, Web Developer in Zagreb, Croatia.</p><p><a href="${project.live}">View live project</a> · <a href="${project.repository}">View source code</a></p></main></noscript>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${noScriptContent}</div>`);

  const outputDirectory = join(distDirectory, "projects", project.slug);
  await mkdir(outputDirectory, { recursive: true });
  const outputPath = join(outputDirectory, "index.html");
  await writeFile(outputPath, html, "utf8");
  console.log(`Prerendered /projects/${project.slug}/ → ${outputPath}`);
}

console.log(`Generated ${projects.length} project pages with route-specific metadata.`);
