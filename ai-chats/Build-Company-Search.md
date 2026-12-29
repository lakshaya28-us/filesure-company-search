# FileSure Company Search — AI Chat Record

> Note: This is a reconstructed project conversation record based on the conversation details available to the assistant. It is **not a verbatim export** of the complete ChatGPT conversation. The original ChatGPT Share link should be submitted separately.

## Project brief

FileSure asked for a company search page over a CSV dataset containing 600 fictional Indian company records. The search should help users find a company even when they do not type its registered name exactly.

The required functionality included:
- Search by current company name.
- Search by former company name.
- Search by company number.
- Tolerate spelling mistakes.
- Filter by state and company status.
- Display useful company information.
- Allow the user to download the results as a CSV file.

## Dataset

The supplied file was `companies.csv`.

Its columns were:
- `company_number`
- `name`
- `old_name`
- `state`
- `incorporated`
- `status`
- `paid_up_capital_inr`

The project used the supplied dataset rather than inventing company records.

## Development approach

The project was built in Visual Studio Code using:

- **HTML** for the page structure.
- **CSS** for styling and layout.
- **JavaScript** for loading data, searching, filtering, rendering results and handling downloads.
- **PapaParse 5.4.1** for parsing the CSV dataset and generating CSV output.
- **Fuse.js 7** for fuzzy matching, including approximate matches when a search contains spelling errors.

The project files were:
- `index.html`
- `style.css`
- `script.js`
- `companies.csv`
- `README.md`

## How the application works

1. The user opens the company search page.
2. JavaScript loads `companies.csv`.
3. PapaParse reads the CSV rows and makes the company records available to the application.
4. When the user enters a search term, Fuse.js checks the relevant company fields for close matches.
5. The state and status filters narrow the matching records.
6. JavaScript displays the matching company information on the page.
7. The user can download the displayed results as a CSV file.

## Search and result details

The search supports:
- Current company names.
- Former company names.
- Company registration numbers.
- Approximate text matching to handle spelling mistakes.

The result cards display company information such as the registration number, former name, state, incorporation date, status and paid-up capital.

The page also includes state and status filters and a no-results message when nothing matches.

## Debugging the CSV file

During development, there was an issue with the CSV data not loading as expected.

The first troubleshooting attempts did not identify the exact cause. The project folder and CSV file were checked again. A key correction was to copy the actual `companies.csv` file into the project folder, rather than pasting a file location as text into a file.

PowerShell was then used to verify the file:
- The file existed in the project folder.
- Its size was approximately 61,117 bytes.
- Its first lines showed the expected column headers and company records.

This confirmed that the actual dataset was present in the project directory.

## Design and implementation decisions

- **CSV as the data source:** FileSure supplied the company records in CSV format, so using that file kept the implementation aligned with the task.
- **PapaParse:** It provided a convenient way to read CSV data in the browser and support CSV downloads.
- **Fuse.js:** It provided fuzzy search without requiring the user to type an exact registered company name.
- **Browser-based implementation:** For a fixed dataset of 600 records, a client-side application was a practical approach and avoided the need to set up a backend or database.
- **GitHub Pages:** It provided a public way to host the completed website.

## Testing

The completed page was opened using its public GitHub Pages URL and checked to confirm that it loaded and worked.

The live page:

https://lakshaya28-us.github.io/filesure-company-search/

## GitHub repository

The source code and project files were uploaded to:

https://github.com/lakshaya28-us/filesure-company-search

GitHub Pages was configured to deploy from:
- Branch: `main`
- Folder: `/(root)`

## AI assistance

ChatGPT was used as a step-by-step development assistant while building the HTML, CSS and JavaScript files, understanding the search approach, troubleshooting the CSV loading issue, and preparing the project for GitHub deployment.

The suggestions were tested in the actual project. When an initial troubleshooting explanation did not solve the CSV issue, the problem was investigated further by checking the file in the project folder and verifying its contents with PowerShell.

## Submission reminder

FileSure requires the AI chat to be documented in two ways:
1. Add the ChatGPT Share link to the AI chats field in the submission form.
2. Include a Markdown `.md` file in an `ai-chats` folder in the public GitHub repository.

This file is the project conversation record. Keep the original ChatGPT Share link as the separate reference to the conversation.
