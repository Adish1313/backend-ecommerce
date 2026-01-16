export function buildExamHTML(
  exam: {
    rollNumber?: string;
    examSet?: string;
    questions?: any[];
  },
  student: {
    rollNumber?: string;
  }
): string {
  return `
  <html>
    <head>
      <title>Exam Paper</title>
      <style>
        /* ---------------- A4 PRINT SETTINGS ---------------- */
        @page {
          size: A4;
          margin: 16mm;
        }

        /* 🔥 FIXES SMALL PRINT PROBLEM */
        @media print {
          body {
            zoom: 1.35 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }

        body {
          font-family: Arial, sans-serif;
          color: #111827;
          line-height: 1.7;
          font-size: 18px;
        }

        /* ---------------- HEADER ---------------- */
        .header {
          margin-bottom: 28px;
          border-bottom: 3px solid #333;
          padding-bottom: 18px;
        }

        .title {
          font-size: 30px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 14px;
        }

        .exam-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 18px;
        }

        .student-info {
          font-size: 18px;
          font-weight: 600;
        }

        .exam-set {
          font-size: 20px;
          font-weight: 700;
          background: #f3f4f6;
          padding: 8px 20px;
          border-radius: 6px;
        }

        .roll-label {
          font-weight: 700;
          color: #374151;
          font-size: 18px;
        }

        .roll-value {
          color: #1f2937;
          font-size: 18px;
        }

        /* ---------------- INSTRUCTIONS ---------------- */
        .instructions {
          background: #fef3c7;
          padding: 14px 18px;
          border-radius: 6px;
          margin-bottom: 26px;
          font-size: 17px;
          line-height: 1.6;
        }

        /* ---------------- QUESTIONS ---------------- */
        .q {
          margin: 22px 0 26px;
          page-break-inside: avoid;
        }

        .q .qno {
          font-weight: 700;
          font-size: 20px;
          margin-right: 10px;
          color: #1f2937;
        }

        .q .qtext {
          font-size: 19px;
          line-height: 1.6;
        }

        /* ---------------- OPTIONS ---------------- */
        .opts {
          margin-top: 14px;
          padding-left: 28px;
        }

        .opts div {
          margin: 8px 0;
          font-size: 18px;
        }

        .opt-label {
          font-weight: 700;
          margin-right: 8px;
          font-size: 18px;
        }
      </style>
    </head>

    <body>
      <div class="header">
        <div class="title">MCQ Examination Paper</div>

        <div class="exam-info">
          <div class="student-info">
            <span class="roll-label">Roll Number:</span>
            <span class="roll-value">${
              student?.rollNumber || exam?.rollNumber || "_______"
            }</span>
          </div>

          <div class="exam-set">SET: ${exam?.examSet || "A"}</div>
        </div>
      </div>

      <div class="instructions">
        <strong>Instructions:</strong> Answer all questions. Choose the correct option for each. Mark answers on the OMR sheet.
      </div>

      ${(exam?.questions || [])
        .map((q, i) => {
          const options = Object.entries(q.answerOptions || {})
            .map(
              ([key, value]) =>
                `<div><span class="opt-label">${key}.</span> ${value}</div>`
            )
            .join("");

          return `
            <div class="q">
              <span class="qno">Q${i + 1}.</span>
              <span class="qtext">${q.questionText || q.question}</span>
              <div class="opts">
                ${options}
              </div>
            </div>
          `;
        })
        .join("")}
    </body>
  </html>`;
}
