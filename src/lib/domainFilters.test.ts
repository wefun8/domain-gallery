import { describe, expect, it } from "vitest";
import { domains } from "../data/domains";
import { defaultFilters, filterDomains, getDomainOptions } from "./domainFilters";

describe("domain filtering", () => {
  it("searches by domain name and curated story fields", () => {
    const byName = filterDomains(domains, { ...defaultFilters, search: "mygo" });
    const byStory = filterDomains(domains, { ...defaultFilters, search: "security" });

    expect(byName.map((domain) => domain.name)).toEqual(["mygo.im"]);
    expect(byStory.map((domain) => domain.name)).toContain("ddos.you");
  });

  it("filters by category and featured status together", () => {
    const result = filterDomains(domains, {
      ...defaultFilters,
      category: "Short Brand",
      featuredOnly: true
    });

    expect(result.map((domain) => domain.name)).toEqual([
      "mygo.im",
      "ccb.tw",
      "2saw.com",
      "httts.com"
    ]);
  });

  it("filters by extension and status", () => {
    const result = filterDomains(domains, {
      ...defaultFilters,
      extension: ".xyz",
      status: "inquiry"
    });

    expect(result.every((domain) => domain.extension === ".xyz")).toBe(true);
    expect(result.every((domain) => domain.status === "inquiry")).toBe(true);
    expect(result.map((domain) => domain.name)).toContain("005200.xyz");
  });

  it("sorts by shortest domain first", () => {
    const result = filterDomains(domains, { ...defaultFilters, sort: "shortest" });

    expect(result[0].name).toBe("ccb.tw");
    expect(result[1].name).toBe("mygo.im");
  });

  it("derives stable filter options", () => {
    const options = getDomainOptions(domains);

    expect(options.categories).toContain("Cyber / Infrastructure");
    expect(options.extensions).toContain(".im");
    expect(options.statuses).toContain("reserved");
  });

  it("returns an empty list when no domain matches", () => {
    const result = filterDomains(domains, { ...defaultFilters, search: "no-such-domain" });

    expect(result).toEqual([]);
  });
});
