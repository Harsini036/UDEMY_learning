# File: app.py
from flask import Flask, render_template, request, jsonify
from PIL import Image
import pytesseract
import base64
import os
from wand.image import Image as WandImage
from flask_cors import CORS  # Import CORS

app = Flask(__name__)
CORS(app)

def is_base64(s):
    try:
        decoded = base64.b64decode(s)
        return base64.b64encode(decoded).decode('utf-8') == s
    except Exception:
        return False

def ocr_from_image(image_path):
    try:
        text = pytesseract.image_to_string(Image.open(image_path))
        pdf_content = extract_pdf_info(text)
        return pdf_content
    except Exception as e:
        return f"OCR Error: {str(e)}"

def extract_pdf_info(text):
    pdf_content = {}
    pdf_content['name'] = extract_value(text, 'Name')
    pdf_content['Age'] = extract_value(text, 'Age')
    pdf_content['amount'] = extract_value(text, 'Claim Amount')
    pdf_content['Policy Plan'] = extract_value(text, 'Policy plan')
    pdf_content['Policy Category'] = extract_value(text, 'Policy Category')
    pdf_content['Policy Period'] = extract_value(text, 'Policy Period')
    return pdf_content

def extract_value(text, key):
    start_index = text.find(key)
    if start_index == -1:
        return None
    start_index += len(key)
    end_index = text.find('\n', start_index)
    if end_index == -1:
        return text[start_index:].strip()
    else:
        return text[start_index:end_index].strip()

def pdf_to_image(pdf_path):
    with WandImage(filename=pdf_path, format="png") as img:
        img.compression_quality = 99
        img.save(filename='temp_image.png')

@app.route('/', methods=['GET', 'POST'])
def index():
    result = None
    if request.method == 'POST':
        if 'file' not in request.files:
            result = {'error': 'No file part'}
        else:
            file = request.files['file']
            if file.filename == '':
                result = {'error': 'No selected file'}
            else:
                if file.filename.endswith('.pdf'):
                    pdf_path = 'temp_pdf.pdf'
                    file.save(pdf_path)
                    pdf_to_image(pdf_path)
                    content = ocr_from_image('temp_image.png')
                    if is_base64(content):
                        result = {'status': 'Decoded', 'content': content}
                    else:
                        result = {'status': 'Encoded', 'content': content}
                    os.remove(pdf_path)
                    os.remove('temp_image.png')
                else:
                    image_path = 'temp_image.png'
                    file.save(image_path)
                    content = ocr_from_image(image_path)
                    if is_base64(content):
                        result = {'status': 'Decoded', 'content': content}
                    else:
                        result = {'status': 'Encoded', 'content': content}
                    os.remove(image_path)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
