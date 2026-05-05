# Security Notes

## API Key handling

This project supports BYOK (Bring Your Own Key). A user's API Key is stored in the user's browser `localStorage` and sent to the application backend for each generation request.

The backend uses the submitted key to call the configured OpenAI-compatible API endpoint. The key is not intentionally persisted by this application and is not intentionally written to logs.

However, because requests are proxied through the backend, the server process can technically access submitted keys during request handling. Deployers should run this service only in environments they control and trust.

## Recommended production settings

- Use HTTPS.
- Set long reverse-proxy timeouts for image generation requests.
- Do not commit `.env.docker` or real API keys.
- Keep generated images storage under control and clean it regularly.
