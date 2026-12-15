NP SALES TRACKER V5.2.4 — V5.1 FULL BACKUP IMPORT FIX

This update changes only the Import Old Sales Data Only handler and service-worker cache version, while retaining the V5.2.3 app files and assets.

The Import Old Sales Data Only control now accepts:
- NP_SALES_TRACKER_DATA_ONLY JSON
- Full NP Sales Tracker backup JSON schemaVersion/version 4 or later (including V5.1)

It appends transaction objects only. It does not replace brands, events, methods, customers, collections, venues, dates, remarks, TTFL settings, or other app settings. Existing transactions are protected by ID and transaction-content duplicate checks.

INSTALL:
1. Keep the original V5.1 backup JSON unchanged.
2. Extract this ZIP.
3. Upload/replace the extracted files and folders in the ROOT of the existing GitHub repository.
4. Commit the changes in GitHub. Do not delete the repository or reset website data.
5. Wait for GitHub Pages to update, then close and reopen the Home Screen app. If it still shows the old app, open the live site in Safari once and refresh.
6. In Home Screen app > Settings > Backup / Restore > Import Old Sales Data Only, select the original NP_SALES_TRACKER_2026-12-15_19-33_V5.1.json and tap IMPORT OLD SALES DATA ONLY.
7. Confirm the import count. Then check History and Dashboard.

IMPORTANT:
- Do NOT use Restore Backup JSON.
- Do NOT clear Safari website data, delete the Home Screen app, or reset localStorage.
- Keep the original backup file as a safety copy.
- This ZIP does not deploy itself. GitHub upload/commit is still required.
