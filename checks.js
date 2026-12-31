const routes = [
  {
    "id": "granola",
    "from": "Granola",
    "to": "Meetily",
    "category": "Voice",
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
    "id": "figma",
    "from": "Figma",
    "to": "Penpot",
    "category": "Design",
    "url": "https://penpot.app/",
    "tasks": [
      {
        "name": "Move a component library",
        "status": "ready",
        "note": "Penpot Exporter can transfer components and variants. Start with one component before moving the full library.",
        "steps": [
          "Make a button with two variants in Figma.",
          "Export it with Penpot Exporter and import the file in Penpot.",
          "Place an instance and switch between both variants."
        ],
        "source": "https://help.penpot.app/user-guide/first-steps/migration-guide/"
      },
      {
        "name": "Keep responsive layouts",
        "status": "check",
        "note": "Figma Auto Layout becomes Flex or Grid in Penpot. Padding and wrapping may need adjustment.",
        "steps": [
          "Export a row of cards with Auto Layout.",
          "Import it in Penpot and narrow the container.",
          "Compare spacing and line breaks at the same width in Figma."
        ],
        "source": "https://help.penpot.app/user-guide/first-steps/migration-guide/"
      },
      {
        "name": "Sync edits across both apps",
        "status": "gap",
        "note": "Penpot Exporter creates a one-time copy. Later edits in Figma do not automatically update that copy.",
        "steps": [
          "Export a Figma button and import it in Penpot.",
          "Rename the button in Figma only.",
          "Reload Penpot. The previous name should remain."
        ],
        "source": "https://help.penpot.app/user-guide/first-steps/migration-guide/"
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
    "id": "notion",
    "from": "Notion",
    "to": "BookStack",
    "category": "Self-hosted",
    "url": "https://www.bookstackapp.com/",
    "tasks": [
      {
        "name": "Organize a team handbook",
        "status": "ready",
        "note": "Books hold pages and optional chapters. The same book can appear on multiple shelves.",
        "steps": [
          "Create a Handbook book and an Onboarding chapter.",
          "Add a welcome page to the chapter and place the book on two shelves.",
          "Edit the page once and confirm the change appears through both shelves."
        ],
        "source": "https://www.bookstackapp.com/docs/user/content-overview/"
      },
      {
        "name": "Move a Markdown page",
        "status": "check",
        "note": "BookStack supports Markdown tables and task lists. Your role may need permission to switch editors.",
        "steps": [
          "Export a sample Notion page with a checklist and heading as Markdown & CSV.",
          "Unzip it and paste the Markdown text into a new BookStack page using the Markdown editor.",
          "Save and reopen the page. Compare the heading, checkboxes and any links with the original."
        ],
        "source": "https://www.bookstackapp.com/docs/user/markdown-editor/"
      },
      {
        "name": "Import a Notion workspace ZIP",
        "status": "gap",
        "note": "The built-in importer expects a BookStack Portable ZIP. A standard Notion export needs conversion or manual copying.",
        "steps": [
          "Export a small Notion test page and its subpage as Markdown & CSV.",
          "Open Books → Import on your test server with import permission.",
          "Check whether the ZIP produces a preview of both pages. Expect a format mismatch and stop before import."
        ],
        "source": "https://www.bookstackapp.com/docs/user/export-import/"
      }
    ]
  },
  {
    "id": "zapier",
    "from": "Zapier",
    "to": "Node-RED",
    "category": "Self-hosted",
    "url": "https://nodered.org/",
    "tasks": [
      {
        "name": "Run a scheduled task",
        "status": "ready",
        "note": "An Inject node can start a flow at a chosen time on selected weekdays. The host must be running.",
        "steps": [
          "Connect an Inject node to a Debug node in the editor.",
          "Set Inject to run today a few minutes from now and deploy the flow.",
          "Check the Debug sidebar for one message at the scheduled time."
        ],
        "source": "https://nodered.org/cookbook/timing/trigger-at-time"
      },
      {
        "name": "Route requests by priority",
        "status": "ready",
        "note": "A Switch node can send messages down different paths using rules you choose.",
        "steps": [
          "Create two Inject nodes with text payloads “urgent” and “normal”.",
          "Connect both to a Switch that checks whether msg.payload equals “urgent”. Add an otherwise rule.",
          "Wire each output to a different Debug node, deploy and trigger both inputs. Check each reached its own path."
        ],
        "source": "https://nodered.org/docs/user-guide/nodes"
      },
      {
        "name": "Remember a value after restart",
        "status": "check",
        "note": "Default flow memory resets on restart. File storage is optional and normally writes cached changes every 30 seconds.",
        "steps": [
          "On a test instance, use a Change node to set flow.lastOrder to 42 and trigger it once.",
          "Wait a minute, then restart the test instance without running that node again.",
          "Use a separate Inject and Debug pair to read flow.lastOrder. Expect 42 only with persistent storage configured."
        ],
        "source": "https://nodered.org/docs/user-guide/context"
      }
    ]
  },
  {
    "id": "photoshop",
    "from": "Photoshop",
    "to": "GIMP",
    "category": "Design",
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
    "id": "dropbox",
    "from": "Dropbox",
    "to": "Nextcloud Files",
    "category": "Self-hosted",
    "url": "https://nextcloud.com/files/",
    "tasks": [
      {
        "name": "Sync a desktop folder",
        "status": "ready",
        "note": "The Nextcloud desktop client syncs a chosen folder with your own server.",
        "steps": [
          "Connect the desktop client to your server and choose an empty test folder outside Dropbox.",
          "Add a sample text file and wait for it to appear in the web interface.",
          "Change one line locally, wait for sync and check the downloaded copy."
        ],
        "source": "https://docs.nextcloud.com/server/latest/user_manual/en/files/desktop_mobile_sync.html"
      },
      {
        "name": "Share a folder with a password",
        "status": "ready",
        "note": "Public folder links can be read-only, password protected and set to expire if sharing is enabled.",
        "steps": [
          "Create a folder with a dummy file and make a read-only link with a password and expiry date.",
          "Open it in a private browser window and confirm it requests the password before displaying the file.",
          "Unshare the folder and confirm a fresh visit to the link fails."
        ],
        "source": "https://docs.nextcloud.com/server/latest/user_manual/en/files/sharing.html"
      },
      {
        "name": "Recover a previous version",
        "status": "check",
        "note": "Nextcloud keeps earlier copies on the server. It automatically thins history over time and can remove old versions as space runs low.",
        "steps": [
          "Upload a test document and wait until the first copy is synced.",
          "Replace it with an edited copy, then open Details → Versions in the web interface.",
          "Download the earlier version and compare it with the original text."
        ],
        "source": "https://docs.nextcloud.com/server/latest/user_manual/en/files/version_control.html"
      }
    ]
  },
  {
    "id": "fusion",
    "from": "Fusion",
    "to": "FreeCAD",
    "category": "Engineering",
    "url": "https://www.freecad.org/",
    "tasks": [
      {
        "name": "Transfer a solid with STEP",
        "status": "ready",
        "note": "FreeCAD recommends STEP for moving solid models from Fusion. Check units and key dimensions before further edits.",
        "steps": [
          "Create a 40 × 20 × 5 mm plate with a 6 mm hole in Fusion.",
          "Export a STEP file and open it in FreeCAD.",
          "Measure the plate and hole. All four dimensions should match."
        ],
        "source": "https://github.com/FreeCAD/FreeCAD-documentation/blob/main/wiki/Migrating_to_FreeCAD_from_Fusion360.md"
      },
      {
        "name": "Recover the original design history",
        "status": "gap",
        "note": "A standard STEP transfer carries the final shape without Fusion's original timeline. Rebuilding an editable feature is a separate step.",
        "steps": [
          "Use a named width parameter and an extrusion in Fusion.",
          "Export STEP and open the result in FreeCAD.",
          "Inspect the model tree. The original named sketch and extrusion should be absent."
        ],
        "source": "https://www.research.autodesk.com/blog/rebuilding-design-history-with-autotimeline/"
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
    "id": "acrobat",
    "from": "Acrobat Pro",
    "to": "NAPS2",
    "category": "Office",
    "url": "https://www.naps2.com/",
    "tasks": [
      {
        "name": "Make a scan searchable",
        "status": "ready",
        "note": "NAPS2 can add searchable text to image-only PDF pages. Download the correct recognition language first.",
        "steps": [
          "Enable OCR and select the language of the scan.",
          "Import an image-only PDF and save it as a new PDF.",
          "Search the new file for a distinctive printed phrase."
        ],
        "source": "https://www.naps2.com/doc/ocr"
      },
      {
        "name": "Recognize two languages",
        "status": "check",
        "note": "NAPS2 can use several recognition languages. Skewed pages and low-resolution scans can reduce accuracy.",
        "steps": [
          "Import a scan containing two languages.",
          "Download and select both languages in OCR settings, then save.",
          "Search for one phrase from each language and check accented letters."
        ],
        "source": "https://www.naps2.com/doc/ocr"
      },
      {
        "name": "Save extracted text directly",
        "status": "gap",
        "note": "NAPS2 has no direct OCR export to a text file. You can copy text from the searchable PDF.",
        "steps": [
          "Save a scan as a searchable PDF.",
          "Open the PDF in a viewer and copy the recognized text.",
          "Paste it into a text editor and save a separate TXT file."
        ],
        "source": "https://www.naps2.com/doc/ocr"
      }
    ]
  },
  {
    "id": "plausible",
    "from": "Plausible Cloud",
    "to": "Plausible CE",
    "category": "Self-hosted",
    "url": "https://plausible.io/self-hosted-web-analytics",
    "tasks": [
      {
        "name": "Record a page view",
        "status": "ready",
        "note": "Use the tracking snippet from your Community Edition instance so the visit reaches your own dashboard.",
        "steps": [
          "Add a test domain you control to your self-hosted instance.",
          "Place the generated snippet in the head of a test page on that domain and open it once.",
          "Check that the path appears in the self-hosted dashboard."
        ],
        "source": "https://plausible.io/docs/plausible-script"
      },
      {
        "name": "Bring over historical traffic",
        "status": "check",
        "note": "The site settings export includes native Plausible stats. Previously imported Google Analytics data is excluded.",
        "steps": [
          "In Cloud, use Site settings → Imports & exports → Export data and download the archive.",
          "Unzip it and select all the CSV files under Import from CSV on a fresh CE test site.",
          "Include imported data in the dashboard and compare a completed week of native stats in both accounts."
        ],
        "source": "https://plausible.io/docs/csv-import"
      },
      {
        "name": "Rebuild a conversion funnel",
        "status": "gap",
        "note": "Community Edition excludes marketing funnels and user journeys. A list of page totals cannot establish the order of a visitor’s actions.",
        "steps": [
          "Pick a two-step funnel you use in Plausible Cloud.",
          "Open the corresponding site settings as an administrator in CE.",
          "Look for a way to define the ordered steps. Expect no built-in funnel builder."
        ],
        "source": "https://plausible.io/self-hosted-web-analytics"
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
    "id": "maya",
    "from": "Maya",
    "to": "Blender",
    "category": "Media",
    "url": "https://www.blender.org/",
    "tasks": [
      {
        "name": "Import a static mesh",
        "status": "ready",
        "note": "OBJ carries basic geometry. Check scale when moving a model between applications.",
        "steps": [
          "Export a cube with a known side length as OBJ from Maya.",
          "Import it in Blender with matching units and axes.",
          "Measure all sides and compare with the original cube."
        ],
        "source": "https://docs.blender.org/manual/en/5.0/files/import_export/obj.html"
      },
      {
        "name": "Retain basic material colors",
        "status": "check",
        "note": "Blender reads basic material data from a matching MTL file. Complex Maya shading may need rebuilding.",
        "steps": [
          "Give two faces different solid colors in Maya.",
          "Export OBJ with materials and keep the MTL beside the OBJ.",
          "Import the OBJ in Blender and check both colors in Material Preview."
        ],
        "source": "https://docs.blender.org/manual/en/5.0/files/import_export/obj.html"
      },
      {
        "name": "Transfer a rig through OBJ",
        "status": "gap",
        "note": "OBJ cannot carry an armature. Use another exchange format if the skeleton must survive.",
        "steps": [
          "Choose a simple rigged mesh in Maya.",
          "Export OBJ and import it into an empty Blender scene.",
          "Check the Outliner. Expect a mesh without its original bones."
        ],
        "source": "https://docs.blender.org/manual/en/5.0/files/import_export/obj.html"
      }
    ]
  },
  {
    "id": "camtasia",
    "from": "Camtasia",
    "to": "OBS Studio",
    "category": "Media",
    "url": "https://obsproject.com/",
    "tasks": [
      {
        "name": "Record a screen tutorial",
        "status": "ready",
        "note": "OBS Studio can record an application window and microphone together. Use a short test before a long session.",
        "steps": [
          "Add a window capture source and select a test window.",
          "Confirm microphone activity and record ten seconds of narration.",
          "Play the clip and check that both the window and voice are present."
        ],
        "source": "https://obsproject.com/kb/quick-start-guide"
      },
      {
        "name": "Separate microphone and desktop audio",
        "status": "ready",
        "note": "OBS can record a full mix alongside isolated tracks. Most players play just one track at a time.",
        "steps": [
          "In Advanced Audio Properties, send both sources to track 1, mic to 2 and desktop to 3.",
          "Enable tracks 1–3 in recording settings and capture a short MKV.",
          "Open it in a multitrack editor. Solo tracks 2 and 3 to hear each source alone."
        ],
        "source": "https://obsproject.com/kb/multiple-audio-track-recording-guide/"
      },
      {
        "name": "Convert recordings to MP4",
        "status": "ready",
        "note": "OBS can repackage a compatible MKV as MP4 for use in other editors.",
        "steps": [
          "Record a short MKV with H.264 video and AAC audio.",
          "Choose File → Remux Recordings, select the MKV and start the conversion.",
          "Play the MP4 and confirm that duration and audio still match."
        ],
        "source": "https://obsproject.com/kb/standard-recording-output-guide"
      }
    ]
  }
];
