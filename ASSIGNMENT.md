# ThermoTune software engineering internship assignment

## Build a dyehouse WIP import preview

**Audience:** third-year computer science and engineering students applying for the six-month internship
**Time budget:** up to five hours of work, including planning, implementation, verification and documentation. Installing tools and setting up the starter is not counted.
**Submission:** one pull request in your own private copy of the starter repository (see [Set up your repository](#set-up-your-repository))

### The planner's problem

A dyehouse planner receives an Excel workbook listing work in progress (WIP). Before importing it into TexTune, they need to know which rows are ready and which cells need correcting.

Build a local web preview for this workflow. The planner should be able to select one workbook, see how many rows passed or failed, and find the errors in the original sheet. Your component will use the same input and output contract that TexTune can later build on when it adds a confirmation step.

### What ThermoTune provides

The starter repository includes:

- a Next.js page shell (`frontend/`)
- a Python FastAPI endpoint stub (`backend/`)
- synthetic Excel workbooks (`fixtures/`)
- local setup instructions (`README.md`)

Build on the supplied frontend and backend. You decide how to divide the work, how to organise the code, how to present the preview, and which Excel library to use.

### Set up your repository

The starter is published as a template at <https://github.com/tt-radershan/internship-wip-preview>. Make your own **private** copy of it and do all your work there, so that only you and the ThermoTune reviewers can see your code and your PR.

1. Sign in to GitHub (a free personal account is fine).
2. Open the template and choose **Use this template → Create a new repository**. Set:
   - **Owner:** your own account
   - **Repository name:** `internship-wip-preview`
   - **Visibility:** **Private**

   Leave **Include all branches** unticked.
3. In your new repository, open **Settings → Collaborators → Add people** and add `tt-radershan`. This gives the reviewers access to your repository and your PR. Don't add anyone else.
4. Clone your repository, create a branch (for example `submission`) and do all your work on it. Your PR goes from that branch into `main` **of your own repository**.
5. Send your repository URL through the channel named in the release email, so we can confirm we have access.

With the GitHub CLI, steps 2 and 3 are (replace `<you>` with your GitHub username). The first command also clones your repository for step 4:

```bash
gh repo create internship-wip-preview --private --template tt-radershan/internship-wip-preview --clone
gh api -X PUT repos/<you>/internship-wip-preview/collaborators/tt-radershan
```

**Don't fork the template, and don't open a PR against it.** A fork of a public repository is public, and a PR to the template is visible to everyone, including other candidates. Keep your repository private until the review is complete.

### What the preview must do

- Let the planner select an `.xlsx` workbook and request a preview. Show a loading state, and a clear message if the workbook cannot be previewed.
- Display the total number of data rows, the number of valid rows and the number of rows with errors. Show the valid rows with their original Excel row numbers, and list the errors by row and column.
- Parse and validate the workbook in the backend. Render the backend's results in the frontend so the planner sees the same validation outcome as any other API caller.
- Stay usable with workbooks of a few thousand rows.
- Keep the preview read-only. The assignment ends at preview. Login, deployment, a database and writing data to TexTune are out of scope.

### Workbook rules

**Worksheet and headers**

- Read the worksheet named `WIP`. It might not be the first sheet. Match the sheet name the same way as headers (ignore surrounding whitespace and letter case); if the workbook has no such sheet, that is a file-level error.
- Row 1 contains the headers. Match the required headers by name, so their order can vary. Ignore surrounding whitespace and letter case when matching (`batch id ` matches `Batch ID`).
- Ignore extra columns.
- A required header that is missing, or that appears more than once, is a file-level error. When several headers are missing, name all of them.
- The workbooks use literal values. Formulas are out of scope.

**Columns**

| Required Excel header | API field | Rule |
|---|---|---|
| `Batch ID` | `batchId` | Required. Must be an Excel text cell. Trim surrounding whitespace and preserve leading zeros. A numeric cell is an error because its leading zeros are already lost. |
| `Production Order` | `productionOrder` | Same rule as `Batch ID`. |
| `Batch Weight (kg)` | `batchWeightKg` | Required numeric Excel value greater than zero. Text such as `"125.5"`, `TRUE`/`FALSE` and other non-numeric values are errors. |

**Rows**

- A mapped cell is blank if it is empty or contains only whitespace.
- Skip a row when all three mapped cells are blank, even if extra columns contain data. Skipped rows are not counted in `totalRows`.
- Every other row keeps its original one-based Excel row number.
- A row with several invalid cells counts as one invalid row and reports one error per invalid cell.
- In row errors, use the required header name exactly as written in the table above.

### API contract

Send `POST /api/wip-import/preview` as `multipart/form-data` with a single file field named `file`.

A structurally valid workbook returns HTTP `200`, including when it contains invalid data rows. Example for `wip-mixed.xlsx`:

```json
{
  "summary": { "totalRows": 3, "validRows": 1, "invalidRows": 2 },
  "validRows": [
    { "rowNumber": 2, "batchId": "000123", "productionOrder": "000045", "batchWeightKg": 125.5 }
  ],
  "rowErrors": [
    { "rowNumber": 4, "column": "Production Order", "message": "Production order is required." },
    { "rowNumber": 5, "column": "Batch Weight (kg)", "message": "Batch weight must be greater than zero." }
  ]
}
```

Return HTTP `400` with a human-readable message when:

- the request has no `file` field
- the file is empty or is not a readable `.xlsx` workbook
- there is no `WIP` worksheet
- a required header is missing or duplicated

Example:

```json
{ "message": "Missing required column: Batch Weight (kg)." }
```

Message wording is up to you. A file-level message must name the missing or duplicated header, or the missing `WIP` worksheet.

### Monday-to-Friday schedule

The assignment runs from **Monday 21 December to Friday 25 December 2026**. The Wednesday, Thursday and Friday checkpoints are each due by **11:59 pm Sri Lanka time (SLST, UTC+05:30)** on that day. Use the same PR throughout.

You can start as soon as you receive the brief, but post your plan before you start building. The plan is due by the Wednesday checkpoint at the latest.

| Checkpoint | What to submit |
|---|---|
| **Monday 21 Dec · Brief released** | This brief is released. Before the Wednesday checkpoint, create your private repository from the template, add `tt-radershan` as a collaborator (see [Set up your repository](#set-up-your-repository)) and confirm you can run the starter (see `README.md`). |
| **Wednesday 23 Dec · Plan** (due 11:59 pm SLST) | Create a branch and open a draft PR against `main` in your own repository. Include a short plan covering what you will deliver, what you will build first, one assumption or question, and how you will verify the result. A plan-only commit is enough to open the PR. Continue once you have posted it. |
| **Thursday 24 Dec · Working slice** (due 11:59 pm SLST) | Push an update to the same PR showing one supplied workbook flowing from upload through the API to the preview. Add a brief note on what works, what remains, and one decision about what to prioritise. If you are blocked, say what you tried, the impact and your next step. |
| **Friday 25 Dec · Final handoff** (due 11:59 pm SLST) | Mark the same PR ready for review. Include run instructions, verification results, the AI decision log, a time log, and any unfinished work with its impact and next step. Share the PR link through the channel named in the release email. Stop when you reach the five-hour budget and submit what you have. |

**Time log:** a short table of your work sessions (date, duration, what you did), counting everything after setup. Honest totals are valued over long ones. Working past the budget does not raise your score.

**Questions:** ask product questions as a comment on your draft PR, and mention `@tt-radershan` so it reaches us. You can open it early, before the plan is finished. We reply on the same working day (Sri Lanka time). Friday 25 December is a public holiday and we won't answer questions that day, so ask by Thursday 24 December. If you are waiting for an answer, write down your assumption and keep going. For access or setup problems, use the contact in the release email.

### Working with AI

You may use any AI assistant to break down the problem, generate code and tests, debug and review. AI-generated code is welcome. Be ready to explain the behaviour you submit and the evidence that it works.

Record how AI helped shape your initial plan, and capture three or four real implementation or verification decisions. Use the categories **accepted as-is**, **modified** or **rejected** where they apply. If you did not run into a category, say so. Short prompt excerpts are enough.

| Task or question | AI tool and key prompt | What AI suggested | Your decision and why | How you checked it |
|---|---|---|---|---|
| Example · Read production order IDs | Asked how to map the Excel cells to API fields | Convert digit-only IDs to integers | Rejected. `000045` must remain a text identifier. | Checked that the API and the preview both showed `000045`. |

### Verification

Run the supplied workbooks and report expected and actual results. Automated tests or reproducible manual checks are both acceptable.

| Supplied workbook | Expected result |
|---|---|
| `wip-valid.xlsx` | HTTP `200`. Two valid rows and zero errors. The preview preserves leading zeros. |
| `wip-mixed.xlsx` | HTTP `200`. Three data rows: one valid and two invalid. Reports Excel rows 4 and 5 even though row 3 is blank. |
| `wip-missing-header.xlsx` | HTTP `400`. The preview shows a file-level message naming the missing `Batch Weight (kg)` header. |

Reviewers also run your API against a separate set of workbooks that follow the rules above. Testing your own extra cases against the rules is encouraged.

### How we review the submission

| Area | Weight | What we look for |
|---|---:|---|
| Project ownership | 30% | A practical plan, sensible priorities, timely checkpoint updates, and clear decisions about scope or blockers. |
| Working implementation | 30% | A usable frontend, and a backend that follows the contract and workbook rules on the supplied and reviewer workbooks. |
| Code quality and tests | 10% | Readable structure, validation logic kept separate from HTTP handling, and tests that cover the rules. |
| Verification and handoff | 15% | Results for the supplied cases, instructions another engineer can follow, and honest notes on gaps. |
| Judgment with AI | 15% | Specific examples of evaluating, changing or rejecting AI suggestions, and how you checked them. |

### Follow-up conversation

We will have a short follow-up (about 45 minutes) on a video call to discuss your PR. Have your project running on your own machine, ready to share your screen. Be ready to:

1. Trace one failing row from the workbook to the preview.
2. Explain one AI decision from your log.
3. Make a small change to the workbook rules live, using your usual tools (about 15 minutes).
4. Describe what you would do next if this component were added to TexTune.
