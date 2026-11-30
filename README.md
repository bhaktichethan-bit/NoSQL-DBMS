# NoSQL DBMS — MongoDB Labs 09–12

Repository contents for MongoDB lab work. Reference PDFs supplied by the user are included unchanged, and page images extracted from those PDFs are provided in each lab's `screenshots/` folder.

## Labs
- **Lab 09:** Restaurant Database — insert, find, sorting, projection, aggregation, and address queries.
- **Lab 10:** Bank Database — customer account records, aggregation, CSV export/import.
- **Lab 11:** Student Database — insert, update, display, and CSV export/import.
- **Lab 12:** Employee Database — insert, queries, projection, sorting, limiting, and CSV export/import.

## Structure
- `Lab-09-Restaurant/` — script, reference PDF, extracted page screenshots.
- `Lab-10-Bank/` — script, export/import commands, reference PDF, screenshots.
- `Lab-11-Student/` — script, export/import commands, reference PDF, screenshots.
- `Lab-12-Employee/` — script, export/import commands, reference PDF, screenshots.
- `Datasets/` — JSON and CSV versions of the reconstructed datasets.

## Run
1. Install MongoDB and MongoDB Shell (`mongosh`).
2. Open the relevant `.js` file and run commands in `mongosh` in order.
3. For CSV import/export tasks, install MongoDB Database Tools and run the commands in the lab's `commands.sh` in a system terminal.

> The PDFs and screenshots are reference material from the uploaded lab documents. The JSON/CSV datasets and scripts were reconstructed to match the data visible in those references; some values were difficult to read or differ between screenshots, so check them against your instructor's requirements before submitting.

> Avoid committing passwords, connection strings, or other secrets.
