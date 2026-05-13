import { describe, expect, it } from "vitest";
import { domains } from "../data/domains";
import {
  DEFAULT_LOCALE,
  getDomainDisplay,
  translateStatus,
  uiCopy
} from "./localization";

describe("localization", () => {
  it("uses Chinese as the default locale", () => {
    expect(DEFAULT_LOCALE).toBe("zh");
    expect(uiCopy.zh.header.contact).toBe("联系购买");
  });

  it("returns localized domain curation copy", () => {
    const domain = domains.find((item) => item.name === "mygo.im");

    expect(domain).toBeDefined();
    expect(getDomainDisplay(domain!, "zh").tagline).toBe(
      "一个适合行动、消息或个人效率产品的紧凑名字。"
    );
    expect(getDomainDisplay(domain!, "en").tagline).toBe(
      "A compact name for movement, messaging, or personal momentum."
    );
  });

  it("translates status labels", () => {
    expect(translateStatus("reserved", "zh")).toBe("收藏中");
    expect(translateStatus("reserved", "en")).toBe("Reserved");
  });
});
