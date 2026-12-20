"use client";

import { useState } from "react";
import BackendStatus from "./components/BackendStatus";

export default function WipImportPreviewPage() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <main>
      <header>
        <h1>WIP import preview</h1>
        <p className="muted">
          Select a dyehouse WIP workbook (.xlsx) to check which rows are ready to import.
        </p>
        <BackendStatus />
      </header>

      <section aria-labelledby="upload-heading">
        <h2 id="upload-heading">Workbook</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            // TODO (candidate): send `file` to the backend and render the result.
          }}
        >
          <input
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
          <button type="submit" disabled={!file}>
            Preview
          </button>
        </form>
      </section>

      {/* TODO (candidate): loading state and file-level error message. */}

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading">Summary</h2>
        <p className="muted">Total, valid and invalid row counts will appear here.</p>
      </section>

      <section aria-labelledby="valid-heading">
        <h2 id="valid-heading">Valid rows</h2>
        <p className="muted">Valid rows with their Excel row numbers will appear here.</p>
      </section>

      <section aria-labelledby="errors-heading">
        <h2 id="errors-heading">Errors</h2>
        <p className="muted">Errors by Excel row and column will appear here.</p>
      </section>
    </main>
  );
}
