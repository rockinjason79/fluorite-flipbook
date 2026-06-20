FLUORITE FLIPBOOK APP - PROFESSIONAL ZOOM EDITION

What this is
------------
A compact, professional, two-page flipbook web app for the Fluorite World Specimen Guide.
This edition includes explanatory text, crystal-shape chapters, mining chapters, collector photo plates, and an easy 20-question quiz at the end.

New in this version
-------------------
- 40 total flipbook pages.
- New chapter: crystal shapes and habits, including cubic, stepped cube, octahedral, cuboctahedral, bubble/botryoidal, drusy, massive, and cleaved fluorite.
- New chapter: how fluorite is mined, including ore mining vs. specimen recovery, underground pockets, open pits/quarries, processing, safety, and labeling.
- Interactive 20-question quiz with score button and answer key.
- Updated two-page book layout and mobile-friendly one-page mode.
- New + and - zoom controls in the top toolbar, with Ctrl/Cmd +, Ctrl/Cmd -, and Ctrl/Cmd 0 shortcuts.
- Tables remain compact panels so they do not split awkwardly.

Fast local test on Windows
--------------------------
1. Unzip the folder.
2. Double-click run_windows.bat.
3. Your browser should open to http://127.0.0.1:5050

Build a Windows .exe
--------------------
1. Install Python for Windows from python.org if needed.
2. Unzip this package.
3. Double-click build_windows_exe.bat.
4. Your EXE will be created at: dist\FluoriteFlipbook.exe

Important: Render/GitHub should use the source files, not the .exe. The .exe is for local testing or giving someone a double-click desktop version.

Deploy to GitHub + Render
-------------------------
1. Create a new GitHub repository.
2. Upload every file and folder from this package.
3. In Render, choose New + Web Service.
4. Connect the GitHub repo.
5. Use these settings if Render does not auto-detect them:
   - Runtime: Python
   - Build command: pip install -r requirements.txt
   - Start command: python app.py
6. Deploy. Render will give you a public URL.

Customize
---------
- Main page and book content: web/index.html
- Styling: web/assets/css/style.css
- Page-turn and quiz behavior: web/assets/js/flipbook.js
- Local images and diagrams: web/assets/images

Remote photos
-------------
A few in-situ mine/cave photos are loaded from Wikimedia Commons to avoid licensing confusion and keep the package size smaller. They are credited in the credits page.


DENSE EDITION NOTES
- Pages have been shortened and redesigned to reduce blank space.
- Extra macro/photo-strip panels were added from included specimen images.
- Tables remain self-contained on a page; narrative paragraphs can continue by topic.
- Mindat API keys should be kept as environment variables, not typed into source files.

ZOOM CONTROLS
- Click + to zoom in.
- Click - to zoom out.
- The zoom level is remembered in the browser.
- Keyboard shortcuts: Ctrl/Cmd +, Ctrl/Cmd -, and Ctrl/Cmd 0 to reset to 100%.


COLLECTOR PHOTO PLATES
- Includes Jason Souza collector fluorite photos credited to Jason Souza.
- Photos were compressed into web-friendly JPGs under web/assets/images/user_specimens/.
- Captions and label text were standardized with professional spelling and capitalization.
- Compact plates include China, Spain, Germany, United Kingdom, Peru, Nigeria, and Pakistan examples.
