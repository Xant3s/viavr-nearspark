## Thumbnail Skript + Fileserver for local VIA VR (Windows)

### Requirements
- [Node js ](https://nodejs.org/en/download/prebuilt-installer)
	- Node Package Manager (npm) -> normally included by installing node.js
### Installation guide
In the root folder of nearspark do in a Powershell console:
```PowerShell
npm install
node app.js 
```

### Explanation

The core idea of this small JavaScript application is simple. It is divided into two functionalities: one for [Reticulum](https://gitlab2.informatik.uni-wuerzburg.de/GE/Dev/ViaVR/editor/viavr-reticulum) and another for [Spoke](https://gitlab2.informatik.uni-wuerzburg.de/GE/Dev/ViaVR/editor/spoke).

### Reticulum

- At its core, it functions as a thumbnail script based on a Lambda function developed by Mozilla called [nearspark](https://github.com/Hubs-Foundation/nearspark). Essentially, when Reticulum receives requests for listing Sketchfab models in the corresponding tab inside Spoke, it queries the "imgproxy" server on port 5000 (http) for a thumbnail. The request format (specific to Sketchfab; formats for other services may differ, though they are not relevant for VIAVR) looks like:
    - `//auto/:width/:height/sm/1/:b64url`, where `width`, `height`, and `b64url` are dynamic in this case.
        - The actual function handling this request can be found in `index.js`.
    - `b64url` is simply the Base64-encoded URL of the Sketchfab model thumbnail.
        - A potential issue (currently untested) is that the width and height appear to always be fixed. Using other dimensions might result in errors.

### Spoke

- The second part of this application serves as a file server for Spoke, specifically for the `architectureKit` and the `rockKit`. Spoke makes simple GET requests for asset files, so no special functionality is needed here.
    - Since Spoke does not allow HTTP transfers, the server uses self-signed certificates to enable HTTPS.
    - The folder containing the assets is named `assets`.
	    - It also accepts request in the form of `/kits/someasset` and reroutes them to `assets/kits/someasset` 
- Additionally, creating new `kits` (asset packs for Spoke) is detailed in the [creating-kits](https://gitlab2.informatik.uni-wuerzburg.de/GE/Dev/ViaVR/editor/spoke/-/blob/master/docs/creating-kits.md?ref_type=heads) documentation file in Spoke.
    - If "offline" use of assets ever becomes necessary, this document could serve as a good starting point.

### Why are these features not built into Spoke or Reticulum?

- The design decision for Reticulum to use an external "imgproxy" is unknown. Perhaps this feature was implemented later, or it was more convenient to outsource this functionality.
- For Spoke, separating this functionality makes sense given that Spoke is designed to be hosted as part of a web server ecosystem. This modular approach allows for better separation of concerns and easier control over individual components.