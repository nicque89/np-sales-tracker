NP SALES TRACKER V5.2

Build based on V5.1.1. Preserves localStorage database key np_sales_tracker_v4.
Home-screen app icon and header now use the square NP Sales Tracker logo.
Event editing now reuses the Event Management form and Venue Management dropdown instead of asking for venue in a native prompt.
Dashboard breakdowns now include horizontal visual bars; Formula 1 subcategory is prioritized in Premium ordering.

N.P TOYS & HOBBY — SALES TRACKER V5.1

Upload every extracted file to the ROOT of the GitHub Pages repository.
Do not upload the containing folder itself.

Database compatibility:
- Preserves localStorage key: np_sales_tracker_v4
- Existing V4.1 sales, collections, and settings are retained on load.
- V4.1 backup JSON import remains supported.

V5.1 changes:
- Sabah local-date calculations for Yesterday, 1 Week and Event Analytics.
- Multi-period event date support (up to 3 date ranges per event on creation).
- TTFL excluded from Event Management and remains a separate weekly gathering.
- Formula 1 Premium packaging choices: SINGLE / TWIN / COMBO / BOX SET.
- Venue, remark, brand, payment method and customer Add New validation and feedback.
- Rearrange controls for management lists.
- Mobile layout overflow fixes and viewport scale lock.
- TTFL fixed location displayed in uppercase.
- Horizontal NP TOYS & HOBBY header logo; square V5 app icon retained.

Important:
- Do not clear Safari website data or localStorage.
- The ZIP does not contain the user's private live sales data.
- Test with existing data after deployment and retain a JSON backup.


V5.1.1 HOTFIX:
Fixed ADD NEW handlers for Brand, Venue, Payment Method, Regular Customer and Remark. They now resolve the current settings arrays after localStorage load/restore, then persist and rerender the visible list. Existing DB key np_sales_tracker_v4 is unchanged.


V5.2.1 PATCH
- Fix dynamic Hot Wheels MAINLINE controls for all item rows.
- Normalize Hot Wheels category/subcategory values when editing existing History records.
- Normalize Blokees vendor/product type selections before validation.
- Refresh horizontal N.P TOYS & HOBBY header logo and V5.2.1 home-screen icons.
- Existing localStorage database key remains np_sales_tracker_v4.
