Presentation generator

This folder contains:
- `slides.md` — slide source (one slide per section, separated by `---`).
- `generate_pptx.py` — simple Python script that converts `slides.md` to `Quiz_Project_Presentation.pptx`.

Steps to create a PPTX (Windows / PowerShell)

1) Open PowerShell and change to this folder:
```powershell
cd "C:\Users\Anjum\OneDrive\Desktop\quiz_proj\presentation"
```

2) (Optional) Create a venv and activate it:
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3) Install required Python package:
```powershell
python -m pip install --upgrade pip
python -m pip install python-pptx
```

4) Generate PPTX:
```powershell
python generate_pptx.py
```

Output: `Quiz_Project_Presentation.pptx`

Convert to PDF (optional)

If you have LibreOffice installed, convert to PDF with:

```powershell
soffice --headless --convert-to pdf Quiz_Project_Presentation.pptx
```

If you prefer PowerPoint, open `Quiz_Project_Presentation.pptx` and Export → Create PDF/XPS.

Notes
- The script is a minimal converter: each block in `slides.md` separated by `---` becomes a slide. The first line starting with `Title:` becomes the slide title; subsequent lines are bullets or text.
- To add images, place them in `presentation/assets/` and manually edit the Python script to include them.

If you want, I can generate the PPTX here (if `python-pptx` were available), or I can extend slides with images/screenshots — tell me which you'd prefer.