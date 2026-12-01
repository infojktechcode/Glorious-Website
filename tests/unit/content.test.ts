import { describe, expect, it } from "vitest";
import { school } from "@/lib/content/school";
import { galleryCategories } from "@/lib/content/gallery-categories";
import { levels } from "@/lib/content/levels";
import { facilities } from "@/lib/content/facilities";
import { toParagraphs, toTelHref } from "@/lib/utils";

describe("approved content invariants", () => {
  it("uses verified school identity details", () => {
    expect(school.name).toBe("Glorious Group of Schools");
    expect(school.location).toBe("Sixers, Kitengela, Kajiado County, Kenya");
    expect(school.motto).toBe("Education is the key for a better tomorrow.");
    expect(school.email).toBe("gloriousgroupofschool001@gmail.com");
    expect(school.phones).toEqual(["0708255641", "0798313906"]);
  });

  it("has exactly the five requested gallery categories with correct ratios", () => {
    expect(galleryCategories).toHaveLength(5);
    expect(galleryCategories.map((category) => category.aspectRatio)).toEqual([
      "16:9",
      "4:3",
      "4:3",
      "4:3",
      "16:9",
    ]);
  });

  it("covers Playgroup through Grade 9 and features computer and German lessons", () => {
    const detailText = levels.flatMap((level) => level.detail).join(" ");
    expect(levels.map((level) => level.slug)).toContain("playgroup");
    expect(levels.map((level) => level.slug)).toContain("junior-school");
    expect(detailText).toContain("Computer lessons");
    expect(detailText).toContain("German lessons");
  });

  it("only lists facilities supplied by the school", () => {
    expect(facilities.map((facility) => facility.title)).toEqual([
      "Modern TV Learning Centre",
      "CCTV Surveillance",
      "Nurse Station & First Aid",
      "Guidance & Counselling",
    ]);
  });

  it("does not publish a weekly menu or opening-day meal promotion", () => {
    const allContent = [school.nutrition.title, school.nutrition.description].join(" ");
    expect(allContent.toLowerCase()).not.toContain("weekly menu");
    expect(allContent.toLowerCase()).not.toContain("opening day");
  });
});

describe("safe formatting helpers", () => {
  it("converts Kenyan numbers to tel links", () => {
    expect(toTelHref("0708255641")).toBe("tel:+254708255641");
  });

  it("splits plain text into paragraphs and keeps text as text", () => {
    expect(toParagraphs("One\n\nTwo\nThree")).toEqual(["One", "Two", "Three"]);
  });
});
