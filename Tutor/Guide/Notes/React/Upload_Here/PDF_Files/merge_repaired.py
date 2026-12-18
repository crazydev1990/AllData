import os
import pikepdf

INPUT_DIR = "Repaired_PDFs"
OUTPUT_FILE = "Final_Merged_All.pdf"

def merge_pdfs():
    if not os.path.exists(INPUT_DIR):
        print(f"Error: '{INPUT_DIR}' folder malyu nathi!")
        return

    # Repaired_PDFs ફોલ્ડરની બધી PDF ફાઇલોને નામ મુજબ લાઇનસર ગોઠવો
    pdf_files = sorted([
        os.path.join(INPUT_DIR, f) 
        for f in os.listdir(INPUT_DIR) 
        if f.lower().endswith(".pdf")
    ])

    total = len(pdf_files)
    print(f"Total {total} repaired PDF files mali che. Merging chalu thayu...")

    if total == 0:
        return

    # નવી ખાલી PDF બનાવો અને બધી ફાઇલોના પેજ તેમાં ઉમેરો
    merged_pdf = pikepdf.Pdf.new()
    failed_files = []

    for i, file_path in enumerate(pdf_files, 1):
        try:
            with pikepdf.open(file_path) as src:
                merged_pdf.pages.extend(src.pages)
        except Exception as e:
            failed_files.append(f"{file_path} -> {str(e)}")

        # દર 2000 ફાઇલે પ્રોગ્રેસ બતાવો
        if i % 2000 == 0 or i == total:
            print(f"Merged: {i}/{total} files...")

    print("Final file save thai rahi che (thodi var lagshe)...")
    merged_pdf.save(OUTPUT_FILE)
    print(f"\nDone! Badhi files merge thai ne '{OUTPUT_FILE}' bani gai che.")

    if failed_files:
        with open("failed_merge.txt", "w", encoding="utf-8") as f:
            f.write("\n".join(failed_files))
        print(f"Note: {len(failed_files)} files merge na thai shaki (check 'failed_merge.txt').")

if __name__ == "__main__":
    merge_pdfs()
