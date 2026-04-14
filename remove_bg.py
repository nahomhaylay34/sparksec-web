from PIL import Image
import os

input_path = 'src/assets/images/logo.jpg'
output_path = 'src/assets/images/logo.png'

if not os.path.exists(input_path):
    print("Error: logo.jpg not found.")
    exit(1)

try:
    img = Image.open(input_path)
    img = img.convert("RGBA")
    datas = img.getdata()

    # Assume the top-left pixel is the background color
    bg_color = datas[0]
    
    new_data = []
    threshold = 40  # Generous threshold to catch anti-aliasing edges
    
    for item in datas:
        # Check if the pixel matches the background color within a threshold
        if (abs(item[0] - bg_color[0]) <= threshold and
            abs(item[1] - bg_color[1]) <= threshold and
            abs(item[2] - bg_color[2]) <= threshold):
            new_data.append((255, 255, 255, 0)) # Fully transparent
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print("SUCCESS: Background removed and saved as logo.png")

except Exception as e:
    print(f"Failed to process image: {e}")
    exit(1)
