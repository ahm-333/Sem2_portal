/* Which summary topics came in past exams, and where. Keys are the topics' titles in summaries.js. */
(function (root) {
  'use strict';

  root.CG_SUMMARY_EXAM_STATUS = {
    '1. Computer Graphics vs Image Processing': { hit: false, label: 'أساسي للفهم (لم يأتِ نصاً)' },
    '2. The 4 Application Areas of Computer Graphics': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q17)' },
    '3. Design Problems: Overdetermined vs Underdetermined': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '4. WIMP Model & The 5 Types of GUI Icons': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2021 و 2023' },
    '5. Graphics System Elements (CPU, GPU & Frame Buffer)': { hit: true, label: '✓ جاءت في 12/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '6. Output Devices (CRT) & Input Devices': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q17)' },
    '7. Image Formation, Light & Visible Spectrum': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.16) وفاينل 2024' },
    '8. Pinhole Camera & The 4 Camera Specifications': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023' },
    '9. Human Visual System (Rods vs Cones)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '10. Synthetic Camera Model & 3D Graphics API': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q10)' },
    '1. Graphics System as a Black Box': { hit: false, label: 'أساسي للفهم (لم يأتِ نصاً)' },
    '2. The 7 Groups of Graphics Functions': { hit: true, label: '✓ جاءت في 12/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '3. Geometric Primitives vs Raster Primitives': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.1) وميدتيرم 2025' },
    '4. Polygons: Display Modes & Validity Rules': { hit: true, label: '✓ جاءت في 11/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '5. Triangulation & Recursive Triangulation': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.1) وفاينل 2024' },
    '6. Text Representations: Stroke vs Raster Text': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q18)' },
    '7. Curved Objects & Attributes': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.10)' },
    '8. Additive Color (RGB) vs Subtractive Color (CMY / CMYK)': { hit: true, label: '✓ جاءت في 10/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '9. Alpha Channel (Opacity vs Transparency)': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q6)' },
    '1. Output Primitives & Scan Conversion': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q1) وفاينل 2026' },
    '2. Stair-Step Effect (Jaggies) & Antialiasing': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q15)' },
    '3. Why Bresenham Is Superior to DDA': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.8) وميدتيرم 2025' },
    '4. Decision Parameter Derivation (d1, d2 & p_k)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.5 & Q3.2)' },
    '5. Steep Slope Case (|m| > 1) & Swapped Endpoints': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q8)' },
    '1. Circle Equations (Cartesian & Polar) & Their Drawbacks': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q13)' },
    '2. Eight-Way (Octant) Symmetry': { hit: true, label: '✓ جاءت في 11/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '3. Circle Decision Function f_circle(x, y)': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (مسألة r=10)' },
    '4. Incremental 2x & 2y Columns + Shifted Center': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2024 و 2025' },
    '1. Homogeneous Coordinates (لماذا 3×3 في 2D؟)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.3, Q1.11, Q2.6)' },
    '2. Rigid-Body Transformations': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.7)' },
    '1. Matrix Order & Non-Commutativity': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.7 & Q2.2)' },
    '2. Pivot-Point Rotation & Directional Scaling': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.4) وفاينل 2024' },
    '1. Diagonal Reflection y = x & Warning': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '2. Corrected Formula for y = ax + b': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q4.3 · 7 درجات!)' },
    '1. Right-Hand Coordinate System & Positive Rotation': { hit: true, label: '✓ جاءت في امتحان · فاينل 2020 و 2021' },
    '2. Pitch (X), Yaw (Y), Roll (Z) & The Y-Axis Sign Flip': { hit: true, label: '✓ جاءت في امتحان · فاينل 2020 و 2021 · محاضرة 9' }
  };
})(typeof window !== 'undefined' ? window : globalThis);
