import os
import pikepdf
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

SOURCE_DIR = "."
OUTPUT_DIR = "Repaired_PDFs"

def repair_single_pdf(file_path):
    try:
        # સબફોલ્ડરના નામ સાથે યુનિક નામ બનાવો જેથી કોઈ ફાઇલ ઓવરરાઇટ ન થાય
        rel_path = os.path.relpath(file_path, SOURCE_DIR)
        clean_name = rel_path.replace(os.sep, "_").replace("/", "_")
        out_path = os.path.join(OUTPUT_DIR, clean_name)

        # PDF ખોલીને ઓટોમેટિક સ્ટ્રક્ચર/XREF રિપેર સાથે સેવ કરો
        with pikepdf.open(file_path, allow_overwriting_input=False) as pdf:
            pdf.save(out_path)
        return (True, rel_path)
    except Exception as e:
        return (False, f"{file_path} -> {str(e)}")

def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # બધા સબફોલ્ડરમાંથી તમામ PDF ફાઇલોનું લિસ્ટ બનાવો
    pdf_files = []
    for root, dirs, files in os.walk(SOURCE_DIR):
        if OUTPUT_DIR in root:
            continue
        for file in files:
            if file.lower().endswith(".pdf"):
                pdf_files.append(os.path.join(root, file))

    total = len(pdf_files)
    print(f"Total PDF files mali: {total}")
    if total == 0:
        print("Koi PDF file mali nathi!")
        return

    # પીસીના બધા CPU કોરનો ઉપયોગ કરીને સમાંતર (Parallel) રિપેર કરો
    workers = os.cpu_count() or 4
    print(f"{workers} CPU cores par fast repair chalu thayu che...")

    success_count = 0
    failed_list = []

    with ProcessPoolExecutor(max_workers=workers) as executor:
        for i, (status, msg) in enumerate(executor.map(repair_single_pdf, pdf_files, chunksize=50), 1):
            if status:
                success_count += 1
            else:
                failed_list.append(msg)
            
            # દર 1000 ફાઇલે પ્રોગ્રેસ બતાવો
            if i % 1000 == 0 or i == total:
                print(f"Progress: {i}/{total} files processed...")

    if failed_list:
        with open("failed_repairs.txt", "w", encoding="utf-8") as f:
            f.write("\n".join(failed_list))

    print(f"\nDone! {success_count} files repair thai ne '{OUTPUT_DIR}' ma save thai gai che.")
    if failed_list:
        print(f"{len(failed_list)} files kharab hovathi repair na thai shaki (check 'failed_repairs.txt').")

if __name__ == "__main__":
    main()
