import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

import { RevealEmail } from "./reveal-email";

describe("RevealEmail", () => {
  it("renders a button, not the address, on the server", () => {
    const markup = renderToStaticMarkup(<RevealEmail label="Show email address" />);
    expect(markup).toContain("<button");
    expect(markup).not.toContain("@");
  });
});

describe("dictionaries", () => {
  // They are serialised into every page's RSC payload.
  it.each([
    ["fr", fr],
    ["en", en],
  ])("hold no contact address in %s", (_, dict) => {
    expect(JSON.stringify(dict)).not.toContain("contact@alexis-feron");
  });
});
