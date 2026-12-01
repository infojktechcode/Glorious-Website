import { describe, expect, it } from "vitest";
import {
  coreCompetencies,
  curriculumReviewedOn,
  learningAreaGroups,
  officialSources,
  schoolProgrammes,
} from "@/lib/content/curriculum";
import { levels } from "@/lib/content/levels";

const enrichmentStatement =
  "Computer and German lessons are offered to all learners from Grade 1 to Grade 9.";

describe("Kenyan CBC curriculum content", () => {
  it("keeps the school progression from Playgroup to Grade 9", () => {
    expect(levels.map((level) => level.slug)).toEqual([
      "playgroup",
      "pre-primary",
      "lower-primary",
      "upper-primary",
      "junior-school",
    ]);
    expect(levels[0]?.detail.join(" ")).toContain("not an official CBC grade");
    expect(levels.at(-1)?.grades).toBe("Grades 7–9");
  });

  it("states the seven BECF core competencies", () => {
    expect(coreCompetencies.map((item) => item.name)).toEqual([
      "Communication and Collaboration",
      "Self-efficacy",
      "Critical Thinking and Problem Solving",
      "Creativity and Imagination",
      "Citizenship",
      "Digital Literacy",
      "Learning to Learn",
    ]);
  });

  it("lists KICD learning areas by grade without inventing official Pre-Primary areas", () => {
    expect(learningAreaGroups["lower-primary"][0]?.areas).toContain("Mathematical Activities");
    expect(learningAreaGroups["upper-primary"]).toHaveLength(3);
    expect(learningAreaGroups["junior-school"]).toHaveLength(3);
    expect(learningAreaGroups["junior-school"][2]?.areas).toContain("Pre-Technical Studies");
    expect(learningAreaGroups["junior-school"][2]?.areas).not.toContain(
      "Christian Religious Education",
    );
    expect(learningAreaGroups["pre-primary"][0]?.areas).toHaveLength(0);
    expect(learningAreaGroups["playgroup"][0]?.areas).toHaveLength(0);
  });

  it("distinguishes school enrichment from official CBC learning areas", () => {
    for (const programme of schoolProgrammes) {
      expect(programme.statement).toBe(enrichmentStatement);
      expect(programme.officialStatus).toMatch(/enrichment/i);
    }
    const german = schoolProgrammes.find((item) => item.slug === "german-language");
    expect(german?.officialStatus).toContain("Grades 4–6");
    expect(german?.officialStatus).toContain("Grades 7–9");
  });

  it("cites official KICD sources and a review date", () => {
    expect(officialSources.some((source) => source.href.includes("kicd.ac.ke"))).toBe(true);
    expect(curriculumReviewedOn).toBe("1 December 2026");
  });
});
