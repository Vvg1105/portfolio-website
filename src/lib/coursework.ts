export interface Course {
  code: string;
  title: string;
}

export interface CourseGroup {
  area: string;
  courses: Course[];
}

/**
 * Classes in progress. When the quarter ends, move these into `pastCourses`
 * and replace them with the next quarter's.
 */
export const currentQuarter: { term: string; courses: Course[] } = {
  term: "Winter 2027",
  courses: [
    { code: "EE 214B", title: "Advanced Integrated Circuit Design" },
    { code: "EE 133", title: "Analog Communications Design Laboratory" },
    { code: "BIOE 301D", title: "Microfluidic Device Laboratory" },
    { code: "MATSCI 384", title: "Materials Advances in Neurotechnology" },
    { code: "ARTSTUDI 140", title: "Drawing I" },
  ],
};

/** Completed classes, grouped by area. */
export const pastCourses: CourseGroup[] = [
  {
    area: "Electrical engineering",
    courses: [
      { code: "EE 65", title: "Modern Physics for Engineers" },
      { code: "EE 101A", title: "Circuits I" },
      { code: "EE 101B", title: "Circuits II" },
      { code: "EE 102A", title: "Signals and Systems I" },
      { code: "EE 108", title: "Digital System Design" },
      {
        code: "EE 114",
        title: "Fundamentals of Analog Integrated Circuit Design",
      },
      {
        code: "EE 116",
        title: "Semiconductor Devices for Energy and Electronics",
      },
      { code: "EE 212", title: "Integrated Circuit Fabrication" },
    ],
  },
  {
    area: "Bioengineering and biomaterials",
    courses: [
      { code: "BIOE 80", title: "Introduction to Bioengineering" },
      { code: "BIOE 260", title: "Tissue Engineering" },
      { code: "ME 249", title: "Designing Biomaterials" },
    ],
  },
  {
    area: "Computer science and machine learning",
    courses: [
      { code: "CS 106B", title: "Programming Abstractions" },
      { code: "CS 229", title: "Machine Learning" },
      { code: "CS 337", title: "AI-Assisted Care" },
    ],
  },
  {
    area: "Math and probability",
    courses: [
      {
        code: "MATH 51",
        title:
          "Linear Algebra, Multivariable Calculus, and Modern Applications",
      },
      {
        code: "MATH 53",
        title:
          "Differential Equations with Linear Algebra, Fourier Methods, and Modern Applications",
      },
      { code: "MATH 104", title: "Applied Matrix Theory" },
      {
        code: "CS 109",
        title: "Introduction to Probability for Computer Scientists",
      },
      {
        code: "STATS 118",
        title: "Probability Theory for Statistical Inference",
      },
    ],
  },
  {
    area: "Languages",
    courses: [{ code: "SWAHLANG 1, 2, 3", title: "Swahili" }],
  },
];
