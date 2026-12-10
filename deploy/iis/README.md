# Deploying FlowTech Africa on IIS (Windows Server)

The site is a Next.js app with a Node.js server (API routes, dashboard, database),
so IIS does not serve files itself. Microsoft's **HttpPlatformHandler** module starts
`node server.js`, keeps it running, restarts it if it stops, and forwards every
request to it. IIS still handles the domain, HTTPS certificate and logging.

```
Browser ──HTTPS──► IIS (flowtech.africa, certificate) ──► node server.js (127.0.0.1, private port)
                                                              └──► Supabase PostgreSQL / email
```

## 1. One-time server setup

On the Windows Server (IIS 10, Windows Server 2016 or newer):

1. **IIS** with the *Web Server* role (Server Manager → Add Roles and Features).
2. **Node.js 20 LTS or newer**, 64-bit, installed to the default
   `C:\Program Files\nodejs\` (https://nodejs.org). If you install it elsewhere,
   change `processPath` in `web.config`.
3. **HttpPlatformHandler v1.2** (x64) from Microsoft:
   https://www.iis.net/downloads/microsoft/httpplatformhandler
4. *(Recommended)* **URL Rewrite** module, for the HTTP → HTTPS redirect in step 6:
   https://www.iis.net/downloads/microsoft/url-rewrite

Restart IIS after installing the modules: `iisreset`.

## 2. Build the package

Build on a **64-bit Windows** machine (your PC or the server). The database engine
(Prisma) and image library (sharp) are compiled for the OS they are built on, so a
package built on Mac/Linux will not run on Windows Server.

```powershell
npm ci
npm run build:iis
```

The result is `dist\iis\`: `server.js`, `web.config`, `public\`, `.next\`,
`node_modules\` and an empty `logs\` folder. It contains **no** `.env` files;
production settings are set on the server (step 5).

## 3. Create the IIS site

1. Copy the **contents** of `dist\iis\` to the server, e.g. `C:\inetpub\flowtech-africa\`.
2. IIS Manager → **Application Pools** → *Add*:
   - Name: `FlowTechAfrica`
   - .NET CLR version: **No Managed Code**
   - Then *Advanced Settings*: **Start Mode = AlwaysRunning**, **Idle Time-out = 0**
     (stops the site going to sleep and making the next visitor wait).
3. IIS Manager → **Sites** → *Add Website*:
   - Site name: `FlowTech Africa`, application pool `FlowTechAfrica`
   - Physical path: `C:\inetpub\flowtech-africa`
   - Binding: `http`, port 80, host name `flowtech.africa` (add `www.flowtech.africa` too)

## 4. Folder permissions

The app pool needs to write Node's logs:

```powershell
icacls "C:\inetpub\flowtech-africa\logs" /grant "IIS AppPool\FlowTechAfrica:(OI)(CI)M"
```

## 5. Production settings (secrets)

Don't put secrets in `web.config` in Git. Set them on the server so they survive
every redeploy. Run this in an **Administrator** PowerShell, once per setting,
replacing the value:

```powershell
& "$env:windir\system32\inetsrv\appcmd.exe" set config "FlowTech Africa" -section:system.webServer/httpPlatform /+"environmentVariables.[name='DATABASE_URL',value='postgresql://...']" /commit:apphost
```

| Setting | What it is |
|---|---|
| `DATABASE_URL` | Supabase **transaction pooler** string (port 6543, ends `?pgbouncer=true`) |
| `DIRECT_URL` | Supabase **session/direct** string (port 5432) |
| `SESSION_SECRET` | Long random string for dashboard logins (at least 32 characters) |
| `SITE_URL` | `https://flowtech.africa` (used for share previews and email logos) |
| `EMAIL_FROM` | Mailbox the enquiry emails are sent from |
| `EMAIL_TO` | Where enquiries go, comma-separated |
| `SMTP_USER`, `SMTP_PASS` | Microsoft 365 mailbox login (if using SMTP) |
| `SMTP_HOST`, `SMTP_PORT` | Optional; default `smtp.office365.com` / `587` |
| `RESEND_API_KEY` | Optional; if set, emails go via Resend instead of SMTP |

Special characters in passwords inside the database URLs must be URL-encoded
(`@` → `%40`, `#` → `%23`). Restart the site after changing settings.

To change a value later, remove it first:
`... /-"environmentVariables.[name='DATABASE_URL']" /commit:apphost`, then add it again.

## 6. HTTPS

1. Install the certificate for `flowtech.africa` / `www.flowtech.africa` on the server
   (e.g. via [win-acme](https://www.win-acme.com/) for a free, auto-renewing
   Let's Encrypt certificate, or your purchased certificate).
2. Add an `https` binding on port 443 for each host name using that certificate.
3. Redirect HTTP to HTTPS (needs URL Rewrite). Add this inside `<system.webServer>` in
   `deploy/iis/web.config`, then rebuild:

   ```xml
   <rewrite>
     <rules>
       <rule name="HTTPS redirect" stopProcessing="true">
         <match url="(.*)" />
         <conditions><add input="{HTTPS}" pattern="off" /></conditions>
         <action type="Redirect" url="https://{HTTP_HOST}/{R:1}" redirectType="Permanent" />
       </rule>
     </rules>
   </rewrite>
   ```

## 7. Point the domain at the server

At your domain/DNS provider, set the `A` record for `flowtech.africa` (and
`www`, or a `CNAME` for `www`) to the IIS server's public IP. Remove the old record
that points at the Azure address.

## 8. Check it

- Browse to `https://flowtech.africa`: home page, `/careers`, `/services`.
- Submit the contact form; check the enquiry appears in the dashboard and the email arrives.
- If the site shows **HTTP 502.3** or doesn't start, read the newest file in
  `C:\inetpub\flowtech-africa\logs\`. Common causes: Node not at
  `C:\Program Files\nodejs\node.exe`, missing settings, or the database unreachable.
- The server must be able to reach Supabase outbound on ports **6543** and **5432**.

## Updating the site

```powershell
npm run build:iis
```

Then on the server:

```powershell
Stop-WebAppPool -Name FlowTechAfrica
# copy the new contents of dist\iis\ over C:\inetpub\flowtech-africa\ (keep the logs folder)
Start-WebAppPool -Name FlowTechAfrica
```

Settings from step 5 are kept; they are stored in IIS, not in the copied files.
