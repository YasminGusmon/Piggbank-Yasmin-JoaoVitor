## GitHub Copilot Chat

- Extension: 0.48.0 (prod)
- VS Code: 1.120.0 (0958016b2af9f09bb4257e0df4a95e2f90590f9f)
- OS: win32 10.0.26200 x64
- GitHub Account: YasminGusmon

## Network

User Settings:
```json
  "http.systemCertificatesNode": true,
  "github.copilot.advanced.debug.useElectronFetcher": true,
  "github.copilot.advanced.debug.useNodeFetcher": false,
  "github.copilot.advanced.debug.useNodeFetchFetcher": true
```

Connecting to https://api.github.com:
- DNS ipv4 Lookup: 4.228.31.149 (16 ms)
- DNS ipv6 Lookup: Error (15 ms): getaddrinfo ENOTFOUND api.github.com
- Proxy URL: None (1 ms)
- Electron fetch (configured): timed out after 10 seconds
- Node.js https: timed out after 10 seconds
- Node.js fetch: timed out after 10 seconds

Connecting to https://api.githubcopilot.com/_ping:
- DNS ipv4 Lookup: 140.82.113.22 (16 ms)
- DNS ipv6 Lookup: Error (12 ms): getaddrinfo ENOTFOUND api.githubcopilot.com
- Proxy URL: None (3 ms)
- Electron fetch (configured): HTTP 200 (447 ms)
- Node.js https: HTTP 200 (576 ms)
- Node.js fetch: HTTP 200 (725 ms)

Connecting to https://copilot-proxy.githubusercontent.com/_ping:
- DNS ipv4 Lookup: 4.228.31.153 (35 ms)
- DNS ipv6 Lookup: Error (17 ms): getaddrinfo ENOTFOUND copilot-proxy.githubusercontent.com
- Proxy URL: None (23 ms)
- Electron fetch (configured): HTTP 200 (92 ms)
- Node.js https: HTTP 200 (329 ms)
- Node.js fetch: HTTP 200 (272 ms)

Connecting to https://mobile.events.data.microsoft.com: HTTP 404 (191 ms)
Connecting to https://dc.services.visualstudio.com: HTTP 404 (698 ms)
Connecting to https://copilot-telemetry.githubusercontent.com/_ping: HTTP 200 (545 ms)
Connecting to https://copilot-telemetry.githubusercontent.com/_ping: HTTP 200 (545 ms)
Connecting to https://default.exp-tas.com: HTTP 400 (153 ms)

Number of system certificates: 381

## Documentation

In corporate networks: [Troubleshooting firewall settings for GitHub Copilot](https://docs.github.com/en/copilot/troubleshooting-github-copilot/troubleshooting-firewall-settings-for-github-copilot).