const routes = [
  {
    "id": "granola",
    "from": "Granola",
    "to": "Meetily",
    "category": "Meetings",
    "url": "https://meetily.ai/free",
    "tasks": [
      {
        "name": "Transcribe a meeting locally",
        "status": "ready",
        "note": "Meetily can capture your microphone and system audio with a local Whisper model. Get everyone’s consent before recording.",
        "steps": [
          "Download Whisper and select local transcription.",
          "In a solo test, play a voice clip you made and speak a different sentence.",
          "Stop recording and check that the transcript contains both sentences."
        ],
        "source": "https://github.com/Zackriya-Solutions/meetily"
      },
      {
        "name": "Summarize decisions offline",
        "status": "check",
        "note": "Choose a local summary model to keep transcripts on your computer. Check names, decisions and deadlines against the recording.",
        "steps": [
          "Download a local summary model and select it instead of a cloud provider.",
          "Go offline and record yourself saying “Sam will send the budget on Friday.”",
          "Generate a summary and check for Sam, the budget and Friday."
        ],
        "source": "https://meetily.ai/downloads/"
      },
      {
        "name": "Identify speakers automatically",
        "status": "check",
        "note": "The download page reserves speaker labels for Pro, while the source repository mentions diarization. Verify the exact Community build before relying on this feature.",
        "steps": [
          "Open the Community edition and check the transcription settings.",
          "Review a test clip recorded with both speakers’ consent.",
          "Look for labeled turns and record your build number and edition."
        ],
        "source": "https://meetily.ai/downloads/"
      }
    ]
  },
  {
    "id": "wispr",
    "from": "Wispr Flow",
    "to": "Handy",
    "category": "Voice",
    "url": "https://handy.computer/",
    "tasks": [
      {
        "name": "Dictate into a text field",
        "status": "ready",
        "note": "Handy can transcribe offline after a speech model download. It needs microphone and Accessibility access to type into other Mac apps.",
        "steps": [
          "Download Whisper Small and leave cloud processing off.",
          "Go offline, open a blank TextEdit file and press Option + Space.",
          "Speak a sentence and stop with the shortcut. Check the text at the cursor."
        ],
        "source": "https://handy.computer/docs"
      },
      {
        "name": "Recognize custom names",
        "status": "check",
        "note": "Custom Words can correct similar sounds to your preferred spelling. Check that nearby ordinary words still come through correctly.",
        "steps": [
          "Dictate a sentence with a frequently misspelled name.",
          "Add the correct spelling to Custom Words in Advanced settings.",
          "Repeat the sentence and compare the name and neighboring words."
        ],
        "source": "https://handy.computer/docs/advanced"
      },
      {
        "name": "Turn off dictation history",
        "status": "ready",
        "note": "Handy keeps recent text and recordings locally by default. A history limit of zero disables future history entries.",
        "steps": [
          "Set the history limit to zero and leave cloud post-processing off.",
          "Dictate a harmless test phrase into a local document.",
          "Check that the phrase appears in the document but adds no history entry."
        ],
        "source": "https://handy.computer/privacy"
      }
    ]
  },
  {
    "id": "excel",
    "from": "Excel",
    "to": "LibreOffice Calc",
    "category": "Office",
    "url": "https://www.libreoffice.org/discover/calc/",
    "tasks": [
      {
        "name": "Edit an Excel workbook",
        "status": "ready",
        "note": "Calc can open and save XLSX files. Start with a simple total to check that formulas stay editable.",
        "steps": [
          "Open an XLSX with 10 in A1, 5 in A2 and =A1+A2 in A3.",
          "Change A2 to 7 and save a new XLSX copy.",
          "Reopen the copy. A3 should still contain a formula and show 17."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_user.html"
      },
      {
        "name": "Run a VBA macro",
        "status": "check",
        "note": "Calc supports some Excel VBA objects and methods. Complex automation can require changes.",
        "steps": [
          "Use a test workbook you wrote that sets A1 to 42.",
          "Run your own macro in Excel and Calc on separate blank copies.",
          "Check for 42 in each copy and note any unsupported calls."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/sbasic/shared/vbasupport.html"
      },
      {
        "name": "Sum cells containing TRUE",
        "status": "gap",
        "note": "LibreOffice documents different totals when SUM references cells containing logical values. Direct addition can hide this difference.",
        "steps": [
          "Enter TRUE in A1 and A2 of each app.",
          "Check that =A1+A2 returns 2 in both.",
          "Compare =SUM(A1,A2) in Excel with =SUM(A1;A2) in Calc. Expect 0 and 2 respectively."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_import_export_limitations.html"
      }
    ]
  },
  {
    "id": "evernote",
    "from": "Evernote",
    "to": "Joplin",
    "category": "Notes",
    "url": "https://joplinapp.org",
    "vendor": "https://evernote.com/compare-plans",
    "repo": "https://github.com/laurent22/joplin",
    "hosting": "Local desktop",
    "example": "an ENEX notebook with a tagged web clipping",
    "limit": "Keep Evernote if annotated scans, internal links or shared notebooks fail your trial.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Recreate a searchable notebook",
        "status": "check",
        "note": "Try an ENEX notebook with a tagged web clipping. Keep Evernote if annotated scans, internal links or shared notebooks fail your trial.",
        "steps": [
          "Make a test notebook with a link, an image and a tag.",
          "Export a small Evernote notebook as ENEX. Import the file in Joplin Desktop.",
          "Go offline. Reopen the note, find it by search and check attachments."
        ],
        "source": "https://joplinapp.org/help/apps/import_export/"
      }
    ]
  },
  {
    "id": "word",
    "from": "Word",
    "to": "LibreOffice Writer",
    "category": "Office",
    "url": "https://www.libreoffice.org/discover/writer/",
    "tasks": [
      {
        "name": "Edit a Word document",
        "status": "ready",
        "note": "Writer can open DOCX and save a new copy in the same format.",
        "steps": [
          "Open a DOCX with a heading and two paragraphs.",
          "Edit a sentence and save a copy as DOCX.",
          "Reopen the copy in Word and check the heading and edited sentence."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_user.html"
      },
      {
        "name": "Keep tracked changes",
        "status": "check",
        "note": "Revision marks may change during conversion. Reviewers should still be able to accept or reject individual edits.",
        "steps": [
          "Track one deletion and one insertion in a Word document.",
          "Save a DOCX copy from Writer without accepting changes.",
          "Reopen it in Word and check that each edit can be reviewed separately."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_import_export_limitations.html"
      },
      {
        "name": "Preserve table pagination",
        "status": "check",
        "note": "Tables and multi-column layouts can shift between apps. Use matching fonts to isolate layout changes.",
        "steps": [
          "Pick a DOCX with a table crossing a page break.",
          "Open it in Writer with matching fonts and export a DOCX copy.",
          "Compare the first row on page two and total page count in Word."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_import_export_limitations.html"
      }
    ]
  },
  {
    "id": "powerpoint",
    "from": "PowerPoint",
    "to": "LibreOffice Impress",
    "category": "Office",
    "url": "https://www.libreoffice.org/discover/impress/",
    "tasks": [
      {
        "name": "Export slides to PDF",
        "status": "ready",
        "note": "Impress can export the whole deck or selected pages as a PDF for static viewing.",
        "steps": [
          "Open a three-slide presentation in Impress.",
          "Export as PDF with all slides selected and notes disabled.",
          "Check for three pages in the original order."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/01/ref_pdf_export_general.html"
      },
      {
        "name": "Keep slide master graphics",
        "status": "check",
        "note": "Background graphics on slide masters can shift during conversion. Check the logo on more than one layout.",
        "steps": [
          "Open a PPTX with a shared logo on title and content slides.",
          "Edit one title in Impress and save a PPTX copy.",
          "Open the copy in PowerPoint and compare the logo on both layouts."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_import_export_limitations.html"
      },
      {
        "name": "Keep grouped shapes editable",
        "status": "check",
        "note": "Grouped objects may behave differently after a PPTX round trip.",
        "steps": [
          "Group two shapes and a label in PowerPoint.",
          "Move the group in Impress and save a PPTX copy.",
          "Reopen in PowerPoint. Check that all three move as one group."
        ],
        "source": "https://help.libreoffice.org/latest/en-US/text/shared/guide/ms_import_export_limitations.html"
      }
    ]
  },
  {
    "id": "postman",
    "from": "Postman",
    "to": "Bruno",
    "category": "Developer tools",
    "url": "https://docs.usebruno.com/",
    "vendor": "https://www.postman.com/",
    "repo": "https://github.com/usebruno/bruno",
    "hosting": "Local desktop",
    "example": "a collection for fetching two sample customer records",
    "limit": "Keep Postman if you rely on hosted monitors, team workspaces or scripts that fail in Bruno.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Repeat a request with two input values",
        "status": "check",
        "note": "Try a collection for fetching two sample customer records. Keep Postman if you rely on hosted monitors, team workspaces or scripts that fail in Bruno.",
        "steps": [
          "Point a new collection at a local test service.",
          "Add a GET request with a variable for a sample record ID.",
          "Run it with two known IDs and compare status codes and JSON fields."
        ],
        "source": "https://docs.usebruno.com/get-started/import-export-data/postman-migration"
      }
    ]
  },
  {
    "id": "illustrator",
    "from": "Illustrator",
    "to": "Inkscape",
    "category": "Design",
    "url": "https://inkscape.org/",
    "tasks": [
      {
        "name": "Edit a vector logo",
        "status": "ready",
        "note": "SVG is a practical way to exchange simple paths and fills. Embedded Illustrator editing data can hide later SVG edits.",
        "steps": [
          "Save a logo as SVG in Illustrator with Illustrator editing data disabled.",
          "In Inkscape, move one path and change its fill.",
          "Save as plain SVG and reopen in Illustrator. Both edits should appear."
        ],
        "source": "https://wiki.inkscape.org/wiki/Inkscape_for_Adobe_Illustrator_users"
      },
      {
        "name": "Keep text editable",
        "status": "check",
        "note": "Flowed text can cause problems in Illustrator. Convert it to regular text while keeping a copy of the original design.",
        "steps": [
          "Create a text frame with wrapped lines in Inkscape.",
          "Choose Text → Convert to Text and save an SVG copy.",
          "Open the SVG in Illustrator and compare line breaks and text editability."
        ],
        "source": "https://wiki.inkscape.org/wiki/Inkscape_for_Adobe_Illustrator_users"
      },
      {
        "name": "Export a transparent PNG",
        "status": "ready",
        "note": "Inkscape can export a selection at a specified pixel width. Transparent areas remain clear when the background has zero opacity.",
        "steps": [
          "Draw one circle on a transparent page.",
          "Export the selection as PNG at 512 pixels wide.",
          "Open the PNG on a dark background and check the width and clear corners."
        ],
        "source": "https://inkscape-manuals.readthedocs.io/en/latest/export-png.html"
      }
    ]
  },
  {
    "id": "adobe-audition",
    "from": "Adobe Audition",
    "to": "Audacity",
    "category": "Audio",
    "url": "https://www.audacityteam.org/",
    "vendor": "https://www.adobe.com/products/audition.html",
    "repo": "https://github.com/audacity/audacity",
    "hosting": "Local desktop",
    "example": "a podcast with air-conditioning noise",
    "limit": "Keep Audition for Premiere integration, required plug-ins or sessions you cannot rebuild.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Clean up a spoken recording",
        "status": "check",
        "note": "Try a podcast with air-conditioning noise. Keep Audition for Premiere integration, required plug-ins or sessions you cannot rebuild.",
        "steps": [
          "Open a WAV copy and select a section of steady room noise.",
          "Capture its noise profile and preview gentle noise reduction on speech.",
          "Export a new WAV and listen for damaged consonants."
        ],
        "source": "https://manual.audacityteam.org/man/noise_reduction.html"
      }
    ]
  },
  {
    "id": "bandicam",
    "from": "Bandicam",
    "to": "OBS Studio",
    "category": "Recording",
    "url": "https://obsproject.com/",
    "vendor": "https://www.bandicam.com/buy/",
    "repo": "https://github.com/obsproject/obs-studio",
    "hosting": "Local desktop",
    "example": "a fast-moving game capture with spoken commentary",
    "limit": "Keep Bandicam if your particular game capture, overlays or hardware encoder fails the test.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Capture a narrated screen demo",
        "status": "check",
        "note": "Try a fast-moving game capture with spoken commentary. Keep Bandicam if your particular game capture, overlays or hardware encoder fails the test.",
        "steps": [
          "Add a window source and check the microphone meter.",
          "Record a short demonstration with visible cursor movement.",
          "Play it back and check text readability and audio timing."
        ],
        "source": "https://obsproject.com/kb/quick-start-guide"
      }
    ]
  },
  {
    "id": "lucidchart",
    "from": "Lucidchart",
    "to": "draw.io Desktop",
    "category": "Diagrams",
    "url": "https://www.drawio.com",
    "vendor": "https://www.lucidchart.com/pages/pricing",
    "repo": "https://github.com/jgraph/drawio-desktop",
    "hosting": "Local desktop",
    "example": "a flowchart with a decision branch",
    "limit": "Keep Lucidchart for real-time collaboration, linked data or private templates you cannot reproduce.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Redraw an editable diagram",
        "status": "check",
        "note": "Try a flowchart with a decision branch. Keep Lucidchart for real-time collaboration, linked data or private templates you cannot reproduce.",
        "steps": [
          "Start with a small reference drawing and five boxes.",
          "Rebuild the connectors, add one label per branch and move a node.",
          "Reopen the saved diagram and compare a PDF export to your reference."
        ],
        "source": "https://www.drawio.com/docs/manual/export/export-to-pdf/"
      }
    ]
  },
  {
    "id": "abbyy-finereader-pdf",
    "from": "ABBYY FineReader PDF",
    "to": "NAPS2",
    "category": "Documents",
    "url": "https://www.naps2.com/",
    "vendor": "https://pdf.abbyy.com/pricing/",
    "repo": "https://github.com/cyanfish/naps2",
    "hosting": "Local desktop",
    "example": "a two-column printed article with footnotes",
    "limit": "Keep FineReader for editable layout reconstruction, complex tables or exact document comparisons.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Make a scanned PDF searchable",
        "status": "check",
        "note": "Try a two-column printed article with footnotes. Keep FineReader for editable layout reconstruction, complex tables or exact document comparisons.",
        "steps": [
          "Import an image-only test PDF into NAPS2.",
          "Download the correct OCR language and save a searchable copy.",
          "Find a known phrase and compare copied text with the scan."
        ],
        "source": "https://www.naps2.com/doc/ocr"
      }
    ]
  },
  {
    "id": "adobe-lightroom",
    "from": "Adobe Lightroom",
    "to": "darktable",
    "category": "Photography",
    "url": "https://www.darktable.org/",
    "vendor": "https://www.adobe.com/products/photoshop-lightroom.html",
    "repo": "https://github.com/darktable-org/darktable",
    "hosting": "Local desktop",
    "example": "a batch of portraits under mixed lighting",
    "limit": "Keep Lightroom if cloud sync, mobile editing, presets or an existing edit history are essential.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Develop a RAW photo",
        "status": "check",
        "note": "Try a batch of portraits under mixed lighting. Keep Lightroom if cloud sync, mobile editing, presets or an existing edit history are essential.",
        "steps": [
          "Use a copy of a RAW file from your camera.",
          "Adjust exposure and white balance. Export a full-size JPEG.",
          "Compare fine detail and skin tones with your reference edit."
        ],
        "source": "https://www.darktable.org/resources/camera-support/"
      }
    ]
  },
  {
    "id": "clip-studio-paint",
    "from": "Clip Studio Paint",
    "to": "Krita",
    "category": "Design",
    "url": "https://krita.org/en/",
    "vendor": "https://www.clipstudio.net/en/purchase/",
    "repo": "https://github.com/KDE/krita",
    "hosting": "Local desktop",
    "example": "a comic panel with tapered ink strokes",
    "limit": "Keep Clip Studio for specialized comic tools, brushes or editable CLIP files your team needs.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Paint with a pressure-sensitive brush",
        "status": "check",
        "note": "Try a comic panel with tapered ink strokes. Keep Clip Studio for specialized comic tools, brushes or editable CLIP files your team needs.",
        "steps": [
          "Start a new canvas at your usual dimensions.",
          "Paint a light-to-heavy stroke and blend two colors on a second layer.",
          "Save as KRA and compare the exported PNG with your reference."
        ],
        "source": "https://docs.krita.org/en/user_manual/drawing_tablets.html"
      }
    ]
  },
  {
    "id": "adobe-premiere-pro",
    "from": "Adobe Premiere Pro",
    "to": "Kdenlive",
    "category": "Video",
    "url": "https://kdenlive.org/",
    "vendor": "https://www.adobe.com/products/premiere.html",
    "repo": "https://github.com/KDE/kdenlive",
    "hosting": "Local desktop",
    "example": "an interview edit with two camera angles",
    "limit": "Keep Premiere for native project handoff, linked compositions or third-party effects you cannot recreate.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Cut and export a short sequence",
        "status": "check",
        "note": "Try an interview edit with two camera angles. Keep Premiere for native project handoff, linked compositions or third-party effects you cannot recreate.",
        "steps": [
          "Import copies of three source clips and a separate audio track.",
          "Trim a cut, add a title and adjust the audio fade.",
          "Render an MP4 and compare timing and sound on another device."
        ],
        "source": "https://docs.kdenlive.org/en/getting_started/quickstart.html"
      }
    ]
  },
  {
    "id": "photoshop",
    "from": "Photoshop",
    "to": "GIMP",
    "category": "Photography",
    "url": "https://www.gimp.org/",
    "tasks": [
      {
        "name": "Export a Photoshop file",
        "status": "ready",
        "note": "GIMP can export a PSD copy. Keep the original XCF for future edits.",
        "steps": [
          "Create an image with two named paint layers.",
          "Save the XCF, then export a copy with a .psd extension.",
          "Reopen the PSD and toggle each layer separately."
        ],
        "source": "https://docs.gimp.org/3.2/en/file-psd-export.html"
      },
      {
        "name": "Preserve layer blending",
        "status": "check",
        "note": "Some blend modes differ between GIMP and Photoshop. Pay particular attention to clipped layers.",
        "steps": [
          "Overlap two painted layers and change the top layer's blend mode.",
          "Export a PSD and a flat PNG reference from GIMP.",
          "Open both in Photoshop and compare colors along the overlap."
        ],
        "source": "https://docs.gimp.org/3.2/en/file-psd-export.html"
      },
      {
        "name": "Export a CMYK print file",
        "status": "ready",
        "note": "GIMP enables CMYK export to PSD when you assign a CMYK soft-proofing profile.",
        "steps": [
          "Set the image's soft-proofing profile to the printer's CMYK profile.",
          "Export as PSD and select the CMYK option.",
          "Check the output color mode and profile in the receiving app."
        ],
        "source": "https://docs.gimp.org/3.2/en/file-psd-export.html"
      }
    ]
  },
  {
    "id": "datagrip",
    "from": "DataGrip",
    "to": "DBeaver Community",
    "category": "Developer tools",
    "url": "https://dbeaver.io/",
    "vendor": "https://www.jetbrains.com/datagrip/buy/",
    "repo": "https://github.com/dbeaver/dbeaver",
    "hosting": "Local desktop",
    "example": "a PostgreSQL query joining customers to their orders",
    "limit": "Keep DataGrip for advanced refactoring, proprietary drivers or IDE integrations you depend on.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Export a filtered query to CSV",
        "status": "check",
        "note": "Try a PostgreSQL query joining customers to their orders. Keep DataGrip for advanced refactoring, proprietary drivers or IDE integrations you depend on.",
        "steps": [
          "Connect to a disposable database with sample records.",
          "Run a query that selects and sorts a known subset.",
          "Export its results as CSV and compare column names, row counts and order."
        ],
        "source": "https://dbeaver.com/docs/dbeaver/Data-export/"
      }
    ]
  },
  {
    "id": "ynab",
    "from": "YNAB",
    "to": "Actual Budget",
    "category": "Budgeting",
    "url": "https://actualbudget.org",
    "vendor": "https://www.ynab.com/pricing",
    "repo": "https://github.com/actualbudget/actual",
    "hosting": "Local desktop",
    "example": "a grocery envelope with a refund",
    "limit": "Keep YNAB if automatic bank imports, mobile sync or family sharing are essential.",
    "scope": "trial",
    "tasks": [
      {
        "name": "Reconcile a fictional month",
        "status": "check",
        "note": "Try a grocery envelope with a refund. Keep YNAB if automatic bank imports, mobile sync or family sharing are essential.",
        "steps": [
          "Create a test budget with a made-up opening balance.",
          "Enter two expenses, a transfer and a refund using fictional amounts.",
          "Check each category balance and the final total by hand."
        ],
        "source": "https://actualbudget.org/docs/getting-started/envelope-budgeting/"
      }
    ]
  }
];
