# n8n local automation (MassageVIP)

This adds a **separate, opt-in n8n service** to the existing Docker Compose stack. It does not replace the Python automation worker or WAHA.

## Safety defaults

- n8n is not started by the normal Compose profile; start it explicitly with the setup script.
- The UI is bound to `127.0.0.1:5678` and is not exposed directly to the public internet.
- Persistent state and credentials are stored in the named `n8n-data` volume.
- The setup script generates an encryption key in the root `.env` file (ignored by Git) and sets restrictive file permissions.
- The sample lead workflow is **inactive** and only validates/scores incoming leads. It does not send WhatsApp messages, write to CRM, or book appointments.
- Create the n8n owner account on first visit. Do not expose the editor publicly without a TLS reverse proxy and access controls.

## Start

From the repository root on a host with Docker Compose v2 and OpenSSL:

```bash
bash scripts/setup-n8n.sh
```

Then open http://127.0.0.1:5678 and complete the first-run owner setup.

Stop only n8n:

```bash
docker compose --profile n8n stop n8n
```

View logs:

```bash
docker compose --profile n8n logs --tail=100 n8n
```

## Import the lead-review workflow

1. In n8n, choose **Workflows → Import from File**.
2. Import `n8n/workflows/lead-intake-review.json`.
3. Keep it inactive until you have reviewed the node logic and configured the webhook.
4. Test with a sample payload:

```json
{
  "name": "Sample lead",
  "phone": "+966500000000",
  "source": "website",
  "message": "I would like to ask about an appointment"
}
```

The workflow returns normalized lead data, a simple qualification score, and an explicit `customer_message_sent: false` marker. It does not persist personal data. Connect a CRM only after credentials, retention, deduplication, and approval rules have been reviewed.

## Production notes

- Localhost binding means remote devices cannot open the editor directly.
- For remote administration, use a private VPN or an authenticated HTTPS reverse proxy; do not change the port binding to `0.0.0.0`.
- Back up the `n8n-data` volume and the encryption key separately. Losing the key can make stored credentials unreadable.
- Keep the Python worker's existing integrations as the source of truth until a tested migration plan is approved.
