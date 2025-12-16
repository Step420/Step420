# Fixing "Could not find driver"

**Good news!** It looks like you have added the Oracle Client to your PATH (`C:\instantclient_23_7\instantclient_23_7`).

The error "could not find driver" now most likely means the **PHP extension is turned OFF**.

## Step 1: Enable the Extension in WAMP
1.  **Left-click** the Green WAMP icon in your taskbar.
2.  Hover over **PHP**.
3.  Hover over **PHP Extensions**.
4.  Find **`php_pdo_oci`** and click it to ensure it has a checkmark ✔️.
5.  Also find **`php_oci8_12c`** (or similar) and check it too.

*WAMP should restart itself after you click.*

## Step 2: Verify the Path
You have `C:\instantclient_23_7\instantclient_23_7` in your PATH.
Please verify that the file `oci.dll` is actually inside that **second** folder.
1. Open File Explorer.
2. Go to `C:\instantclient_23_7\instantclient_23_7`.
3. Do you see `oci.dll` there?
   - **If YES**: Good.
   - **If NO**: It might be one level up in `C:\instantclient_23_7`. You will need to fix your PATH variable.

## Step 3: Restart Computer
If you just added the PATH (Step 2) recently, **restart your computer** to make sure WAMP sees the new PATH.
