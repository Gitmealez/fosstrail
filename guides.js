const guides = {
  "figma": {
    "gain": "Penpot lets a design team edit shared components in the browser and host the workspace on its own server.",
    "keep": "Keep Figma for projects that need live updates from a Figma library.",
    "start": [
      "Back up a small Figma file as .fig and export it with Penpot Exporter.",
      "Import the .penpot copy and resize two button variants.",
      "Keep the Figma original as the master until spacing and links match."
    ],
    "install": "https://help.penpot.app/technical-guide/getting-started/",
    "license": "MPL 2.0",
    "repo": "https://github.com/penpot/penpot",
    "hosting": "Self-hosted",
    "cost": "No software subscription. A private server needs hosting and maintenance."
  },
  "excel": {
    "gain": "Calc lets you update Excel budgets offline and save an editable XLSX for colleagues.",
    "keep": "Keep Excel for workbooks that rely on untested VBA macros.",
    "start": [
      "Duplicate one typical XLSX workbook and record its totals.",
      "Edit a value in Calc and reopen a new XLSX copy in Excel.",
      "Compare totals and formulas before retiring the original workbook."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "photoshop": {
    "gain": "GIMP lets you retouch photos locally and keep layers editable in an XCF file without a subscription.",
    "keep": "Keep Photoshop if a client needs exact PSD blending and clipping.",
    "start": [
      "Duplicate a layered PSD and save a PNG reference.",
      "Edit the copy in GIMP, save as XCF and export a new PSD.",
      "Compare the PSD against the reference and keep the original for fixes."
    ],
    "install": "https://www.gimp.org/downloads/",
    "license": "GPL 3.0+",
    "repo": "https://gitlab.gnome.org/GNOME/gimp",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "fusion": {
    "gain": "FreeCAD lets you build editable mechanical parts in local FCStd files without a cloud workspace.",
    "keep": "Keep Fusion if you need to edit the original feature timeline.",
    "start": [
      "Archive the Fusion design and export one solid as STEP.",
      "Open it in FreeCAD, measure a hole and save an FCStd copy.",
      "Return to the archived design if you need its original parameters."
    ],
    "install": "https://www.freecad.org/download/",
    "license": "GNU LGPL",
    "repo": "https://github.com/FreeCAD/FreeCAD",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "word": {
    "gain": "Writer lets you draft and revise documents offline, then share editable DOCX copies with Word users.",
    "keep": "Keep Word when a reviewer requires exact revision marks or pagination.",
    "start": [
      "Copy a DOCX with tracked edits and save a PDF reference.",
      "Edit the copy in Writer, then save it under a new DOCX name.",
      "Check revisions and page breaks in Word before replacing the original."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "illustrator": {
    "gain": "Inkscape lets you edit vector paths directly in SVG files and export web graphics at custom sizes.",
    "keep": "Keep Illustrator if you need to deliver an editable native AI file.",
    "start": [
      "Keep the original AI file and export a simple logo as SVG.",
      "Change one fill in Inkscape and save a new plain SVG.",
      "Reopen the SVG in Illustrator and revert to the AI file if paths shift."
    ],
    "install": "https://inkscape.org/release/",
    "license": "GNU GPL",
    "repo": "https://gitlab.com/inkscape/inkscape",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "acrobat": {
    "gain": "NAPS2 lets you turn existing scans into searchable PDFs on your computer without an Acrobat subscription.",
    "keep": "Keep Acrobat for editing existing PDF text and building interactive forms.",
    "start": [
      "Duplicate an image-only PDF and select its OCR language in NAPS2.",
      "Import the copy and save a searchable PDF under a new name.",
      "Find a known phrase and retain the original scan for another pass."
    ],
    "install": "https://www.naps2.com/download",
    "license": "GPL 2.0+",
    "repo": "https://github.com/cyanfish/naps2",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "powerpoint": {
    "gain": "Impress lets you edit slides offline and export PDF handouts for anyone to read.",
    "keep": "Keep PowerPoint for decks with precise slide masters or complex media effects.",
    "start": [
      "Copy a representative PPTX and export a reference PDF.",
      "Edit a title in Impress and save a new PPTX copy.",
      "Compare the slide layouts in PowerPoint and keep the original for delivery."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "maya": {
    "gain": "Blender lets you edit imported meshes, assign materials and render a scene in one desktop app.",
    "keep": "Keep Maya for rigged scenes that need the original bones and controls.",
    "start": [
      "Save the Maya scene and export a static prop as OBJ with its MTL file.",
      "Import the OBJ into Blender, check scale and colors, then save as BLEND.",
      "Keep the Maya scene for any rig or camera data the OBJ omitted."
    ],
    "install": "https://www.blender.org/download/",
    "license": "GNU GPL",
    "repo": "https://projects.blender.org/blender/blender",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "camtasia": {
    "gain": "OBS Studio lets you record a tutorial with separate microphone and desktop tracks for later editing.",
    "keep": "Keep Camtasia if you want to trim and annotate footage in the recorder.",
    "start": [
      "Keep your Camtasia project and set OBS to record MKV.",
      "Record ten seconds with a mixed track and two isolated tracks.",
      "Remux to MP4 for an editor and retain the MKV for audio fixes."
    ],
    "install": "https://obsproject.com/download",
    "license": "GPL 2.0+",
    "repo": "https://github.com/obsproject/obs-studio",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage."
  },
  "granola": {
    "gain": "Meetily can transcribe meetings and draft summaries on your own computer without a bot joining the call.",
    "keep": "Keep Granola if people still rely on your shared note links or folders.",
    "start": [
      "Choose Community and download local speech and summary models.",
      "Get consent before recording and try a short meeting with a known action item.",
      "Save a plain-text copy and keep your original Granola notes and links intact."
    ],
    "install": "https://meetily.ai/free",
    "license": "MIT",
    "repo": "https://github.com/Zackriya-Solutions/meetily",
    "hosting": "Local desktop",
    "cost": "Meetily Community Edition is free for personal use. Local processing needs compatible hardware and model downloads. No paid API required.",
    "platforms": "macOS 14.2+ (Apple silicon), Windows, Linux"
  },
  "wispr": {
    "gain": "Handy turns speech into text at your cursor even when your Mac is offline.",
    "keep": "Keep Wispr Flow if you need its phone keyboard or automatic app-specific writing styles.",
    "start": [
      "Install the Mac build and review microphone and Accessibility permissions.",
      "Download Whisper Small and dictate into a blank TXT file with cloud processing off.",
      "Compare with your usual dictation and keep your old shortcut available until satisfied."
    ],
    "install": "https://handy.computer/download",
    "license": "MIT",
    "repo": "https://github.com/cjpais/Handy",
    "hosting": "Local desktop",
    "cost": "Free dictation uses your computer and a local speech model such as Whisper Small (about 487 MB). No paid API is required.",
    "platforms": "macOS (Intel or Apple silicon), Windows, Linux"
  },
  "zapier": {
    "gain": "Rebuild schedules and filters visually on a computer you control.",
    "keep": "Keep a Zap active until its replacement works with the external services you use.",
    "start": [
      "Install Node-RED locally using Node.js or Docker. Keep the editor private.",
      "Rebuild one trigger and filter using sample data and a Debug output.",
      "Compare the results with Zapier before enabling any live actions."
    ],
    "install": "https://nodered.org/docs/getting-started/local",
    "license": "Apache 2.0",
    "repo": "https://github.com/node-red/node-red",
    "hosting": "Self-hosted",
    "cost": "No license fee, but you supply a running computer and any paid integrations.",
    "platforms": "Browser · Node.js or Docker"
  },
  "notion": {
    "gain": "Host a searchable team wiki with books, chapters and editable pages.",
    "keep": "Keep Notion for linked databases until you have separately tested a replacement for those workflows.",
    "start": [
      "Install BookStack on a fresh Ubuntu server using the official guide.",
      "Export a small handbook from Notion as Markdown & CSV and keep the original ZIP.",
      "Rebuild one chapter, then check its links and reader permissions with a test account."
    ],
    "install": "https://www.bookstackapp.com/docs/admin/installation/",
    "license": "MIT",
    "repo": "https://codeberg.org/bookstack/bookstack",
    "hosting": "Self-hosted",
    "cost": "No license fee, but you supply a PHP web server, database and backups.",
    "platforms": "Browser · PHP and MySQL or MariaDB"
  },
  "dropbox": {
    "gain": "Sync files between devices and share folders using storage you control.",
    "keep": "Keep Dropbox available while contacts still rely on its shared links or version history.",
    "start": [
      "Follow the Nextcloud All-in-One Docker guide and set up a separate backup location.",
      "Connect the desktop client and copy a small sample into a new folder outside Dropbox.",
      "Check sync, link permissions and a restore before moving more files."
    ],
    "install": "https://github.com/nextcloud/all-in-one",
    "license": "AGPL 3.0",
    "repo": "https://github.com/nextcloud/server",
    "hosting": "Self-hosted",
    "cost": "No license fee, but you supply the server, storage and backups.",
    "platforms": "Browser · Windows, macOS, Linux, iOS, Android"
  },
  "plausible": {
    "gain": "Track page views and keep site statistics on your own server.",
    "keep": "Keep Cloud if you depend on managed updates, marketing funnels or revenue goals.",
    "start": [
      "Follow the official Docker Compose guide and configure a domain for your instance.",
      "Add a test site and verify that one visit reaches the CE dashboard.",
      "Compare historical imports and set up backups before changing the live tracking snippet."
    ],
    "install": "https://github.com/plausible/community-edition",
    "license": "AGPL 3.0+",
    "repo": "https://github.com/plausible/analytics",
    "hosting": "Self-hosted",
    "cost": "No license fee, but you supply a server with a recommended 2 GB of RAM or more.",
    "platforms": "Browser · Docker Compose"
  }
};

for(const r of routes.filter(x=>x.scope==='trial')){
 const local=r.hosting==='Local desktop';
 guides[r.id]={
  gain:'Try '+r.example+' in '+r.to+'. '+(local?'Run the core workflow on your computer and keep control of your working files.':'Host the workspace on your infrastructure and choose how you handle access, updates and backups.'),
  start:['Use the project link to check the open edition, license and requirements.','Set up a separate trial with sample data. Keep your original account and a backup.','Run the check below, compare the output and test how to move back.'],
  keep:r.limit,install:r.url,license:'Check edition terms',repo:r.repo,hosting:r.hosting,
  cost:local?'Allow for hardware, optional sync and add-ons. Some models and plug-ins have separate terms.':'Plan for hosting, maintenance, email delivery and backups. Check which features require a paid edition.'
 };
}
