import website from "../config/website";

// export const dynamic = "force-static";

const content = `# ${website.title}

> ${website.summary}

${website.about}

Based in ${website.city}, the studio serves clients throughout ${website.areaServed}. Orders and quotes by email or Instagram.

- Services: ${website.services.join(", ")}
- Area: ${website.areaServed}
- Contact: ${website.email}
- Instagram: @marcotte.paris
- Languages: ${website.languages.join(", ")}

## Links

- [Website](${website.url}/): Portfolio and contact
- [Instagram](${website.instagram}): Recent work
`;

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
