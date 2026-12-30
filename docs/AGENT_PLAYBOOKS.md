# Agent Playbooks

## Add a custom domain to the site [UI Only]
`andrescarreno.co` and `www.andrescarreno.co` are already attached. These steps are for any other hostname.

1. Cloudflare → Workers & Pages → personal-blog → Custom domains → Set up a custom domain.
2. Enter the hostname, select Continue, and confirm the DNS record that Cloudflare proposes. Do not create the CNAME by hand first: the hostname would fail with a 522 error.
3. Wait until the domain is active, then open it over HTTPS.

All DNS lives in Cloudflare. Porkbun is only the registrar, so records added there have no effect. Never delete the Google MX records: the domain's email depends on them.
