import { report } from "process";

export const projects = [
  {
    slug: "mlir-gemm-mi210",
    title: "GEMM on AMD MI210 Using MLIR, IREE and MFMA",
    category: "Compiler Engineering · GPU Computing",
    summary:
      "Explored compilation and execution of matrix multiplication through MLIR and IREE on AMD Instinct MI210 hardware.",
    description:
      "A compiler focused project investigating how a high level matrix multiplication operation can be compiled for AMD GPU hardware, validated through execution and performance comparison.",
    tags: ["MLIR", "IREE", "LLVM", "HIP", "AMD MI210", "GEMM"],
    highlights: [
      "Represented matrix multiplication using MLIR linalg.matmul.",
      "Targeted AMD MI210 (gfx90a) through the IREE compilation flow.",
      "Inspected generated code and verified an MFMA instruction in the generated GPU code.",
      "Validated 128 × 128 and 4000 × 4000 experiments with correctness checks.",
    ],
    status: "Academic team project",
    report: "GEMM-Report.pdf",
    contribution:"All 3 were equally contributed accross the project.",
    metrics: [
      [
        "CPU 3-loop baseline",
        "~11,651.37 ms",
        "Observed across three runs for the 4000-size experiment.",
      ],
      [
        "hipBLAS",
        "~3.2979 ms",
        "Observed across three runs for the 4000-size experiment.",
      ],
      [
        "MLIR + IREE GPU GEMM",
        "~3.51 ms",
        "Observed across three runs for the 4000-size experiment.",
      ],
    ],
  },
  {
    slug: "clang-ast-analysis",
    title: "Clang AST-based Source Analysis",
    category: "Compiler Engineering · Static Analysis",
    summary:
      "Built a Clang tooling workflow to inspect C/C++ source and identify variadic function definitions and call sites.",
    description:
      "A source-analysis assignment using Clang AST infrastructure to collect information about variadic function usage in a codebase.",
    tags: ["C++", "Clang", "LLVM", "AST", "RecursiveASTVisitor"],
    highlights: [
      "Used Clang RecursiveASTVisitor to traverse the abstract syntax tree.",
      "Identified variadic function definitions and relevant call expressions.",
      "Collected source locations and call information for CSV reporting.",
      "Tested against benchmark source directories.",
    ],
    contribution:
      "Add the exact components you implemented, commands and representative output.",
    status: "Course project",
  },
  {
    slug: "clubora",
    title: "Clubora",
    category: "Software Engineering · Full Stack",
    report:"clubora-REPORT.pdf",
    summary:
      "A collaborative full-stack application developed as a three-person team project.",
    description:
      "A team software project involving application development, database integration, automated testing and a repeatable development environment.",
    tags: [
      "Python",
      "FastAPI",
      "MySQL",
      "SQLAlchemy",
      "Pytest",
      "Docker",
      "GitHub Actions",
    ],
    highlights: [
      "Worked in a three-person project team.",
      "Used a MySQL-backed application architecture and API layer.",
      "Worked with automated tests and a GitHub Actions CI workflow.",
      "Used Docker Compose as part of the development setup.",
    ],
    contribution:
      "Replace this with your exact modules, endpoints, tests and engineering decisions. Distinguish your work from the team's work.",
    status: "Team project",
  },
];
