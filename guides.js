const guides = {
  "granola": {
    "gain": "Record a meeting locally and turn it into notes with a decision and a deadline.",
    "keep": "Keep Granola for shared note links, calendar workflows or teams that rely on a central archive.",
    "start": [
      "Choose the free Community edition. On Mac it needs Apple silicon and macOS 14.2 or newer. Allow space for speech and summary models.",
      "Download a local speech model, choose your microphone and confirm system audio access.",
      "Record yourself reading a fictional action item. Check the transcript before trying a real meeting."
    ],
    "install": "https://meetily.ai/downloads",
    "license": "MIT",
    "repo": "https://github.com/Zackriya-Solutions/meetily",
    "hosting": "Local desktop",
    "cost": "Meetily Community Edition is free for personal use. Local processing needs compatible hardware and model downloads. No paid API required.",
    "platforms": "macOS 14.2+ (Apple silicon), Windows, Linux",
    "packages": {
      "brew": "meetily"
    }
  },
  "wispr": {
    "gain": "Dictate into desktop apps with a local model and your own keyboard shortcut.",
    "keep": "Keep Wispr Flow for phone dictation, shared dictionaries or app-specific writing styles.",
    "start": [
      "Choose the build for your processor. You’ll need a microphone and space for a speech model.",
      "Download a local model and set a shortcut. Review microphone and text insertion permissions.",
      "Speak a line into a blank note and confirm the words land at the cursor."
    ],
    "install": "https://handy.computer/download",
    "license": "MIT",
    "repo": "https://github.com/cjpais/Handy",
    "hosting": "Local desktop",
    "cost": "Free local dictation requires a speech model download. Model sizes vary. No paid API is required.",
    "platforms": "macOS (Intel or Apple silicon), Windows, Linux",
    "packages": {
      "brew": "handy"
    }
  },
  "excel": {
    "gain": "Edit everyday spreadsheets and check formulas against your original workbook.",
    "keep": "Keep Excel for untested VBA, complex data models, linked workbooks or live coauthoring.",
    "start": [
      "Install the free LibreOffice suite once. Calc, Writer and Impress share the same download.",
      "Open Calc. Save a blank workbook in its native ODS format, then export a copy as XLSX.",
      "Reopen the copy and compare the total of two numeric cells. Leave macros disabled."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage.",
    "packages": {
      "brew": "libreoffice",
      "win": "TheDocumentFoundation.LibreOffice",
      "flat": "org.libreoffice.LibreOffice"
    }
  },
  "evernote": {
    "gain": "Move a notebook into Joplin and search your notes and attachments offline.",
    "start": [
      "Install Joplin Desktop. An optional hosted sync subscription is separate from local notes.",
      "Create a local profile. Export one small notebook from Evernote as ENEX and keep a backup.",
      "Import that ENEX file and find a tagged note by a word in its body."
    ],
    "keep": "Keep Evernote if annotated scans, internal links or shared notebooks fail your trial.",
    "install": "https://joplinapp.org/help/install/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/laurent22/joplin",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "joplin",
      "win": "Joplin.Joplin"
    }
  },
  "word": {
    "gain": "Write and revise DOCX files locally, then check comments and page breaks.",
    "keep": "Keep Word when reviewers require exact tracked changes, pagination or Microsoft 365 collaboration.",
    "start": [
      "Install LibreOffice once. Writer is included with Calc and Impress.",
      "Launch Writer. Create a one-page document with a comment and save it first as ODT.",
      "Save a DOCX copy and reopen it. Check that the comment and line breaks survived."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage.",
    "packages": {
      "brew": "libreoffice",
      "win": "TheDocumentFoundation.LibreOffice",
      "flat": "org.libreoffice.LibreOffice"
    }
  },
  "powerpoint": {
    "gain": "Create a simple deck, edit grouped objects and share a PDF.",
    "keep": "Keep PowerPoint if your deck depends on complex masters, animations or embedded media.",
    "start": [
      "Install the LibreOffice suite once. Impress shares its download with Writer and Calc.",
      "Open Impress, skip the templates and make two slides using fonts installed locally.",
      "Export a PDF and check the second slide for cut-off labels."
    ],
    "install": "https://www.libreoffice.org/download/",
    "license": "MPL 2.0",
    "repo": "https://github.com/LibreOffice/core",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage.",
    "packages": {
      "brew": "libreoffice",
      "win": "TheDocumentFoundation.LibreOffice",
      "flat": "org.libreoffice.LibreOffice"
    }
  },
  "postman": {
    "gain": "Run local API collections in Bruno and keep request files in version control.",
    "start": [
      "Choose Bruno’s free desktop build. Use a sandbox endpoint and fictional values.",
      "Create a local collection in an empty folder. Import a sanitized collection or build one GET request.",
      "Send the request to a test endpoint and compare its status and response fields."
    ],
    "keep": "Keep Postman if you rely on hosted monitors, team workspaces or scripts that fail in Bruno.",
    "install": "https://www.usebruno.com/downloads",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/usebruno/bruno",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "bruno",
      "win": "Bruno.Bruno",
      "flat": "com.usebruno.Bruno"
    }
  },
  "illustrator": {
    "gain": "Edit vector logos as SVG and export transparent PNGs.",
    "keep": "Keep Illustrator for editable AI delivery, specialized effects or print workflows that require exact output.",
    "start": [
      "Download the stable Inkscape desktop release for your operating system.",
      "Make a new SVG. Draw a path and label it with a font available on both systems.",
      "Reopen the SVG and export a PNG. Check the edges over a dark background."
    ],
    "install": "https://inkscape.org/release/",
    "license": "GNU GPL",
    "repo": "https://gitlab.com/inkscape/inkscape",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage.",
    "packages": {
      "brew": "inkscape",
      "win": "Inkscape.Inkscape",
      "flat": "org.inkscape.Inkscape"
    }
  },
  "adobe-audition": {
    "gain": "Clean up steady background noise and trim spoken audio in Audacity.",
    "start": [
      "Choose the free Audacity desktop editor. Use a duplicate WAV recording.",
      "Import your copy and save an Audacity project in a separate folder.",
      "Trim one second from the end, export a fresh WAV and play it outside the editor."
    ],
    "keep": "Keep Audition for Premiere integration, required plug-ins or sessions you cannot rebuild.",
    "install": "https://www.audacityteam.org/download/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/audacity/audacity",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "audacity",
      "win": "Audacity.Audacity"
    }
  },
  "bandicam": {
    "gain": "Capture a screen tutorial with your microphone and save the recording locally.",
    "start": [
      "Choose OBS Studio and allow capture of only the window and audio you intend to record.",
      "Run the setup wizard for recording. Add a window capture source and check your microphone meter.",
      "Record ten seconds in a blank window and play the local file back."
    ],
    "keep": "Keep Bandicam if your particular game capture, overlays or hardware encoder fails the test.",
    "install": "https://obsproject.com/download",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/obsproject/obs-studio",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "obs",
      "win": "OBSProject.OBSStudio",
      "flat": "com.obsproject.Studio"
    }
  },
  "lucidchart": {
    "gain": "Build flowcharts with labeled connectors and save editable diagrams locally.",
    "start": [
      "Get draw.io Desktop from the project’s release page. Choose a stable installer for your system.",
      "Create a blank local diagram and connect two shapes with an arrow.",
      "Save as .drawio, reopen the file and move a shape to test its connector."
    ],
    "keep": "Keep Lucidchart for real-time collaboration, linked data or private templates you cannot reproduce.",
    "install": "https://github.com/jgraph/drawio-desktop/releases",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/jgraph/drawio-desktop",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "drawio",
      "win": "JGraph.Draw"
    }
  },
  "abbyy-finereader-pdf": {
    "gain": "Turn scans into searchable PDFs using NAPS2 and local OCR.",
    "start": [
      "Install NAPS2 and use an image-only PDF with fictional text. A scanner is optional.",
      "Open OCR settings and download the language used in your sample.",
      "Enable OCR for PDF output, save a new copy and search it for a printed word."
    ],
    "keep": "Keep FineReader for editable layout reconstruction, complex tables or exact document comparisons.",
    "install": "https://www.naps2.com/download",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/cyanfish/naps2",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "naps2",
      "win": "Cyanfish.NAPS2",
      "flat": "com.naps2.Naps2"
    }
  },
  "adobe-lightroom": {
    "gain": "Develop RAW photos and export JPEGs from a local collection.",
    "start": [
      "Check that darktable supports your camera. Use copies in a separate folder.",
      "Import two sample images into lighttable. Open one in darkroom and adjust exposure.",
      "Export a new JPEG and check skin tones and highlights beside your original."
    ],
    "keep": "Keep Lightroom if cloud sync, mobile editing, presets or an existing edit history are essential.",
    "install": "https://www.darktable.org/install/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/darktable-org/darktable",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "win": "darktable.darktable"
    }
  },
  "clip-studio-paint": {
    "gain": "Draw pressure-sensitive strokes on layers and export finished artwork.",
    "start": [
      "Install Krita’s free desktop build. Confirm your drawing tablet works in the operating system.",
      "Open a blank canvas. Choose a pressure-sensitive brush and draw on a new layer.",
      "Save the layered KRA file, reopen it and export a PNG for comparison."
    ],
    "keep": "Keep Clip Studio for specialized comic tools, brushes or editable CLIP files your team needs.",
    "install": "https://krita.org/en/download/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/KDE/krita",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "krita",
      "win": "KDE.Krita",
      "flat": "org.kde.krita"
    }
  },
  "adobe-premiere-pro": {
    "gain": "Cut footage, add titles and render short videos using your original clips.",
    "start": [
      "Download the stable Kdenlive editor. Leave your Premiere project and media untouched.",
      "Start a new project, match your clip’s frame rate and drag a copy onto the timeline.",
      "Trim a short clip and render an MP4. Play the exported file outside Kdenlive."
    ],
    "keep": "Keep Premiere for native project handoff, linked compositions or third-party effects you cannot recreate.",
    "install": "https://kdenlive.org/download/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/KDE/kdenlive",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "kdenlive",
      "win": "KDE.Kdenlive",
      "flat": "org.kde.kdenlive"
    }
  },
  "photoshop": {
    "gain": "Retouch photos on layers and export web images with GIMP.",
    "keep": "Keep Photoshop for complex smart objects, precise PSD blending or production files a client must edit.",
    "start": [
      "Use the stable GIMP release. Duplicate the image and keep the original PSD untouched.",
      "Open the copy and save an XCF master. Add a separate layer for retouching.",
      "Export a PNG and check the result at full size before testing PSD exchange."
    ],
    "install": "https://www.gimp.org/downloads/",
    "license": "GPL 3.0+",
    "repo": "https://gitlab.gnome.org/GNOME/gimp",
    "hosting": "Local desktop",
    "cost": "No software subscription. Use your existing computer and local storage.",
    "packages": {
      "brew": "gimp",
      "win": "GIMP.GIMP",
      "flat": "org.gimp.GIMP"
    }
  },
  "datagrip": {
    "gain": "Query a development database and export filtered results in DBeaver Community.",
    "start": [
      "Choose Community Edition. Use a disposable database with no customer information.",
      "Connect to a test database, selecting its driver when prompted. Open the SQL editor.",
      "Run a read-only sample query and export two rows to CSV."
    ],
    "keep": "Keep DataGrip for advanced refactoring, proprietary drivers or IDE integrations you depend on.",
    "install": "https://dbeaver.io/download/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/dbeaver/dbeaver",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "dbeaver-community",
      "win": "DBeaver.DBeaver.Community"
    }
  },
  "ynab": {
    "gain": "Manage envelope budgets locally with manual transactions and category balances.",
    "start": [
      "Choose Actual Budget’s desktop download. A local trial needs no bank connection or server.",
      "Create an offline budget with a fictional account and assign a starting balance to groceries.",
      "Enter a small expense, then a refund. Compare the remaining amount with your calculation."
    ],
    "keep": "Keep YNAB if automatic bank imports, mobile sync or family sharing are essential.",
    "install": "https://actualbudget.org/download/",
    "license": "Open-source desktop edition",
    "repo": "https://github.com/actualbudget/actual",
    "hosting": "Local desktop",
    "cost": "Free for this local workflow. Optional services, sync or extensions may cost extra.",
    "packages": {
      "brew": "actual",
      "flat": "com.actualbudget.actual"
    }
  }
};
